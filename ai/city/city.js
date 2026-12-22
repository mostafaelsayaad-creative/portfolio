(()=>{var fl="170";var Oh=0,ql=1,Bh=2;var eh=1,kh=2,Bn=3,Cn=0,Wt=1,Zt=2,An=0,ni=1,Rn=2,$l=3,Yl=4,zh=5,xi=100,Hh=101,Vh=102,Gh=103,Wh=104,Xh=200,qh=201,$h=202,Yh=203,Qa=204,eo=205,Zh=206,Jh=207,Kh=208,jh=209,Qh=210,eu=211,tu=212,nu=213,iu=214,to=0,no=1,io=2,es=3,so=4,ro=5,ao=6,oo=7,th=0,su=1,ru=2,ii=0,pl=1,ml=2,gl=3,_l=4,au=5,vl=6,xl=7;var nh=300,ts=301,ns=302,lo=303,co=304,Kr=306,Ei=1e3,Si=1001,ho=1002,Mn=1003,ou=1004;var Qs=1005;var dn=1006,Ma=1007;var bi=1008;var Vn=1009,ih=1010,sh=1011,Ps=1012,yl=1013,wi=1014,kn=1015,jt=1016,Ml=1017,Sl=1018,is=1020,rh=35902,ah=1021,oh=1022,yn=1023,lh=1024,ch=1025,Ki=1026,ss=1027,hh=1028,bl=1029,uh=1030,El=1031;var wl=1033,Er=33776,wr=33777,Tr=33778,Ar=33779,uo=35840,fo=35841,po=35842,mo=35843,go=36196,_o=37492,vo=37496,xo=37808,yo=37809,Mo=37810,So=37811,bo=37812,Eo=37813,wo=37814,To=37815,Ao=37816,Co=37817,Ro=37818,Po=37819,Io=37820,Lo=37821,Cr=36492,Do=36494,Uo=36495,dh=36283,No=36284,Fo=36285,Oo=36286;var Rr=2300,Bo=2301,Sa=2302,Zl=2400,Jl=2401,Kl=2402;var lu=3200,cu=3201;var hu=0,uu=1,ti="",It="srgb",hs="srgb-linear",jr="linear",pt="srgb";var Ni=7680;var jl=519,du=512,fu=513,pu=514,fh=515,mu=516,gu=517,_u=518,vu=519,Ql=35044;var ec="300 es",zn=2e3,Pr=2001,si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tc=1234567,As=Math.PI/180,Is=180/Math.PI;function us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Tl(i,e){return(i%e+e)%e}function xu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yu(i,e,t){return i!==e?(t-i)/(e-i):0}function Cs(i,e,t){return(1-t)*i+t*e}function Mu(i,e,t,n){return Cs(i,e,1-Math.exp(-t*n))}function Su(i,e=1){return e-Math.abs(Tl(i,e*2)-e)}function bu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Eu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tu(i,e){return i+Math.random()*(e-i)}function Au(i){return i*(.5-Math.random())}function Cu(i){i!==void 0&&(tc=i);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ru(i){return i*As}function Pu(i){return i*Is}function Iu(i){return(i&i-1)===0&&i!==0}function Lu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uu(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hs={DEG2RAD:As,RAD2DEG:Is,generateUUID:us,clamp:Bt,euclideanModulo:Tl,mapLinear:xu,inverseLerp:yu,lerp:Cs,damp:Mu,pingpong:Su,smoothstep:bu,smootherstep:Eu,randInt:wu,randFloat:Tu,randFloatSpread:Au,seededRandom:Cu,degToRad:Ru,radToDeg:Pu,isPowerOfTwo:Iu,ceilPowerOfTwo:Lu,floorPowerOfTwo:Du,setQuaternionFromProperEuler:Uu,normalize:$t,denormalize:Zi},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],w=s[1],E=s[4],M=s[7],O=s[2],R=s[5],C=s[8];return r[0]=a*v+o*w+l*O,r[3]=a*m+o*E+l*R,r[6]=a*d+o*M+l*C,r[1]=c*v+h*w+u*O,r[4]=c*m+h*E+u*R,r[7]=c*d+h*M+u*C,r[2]=f*v+p*w+g*O,r[5]=f*m+p*E+g*R,r[8]=f*d+p*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ba.makeScale(e,t)),this}rotate(e){return this.premultiply(ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ba=new Ke;function ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){let i=Ls("canvas");return i.style.display="block",i}var nc={};function ws(i){i in nc||(nc[i]=!0,console.warn(i))}function Fu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ou(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===pt&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===pt&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ic=[.64,.33,.3,.6,.15,.06],sc=[.2126,.7152,.0722],rc=[.3127,.329],ac=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[hs]:{primaries:ic,whitePoint:rc,transfer:jr,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:ic,whitePoint:rc,transfer:pt,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,outputColorSpaceConfig:{drawingBufferColorSpace:It}}});var Fi,ko=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=Ls("canvas")),Fi.width=e.width,Fi.height=e.height;let n=Fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ku=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zu=0,Kt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=dn,a=bi,o=yn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=us(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=nh;Kt.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,O=(d+1)/2,R=(h+f)/4,C=(u+v)/4,I=(g+m)/4;return E>M&&E>O?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=C/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=I/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ir(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*v,w=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let O=Math.sqrt(E),R=Math.atan2(O,d*w);m=Math.sin(m*R)/O,o=Math.sin(o*R)/O}let M=o*w;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wa.copy(this).projectOnVector(e),this.sub(wa)}reflect(e){return this.sub(wa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new D,lc=new ri,Ti=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(e.matrixWorld),this.expandByPoint(gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),er.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(e.matrixWorld),this.union(er)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gn),gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),tr.subVectors(this.max,ys),Oi.subVectors(e.a,ys),Bi.subVectors(e.b,ys),ki.subVectors(e.c,ys),Zn.subVectors(Bi,Oi),Jn.subVectors(ki,Bi),di.subVectors(Oi,ki);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-di.z,di.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-di.y,di.x,0];return!Ta(t,Oi,Bi,ki,tr)||(t=[1,0,0,0,1,0,0,0,1],!Ta(t,Oi,Bi,ki,tr))?!1:(nr.crossVectors(Zn,Jn),t=[nr.x,nr.y,nr.z],Ta(t,Oi,Bi,ki,tr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dn=[new D,new D,new D,new D,new D,new D,new D,new D],gn=new D,er=new Ti,Oi=new D,Bi=new D,ki=new D,Zn=new D,Jn=new D,di=new D,ys=new D,tr=new D,nr=new D,fi=new D;function Ta(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=e.dot(fi),c=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hu=new Ti,Ms=new D,Aa=new D,rs=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);let t=Ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Aa)),this.expandByPoint(Ms.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Un=new D,Ca=new D,ir=new D,Kn=new D,Ra=new D,sr=new D,Pa=new D,Ds=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ca.copy(e).add(t).multiplyScalar(.5),ir.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Ca);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ir),o=Kn.dot(this.direction),l=-Kn.dot(ir),c=Kn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ca).addScaledVector(ir,f),p}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,s,r){Ra.subVectors(t,e),sr.subVectors(n,e),Pa.crossVectors(Ra,sr);let a=this.direction.dot(Pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);let l=o*this.direction.dot(sr.crossVectors(Kn,sr));if(l<0)return null;let c=o*this.direction.dot(Ra.cross(Kn));if(c<0||l+c>a)return null;let h=-o*Kn.dot(Pa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vu,e,Gu)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),jn.crossVectors(n,an),jn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),jn.crossVectors(n,an)),jn.normalize(),rr.crossVectors(an,jn),s[0]=jn.x,s[4]=rr.x,s[8]=an.x,s[1]=jn.y,s[5]=rr.y,s[9]=an.y,s[2]=jn.z,s[6]=rr.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],w=n[3],E=n[7],M=n[11],O=n[15],R=s[0],C=s[4],I=s[8],S=s[12],y=s[1],A=s[5],G=s[9],k=s[13],q=s[2],j=s[6],$=s[10],re=s[14],W=s[3],he=s[7],le=s[11],De=s[15];return r[0]=a*R+o*y+l*q+c*W,r[4]=a*C+o*A+l*j+c*he,r[8]=a*I+o*G+l*$+c*le,r[12]=a*S+o*k+l*re+c*De,r[1]=h*R+u*y+f*q+p*W,r[5]=h*C+u*A+f*j+p*he,r[9]=h*I+u*G+f*$+p*le,r[13]=h*S+u*k+f*re+p*De,r[2]=g*R+v*y+m*q+d*W,r[6]=g*C+v*A+m*j+d*he,r[10]=g*I+v*G+m*$+d*le,r[14]=g*S+v*k+m*re+d*De,r[3]=w*R+E*y+M*q+O*W,r[7]=w*C+E*A+M*j+O*he,r[11]=w*I+E*G+M*$+O*le,r[15]=w*S+E*k+M*re+O*De,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],w=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,E=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,O=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,R=t*w+n*E+s*M+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=w*C,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*C,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*C,e[4]=E*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*C,e[8]=M*C,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*d-t*u*d)*C,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*d+t*o*d)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=O*C,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,w=l*c,E=l*h,M=l*u,O=n.x,R=n.y,C=n.z;return s[0]=(1-(v+d))*O,s[1]=(p+M)*O,s[2]=(g-E)*O,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(f+d))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+E)*C,s[9]=(m-w)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],_n.copy(this);let c=1/r,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=zn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===zn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===zn)g=(a+r)*u,v=-2*u;else if(o===Pr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zi=new D,_n=new bt,Vu=new D(0,0,0),Gu=new D(1,1,1),jn=new D,rr=new D,an=new D,cc=new bt,hc=new ri,Gn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hc.setFromEuler(this),this.setFromQuaternion(hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Us=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wu=0,uc=new D,Hi=new ri,Nn=new bt,ar=new D,Ss=new D,Xu=new D,qu=new ri,dc=new D(1,0,0),fc=new D(0,1,0),pc=new D(0,0,1),mc={type:"added"},$u={type:"removed"},Vi={type:"childadded",child:null},Ia={type:"childremoved",child:null},fn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Gn,n=new ri,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ke}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(fc,e)}rotateZ(e){return this.rotateOnAxis(pc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(fc,e)}translateZ(e){return this.translateOnAxis(pc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ar.copy(e):ar.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ss,ar,this.up):Nn.lookAt(ar,Ss,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($u),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,qu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new D(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new D,Fn=new D,La=new D,On=new D,Gi=new D,Wi=new D,gc=new D,Da=new D,Ua=new D,Na=new D,Fa=new wt,Oa=new wt,Ba=new wt,yi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){vn.subVectors(s,t),Fn.subVectors(n,t),La.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(Fn),l=vn.dot(La),c=Fn.dot(Fn),h=Fn.dot(La),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Fa.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Fa.fromBufferAttribute(e,t),Oa.fromBufferAttribute(e,n),Ba.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Fa,r.x),a.addScaledVector(Oa,r.y),a.addScaledVector(Ba,r.z),a}static isFrontFacing(e,t,n,s){return vn.subVectors(n,t),Fn.subVectors(e,t),vn.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),vn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),Wi.subVectors(r,n),Da.subVectors(e,n);let l=Gi.dot(Da),c=Wi.dot(Da);if(l<=0&&c<=0)return t.copy(n);Ua.subVectors(e,s);let h=Gi.dot(Ua),u=Wi.dot(Ua);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Gi,a);Na.subVectors(e,r);let p=Gi.dot(Na),g=Wi.dot(Na);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Wi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return gc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(gc,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},or={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Tl(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ka(a,r,e+1/3),this.g=ka(a,r,e),this.b=ka(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return at.fromWorkingColorSpace(Gt.copy(this),e),Math.round(Bt(Gt.r*255,0,255))*65536+Math.round(Bt(Gt.g*255,0,255))*256+Math.round(Bt(Gt.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(Gt.copy(this),t);let n=Gt.r,s=Gt.g,r=Gt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=It){at.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,n=Gt.g,s=Gt.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(or);let n=Cs(Qn.h,or.h,t),s=Cs(Qn.s,or.s,t),r=Cs(Qn.l,or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new He;He.NAMES=mh;var Yu=0,Ai=class extends si{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=us(),this.name="",this.blending=ni,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=eo,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==eo&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dt=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new D,lr=new Ze,Jt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=$t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),n=$t(n,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Dr=class extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ur=class extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zu=0,un=new bt,za=new fn,Xi=new D,on=new Ti,bs=new Ti,Ot=new D,tn=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ph(e)?Ur:Dr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return za.lookAt(e),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(on.min,bs.min),on.expandByPoint(Ot),Ot.addVectors(on.max,bs.max),on.expandByPoint(Ot)):(on.expandByPoint(bs.min),on.expandByPoint(bs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Ot.add(Xi)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new D,l[I]=new D;let c=new D,h=new D,u=new D,f=new Ze,p=new Ze,g=new Ze,v=new D,m=new D;function d(I,S,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[I].add(v),o[S].add(v),o[y].add(v),l[I].add(m),l[S].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,S=w.length;I<S;++I){let y=w[I],A=y.start,G=y.count;for(let k=A,q=A+G;k<q;k+=3)d(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new D,M=new D,O=new D,R=new D;function C(I){O.fromBufferAttribute(s,I),R.copy(O);let S=o[I];E.copy(S),E.sub(O.multiplyScalar(O.dot(S))).normalize(),M.crossVectors(R,S);let A=M.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,A)}for(let I=0,S=w.length;I<S;++I){let y=w[I],A=y.start,G=y.count;for(let k=A,q=A+G;k<q;k+=3)C(e.getX(k+0)),C(e.getX(k+1)),C(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Jt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_c=new bt,pi=new Ds,cr=new rs,vc=new D,hr=new D,ur=new D,dr=new D,Ha=new D,fr=new D,xc=new D,pr=new D,tt=class extends fn{constructor(e=new tn,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ha.fromBufferAttribute(u,e),a?fr.addScaledVector(Ha,h):fr.addScaledVector(Ha.sub(t),h))}t.add(fr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(cr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(cr,vc)===null||pi.origin.distanceToSquared(vc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),pi.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=E;M<O;M+=3){let R=o.getX(M),C=o.getX(M+1),I=o.getX(M+2);s=mr(this,d,e,n,c,h,u,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=mr(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=E;M<O;M+=3){let R=M,C=M+1,I=M+2;s=mr(this,d,e,n,c,h,u,R,C,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=m,E=m+1,M=m+2;s=mr(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ju(i,e,t,n,s,r,a,o){let l;if(e.side===Wt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Cn,o),l===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(pr);return c<t.near||c>t.far?null:{distance:c,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,hr),i.getVertexPosition(l,ur),i.getVertexPosition(c,dr);let h=Ju(i,e,t,n,hr,ur,dr,xc);if(h){let u=new D;yi.getBarycoord(xc,hr,ur,dr,u),s&&(h.uv=yi.getInterpolatedAttribute(s,o,l,c,u,new Ze)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,u,new Ze)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};yi.getNormal(hr,ur,dr,f.normal),h.face=f,h.barycoord=u}return h}var Xt=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(v,m,d,w,E,M,O,R,C,I,S){let y=M/C,A=O/I,G=M/2,k=O/2,q=R/2,j=C+1,$=I+1,re=0,W=0,he=new D;for(let le=0;le<$;le++){let De=le*A-k;for(let je=0;je<j;je++){let lt=je*y-G;he[v]=lt*w,he[m]=De*E,he[d]=q,c.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[d]=R>0?1:-1,h.push(he.x,he.y,he.z),u.push(je/C),u.push(1-le/I),re+=1}}for(let le=0;le<I;le++)for(let De=0;De<C;De++){let je=f+De+j*le,lt=f+De+j*(le+1),J=f+(De+1)+j*(le+1),ae=f+(De+1)+j*le;l.push(je,lt,ae),l.push(lt,J,ae),W+=6}o.addGroup(p,W,S),p+=W,f+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function Ku(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Pn={clone:as,merge:Yt},ju=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ju,this.fragmentShader=Qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Nr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new D,yc=new Ze,Mc=new Ze,kt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(As*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(As*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,yc,Mc),t.subVectors(Mc,yc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(As*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qi=-90,$i=1,Vo=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt(qi,$i,e,t);s.layers=this.layers,this.add(s);let r=new kt(qi,$i,e,t);r.layers=this.layers,this.add(r);let a=new kt(qi,$i,e,t);a.layers=this.layers,this.add(a);let o=new kt(qi,$i,e,t);o.layers=this.layers,this.add(o);let l=new kt(qi,$i,e,t);l.layers=this.layers,this.add(l);let c=new kt(qi,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Go=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:An});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=dn),new Vo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Va=new D,ed=new D,td=new Ke,xn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Va.subVectors(n,t).cross(ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Va),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||td.getNormalMatrix(e),s=this.coplanarPoint(Va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new rs,gr=new D,Or=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],w=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-p,M-d).normalize(),n[1].setComponents(l+r,f+c,m+p,M+d).normalize(),n[2].setComponents(l+a,f+h,m+g,M+w).normalize(),n[3].setComponents(l-a,f-h,m-g,M-w).normalize(),n[4].setComponents(l-o,f-u,m-v,M-E).normalize(),t===zn)n[5].setComponents(l+o,f+u,m+v,M+E).normalize();else if(t===Pr)n[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(gr.x=s.normal.x>0?e.max.x:e.min.x,gr.y=s.normal.y>0?e.max.y:e.min.y,gr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _h(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var os=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-w,0),v.push(0,0,1),m.push(E/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let E=w+c*d,M=w+c*(d+1),O=w+1+c*(d+1),R=w+1+c*d;p.push(E,M,R),p.push(M,O,R)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,_d=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yd=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,tf=`struct PhysicalMaterial {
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
}`,nf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,of=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ff=`#if defined( USE_POINTS_UV )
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
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Af=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Df=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Uf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ff=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Of=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vf=`float getShadowMask() {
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
}`,Gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`#include <common>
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
}`,hp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`uniform float scale;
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
}`,gp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,yp=`#define LAMBERT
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define MATCAP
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
}`,bp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Up=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:dd,begin_vertex:fd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:_d,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:yd,clipping_planes_vertex:Md,color_fragment:Sd,color_pars_fragment:bd,color_pars_vertex:Ed,color_vertex:wd,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Rd,displacementmap_vertex:Pd,emissivemap_fragment:Id,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Ud,envmap_fragment:Nd,envmap_common_pars_fragment:Fd,envmap_pars_fragment:Od,envmap_pars_vertex:Bd,envmap_physical_pars_fragment:Zd,envmap_vertex:kd,fog_vertex:zd,fog_pars_vertex:Hd,fog_fragment:Vd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:$d,lights_pars_begin:Yd,lights_toon_fragment:Jd,lights_toon_pars_fragment:Kd,lights_phong_fragment:jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:ef,lights_physical_pars_fragment:tf,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,logdepthbuf_fragment:af,logdepthbuf_pars_fragment:of,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphinstance_vertex:gf,morphcolor_vertex:_f,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:yf,normal_fragment_begin:Mf,normal_fragment_maps:Sf,normal_pars_fragment:bf,normal_pars_vertex:Ef,normal_vertex:wf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Af,clearcoat_normal_fragment_maps:Cf,clearcoat_pars_fragment:Rf,iridescence_pars_fragment:Pf,opaque_fragment:If,packing:Lf,premultiplied_alpha_fragment:Df,project_vertex:Uf,dithering_fragment:Nf,dithering_pars_fragment:Ff,roughnessmap_fragment:Of,roughnessmap_pars_fragment:Bf,shadowmap_pars_fragment:kf,shadowmap_pars_vertex:zf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Vf,skinbase_vertex:Gf,skinning_pars_vertex:Wf,skinning_vertex:Xf,skinnormal_vertex:qf,specularmap_fragment:$f,specularmap_pars_fragment:Yf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Jf,transmission_fragment:Kf,transmission_pars_fragment:jf,uv_pars_fragment:Qf,uv_pars_vertex:ep,uv_vertex:tp,worldpos_vertex:np,background_vert:ip,background_frag:sp,backgroundCube_vert:rp,backgroundCube_frag:ap,cube_vert:op,cube_frag:lp,depth_vert:cp,depth_frag:hp,distanceRGBA_vert:up,distanceRGBA_frag:dp,equirect_vert:fp,equirect_frag:pp,linedashed_vert:mp,linedashed_frag:gp,meshbasic_vert:_p,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:yp,meshmatcap_vert:Mp,meshmatcap_frag:Sp,meshnormal_vert:bp,meshnormal_frag:Ep,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ap,meshphysical_frag:Cp,meshtoon_vert:Rp,meshtoon_frag:Pp,points_vert:Ip,points_frag:Lp,shadow_vert:Dp,shadow_frag:Up,sprite_vert:Np,sprite_frag:Fp},me={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},wn={basic:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Yt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Yt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Yt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Yt([me.points,me.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Yt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Yt([me.common,me.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Yt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Yt([me.sprite,me.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Yt([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Yt([me.lights,me.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};wn.physical={uniforms:Yt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var _r={r:0,b:0,g:0},gi=new Gn,Op=new bt;function Bp(i,e,t,n,s,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1,M=g(w);M===null?d(o,l):M&&M.isColor&&(d(M,1),E=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,E){let M=g(E);M&&(M.isCubeTexture||M.mapping===Kr)?(h===void 0&&(h=new tt(new Xt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:as(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(E.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(gi)),h.material.toneMapped=at.getTransfer(M.colorSpace)!==pt,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new tt(new os(2,2),new At({name:"BackgroundMaterial",uniforms:as(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=at.getTransfer(M.colorSpace)!==pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,E){w.getRGB(_r,gh(i)),n.buffers.color.setClear(_r.r,_r.g,_r.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(o,l)},render:v,addToRenderList:m}}function kp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,A,G,k,q){let j=!1,$=u(k,G,A);r!==$&&(r=$,c(r.object)),j=p(y,k,G,q),j&&g(y,k,G,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(y,A,G,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,G){let k=G.wireframe===!0,q=n[y.id];q===void 0&&(q={},n[y.id]=q);let j=q[A.id];j===void 0&&(j={},q[A.id]=j);let $=j[k];return $===void 0&&($=f(l()),j[k]=$),$}function f(y){let A=[],G=[],k=[];for(let q=0;q<t;q++)A[q]=0,G[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:G,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,A,G,k){let q=r.attributes,j=A.attributes,$=0,re=G.getAttributes();for(let W in re)if(re[W].location>=0){let le=q[W],De=j[W];if(De===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(De=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(De=y.instanceColor)),le===void 0||le.attribute!==De||De&&le.data!==De.data)return!0;$++}return r.attributesNum!==$||r.index!==k}function g(y,A,G,k){let q={},j=A.attributes,$=0,re=G.getAttributes();for(let W in re)if(re[W].location>=0){let le=j[W];le===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));let De={};De.attribute=le,le&&le.data&&(De.data=le.data),q[W]=De,$++}r.attributes=q,r.attributesNum=$,r.index=k}function v(){let y=r.newAttributes;for(let A=0,G=y.length;A<G;A++)y[A]=0}function m(y){d(y,0)}function d(y,A){let G=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;G[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),q[y]!==A&&(i.vertexAttribDivisor(y,A),q[y]=A)}function w(){let y=r.newAttributes,A=r.enabledAttributes;for(let G=0,k=A.length;G<k;G++)A[G]!==y[G]&&(i.disableVertexAttribArray(G),A[G]=0)}function E(y,A,G,k,q,j,$){$===!0?i.vertexAttribIPointer(y,A,G,q,j):i.vertexAttribPointer(y,A,G,k,q,j)}function M(y,A,G,k){v();let q=k.attributes,j=G.getAttributes(),$=A.defaultAttributeValues;for(let re in j){let W=j[re];if(W.location>=0){let he=q[re];if(he===void 0&&(re==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),re==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),he!==void 0){let le=he.normalized,De=he.itemSize,je=e.get(he);if(je===void 0)continue;let lt=je.buffer,J=je.type,ae=je.bytesPerElement,Ae=J===i.INT||J===i.UNSIGNED_INT||he.gpuType===yl;if(he.isInterleavedBufferAttribute){let ce=he.data,be=ce.stride,qe=he.offset;if(ce.isInstancedInterleavedBuffer){for(let Qe=0;Qe<W.locationSize;Qe++)d(W.location+Qe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Qe=0;Qe<W.locationSize;Qe++)m(W.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Qe=0;Qe<W.locationSize;Qe++)E(W.location+Qe,De/W.locationSize,J,le,be*ae,(qe+De/W.locationSize*Qe)*ae,Ae)}else{if(he.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)d(W.location+ce,he.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ce=0;ce<W.locationSize;ce++)E(W.location+ce,De/W.locationSize,J,le,De*ae,De/W.locationSize*ce*ae,Ae)}}else if($!==void 0){let le=$[re];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}w()}function O(){I();for(let y in n){let A=n[y];for(let G in A){let k=A[G];for(let q in k)h(k[q].object),delete k[q];delete A[G]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let G in A){let k=A[G];for(let q in k)h(k[q].object),delete k[q];delete A[G]}delete n[y.id]}function C(y){for(let A in n){let G=n[A];if(G[y.id]===void 0)continue;let k=G[y.id];for(let q in k)h(k[q].object),delete k[q];delete G[y.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function zp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Hp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let I=C===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==kn&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:O,maxSamples:R}}function Vp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,E=w*4,M=d.clippingState||null;l.value=M,M=h(g,f,E,p);for(let O=0;O!==E;++O)M[O]=t[O];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Gp(i){let e=new WeakMap;function t(a,o){return o===lo?a.mapping=ts:o===co&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===lo||o===co)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Go(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ns=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ji=4,Sc=[.125,.215,.35,.446,.526,.582],Mi=20,Ga=new Ns,bc=new He,Wa=null,Xa=0,qa=0,$a=!1,vi=(1+Math.sqrt(5))/2,Yi=1/vi,Ec=[new D(-vi,Yi,0),new D(vi,Yi,0),new D(-Yi,0,vi),new D(Yi,0,vi),new D(0,vi,-Yi),new D(0,vi,Yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Br=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wa,Xa,qa),this._renderer.xr.enabled=$a,e.scissorTest=!1,vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wa=this._renderer.getRenderTarget(),Xa=this._renderer.getActiveCubeFace(),qa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:jt,format:yn,colorSpace:hs,depthBuffer:!1},s=wc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wp(r)),this._blurMaterial=Xp(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Ga)}_sceneToCubeUV(e,t,n,s){let o=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(bc),h.toneMapping=ii,h.autoClear=!1;let p=new Dt({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new tt(new Xt,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(bc),v=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let E=this._cubeSize;vr(s,w*E,d>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ts||e.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;vr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Ga)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ec[(s-r-1)%Ec.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);let d=[],w=0;for(let C=0;C<Mi;++C){let I=C/v,S=Math.exp(-I*I/2);d.push(S),C===0?w+=S:C<m&&(w+=2*S)}for(let C=0;C<d.length;C++)d[C]=d[C]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;let M=this._sizeLods[s],O=3*M*(s>E-Ji?s-E+Ji:0),R=4*(this._cubeSize-M);vr(t,O,R,3*M,2*M),l.setRenderTarget(t),l.render(u,Ga)}};function Wp(i){let e=[],t=[],n=[],s=i,r=i-Ji+1+Sc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ji?l=Sc[a-i+Ji-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,w=new Float32Array(v*g*p),E=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,I=R>2?0:-1,S=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];w.set(S,v*g*R),E.set(f,m*g*R);let y=[R,R,R,R,R,R];M.set(y,d*g*R)}let O=new tn;O.setAttribute("position",new Jt(w,v)),O.setAttribute("uv",new Jt(E,m)),O.setAttribute("faceIndex",new Jt(M,d)),e.push(O),s>Ji&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function wc(i,e,t){let n=new Lt(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Xp(i,e,t){let n=new Float32Array(Mi),s=new D(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Al(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Tc(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ac(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Al(){return`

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
	`}function qp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===lo||l===co,h=l===ts||l===ns;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Br(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Br(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function $p(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yp(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let E=0,M=w.length;E<M;E+=3){let O=w[E+0],R=w[E+1],C=w[E+2];f.push(O,R,R,C,C,O)}}else if(g!==void 0){let w=g.array;v=g.version;for(let E=0,M=w.length/3-1;E<M;E+=3){let O=E+0,R=E+1,C=E+2;f.push(O,R,R,C,C,O)}}else return;let m=new(ph(f)?Ur:Dr)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Zp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*v[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Kp(i,e,t){let n=new WeakMap,s=new wt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*O*4*u),C=new Lr(R,M,O,u);C.type=kn,C.needsUpdate=!0;let I=E*4;for(let y=0;y<u;y++){let A=m[y],G=d[y],k=w[y],q=M*O*4*y;for(let j=0;j<A.count;j++){let $=j*I;p===!0&&(s.fromBufferAttribute(A,j),R[q+$+0]=s.x,R[q+$+1]=s.y,R[q+$+2]=s.z,R[q+$+3]=0),g===!0&&(s.fromBufferAttribute(G,j),R[q+$+4]=s.x,R[q+$+5]=s.y,R[q+$+6]=s.z,R[q+$+7]=0),v===!0&&(s.fromBufferAttribute(k,j),R[q+$+8]=s.x,R[q+$+9]=s.y,R[q+$+10]=s.z,R[q+$+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Ze(M,O)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jp(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var kr=class extends Kt{constructor(e,t,n,s,r,a,o,l,c,h=Ki){if(h!==Ki&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=wi),n===void 0&&h===ss&&(n=is),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Mn,this.minFilter=l!==void 0?l:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},vh=new Kt,Cc=new kr(1,1),xh=new Lr,yh=new Ho,Mh=new Fr,Rc=[],Pc=[],Ic=new Float32Array(16),Lc=new Float32Array(9),Dc=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rc[s];if(r===void 0&&(r=new Float32Array(s),Rc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qr(i,e){let t=Pc[e];t===void 0&&(t=new Int32Array(e),Pc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Dc.set(n),i.uniformMatrix2fv(this.addr,!1,Dc),Nt(t,n)}}function sm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Lc.set(n),i.uniformMatrix3fv(this.addr,!1,Lc),Nt(t,n)}}function rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Ic.set(n),i.uniformMatrix4fv(this.addr,!1,Ic),Nt(t,n)}}function am(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function hm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function pm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Cc.compareFunction=fh,r=Cc):r=vh,t.setTexture2D(e||r,s)}function mm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||yh,s)}function gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Mh,s)}function _m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xh,s)}function vm(i){switch(i){case 5126:return Qp;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return om;case 35668:case 35672:return lm;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return um;case 36295:return dm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return _m}}function xm(i,e){i.uniform1fv(this.addr,e)}function ym(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Mm(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Sm(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function bm(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Em(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function wm(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tm(i,e){i.uniform1iv(this.addr,e)}function Am(i,e){i.uniform2iv(this.addr,e)}function Cm(i,e){i.uniform3iv(this.addr,e)}function Rm(i,e){i.uniform4iv(this.addr,e)}function Pm(i,e){i.uniform1uiv(this.addr,e)}function Im(i,e){i.uniform2uiv(this.addr,e)}function Lm(i,e){i.uniform3uiv(this.addr,e)}function Dm(i,e){i.uniform4uiv(this.addr,e)}function Um(i,e,t){let n=this.cache,s=e.length,r=Qr(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||vh,r[a])}function Nm(i,e,t){let n=this.cache,s=e.length,r=Qr(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||yh,r[a])}function Fm(i,e,t){let n=this.cache,s=e.length,r=Qr(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Mh,r[a])}function Om(i,e,t){let n=this.cache,s=e.length,r=Qr(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xh,r[a])}function Bm(i){switch(i){case 5126:return xm;case 35664:return ym;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return Em;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Am;case 35668:case 35672:return Cm;case 35669:case 35673:return Rm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}var Wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}},Xo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bm(t.type)}},qo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ya=/(\w+)(\])?(\[|\.)?/g;function Uc(i,e){i.seq.push(e),i.map[e.id]=e}function km(i,e,t){let n=i.name,s=n.length;for(Ya.lastIndex=0;;){let r=Ya.exec(n),a=Ya.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uc(t,c===void 0?new Wo(o,i,e):new Xo(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new qo(o),Uc(t,u)),t=u}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);km(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zm=37297,Hm=0;function Vm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Fc=new Ke;function Gm(i){at._getMatrix(Fc,at.workingColorSpace,i);let e=`mat3( ${Fc.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case jr:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Oc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Vm(i.getShaderSource(e),a)}else return s}function Wm(i,e){let t=Gm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xm(i,e){let t;switch(e){case pl:t="Linear";break;case ml:t="Reinhard";break;case gl:t="Cineon";break;case _l:t="ACESFilmic";break;case vl:t="AgX";break;case xl:t="Neutral";break;case au:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xr=new D;function qm(){at.getLuminanceCoefficients(xr);let i=xr.x.toFixed(4),e=xr.y.toFixed(4),t=xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function Ym(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ts(i){return i!==""}function Bc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(Jm,jm)}var Km=new Map;function jm(i,e){let t=et[e];if(t===void 0){let n=Km.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $o(t)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zc(i){return i.replace(Qm,eg)}function eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function tg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bn&&(e="SHADOWMAP_TYPE_VSM"),e}function ng(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case Kr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ig(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:e="ENVMAP_MODE_REFRACTION";break}return e}function sg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:e="ENVMAP_BLENDING_MULTIPLY";break;case su:e="ENVMAP_BLENDING_MIX";break;case ru:e="ENVMAP_BLENDING_ADD";break}return e}function rg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ag(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=tg(t),c=ng(t),h=ig(t),u=sg(t),f=rg(t),p=$m(t),g=Ym(r),v=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ts).join(`
`),d.length>0&&(d+=`
`)):(m=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),d=[Hc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?et.tonemapping_pars_fragment:"",t.toneMapping!==ii?Xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Wm("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),a=$o(a),a=Bc(a,t),a=kc(a,t),o=$o(o),o=Bc(o,t),o=kc(o,t),a=zc(a),o=zc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+m+a,M=w+d+o,O=Nc(s,s.VERTEX_SHADER,E),R=Nc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,O),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(A){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(O).trim(),q=s.getShaderInfoLog(R).trim(),j=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,O,R);else{let re=Oc(s,O,"vertex"),W=Oc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+re+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||q==="")&&($=!1);$&&(A.diagnostics={runnable:j,programLog:G,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:d}})}s.deleteShader(O),s.deleteShader(R),I=new Qi(s,v),S=Zm(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=R,this}var og=0,Yo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zo(e),t.set(e,n)),n}},Zo=class{constructor(e){this.id=og++,this.code=e,this.usedTimes=0}};function lg(i,e,t,n,s,r,a){let o=new Us,l=new Yo,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,A,G,k){let q=G.fog,j=k.geometry,$=S.isMeshStandardMaterial?G.environment:null,re=(S.isMeshStandardMaterial?t:e).get(S.envMap||$),W=re&&re.mapping===Kr?re.image.height:null,he=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,De=le!==void 0?le.length:0,je=0;j.morphAttributes.position!==void 0&&(je=1),j.morphAttributes.normal!==void 0&&(je=2),j.morphAttributes.color!==void 0&&(je=3);let lt,J,ae,Ae;if(he){let T=wn[he];lt=T.vertexShader,J=T.fragmentShader}else lt=S.vertexShader,J=S.fragmentShader,l.update(S),ae=l.getVertexShaderID(S),Ae=l.getFragmentShaderID(S);let ce=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),qe=k.isInstancedMesh===!0,Qe=k.isBatchedMesh===!0,ut=!!S.map,nt=!!S.matcap,Tt=!!re,N=!!S.aoMap,qt=!!S.lightMap,it=!!S.bumpMap,st=!!S.normalMap,Be=!!S.displacementMap,gt=!!S.emissiveMap,Oe=!!S.metalnessMap,b=!!S.roughnessMap,_=S.anisotropy>0,B=S.clearcoat>0,Y=S.dispersion>0,Q=S.iridescence>0,Z=S.sheen>0,Ce=S.transmission>0,_e=_&&!!S.anisotropyMap,Me=B&&!!S.clearcoatMap,se=B&&!!S.clearcoatNormalMap,ie=B&&!!S.clearcoatRoughnessMap,Se=Q&&!!S.iridescenceMap,ke=Q&&!!S.iridescenceThicknessMap,ze=Z&&!!S.sheenColorMap,Ee=Z&&!!S.sheenRoughnessMap,rt=!!S.specularMap,Je=!!S.specularColorMap,ot=!!S.specularIntensityMap,P=Ce&&!!S.transmissionMap,ge=Ce&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,ve=S.alphaTest>0,pe=!!S.alphaHash,$e=!!S.extensions,vt=ii;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(vt=i.toneMapping);let Pt={shaderID:he,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:J,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:Ae,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Qe,batchingColor:Qe&&k._colorsTexture!==null,instancing:qe,instancingColor:qe&&k.instanceColor!==null,instancingMorph:qe&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:hs,alphaToCoverage:!!S.alphaToCoverage,map:ut,matcap:nt,envMap:Tt,envMapMode:Tt&&re.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:qt,bumpMap:it,normalMap:st,displacementMap:f&&Be,emissiveMap:gt,normalMapObjectSpace:st&&S.normalMapType===uu,normalMapTangentSpace:st&&S.normalMapType===hu,metalnessMap:Oe,roughnessMap:b,anisotropy:_,anisotropyMap:_e,clearcoat:B,clearcoatMap:Me,clearcoatNormalMap:se,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:Q,iridescenceMap:Se,iridescenceThicknessMap:ke,sheen:Z,sheenColorMap:ze,sheenRoughnessMap:Ee,specularMap:rt,specularColorMap:Je,specularIntensityMap:ot,transmission:Ce,transmissionMap:P,thicknessMap:ge,gradientMap:X,opaque:S.transparent===!1&&S.blending===ni&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ve,alphaHash:pe,combine:S.combine,mapUv:ut&&v(S.map.channel),aoMapUv:N&&v(S.aoMap.channel),lightMapUv:qt&&v(S.lightMap.channel),bumpMapUv:it&&v(S.bumpMap.channel),normalMapUv:st&&v(S.normalMap.channel),displacementMapUv:Be&&v(S.displacementMap.channel),emissiveMapUv:gt&&v(S.emissiveMap.channel),metalnessMapUv:Oe&&v(S.metalnessMap.channel),roughnessMapUv:b&&v(S.roughnessMap.channel),anisotropyMapUv:_e&&v(S.anisotropyMap.channel),clearcoatMapUv:Me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&v(S.sheenRoughnessMap.channel),specularMapUv:rt&&v(S.specularMap.channel),specularColorMapUv:Je&&v(S.specularColorMap.channel),specularIntensityMapUv:ot&&v(S.specularIntensityMap.channel),transmissionMapUv:P&&v(S.transmissionMap.channel),thicknessMapUv:ge&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(st||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!j.attributes.uv&&(ut||K),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:be,skinning:k.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:je,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ut&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===pt,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zt,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$e&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&S.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function d(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)y.push(A),y.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(w(y,S),E(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function E(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],A;if(y){let G=wn[y];A=Pn.clone(G.uniforms)}else A=S.uniforms;return A}function O(S,y){let A;for(let G=0,k=h.length;G<k;G++){let q=h[G];if(q.cacheKey===y){A=q,++A.usedTimes;break}}return A===void 0&&(A=new ag(i,y,S,r),h.push(A)),A}function R(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:O,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:I}}function cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Vc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||hg),n.length>1&&n.sort(f||Vc),s.length>1&&s.sort(f||Vc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ug(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gc,i.set(n,[a])):s>=r.length?(a=new Gc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var pg=0;function mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gg(i){let e=new dg,t=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new bt,a=new bt;function o(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,w=0,E=0,M=0,O=0,R=0,C=0;c.sort(mg);for(let S=0,y=c.length;S<y;S++){let A=c[S],G=A.color,k=A.intensity,q=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=G.r*k,u+=G.g*k,f+=G.b*k;else if(A.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(A.sh.coefficients[$],k);C++}else if(A.isDirectionalLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let re=A.shadow,W=t.get(A);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=$,p++}else if(A.isSpotLight){let $=e.get(A);$.position.setFromMatrixPosition(A.matrixWorld),$.color.copy(G).multiplyScalar(k),$.distance=q,$.coneCos=Math.cos(A.angle),$.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),$.decay=A.decay,n.spot[v]=$;let re=A.shadow;if(A.map&&(n.spotLightMap[O]=A.map,O++,re.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=re.matrix,A.castShadow){let W=t.get(A);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=j,M++}v++}else if(A.isRectAreaLight){let $=e.get(A);$.color.copy(G).multiplyScalar(k),$.halfWidth.set(A.width*.5,0,0),$.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=$,m++}else if(A.isPointLight){let $=e.get(A);if($.color.copy(A.color).multiplyScalar(A.intensity),$.distance=A.distance,$.decay=A.decay,A.castShadow){let re=A.shadow,W=t.get(A);W.shadowIntensity=re.intensity,W.shadowBias=re.bias,W.shadowNormalBias=re.normalBias,W.shadowRadius=re.radius,W.shadowMapSize=re.mapSize,W.shadowCameraNear=re.camera.near,W.shadowCameraFar=re.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=A.shadow.matrix,E++}n.point[g]=$,g++}else if(A.isHemisphereLight){let $=e.get(A);$.skyColor.copy(A.color).multiplyScalar(k),$.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[d]=$,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==M||I.numSpotMaps!==O||I.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=M,I.numSpotMaps=O,I.numLightProbes=C,n.version=pg++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let E=c[d];if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Wc(i){let e=new gg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function _g(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wc(i),e.set(s,[o])):r>=a.length?(o=new Wc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jo=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function yg(i,e,t){let n=new Or,s=new Ze,r=new Ze,a=new wt,o=new Jo({depthPacking:cu}),l=new Ko,c={},h=t.maxTextureSize,u={[Cn]:Wt,[Wt]:Cn,[Zt]:Zt},f=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:vg,fragmentShader:xg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let d=this.type;this.render=function(R,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),G=i.state;G.setBlending(An),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=d!==Bn&&this.type===Bn,q=d===Bn&&this.type!==Bn;for(let j=0,$=R.length;j<$;j++){let re=R[j],W=re.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||k===!0||q===!0){let De=this.type!==Bn?{minFilter:Mn,magFilter:Mn}:{};W.map!==null&&W.map.dispose(),W.map=new Lt(s.x,s.y,De),W.map.texture.name=re.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let le=W.getViewportCount();for(let De=0;De<le;De++){let je=W.getViewport(De);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),G.viewport(a),W.updateMatrices(re,De),n=W.getFrustum(),M(C,I,W.camera,re,this.type)}W.isPointLightShadow!==!0&&this.type===Bn&&w(W,I),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,A)};function w(R,C){let I=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Lt(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,I,p,v,null)}function E(R,C,I,S){let y=null,A=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=y.uuid,k=C.uuid,q=c[G];q===void 0&&(q={},c[G]=q);let j=q[k];j===void 0&&(j=y.clone(),q[k]=j,C.addEventListener("dispose",O)),y=j}if(y.visible=C.visible,y.wireframe=C.wireframe,S===Bn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=i.properties.get(y);G.light=I}return y}function M(R,C,I,S,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===Bn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let k=e.update(R),q=R.material;if(Array.isArray(q)){let j=k.groups;for(let $=0,re=j.length;$<re;$++){let W=j[$],he=q[W.materialIndex];if(he&&he.visible){let le=E(R,he,S,y);R.onBeforeShadow(i,R,C,I,k,le,W),i.renderBufferDirect(I,null,k,le,R,W),R.onAfterShadow(i,R,C,I,k,le,W)}}}else if(q.visible){let j=E(R,q,S,y);R.onBeforeShadow(i,R,C,I,k,j,null),i.renderBufferDirect(I,null,k,j,R,null),R.onAfterShadow(i,R,C,I,k,j,null)}}let G=R.children;for(let k=0,q=G.length;k<q;k++)M(G[k],C,I,S,y)}function O(R){R.target.removeEventListener("dispose",O);for(let I in c){let S=c[I],y=R.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var Mg={[to]:no,[io]:ao,[so]:oo,[es]:ro,[no]:to,[ao]:io,[oo]:so,[ro]:es};function Sg(i,e){function t(){let P=!1,ge=new wt,X=null,K=new wt(0,0,0,0);return{setMask:function(ve){X!==ve&&!P&&(i.colorMask(ve,ve,ve,ve),X=ve)},setLocked:function(ve){P=ve},setClear:function(ve,pe,$e,vt,Pt){Pt===!0&&(ve*=vt,pe*=vt,$e*=vt),ge.set(ve,pe,$e,vt),K.equals(ge)===!1&&(i.clearColor(ve,pe,$e,vt),K.copy(ge))},reset:function(){P=!1,X=null,K.set(-1,0,0,0)}}}function n(){let P=!1,ge=!1,X=null,K=null,ve=null;return{setReversed:function(pe){if(ge!==pe){let $e=e.get("EXT_clip_control");ge?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let vt=ve;ve=null,this.setClear(vt)}ge=pe},getReversed:function(){return ge},setTest:function(pe){pe?ce(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(pe){X!==pe&&!P&&(i.depthMask(pe),X=pe)},setFunc:function(pe){if(ge&&(pe=Mg[pe]),K!==pe){switch(pe){case to:i.depthFunc(i.NEVER);break;case no:i.depthFunc(i.ALWAYS);break;case io:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case so:i.depthFunc(i.EQUAL);break;case ro:i.depthFunc(i.GEQUAL);break;case ao:i.depthFunc(i.GREATER);break;case oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=pe}},setLocked:function(pe){P=pe},setClear:function(pe){ve!==pe&&(ge&&(pe=1-pe),i.clearDepth(pe),ve=pe)},reset:function(){P=!1,X=null,K=null,ve=null,ge=!1}}}function s(){let P=!1,ge=null,X=null,K=null,ve=null,pe=null,$e=null,vt=null,Pt=null;return{setTest:function(T){P||(T?ce(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(T){ge!==T&&!P&&(i.stencilMask(T),ge=T)},setFunc:function(T,F,V){(X!==T||K!==F||ve!==V)&&(i.stencilFunc(T,F,V),X=T,K=F,ve=V)},setOp:function(T,F,V){(pe!==T||$e!==F||vt!==V)&&(i.stencilOp(T,F,V),pe=T,$e=F,vt=V)},setLocked:function(T){P=T},setClear:function(T){Pt!==T&&(i.clearStencil(T),Pt=T)},reset:function(){P=!1,ge=null,X=null,K=null,ve=null,pe=null,$e=null,vt=null,Pt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,E=null,M=null,O=null,R=null,C=new He(0,0,0),I=0,S=!1,y=null,A=null,G=null,k=null,q=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,re=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=re>=1):W.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=re>=2);let he=null,le={},De=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),lt=new wt().fromArray(De),J=new wt().fromArray(je);function ae(P,ge,X,K){let ve=new Uint8Array(4),pe=i.createTexture();i.bindTexture(P,pe),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<X;$e++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ge+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return pe}let Ae={};Ae[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(es),it(!1),st(ql),ce(i.CULL_FACE),N(An);function ce(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function be(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function qe(P,ge){return u[P]!==ge?(i.bindFramebuffer(P,ge),u[P]=ge,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Qe(P,ge){let X=p,K=!1;if(P){X=f.get(ge),X===void 0&&(X=[],f.set(ge,X));let ve=P.textures;if(X.length!==ve.length||X[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,$e=ve.length;pe<$e;pe++)X[pe]=i.COLOR_ATTACHMENT0+pe;X.length=ve.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function ut(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let nt={[xi]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Vh]:i.FUNC_REVERSE_SUBTRACT};nt[Gh]=i.MIN,nt[Wh]=i.MAX;let Tt={[Xh]:i.ZERO,[qh]:i.ONE,[$h]:i.SRC_COLOR,[Qa]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[Kh]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[Yh]:i.ONE_MINUS_SRC_COLOR,[eo]:i.ONE_MINUS_SRC_ALPHA,[jh]:i.ONE_MINUS_DST_COLOR,[Jh]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function N(P,ge,X,K,ve,pe,$e,vt,Pt,T){if(P===An){v===!0&&(be(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),P!==zh){if(P!==m||T!==S){if((d!==xi||M!==xi)&&(i.blendEquation(i.FUNC_ADD),d=xi,M=xi),T)switch(P){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,E=null,O=null,R=null,C.set(0,0,0),I=0,m=P,S=T}return}ve=ve||ge,pe=pe||X,$e=$e||K,(ge!==d||ve!==M)&&(i.blendEquationSeparate(nt[ge],nt[ve]),d=ge,M=ve),(X!==w||K!==E||pe!==O||$e!==R)&&(i.blendFuncSeparate(Tt[X],Tt[K],Tt[pe],Tt[$e]),w=X,E=K,O=pe,R=$e),(vt.equals(C)===!1||Pt!==I)&&(i.blendColor(vt.r,vt.g,vt.b,Pt),C.copy(vt),I=Pt),m=P,S=!1}function qt(P,ge){P.side===Zt?be(i.CULL_FACE):ce(i.CULL_FACE);let X=P.side===Wt;ge&&(X=!X),it(X),P.blending===ni&&P.transparent===!1?N(An):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let K=P.stencilWrite;o.setTest(K),K&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function st(P){P!==Oh?(ce(i.CULL_FACE),P!==A&&(P===ql?i.cullFace(i.BACK):P===Bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),A=P}function Be(P){P!==G&&($&&i.lineWidth(P),G=P)}function gt(P,ge,X){P?(ce(i.POLYGON_OFFSET_FILL),(k!==ge||q!==X)&&(i.polygonOffset(ge,X),k=ge,q=X)):be(i.POLYGON_OFFSET_FILL)}function Oe(P){P?ce(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function b(P){P===void 0&&(P=i.TEXTURE0+j-1),he!==P&&(i.activeTexture(P),he=P)}function _(P,ge,X){X===void 0&&(he===null?X=i.TEXTURE0+j-1:X=he);let K=le[X];K===void 0&&(K={type:void 0,texture:void 0},le[X]=K),(K.type!==P||K.texture!==ge)&&(he!==X&&(i.activeTexture(X),he=X),i.bindTexture(P,ge||Ae[P]),K.type=P,K.texture=ge)}function B(){let P=le[he];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ze(P){lt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),lt.copy(P))}function Ee(P){J.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),J.copy(P))}function rt(P,ge){let X=c.get(ge);X===void 0&&(X=new WeakMap,c.set(ge,X));let K=X.get(P);K===void 0&&(K=i.getUniformBlockIndex(ge,P.name),X.set(P,K))}function Je(P,ge){let K=c.get(ge).get(P);l.get(ge)!==K&&(i.uniformBlockBinding(ge,K,P.__bindingPointIndex),l.set(ge,K))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,le={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,E=null,M=null,O=null,R=null,C=new He(0,0,0),I=0,S=!1,y=null,A=null,G=null,k=null,q=null,lt.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:be,bindFramebuffer:qe,drawBuffers:Qe,useProgram:ut,setBlending:N,setMaterial:qt,setFlipSided:it,setCullFace:st,setLineWidth:Be,setPolygonOffset:gt,setScissorTest:Oe,activeTexture:b,bindTexture:_,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Se,texImage3D:ke,updateUBOMapping:rt,uniformBlockBinding:Je,texStorage2D:se,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Ce,compressedTexSubImage2D:_e,compressedTexSubImage3D:Me,scissor:ze,viewport:Ee,reset:ot}}function Xc(i,e,t,n){let s=bg(n);switch(t){case ah:return i*e;case lh:return i*e;case ch:return i*e*2;case hh:return i*e/s.components*s.byteLength;case bl:return i*e/s.components*s.byteLength;case uh:return i*e*2/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case yn:return i*e*4/s.components*s.byteLength;case wl:return i*e*4/s.components*s.byteLength;case Er:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:case mo:return Math.max(i,16)*Math.max(e,8)/4;case uo:case po:return Math.max(i,8)*Math.max(e,8)/2;case go:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cr:case Do:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dh:case No:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(i){switch(i){case Vn:case ih:return{byteLength:1,components:1};case Ps:case sh:case jt:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case wi:case yl:case kn:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Eg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):Ls("canvas")}function v(b,_,B){let Y=1,Q=Oe(b);if((Q.width>B||Q.height>B)&&(Y=B/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let Z=Math.floor(Y*Q.width),Ce=Math.floor(Y*Q.height);u===void 0&&(u=g(Z,Ce));let _e=_?g(Z,Ce):u;return _e.width=Z,_e.height=Ce,_e.getContext("2d").drawImage(b,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Z+"x"+Ce+")."),_e}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),b;return b}function m(b){return b.generateMipmaps}function d(b){i.generateMipmap(b)}function w(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,_,B,Y,Q=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=_;if(_===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),_===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){let Ce=Q?jr:at.getTransfer(Y);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Ce===pt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(b,_){let B;return b?_===null||_===wi||_===is?B=i.DEPTH24_STENCIL8:_===kn?B=i.DEPTH32F_STENCIL8:_===Ps&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===wi||_===is?B=i.DEPTH_COMPONENT24:_===kn?B=i.DEPTH_COMPONENT32F:_===Ps&&(B=i.DEPTH_COMPONENT16),B}function O(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Mn&&b.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function R(b){let _=b.target;_.removeEventListener("dispose",R),I(_),_.isVideoTexture&&h.delete(_)}function C(b){let _=b.target;_.removeEventListener("dispose",C),y(_)}function I(b){let _=n.get(b);if(_.__webglInit===void 0)return;let B=b.source,Y=f.get(B);if(Y){let Q=Y[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(b),Object.keys(Y).length===0&&f.delete(B)}n.remove(b)}function S(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let B=b.source,Y=f.get(B);delete Y[_.__cacheKey],a.memory.textures--}function y(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(_.__webglFramebuffer[Y]))for(let Q=0;Q<_.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[Y]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Y])}else{if(Array.isArray(_.__webglFramebuffer))for(let Y=0;Y<_.__webglFramebuffer.length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[Y]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Y=0;Y<_.__webglColorRenderbuffer.length;Y++)_.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Y]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=b.textures;for(let Y=0,Q=B.length;Y<Q;Y++){let Z=n.get(B[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(b)}let A=0;function G(){A=0}function k(){let b=A;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),A+=1,b}function q(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function j(b,_){let B=n.get(b);if(b.isVideoTexture&&Be(b),b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,b,_);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function $(b,_){let B=n.get(b);if(b.version>0&&B.__version!==b.version){J(B,b,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function re(b,_){let B=n.get(b);if(b.version>0&&B.__version!==b.version){J(B,b,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function W(b,_){let B=n.get(b);if(b.version>0&&B.__version!==b.version){ae(B,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let he={[Ei]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},le={[Mn]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},De={[du]:i.NEVER,[vu]:i.ALWAYS,[fu]:i.LESS,[fh]:i.LEQUAL,[pu]:i.EQUAL,[_u]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function je(b,_){if(_.type===kn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===Ma||_.magFilter===Qs||_.magFilter===bi||_.minFilter===dn||_.minFilter===Ma||_.minFilter===Qs||_.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,he[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,he[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,he[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,le[_.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,De[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Mn||_.minFilter!==Qs&&_.minFilter!==bi||_.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function lt(b,_){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",R));let Y=_.source,Q=f.get(Y);Q===void 0&&(Q={},f.set(Y,Q));let Z=q(_);if(Z!==b.__cacheKey){Q[Z]===void 0&&(Q[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[Z].usedTimes++;let Ce=Q[b.__cacheKey];Ce!==void 0&&(Q[b.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(_)),b.__cacheKey=Z,b.__webglTexture=Q[Z].texture}return B}function J(b,_,B){let Y=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=lt(b,_),Z=_.source;t.bindTexture(Y,b.__webglTexture,i.TEXTURE0+B);let Ce=n.get(Z);if(Z.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+B);let _e=at.getPrimaries(at.workingColorSpace),Me=_.colorSpace===ti?null:at.getPrimaries(_.colorSpace),se=_.colorSpace===ti||_e===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ie=v(_.image,!1,s.maxTextureSize);ie=gt(_,ie);let Se=r.convert(_.format,_.colorSpace),ke=r.convert(_.type),ze=E(_.internalFormat,Se,ke,_.colorSpace,_.isVideoTexture);je(Y,_);let Ee,rt=_.mipmaps,Je=_.isVideoTexture!==!0,ot=Ce.__version===void 0||Q===!0,P=Z.dataReady,ge=O(_,ie);if(_.isDepthTexture)ze=M(_.format===ss,_.type),ot&&(Je?t.texStorage2D(i.TEXTURE_2D,1,ze,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,ze,ie.width,ie.height,0,Se,ke,null));else if(_.isDataTexture)if(rt.length>0){Je&&ot&&t.texStorage2D(i.TEXTURE_2D,ge,ze,rt[0].width,rt[0].height);for(let X=0,K=rt.length;X<K;X++)Ee=rt[X],Je?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Se,ke,Ee.data);_.generateMipmaps=!1}else Je?(ot&&t.texStorage2D(i.TEXTURE_2D,ge,ze,ie.width,ie.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Se,ke,ie.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ie.width,ie.height,0,Se,ke,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Je&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ze,rt[0].width,rt[0].height,ie.depth);for(let X=0,K=rt.length;X<K;X++)if(Ee=rt[X],_.format!==yn)if(Se!==null)if(Je){if(P)if(_.layerUpdates.size>0){let ve=Xc(Ee.width,Ee.height,_.format,_.type);for(let pe of _.layerUpdates){let $e=Ee.data.subarray(pe*ve/Ee.data.BYTES_PER_ELEMENT,(pe+1)*ve/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,pe,Ee.width,Ee.height,1,Se,$e)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,ie.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,ze,Ee.width,Ee.height,ie.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ee.width,Ee.height,ie.depth,Se,ke,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,ze,Ee.width,Ee.height,ie.depth,0,Se,ke,Ee.data)}else{Je&&ot&&t.texStorage2D(i.TEXTURE_2D,ge,ze,rt[0].width,rt[0].height);for(let X=0,K=rt.length;X<K;X++)Ee=rt[X],_.format!==yn?Se!==null?Je?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ee.width,Ee.height,Se,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,X,ze,Ee.width,Ee.height,0,Se,ke,Ee.data)}else if(_.isDataArrayTexture)if(Je){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,ze,ie.width,ie.height,ie.depth),P)if(_.layerUpdates.size>0){let X=Xc(ie.width,ie.height,_.format,_.type);for(let K of _.layerUpdates){let ve=ie.data.subarray(K*X/ie.data.BYTES_PER_ELEMENT,(K+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,Se,ke,ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Se,ke,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ie.width,ie.height,ie.depth,0,Se,ke,ie.data);else if(_.isData3DTexture)Je?(ot&&t.texStorage3D(i.TEXTURE_3D,ge,ze,ie.width,ie.height,ie.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Se,ke,ie.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ie.width,ie.height,ie.depth,0,Se,ke,ie.data);else if(_.isFramebufferTexture){if(ot)if(Je)t.texStorage2D(i.TEXTURE_2D,ge,ze,ie.width,ie.height);else{let X=ie.width,K=ie.height;for(let ve=0;ve<ge;ve++)t.texImage2D(i.TEXTURE_2D,ve,ze,X,K,0,Se,ke,null),X>>=1,K>>=1}}else if(rt.length>0){if(Je&&ot){let X=Oe(rt[0]);t.texStorage2D(i.TEXTURE_2D,ge,ze,X.width,X.height)}for(let X=0,K=rt.length;X<K;X++)Ee=rt[X],Je?P&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Se,ke,Ee):t.texImage2D(i.TEXTURE_2D,X,ze,Se,ke,Ee);_.generateMipmaps=!1}else if(Je){if(ot){let X=Oe(ie);t.texStorage2D(i.TEXTURE_2D,ge,ze,X.width,X.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,ke,ie)}else t.texImage2D(i.TEXTURE_2D,0,ze,Se,ke,ie);m(_)&&d(Y),Ce.__version=Z.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ae(b,_,B){if(_.image.length!==6)return;let Y=lt(b,_),Q=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);let Z=n.get(Q);if(Q.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+B);let Ce=at.getPrimaries(at.workingColorSpace),_e=_.colorSpace===ti?null:at.getPrimaries(_.colorSpace),Me=_.colorSpace===ti||Ce===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let se=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,Se=[];for(let K=0;K<6;K++)!se&&!ie?Se[K]=v(_.image[K],!0,s.maxCubemapSize):Se[K]=ie?_.image[K].image:_.image[K],Se[K]=gt(_,Se[K]);let ke=Se[0],ze=r.convert(_.format,_.colorSpace),Ee=r.convert(_.type),rt=E(_.internalFormat,ze,Ee,_.colorSpace),Je=_.isVideoTexture!==!0,ot=Z.__version===void 0||Y===!0,P=Q.dataReady,ge=O(_,ke);je(i.TEXTURE_CUBE_MAP,_);let X;if(se){Je&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,rt,ke.width,ke.height);for(let K=0;K<6;K++){X=Se[K].mipmaps;for(let ve=0;ve<X.length;ve++){let pe=X[ve];_.format!==yn?ze!==null?Je?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,pe.width,pe.height,ze,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,rt,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,pe.width,pe.height,ze,Ee,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,rt,pe.width,pe.height,0,ze,Ee,pe.data)}}}else{if(X=_.mipmaps,Je&&ot){X.length>0&&ge++;let K=Oe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,rt,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Je?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se[K].width,Se[K].height,ze,Ee,Se[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,Se[K].width,Se[K].height,0,ze,Ee,Se[K].data);for(let ve=0;ve<X.length;ve++){let $e=X[ve].image[K].image;Je?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,$e.width,$e.height,ze,Ee,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,rt,$e.width,$e.height,0,ze,Ee,$e.data)}}else{Je?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ze,Ee,Se[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,rt,ze,Ee,Se[K]);for(let ve=0;ve<X.length;ve++){let pe=X[ve];Je?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,ze,Ee,pe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,rt,ze,Ee,pe.image[K])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),Z.__version=Q.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function Ae(b,_,B,Y,Q,Z){let Ce=r.convert(B.format,B.colorSpace),_e=r.convert(B.type),Me=E(B.internalFormat,Ce,_e,B.colorSpace),se=n.get(_),ie=n.get(B);if(ie.__renderTarget=_,!se.__hasExternalTextures){let Se=Math.max(1,_.width>>Z),ke=Math.max(1,_.height>>Z);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,Z,Me,Se,ke,_.depth,0,Ce,_e,null):t.texImage2D(Q,Z,Me,Se,ke,0,Ce,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,ie.__webglTexture,0,it(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(b,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let Y=_.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,Z=M(_.stencilBuffer,Q),Ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=it(_);st(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Z,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,b)}else{let Y=_.textures;for(let Q=0;Q<Y.length;Q++){let Z=Y[Q],Ce=r.convert(Z.format,Z.colorSpace),_e=r.convert(Z.type),Me=E(Z.internalFormat,Ce,_e,Z.colorSpace),se=it(_);B&&st(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Me,_.width,_.height):st(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Me,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(_.depthTexture);Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let Q=Y.__webglTexture,Z=it(_);if(_.depthTexture.format===Ki)st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===ss)st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function qe(b){let _=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Y){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=Y}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");be(_.__webglFramebuffer,b)}else if(B){_.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Y]),_.__webglDepthbuffer[Y]===void 0)_.__webglDepthbuffer[Y]=i.createRenderbuffer(),ce(_.__webglDepthbuffer[Y],b,!1);else{let Q=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ce(_.__webglDepthbuffer,b,!1);else{let Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(b,_,B){let Y=n.get(b);_!==void 0&&Ae(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&qe(b)}function ut(b){let _=b.texture,B=n.get(b),Y=n.get(_);b.addEventListener("dispose",C);let Q=b.textures,Z=b.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=_.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[_e]=[];for(let Me=0;Me<_.mipmaps.length;Me++)B.__webglFramebuffer[_e][Me]=i.createFramebuffer()}else B.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let _e=0;_e<_.mipmaps.length;_e++)B.__webglFramebuffer[_e]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let _e=0,Me=Q.length;_e<Me;_e++){let se=n.get(Q[_e]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&st(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let _e=0;_e<Q.length;_e++){let Me=Q[_e];B.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[_e]);let se=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),Se=E(Me.internalFormat,se,ie,Me.colorSpace,b.isXRRenderTarget===!0),ke=it(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,B.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),je(i.TEXTURE_CUBE_MAP,_);for(let _e=0;_e<6;_e++)if(_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Ae(B.__webglFramebuffer[_e][Me],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Me);else Ae(B.__webglFramebuffer[_e],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let _e=0,Me=Q.length;_e<Me;_e++){let se=Q[_e],ie=n.get(se);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),je(i.TEXTURE_2D,se),Ae(B.__webglFramebuffer,b,se,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),m(se)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(_e=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,Y.__webglTexture),je(_e,_),_.mipmaps&&_.mipmaps.length>0)for(let Me=0;Me<_.mipmaps.length;Me++)Ae(B.__webglFramebuffer[Me],b,_,i.COLOR_ATTACHMENT0,_e,Me);else Ae(B.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,_e,0);m(_)&&d(_e),t.unbindTexture()}b.depthBuffer&&qe(b)}function nt(b){let _=b.textures;for(let B=0,Y=_.length;B<Y;B++){let Q=_[B];if(m(Q)){let Z=w(b),Ce=n.get(Q).__webglTexture;t.bindTexture(Z,Ce),d(Z),t.unbindTexture()}}}let Tt=[],N=[];function qt(b){if(b.samples>0){if(st(b)===!1){let _=b.textures,B=b.width,Y=b.height,Q=i.COLOR_BUFFER_BIT,Z=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(b),_e=_.length>1;if(_e)for(let Me=0;Me<_.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<_.length;Me++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let se=n.get(_[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,B,Y,0,0,B,Y,Q,i.NEAREST),l===!0&&(Tt.length=0,N.length=0,Tt.push(i.COLOR_ATTACHMENT0+Me),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Tt.push(Z),N.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Me=0;Me<_.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let se=n.get(_[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function it(b){return Math.min(s.maxSamples,b.samples)}function st(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Be(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function gt(b,_){let B=b.colorSpace,Y=b.format,Q=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==hs&&B!==ti&&(at.getTransfer(B)===pt?(Y!==yn||Q!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function Oe(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=$,this.setTexture3D=re,this.setTextureCube=W,this.rebindTextures=Qe,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=st}function wg(i,e){function t(n,s=ti){let r,a=at.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===wi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===yn)return i.RGBA;if(n===lh)return i.LUMINANCE;if(n===ch)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===hh)return i.RED;if(n===bl)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===El)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===Er||n===wr||n===Tr||n===Ar)if(a===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===go||n===_o||n===vo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===go||n===_o)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xo||n===yo||n===Mo||n===So||n===bo||n===Eo||n===wo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cr||n===Do||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cr)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===No||n===Fo||n===Oo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jo=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cg=`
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

}`,Qo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:Ag,fragmentShader:Cg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new Qo,m=t.getContextAttributes(),d=null,w=null,E=[],M=[],O=new Ze,R=null,C=new kt;C.viewport=new wt;let I=new kt;I.viewport=new wt;let S=[C,I],y=new jo,A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=E[J];return ae===void 0&&(ae=new Rs,E[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=E[J];return ae===void 0&&(ae=new Rs,E[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=E[J];return ae===void 0&&(ae=new Rs,E[J]=ae),ae.getHandSpace()};function k(J){let ae=M.indexOf(J.inputSource);if(ae===-1)return;let Ae=E[ae];Ae!==void 0&&(Ae.update(J.inputSource,J.frame,c||a),Ae.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",j);for(let J=0;J<E.length;J++){let ae=M[J];ae!==null&&(M[J]=null,E[J].disconnect(ae))}A=null,G=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Lt(p.framebufferWidth,p.framebufferHeight,{format:yn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,Ae=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?ss:Ki,Ae=m.stencil?is:wi);let be={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(be),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Lt(f.textureWidth,f.textureHeight,{format:yn,type:Vn,depthTexture:new kr(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(J){for(let ae=0;ae<J.removed.length;ae++){let Ae=J.removed[ae],ce=M.indexOf(Ae);ce>=0&&(M[ce]=null,E[ce].disconnect(Ae))}for(let ae=0;ae<J.added.length;ae++){let Ae=J.added[ae],ce=M.indexOf(Ae);if(ce===-1){for(let qe=0;qe<E.length;qe++)if(qe>=M.length){M.push(Ae),ce=qe;break}else if(M[qe]===null){M[qe]=Ae,ce=qe;break}if(ce===-1)break}let be=E[ce];be&&be.connect(Ae)}}let $=new D,re=new D;function W(J,ae,Ae){$.setFromMatrixPosition(ae.matrixWorld),re.setFromMatrixPosition(Ae.matrixWorld);let ce=$.distanceTo(re),be=ae.projectionMatrix.elements,qe=Ae.projectionMatrix.elements,Qe=be[14]/(be[10]-1),ut=be[14]/(be[10]+1),nt=(be[9]+1)/be[5],Tt=(be[9]-1)/be[5],N=(be[8]-1)/be[0],qt=(qe[8]+1)/qe[0],it=Qe*N,st=Qe*qt,Be=ce/(-N+qt),gt=Be*-N;if(ae.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(gt),J.translateZ(Be),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),be[10]===-1)J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{let Oe=Qe+Be,b=ut+Be,_=it-gt,B=st+(ce-gt),Y=nt*ut/b*Oe,Q=Tt*ut/b*Oe;J.projectionMatrix.makePerspective(_,B,Y,Q,Oe,b),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function he(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ae=J.near,Ae=J.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),y.near=I.near=C.near=ae,y.far=I.far=C.far=Ae,(A!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,G=y.far),C.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,y.layers.mask=C.layers.mask|I.layers.mask;let ce=J.parent,be=y.cameras;he(y,ce);for(let qe=0;qe<be.length;qe++)he(be[qe],ce);be.length===2?W(y,C,I):y.projectionMatrix.copy(C.projectionMatrix),le(J,y,ce)};function le(J,ae,Ae){Ae===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(Ae.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Is*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let De=null;function je(J,ae){if(h=ae.getViewerPose(c||a),g=ae,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ce=!1;Ae.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let qe=0;qe<Ae.length;qe++){let Qe=Ae[qe],ut=null;if(p!==null)ut=p.getViewport(Qe);else{let Tt=u.getViewSubImage(f,Qe);ut=Tt.viewport,qe===0&&(e.setRenderTargetTextures(w,Tt.colorTexture,f.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(w))}let nt=S[qe];nt===void 0&&(nt=new kt,nt.layers.enable(qe),nt.viewport=new wt,S[qe]=nt),nt.matrix.fromArray(Qe.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Qe.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ut.x,ut.y,ut.width,ut.height),qe===0&&(y.matrix.copy(nt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push(nt)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")){let qe=u.getDepthInformation(Ae[0]);qe&&qe.isValid&&qe.texture&&v.init(e,qe,s.renderState)}}for(let Ae=0;Ae<E.length;Ae++){let ce=M[Ae],be=E[Ae];ce!==null&&be!==void 0&&be.update(ce,ae,c||a)}De&&De(J,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let lt=new _h;lt.setAnimationLoop(je),this.setAnimationLoop=function(J){De=J},this.dispose=function(){}}},_i=new Gn,Rg=new bt;function Pg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,gh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,E):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,M=w.envMapRotation;E&&(m.envMap.value=E,_i.copy(M),_i.x*=-1,_i.y*=-1,_i.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(_i)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ig(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let M=E.program;n.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let O=E.program;n.updateUBOMapping(w,O);let R=e.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let E=u();w.__bindingPointIndex=E;let M=i.createBuffer(),O=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],M=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,C=M.length;R<C;R++){let I=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,y=I.length;S<y;S++){let A=I[S];if(p(A,R,S,O)===!0){let G=A.__offset,k=Array.isArray(A.value)?A.value:[A.value],q=0;for(let j=0;j<k.length;j++){let $=k[j],re=v($);typeof $=="number"||typeof $=="boolean"?(A.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,G+q,A.__data)):$.isMatrix3?(A.__data[0]=$.elements[0],A.__data[1]=$.elements[1],A.__data[2]=$.elements[2],A.__data[3]=0,A.__data[4]=$.elements[3],A.__data[5]=$.elements[4],A.__data[6]=$.elements[5],A.__data[7]=0,A.__data[8]=$.elements[6],A.__data[9]=$.elements[7],A.__data[10]=$.elements[8],A.__data[11]=0):($.toArray(A.__data,q),q+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,E,M,O){let R=w.value,C=E+"_"+M;if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:O[C]=R.clone(),!0;{let I=O[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return O[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function g(w){let E=w.uniforms,M=0,O=16;for(let C=0,I=E.length;C<I;C++){let S=Array.isArray(E[C])?E[C]:[E[C]];for(let y=0,A=S.length;y<A;y++){let G=S[y],k=Array.isArray(G.value)?G.value:[G.value];for(let q=0,j=k.length;q<j;q++){let $=k[q],re=v($),W=M%O,he=W%re.boundary,le=W+he;M+=he,le!==0&&O-le<re.storage&&(M+=O-le),G.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=re.storage}}}let R=M%O;return R>0&&(M+=O-R),w.__size=M,w.__cache={},this}function v(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){let E=w.target;E.removeEventListener("dispose",m);let M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var zr=class{constructor(e={}){let{canvas:t=Nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=ii,this.toneMappingExposure=1;let M=this,O=!1,R=0,C=0,I=null,S=-1,y=null,A=new wt,G=new wt,k=null,q=new He(0),j=0,$=t.width,re=t.height,W=1,he=null,le=null,De=new wt(0,0,$,re),je=new wt(0,0,$,re),lt=!1,J=new Or,ae=!1,Ae=!1,ce=new bt,be=new bt,qe=new D,Qe=new wt,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Tt(){return I===null?W:1}let N=n;function qt(x,L){return t.getContext(x,L)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fl}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),N===null){let L="webgl2";if(N=qt(L,x),N===null)throw qt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let it,st,Be,gt,Oe,b,_,B,Y,Q,Z,Ce,_e,Me,se,ie,Se,ke,ze,Ee,rt,Je,ot,P;function ge(){it=new $p(N),it.init(),Je=new wg(N,it),st=new Hp(N,it,e,Je),Be=new Sg(N,it),st.reverseDepthBuffer&&f&&Be.buffers.depth.setReversed(!0),gt=new Jp(N),Oe=new cg,b=new Eg(N,it,Be,Oe,st,Je,gt),_=new Gp(M),B=new qp(M),Y=new nd(N),ot=new kp(N,Y),Q=new Yp(N,Y,gt,ot),Z=new jp(N,Q,Y,gt),ze=new Kp(N,st,b),ie=new Vp(Oe),Ce=new lg(M,_,B,it,st,ot,ie),_e=new Pg(M,Oe),Me=new ug,se=new _g(it),ke=new Bp(M,_,B,Be,Z,p,l),Se=new yg(M,Z,st),P=new Ig(N,gt,st,Be),Ee=new zp(N,it,gt),rt=new Zp(N,it,gt),gt.programs=Ce.programs,M.capabilities=st,M.extensions=it,M.properties=Oe,M.renderLists=Me,M.shadowMap=Se,M.state=Be,M.info=gt}ge();let X=new el(M,N);this.xr=X,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let x=it.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=it.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(x){x!==void 0&&(W=x,this.setSize($,re,!1))},this.getSize=function(x){return x.set($,re)},this.setSize=function(x,L,z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,re=L,t.width=Math.floor(x*W),t.height=Math.floor(L*W),z===!0&&(t.style.width=x+"px",t.style.height=L+"px"),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set($*W,re*W).floor()},this.setDrawingBufferSize=function(x,L,z){$=x,re=L,W=z,t.width=Math.floor(x*z),t.height=Math.floor(L*z),this.setViewport(0,0,x,L)},this.getCurrentViewport=function(x){return x.copy(A)},this.getViewport=function(x){return x.copy(De)},this.setViewport=function(x,L,z,H){x.isVector4?De.set(x.x,x.y,x.z,x.w):De.set(x,L,z,H),Be.viewport(A.copy(De).multiplyScalar(W).round())},this.getScissor=function(x){return x.copy(je)},this.setScissor=function(x,L,z,H){x.isVector4?je.set(x.x,x.y,x.z,x.w):je.set(x,L,z,H),Be.scissor(G.copy(je).multiplyScalar(W).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(x){Be.setScissorTest(lt=x)},this.setOpaqueSort=function(x){he=x},this.setTransparentSort=function(x){le=x},this.getClearColor=function(x){return x.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(x=!0,L=!0,z=!0){let H=0;if(x){let U=!1;if(I!==null){let ne=I.texture.format;U=ne===wl||ne===El||ne===bl}if(U){let ne=I.texture.type,xe=ne===Vn||ne===wi||ne===Ps||ne===is||ne===Ml||ne===Sl,Te=ke.getClearColor(),Re=ke.getClearAlpha(),Pe=Te.r,Ge=Te.g,we=Te.b;xe?(g[0]=Pe,g[1]=Ge,g[2]=we,g[3]=Re,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Pe,v[1]=Ge,v[2]=we,v[3]=Re,N.clearBufferiv(N.COLOR,0,v))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT),z&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Me.dispose(),se.dispose(),Oe.dispose(),_.dispose(),B.dispose(),Z.dispose(),ot.dispose(),P.dispose(),Ce.dispose(),X.dispose(),X.removeEventListener("sessionstart",ee),X.removeEventListener("sessionend",oe),ue.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let x=gt.autoReset,L=Se.enabled,z=Se.autoUpdate,H=Se.needsUpdate,U=Se.type;ge(),gt.autoReset=x,Se.enabled=L,Se.autoUpdate=z,Se.needsUpdate=H,Se.type=U}function pe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function $e(x){let L=x.target;L.removeEventListener("dispose",$e),vt(L)}function vt(x){Pt(x),Oe.remove(x)}function Pt(x){let L=Oe.get(x).programs;L!==void 0&&(L.forEach(function(z){Ce.releaseProgram(z)}),x.isShaderMaterial&&Ce.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,z,H,U,ne){L===null&&(L=ut);let xe=U.isMesh&&U.matrixWorld.determinant()<0,Te=Qt(x,L,z,H,U);Be.setMaterial(H,xe);let Re=z.index,Pe=1;if(H.wireframe===!0){if(Re=Q.getWireframeAttribute(z),Re===void 0)return;Pe=2}let Ge=z.drawRange,we=z.attributes.position,ct=Ge.start*Pe,xt=(Ge.start+Ge.count)*Pe;ne!==null&&(ct=Math.max(ct,ne.start*Pe),xt=Math.min(xt,(ne.start+ne.count)*Pe)),Re!==null?(ct=Math.max(ct,0),xt=Math.min(xt,Re.count)):we!=null&&(ct=Math.max(ct,0),xt=Math.min(xt,we.count));let Mt=xt-ct;if(Mt<0||Mt===1/0)return;ot.setup(U,H,Te,z,Re);let en,dt=Ee;if(Re!==null&&(en=Y.get(Re),dt=rt,dt.setIndex(en)),U.isMesh)H.wireframe===!0?(Be.setLineWidth(H.wireframeLinewidth*Tt()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(U.isLine){let Ne=H.linewidth;Ne===void 0&&(Ne=1),Be.setLineWidth(Ne*Tt()),U.isLineSegments?dt.setMode(N.LINES):U.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else U.isPoints?dt.setMode(N.POINTS):U.isSprite&&dt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)dt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))dt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Ne=U._multiDrawStarts,Ln=U._multiDrawCounts,ft=U._multiDrawCount,mn=Re?Y.get(Re).bytesPerElement:1,Ui=Oe.get(H).currentProgram.getUniforms();for(let rn=0;rn<ft;rn++)Ui.setValue(N,"_gl_DrawID",rn),dt.render(Ne[rn]/mn,Ln[rn])}else if(U.isInstancedMesh)dt.renderInstances(ct,Mt,U.count);else if(z.isInstancedBufferGeometry){let Ne=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ln=Math.min(z.instanceCount,Ne);dt.renderInstances(ct,Mt,Ln)}else dt.render(ct,Mt)};function T(x,L,z){x.transparent===!0&&x.side===Zt&&x.forceSinglePass===!1?(x.side=Wt,x.needsUpdate=!0,Ct(x,L,z),x.side=Cn,x.needsUpdate=!0,Ct(x,L,z),x.side=Zt):Ct(x,L,z)}this.compile=function(x,L,z=null){z===null&&(z=x),d=se.get(z),d.init(L),E.push(d),z.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),x!==z&&x.traverseVisible(function(U){U.isLight&&U.layers.test(L.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let H=new Set;return x.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let ne=U.material;if(ne)if(Array.isArray(ne))for(let xe=0;xe<ne.length;xe++){let Te=ne[xe];T(Te,z,U),H.add(Te)}else T(ne,z,U),H.add(ne)}),E.pop(),d=null,H},this.compileAsync=function(x,L,z=null){let H=this.compile(x,L,z);return new Promise(U=>{function ne(){if(H.forEach(function(xe){Oe.get(xe).currentProgram.isReady()&&H.delete(xe)}),H.size===0){U(x);return}setTimeout(ne,10)}it.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let F=null;function V(x){F&&F(x)}function ee(){ue.stop()}function oe(){ue.start()}let ue=new _h;ue.setAnimationLoop(V),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(x){F=x,X.setAnimationLoop(x),x===null?ue.stop():ue.start()},X.addEventListener("sessionstart",ee),X.addEventListener("sessionend",oe),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(L),L=X.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,L,I),d=se.get(x,E.length),d.init(L),E.push(d),be.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),J.setFromProjectionMatrix(be),Ae=this.localClippingEnabled,ae=ie.init(this.clippingPlanes,Ae),m=Me.get(x,w.length),m.init(),w.push(m),X.enabled===!0&&X.isPresenting===!0){let ne=M.xr.getDepthSensingMesh();ne!==null&&Le(ne,L,-1/0,M.sortObjects)}Le(x,L,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(he,le),nt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,nt&&ke.addToRenderList(m,x),this.info.render.frame++,ae===!0&&ie.beginShadows();let z=d.state.shadowsArray;Se.render(z,x,L),ae===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,U=m.transmissive;if(d.setupLights(),L.isArrayCamera){let ne=L.cameras;if(U.length>0)for(let xe=0,Te=ne.length;xe<Te;xe++){let Re=ne[xe];Ue(H,U,x,Re)}nt&&ke.render(x);for(let xe=0,Te=ne.length;xe<Te;xe++){let Re=ne[xe];ye(m,x,Re,Re.viewport)}}else U.length>0&&Ue(H,U,x,L),nt&&ke.render(x),ye(m,x,L);I!==null&&(b.updateMultisampleRenderTarget(I),b.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(M,x,L),ot.resetDefaultState(),S=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],ae===!0&&ie.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Le(x,L,z,H){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||J.intersectsSprite(x)){H&&Qe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(be);let xe=Z.update(x),Te=x.material;Te.visible&&m.push(x,xe,Te,z,Qe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||J.intersectsObject(x))){let xe=Z.update(x),Te=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Qe.copy(x.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(x.matrixWorld).applyMatrix4(be)),Array.isArray(Te)){let Re=xe.groups;for(let Pe=0,Ge=Re.length;Pe<Ge;Pe++){let we=Re[Pe],ct=Te[we.materialIndex];ct&&ct.visible&&m.push(x,xe,ct,z,Qe.z,we)}}else Te.visible&&m.push(x,xe,Te,z,Qe.z,null)}}let ne=x.children;for(let xe=0,Te=ne.length;xe<Te;xe++)Le(ne[xe],L,z,H)}function ye(x,L,z,H){let U=x.opaque,ne=x.transmissive,xe=x.transparent;d.setupLightsView(z),ae===!0&&ie.setGlobalState(M.clippingPlanes,z),H&&Be.viewport(A.copy(H)),U.length>0&&Xe(U,L,z),ne.length>0&&Xe(ne,L,z),xe.length>0&&Xe(xe,L,z),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Ue(x,L,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new Lt(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?jt:Vn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ne=d.state.transmissionRenderTarget[H.id],xe=H.viewport||A;ne.setSize(xe.z,xe.w);let Te=M.getRenderTarget();M.setRenderTarget(ne),M.getClearColor(q),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),nt&&ke.render(z);let Re=M.toneMapping;M.toneMapping=ii;let Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),ae===!0&&ie.setGlobalState(M.clippingPlanes,H),Xe(x,z,H),b.updateMultisampleRenderTarget(ne),b.updateRenderTargetMipmap(ne),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let we=0,ct=L.length;we<ct;we++){let xt=L[we],Mt=xt.object,en=xt.geometry,dt=xt.material,Ne=xt.group;if(dt.side===Zt&&Mt.layers.test(H.layers)){let Ln=dt.side;dt.side=Wt,dt.needsUpdate=!0,ht(Mt,z,H,en,dt,Ne),dt.side=Ln,dt.needsUpdate=!0,Ge=!0}}Ge===!0&&(b.updateMultisampleRenderTarget(ne),b.updateRenderTargetMipmap(ne))}M.setRenderTarget(Te),M.setClearColor(q,j),Pe!==void 0&&(H.viewport=Pe),M.toneMapping=Re}function Xe(x,L,z){let H=L.isScene===!0?L.overrideMaterial:null;for(let U=0,ne=x.length;U<ne;U++){let xe=x[U],Te=xe.object,Re=xe.geometry,Pe=H===null?xe.material:H,Ge=xe.group;Te.layers.test(z.layers)&&ht(Te,L,z,Re,Pe,Ge)}}function ht(x,L,z,H,U,ne){x.onBeforeRender(M,L,z,H,U,ne),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),U.onBeforeRender(M,L,z,H,x,ne),U.transparent===!0&&U.side===Zt&&U.forceSinglePass===!1?(U.side=Wt,U.needsUpdate=!0,M.renderBufferDirect(z,L,H,U,x,ne),U.side=Cn,U.needsUpdate=!0,M.renderBufferDirect(z,L,H,U,x,ne),U.side=Zt):M.renderBufferDirect(z,L,H,U,x,ne),x.onAfterRender(M,L,z,H,U,ne)}function Ct(x,L,z){L.isScene!==!0&&(L=ut);let H=Oe.get(x),U=d.state.lights,ne=d.state.shadowsArray,xe=U.state.version,Te=Ce.getParameters(x,U.state,ne,L,z),Re=Ce.getProgramCacheKey(Te),Pe=H.programs;H.environment=x.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(x.isMeshStandardMaterial?B:_).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",$e),Pe=new Map,H.programs=Pe);let Ge=Pe.get(Re);if(Ge!==void 0){if(H.currentProgram===Ge&&H.lightsStateVersion===xe)return pn(x,Te),Ge}else Te.uniforms=Ce.getUniforms(x),x.onBeforeCompile(Te,M),Ge=Ce.acquireProgram(Te,Re),Pe.set(Re,Ge),H.uniforms=Te.uniforms;let we=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=ie.uniform),pn(x,Te),H.needsLights=js(x),H.lightsStateVersion=xe,H.needsLights&&(we.ambientLightColor.value=U.state.ambient,we.lightProbe.value=U.state.probe,we.directionalLights.value=U.state.directional,we.directionalLightShadows.value=U.state.directionalShadow,we.spotLights.value=U.state.spot,we.spotLightShadows.value=U.state.spotShadow,we.rectAreaLights.value=U.state.rectArea,we.ltc_1.value=U.state.rectAreaLTC1,we.ltc_2.value=U.state.rectAreaLTC2,we.pointLights.value=U.state.point,we.pointLightShadows.value=U.state.pointShadow,we.hemisphereLights.value=U.state.hemi,we.directionalShadowMap.value=U.state.directionalShadowMap,we.directionalShadowMatrix.value=U.state.directionalShadowMatrix,we.spotShadowMap.value=U.state.spotShadowMap,we.spotLightMatrix.value=U.state.spotLightMatrix,we.spotLightMap.value=U.state.spotLightMap,we.pointShadowMap.value=U.state.pointShadowMap,we.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Ge,H.uniformsList=null,Ge}function Ft(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=Qi.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function pn(x,L){let z=Oe.get(x);z.outputColorSpace=L.outputColorSpace,z.batching=L.batching,z.batchingColor=L.batchingColor,z.instancing=L.instancing,z.instancingColor=L.instancingColor,z.instancingMorph=L.instancingMorph,z.skinning=L.skinning,z.morphTargets=L.morphTargets,z.morphNormals=L.morphNormals,z.morphColors=L.morphColors,z.morphTargetsCount=L.morphTargetsCount,z.numClippingPlanes=L.numClippingPlanes,z.numIntersection=L.numClipIntersection,z.vertexAlphas=L.vertexAlphas,z.vertexTangents=L.vertexTangents,z.toneMapping=L.toneMapping}function Qt(x,L,z,H,U){L.isScene!==!0&&(L=ut),b.resetTextureUnits();let ne=L.fog,xe=H.isMeshStandardMaterial?L.environment:null,Te=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:hs,Re=(H.isMeshStandardMaterial?B:_).get(H.envMap||xe),Pe=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ge=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!z.morphAttributes.position,ct=!!z.morphAttributes.normal,xt=!!z.morphAttributes.color,Mt=ii;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Mt=M.toneMapping);let en=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,dt=en!==void 0?en.length:0,Ne=Oe.get(H),Ln=d.state.lights;if(ae===!0&&(Ae===!0||x!==y)){let hn=x===y&&H.id===S;ie.setState(H,x,hn)}let ft=!1;H.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ln.state.version||Ne.outputColorSpace!==Te||U.isBatchedMesh&&Ne.batching===!1||!U.isBatchedMesh&&Ne.batching===!0||U.isBatchedMesh&&Ne.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Ne.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Ne.instancing===!1||!U.isInstancedMesh&&Ne.instancing===!0||U.isSkinnedMesh&&Ne.skinning===!1||!U.isSkinnedMesh&&Ne.skinning===!0||U.isInstancedMesh&&Ne.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Ne.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Ne.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Ne.instancingMorph===!1&&U.morphTexture!==null||Ne.envMap!==Re||H.fog===!0&&Ne.fog!==ne||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ie.numPlanes||Ne.numIntersection!==ie.numIntersection)||Ne.vertexAlphas!==Pe||Ne.vertexTangents!==Ge||Ne.morphTargets!==we||Ne.morphNormals!==ct||Ne.morphColors!==xt||Ne.toneMapping!==Mt||Ne.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,Ne.__version=H.version);let mn=Ne.currentProgram;ft===!0&&(mn=Ct(H,L,U));let Ui=!1,rn=!1,vs=!1,St=mn.getUniforms(),En=Ne.uniforms;if(Be.useProgram(mn.program)&&(Ui=!0,rn=!0,vs=!0),H.id!==S&&(S=H.id,rn=!0),Ui||y!==x){Be.buffers.depth.getReversed()?(ce.copy(x.projectionMatrix),Ou(ce),Bu(ce),St.setValue(N,"projectionMatrix",ce)):St.setValue(N,"projectionMatrix",x.projectionMatrix),St.setValue(N,"viewMatrix",x.matrixWorldInverse);let $n=St.map.cameraPosition;$n!==void 0&&$n.setValue(N,qe.setFromMatrixPosition(x.matrixWorld)),st.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&St.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,rn=!0,vs=!0)}if(U.isSkinnedMesh){St.setOptional(N,U,"bindMatrix"),St.setOptional(N,U,"bindMatrixInverse");let hn=U.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),St.setValue(N,"boneTexture",hn.boneTexture,b))}U.isBatchedMesh&&(St.setOptional(N,U,"batchingTexture"),St.setValue(N,"batchingTexture",U._matricesTexture,b),St.setOptional(N,U,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",U._indirectTexture,b),St.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",U._colorsTexture,b));let xs=z.morphAttributes;if((xs.position!==void 0||xs.normal!==void 0||xs.color!==void 0)&&ze.update(U,z,mn),(rn||Ne.receiveShadow!==U.receiveShadow)&&(Ne.receiveShadow=U.receiveShadow,St.setValue(N,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(En.envMap.value=Re,En.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(En.envMapIntensity.value=L.environmentIntensity),rn&&(St.setValue(N,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&bn(En,vs),ne&&H.fog===!0&&_e.refreshFogUniforms(En,ne),_e.refreshMaterialUniforms(En,H,W,re,d.state.transmissionRenderTarget[x.id]),Qi.upload(N,Ft(Ne),En,b)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Qi.upload(N,Ft(Ne),En,b),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&St.setValue(N,"center",U.center),St.setValue(N,"modelViewMatrix",U.modelViewMatrix),St.setValue(N,"normalMatrix",U.normalMatrix),St.setValue(N,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let hn=H.uniformsGroups;for(let $n=0,Yn=hn.length;$n<Yn;$n++){let Xl=hn[$n];P.update(Xl,mn),P.bind(Xl,mn)}}return mn}function bn(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function js(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,L,z){Oe.get(x.texture).__webglTexture=L,Oe.get(x.depthTexture).__webglTexture=z;let H=Oe.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,L){let z=Oe.get(x);z.__webglFramebuffer=L,z.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,z=0){I=x,R=L,C=z;let H=!0,U=null,ne=!1,xe=!1;if(x){let Re=Oe.get(x);if(Re.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(Re.__webglFramebuffer===void 0)b.setupRenderTarget(x);else if(Re.__hasExternalTextures)b.rebindTextures(x,Oe.get(x.texture).__webglTexture,Oe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let we=x.depthTexture;if(Re.__boundDepthTexture!==we){if(we!==null&&Oe.has(we)&&(x.width!==we.image.width||x.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(x)}}let Pe=x.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(xe=!0);let Ge=Oe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ge[L])?U=Ge[L][z]:U=Ge[L],ne=!0):x.samples>0&&b.useMultisampledRTT(x)===!1?U=Oe.get(x).__webglMultisampledFramebuffer:Array.isArray(Ge)?U=Ge[z]:U=Ge,A.copy(x.viewport),G.copy(x.scissor),k=x.scissorTest}else A.copy(De).multiplyScalar(W).floor(),G.copy(je).multiplyScalar(W).floor(),k=lt;if(Be.bindFramebuffer(N.FRAMEBUFFER,U)&&H&&Be.drawBuffers(x,U),Be.viewport(A),Be.scissor(G),Be.setScissorTest(k),ne){let Re=Oe.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,Re.__webglTexture,z)}else if(xe){let Re=Oe.get(x.texture),Pe=L||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.__webglTexture,z||0,Pe)}S=-1},this.readRenderTargetPixels=function(x,L,z,H,U,ne,xe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Be.bindFramebuffer(N.FRAMEBUFFER,Te);try{let Re=x.texture,Pe=Re.format,Ge=Re.type;if(!st.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-H&&z>=0&&z<=x.height-U&&N.readPixels(L,z,H,U,Je.convert(Pe),Je.convert(Ge),ne)}finally{let Re=I!==null?Oe.get(I).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(x,L,z,H,U,ne,xe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){let Re=x.texture,Pe=Re.format,Ge=Re.type;if(!st.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=x.width-H&&z>=0&&z<=x.height-U){Be.bindFramebuffer(N.FRAMEBUFFER,Te);let we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),N.readPixels(L,z,H,U,Je.convert(Pe),Je.convert(Ge),0);let ct=I!==null?Oe.get(I).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,ct);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Fu(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(we),N.deleteSync(xt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,L=null,z=0){x.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,x=arguments[1]);let H=Math.pow(2,-z),U=Math.floor(x.image.width*H),ne=Math.floor(x.image.height*H),xe=L!==null?L.x:0,Te=L!==null?L.y:0;b.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,xe,Te,U,ne),Be.unbindTexture()},this.copyTextureToTexture=function(x,L,z=null,H=null,U=0){x.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],L=arguments[2],U=arguments[3]||0,z=null);let ne,xe,Te,Re,Pe,Ge,we,ct,xt,Mt=x.isCompressedTexture?x.mipmaps[U]:x.image;z!==null?(ne=z.max.x-z.min.x,xe=z.max.y-z.min.y,Te=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Pe=z.min.y,Ge=z.isBox3?z.min.z:0):(ne=Mt.width,xe=Mt.height,Te=Mt.depth||1,Re=0,Pe=0,Ge=0),H!==null?(we=H.x,ct=H.y,xt=H.z):(we=0,ct=0,xt=0);let en=Je.convert(L.format),dt=Je.convert(L.type),Ne;L.isData3DTexture?(b.setTexture3D(L,0),Ne=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(b.setTexture2DArray(L,0),Ne=N.TEXTURE_2D_ARRAY):(b.setTexture2D(L,0),Ne=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let Ln=N.getParameter(N.UNPACK_ROW_LENGTH),ft=N.getParameter(N.UNPACK_IMAGE_HEIGHT),mn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ui=N.getParameter(N.UNPACK_SKIP_ROWS),rn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);let vs=x.isDataArrayTexture||x.isData3DTexture,St=L.isDataArrayTexture||L.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let En=Oe.get(x),xs=Oe.get(L),hn=Oe.get(En.__renderTarget),$n=Oe.get(xs.__renderTarget);Be.bindFramebuffer(N.READ_FRAMEBUFFER,hn.__webglFramebuffer),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Yn=0;Yn<Te;Yn++)vs&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(x).__webglTexture,U,Ge+Yn),x.isDepthTexture?(St&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(L).__webglTexture,U,xt+Yn),N.blitFramebuffer(Re,Pe,ne,xe,we,ct,ne,xe,N.DEPTH_BUFFER_BIT,N.NEAREST)):St?N.copyTexSubImage3D(Ne,U,we,ct,xt+Yn,Re,Pe,ne,xe):N.copyTexSubImage2D(Ne,U,we,ct,xt+Yn,Re,Pe,ne,xe);Be.bindFramebuffer(N.READ_FRAMEBUFFER,null),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else St?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Ne,U,we,ct,xt,ne,xe,Te,en,dt,Mt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Ne,U,we,ct,xt,ne,xe,Te,en,Mt.data):N.texSubImage3D(Ne,U,we,ct,xt,ne,xe,Te,en,dt,Mt):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,we,ct,ne,xe,en,dt,Mt.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,we,ct,Mt.width,Mt.height,en,Mt.data):N.texSubImage2D(N.TEXTURE_2D,U,we,ct,ne,xe,en,dt,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ln),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ft),N.pixelStorei(N.UNPACK_SKIP_PIXELS,mn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ui),N.pixelStorei(N.UNPACK_SKIP_IMAGES,rn),U===0&&L.generateMipmaps&&N.generateMipmap(Ne),Be.unbindTexture()},this.copyTextureToTexture3D=function(x,L,z=null,H=null,U=0){return x.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,x=arguments[2],L=arguments[3],U=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,L,z,H,U)},this.initRenderTarget=function(x){Oe.get(x).__webglFramebuffer===void 0&&b.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?b.setTextureCube(x,0):x.isData3DTexture?b.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?b.setTexture2DArray(x,0):b.setTexture2D(x,0),Be.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,Be.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},Hr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Vr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Fs=class extends Ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gr=new D,Wr=new D,qc=new bt,Es=new Ds,yr=new rs,Za=new D,$c=new D,tl=class extends fn{constructor(e=new tn,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gr.fromBufferAttribute(t,s-1),Wr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gr.distanceTo(Wr);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yr.copy(n.boundingSphere),yr.applyMatrix4(s),yr.radius+=r,e.ray.intersectsSphere(yr)===!1)return;qc.copy(s).invert(),Es.copy(e.ray).applyMatrix4(qc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),w=h.getX(v+1),E=Mr(this,e,Es,l,d,w);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=Mr(this,e,Es,l,v,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=Mr(this,e,Es,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=Mr(this,e,Es,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Gr.fromBufferAttribute(a,s),Wr.fromBufferAttribute(a,r),t.distanceSqToSegment(Gr,Wr,Za,$c)>n)return;Za.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Za);if(!(l<e.near||l>e.far))return{distance:l,point:$c.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yc=new D,Zc=new D,Os=class extends tl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yc.fromBufferAttribute(t,s),Zc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yc.distanceTo(Zc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xr=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:dn,this.magFilter=r!==void 0?r:dn,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Ci=class extends Kt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ze:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],a=[],o=new D,l=new bt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Bt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Cl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sr=new D,Ja=new Cl,Ka=new Cl,ja=new Cl,qr=class extends nl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Ka.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),ja.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ka.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ja.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ja.calc(l),Ka.calc(l),ja.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var $r=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=n/2,d=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function w(){let M=new D,O=new D,R=0,C=(t-e)/n;for(let I=0;I<=r;I++){let S=[],y=I/r,A=y*(t-e)+e;for(let G=0;G<=s;G++){let k=G/s,q=k*l+o,j=Math.sin(q),$=Math.cos(q);O.x=A*j,O.y=-y*n+m,O.z=A*$,u.push(O.x,O.y,O.z),M.set(j,C,$).normalize(),f.push(M.x,M.y,M.z),p.push(k,1-y),S.push(g++)}v.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let y=v[S][I],A=v[S+1][I],G=v[S+1][I+1],k=v[S][I+1];(e>0||S!==0)&&(h.push(y,A,k),R+=3),(t>0||S!==r-1)&&(h.push(A,G,k),R+=3)}c.addGroup(d,R,0),d+=R}function E(M){let O=g,R=new Ze,C=new D,I=0,S=M===!0?e:t,y=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let A=g;for(let G=0;G<=s;G++){let q=G/s*l+o,j=Math.cos(q),$=Math.sin(q);C.x=S*$,C.y=m*y,C.z=S*j,u.push(C.x,C.y,C.z),f.push(0,y,0),R.x=j*.5+.5,R.y=$*.5*y+.5,p.push(R.x,R.y),g++}for(let G=0;G<s;G++){let k=O+G,q=A+G;M===!0?h.push(q,q+1,k):h.push(q+1,q,k),I+=3}c.addGroup(d,I,M===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yr=class extends At{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}};function br(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},il=class extends ls{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case Kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,l=2*n-t;break;case Kl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,E=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let O=0;O!==o;++O)r[O]=d*a[h+O]+w*a[c+O]+E*a[l+O]+M*a[u+O];return r}},sl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},rl=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Lg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Bo;var Ri=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Rr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Sn{};al.prototype.ValueTypeName="color";var ol=class extends Sn{};ol.prototype.ValueTypeName="number";var ll=class extends ls{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends Sn{InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Rr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Sn{};cl.prototype.ValueTypeName="vector";var Jc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Bs=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Dg=new Bs,ks=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var hl=class extends ks{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Jc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ls("img");function l(){h(),Jc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var zs=class extends ks{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new hl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var cs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Kc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Kc(){return performance.now()}var Rl="\\[\\]\\.:\\/",Ug=new RegExp("["+Rl+"]","g"),Pl="[^"+Rl+"]",Ng="[^"+Rl.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",Pl),Og=/(WCOD+)?/.source.replace("WCOD",Ng),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pl),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pl),zg=new RegExp("^"+Fg+Og+Bg+kg+"$"),Hg=["material","materials","bones","map"],ul=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(e){let t=zg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=ul;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c0=new Float32Array(1);var jc=new bt,Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jc),this}intersectObject(e,t=!0,n=[]){return dl(e,this,n,t),n.sort(Qc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)dl(e[s],this,n,t);return n.sort(Qc),n}};function Qc(i,e){return i.distance-e.distance}function dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);var ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Gg=new Ns(-1,1,1,-1,0,1),Il=class extends tn{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},Wg=new Il,ai=class{constructor(e){this._mesh=new tt(Wg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var fs=class extends ln{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pn.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ai(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Vs=class extends ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ta=class extends ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var na=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new Lt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fs(ea),this.copyPass.material.blending=An,this.clock=new cs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vs!==void 0&&(a instanceof Vs?n=!0:a instanceof ta&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ia=class extends ln{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Sh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ps=class i extends ln{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Lt(r,a,{type:jt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Lt(r,a,{type:jt});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Lt(r,a,{type:jt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Sh;this.highPassUniforms=Pn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ea;this.copyUniforms=Pn.clone(h.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new ai(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new At({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ps.BlurDirectionX=new Ze(1,0);ps.BlurDirectionY=new Ze(0,1);var bh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var sa=class extends ln{constructor(){super();let e=bh;this.uniforms=Pn.clone(e.uniforms),this.material=new Yr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ai(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Gs=class i extends tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new kt;let n=this,s=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new xn,u=new D,f=new D,p=new D,g=new bt,v=new D(0,0,-1),m=new wt,d=new D,w=new D,E=new wt,M=new bt,O=this.camera,R=new Lt(r,a,{samples:c,type:jt}),C=new At({name:l.name!==void 0?l.name:"unspecified",uniforms:Pn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=R.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=M,this.material=C,this.onBeforeRender=function(I,S,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),d.subVectors(f,p),d.dot(u)>0)return;d.reflect(u).negate(),d.add(f),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(p),w.subVectors(f,v),w.reflect(u).negate(),w.add(f),O.position.copy(d),O.up.set(0,1,0),O.up.applyMatrix4(g),O.up.reflect(u),O.lookAt(w),O.far=y.far,O.updateMatrixWorld(),O.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(O.projectionMatrix),M.multiply(O.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(O.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let A=O.projectionMatrix;E.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],E.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],E.z=-1,E.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(E)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-o,A.elements[14]=m.w,n.visible=!1;let G=I.getRenderTarget(),k=I.xr.enabled,q=I.shadowMap.autoUpdate;I.xr.enabled=!1,I.shadowMap.autoUpdate=!1,I.setRenderTarget(R),I.state.buffers.depth.setMask(!0),I.autoClear===!1&&I.clear(),I.render(S,O),I.xr.enabled=k,I.shadowMap.autoUpdate=q,I.setRenderTarget(G);let j=y.viewport;j!==void 0&&I.state.viewport(j),n.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),n.material.dispose()}}};Gs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ye={yellow:"#F4E409",cyan:"#2BE4E8",red:"#FF3355",amber:"#FFA12B",ink:"#06090C",paper:"#EAF2F1"},Ll=661276,Wn=6.6,ra=new qr([[0,14],[0,-40],[5,-82],[4,-122],[-7,-166],[-6,-206],[3,-248],[2,-292],[0,-334],[0,-372]].map(i=>new D(i[0],0,i[1])));ra.arcLengthDivisions=800;var Xg=ra.getLength(),Dl=new D,Ws=new D,Eh=330;function cn(i,e=0,t=0){let n=Hs.clamp((i+14)/Xg,0,1);ra.getPointAt(n,Dl),ra.getTangentAt(n,Ws);let s=new D(-Ws.z,0,Ws.x);return{p:new D(Dl.x+s.x*e,t,Dl.z+s.z*e),yaw:Math.atan2(-Ws.x,-Ws.z)}}var _t=(i=>()=>(i=i*16807%2147483647)/2147483647)(9907);function wh(i,e,{color:t=Ye.yellow,size:n=120,sub:s="",plate:r=!1,ar:a=!1,pad:o=46,box:l=!1}={}){let c=i.getContext("2d"),h=v=>a?`700 ${v}px "Changa","Chakra Petch",sans-serif`:`700 ${v}px "Chakra Petch","Changa",sans-serif`;c.font=h(n);let u=String(e).split(`
`),f=Math.max(...u.map(v=>c.measureText(v).width)),p=s?n*.34:0;c.font=h(p||10);let g=s?c.measureText(s).width:0;if(i.width=Math.ceil(Math.max(f,g)+o*2),i.height=Math.ceil(u.length*n*1.12+(s?p*1.7:0)+o*1.7),r){c.fillStyle="rgba(4,8,10,1)",c.beginPath();let v=26;c.moveTo(0,0),c.lineTo(i.width-v,0),c.lineTo(i.width,v),c.lineTo(i.width,i.height),c.lineTo(v,i.height),c.lineTo(0,i.height-v),c.fill(),l&&(c.strokeStyle=t,c.lineWidth=5,c.stroke())}c.textAlign="center",c.textBaseline="middle",c.direction=a?"rtl":"ltr",u.forEach((v,m)=>{let d=o*.85+n*1.12*(m+.5);c.font=h(n),c.shadowColor=t,c.shadowBlur=n*.3,c.fillStyle=t,c.fillText(v,i.width/2,d),c.shadowBlur=n*.1,c.fillText(v,i.width/2,d),c.shadowBlur=0,c.globalAlpha=.55,c.fillStyle="#fff",c.fillText(v,i.width/2,d),c.globalAlpha=1}),s&&(c.font=h(p),c.fillStyle=Ye.paper,c.shadowColor=t,c.shadowBlur=10,c.fillText(s,i.width/2,i.height-o*.8-p*.45),c.shadowBlur=0)}function Xs(i,e){let t=String(i).split(" "),n=[""];return t.forEach(s=>{(n[n.length-1]+" "+s).trim().length>e&&n[n.length-1]?n.push(s):n[n.length-1]=(n[n.length-1]+" "+s).trim()}),n}function Th(i,e){let{items:t,base:n,low:s,reduce:r,onHover:a,onTick:o}=e,l=e.lang,c=s?0:1,h=new zr({canvas:i,antialias:!s,powerPreference:"high-performance"});h.setPixelRatio(Math.min(devicePixelRatio||1,s?1.3:1.6)),h.outputColorSpace=It;let u=new Vr;u.background=new He(Ll),u.fog=new Hr(Ll,.0165);let f=new kt(68,1,.1,400),p=new Bs;p.onProgress=(T,F,V)=>e.onProgress&&e.onProgress(F,V);let g=new zs(p),v=new zs,m=(T,F)=>{let V=g.load(n+"city/"+T);return V.colorSpace=It,V.anisotropy=s?2:8,F&&(V.wrapS=V.wrapT=Ei),V},d=T=>new Dt(T),w=(T,F)=>new os(T,F),E={a:m("f_house.webp",1),b:m("f_tower.webp",1),c:m("f_souk.webp",1),shops:["shops","shops2","shops3"].map(T=>m(T+".webp",1)),sky:m("sky.webp"),ground:m("ground.webp",1),me:m("me-full.webp"),stall:m("stall.webp"),walkers:m("walkers.webp"),abra:m("abra.webp")},M=[],O=[],R=[],C=[],I=[],S=["a","c","a","b","c","a","c","b"],y=(T,F)=>T>330,A={};["a","b","c"].forEach(T=>{A[T]=[.95,.42].map(F=>d({map:E[T],color:new He(F,F,F)}))});let G=E.shops.map(T=>d({map:T,color:new He(.95,.95,.95)})),k=d({map:E.b,color:new He(.3,.34,.36)}),q=d({color:329995}),j=0;for(let T of[-1,1]){let F=-16+(T>0?3:0);for(;F<346;){let V=10+_t()*3.5,ee=22+_t()*34,oe=9,ue=S[j++%S.length],Le=_t()*1.1,ye=cn(F+V/2,T*(Wn+Le+oe/2)),Ue=new Xt(V,ee,oe),Xe=Ue.attributes.uv,ht=Math.floor(_t()*3)*.13,Ct=V*1.5;for(let Pe=0;Pe<Xe.count;Pe++){let Ge=Math.floor(Pe/4),we=Ge<2?oe/V:1;Xe.setXY(Pe,Xe.getX(Pe)*we,Xe.getY(Pe)*(ee/Ct)+ht)}let[Ft,pn]=A[ue],Qt=new tt(Ue,[pn,pn,q,q,Ft,Ft]);Qt.position.copy(ye.p),Qt.position.y=ee/2,Qt.rotation.y=ye.yaw+(T>0?-Math.PI/2:Math.PI/2),u.add(Qt);let bn=(j*2+(T>0?1:0))%3,js=5,x=w(V,js),L=x.attributes.uv,z=Math.floor(_t()*3)/3;for(let Pe=0;Pe<L.count;Pe++)L.setXY(Pe,z+L.getX(Pe)*(V/9.6),[.165,.19,.125][bn]+L.getY(Pe)*.78);let H=cn(F+V/2,T*(Wn+Le-.06),js/2),U=new tt(x,G[bn]);U.position.copy(H.p),U.rotation.y=H.yaw+(T>0?-Math.PI/2:Math.PI/2),u.add(U);let ne=new tt(new Xt(V*.92,.12,1.5),d({color:[1708560,860196,2234888][j%3]})),xe=cn(F+V/2,T*(Wn+Le-.7),5);ne.position.copy(xe.p),ne.rotation.set(0,xe.yaw+(T>0?-Math.PI/2:Math.PI/2),0),ne.rotateX(.22),u.add(ne);let Te=new tt(new Xt(V*.8,.05,.05),d({color:[Ye.amber,Ye.cyan,Ye.yellow,Ye.red][j%4],fog:!0})),Re=cn(F+V/2,T*(Wn+Le-1.42),4.8);Te.position.copy(Re.p),Te.rotation.y=Re.yaw+Math.PI/2,u.add(Te);for(let Pe=0;Pe<5;Pe++){let Ge=new tt(new Xt(.8+_t()*.5,.55+_t()*.3,.5),k),we=cn(F+1+_t()*(V-2),T*(Wn+Le-.2),6+_t()*13);Ge.position.copy(we.p),Ge.rotation.y=we.yaw+Math.PI/2,u.add(Ge)}F+=V+(_t()>.72?1.6:.15)}}{let T=[];for(let F=0;F<70;F++){let V=-8+F*5+_t()*3,ee=cn(V,-Wn,8+_t()*9).p,oe=cn(V+_t()*5-2,Wn,8+_t()*9).p,ue=1+_t()*2,Le=null;for(let ye=0;ye<=10;ye++){let Ue=ye/10,Xe=ee.clone().lerp(oe,Ue);Xe.y-=Math.sin(Math.PI*Ue)*ue,Le&&T.push(Le,Xe),Le=Xe}}u.add(new Os(new tn().setFromPoints(T),new Fs({color:198151})))}let $=new tt(new $r(170,170,98,40,1,!0,Math.PI*.72,Math.PI*.56),new Dt({map:E.sky,color:new He(1.7,1.7,1.7),side:Wt,fog:!1,transparent:!0,depthWrite:!1}));E.sky.wrapS=Ei,E.sky.repeat.x=-1,$.position.y=29,$.renderOrder=-2,u.add($);let re=s?384:1024,W=new Gs(w(60,420),{textureWidth:re,textureHeight:re,clipBias:.003,multisample:0,shader:{name:"Wet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tG:{value:null},time:{value:0},fogC:{value:new He(Ll)}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vR; varying vec3 vW; varying float vD; void main(){ vR=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform sampler2D tDiffuse,tG; uniform float time; uniform vec3 fogC; varying vec4 vR; varying vec3 vW; varying float vD;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float ring(vec2 p){ vec2 c=floor(p); vec2 f=fract(p)-.5; float t=fract(time*.9+h(c)); float r=length(f+(vec2(h(c+3.),h(c+7.))-.5)*.5); return sin(clamp((r-t*.42)*46.,-3.14,3.14))*(1.-t)*step(r,.46); }
      void main(){ vec3 g=texture2D(tG,vW.xz*.14).rgb; float l=dot(g,vec3(.333)); float pud=smoothstep(.42,.62,n(vW.xz*.32)+(.3-l)*.6);
        vec2 dis=(g.rg-l)*.10+vec2(n(vW.xz*3.)-.5,n(vW.zx*3.)-.5)*mix(.035,.006,pud)+ring(vW.xz*1.7)*.004*pud; vec4 q=vR; q.xy+=dis*q.w; float sp=mix(.045,.008,pud);
        vec3 r=vec3(0.); float tw=0.; for(int i=0;i<7;i++){ float k=float(i)/6.; float w=1.-k*.75; vec4 z=q; z.y-=k*sp*q.w; z.x+=(h(vW.xz*31.+k)-.5)*sp*.35*q.w; r+=texture2DProj(tDiffuse,z).rgb*w; tw+=w; } r/=tw;
        vec3 c=g*vec3(.20,.25,.28)*.55+r*mix(.34,.92,pud); float f=1.-exp(-vD*vD*.0165*.0165); gl_FragColor=vec4(mix(c,fogC,f),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}});W.material.uniforms.tG.value=E.ground,W.rotation.x=-Math.PI/2,W.position.set(0,0,-165),u.add(W);function he(T,F){let V=document.createElement("canvas"),ee=new Ci(V);ee.colorSpace=It,ee.anisotropy=4;let oe=new Dt({map:ee,transparent:!0,depthWrite:!1,side:F.two?Zt:Cn,blending:F.add?Rn:ni,fog:F.fog!==!1}),ue=new tt(w(1,1),oe),Le={m:ue,draw(){let ye=typeof T=="function"?T(l):T,Ue=ye[l]||ye.en,Xe=F.sub?F.sub[l]||F.sub.en:"";wh(V,Ue,{...F,sub:Xe,ar:l==="ar"}),ee.dispose(),ee.needsUpdate=!0;let ht=V.width/V.height;F.w?ue.scale.set(F.w,F.w/ht,1):ue.scale.set(F.h*ht,F.h,1),F.maxW&&ue.scale.x>F.maxW&&ue.scale.multiplyScalar(F.maxW/ue.scale.x)}};return Le.draw(),R.push(Le),u.add(ue),ue}function le(T,F,V,ee,oe=0){let ue=cn(F,V,ee);return T.position.copy(ue.p),T.rotation.y=ue.yaw+oe,T}let De=(T,F,V,ee=.06)=>{let oe=new Tn,ue=d({color:V});return[[T+ee,ee,0,F/2],[T+ee,ee,0,-F/2],[ee,F,-T/2,0],[ee,F,T/2,0]].forEach(([Le,ye,Ue,Xe])=>{let ht=new tt(new Xt(Le,ye,ee),ue);ht.position.set(Ue,Xe,0),oe.add(ht)}),oe},je=(()=>{let T=document.createElement("canvas");T.width=T.height=128;let F=T.getContext("2d"),V=F.createRadialGradient(64,64,0,64,64,64);return V.addColorStop(0,"rgba(255,255,255,.9)"),V.addColorStop(.35,"rgba(255,255,255,.28)"),V.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=V,F.fillRect(0,0,128,128),new Ci(T)})(),lt=(T,F,V,ee=.35)=>new tt(w(F,V),new Dt({map:je,color:T,transparent:!0,opacity:ee,depthWrite:!1,blending:Rn,fog:!0}));function J(T,F,V,ee,oe,ue,Le,ye){let Ue=new Tn;le(Ue,F,V,ee,ye);let Xe=d({color:726296}),ht=new tt(w(oe,ue),Xe);ht.position.z=.07,Ue.add(ht);let Ct=new tt(new Xt(oe+.3,ue+.3,.12),d({color:329995}));Ue.add(Ct);let Ft=De(oe+.22,ue+.22,Le);Ft.position.z=.06,Ue.add(Ft);let pn=lt(Le,oe*1.7,ue*1.7,.16);pn.position.z=-.12,Ue.add(pn),ht.userData={it:T,w:oe,h:ue},M.push(ht),u.add(Ue);let Qt={s:F,g:Ue,p:ht,mat:Xe,it:T,poster:null,video:null};return I.push(Qt),C.push({s:F,go(){v.load(n+T.poster,bn=>{bn.colorSpace=It,bn.anisotropy=4,Qt.poster=bn,Qt.video||(Xe.map=bn,Xe.color.set(16777215),Xe.needsUpdate=!0),ae(bn,oe,ue,T.ar||16/9)})}}),Qt}function ae(T,F,V,ee){let oe=F/V,ue=T.image&&T.image.videoWidth?T.image.videoWidth/T.image.videoHeight:T.image?T.image.width/T.image.height:ee;ue>oe?(T.repeat.set(oe/ue,1),T.offset.set((1-oe/ue)/2,0)):(T.repeat.set(1,ue/oe),T.offset.set(0,(1-ue/oe)/2))}let Ae=T=>T>0?-Math.PI/2+.62:Math.PI/2-.62;function ce(T,F,V,ee){let oe=new Tn;le(oe,T,0,0,0);let ue=d({color:462867}),Le=d({color:ee});[[-5.4],[5.4]].forEach(([ht])=>{let Ct=new tt(new Xt(.42,6.6,.42),ue);Ct.position.set(ht,3.3,0),oe.add(Ct);let Ft=new tt(new Xt(.07,5.6,.07),Le);Ft.position.set(ht*.955,3.2,.24),oe.add(Ft)});let ye=new tt(new Xt(11.4,1.5,.4),ue);ye.position.set(0,7,0),oe.add(ye);let Ue=new tt(new Xt(11.4,.06,.06),Le);Ue.position.set(0,6.2,.24),oe.add(Ue),u.add(oe);let Xe=he(F,{h:1.7,color:ee,size:130,sub:V,maxW:10.6});return le(Xe,T-.3,0,7.05,0),oe}let be=t.dist,qe=he(T=>{let F=Xs(e.sentence()[T],T==="ar"?26:24).slice(0,4).join(`
`);return{en:F,ar:F}},{w:9.6,color:Ye.cyan,size:92,add:!0,pad:60});le(qe,30,0,6.6,0);let Qe=lt(Ye.cyan,20,10,.13);le(Qe,30.4,0,6.6,0),u.add(Qe);{let T=document.createElement("canvas");T.width=T.height=512;let F=T.getContext("2d");F.strokeStyle=Ye.cyan,F.lineWidth=2.4;for(let ee=0;ee<4;ee++)for(let oe=0;oe<4;oe++){let ue=ee*128+64,Le=oe*128+64;[0,Math.PI/4].forEach(ye=>{F.beginPath();for(let Ue=0;Ue<5;Ue++){let Xe=ye+Ue*Math.PI/2+Math.PI/4;F[Ue?"lineTo":"moveTo"](ue+Math.cos(Xe)*62,Le+Math.sin(Xe)*62)}F.stroke()}),F.beginPath(),F.arc(ue,Le,24,0,7),F.stroke()}let V=new Ci(T);V.wrapS=V.wrapT=Ei,[[52,9.5],[122,13],[198,11],[284,12]].forEach(([ee,oe],ue)=>{let Le=V.clone();Le.repeat.set(3,.75),Le.needsUpdate=!0;let ye=new tt(w(13,3.4),new Dt({map:Le,transparent:!0,opacity:.3,blending:Rn,depthWrite:!1,side:Zt}));le(ye,ee,0,oe,0),u.add(ye),O.push(Ue=>{Le.offset.x=Ue*.012*(ue%2?1:-1),ye.material.opacity=.22+Math.sin(Ue*1.3+ue)*.07})})}let ut=new tt(w(1,1),new Dt({map:E.me,color:new He(1.45,1.4,1.35),transparent:!0,alphaTest:.08}));ut.scale.set(1.93*(1664/2496)*1.02,1.93*1.02,1),le(ut,43.9,-1.15,.985,.2),ut.userData={it:t.fixer,w:.9,h:1.95},u.add(ut),M.push(ut);let nt=lt(Ye.amber,3,4,.22);le(nt,44.3,-1.15,1.3,.2),u.add(nt);let Tt=he(be[1].name,{h:.62,color:Ye.yellow,size:110,sub:be[1].sub,plate:!0,box:!0,maxW:3.2});le(Tt,44.6,-1.5,2.72,.16),ce(57,be[2].name,be[2].sub,Ye.yellow),t.films.forEach((T,F)=>{let V=F%2?1:-1,ee=T.ratio<1;J(T,63.5+F*4.5,V*(ee?4.9:4.7),ee?5.1:4.6+F%3*.35,ee?2.7:5.1,ee?4.8:2.87,[Ye.yellow,Ye.cyan,Ye.amber][F%3],Ae(V))}),ce(127,be[3].name,be[3].sub,Ye.red),t.series.forEach((T,F)=>{let V=F%2?1:-1,ee=135+F*6.6,oe=J(T,ee,V*4.75,6.4,5,8.88,T.color||Ye.red,Ae(V)),ue=he({en:T.title.en.toUpperCase(),ar:T.title.ar},{h:.95,color:T.color||Ye.red,size:110,plate:!0,box:!0,maxW:5}),Le=oe.g;ue.position.copy(Le.position),ue.position.y=1.35,ue.rotation.y=Le.rotation.y,ue.translateZ(.12)}),ce(187,be[4].name,be[4].sub,Ye.cyan),t.reels.forEach((T,F)=>{let V=F<6?-1:1,ee=F%6,oe=Math.floor(ee/2),ue=ee%2;J(T,192.6+oe*2.35,V*4.6,1.75+ue*2.75,1.42,2.5,[Ye.cyan,Ye.red][F%2],Ae(V))}),ce(205,be[5].name,be[5].sub,Ye.amber);{let T=t.stills,F=209.5,V=209.5,ee=[0,0];T.forEach((oe,ue)=>{let Le=ue%2,ye=Le?1:-1,Ue=oe.ratio,Xe=Ue>1.2?1.75:2.15,ht=Xe*Ue,Ct=ee[Le]%2,Ft=(Le?V:F)+ht*.32;J(oe,Ft,ye*(5.5-Ct*.1),1.55+Ct*2.45,ht,Xe,1582634,ye>0?-Math.PI/2+.34:Math.PI/2-.34),Ct&&(Le?V+=Math.max(ht,2.4)*.98:F+=Math.max(ht,2.4)*.98),ee[Le]++})}ce(243,be[6].name,be[6].sub,Ye.red),t.services.forEach((T,F)=>{let V=F%2?1:-1,ee=250+Math.floor(F/2)*4.4+F%2*.9,oe=he({en:`${F+1}
`+Xs(T.title.en,15).join(`
`),ar:`${F+1}
`+Xs(T.title.ar,15).join(`
`)},{h:2.1,color:[Ye.yellow,Ye.cyan,Ye.red][F%3],size:84,plate:!0,box:!0,maxW:3.1});le(oe,ee,V*3.9,2.1,V>0?-.75:.75),oe.userData={it:T,w:1,h:1,unit:!0},M.push(oe),O.push(ue=>{oe.position.y=2.1+Math.sin(ue*.9+F)*.05})}),ce(263,be[7].name,be[7].sub,Ye.yellow),t.steps.forEach((T,F)=>{let V=268+F*4.4,ee=[Ye.yellow,Ye.amber,Ye.red,Ye.cyan,Ye.cyan,Ye.yellow][F],oe=De(6.8,4.5,ee,.08);le(oe,V,0,2.3,0),u.add(oe);let ue=he({en:`0${F+1}  ${T.title.en}`,ar:`${F+1}  ${T.title.ar}`},{h:.62,color:ee,size:100,plate:!0,maxW:5.6});le(ue,V-.1,0,4.15,0),ue.userData={it:T,w:1,h:1,unit:!0},M.push(ue);let Le=new tt(w(6.7,4.4),new Dt({color:ee,transparent:!0,opacity:.035,blending:Rn,depthWrite:!1,side:Zt}));le(Le,V,0,2.3,0),u.add(Le)}),ce(297,be[8].name,be[8].sub,Ye.red),t.packs.forEach((T,F)=>{let V=F%2?1:-1,ee=304+Math.floor(F/2)*6+F%2*1.2,oe=he({en:Xs(T.title.en,12).join(`
`).toUpperCase(),ar:Xs(T.title.ar,12).join(`
`)},{h:2,color:F===1?Ye.yellow:Ye.cyan,size:110,plate:!0,box:!0,maxW:3.4,sub:T.client});le(oe,ee,V*3.7,2.15,V>0?-.7:.7),oe.userData={it:T,w:1,h:1,unit:!0},M.push(oe)});let N=new tt(w(15.4,8.66),new Dt({map:E.stall,transparent:!0,fog:!1}));le(N,341,.4,4,0),N.userData={it:t.contact,w:5,h:5},u.add(N),M.push(N),ce(320,be[9].name,be[9].sub,Ye.amber);let qt=[["\u0643\u0631\u0643 \u0662\u0664 \u0633\u0627\u0639\u0629","KARAK 24H"],["\u062A\u0635\u0644\u064A\u062D \u0623\u062D\u0644\u0627\u0645","DREAM REPAIR"],["\u0639\u0648\u062F \u0631\u0642\u0645\u064A","DIGITAL OUD"],["\u0628\u0631\u062C\u064A\u0644 \u0644\u0644\u062A\u0628\u0631\u064A\u062F","BARJEEL COOLING"],["\u0630\u0627\u0643\u0631\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629","USED MEMORY"],["\u062E\u064A\u0627\u0637 \u0627\u0644\u0636\u0648\u0621","LIGHT TAILOR"],["\u0645\u0648\u0642\u0641 \u0639\u0628\u0631\u0627\u062A","ABRA STOP 9"],["\u062A\u0645\u0631 \u0645\u0639\u062F\u0651\u0644","MODDED DATES"],["\u0646\u0638\u0627\u0631\u0627\u062A","OPTICS"],["\u0644\u0627 \u0646\u0628\u064A\u0639 \u0627\u0644\u0646\u0648\u0645","NO SLEEP SOLD"]];for(let T=0;T<34;T++){let F=4+T*9.6+_t()*3,V=T%2?1:-1,ee=qt[T%qt.length],oe=T%3!==1,ue=[Ye.red,Ye.amber,Ye.cyan,Ye.yellow][T%4],Le=document.createElement("canvas");wh(Le,oe?ee[0]:ee[1],{color:ue,size:90,plate:!0,box:!0,ar:oe});let ye=new Ci(Le);ye.colorSpace=It;let Ue=.8+_t()*.5,Xe=new tt(w(Ue*Le.width/Le.height,Ue),new Dt({map:ye,transparent:!0,side:Zt}));Xe.scale.setScalar(Math.min(1,3.4/(Ue*Le.width/Le.height))),le(Xe,F,V*(Wn-1.5),9.4+_t()*4.6,0),u.add(Xe),T%5===0&&O.push(ht=>{Xe.material.opacity=Math.sin(ht*31)>.92||Math.sin(ht*7.3)>.985?.25:1})}for(let T=0;T<46;T++){let F=[Ye.amber,Ye.cyan,Ye.yellow,Ye.red][T%4],V=lt(F,7,5,.13);le(V,-4+T*7.6,(T%2?1:-1)*(Wn-.4),2.4+_t()*3,T%2?-Math.PI/2+.5:Math.PI/2-.5),u.add(V)}let it=[];for(let T=0;T<(s?7:15);T++){let F=T%3,V=w(1,1),ee=V.attributes.uv;for(let ue=0;ue<ee.count;ue++)ee.setX(ue,(F+ee.getX(ue))/3);let oe=new tt(V,new Dt({map:E.walkers,transparent:!0,alphaTest:.1}));oe.scale.set(1.24,1.86,1),u.add(oe),it.push({m:oe,s:14+T*21+_t()*9,side:(T%2?1:-1)*(2.7+_t()*1.1),v:.45+_t()*.35,ph:_t()*9})}let st=[0,1,2].map(T=>{let F=new tt(w(9,6),new Dt({map:E.abra,transparent:!0,side:Zt}));return u.add(F),{m:F,i:T}}),Be=[];for(let T=0;T<(s?8:18);T++){let F=new tt(w(3,4.5),new Dt({map:je,color:9417912,transparent:!0,opacity:.08,depthWrite:!1})),V=cn(10+T*18+_t()*8,(_t()-.5)*9,1);F.position.copy(V.p),u.add(F),Be.push({m:F,ph:_t()*6,y:1})}let gt=s?900:2600,Oe=new Float32Array(gt*6),b=new Float32Array(gt*2);for(let T=0;T<gt;T++){let F=_t()*26,V=_t()*18,ee=_t()*34;Oe.set([F,V,ee,F,V,ee],T*6),b.set([0,1],T*2)}let _=new tn;_.setAttribute("position",new Jt(Oe,3)),_.setAttribute("k",new Jt(b,1));let B=new Os(_,new At({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{t:{value:0},c:{value:new D}},vertexShader:"attribute float k; uniform float t; uniform vec3 c; varying float a; void main(){ vec3 p=position; p.y-=t*15.; p.x-=t*1.2; p=mod(p-c+vec3(13.,2.,17.),vec3(26.,18.,34.))-vec3(13.,2.,17.)+c; p.y+=k*.42; p.x+=k*.034; a=mix(.0,.34,k); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(.62,.86,.9,a*.62); }"}));B.frustumCulled=!1,u.add(B);let Y=null,Q,Z,Ce={glitch:0};function _e(){Y=new na(h,new Lt(innerWidth,innerHeight,{type:jt,samples:4})),Y.addPass(new ia(u,f)),Q=new ps(new Ze(innerWidth/2,innerHeight/2),.46,.62,.62),Y.addPass(Q),Y.addPass(new sa),Z=new fs({uniforms:{tDiffuse:{value:null},t:{value:0},g:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float t,g; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} void main(){ vec2 u=v; float b=floor(u.y*18.+floor(t*24.)*7.); u.x+=(h(vec2(b,floor(t*24.)))-.5)*.16*g*step(.45,h(vec2(b,3.))); vec2 d=(u-.5); float r=dot(d,d); vec2 o=d*(.0012+.0052*r)+vec2(.02*g,0.); vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b); c*=1.-r*.72; c+=(h(v*900.+t)-.5)*.035; gl_FragColor=vec4(c,1.); }"}),Y.addPass(Z),Me()}function Me(){let T=innerWidth,F=innerHeight;h.setSize(T,F,!1),f.aspect=T/F,f.fov=T<F?78:66,f.updateProjectionMatrix(),Y&&(Y.setPixelRatio(h.getPixelRatio()),Y.setSize(T,F))}addEventListener("resize",Me),Me(),s||_e();let se={s:e.start||0,v:0,to:null,yaw:0,pitch:0,ty:0,tp:0,walk:0,step:0,run:!1,paused:!1},ie=[[44,.2,5]],Se=new Jr,ke=new Ze(9,9),ze=null,Ee=[new D,new D,new D,new D];function rt(T){let F=T.userData,V=F.unit?.5:T.geometry.parameters.width/2*(T===ut?.42:1),ee=T.geometry.parameters.height/2,oe=1e9,ue=1e9,Le=-1e9,ye=-1e9,Ue=!1;return[[-V,-ee],[V,-ee],[-V,ee],[V,ee]].forEach(([Xe,ht],Ct)=>{let Ft=Ee[Ct].set(Xe,ht,0);T.localToWorld(Ft).project(f),Ft.z>1&&(Ue=!0);let pn=(Ft.x*.5+.5)*innerWidth,Qt=(-Ft.y*.5+.5)*innerHeight;oe=Math.min(oe,pn),Le=Math.max(Le,pn),ue=Math.min(ue,Qt),ye=Math.max(ye,Qt)}),Ue?null:{x:oe,y:ue,w:Le-oe,h:ye-ue}}function Je(T,F){ke.set(T/innerWidth*2-1,-(F/innerHeight)*2+1),Se.setFromCamera(ke,f),Se.far=34;let V=Se.intersectObjects(M,!1)[0];return V?V.object:null}let ot=Array.from({length:s?1:2},()=>{let T=document.createElement("video");T.muted=!0,T.loop=!0,T.playsInline=!0,T.preload="none",T.crossOrigin="anonymous";let F=new Xr(T);return F.colorSpace=It,{v:T,t:F,S:null}}),P=0;function ge(T){if(P-=T,P>0||r||e.saveData)return;P=.6;let F=I.filter(V=>V.it.clip&&V.s>se.s+1.2&&V.s<se.s+17).sort((V,ee)=>V.s-ee.s).slice(0,ot.length);ot.forEach(V=>{V.S&&!F.includes(V.S)&&(V.S.video=null,V.S.mat.map=V.S.poster,V.S.mat.needsUpdate=!0,V.v.pause(),V.v.removeAttribute("src"),V.v.load(),V.S=null)}),!(Math.abs(se.v)>7)&&F.forEach(V=>{if(ot.some(oe=>oe.S===V))return;let ee=ot.find(oe=>!oe.S);ee&&(ee.S=V,V.video=ee,ee.v.src=n+V.it.clip,ee.v.onplaying=()=>{ee.S===V&&(ae(ee.t,V.p.userData.w,V.p.userData.h),V.mat.map=ee.t,V.mat.color.set(16777215),V.mat.needsUpdate=!0)},ee.v.play().catch(()=>{}))})}let X=new cs,K=!0,ve=60,pe=0,$e=0,vt=new D;function Pt(){if(!K)return;requestAnimationFrame(Pt);let T=Math.min(X.getDelta(),.05),F=X.elapsedTime;if(se.paused&&!se.force)return;if(se.force=!1,se.to!=null){let ye=se.to-se.s;se.v=Hs.clamp(ye*2.4,-26,26),Math.abs(ye)<.05&&(se.to=null,se.v=0)}else se.v+=se.walk*(se.run?26:13)*T,se.v*=Math.exp(-T*3.1),se.v=Hs.clamp(se.v,-9,se.run?11:7);se.s=Hs.clamp(se.s+se.v*T,0,Eh),(se.s===0||se.s===Eh)&&(se.v*=.5),se.step+=Math.abs(se.v)*T;let V=0;ie.forEach(([ye,Ue,Xe])=>{V+=Ue*Math.exp(-Math.pow((se.s-ye+4.5)/Xe,2))}),se.yaw+=(se.ty+V-se.yaw)*(1-Math.exp(-T*4)),se.pitch+=(se.tp-se.pitch)*(1-Math.exp(-T*4));let ee=cn(se.s),oe=cn(se.s+7),ue=r?0:Math.sin(se.step*2.5)*.035*Math.min(1,Math.abs(se.v)/3);f.position.set(ee.p.x+(r?0:Math.cos(se.step*1.25)*.02),1.7+ue,ee.p.z),vt.copy(oe.p).sub(ee.p).normalize();let Le=Math.atan2(-vt.x,-vt.z);f.rotation.set(0,0,0),f.rotation.order="YXZ",f.rotation.y=Le+se.yaw,f.rotation.x=.055+se.pitch,$.position.x=f.position.x,$.position.z=f.position.z,$.rotation.y=-.16,O.forEach(ye=>ye(F)),W.material.uniforms.time.value=F,B.material.uniforms.t.value=F%1e3,B.material.uniforms.c.value.copy(f.position),qe.material.opacity=.92+Math.sin(F*2.1)*.06-(Math.sin(F*47)>.985?.5:0),nt.material.opacity=.2+Math.sin(F*1.7)*.04,it.forEach(ye=>{ye.s+=ye.v*T,ye.s>318&&(ye.s=-4);let Ue=ye.s-se.s;if(Ue<-8||Ue>75){ye.m.visible=!1;return}ye.m.visible=Ue>2.2;let Xe=cn(ye.s,ye.side,.93+Math.abs(Math.sin(F*ye.v*5+ye.ph))*.03);ye.m.position.copy(Xe.p),ye.m.rotation.y=Math.atan2(f.position.x-Xe.p.x,f.position.z-Xe.p.z)}),st.forEach(({m:ye,i:Ue})=>{let Xe=Math.floor((se.s+60)/90)*90+Ue*34,ht=(F*.035+Ue*.37)%1*2-1,Ct=cn(Xe+26,ht*34,17+Ue*3+Math.sin(F*.6+Ue)*.5);ye.position.copy(Ct.p),ye.rotation.y=Ct.yaw}),Be.forEach(ye=>{let Ue=(F*.16+ye.ph)%1;ye.m.position.y=1+Ue*5,ye.m.material.opacity=Math.sin(Ue*Math.PI)*.09,ye.m.scale.setScalar(.7+Ue*1.4),ye.m.rotation.y=f.rotation.y});for(let ye=C.length-1;ye>=0;ye--)C[ye].s<se.s+62&&C[ye].s>se.s-20&&(C[ye].go(),C.splice(ye,1));ge(T),ze&&a(ze.userData.it,rt(ze)),Ce.glitch*=Math.exp(-T*7),Y?(Z.uniforms.t.value=F%100,Z.uniforms.g.value=Ce.glitch,Y.render(T)):h.render(u,f),o(se.s,se.v,T),pe+=T,$e++,pe>2.5&&(ve=$e/pe,pe=$e=0,F>6&&ve<26&&e.adapt!==!1&&Y&&(Y.dispose&&Y.dispose(),Y=null,h.setPixelRatio(1),Me()))}return{S:se,G:Ce,start(){Pt()},setLang(T){l=T,R.forEach(F=>F.draw())},redraw(){R.forEach(T=>T.draw())},pick:Je,hover(T){return T!==ze&&(ze=T,T||a(null)),T?T.userData.it:null},ahead(){let T=null,F=1e9;return M.forEach(V=>{let ee=V.getWorldPosition(new D),oe=ee.distanceTo(f.position);if(oe>13||oe<1.5||(ee.project(f),ee.z>1))return;let ue=Math.hypot(ee.x,ee.y*.8)+oe*.03;ue<F&&Math.abs(ee.x)<.75&&(F=ue,T=V)}),T},go(T,F){Ce.glitch=r?0:1,(F||Math.abs(T-se.s)>40)&&(se.s=Math.max(0,T-(F?0:9)),se.v=0),se.to=T},pause(T){se.paused=T,T||X.getDelta()},stopVideos(){ot.forEach(T=>{T.v.pause()})},resumeVideos(){ot.forEach(T=>{T.S&&T.v.play().catch(()=>{})})},info:()=>({fps:ve,post:!!Y,calls:h.info.render.calls,tex:h.info.memory.textures})}}var Ie={T:{en:{nTd:"Branded drama",tdEye:"Branded micro-drama",tdPP:"Product placement",tdH:"Ten Thousand Drinks to Revenge",tdTag:"Framed in one hour. Thirty days to pour her way back.",tdP:"A Dubai revenge drama in ten vertical episodes, written to show how a brand can live inside the plot. Luc\xEDa, the city\u2019s best mixologist, is framed and fired. Her way back runs through a canal caf\xE9 and a case of Mai Dubai that nobody had opened. Every can she cracks drops a ring-pull in the jar, and ten thousand by midnight on Day 30 saves the caf\xE9 and her visa.",tdJar:"ring-pulls in the jar \xB7 target 10,000",tdOut:"episodes out now",tdFl:"flavours in the story",tdC2:"2 episodes produced \xB7 all 10 written",tdDeckB:"Open the brand deck",tdNote:"Spec branded series. Mai Dubai is the example brand; this is not a commissioned campaign.",tdMh:"One Mai Dubai moment in every episode",tdMp:"The product never interrupts the story. It gets discovered, tasted, counted and poured, and each time the plot needs it.",tdCh:"Five cans, five signature drinks",tdCp:"Each flavour becomes a drink on Joe\u2019s menu, and every claim is read straight off the can.",tdSoon:"Written",nSb:"Li Auto drama",sbEye:"Branded micro-drama",sbPP:"In-car placement",sbH1:"The Superstar",sbH2:"in My Back Seat",sbTag:"He asked for twenty minutes. Then he vanished.",sbP:"A Riyadh thriller in fifteen vertical episodes, built around the Li L9. Ninety minutes before the biggest show of Riyadh Season, pop star Arlo Vance asks his driver, Claire, to switch off the tracking. Then he disappears. Every piece of evidence points at her, and the car is where she finds the truth: a voice in the headrest, a guitar pick in the third row, a home video on the ceiling screen.",sbSec:"seconds per episode",sbLive:"tracking off",sbTo:"to showtime \xB7 Riyadh Season",sbOut:"episodes out now",sbCar:"car, in every episode",sbC2:"5 episodes produced \xB7 all 15 written",sbNote:"Spec branded series, pitched by THREE59 to Li Auto. Not a commissioned campaign.",sbMh:"One Li L9 feature in every episode",sbMp:"The car never stops the story. It hides the clue, carries the call and keeps the secret, and each time the plot needs it.",nAbout:"About",aEye:"About",aHi1:"Hi, I\u2019m",aHi2:"Mostafa",aRole:"Creative Producer & AI Creative Director",a1:"For over 14 years, I\u2019ve been turning ideas into campaigns, films, and branded stories and making sense of briefs that start with \u201Cwe want something different.\u201D",a2:"I work with brands and agencies to shape concepts, lead creative production, and bring ambitious ideas to life. AI is a big part of how I create, but the story always comes first.",a3:"I also help companies turn their capabilities into compelling pitches, presentations, and creative proposals, giving business development teams a clear story to sell, backed by a vision for how it can actually be made.",a4a:"Based in Dubai.",a4b:"I take the work seriously.",a4c:"Myself, a little less.",aCta:"Work with me",brand:"Mostafa Elsayaad",role:"Creative Producer & AI Creative Director",nWork:"Work",nServices:"Services",nProcess:"Process",nPackages:"Packages",nFilms:"Film work",nCta:"Start a project",h1a:"Ideas that",h1b:"render.",lede:"I take a brand from one sentence to finished films, key visuals and pitch decks, with fourteen years of real production behind every frame.",cta1:"See the work",cta2:"Brief me in one line",f1:"years in production",f2:"AI films & visuals",f3:"markets: UAE \xB7 KSA \xB7 Egypt",f4:"native creative",wEye:"Selected films",wH:"Every frame began as a sentence.",wSub:"Hover a film to read the line that started it. Click to watch with sound.",sEye:"Short form \xB7 9:16",sH:"Made for the scroll.",nSeries:"Six Seconds",ssNew:"NEW",ssBadge:"Six Seconds \xB7 original micro-drama, 6 episodes out",ssEye:"Original micro-drama series",ssH:"Six Seconds",ssTag:"Saving his brother means forgetting him.",ssP:"A London thriller told in one-minute vertical episodes. Two street kids fall into a begging racket run by a man posing as a charity benefactor. After an accident, one of them can see six seconds into the future, and every time he looks, he loses a memory of the brother he is trying to save. Written, designed and directed by me with AI.",ss1:"episodes",ss3:"episodes out now",ssC2:"6 episodes produced \xB7 all 40 written",ssCta:"Watch episode 1",spEye:"Original micro-drama series",spH:"The Storm Prince",spSub:"refused his bride for a mortal",spTag:"First the axe. Then the sky.",spP:"A Norse-inspired fantasy romance told in vertical episodes of about 70 seconds. Halvar, heir of a kingdom in the sky, carries an axe that only wakes for a heart that is whole. He falls for a mortal sea-rescue medic and refuses his bride in front of the whole court, and she walks down to his oldest enemy with the one secret that can end him. Written, designed and directed by me with AI.",sp3:"episodes out now",spC2:"5 episodes produced \xB7 all 40 written",spCta:"Watch episode 1",slEye:"Original micro-drama series",slH:"Seven Lives",slLives:"Six lives spent. One kept.",slTag:"He lost his name. Not his heart.",slP:"A New York revenge drama told in vertical episodes of 60 to 90 seconds. The day before his wedding, a developer signs everything he owns over to his fianc\xE9e, then loses his memory in a crash on the FDR Drive and wakes up with no name. A stray tabby who can see what people can\u2019t leads him back to the top, and pays for every rescue with one of his seven lives. Written, designed and directed by me with AI.",sl3:"episodes out now",slC2:"4 episodes produced \xB7 all 40 written",slCta:"Watch episode 1",ssBand:["New original series","Six Seconds","Six episodes out now","London","40 \xD7 60 seconds"],oEye:"Original micro-drama series",oH:"One Wish Before Dawn",oTag:"Every wish has a price.",oP:"A romantic fantasy thriller told in one-minute vertical episodes. A grieving photographer slips into the Great Pyramid in search of a scarab said to grant one wish, and finds a living world, a cursed guardian and a love that costs a life. Written, designed and directed by me with AI, in English and Arabic.",st1:"episodes",st2:"per episode",st3:"vertical, mobile-first",st4:"night, sunset to dawn",c1t:"Role",c1:"Creator \xB7 Writer \xB7 Director \xB7 AI Artist",c2t:"Status",c2:"2 episodes produced \xB7 all 30 written",oCta:"Watch the trailer",oDeck:"Open the series deck",peek:"Inside the deck \xB7 tap any page",dkGs:"Open in Google Slides",kEye:"Key visuals",kH:"Stills that stop thumbs.",vEye:"What I make",vH:"One director. The whole pipeline.",vSub:"Hire me for one piece of the chain or the full run, from the first idea to the final master in every ratio.",pEye:"Process",pH:"From one sentence to the screen.",pSub:"Here is how the Rawaa film was built, step by step. Every project follows the same six stages.",lbl2:"World sheet \xB7 locked look",lbl3:"Keyframe 02 / 06",lbl4:"Motion pass",super:"The longer the grain, the longer the table.",yEye:"Why a producer behind the prompt",q1:"The machine is fast. Taste isn't automatic.",q2:"Fourteen years of sets, crews and client rooms go into every prompt.",kgEye:"Ways to work together",kgH:"Pick a starting point.",kgSub:"Every project is quoted on the brief. These are the four ways most clients start.",qEye:"Questions clients ask",qH:"Before you brief.",ctEye:"Start a project",ctH1:"Have a sentence?",ctH2:"Let's render it.",fLine:"Your idea or brief, in one line",fNeed:"What do you need?",fWhen:"Timeline",fCo:"Brand or agency",fName:"Your name",fMail:"Your email or phone",fBuild:"Build my brief",oBrief:"Your brief",oCopy:"Copy brief",oMail:"Open in email",oWa:"Send on WhatsApp",mQuick:"Chat on WhatsApp now",oSend:"Send it to",oNote:"I reply within one working day with questions, an approach and a quote.",foot1:"Mostafa Elsayaad \xB7 Creative Producer & AI Creative Director \xB7 Dubai, UAE",foot2:"All work shown was created with AI under my direction for the brands named.",all:"All",copied:"Brief copied",copyFail:"Select the text and copy it",langBtn:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",watch:"Watch",briefHead:"NEW BRIEF",bLine:"Idea",bNeed:"Needs",bWhen:"Timeline",bCo:"Brand",bFrom:"From",tbd:"to discuss",ebEye:"Original micro-drama series",ebPre:"From Dockhand to",ebH:"Dragon King",ebTag:"He was born to burn. She was born to stop him.",ebP:"A fantasy drama in ten vertical chapters of about a minute each. Twelve years after the Iron Veil burned his village, Kael hauls crates on the docks of Sereth and hides the one thing the empire swore was dead: he is half dragon. The only healer who can quiet his fire is the daughter of the man who lit it, and her blood is leading the hunters to his door. Written, designed and directed by me with AI.",eb3:"episodes out now",ebC2:"5 episodes produced \xB7 all 10 written",ebCta:"Watch episode 1",ebSoonN:"Chapters 06\u201310",ebSoonT:"Written. Waiting for a home."},ar:{nTd:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A",tdEye:"\u062F\u0631\u0627\u0645\u0627 \u0642\u0635\u064A\u0631\u0629 \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",tdPP:"\u0625\u062F\u0645\u0627\u062C \u0627\u0644\u0645\u0646\u062A\u062C",tdH:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645",tdTag:"\u0644\u064F\u0641\u0651\u0642\u062A \u0644\u0647\u0627 \u0627\u0644\u062A\u0647\u0645\u0629 \u0641\u064A \u0633\u0627\u0639\u0629\u060C \u0648\u0623\u0645\u0627\u0645\u0647\u0627 \u062B\u0644\u0627\u062B\u0648\u0646 \u064A\u0648\u0645\u0627\u064B \u0644\u062A\u0633\u062A\u0639\u064A\u062F \u062D\u064A\u0627\u062A\u0647\u0627 \u0643\u0648\u0628\u0627\u064B \u0628\u0639\u062F \u0643\u0648\u0628.",tdP:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0646\u062A\u0642\u0627\u0645 \u0641\u064A \u062F\u0628\u064A \u0645\u0646 \u0639\u0634\u0631 \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0643\u064F\u062A\u0628\u062A \u0644\u062A\u064F\u0638\u0647\u0631 \u0643\u064A\u0641 \u062A\u0639\u064A\u0634 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062D\u0628\u0643\u0629. \u0644\u0648\u0633\u064A\u0627\u060C \u0623\u0645\u0647\u0631 \u0635\u0627\u0646\u0639\u0629 \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u060C \u062A\u064F\u0644\u0641\u064E\u0651\u0642 \u0644\u0647\u0627 \u062A\u0647\u0645\u0629 \u0648\u062A\u064F\u0637\u0631\u062F. \u0637\u0631\u064A\u0642 \u0639\u0648\u062F\u062A\u0647\u0627 \u064A\u0645\u0631\u0651 \u0628\u0645\u0642\u0647\u0649 \u0639\u0644\u0649 \u0627\u0644\u0642\u0646\u0627\u0629 \u0648\u0635\u0646\u062F\u0648\u0642 \u0645\u0646 \xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0644\u0645 \u064A\u0641\u062A\u062D\u0647 \u0623\u062D\u062F. \u0643\u0644 \u0639\u0644\u0628\u0629 \u062A\u0641\u062A\u062D\u0647\u0627 \u062A\u064F\u0633\u0642\u0637 \u062D\u0644\u0642\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u0631\u0629\u060C \u0648\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u062D\u0644\u0642\u0629 \u0642\u0628\u0644 \u0645\u0646\u062A\u0635\u0641 \u0644\u064A\u0644 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0646 \u062A\u0646\u0642\u0630 \u0627\u0644\u0645\u0642\u0647\u0649 \u0648\u062A\u0623\u0634\u064A\u0631\u062A\u0647\u0627.",tdJar:"\u062D\u0644\u0642\u0629 \u0639\u0644\u0628\u0629 \u0641\u064A \u0627\u0644\u062C\u0631\u0629 \xB7 \u0627\u0644\u0647\u062F\u0641 \u0661\u0660\u066C\u0660\u0660\u0660",tdOut:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646 \u0627\u0644\u0622\u0646",tdFl:"\u0646\u0643\u0647\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0635\u0629",tdC2:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u0646\u062A\u062C\u062A\u0627\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0639\u0634\u0631 \u0645\u0643\u062A\u0648\u0628\u0629",tdDeckB:"\u0627\u0641\u062A\u062D \u0639\u0631\u0636 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",tdNote:"\u0645\u0633\u0644\u0633\u0644 \u0645\u0642\u062A\u0631\u062D \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0648\xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0641\u064A\u0647 \u0645\u062B\u0627\u0644 \u062A\u0648\u0636\u064A\u062D\u064A\u060C \u0648\u0644\u064A\u0633 \u062D\u0645\u0644\u0629 \u0628\u062A\u0643\u0644\u064A\u0641 \u0645\u0646 \u0627\u0644\u0639\u0644\u0627\u0645\u0629.",tdMh:"\u0644\u062D\u0638\u0629 \u0644\u0640\xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",tdMp:"\u0627\u0644\u0645\u0646\u062A\u062C \u0644\u0627 \u064A\u0642\u0637\u0639 \u0627\u0644\u0642\u0635\u0629 \u0623\u0628\u062F\u0627\u064B. \u064A\u064F\u0643\u062A\u0634\u064E\u0641 \u0648\u064A\u064F\u062A\u0630\u0648\u064E\u0651\u0642 \u0648\u064A\u064F\u0639\u064E\u062F\u0651 \u0648\u064A\u064F\u0633\u0643\u0628\u060C \u0648\u0627\u0644\u062D\u0628\u0643\u0629 \u062A\u062D\u062A\u0627\u062C\u0647 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629.",tdCh:"\u062E\u0645\u0633 \u0639\u0644\u0628\u060C \u062E\u0645\u0633\u0629 \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0645\u0645\u064A\u0651\u0632\u0629",tdCp:"\u0643\u0644 \u0646\u0643\u0647\u0629 \u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0645\u0634\u0631\u0648\u0628 \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0645\u0642\u0647\u0649 \u062C\u0648\u060C \u0648\u0643\u0644 \u0645\u0639\u0644\u0648\u0645\u0629 \u0645\u0642\u0631\u0648\u0621\u0629 \u0643\u0645\u0627 \u0647\u064A \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0628\u0629.",tdSoon:"\u0645\u0643\u062A\u0648\u0628\u0629",nSb:"\u062F\u0631\u0627\u0645\u0627 \u0644\u064A \u0623\u0648\u062A\u0648",sbEye:"\u062F\u0631\u0627\u0645\u0627 \u0642\u0635\u064A\u0631\u0629 \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",sbPP:"\u0625\u062F\u0645\u0627\u062C \u062F\u0627\u062E\u0644 \u0627\u0644\u0633\u064A\u0627\u0631\u0629",sbH1:"\u0627\u0644\u0646\u062C\u0645",sbH2:"\u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A",sbTag:"\u0637\u0644\u0628 \u0639\u0634\u0631\u064A\u0646 \u062F\u0642\u064A\u0642\u0629 \u0641\u0642\u0637\u060C \u062B\u0645 \u0627\u062E\u062A\u0641\u0649.",sbP:"\u0645\u0633\u0644\u0633\u0644 \u062A\u0634\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0631\u064A\u0627\u0636 \u0645\u0646 \u062E\u0645\u0633 \u0639\u0634\u0631\u0629 \u062D\u0644\u0642\u0629 \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0628\u064F\u0646\u064A \u062D\u0648\u0644 \u0633\u064A\u0627\u0631\u0629 Li L9. \u0642\u0628\u0644 \u062A\u0633\u0639\u064A\u0646 \u062F\u0642\u064A\u0642\u0629 \u0645\u0646 \u0623\u0643\u0628\u0631 \u062D\u0641\u0644\u0627\u062A \u0645\u0648\u0633\u0645 \u0627\u0644\u0631\u064A\u0627\u0636\u060C \u064A\u0637\u0644\u0628 \u0646\u062C\u0645 \u0627\u0644\u0628\u0648\u0628 \u0622\u0631\u0644\u0648 \u0641\u0627\u0646\u0633 \u0645\u0646 \u0633\u0627\u0626\u0642\u062A\u0647 \u0643\u0644\u064A\u0631 \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062A\u062A\u0628\u0651\u0639\u060C \u062B\u0645 \u064A\u062E\u062A\u0641\u064A. \u0643\u0644 \u0627\u0644\u0623\u062F\u0644\u0629 \u062A\u0634\u064A\u0631 \u0625\u0644\u064A\u0647\u0627\u060C \u0648\u0641\u064A \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0646\u0641\u0633\u0647\u0627 \u062A\u062C\u062F \u0627\u0644\u062D\u0642\u064A\u0642\u0629: \u0635\u0648\u062A \u0641\u064A \u0645\u0633\u0646\u062F \u0627\u0644\u0631\u0623\u0633\u060C \u0648\u0631\u064A\u0634\u0629 \u062C\u064A\u062A\u0627\u0631 \u0641\u064A \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B\u060C \u0648\u0641\u064A\u062F\u064A\u0648 \u0639\u0627\u0626\u0644\u064A \u0639\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641.",sbSec:"\u062B\u0627\u0646\u064A\u0629 \u0644\u0643\u0644 \u062D\u0644\u0642\u0629 \u062A\u0642\u0631\u064A\u0628\u0627\u064B",sbLive:"\u0627\u0644\u062A\u062A\u0628\u0651\u0639 \u0645\u062A\u0648\u0642\u0641",sbTo:"\u062D\u062A\u0649 \u0628\u062F\u0621 \u0627\u0644\u0639\u0631\u0636 \xB7 \u0645\u0648\u0633\u0645 \u0627\u0644\u0631\u064A\u0627\u0636",sbOut:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",sbCar:"\u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",sbC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0640\u0661\u0665 \u0643\u0644\u0647\u0627 \u0645\u0643\u062A\u0648\u0628\u0629",sbNote:"\u0645\u0633\u0644\u0633\u0644 \u0645\u0642\u062A\u0631\u062D \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0642\u062F\u0651\u0645\u062A\u0647 THREE59 \u0625\u0644\u0649 \u0644\u064A \u0623\u0648\u062A\u0648\u060C \u0648\u0644\u064A\u0633 \u062D\u0645\u0644\u0629 \u0628\u062A\u0643\u0644\u064A\u0641 \u0645\u0646 \u0627\u0644\u0639\u0644\u0627\u0645\u0629.",sbMh:"\u0645\u064A\u0632\u0629 \u0645\u0646 Li L9 \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",sbMp:"\u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0644\u0627 \u062A\u0648\u0642\u0641 \u0627\u0644\u0642\u0635\u0629 \u0623\u0628\u062F\u0627\u064B. \u062A\u064F\u062E\u0641\u064A \u0627\u0644\u062F\u0644\u064A\u0644\u060C \u0648\u062A\u062D\u0645\u0644 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629\u060C \u0648\u062A\u062D\u0641\u0638 \u0627\u0644\u0633\u0631\u060C \u0648\u0627\u0644\u062D\u0628\u0643\u0629 \u062A\u062D\u062A\u0627\u062C\u0647\u0627 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629.",nAbout:"\u0645\u0646 \u0623\u0646\u0627",aEye:"\u0645\u0646 \u0623\u0646\u0627",aHi1:"\u0623\u0647\u0644\u0627\u064B\u060C \u0623\u0646\u0627",aHi2:"\u0645\u0635\u0637\u0641\u0649",aRole:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",a1:"\u0645\u0646\u0630 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0648\u0623\u0646\u0627 \u0623\u062D\u0648\u0651\u0644 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0625\u0644\u0649 \u062D\u0645\u0644\u0627\u062A \u0648\u0623\u0641\u0644\u0627\u0645 \u0648\u0642\u0635\u0635 \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0648\u0623\u0641\u0643\u0651 \u0634\u064A\u0641\u0631\u0629 \u0627\u0644\u0645\u0648\u062C\u0632\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0628\u062F\u0623 \u0628\u0639\u0628\u0627\u0631\u0629 \xAB\u0646\u0631\u064A\u062F \u0634\u064A\u0626\u0627\u064B \u0645\u062E\u062A\u0644\u0641\u0627\u064B\xBB.",a2:"\u0623\u0639\u0645\u0644 \u0645\u0639 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0648\u0643\u0627\u0644\u0627\u062A \u0639\u0644\u0649 \u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0642\u064A\u0627\u062F\u0629 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0625\u0628\u062F\u0627\u0639\u064A \u0648\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0637\u0645\u0648\u062D\u0627\u062A \u0627\u0644\u0643\u0628\u064A\u0631\u0629 \u0625\u0644\u0649 \u0623\u0639\u0645\u0627\u0644 \u062D\u0642\u064A\u0642\u064A\u0629. \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062C\u0632\u0621 \u0623\u0633\u0627\u0633\u064A \u0645\u0646 \u0637\u0631\u064A\u0642\u062A\u064A \u0641\u064A \u0627\u0644\u0625\u0628\u062F\u0627\u0639\u060C \u0644\u0643\u0646 \u0627\u0644\u0642\u0635\u0629 \u062A\u0623\u062A\u064A \u062F\u0627\u0626\u0645\u0627\u064B \u0623\u0648\u0644\u0627\u064B.",a3:"\u0648\u0623\u0633\u0627\u0639\u062F \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0623\u064A\u0636\u0627\u064B \u0639\u0644\u0649 \u062A\u062D\u0648\u064A\u0644 \u0642\u062F\u0631\u0627\u062A\u0647\u0627 \u0625\u0644\u0649 \u0639\u0631\u0648\u0636 \u0645\u0646\u0627\u0641\u0633\u0629 \u0648\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0625\u0628\u062F\u0627\u0639\u064A\u0629 \u0645\u0642\u0646\u0639\u0629\u060C \u062A\u0645\u0646\u062D \u0641\u0631\u0642 \u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0642\u0635\u0629 \u0648\u0627\u0636\u062D\u0629 \u062A\u0628\u064A\u0639\u0647\u0627\u060C \u0648\u0631\u0624\u064A\u0629 \u0639\u0645\u0644\u064A\u0629 \u0644\u0643\u064A\u0641\u064A\u0629 \u062A\u0646\u0641\u064A\u0630\u0647\u0627 \u0641\u0639\u0644\u0627\u064B.",a4a:"\u0645\u0642\u064A\u0645 \u0641\u064A \u062F\u0628\u064A.",a4b:"\u0622\u062E\u0630 \u0627\u0644\u0639\u0645\u0644 \u0628\u062C\u062F\u064A\u0629.",a4c:"\u0648\u0646\u0641\u0633\u064A\u2026 \u0623\u0642\u0644 \u0642\u0644\u064A\u0644\u0627\u064B.",aCta:"\u0644\u0646\u0639\u0645\u0644 \u0645\u0639\u0627\u064B",brand:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F",role:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",nWork:"\u0627\u0644\u0623\u0639\u0645\u0627\u0644",nServices:"\u0627\u0644\u062E\u062F\u0645\u0627\u062A",nProcess:"\u0627\u0644\u0645\u0646\u0647\u062C",nPackages:"\u0627\u0644\u0628\u0627\u0642\u0627\u062A",nFilms:"\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0625\u0646\u062A\u0627\u062C",nCta:"\u0627\u0628\u062F\u0623 \u0645\u0634\u0631\u0648\u0639\u0643",h1a:"\u0623\u0641\u0643\u0627\u0631\u064C",h1b:"\u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629.",lede:"\u0622\u062E\u0630 \u0639\u0644\u0627\u0645\u062A\u0643 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0645\u0646 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0625\u0644\u0649 \u0623\u0641\u0644\u0627\u0645 \u0645\u0643\u062A\u0645\u0644\u0629 \u0648\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629\u060C \u0648\u0645\u0639\u064A \u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0645\u0646 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u062E\u0644\u0641 \u0643\u0644 \u0644\u0642\u0637\u0629.",cta1:"\u0634\u0627\u0647\u062F \u0627\u0644\u0623\u0639\u0645\u0627\u0644",cta2:"\u0623\u0631\u0633\u0644 \u0641\u0643\u0631\u062A\u0643 \u0641\u064A \u0633\u0637\u0631",f1:"\u0639\u0627\u0645\u0627\u064B \u0641\u064A \u0627\u0644\u0625\u0646\u062A\u0627\u062C",f2:"\u0641\u064A\u0644\u0645\u0627\u064B \u0648\u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",f3:"\u0623\u0633\u0648\u0627\u0642: \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \xB7 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \xB7 \u0645\u0635\u0631",f4:"\u0625\u0628\u062F\u0627\u0639 \u0628\u0644\u063A\u062A\u064A\u0646",wEye:"\u0623\u0641\u0644\u0627\u0645 \u0645\u062E\u062A\u0627\u0631\u0629",wH:"\u0643\u0644 \u0644\u0642\u0637\u0629 \u0628\u062F\u0623\u062A \u0628\u062C\u0645\u0644\u0629.",wSub:"\u0645\u0631\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u0644\u0645 \u0644\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0630\u064A \u0628\u062F\u0623\u0647\u060C \u0648\u0627\u0636\u063A\u0637 \u0644\u062A\u0634\u0627\u0647\u062F\u0647 \u0628\u0627\u0644\u0635\u0648\u062A.",sEye:"\u0645\u062D\u062A\u0648\u0649 \u0642\u0635\u064A\u0631 \xB7 \u0669:\u0661\u0666",sH:"\u0635\u064F\u0646\u0639 \u0644\u064A\u0648\u0642\u0641 \u0627\u0644\u062A\u0645\u0631\u064A\u0631.",nSeries:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D",ssNew:"\u062C\u062F\u064A\u062F",ssBadge:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A\u0629\u060C \u0666 \u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629",ssEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",ssH:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D",ssTag:"\u0625\u0646\u0642\u0627\u0630 \u0623\u062E\u064A\u0647 \u064A\u0639\u0646\u064A \u0623\u0646 \u064A\u0646\u0633\u0627\u0647.",ssP:"\u062F\u0631\u0627\u0645\u0627 \u062A\u0634\u0648\u064A\u0642 \u0644\u0646\u062F\u0646\u064A\u0629 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u062F\u0642\u064A\u0642\u0629. \u0637\u0641\u0644\u0627\u0646 \u0645\u0646 \u0627\u0644\u0634\u0627\u0631\u0639 \u064A\u0642\u0639\u0627\u0646 \u0641\u064A \u0634\u0628\u0643\u0629 \u062A\u0633\u0648\u0651\u0644 \u064A\u062F\u064A\u0631\u0647\u0627 \u0631\u062C\u0644 \u064A\u062E\u062A\u0628\u0626 \u062E\u0644\u0641 \u0642\u0646\u0627\u0639 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u062E\u064A\u0631\u064A. \u0628\u0639\u062F \u062D\u0627\u062F\u062B\u060C \u064A\u0635\u0628\u062D \u0623\u062D\u062F\u0647\u0645\u0627 \u0642\u0627\u062F\u0631\u0627\u064B \u0639\u0644\u0649 \u0631\u0624\u064A\u0629 \u0633\u062A \u062B\u0648\u0627\u0646\u064D \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644\u060C \u0644\u0643\u0646\u0647 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629 \u064A\u0646\u0638\u0631 \u0641\u064A\u0647\u0627 \u064A\u0641\u0642\u062F \u0630\u0643\u0631\u0649 \u0645\u0646 \u0627\u0644\u0623\u062E \u0627\u0644\u0630\u064A \u064A\u062D\u0627\u0648\u0644 \u0625\u0646\u0642\u0627\u0630\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",ss1:"\u062D\u0644\u0642\u0629",ss3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",ssC2:"\u0666 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",ssCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",spEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",spH:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629",spSub:"\u0631\u0641\u0636 \u0639\u0631\u0648\u0633\u0647 \u0645\u0646 \u0623\u062C\u0644 \u0641\u0627\u0646\u064A\u0629",spTag:"\u0627\u0644\u0641\u0623\u0633 \u0623\u0648\u0644\u0627\u064B. \u062B\u0645 \u0627\u0644\u0633\u0645\u0627\u0621.",spP:"\u0631\u0648\u0645\u0627\u0646\u0633\u064A\u0629 \u0641\u0627\u0646\u062A\u0627\u0632\u064A\u0629 \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u0623\u0633\u0627\u0637\u064A\u0631 \u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0646\u0627\u0641\u064A\u0629\u060C \u062A\u064F\u0631\u0648\u0649 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u0646\u062D\u0648 \u0667\u0660 \u062B\u0627\u0646\u064A\u0629. \u0647\u0627\u0644\u0641\u0627\u0631\u060C \u0648\u0631\u064A\u062B \u0645\u0645\u0644\u0643\u0629 \u0641\u064A \u0627\u0644\u0633\u0645\u0627\u0621\u060C \u064A\u062D\u0645\u0644 \u0641\u0623\u0633\u0627\u064B \u0644\u0627 \u062A\u0633\u062A\u064A\u0642\u0638 \u0625\u0644\u0627 \u0644\u0642\u0644\u0628\u064D \u0643\u0627\u0645\u0644. \u064A\u0642\u0639 \u0641\u064A \u062D\u0628 \u0645\u064F\u0633\u0639\u0641\u0629 \u0625\u0646\u0642\u0627\u0630 \u0628\u062D\u0631\u064A \u0645\u0646 \u0639\u0627\u0644\u0645 \u0627\u0644\u0628\u0634\u0631 \u0648\u064A\u0631\u0641\u0636 \u0639\u0631\u0648\u0633\u0647 \u0623\u0645\u0627\u0645 \u0627\u0644\u0628\u0644\u0627\u0637 \u0643\u0644\u0647\u060C \u0641\u062A\u0646\u0632\u0644 \u0625\u0644\u0649 \u0623\u0644\u062F\u0651 \u0623\u0639\u062F\u0627\u0626\u0647 \u0648\u0645\u0639\u0647\u0627 \u0627\u0644\u0633\u0631 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0642\u0627\u062F\u0631 \u0639\u0644\u0649 \u0625\u0646\u0647\u0627\u0626\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",sp3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",spC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",spCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",slEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",slH:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D",slLives:"\u0633\u062A\u0651 \u0623\u0631\u0648\u0627\u062D \u0623\u064F\u0646\u0641\u0642\u062A\u060C \u0648\u0628\u0642\u064A\u062A \u0648\u0627\u062D\u062F\u0629.",slTag:"\u0641\u0642\u062F \u0627\u0633\u0645\u0647\u060C \u0648\u0644\u0645 \u064A\u0641\u0642\u062F \u0642\u0644\u0628\u0647.",slP:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0646\u062A\u0642\u0627\u0645 \u0646\u064A\u0648\u064A\u0648\u0631\u0643\u064A\u0629 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u062A\u062A\u0631\u0627\u0648\u062D \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u0628\u064A\u0646 \u0666\u0660 \u0648\u0669\u0660 \u062B\u0627\u0646\u064A\u0629. \u0642\u0628\u0644 \u0632\u0641\u0627\u0641\u0647 \u0628\u064A\u0648\u0645\u060C \u064A\u062A\u0646\u0627\u0632\u0644 \u0631\u062C\u0644 \u0623\u0639\u0645\u0627\u0644 \u0639\u0646 \u0643\u0644 \u0645\u0627 \u064A\u0645\u0644\u0643 \u0644\u062E\u0637\u064A\u0628\u062A\u0647\u060C \u062B\u0645 \u064A\u0641\u0642\u062F \u0630\u0627\u0643\u0631\u062A\u0647 \u0641\u064A \u062D\u0627\u062F\u062B \u0639\u0644\u0649 \u0637\u0631\u064A\u0642 FDR \u0648\u064A\u0633\u062A\u064A\u0642\u0638 \u0628\u0644\u0627 \u0627\u0633\u0645. \u0642\u0637\u064C\u0651 \u0634\u0627\u0631\u062F \u064A\u0631\u0649 \u0645\u0627 \u0644\u0627 \u064A\u0631\u0627\u0647 \u0627\u0644\u0628\u0634\u0631 \u064A\u0639\u064A\u062F\u0647 \u0625\u0644\u0649 \u0627\u0644\u0642\u0645\u0629\u060C \u0648\u064A\u062F\u0641\u0639 \u062B\u0645\u0646 \u0643\u0644 \u0625\u0646\u0642\u0627\u0630 \u0631\u0648\u062D\u0627\u064B \u0645\u0646 \u0623\u0631\u0648\u0627\u062D\u0647 \u0627\u0644\u0633\u0628\u0639. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",sl3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",slC2:"\u0664 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",slCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",ssBand:["\u0645\u0633\u0644\u0633\u0644 \u0623\u0635\u0644\u064A \u062C\u062F\u064A\u062F","\u0633\u062A \u062B\u0648\u0627\u0646\u064D","\u0633\u062A \u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629","\u0644\u0646\u062F\u0646","\u0664\u0660 \xD7 \u0666\u0660 \u062B\u0627\u0646\u064A\u0629"],oEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",oH:"\u0623\u0645\u0646\u064A\u0629 \u0642\u0628\u0644 \u0627\u0644\u0641\u062C\u0631",oTag:"\u0644\u0643\u0644 \u0623\u0645\u0646\u064A\u0629 \u062B\u0645\u0646.",oP:"\u062A\u0634\u0648\u064A\u0642 \u0631\u0648\u0645\u0627\u0646\u0633\u064A \u062E\u064A\u0627\u0644\u064A \u064A\u064F\u0631\u0648\u0649 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u062F\u0642\u064A\u0642\u0629. \u0645\u0635\u0648\u0651\u0631\u0629 \u0645\u0641\u062C\u0648\u0639\u0629 \u062A\u062A\u0633\u0644\u0651\u0644 \u0625\u0644\u0649 \u0627\u0644\u0647\u0631\u0645 \u0627\u0644\u0623\u0643\u0628\u0631 \u0628\u062D\u062B\u0627\u064B \u0639\u0646 \u062C\u0639\u0631\u0627\u0646\u064D \u064A\u064F\u0642\u0627\u0644 \u0625\u0646\u0647 \u064A\u062D\u0642\u0642 \u0623\u0645\u0646\u064A\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0641\u062A\u062C\u062F \u0639\u0627\u0644\u0645\u0627\u064B \u062D\u064A\u0651\u0627\u064B \u0648\u062D\u0627\u0631\u0633\u0627\u064B \u0645\u0644\u0639\u0648\u0646\u0627\u064B \u0648\u062D\u0628\u0627\u064B \u062B\u0645\u0646\u0647 \u062D\u064A\u0627\u0629. \u0645\u0646 \u0643\u062A\u0627\u0628\u062A\u064A \u0648\u062A\u0635\u0645\u064A\u0645\u064A \u0648\u0625\u062E\u0631\u0627\u062C\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",st1:"\u062D\u0644\u0642\u0629",st2:"\u0644\u0643\u0644 \u062D\u0644\u0642\u0629",st3:"\u0639\u0645\u0648\u062F\u064A\u060C \u0644\u0644\u062C\u0648\u0627\u0644 \u0623\u0648\u0644\u0627\u064B",st4:"\u0644\u064A\u0644\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0645\u0646 \u0627\u0644\u063A\u0631\u0648\u0628 \u0625\u0644\u0649 \u0627\u0644\u0641\u062C\u0631",c1t:"\u0627\u0644\u062F\u0648\u0631",c1:"\u0635\u0627\u062D\u0628 \u0627\u0644\u0641\u0643\u0631\u0629 \xB7 \u0643\u0627\u062A\u0628 \xB7 \u0645\u062E\u0631\u062C \xB7 \u0641\u0646\u0627\u0646 \u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A",c2t:"\u0627\u0644\u062D\u0627\u0644\u0629",c2:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u0646\u062A\u062C\u062A\u0627\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B\u0648\u0646 \u0645\u0643\u062A\u0648\u0628\u0629",oCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u062A\u0634\u0648\u064A\u0642\u064A",oDeck:"\u0627\u0641\u062A\u062D \u0639\u0631\u0636 \u0627\u0644\u0645\u0633\u0644\u0633\u0644",peek:"\u062F\u0627\u062E\u0644 \u0627\u0644\u0639\u0631\u0636 \xB7 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0635\u0641\u062D\u0629",dkGs:"\u0627\u0641\u062A\u062D \u0641\u064A Google Slides",kEye:"\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629",kH:"\u0635\u0648\u0631\u064C \u062A\u0648\u0642\u0641 \u0627\u0644\u0625\u0628\u0647\u0627\u0645.",vEye:"\u0645\u0627\u0630\u0627 \u0623\u0635\u0646\u0639",vH:"\u0645\u062E\u0631\u062C \u0648\u0627\u062D\u062F. \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0643\u0627\u0645\u0644\u0629.",vSub:"\u0627\u0633\u062A\u0639\u0646 \u0628\u064A \u0641\u064A \u062D\u0644\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0623\u0648 \u0641\u064A \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B\u060C \u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u062D\u062A\u0649 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A.",pEye:"\u0627\u0644\u0645\u0646\u0647\u062C",pH:"\u0645\u0646 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629.",pSub:"\u0647\u0643\u0630\u0627 \u0635\u064F\u0646\u0639 \u0641\u064A\u0644\u0645 \xAB\u0631\u0648\u0627\u0621\xBB \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629. \u0648\u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u064A\u0645\u0631\u0651 \u0628\u0627\u0644\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u0633\u062A \u0646\u0641\u0633\u0647\u0627.",lbl2:"\u0644\u0648\u062D\u0629 \u0627\u0644\u0639\u0627\u0644\u0645 \xB7 \u0645\u0638\u0647\u0631 \u062B\u0627\u0628\u062A",lbl3:"\u0625\u0637\u0627\u0631 \u0631\u0626\u064A\u0633\u064A \u0660\u0662 / \u0660\u0666",lbl4:"\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0631\u0643\u0629",super:"\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629.",yEye:"\u0644\u0645\u0627\u0630\u0627 \u0645\u0646\u062A\u062C\u064C \u062E\u0644\u0641 \u0627\u0644\u0623\u0645\u0631 \u0627\u0644\u0646\u0635\u064A",q1:"\u0627\u0644\u0622\u0644\u0629 \u0633\u0631\u064A\u0639\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0630\u0648\u0642 \u0644\u0627 \u064A\u0623\u062A\u064A \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.",q2:"\u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0645\u0646 \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0648\u0641\u0631\u0642 \u0627\u0644\u0639\u0645\u0644 \u0648\u063A\u0631\u0641 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u062A\u062F\u062E\u0644 \u0641\u064A \u0643\u0644 \u0623\u0645\u0631 \u0646\u0635\u064A.",kgEye:"\u0637\u0631\u0642 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0627\u064B",kgH:"\u0627\u062E\u062A\u0631 \u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629.",kgSub:"\u064A\u064F\u0633\u0639\u064E\u0651\u0631 \u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u0628\u062D\u0633\u0628 \u0627\u0644\u0645\u0648\u062C\u0632. \u0647\u0630\u0647 \u0627\u0644\u0637\u0631\u0642 \u0627\u0644\u0623\u0631\u0628\u0639 \u0627\u0644\u062A\u064A \u064A\u0628\u062F\u0623 \u0628\u0647\u0627 \u0645\u0639\u0638\u0645 \u0627\u0644\u0639\u0645\u0644\u0627\u0621.",qEye:"\u0623\u0633\u0626\u0644\u0629 \u064A\u0637\u0631\u062D\u0647\u0627 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",qH:"\u0642\u0628\u0644 \u0623\u0646 \u062A\u0631\u0633\u0644 \u0627\u0644\u0645\u0648\u062C\u0632.",ctEye:"\u0627\u0628\u062F\u0623 \u0645\u0634\u0631\u0648\u0639\u0643",ctH1:"\u0644\u062F\u064A\u0643 \u062C\u0645\u0644\u0629\u061F",ctH2:"\u062F\u0639\u0646\u0627 \u0646\u062D\u0648\u0651\u0644\u0647\u0627 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629.",fLine:"\u0641\u0643\u0631\u062A\u0643 \u0623\u0648 \u0645\u0648\u062C\u0632\u0643 \u0641\u064A \u0633\u0637\u0631 \u0648\u0627\u062D\u062F",fNeed:"\u0645\u0627\u0630\u0627 \u062A\u062D\u062A\u0627\u062C\u061F",fWhen:"\u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0632\u0645\u0646\u064A",fCo:"\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0623\u0648 \u0627\u0644\u0648\u0643\u0627\u0644\u0629",fName:"\u0627\u0633\u0645\u0643",fMail:"\u0628\u0631\u064A\u062F\u0643 \u0623\u0648 \u0647\u0627\u062A\u0641\u0643",fBuild:"\u0623\u0646\u0634\u0626 \u0645\u0648\u062C\u0632\u064A",oBrief:"\u0645\u0648\u062C\u0632\u0643",oCopy:"\u0627\u0646\u0633\u062E \u0627\u0644\u0645\u0648\u062C\u0632",oMail:"\u0627\u0641\u062A\u062D \u0641\u064A \u0627\u0644\u0628\u0631\u064A\u062F",oWa:"\u0623\u0631\u0633\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",mQuick:"\u062A\u0648\u0627\u0635\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0622\u0646",oSend:"\u0623\u0631\u0633\u0644\u0647 \u0625\u0644\u0649",oNote:"\u0623\u0631\u062F\u0651 \u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0648\u0627\u062D\u062F \u0628\u0623\u0633\u0626\u0644\u0629 \u0648\u0645\u0642\u0627\u0631\u0628\u0629 \u0648\u0639\u0631\u0636 \u0633\u0639\u0631.",foot1:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F \xB7 \u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \xB7 \u062F\u0628\u064A\u060C \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",foot2:"\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0635\u064F\u0646\u0639\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062A\u062D\u062A \u0625\u062E\u0631\u0627\u062C\u064A \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u0629.",all:"\u0627\u0644\u0643\u0644",copied:"\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0645\u0648\u062C\u0632",copyFail:"\u062D\u062F\u0651\u062F \u0627\u0644\u0646\u0635 \u0648\u0627\u0646\u0633\u062E\u0647",langBtn:"English",watch:"\u0634\u0627\u0647\u062F",briefHead:"\u0645\u0648\u062C\u0632 \u062C\u062F\u064A\u062F",bLine:"\u0627\u0644\u0641\u0643\u0631\u0629",bNeed:"\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C",bWhen:"\u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0632\u0645\u0646\u064A",bCo:"\u0627\u0644\u0639\u0644\u0627\u0645\u0629",bFrom:"\u0645\u0646",tbd:"\u0644\u0644\u0646\u0642\u0627\u0634",ebEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",ebPre:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649",ebH:"\u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646",ebTag:"\u0648\u064F\u0644\u062F \u0644\u064A\u062D\u062A\u0631\u0642. \u0648\u0648\u064F\u0644\u062F\u062A \u0644\u062A\u0648\u0642\u0641\u0647.",ebP:"\u062F\u0631\u0627\u0645\u0627 \u0641\u0627\u0646\u062A\u0627\u0632\u064A\u0629 \u0641\u064A \u0639\u0634\u0631\u0629 \u0641\u0635\u0648\u0644 \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0645\u062F\u0629 \u0643\u0644 \u0641\u0635\u0644 \u0646\u062D\u0648 \u062F\u0642\u064A\u0642\u0629. \u0628\u0639\u062F \u0627\u062B\u0646\u064A \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0639\u0644\u0649 \u0625\u062D\u0631\u0627\u0642 \xAB\u0627\u0644\u062D\u062C\u0627\u0628 \u0627\u0644\u062D\u062F\u064A\u062F\u064A\xBB \u0644\u0642\u0631\u064A\u062A\u0647\u060C \u064A\u062D\u0645\u0644 \u0643\u0627\u064A\u0644 \u0627\u0644\u0635\u0646\u0627\u062F\u064A\u0642 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0633\u064A\u0631\u064A\u062B \u0648\u064A\u064F\u062E\u0641\u064A \u0627\u0644\u0634\u064A\u0621 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0630\u064A \u0623\u0642\u0633\u0645\u062A \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629 \u0623\u0646\u0647 \u0627\u0646\u0642\u0631\u0636: \u0646\u0635\u0641\u0647 \u062A\u0646\u0651\u064A\u0646. \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u0650\u062C\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u0627\u0644\u0642\u0627\u062F\u0631\u0629 \u0639\u0644\u0649 \u062A\u0647\u062F\u0626\u0629 \u0646\u0627\u0631\u0647 \u0647\u064A \u0627\u0628\u0646\u0629 \u0627\u0644\u0631\u062C\u0644 \u0627\u0644\u0630\u064A \u0623\u0634\u0639\u0644\u0647\u0627\u060C \u0648\u062F\u0645\u0647\u0627 \u064A\u0642\u0648\u062F \u0627\u0644\u0635\u064A\u0651\u0627\u062F\u064A\u0646 \u0625\u0644\u0649 \u0628\u0627\u0628\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",eb3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",ebC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0661\u0660 \u062D\u0644\u0642\u0627\u062A \u0645\u0643\u062A\u0648\u0628\u0629",ebCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",ebSoonN:"\u0627\u0644\u0641\u0635\u0648\u0644 \u0660\u0666\u2013\u0661\u0660",ebSoonT:"\u0645\u0643\u062A\u0648\u0628\u0629. \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0645\u0646\u0635\u0651\u0629."}},SIX:[{id:"ss-ep1",n:{en:"Episode 01 \xB7 0:42",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0660:\u0664\u0662"},client:{en:"Six Seconds \xB7 Episode 01",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Price",ar:"\u0627\u0644\u062B\u0645\u0646"},seed:{en:"\u201CI\u2019m here to buy my brother back.\u201D",ar:"\xAB\u062C\u0626\u062A \u0644\u0623\u0634\u062A\u0631\u064A \u0623\u062E\u064A.\xBB"}},{id:"ss-ep2",n:{en:"Episode 02 \xB7 0:46",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0664\u0666"},client:{en:"Six Seconds \xB7 Episode 02",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Debt Book",ar:"\u062F\u0641\u062A\u0631 \u0627\u0644\u062F\u064A\u0648\u0646"},seed:{en:"\u201CNow the other one has a reason to come back.\u201D",ar:"\xAB\u0627\u0644\u0622\u0646 \u0635\u0627\u0631 \u0644\u0644\u0622\u062E\u0631 \u0633\u0628\u0628 \u0644\u064A\u0639\u0648\u062F.\xBB"}},{id:"ss-ep3",n:{en:"Episode 03 \xB7 0:32",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0663\u0662"},client:{en:"Six Seconds \xB7 Episode 03",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Officer",ar:"\u0627\u0644\u0634\u0631\u0637\u064A\u0629"},seed:{en:"\u201CAre you here on your own?\u201D",ar:"\xAB\u0647\u0644 \u0623\u0646\u062A \u0647\u0646\u0627 \u0648\u062D\u062F\u0643\u061F\xBB"}},{id:"ss-ep4",n:{en:"Episode 04 \xB7 0:38",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0663\u0668"},client:{en:"Six Seconds \xB7 Episode 04",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"The Last Coin",ar:"\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629"},seed:{en:"\u201CNo one saw him come in.\u201D",ar:"\xAB\u0644\u0645 \u064A\u0631\u0647 \u0623\u062D\u062F \u0648\u0647\u0648 \u064A\u062F\u062E\u0644.\xBB"}},{id:"ss-ep5",n:{en:"Episode 05 \xB7 0:45",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0664\u0665"},client:{en:"Six Seconds \xB7 Episode 05",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"The Second Sound",ar:"\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u062B\u0627\u0646\u064A"},seed:{en:"He hears it before it happens.",ar:"\u064A\u0633\u0645\u0639\u0647 \u0642\u0628\u0644 \u0623\u0646 \u064A\u062D\u062F\u062B."}},{id:"ss-ep6",n:{en:"Episode 06 \xB7 0:56",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666 \xB7 \u0660:\u0665\u0666"},client:{en:"Six Seconds \xB7 Episode 06",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666"},title:{en:"Change It",ar:"\u063A\u064A\u0650\u0651\u0631\u0647"},seed:{en:"\u201CCount the drips.\u201D",ar:"\xAB\u0639\u064F\u062F\u064E\u0651 \u0627\u0644\u0642\u0637\u0631\u0627\u062A.\xBB"}}],SB:[{id:"sb-ep01",n:{en:"Episode 01 \xB7 1:19",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0661\u0669"},client:{en:"The Superstar in My Back Seat \xB7 Episode 01",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Twenty Minutes",ar:"\u0639\u0634\u0631\u0648\u0646 \u062F\u0642\u064A\u0642\u0629"},seed:{en:"His phone lights up in the door pocket: \u201CIs it done?\u201D",ar:"\u0647\u0627\u062A\u0641\u0647 \u064A\u0636\u064A\u0621 \u0641\u064A \u062C\u064A\u0628 \u0627\u0644\u0628\u0627\u0628: \xAB\u0647\u0644 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0623\u0645\u0631\u061F\xBB"}},{id:"sb-ep02",n:{en:"Episode 02 \xB7 1:13",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0661\u0663"},client:{en:"The Superstar in My Back Seat \xB7 Episode 02",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"Is It Done?",ar:"\u0647\u0644 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0623\u0645\u0631\u061F"},seed:{en:"A text lands on Jade\u2019s phone: \u201CGot him. On the way.\u201D",ar:"\u0631\u0633\u0627\u0644\u0629 \u062A\u0635\u0644 \u0625\u0644\u0649 \u0647\u0627\u062A\u0641 \u062C\u0627\u064A\u062F: \xAB\u0623\u0645\u0633\u0643\u0646\u0627\u0647. \u0641\u064A \u0627\u0644\u0637\u0631\u064A\u0642.\xBB"}},{id:"sb-ep03",n:{en:"Episode 03 \xB7 1:17",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0661:\u0661\u0667"},client:{en:"The Superstar in My Back Seat \xB7 Episode 03",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Log",ar:"\u0627\u0644\u0633\u062C\u0644\u0651"},seed:{en:"Her headrest glows: \u201CI sent Tom home. Not you.\u201D",ar:"\u0645\u0633\u0646\u062F \u0631\u0623\u0633\u0647\u0627 \u064A\u0636\u064A\u0621: \xAB\u0623\u0646\u0627 \u0645\u064E\u0646 \u0623\u0631\u0633\u0644 \u062A\u0648\u0645 \u0625\u0644\u0649 \u0627\u0644\u0628\u064A\u062A\u060C \u0644\u0627 \u0623\u0646\u062A\u0650.\xBB"}},{id:"sb-ep04",n:{en:"Episode 04 \xB7 1:11",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0661:\u0661\u0661"},client:{en:"The Superstar in My Back Seat \xB7 Episode 04",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Driver Only",ar:"\u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},seed:{en:"Ruby Nash goes live: the driver switched off the tracking.",ar:"\u0631\u0648\u0628\u064A \u0646\u0627\u0634 \u062A\u0628\u062B\u0651 \u0645\u0628\u0627\u0634\u0631\u0629: \u0627\u0644\u0633\u0627\u0626\u0642\u0629 \u0623\u0648\u0642\u0641\u062A \u0627\u0644\u062A\u062A\u0628\u0651\u0639."}},{id:"sb-ep05",n:{en:"Episode 05 \xB7 1:00",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0661:\u0660\u0660"},client:{en:"The Superstar in My Back Seat \xB7 Episode 05",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"The Pick",ar:"\u0627\u0644\u0631\u064A\u0634\u0629"},seed:{en:"One press tilts the third row. Two letters: H.V.",ar:"\u0636\u063A\u0637\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u064F\u0645\u064A\u0644 \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B. \u062D\u0631\u0641\u0627\u0646: H.V."}}],SBSOON:[{img:"p/sb-ep06.jpg",n:{en:"Episode 06",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666"},title:{en:"Statement",ar:"\u0627\u0644\u0625\u0641\u0627\u062F\u0629"},s:{en:"The ceiling screen wakes on its own: RIYADH_1999.",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641 \u062A\u0639\u0645\u0644 \u0648\u062D\u062F\u0647\u0627: RIYADH_1999."}},{img:"p/sb-ep07.jpg",n:{en:"Episode 07",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0667"},title:{en:"Riyadh, 1999",ar:"\u0627\u0644\u0631\u064A\u0627\u0636\u060C \u0661\u0669\u0669\u0669"},s:{en:"One search from the back seat, fifteen kilometres away.",ar:"\u0628\u062D\u062B \u0648\u0627\u062D\u062F \u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A\u060C \u0639\u0644\u0649 \u0628\u064F\u0639\u062F \u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0643\u064A\u0644\u0648\u0645\u062A\u0631\u0627\u064B."}},{img:"p/sb-ep08.jpg",n:{en:"Episode 08",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0668"},title:{en:"The Race",ar:"\u0627\u0644\u0633\u0628\u0627\u0642"},s:{en:"Jade confesses what she told Arlo that morning.",ar:"\u062C\u0627\u064A\u062F \u062A\u0639\u062A\u0631\u0641 \u0628\u0645\u0627 \u0642\u0627\u0644\u062A\u0647 \u0644\u0622\u0631\u0644\u0648 \u0635\u0628\u0627\u062D \u0630\u0644\u0643 \u0627\u0644\u064A\u0648\u0645."}},{img:"p/sb-ep09.jpg",n:{en:"Episode 09",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0669"},title:{en:"The Letter",ar:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629"},s:{en:"A letter for every birthday. He never got one.",ar:"\u0631\u0633\u0627\u0644\u0629 \u0641\u064A \u0643\u0644 \u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0648\u0644\u0645 \u062A\u0635\u0644\u0647 \u0648\u0627\u062D\u062F\u0629."}},{img:"p/sb-ep10.jpg",n:{en:"Episode 10",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0660"},title:{en:"Fifteen Years",ar:"\u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B"},s:{en:"Driver-only: Nadine admits she kept every envelope.",ar:"\u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0644\u0644\u0633\u0627\u0626\u0642\u0629 \u0641\u0642\u0637: \u0646\u0627\u062F\u064A\u0646 \u062A\u0639\u062A\u0631\u0641 \u0628\u0623\u0646\u0647\u0627 \u0627\u062D\u062A\u0641\u0638\u062A \u0628\u0643\u0644 \u0627\u0644\u0631\u0633\u0627\u0626\u0644."}},{img:"p/sb-ep11.jpg",n:{en:"Episode 11",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0661"},title:{en:"Palm Grove",ar:"\u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641"},s:{en:"The barrier lifts for the L9 alone.",ar:"\u0627\u0644\u062D\u0627\u062C\u0632 \u064A\u0631\u062A\u0641\u0639 \u0644\u0633\u064A\u0627\u0631\u0629 L9 \u0648\u062D\u062F\u0647\u0627."}},{img:"p/sb-ep12.jpg",n:{en:"Episode 12",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0662"},title:{en:"Hi, Dad",ar:"\u0645\u0631\u062D\u0628\u0627\u064B \u064A\u0627 \u0623\u0628\u064A"},s:{en:"Fifteen years, two words.",ar:"\u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B\u060C \u0648\u0643\u0644\u0645\u062A\u0627\u0646."}},{img:"p/sb-ep13.jpg",n:{en:"Episode 13",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0663"},title:{en:"The Long Way Back",ar:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0639\u0648\u062F\u0629 \u0627\u0644\u0637\u0648\u064A\u0644"},s:{en:"Side by side in the back, he warms his father\u2019s zone to 25\xB0.",ar:"\u062C\u0646\u0628\u0627\u064B \u0625\u0644\u0649 \u062C\u0646\u0628 \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u060C \u064A\u0631\u0641\u0639 \u062D\u0631\u0627\u0631\u0629 \u0645\u0646\u0637\u0642\u0629 \u0648\u0627\u0644\u062F\u0647 \u0625\u0644\u0649 \u0662\u0665\xB0."}},{img:"p/sb-ep14.jpg",n:{en:"Episode 14",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0664"},title:{en:"Encore",ar:"\u0627\u0644\u0625\u0639\u0627\u062F\u0629"},s:{en:"\u201CThis one\u2019s for the man in seat 1A.\u201D The seat is empty.",ar:"\xAB\u0647\u0630\u0647 \u0644\u0644\u0631\u062C\u0644 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F 1A.\xBB \u0648\u0627\u0644\u0645\u0642\u0639\u062F \u0641\u0627\u0631\u063A."}},{img:"p/sb-ep15.jpg",n:{en:"Episode 15",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0665"},title:{en:"Front Row",ar:"\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644"},s:{en:"\u201CClaire, it\u2019s Henry. I didn\u2019t get on the plane.\u201D",ar:"\xAB\u0643\u0644\u064A\u0631\u060C \u0623\u0646\u0627 \u0647\u0646\u0631\u064A. \u0644\u0645 \u0623\u0631\u0643\u0628 \u0627\u0644\u0637\u0627\u0626\u0631\u0629.\xBB"}}],SBM:[["01",{en:"Zero Gravity seats",ar:"\u0645\u0642\u0627\u0639\u062F \u0627\u0646\u0639\u062F\u0627\u0645 \u0627\u0644\u062C\u0627\u0630\u0628\u064A\u0629"},{en:"His seat, still reclined, after he\u2019s gone.",ar:"\u0645\u0642\u0639\u062F\u0647 \u0645\u0627 \u0632\u0627\u0644 \u0645\u0627\u0626\u0644\u0627\u064B \u0628\u0639\u062F \u0631\u062D\u064A\u0644\u0647."},1],["02",{en:"Tracking log",ar:"\u0633\u062C\u0644\u0651 \u0627\u0644\u062A\u062A\u0628\u0651\u0639"},{en:"Claire switches the tracking back on and drives to the arena.",ar:"\u0643\u0644\u064A\u0631 \u062A\u0639\u064A\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u062A\u0628\u0651\u0639 \u0648\u062A\u062A\u062C\u0647 \u0625\u0644\u0649 \u0627\u0644\u0633\u0627\u062D\u0629."},1],["03",{en:"Driver-only audio",ar:"\u0635\u0648\u062A \u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},{en:"Arlo\u2019s voice, for her ears only.",ar:"\u0635\u0648\u062A \u0622\u0631\u0644\u0648\u060C \u0644\u0623\u0630\u0646\u064A\u0647\u0627 \u0648\u062D\u062F\u0647\u0627."},1],["04",{en:"29-inch screen",ar:"\u0634\u0627\u0634\u0629 \u0662\u0669 \u0628\u0648\u0635\u0629"},{en:"Ruby Nash goes live on the car\u2019s own screen.",ar:"\u0631\u0648\u0628\u064A \u0646\u0627\u0634 \u062A\u0628\u062B\u0651 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0646\u0641\u0633\u0647\u0627."},1],["05",{en:"One-touch 3rd-row tilt",ar:"\u0625\u0645\u0627\u0644\u0629 \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0628\u0644\u0645\u0633\u0629"},{en:"One press, and the guitar pick turns up.",ar:"\u0636\u063A\u0637\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0641\u062A\u0638\u0647\u0631 \u0631\u064A\u0634\u0629 \u0627\u0644\u062C\u064A\u062A\u0627\u0631."},1],["06",{en:"21-inch ceiling screen",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641 \u0662\u0661 \u0628\u0648\u0635\u0629"},{en:"A home video wakes above the seats.",ar:"\u0641\u064A\u062F\u064A\u0648 \u0639\u0627\u0626\u0644\u064A \u064A\u0639\u0645\u0644 \u0641\u0648\u0642 \u0627\u0644\u0645\u0642\u0627\u0639\u062F."},0],["07",{en:"Navigation history",ar:"\u0633\u062C\u0644\u0651 \u0627\u0644\u0645\u0644\u0627\u062D\u0629"},{en:"One search from the back seat leads to Palm Grove.",ar:"\u0628\u062D\u062B \u0648\u0627\u062D\u062F \u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \u064A\u0642\u0648\u062F \u0625\u0644\u0649 \u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641."},0],["08",{en:"Hands-free calling",ar:"\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062F\u0648\u0646 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u064A\u062F\u064A\u0646"},{en:"On the highway to Palm Grove, every call stays on the wheel.",ar:"\u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0633\u0631\u064A\u0639 \u0625\u0644\u0649 \u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641\u060C \u0643\u0644 \u0645\u0643\u0627\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0648\u062F."},0],["09",{en:"29-inch screen",ar:"\u0634\u0627\u0634\u0629 \u0662\u0669 \u0628\u0648\u0635\u0629"},{en:"NADINE CALLING lights up the cabin.",ar:"\xAB\u0646\u0627\u062F\u064A\u0646 \u062A\u062A\u0635\u0644\xBB \u062A\u0636\u064A\u0621 \u0627\u0644\u0645\u0642\u0635\u0648\u0631\u0629."},0],["10",{en:"Driver-only audio",ar:"\u0635\u0648\u062A \u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},{en:"She takes the call so Jade can\u2019t hear it.",ar:"\u062A\u0623\u062E\u0630 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0643\u064A \u0644\u0627 \u062A\u0633\u0645\u0639\u0647\u0627 \u062C\u0627\u064A\u062F."},0],["11",{en:"Exterior presence",ar:"\u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u062E\u0627\u0631\u062C\u064A"},{en:"At the gate, only the L9 gets in.",ar:"\u0639\u0646\u062F \u0627\u0644\u0628\u0648\u0627\u0628\u0629\u060C \u0644\u0627 \u064A\u062F\u062E\u0644 \u0633\u0648\u0649 L9."},0],["12",{en:"The car as witness",ar:"\u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0634\u0627\u0647\u062F\u0629"},{en:"Waiting at the kerb while father and son meet.",ar:"\u062A\u0646\u062A\u0638\u0631 \u0639\u0646\u062F \u0627\u0644\u0631\u0635\u064A\u0641 \u0628\u064A\u0646\u0645\u0627 \u064A\u0644\u062A\u0642\u064A \u0627\u0644\u0623\u0628 \u0648\u0627\u0628\u0646\u0647."},0],["13",{en:"Climate \xB7 range extender",ar:"\u0627\u0644\u062A\u0643\u064A\u064A\u0641 \xB7 \u0645\u0648\u0633\u0651\u0639 \u0627\u0644\u0645\u062F\u0649"},{en:"He warms his father\u2019s zone to 25\xB0. The generator keeps them going.",ar:"\u064A\u062F\u0641\u0626 \u0645\u0646\u0637\u0642\u0629 \u0648\u0627\u0644\u062F\u0647 \u0625\u0644\u0649 \u0662\u0665\xB0\u060C \u0648\u0627\u0644\u0645\u0648\u0644\u0651\u062F \u064A\u064F\u0628\u0642\u064A\u0647\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642."},0],["14",{en:"Artist tunnel arrival",ar:"\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0646\u0641\u0642 \u0627\u0644\u0641\u0646\u0627\u0646\u064A\u0646"},{en:"The L9 brakes in the tunnel. Fifteen years of letters, handed back.",ar:"L9 \u062A\u062A\u0648\u0642\u0641 \u0641\u064A \u0627\u0644\u0646\u0641\u0642\u060C \u0648\u0631\u0633\u0627\u0626\u0644 \u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0635\u0627\u062D\u0628\u0647\u0627."},0],["15",{en:"33-speaker sound",ar:"\u0635\u0648\u062A \u0645\u0646 \u0663\u0663 \u0633\u0645\u0627\u0639\u0629"},{en:"Henry hears his son\u2019s concert, alone in the car.",ar:"\u0647\u0646\u0631\u064A \u064A\u0633\u0645\u0639 \u062D\u0641\u0644 \u0627\u0628\u0646\u0647 \u0648\u062D\u062F\u0647 \u0641\u064A \u0627\u0644\u0633\u064A\u0627\u0631\u0629."},0]],TD:[{id:"td-ep1",n:{en:"Episode 01 \xB7 2:12",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0662:\u0661\u0662"},client:{en:"Ten Thousand Drinks to Revenge \xB7 Episode 01",ar:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Framed",ar:"\u0627\u0644\u062A\u0644\u0641\u064A\u0642"},seed:{en:"A red light on the terrace blinks off. \u201CWho\u2019s out there?\u201D",ar:"\u0636\u0648\u0621 \u0623\u062D\u0645\u0631 \u064A\u0646\u0637\u0641\u0626 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062D. \xAB\u0645\u064E\u0646 \u0647\u0646\u0627\u0643\u061F\xBB"}},{id:"td-ep2",n:{en:"Episode 02 \xB7 1:53",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0665\u0663"},client:{en:"Ten Thousand Drinks to Revenge \xB7 Episode 02",ar:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Discovery",ar:"\u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641"},seed:{en:"Joe\u2019s son calls Adrian: \u201CHe\u2019s smiling.\u201D",ar:"\u0627\u0628\u0646 \u062C\u0648 \u064A\u062A\u0635\u0644 \u0628\u0623\u062F\u0631\u064A\u0627\u0646: \xAB\u0625\u0646\u0647 \u064A\u0628\u062A\u0633\u0645.\xBB"}}],TDSOON:[{img:"p/td-ep3.jpg",n:{en:"Episode 03",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Mood Menu",ar:"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0632\u0627\u062C"},s:{en:"\u201CPick the one you\u2019d be today.\u201D",ar:"\xAB\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u064A \u062A\u0634\u0628\u0647\u0643 \u0627\u0644\u064A\u0648\u0645.\xBB"}},{img:"p/td-ep4.jpg",n:{en:"Episode 04",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Copycat",ar:"\u0627\u0644\u0645\u0642\u0644\u0650\u0651\u062F\u0648\u0646"},s:{en:"One sip turns a paid takedown into a confession.",ar:"\u0631\u0634\u0641\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u062D\u0648\u0651\u0644 \u0647\u062C\u0648\u0645\u0627\u064B \u0645\u062F\u0641\u0648\u0639\u0627\u064B \u0625\u0644\u0649 \u0627\u0639\u062A\u0631\u0627\u0641."}}],TDM:[["01",{en:"The Crack",ar:"\u0627\u0644\u0637\u064E\u0651\u0642\u0651\u0629"},{en:"Flash-forward to Day 30 at Joe\u2019s. A Tonic Water can opens and the room goes quiet.",ar:"\u0642\u0641\u0632\u0629 \u0625\u0644\u0649 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0646 \u0641\u064A \u0645\u0642\u0647\u0649 \u062C\u0648. \u0639\u0644\u0628\u0629 \xAB\u062A\u0648\u0646\u064A\u0643\xBB \u062A\u064F\u0641\u062A\u062D \u0641\u064A\u0635\u0645\u062A \u0627\u0644\u0645\u0643\u0627\u0646."},"#C9A15B",1],["02",{en:"The Discovery",ar:"\u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641"},{en:"Maria\u2019s case. Luc\xEDa tastes Orange Passionfruit and reads the label twice.",ar:"\u0635\u0646\u062F\u0648\u0642 \u0645\u0627\u0631\u064A\u0627. \u0644\u0648\u0633\u064A\u0627 \u062A\u062A\u0630\u0648\u0651\u0642 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644 \u0648\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0622\u0644\u0627\u0645 \u0648\u062A\u0642\u0631\u0623 \u0627\u0644\u0645\u0644\u0635\u0642 \u0645\u0631\u062A\u064A\u0646."},"#C9782A",1],["03",{en:"The Choice",ar:"\u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631"},{en:"Five cans on the counter: \u201CPick the one you\u2019d be today.\u201D",ar:"\u062E\u0645\u0633 \u0639\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629: \xAB\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u064A \u062A\u0634\u0628\u0647\u0643 \u0627\u0644\u064A\u0648\u0645.\xBB"},"#3E8C82",0],["04",{en:"Ruby Cloud",ar:"\u0631\u0648\u0628\u064A \u0643\u0644\u0627\u0648\u062F"},{en:"Watermelon Raspberry turns a paid takedown into a live confession.",ar:"\u0627\u0644\u0628\u0637\u064A\u062E \u0648\u062A\u0648\u062A \u0627\u0644\u0639\u0644\u064A\u0642 \u064A\u062D\u0648\u0651\u0644 \u0647\u062C\u0648\u0645\u0627\u064B \u0645\u062F\u0641\u0648\u0639\u0627\u064B \u0625\u0644\u0649 \u0627\u0639\u062A\u0631\u0627\u0641 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621."},"#C2384F",0],["05",{en:"The Tab",ar:"\u0627\u0644\u0639\u062F\u0651"},{en:"Every ring-pull goes in the jar, and the count clears her name.",ar:"\u0643\u0644 \u062D\u0644\u0642\u0629 \u0639\u0644\u0628\u0629 \u062A\u062F\u062E\u0644 \u0627\u0644\u062C\u0631\u0629\u060C \u0648\u0627\u0644\u0639\u062F\u0651 \u064A\u0628\u0631\u0651\u0626 \u0627\u0633\u0645\u0647\u0627."},"#9AAAA7",0],["06",{en:"Canal Breeze",ar:"\u0646\u0633\u064A\u0645 \u0627\u0644\u0642\u0646\u0627\u0629"},{en:"500 drinks with no machine. The canal brings ice and cold cans.",ar:"\u062E\u0645\u0633\u0645\u0626\u0629 \u0645\u0634\u0631\u0648\u0628 \u0628\u0644\u0627 \u0622\u0644\u0629\u060C \u0648\u0627\u0644\u062C\u064A\u0631\u0627\u0646 \u064A\u0623\u062A\u0648\u0646 \u0628\u0627\u0644\u062B\u0644\u062C \u0648\u0627\u0644\u0639\u0644\u0628 \u0627\u0644\u0628\u0627\u0631\u062F\u0629."},"#6FA3AC",0],["07",{en:"The Clock",ar:"\u0627\u0644\u0633\u0627\u0639\u0629"},{en:"The jar passes 8,300 as the evidence lands.",ar:"\u0627\u0644\u062C\u0631\u0629 \u062A\u062A\u062C\u0627\u0648\u0632 \u0668\u066C\u0663\u0660\u0660 \u0645\u0639 \u0648\u0635\u0648\u0644 \u0627\u0644\u062F\u0644\u064A\u0644."},"#3E8C82",0],["08",{en:"The Listen",ar:"\u0627\u0644\u0625\u0635\u063A\u0627\u0621"},{en:"Struck off the guest list in the caf\xE9 she saved, she keeps opening cans.",ar:"\u0634\u064F\u0637\u0628 \u0627\u0633\u0645\u0647\u0627 \u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0636\u064A\u0648\u0641 \u0641\u064A \u0627\u0644\u0645\u0642\u0647\u0649 \u0627\u0644\u0630\u064A \u0623\u0646\u0642\u0630\u062A\u0647\u060C \u0641\u062A\u0648\u0627\u0635\u0644 \u0641\u062A\u062D \u0627\u0644\u0639\u0644\u0628."},"#8A6BA0",0],["09",{en:"The Shatter",ar:"\u0627\u0644\u062A\u062D\u0637\u0651\u0645"},{en:"9,999 ring-pulls across the floor. The hook, seen from the other side.",ar:"\u0669\u066C\u0669\u0669\u0669 \u062D\u0644\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636. \u0627\u0644\u0645\u0634\u0647\u062F \u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D\u064A \u0645\u0646 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0623\u062E\u0631\u0649."},"#C2384F",0],["10",{en:"The Second Pour",ar:"\u0627\u0644\u0633\u0643\u0628\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629"},{en:"Opened at 11:58, poured at midnight. Drink number 10,000.",ar:"\u0641\u064F\u062A\u062D\u062A \u0639\u0646\u062F \u0661\u0661:\u0665\u0668 \u0648\u0633\u064F\u0643\u0628\u062A \u0639\u0646\u062F \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644. \u0627\u0644\u0645\u0634\u0631\u0648\u0628 \u0631\u0642\u0645 \u0661\u0660\u066C\u0660\u0660\u0660."},"#C9A15B",0]],TDCANS:[["orange","Sunrise Brew",{en:"Orange Passionfruit",ar:"\u0628\u0631\u062A\u0642\u0627\u0644 \u0648\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0622\u0644\u0627\u0645"},{en:"0 sugar \xB7 0 calories",ar:"0 \u0633\u0643\u0631 \xB7 0 \u0633\u0639\u0631\u0627\u062A"},"#A8682A",0],["watermelon","Ruby Cloud",{en:"Watermelon Raspberry",ar:"\u0628\u0637\u064A\u062E \u0648\u062A\u0648\u062A \u0627\u0644\u0639\u0644\u064A\u0642"},{en:"0 sugar \xB7 0 calories",ar:"0 \u0633\u0643\u0631 \xB7 0 \u0633\u0639\u0631\u0627\u062A"},"#9E2F3E",0],["figs","The Truce",{en:"Figs",ar:"\u062A\u064A\u0646"},{en:"Sweetened with date juice",ar:"\u0645\u064F\u062D\u0644\u0651\u0649 \u0628\u0639\u0635\u064A\u0631 \u0627\u0644\u062A\u0645\u0631"},"#4A3A57",0],["sparkling","Canal Breeze",{en:"Sparkling Water",ar:"\u0645\u064A\u0627\u0647 \u0641\u0648\u0651\u0627\u0631\u0629"},{en:"Zero sodium",ar:"\u062E\u0627\u0644\u064D \u0645\u0646 \u0627\u0644\u0635\u0648\u062F\u064A\u0648\u0645"},"#1E4A45",0],["tonic","The Second Pour",{en:"Tonic Water",ar:"\u0645\u064A\u0627\u0647 \u062A\u0648\u0646\u064A\u0643"},{en:"Low sodium",ar:"\u0645\u0646\u062E\u0641\u0636 \u0627\u0644\u0635\u0648\u062F\u064A\u0648\u0645"},"#C9A15B",1]],EB:[{id:"eb-ep1",n:{en:"Episode 01 \xB7 1:02",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0660\u0662"},client:{en:"From Dockhand to Dragon King \xB7 Episode 01",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Nothing Left",ar:"\u0644\u0645 \u064A\u0628\u0642\u064E \u0634\u064A\u0621"},seed:{en:"\u201CNot now. Not again.\u201D",ar:"\xAB\u0644\u064A\u0633 \u0627\u0644\u0622\u0646. \u0644\u064A\u0633 \u0645\u062C\u062F\u062F\u0627\u064B.\xBB"}},{id:"eb-ep2",n:{en:"Episode 02 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 02",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Burning",ar:"\u0627\u0644\u0627\u0634\u062A\u0639\u0627\u0644"},seed:{en:"\u201CWake the Commander. A dragon breathes in Sereth.\u201D",ar:"\xAB\u0623\u064A\u0642\u0638\u0648\u0627 \u0627\u0644\u0642\u0627\u0626\u062F. \u062A\u0646\u0651\u064A\u0646\u064C \u064A\u062A\u0646\u0641\u0651\u0633 \u0641\u064A \u0633\u064A\u0631\u064A\u062B.\xBB"}},{id:"eb-ep3v3",n:{en:"Episode 03 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 03",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Healer",ar:"\u0627\u0644\u0645\u0639\u0627\u0644\u0650\u062C\u0629"},seed:{en:"\u201CForgive me, Father. I didn\u2019t tell them. Not yet.\u201D",ar:"\xAB\u0633\u0627\u0645\u062D\u0646\u064A \u064A\u0627 \u0623\u0628\u064A. \u0644\u0645 \u0623\u062E\u0628\u0631\u0647\u0645. \u0644\u064A\u0633 \u0628\u0639\u062F.\xBB"}},{id:"eb-ep4",n:{en:"Episode 04 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 04",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Then Let Them Hunt",ar:"\u0641\u0644\u064A\u0637\u0627\u0631\u062F\u0648\u0646\u064A \u0625\u0630\u0646"},seed:{en:"\u201CGive us the dragon, or watch them hang.\u201D",ar:"\xAB\u0633\u0644\u0651\u0645\u0648\u0646\u0627 \u0627\u0644\u062A\u0646\u0651\u064A\u0646\u060C \u0623\u0648 \u0634\u0627\u0647\u062F\u0648\u0647\u0645 \u064A\u064F\u0634\u0646\u0642\u0648\u0646.\xBB"}},{id:"eb-ep5",n:{en:"Episode 05 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 05",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"Emberborn",ar:"\u0627\u0644\u0645\u0648\u0644\u0648\u062F \u0645\u0646 \u0627\u0644\u062C\u0645\u0631"},seed:{en:"\u201CAnd the man who lit the torch still lives.\u201D",ar:"\xAB\u0648\u0627\u0644\u0631\u062C\u0644 \u0627\u0644\u0630\u064A \u0623\u0634\u0639\u0644 \u0627\u0644\u0634\u0639\u0644\u0629 \u0645\u0627 \u0632\u0627\u0644 \u062D\u064A\u0651\u0627\u064B.\xBB"}}],STORM:[{id:"sp-ep1",n:{en:"Episode 01 \xB7 1:30",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0663\u0660"},client:{en:"The Storm Prince \xB7 Episode 01",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Night Aldrheim Burned",ar:"\u0644\u064A\u0644\u0629 \u0627\u062D\u062A\u0631\u0627\u0642 \u0623\u0644\u062F\u0631\u0647\u0627\u064A\u0645"},seed:{en:"\u201CEveryone cheered. Nobody asked me.\u201D",ar:"\xAB\u0647\u062A\u0641 \u0627\u0644\u062C\u0645\u064A\u0639. \u0648\u0644\u0645 \u064A\u0633\u0623\u0644\u0646\u064A \u0623\u062D\u062F.\xBB"}},{id:"sp-ep2",n:{en:"Episode 02 \xB7 0:52",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0665\u0662"},client:{en:"The Storm Prince \xB7 Episode 02",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Winter Rose",ar:"\u0648\u0631\u062F\u0629 \u0627\u0644\u0634\u062A\u0627\u0621"},seed:{en:"\u201CThe axe hears you, boy. It goes quiet when you lie.\u201D",ar:"\xAB\u0627\u0644\u0641\u0623\u0633 \u062A\u0633\u0645\u0639\u0643 \u064A\u0627 \u0641\u062A\u0649. \u062A\u0635\u0645\u062A \u062D\u064A\u0646 \u062A\u0643\u0630\u0628.\xBB"}},{id:"sp-ep3",n:{en:"Episode 03 \xB7 0:44",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0664\u0664"},client:{en:"The Storm Prince \xB7 Episode 03",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"Greyhaven",ar:"\u063A\u0631\u0627\u064A\u0647\u064A\u0641\u0646"},seed:{en:"\u201CDon\u2019t move. I don\u2019t care what you are.\u201D",ar:"\xAB\u0644\u0627 \u062A\u062A\u062D\u0631\u0643. \u0644\u0627 \u064A\u0647\u0645\u0646\u064A \u0645\u0627 \u062A\u0643\u0648\u0646.\xBB"}},{id:"sp-ep4",n:{en:"Episode 04 \xB7 0:41",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0664\u0661"},client:{en:"The Storm Prince \xB7 Episode 04",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Stitches",ar:"\u063A\u064F\u0631\u064E\u0632"},seed:{en:"\u201CI hate storms.\u201D",ar:"\xAB\u0623\u0643\u0631\u0647 \u0627\u0644\u0639\u0648\u0627\u0635\u0641.\xBB"}},{id:"sp-ep5",n:{en:"Episode 05 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0665\u0665"},client:{en:"The Storm Prince \xB7 Episode 05",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"Three Days Mortal",ar:"\u062B\u0644\u0627\u062B\u0629 \u0623\u064A\u0627\u0645 \u0641\u0627\u0646\u064A\u0627\u064B"},seed:{en:"Their hands meet on the pier. Then thunder.",ar:"\u062A\u0644\u062A\u0642\u064A \u064A\u062F\u0627\u0647\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0631\u0635\u064A\u0641. \u062B\u0645 \u064A\u062F\u0648\u0651\u064A \u0627\u0644\u0631\u0639\u062F."}}],SEVEN:[{id:"sl-ep1",n:{en:"Episode 01 \xB7 1:39",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0663\u0669"},client:{en:"Seven Lives \xB7 Episode 01",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Signature",ar:"\u0627\u0644\u062A\u0648\u0642\u064A\u0639"},seed:{en:"\u201CThe sidewalk you left me on\u2026 is still warm.\u201D",ar:"\xAB\u0627\u0644\u0631\u0635\u064A\u0641 \u0627\u0644\u0630\u064A \u062A\u0631\u0643\u062A\u0650\u0646\u064A \u0639\u0644\u064A\u0647\u2026 \u0645\u0627 \u0632\u0627\u0644 \u062F\u0627\u0641\u0626\u0627\u064B.\xBB"}},{id:"sl-ep2",n:{en:"Episode 02 \xB7 1:01",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0660\u0661"},client:{en:"Seven Lives \xB7 Episode 02",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The FDR",ar:"\u0637\u0631\u064A\u0642 FDR"},seed:{en:"\u201CSorry, partner. Nobody\u2019s going to know who you are.\u201D",ar:"\xAB\u0622\u0633\u0641 \u064A\u0627 \u0634\u0631\u064A\u0643\u064A. \u0644\u0646 \u064A\u0639\u0631\u0641 \u0623\u062D\u062F \u0645\u0646 \u062A\u0643\u0648\u0646.\xBB"}},{id:"sl-ep3",n:{en:"Episode 03 \xB7 0:56",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0665\u0666"},client:{en:"Seven Lives \xB7 Episode 03",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"Unknown Male",ar:"\u0645\u062C\u0647\u0648\u0644 \u0627\u0644\u0647\u0648\u064A\u0629"},seed:{en:"\u201CNo. Wrong bed.\u201D",ar:"\xAB\u0644\u0627. \u0633\u0631\u064A\u0631 \u062E\u0637\u0623.\xBB"}},{id:"sl-ep4",n:{en:"Episode 04 \xB7 0:43",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0664\u0663"},client:{en:"Seven Lives \xB7 Episode 04",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"No Name",ar:"\u0628\u0644\u0627 \u0627\u0633\u0645"},seed:{en:"\u201CWhy does her face hurt?\u201D",ar:"\xAB\u0644\u0645\u0627\u0630\u0627 \u064A\u0624\u0644\u0645\u0646\u064A \u0648\u062C\u0647\u0647\u0627\u061F\xBB"}}],PROMPTS:{en:["a caravan crosses the dunes at dusk, led by a silver SUV","grain falls in slow motion into a copper bowl, a family table waits","a whole city looks up as the anthem begins","a photographer follows a scarab into the Great Pyramid at sunset","a saddle-maker's hands, then a gallop along the Dubai shoreline"],ar:["\u0642\u0627\u0641\u0644\u0629 \u062A\u0639\u0628\u0631 \u0627\u0644\u0643\u062B\u0628\u0627\u0646 \u0639\u0646\u062F \u0627\u0644\u063A\u0631\u0648\u0628\u060C \u0648\u0641\u064A \u0645\u0642\u062F\u0645\u062A\u0647\u0627 \u0633\u064A\u0627\u0631\u0629 \u0641\u0636\u064A\u0629","\u062D\u0628\u0651\u0627\u062A \u0627\u0644\u0623\u0631\u0632 \u062A\u062A\u0633\u0627\u0642\u0637 \u0628\u0628\u0637\u0621 \u0641\u064A \u0648\u0639\u0627\u0621 \u0646\u062D\u0627\u0633\u064A\u060C \u0648\u0645\u0627\u0626\u062F\u0629 \u0639\u0627\u0626\u0644\u064A\u0629 \u062A\u0646\u062A\u0638\u0631","\u0645\u062F\u064A\u0646\u0629 \u0628\u0623\u0643\u0645\u0644\u0647\u0627 \u062A\u0631\u0641\u0639 \u0631\u0623\u0633\u0647\u0627 \u0645\u0639 \u0623\u0648\u0644 \u0646\u063A\u0645\u0629 \u0645\u0646 \u0627\u0644\u0646\u0634\u064A\u062F","\u0645\u0635\u0648\u0651\u0631\u0629 \u062A\u062A\u0628\u0639 \u062C\u0639\u0631\u0627\u0646\u0627\u064B \u0625\u0644\u0649 \u062F\u0627\u062E\u0644 \u0627\u0644\u0647\u0631\u0645 \u0627\u0644\u0623\u0643\u0628\u0631 \u0639\u0646\u062F \u0627\u0644\u063A\u0631\u0648\u0628","\u064A\u062F\u0627 \u0635\u0627\u0646\u0639 \u0627\u0644\u0633\u0631\u0648\u062C\u060C \u062B\u0645 \u0639\u064E\u062F\u0652\u0648\u064C \u0639\u0644\u0649 \u0634\u0627\u0637\u0626 \u062F\u0628\u064A"]},BRANDS:["LYNK & CO","Galadari","JAECOO","OMODA","iCAUR","ADCB","Skechers","Sorbonne University Abu Dhabi","Dubai Mallathon","Rawaa","Doux","TDesign"],FILMS:[{id:"qafila169",cls:"xl",dur:"0:30",client:{en:"LYNK & CO 900 \xB7 Galadari",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Qafila",ar:"\u0642\u0627\u0641\u0644\u0629"},seed:{en:"What if the desert's oldest travellers met its newest one?",ar:"\u0645\u0627\u0630\u0627 \u0644\u0648 \u0627\u0644\u062A\u0642\u0649 \u0623\u0642\u062F\u0645 \u0645\u0633\u0627\u0641\u0631\u064A \u0627\u0644\u0635\u062D\u0631\u0627\u0621 \u0628\u0623\u062D\u062F\u062B\u0647\u0645\u061F"},type:{en:"Hybrid 2D animation \xD7 CG automotive",ar:"\u0631\u0633\u0648\u0645 \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0639 \u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u0642\u0639\u064A\u0629"}},{id:"mainchar",cls:"v",dur:"0:18",client:{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},title:{en:"Main Character",ar:"\u0627\u0644\u0628\u0637\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A"},seed:{en:"Every world has a main character.",ar:"\u0644\u0643\u0644 \u0639\u0627\u0644\u0645\u064D \u0628\u0637\u0644\u064C \u0631\u0626\u064A\u0633\u064A."}},{id:"mission",cls:"v",dur:"0:29",client:{en:"iCAUR \xB7 Galadari",ar:"\u0622\u064A \u0643\u0627\u0631 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Mission Complete",ar:"\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629"},seed:{en:"Pick your car, cross Dubai, park at the Frame.",ar:"\u0627\u062E\u062A\u0631 \u0633\u064A\u0627\u0631\u062A\u0643\u060C \u0627\u0639\u0628\u0631 \u062F\u0628\u064A\u060C \u0648\u062A\u0648\u0642\u0651\u0641 \u0639\u0646\u062F \u0627\u0644\u0628\u0631\u0648\u0627\u0632."}},{id:"familyhall",cls:"v",dur:"0:24",client:{en:"TDesign \xB7 Interior film",ar:"TDesign \xB7 \u0641\u064A\u0644\u0645 \u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A"},title:{en:"Family Hall",ar:"\u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629"},seed:{en:"A walk through the family hall, from daylight to dusk.",ar:"\u062C\u0648\u0644\u0629 \u0641\u064A \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629\u060C \u0645\u0646 \u0636\u0648\u0621 \u0627\u0644\u0646\u0647\u0627\u0631 \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0621."}},{id:"rawaa",cls:"l",dur:"0:20",client:{en:"Rawaa Rice",ar:"\u0623\u0631\u0632 \u0631\u0648\u0627\u0621"},title:{en:"The Longer Table",ar:"\u0627\u0644\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0623\u0637\u0648\u0644"},seed:{en:"The longer the grain, the longer the table.",ar:"\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629."}},{id:"suadwomen",cls:"s",dur:"0:35",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Weaving Tomorrow",ar:"\u064A\u0646\u0633\u062C\u0646 \u0627\u0644\u063A\u062F"},seed:{en:"Women, weaving tomorrow forward.",ar:"\u0646\u0633\u0627\u0621\u064C \u064A\u0646\u0633\u062C\u0646 \u0627\u0644\u063A\u062F \u0625\u0644\u0649 \u0627\u0644\u0623\u0645\u0627\u0645."}},{id:"anthem",cls:"",dur:"1:34",client:{en:"UAE National Anthem Film",ar:"\u0641\u064A\u0644\u0645 \u0627\u0644\u0646\u0634\u064A\u062F \u0627\u0644\u0648\u0637\u0646\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A"},title:{en:"One Anthem",ar:"\u0646\u0634\u064A\u062F\u064C \u0648\u0627\u062D\u062F"},seed:{en:"A whole nation, from every walk of life, looks up at the same moment.",ar:"\u0648\u0637\u0646 \u0628\u0623\u0643\u0645\u0644\u0647\u060C \u0645\u0646 \u0643\u0644 \u0627\u0644\u062F\u0631\u0648\u0628\u060C \u064A\u0631\u0641\u0639 \u0631\u0623\u0633\u0647 \u0641\u064A \u0627\u0644\u0644\u062D\u0638\u0629 \u0646\u0641\u0633\u0647\u0627."}},{id:"adcb",cls:"",dur:"1:08",client:{en:"ADCB \xB7 Eid",ar:"\u0628\u0646\u0643 \u0623\u0628\u0648\u0638\u0628\u064A \u0627\u0644\u062A\u062C\u0627\u0631\u064A \xB7 \u0627\u0644\u0639\u064A\u062F"},title:{en:"Eid in the Details",ar:"\u0627\u0644\u0639\u064A\u062F \u0641\u064A \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"},seed:{en:"Eid lives in small gestures: a ghutra straightened, a date shared, a city lit.",ar:"\u0627\u0644\u0639\u064A\u062F \u064A\u0633\u0643\u0646 \u0627\u0644\u0625\u064A\u0645\u0627\u0621\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629: \u063A\u062A\u0631\u0629 \u062A\u064F\u0639\u062F\u064E\u0651\u0644\u060C \u0648\u062A\u0645\u0631\u0629 \u062A\u064F\u0642\u0633\u064E\u0645\u060C \u0648\u0645\u062F\u064A\u0646\u0629 \u062A\u064F\u0636\u0627\u0621."}},{id:"doux",cls:"v",dur:"0:44",client:{en:"Doux \xB7 Chicken",ar:"\u062F\u0648 \xB7 \u062F\u062C\u0627\u062C"},title:{en:"A Day in Doux",ar:"\u064A\u0648\u0645\u064C \u0645\u0639 \u062F\u0648"},seed:{en:"What if the chicken lived the life it's cooked for?",ar:"\u0645\u0627\u0630\u0627 \u0644\u0648 \u0639\u0627\u0634\u062A \u0627\u0644\u062F\u062C\u0627\u062C\u0629 \u0627\u0644\u062D\u064A\u0627\u0629 \u0627\u0644\u062A\u064A \u062A\u064F\u0637\u0647\u0649 \u0644\u0623\u062C\u0644\u0647\u0627\u061F"}},{id:"rarespawn",cls:"v",dur:"0:20",client:{en:"Automotive \xB7 Gaming hook",ar:"\u0633\u064A\u0627\u0631\u0627\u062A \xB7 \u0641\u0643\u0631\u0629 \u0623\u0644\u0639\u0627\u0628"},title:{en:"Rare in the Game",ar:"\u0646\u0627\u062F\u0631\u0629 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"},seed:{en:"Rare in the game, real on the road.",ar:"\u0646\u0627\u062F\u0631\u0629 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629\u060C \u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642."}},{id:"horses",cls:"v",dur:"0:27",client:{en:"Equestrian heritage",ar:"\u0625\u0631\u062B \u0627\u0644\u0641\u0631\u0648\u0633\u064A\u0629"},title:{en:"Heritage in Motion",ar:"\u0625\u0631\u062B\u064C \u064A\u062C\u0631\u064A"},seed:{en:"From the saddle-maker's hands to a gallop on the shoreline.",ar:"\u0645\u0646 \u064A\u062F\u064A \u0635\u0627\u0646\u0639 \u0627\u0644\u0633\u0631\u0648\u062C \u0625\u0644\u0649 \u0639\u064E\u062F\u0652\u0648\u064D \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0637\u0626."}},{id:"skechers",cls:"",dur:"0:55",client:{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},title:{en:"Step Into the Story",ar:"\u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u0627\u0644\u062D\u0643\u0627\u064A\u0629"},seed:{en:"Every step into school is a step into a story.",ar:"\u0643\u0644 \u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u062D\u0643\u0627\u064A\u0629."}},{id:"ladies",cls:"",dur:"0:17",client:{en:"Dubai Mallathon \xB7 Ladies Track",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646 \xB7 \u0645\u0633\u0627\u0631 \u0627\u0644\u0633\u064A\u062F\u0627\u062A"},title:{en:"The Wall Becomes a Start Line",ar:"\u0627\u0644\u062C\u062F\u0627\u0631 \u064A\u0635\u0628\u062D \u062E\u0637 \u0627\u0644\u0628\u062F\u0627\u064A\u0629"},seed:{en:"She pushes the wall, and the mall opens into a track of light.",ar:"\u062A\u062F\u0641\u0639 \u0627\u0644\u062C\u062F\u0627\u0631\u060C \u0641\u064A\u0646\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0644 \u0639\u0644\u0649 \u0645\u0633\u0627\u0631 \u0645\u0646 \u0627\u0644\u0636\u0648\u0621."}}],REELS:[{id:"reel900",cat:"auto",client:{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},title:{en:"6 AM to 10 PM",ar:"\u0645\u0646 \u0666 \u0635\u0628\u0627\u062D\u0627\u064B \u0625\u0644\u0649 \u0661\u0660 \u0645\u0633\u0627\u0621\u064B"},seed:{en:"One car, one day, every version of you.",ar:"\u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u064A\u0648\u0645 \u0648\u0627\u062D\u062F\u060C \u0648\u0643\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646\u0643."}},{id:"v900",cat:"auto",client:{en:"LYNK & CO 900 \xB7 Galadari",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Above the Rest",ar:"\u0641\u0648\u0642 \u0627\u0644\u062C\u0645\u064A\u0639"},seed:{en:"Beyond the expected, above the rest.",ar:"\u0623\u0628\u0639\u062F \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u060C \u0641\u0648\u0642 \u0627\u0644\u062C\u0645\u064A\u0639."}},{id:"gameplay",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Choose Your Driver",ar:"\u0627\u062E\u062A\u0631 \u0633\u0627\u0626\u0642\u0643"},seed:{en:"Turn the test drive into a game the viewer plays.",ar:"\u062D\u0648\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0625\u0644\u0649 \u0644\u0639\u0628\u0629 \u064A\u0644\u0639\u0628\u0647\u0627 \u0627\u0644\u0645\u0634\u0627\u0647\u062F."}},{id:"reev",cat:"auto",client:{en:"iCAUR \xB7 Explainer",ar:"\u0622\u064A \u0643\u0627\u0631 \xB7 \u0634\u0631\u062D \u062A\u0642\u0646\u064A"},title:{en:"What Is REEV?",ar:"\u0645\u0627 \u0647\u064A \u062A\u0642\u0646\u064A\u0629 REEV\u061F"},seed:{en:"Explain the engine without losing the thrill.",ar:"\u0627\u0634\u0631\u062D \u0627\u0644\u0645\u062D\u0631\u0643 \u0645\u0646 \u062F\u0648\u0646 \u0623\u0646 \u062A\u0641\u0642\u062F \u0627\u0644\u0625\u062B\u0627\u0631\u0629."}},{id:"sf17",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Built for the Unpaved",ar:"\u0635\u064F\u0646\u0639\u062A \u0644\u0645\u0627 \u0628\u0639\u062F \u0627\u0644\u0637\u0631\u064A\u0642"},seed:{en:"No limits ahead.",ar:"\u0644\u0627 \u062D\u062F\u0648\u062F \u0623\u0645\u0627\u0645\u0643."}},{id:"post7",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Not All Electric Is the Same",ar:"\u0644\u064A\u0633\u062A \u0643\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0633\u0648\u0627\u0621"},seed:{en:"One road, one drone, one claim.",ar:"\u0637\u0631\u064A\u0642 \u0648\u0627\u062D\u062F\u060C \u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u062D\u062F\u0629\u060C \u0648\u0639\u062F \u0648\u0627\u062D\u062F."}},{id:"couple",cat:"sport",client:{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},title:{en:"Tomorrow We Race",ar:"\u063A\u062F\u0627\u064B \u0646\u0631\u0643\u0636"},seed:{en:"Plant the flag at the top of the city.",ar:"\u0627\u063A\u0631\u0633 \u0627\u0644\u0631\u0627\u064A\u0629 \u0641\u064A \u0642\u0645\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629."}},{id:"mallathontt",cat:"sport",client:{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},title:{en:"Six Malls, One Run",ar:"\u0633\u062A\u0629 \u0645\u0648\u0644\u0627\u062A\u060C \u0633\u0628\u0627\u0642 \u0648\u0627\u062D\u062F"},seed:{en:"Giant mascots, real runners, one city moving.",ar:"\u0645\u062C\u0633\u0651\u0645\u0627\u062A \u0639\u0645\u0644\u0627\u0642\u0629\u060C \u0648\u0639\u062F\u0651\u0627\u0624\u0648\u0646 \u062D\u0642\u064A\u0642\u064A\u0648\u0646\u060C \u0648\u0645\u062F\u064A\u0646\u0629 \u062A\u062A\u062D\u0631\u0643."}},{id:"mallteaser5",cat:"sport",client:{en:"Dubai Mallathon \xB7 Teaser",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646 \xB7 \u062A\u0634\u0648\u064A\u0642"},title:{en:"5:00 AM",ar:"\u0627\u0644\u062E\u0627\u0645\u0633\u0629 \u0641\u062C\u0631\u0627\u064B"},seed:{en:"The alarm is the starting gun.",ar:"\u0627\u0644\u0645\u0646\u0628\u0651\u0647 \u0647\u0648 \u0637\u0644\u0642\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629."}},{id:"hf0421",cat:"heritage",client:{en:"Equestrian heritage",ar:"\u0625\u0631\u062B \u0627\u0644\u0641\u0631\u0648\u0633\u064A\u0629"},title:{en:"The Stable at Dawn",ar:"\u0627\u0644\u0625\u0633\u0637\u0628\u0644 \u0639\u0646\u062F \u0627\u0644\u0641\u062C\u0631"},seed:{en:"The quiet hour before the ride.",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0647\u0627\u062F\u0626\u0629 \u0642\u0628\u0644 \u0627\u0644\u0631\u0643\u0648\u0628."}},{id:"suadasmr",cat:"edu",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Campus ASMR",ar:"\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u062D\u0631\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u064A"},seed:{en:"Let the campus be heard before it is seen.",ar:"\u062F\u0639 \u0627\u0644\u062D\u0631\u0645 \u064A\u064F\u0633\u0645\u064E\u0639 \u0642\u0628\u0644 \u0623\u0646 \u064A\u064F\u0631\u0649."}},{id:"suadorient",cat:"edu",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Orientation Day",ar:"\u064A\u0648\u0645 \u0627\u0644\u062A\u0639\u0631\u064A\u0641"},seed:{en:"To welcome. To draft your future. To push.",ar:"\u0644\u0646\u0631\u062D\u0651\u0628. \u0644\u0646\u0643\u062A\u0628 \u0645\u0633\u062A\u0642\u0628\u0644\u0643. \u0644\u0646\u062F\u0641\u0639\u0643."}}],STILLS:[["n07",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Mountain pass",ar:"\u0627\u0644\u0645\u0645\u0631 \u0627\u0644\u062C\u0628\u0644\u064A"},1600,904],["n09",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Golden hour",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629"},1600,904],["n10",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Blue hour",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621"},1600,904],["n11",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Where the road ends",ar:"\u062D\u064A\u062B \u064A\u0646\u062A\u0647\u064A \u0627\u0644\u0637\u0631\u064A\u0642"},1600,904],["n05",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"The drive",ar:"\u0627\u0644\u0631\u062D\u0644\u0629"},1600,904],["n06",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Closer",ar:"\u0623\u0642\u0631\u0628"},1600,904],["n08",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Comfort, touched",ar:"\u0631\u0627\u062D\u0629 \u0628\u0644\u0645\u0633\u0629"},1600,904],["n12",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Lift-off",ar:"\u0627\u0646\u0637\u0644\u0627\u0642"},1067,1600],["n15",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Ride the road",ar:"\u0627\u0631\u0643\u0628 \u0627\u0644\u0637\u0631\u064A\u0642"},1600,1067],["n13",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Every stride",ar:"\u0643\u0644 \u062E\u0637\u0648\u0629"},1600,1067],["n14",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Above the road",ar:"\u0641\u0648\u0642 \u0627\u0644\u0637\u0631\u064A\u0642"},1600,1067],["n16",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Light as air",ar:"\u062E\u0641\u064A\u0641 \u0643\u0627\u0644\u0647\u0648\u0627\u0621"},1067,1600],["n17",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Carbon infused",ar:"\u0645\u062F\u0639\u0651\u0645 \u0628\u0627\u0644\u0643\u0631\u0628\u0648\u0646"},1067,1600],["n03",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"High five",ar:"\u0643\u0641\u0651 \u0628\u0643\u0641\u0651"},1600,1195],["n01",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Art class",ar:"\u062D\u0635\u0629 \u0627\u0644\u0631\u0633\u0645"},1600,900],["n02",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"First day",ar:"\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0623\u0648\u0644"},1600,900],["n04",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Locker talk",ar:"\u062D\u062F\u064A\u062B \u0627\u0644\u062E\u0632\u0627\u0626\u0646"},1600,1195],["n18",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Back to play",ar:"\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0644\u0639\u0628"},1477,1065],["trend",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"The back-seat view",ar:"\u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A"},900,1126],["img06",{en:"OMODA C7",ar:"\u0623\u0648\u0645\u0648\u062F\u0627 C7"},{en:"Nothing wasted",ar:"\u0644\u0627 \u0634\u064A\u0621 \u064A\u064F\u0647\u062F\u064E\u0631"},900,1126],["oj09",{en:"JAECOO",ar:"\u062C\u0627\u064A\u0643\u0648"},{en:"Waves of energy",ar:"\u0645\u0648\u062C\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0627\u0642\u0629"},900,1126],["post2",{en:"iCAUR 03T",ar:"\u0622\u064A \u0643\u0627\u0631 03T"},{en:"City & beyond",ar:"\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u0645\u0627 \u0628\u0639\u062F\u0647\u0627"},900,1126],["img3",{en:"LYNK & CO 01",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 01"},{en:"Serve in style",ar:"\u0623\u0631\u0633\u0644 \u0628\u0623\u0646\u0627\u0642\u0629"},900,1126],["img5",{en:"LYNK & CO 06",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 06"},{en:"Bold color",ar:"\u0644\u0648\u0646 \u062C\u0631\u064A\u0621"},900,1126],["post14",{en:"JAECOO",ar:"\u062C\u0627\u064A\u0643\u0648"},{en:"Designed in",ar:"\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0641\u064A \u0627\u0644\u0623\u0633\u0627\u0633"},900,1126],["img7",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Run for your flag",ar:"\u0627\u0631\u0643\u0636 \u0644\u0639\u064E\u0644\u064E\u0645\u0643"},900,1126],["p1",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"6 AM in Dubai",ar:"\u0627\u0644\u0633\u0627\u062F\u0633\u0629 \u0635\u0628\u0627\u062D\u0627\u064B \u0641\u064A \u062F\u0628\u064A"},900,1200],["raceday",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"It's race day",ar:"\u0625\u0646\u0647 \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u0627\u0642"},900,1124],["showup",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Show up anyway",ar:"\u0627\u062D\u0636\u0631 \u0639\u0644\u0649 \u0623\u064A \u062D\u0627\u0644"},900,1126],["sixam",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Every pair has a story",ar:"\u0644\u0643\u0644 \u062D\u0630\u0627\u0621 \u062D\u0643\u0627\u064A\u0629"},900,1134],["img2",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"It's back",ar:"\u0639\u0627\u062F \u0645\u0646 \u062C\u062F\u064A\u062F"},900,1126]],SERVICES:[["idea",{en:"Ideas & Strategy",ar:"\u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629"},{en:"Insight, the big idea and the campaign platform, with scripts, taglines and supers written in Arabic and English.",ar:"\u0627\u0644\u0628\u0635\u064A\u0631\u0629 \u0648\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0643\u0628\u0631\u0649 \u0648\u0645\u0646\u0635\u0629 \u0627\u0644\u062D\u0645\u0644\u0629\u060C \u0645\u0639 \u0646\u0635\u0648\u0635 \u0648\u0634\u0639\u0627\u0631\u0627\u062A \u0648\u0639\u0628\u0627\u0631\u0627\u062A \u0645\u0643\u062A\u0648\u0628\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629."},{en:["Insight","Big idea","Scripts","Taglines"],ar:["\u0627\u0644\u0628\u0635\u064A\u0631\u0629","\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0643\u0628\u0631\u0649","\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648","\u0627\u0644\u0634\u0639\u0627\u0631"]}],["flow",{en:"AI Workflows",ar:"\u0645\u0646\u0638\u0648\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},{en:"Custom pipelines that keep characters, products and locations consistent, plus prompt systems your team can reuse.",ar:"\u0645\u0646\u0638\u0648\u0645\u0627\u062A \u0645\u0635\u0645\u0651\u0645\u0629 \u062A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u062B\u0628\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0627\u0644\u0645\u0648\u0627\u0642\u0639\u060C \u0648\u0623\u0646\u0638\u0645\u0629 \u0623\u0648\u0627\u0645\u0631 \u0646\u0635\u064A\u0629 \u064A\u0639\u064A\u062F \u0641\u0631\u064A\u0642\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627."},{en:["Model selection","Consistency","Prompt systems","Training"],ar:["\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0646\u0645\u0627\u0630\u062C","\u0627\u0644\u062B\u0628\u0627\u062A \u0627\u0644\u0628\u0635\u0631\u064A","\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0623\u0648\u0627\u0645\u0631","\u0627\u0644\u062A\u062F\u0631\u064A\u0628"]}],["kv",{en:"Key Visuals & Design",ar:"\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u062A\u0635\u0645\u064A\u0645"},{en:"Campaign key visuals, product scenes, social posts and outdoor, art-directed and delivered in every ratio.",ar:"\u0635\u0648\u0631 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0645\u0634\u0627\u0647\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629\u060C \u0628\u0625\u062E\u0631\u0627\u062C \u0641\u0646\u064A \u0648\u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A."},{en:["Campaign KVs","Product","Social","OOH"],ar:["\u0635\u0648\u0631 \u0627\u0644\u062D\u0645\u0644\u0629","\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","\u0627\u0644\u062A\u0648\u0627\u0635\u0644","\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629"]}],["film",{en:"AI Films & Commercials",ar:"\u0623\u0641\u0644\u0627\u0645 \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},{en:"TVCs, brand films, hybrid animation and social cut-downs, directed shot by shot, then edited, scored and graded.",ar:"\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A\u0629 \u0648\u0623\u0641\u0644\u0627\u0645 \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0648\u0631\u0633\u0648\u0645 \u0647\u062C\u064A\u0646\u0629 \u0648\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629\u060C \u0645\u064F\u062E\u0631\u062C\u0629 \u0644\u0642\u0637\u0629 \u0628\u0644\u0642\u0637\u0629\u060C \u062B\u0645 \u0645\u0648\u0646\u062A\u0627\u062C \u0648\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u062A\u0644\u0648\u064A\u0646."},{en:["TVC","Brand film","Animation","Cut-downs"],ar:["\u0625\u0639\u0644\u0627\u0646 \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A","\u0641\u064A\u0644\u0645 \u0639\u0644\u0627\u0645\u0629","\u0631\u0633\u0648\u0645 \u0645\u062A\u062D\u0631\u0643\u0629","\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629"]}],["deck",{en:"Presentations & Treatments",ar:"\u0627\u0644\u0639\u0631\u0648\u0636 \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0627\u062A \u0627\u0644\u0625\u062E\u0631\u0627\u062C\u064A\u0629"},{en:"Pitch decks, director's treatments, storyboards and mood films that help an agency win the room.",ar:"\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629 \u0648\u0645\u0639\u0627\u0644\u062C\u0627\u062A \u0625\u062E\u0631\u0627\u062C\u064A\u0629 \u0648\u0644\u0648\u062D\u0627\u062A \u0642\u0635\u0635\u064A\u0629 \u0648\u0623\u0641\u0644\u0627\u0645 \u0645\u0632\u0627\u062C \u062A\u0633\u0627\u0639\u062F \u0627\u0644\u0648\u0643\u0627\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u0648\u0632 \u0641\u064A \u063A\u0631\u0641\u0629 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639."},{en:["Pitch decks","Treatments","Storyboards","Mood films"],ar:["\u0639\u0631\u0648\u0636 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629","\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0627\u062A","\u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0642\u0635\u0635\u064A\u0629","\u0623\u0641\u0644\u0627\u0645 \u0627\u0644\u0645\u0632\u0627\u062C"]}],["story",{en:"Original Stories",ar:"\u0642\u0635\u0635 \u0623\u0635\u0644\u064A\u0629"},{en:"Micro-dramas, trailers and branded series built as IP that audiences follow episode after episode.",ar:"\u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0634\u0648\u064A\u0642\u064A\u0629 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u062A\u064F\u0628\u0646\u0649 \u0643\u0645\u0644\u0643\u064A\u0629 \u0641\u0643\u0631\u064A\u0629 \u064A\u062A\u0627\u0628\u0639\u0647\u0627 \u0627\u0644\u062C\u0645\u0647\u0648\u0631 \u062D\u0644\u0642\u0629 \u0628\u0639\u062F \u062D\u0644\u0642\u0629."},{en:["Micro-drama","Series","Trailers","Characters"],ar:["\u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629","\u0645\u0633\u0644\u0633\u0644\u0627\u062A","\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0634\u0648\u064A\u0642\u064A\u0629","\u0634\u062E\u0635\u064A\u0627\u062A"]}]],STEPS:[[{en:"Brief & insight",ar:"\u0627\u0644\u0645\u0648\u062C\u0632 \u0648\u0627\u0644\u0628\u0635\u064A\u0631\u0629"},{en:"I read the brief like a producer and find the human truth the film should stand on.",ar:"\u0623\u0642\u0631\u0623 \u0627\u0644\u0645\u0648\u062C\u0632 \u0628\u0639\u064A\u0646 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0623\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u062D\u0642\u064A\u0642\u0629 \u0627\u0644\u0625\u0646\u0633\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0641\u064A\u0644\u0645."}],[{en:"Idea & script",ar:"\u0627\u0644\u0641\u0643\u0631\u0629 \u0648\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648"},{en:"One line becomes a script, shot list and supers, approved before anything is generated.",ar:"\u064A\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0648\u0627\u062D\u062F \u0625\u0644\u0649 \u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u0648\u0642\u0627\u0626\u0645\u0629 \u0644\u0642\u0637\u0627\u062A \u0648\u0639\u0628\u0627\u0631\u0627\u062A\u060C \u062A\u064F\u0639\u062A\u0645\u062F \u0642\u0628\u0644 \u062A\u0648\u0644\u064A\u062F \u0623\u064A \u0635\u0648\u0631\u0629."}],[{en:"World sheets",ar:"\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645"},{en:"Characters, locations, product and light are designed and locked so every frame belongs to the same world.",ar:"\u062A\u064F\u0635\u0645\u064E\u0651\u0645 \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0648\u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u062A\u064F\u062B\u0628\u064E\u0651\u062A\u060C \u0644\u062A\u0646\u062A\u0645\u064A \u0643\u0644 \u0644\u0642\u0637\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0627\u0644\u0645 \u0646\u0641\u0633\u0647."}],[{en:"Keyframes",ar:"\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"},{en:"Every shot is built as a still first. You approve the film as a storyboard before motion starts.",ar:"\u062A\u064F\u0628\u0646\u0649 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0643\u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629 \u0623\u0648\u0644\u0627\u064B\u060C \u0648\u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0641\u064A\u0644\u0645 \u0643\u0644\u0648\u062D\u0629 \u0642\u0635\u0635\u064A\u0629 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0628\u062F\u0623 \u0627\u0644\u062D\u0631\u0643\u0629."}],[{en:"Motion",ar:"\u0627\u0644\u062D\u0631\u0643\u0629"},{en:"Camera moves, performance and transitions are directed shot by shot across the best video models.",ar:"\u062A\u064F\u062F\u0627\u0631 \u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u0644\u0623\u062F\u0627\u0621 \u0648\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644\u0627\u062A \u0644\u0642\u0637\u0629\u064B \u0628\u0644\u0642\u0637\u0629 \u0639\u0628\u0631 \u0623\u0641\u0636\u0644 \u0646\u0645\u0627\u0630\u062C \u0627\u0644\u0641\u064A\u062F\u064A\u0648."}],[{en:"Finish",ar:"\u0627\u0644\u062A\u0634\u0637\u064A\u0628"},{en:"Edit, sound design, voice, music and grade, then masters and cut-downs in every ratio you need.",ar:"\u0645\u0648\u0646\u062A\u0627\u062C \u0648\u062A\u0635\u0645\u064A\u0645 \u0635\u0648\u062A \u0648\u062A\u0639\u0644\u064A\u0642 \u0648\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u062A\u0644\u0648\u064A\u0646\u060C \u062B\u0645 \u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0642\u0635\u064A\u0631\u0629 \u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A."}]],DOCS:{en:['<span class="k">BRIEF</span><b>Rawaa long-grain rice</b><span>Launch a premium rice to Gulf families.</span><span class="k">INSIGHT</span><span>In our homes, the table is never set for one. Good rice is the reason people stay seated a little longer.</span><span class="k">ROLE OF FILM</span><span>Make the grain the hero, and the family the reward.</span>','<span class="k">LINE</span><b>"The longer the grain, the longer the table."</b><span class="k">SHOT LIST</span><span>01 \xB7 Macro: single grains fall through light</span><span>02 \xB7 Rice pours into a copper bowl</span><span>03 \xB7 Grandmother carries the platter outside</span><span>04 \xB7 Three generations reach for the same dish</span><span>05 \xB7 Pack shot on the table \xB7 super</span>'],ar:['<span class="k">\u0627\u0644\u0645\u0648\u062C\u0632</span><b>\u0623\u0631\u0632 \u0631\u0648\u0627\u0621 \u0637\u0648\u064A\u0644 \u0627\u0644\u062D\u0628\u0651\u0629</b><span>\u0625\u0637\u0644\u0627\u0642 \u0623\u0631\u0632 \u0641\u0627\u062E\u0631 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A \u0627\u0644\u062E\u0644\u064A\u062C\u064A\u0629.</span><span class="k">\u0627\u0644\u0628\u0635\u064A\u0631\u0629</span><span>\u0641\u064A \u0628\u064A\u0648\u062A\u0646\u0627\u060C \u0644\u0627 \u062A\u064F\u0641\u0631\u064E\u0634 \u0627\u0644\u0645\u0627\u0626\u062F\u0629 \u0644\u0634\u062E\u0635 \u0648\u0627\u062D\u062F. \u0648\u0627\u0644\u0623\u0631\u0632 \u0627\u0644\u0637\u064A\u0651\u0628 \u0647\u0648 \u0645\u0627 \u064A\u064F\u0628\u0642\u064A \u0627\u0644\u062C\u0645\u064A\u0639 \u062C\u0627\u0644\u0633\u064A\u0646 \u0648\u0642\u062A\u0627\u064B \u0623\u0637\u0648\u0644.</span><span class="k">\u062F\u0648\u0631 \u0627\u0644\u0641\u064A\u0644\u0645</span><span>\u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u062D\u0628\u0651\u0629 \u0647\u064A \u0627\u0644\u0628\u0637\u0644\u060C \u0648\u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0647\u064A \u0627\u0644\u0645\u0643\u0627\u0641\u0623\u0629.</span>','<span class="k">\u0627\u0644\u0633\u0637\u0631</span><b>\xAB\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629.\xBB</b><span class="k">\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0644\u0642\u0637\u0627\u062A</span><span>\u0660\u0661 \xB7 \u0644\u0642\u0637\u0629 \u0645\u0642\u0631\u0651\u0628\u0629: \u062D\u0628\u0651\u0627\u062A \u062A\u062A\u0633\u0627\u0642\u0637 \u0639\u0628\u0631 \u0627\u0644\u0636\u0648\u0621</span><span>\u0660\u0662 \xB7 \u0627\u0644\u0623\u0631\u0632 \u064A\u0646\u0633\u0643\u0628 \u0641\u064A \u0648\u0639\u0627\u0621 \u0646\u062D\u0627\u0633\u064A</span><span>\u0660\u0663 \xB7 \u0627\u0644\u062C\u062F\u0651\u0629 \u062A\u062D\u0645\u0644 \u0627\u0644\u0637\u0628\u0642 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u0631\u062C</span><span>\u0660\u0664 \xB7 \u062B\u0644\u0627\u062B\u0629 \u0623\u062C\u064A\u0627\u0644 \u062A\u0645\u062F\u0651 \u0623\u064A\u062F\u064A\u0647\u0627 \u0625\u0644\u0649 \u0627\u0644\u0637\u0628\u0642 \u0646\u0641\u0633\u0647</span><span>\u0660\u0665 \xB7 \u0644\u0642\u0637\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0626\u062F\u0629 \xB7 \u0627\u0644\u0639\u0628\u0627\u0631\u0629</span>']},COMPARE:[[{en:"",ar:""},{en:"Traditional shoot",ar:"\u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A"},{en:"AI-led, with me",ar:"\u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0645\u0639\u064A"}],[{en:"Locations",ar:"\u0627\u0644\u0645\u0648\u0627\u0642\u0639"},{en:"Permits, travel, weather and recce days",ar:"\u062A\u0635\u0627\u0631\u064A\u062D \u0648\u0633\u0641\u0631 \u0648\u0637\u0642\u0633 \u0648\u0623\u064A\u0627\u0645 \u0645\u0639\u0627\u064A\u0646\u0629"},{en:"Any world, from the dunes to orbit, built on screen",ar:"\u0623\u064A \u0639\u0627\u0644\u0645\u060C \u0645\u0646 \u0627\u0644\u0643\u062B\u0628\u0627\u0646 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u060C \u064A\u064F\u0628\u0646\u0649 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629"}],[{en:"Changes",ar:"\u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A"},{en:"A new idea after the shoot means a reshoot",ar:"\u0623\u064A \u0641\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0639\u062F \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u062A\u0639\u0646\u064A \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0631"},{en:"Change a shot, not a schedule",ar:"\u0639\u062F\u0651\u0644 \u0644\u0642\u0637\u0629\u060C \u0644\u0627 \u062C\u062F\u0648\u0644\u0627\u064B \u0643\u0627\u0645\u0644\u0627\u064B"}],[{en:"Cast & continuity",ar:"\u0627\u0644\u0645\u0645\u062B\u0644\u0648\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0645\u0631\u0627\u0631\u064A\u0629"},{en:"Casting, call sheets, wardrobe on the day",ar:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0645\u062B\u0644\u064A\u0646 \u0648\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062F\u0639\u0627\u0621 \u0648\u0627\u0644\u0623\u0632\u064A\u0627\u0621 \u064A\u0648\u0645 \u0627\u0644\u062A\u0635\u0648\u064A\u0631"},{en:"Characters and products locked across every frame",ar:"\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0645\u0646\u062A\u062C\u0627\u062A \u062B\u0627\u0628\u062A\u0629 \u0641\u064A \u0643\u0644 \u0644\u0642\u0637\u0629"}],[{en:"Formats",ar:"\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A"},{en:"Re-framed in the edit, often compromised",ar:"\u064A\u064F\u0639\u0627\u062F \u062A\u0623\u0637\u064A\u0631\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0648\u0646\u062A\u0627\u062C\u060C \u0648\u063A\u0627\u0644\u0628\u0627\u064B \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u0635\u0648\u0631\u0629"},{en:"16:9, 9:16 and 4:5 planned from the first frame",ar:"\u0661\u0666:\u0669 \u0648\u0669:\u0661\u0666 \u0648\u0664:\u0665 \u0645\u062E\u0637\u0651\u0637\u0629 \u0645\u0646\u0630 \u0627\u0644\u0644\u0642\u0637\u0629 \u0627\u0644\u0623\u0648\u0644\u0649"}],[{en:"What stays",ar:"\u0645\u0627 \u064A\u0628\u0642\u0649 \u062B\u0627\u0628\u062A\u0627\u064B"},{en:"Taste, story and a director's eye",ar:"\u0627\u0644\u0630\u0648\u0642 \u0648\u0627\u0644\u0642\u0635\u0629 \u0648\u0639\u064A\u0646 \u0627\u0644\u0645\u062E\u0631\u062C"},{en:"The same: idea first, craft always",ar:"\u0643\u0645\u0627 \u0647\u0648: \u0627\u0644\u0641\u0643\u0631\u0629 \u0623\u0648\u0644\u0627\u064B\u060C \u0648\u0627\u0644\u062D\u0650\u0631\u0641\u0629 \u062F\u0627\u0626\u0645\u0627\u064B"}]],PACKS:[{hot:!1,for:{en:"For agencies",ar:"\u0644\u0644\u0648\u0643\u0627\u0644\u0627\u062A"},t:{en:"Pitch Sprint",ar:"\u0633\u0628\u0627\u0642 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629"},d:{en:"Walk into the pitch with the idea already alive on screen.",ar:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629 \u0648\u0627\u0644\u0641\u0643\u0631\u0629 \u062D\u064A\u0651\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629."},li:{en:["Concept & key message","3\u20135 key visuals","20\u201330s mood film","Treatment deck"],ar:["\u0627\u0644\u0641\u0643\u0631\u0629 \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","\u0663 \u0625\u0644\u0649 \u0665 \u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629","\u0641\u064A\u0644\u0645 \u0645\u0632\u0627\u062C \u0645\u0646 \u0662\u0660 \u0625\u0644\u0649 \u0663\u0660 \u062B\u0627\u0646\u064A\u0629","\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C\u064A\u0629"]},time:{en:"Typically 5\u20137 working days",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0665 \u0625\u0644\u0649 \u0667 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644"}},{hot:!0,for:{en:"For brands",ar:"\u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},t:{en:"AI Commercial",ar:"\u0625\u0639\u0644\u0627\u0646 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},d:{en:"A finished 15\u201360 second film, from script to master.",ar:"\u0641\u064A\u0644\u0645 \u0645\u0643\u062A\u0645\u0644 \u0645\u0646 \u0661\u0665 \u0625\u0644\u0649 \u0666\u0660 \u062B\u0627\u0646\u064A\u0629\u060C \u0645\u0646 \u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u062D\u062A\u0649 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629."},li:{en:["Script & storyboard","World sheets & keyframes","Motion, edit, sound, grade","Masters + social cut-downs"],ar:["\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u0648\u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u0642\u0635\u0635\u064A\u0629","\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","\u062D\u0631\u0643\u0629 \u0648\u0645\u0648\u0646\u062A\u0627\u062C \u0648\u0635\u0648\u062A \u0648\u062A\u0644\u0648\u064A\u0646","\u0646\u0633\u062E \u0646\u0647\u0627\u0626\u064A\u0629 \u0648\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629"]},time:{en:"Typically 2\u20134 weeks",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0646 \u0625\u0644\u0649 \u0664 \u0623\u0633\u0627\u0628\u064A\u0639"}},{hot:!1,for:{en:"For always-on",ar:"\u0644\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0645\u0631"},t:{en:"Content Engine",ar:"\u0645\u062D\u0631\u0651\u0643 \u0627\u0644\u0645\u062D\u062A\u0648\u0649"},d:{en:"A monthly flow of reels and key visuals in one consistent look.",ar:"\u062A\u062F\u0641\u0651\u0642 \u0634\u0647\u0631\u064A \u0645\u0646 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0648\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0628\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u0648\u0627\u062D\u062F\u0629."},li:{en:["Monthly content plan","Reels & KVs","Arabic & English copy","All platform ratios"],ar:["\u062E\u0637\u0629 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A\u0629","\u0645\u0642\u0627\u0637\u0639 \u0648\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629","\u0646\u0635\u0648\u0635 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629","\u0643\u0644 \u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0627\u062A"]},time:{en:"Monthly retainer",ar:"\u0627\u0634\u062A\u0631\u0627\u0643 \u0634\u0647\u0631\u064A"}},{hot:!1,for:{en:"For in-house teams",ar:"\u0644\u0644\u0641\u0631\u0642 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629"},t:{en:"Workflow Setup",ar:"\u062A\u0623\u0633\u064A\u0633 \u0645\u0646\u0638\u0648\u0645\u0629 \u0627\u0644\u0639\u0645\u0644"},d:{en:"I build the pipeline, then hand it over so your team can run it.",ar:"\u0623\u0628\u0646\u064A \u0627\u0644\u0645\u0646\u0638\u0648\u0645\u0629 \u062B\u0645 \u0623\u0633\u0644\u0651\u0645\u0647\u0627 \u0644\u0641\u0631\u064A\u0642\u0643 \u0644\u064A\u062F\u064A\u0631\u0647\u0627 \u0628\u0646\u0641\u0633\u0647."},li:{en:["Tool & model stack","Brand prompt library","Consistency method","Team training"],ar:["\u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0648\u0627\u0644\u0646\u0645\u0627\u0630\u062C","\u0645\u0643\u062A\u0628\u0629 \u0623\u0648\u0627\u0645\u0631 \u062E\u0627\u0635\u0629 \u0628\u0639\u0644\u0627\u0645\u062A\u0643","\u0645\u0646\u0647\u062C \u0627\u0644\u062B\u0628\u0627\u062A \u0627\u0644\u0628\u0635\u0631\u064A","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u0641\u0631\u064A\u0642"]},time:{en:"Typically 1\u20132 weeks",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0623\u0633\u0628\u0648\u0639 \u0625\u0644\u0649 \u0623\u0633\u0628\u0648\u0639\u064A\u0646"}}],FAQS:[[{en:"Who owns the final work?",ar:"\u0644\u0645\u0646 \u062A\u0639\u0648\u062F \u0645\u0644\u0643\u064A\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u061F"},{en:"You do. Final files are delivered to you with usage rights for your campaign. I use commercially licensed tools, and I keep the prompts and project files on record for every job.",ar:"\u0644\u0643. \u062A\u064F\u0633\u0644\u064E\u0651\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0645\u0639 \u062D\u0642\u0648\u0642 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0644\u062D\u0645\u0644\u062A\u0643. \u0623\u0639\u0645\u0644 \u0628\u0623\u062F\u0648\u0627\u062A \u0645\u0631\u062E\u0651\u0635\u0629 \u062A\u062C\u0627\u0631\u064A\u0627\u064B\u060C \u0648\u0623\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0623\u0648\u0627\u0645\u0631 \u0627\u0644\u0646\u0635\u064A\u0629 \u0648\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0644\u0643\u0644 \u0639\u0645\u0644."}],[{en:"Can characters and products stay consistent?",ar:"\u0647\u0644 \u062A\u0628\u0642\u0649 \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u062B\u0627\u0628\u062A\u0629\u061F"},{en:"Yes. That is what world sheets are for. Each character, location and product is designed once and locked, then every keyframe is built from those references.",ar:"\u0646\u0639\u0645\u060C \u0648\u0644\u0647\u0630\u0627 \u0648\u064F\u062C\u062F\u062A \u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645. \u062A\u064F\u0635\u0645\u064E\u0651\u0645 \u0643\u0644 \u0634\u062E\u0635\u064A\u0629 \u0648\u0645\u0648\u0642\u0639 \u0648\u0645\u0646\u062A\u062C \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u062A\u064F\u062B\u0628\u064E\u0651\u062A\u060C \u062B\u0645 \u062A\u064F\u0628\u0646\u0649 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0631\u0627\u062C\u0639."}],[{en:"Do you write and direct in Arabic?",ar:"\u0647\u0644 \u062A\u0643\u062A\u0628 \u0648\u062A\u064F\u062E\u0631\u062C \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629\u061F"},{en:"Yes. Scripts, voice-over and supers are written natively in Arabic (MSA or Gulf) and English, not translated.",ar:"\u0646\u0639\u0645. \u062A\u064F\u0643\u062A\u0628 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0627\u0644\u0639\u0628\u0627\u0631\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649 \u0623\u0648 \u0627\u0644\u062E\u0644\u064A\u062C\u064A\u0629 \u0648\u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u0644\u0627 \u062A\u0631\u062C\u0645\u0629\u064B."}],[{en:"How do approvals and revisions work?",ar:"\u0643\u064A\u0641 \u062A\u062A\u0645 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0627\u062A \u0648\u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A\u061F"},{en:"You approve at three gates: script, keyframes, and the first cut. Because motion starts only after keyframes are signed off, late surprises are rare.",ar:"\u062A\u0648\u0627\u0641\u0642 \u0639\u0646\u062F \u062B\u0644\u0627\u062B \u0645\u062D\u0637\u0627\u062A: \u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648\u060C \u062B\u0645 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\u060C \u062B\u0645 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0623\u0648\u0644\u0649. \u0648\u0644\u0623\u0646 \u0627\u0644\u062D\u0631\u0643\u0629 \u0644\u0627 \u062A\u0628\u062F\u0623 \u0625\u0644\u0627 \u0628\u0639\u062F \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A\u060C \u062A\u0642\u0644\u0651 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0645\u062A\u0623\u062E\u0631\u0629."}],[{en:"Is AI content safe for my brand?",ar:"\u0647\u0644 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0622\u0645\u0646 \u0644\u0639\u0644\u0627\u0645\u062A\u064A\u061F"},{en:"I don't use real people's likenesses without consent, I check every frame for artefacts and logo accuracy, and I follow your brand guidelines and local content rules.",ar:"\u0644\u0627 \u0623\u0633\u062A\u062E\u062F\u0645 \u0645\u0644\u0627\u0645\u062D \u0623\u0634\u062E\u0627\u0635 \u062D\u0642\u064A\u0642\u064A\u064A\u0646 \u062F\u0648\u0646 \u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645\u060C \u0648\u0623\u0631\u0627\u062C\u0639 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0628\u062D\u062B\u0627\u064B \u0639\u0646 \u0627\u0644\u0639\u064A\u0648\u0628 \u0648\u062F\u0642\u0629 \u0627\u0644\u0634\u0639\u0627\u0631\u0627\u062A\u060C \u0648\u0623\u0644\u062A\u0632\u0645 \u0628\u0625\u0631\u0634\u0627\u062F\u0627\u062A \u0639\u0644\u0627\u0645\u062A\u0643 \u0648\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0644\u0644\u0645\u062D\u062A\u0648\u0649."}],[{en:"Do you work with agencies?",ar:"\u0647\u0644 \u062A\u0639\u0645\u0644 \u0645\u0639 \u0627\u0644\u0648\u0643\u0627\u0644\u0627\u062A\u061F"},{en:"Often. I can work white-label inside your team, from a pitch sprint to a full production, and present alongside you to the client.",ar:"\u0643\u062B\u064A\u0631\u0627\u064B. \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0639\u0645\u0644 \u0636\u0645\u0646 \u0641\u0631\u064A\u0642\u0643 \u0628\u0627\u0633\u0645 \u0648\u0643\u0627\u0644\u062A\u0643\u060C \u0645\u0646 \u0633\u0628\u0627\u0642 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629 \u0625\u0644\u0649 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0643\u0627\u0645\u0644\u060C \u0648\u0623\u0642\u062F\u0651\u0645 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0643 \u0623\u0645\u0627\u0645 \u0627\u0644\u0639\u0645\u064A\u0644."}]],NEEDS:[["idea",{en:"Idea & script",ar:"\u0641\u0643\u0631\u0629 \u0648\u0633\u064A\u0646\u0627\u0631\u064A\u0648"}],["kv",{en:"Key visuals",ar:"\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629"}],["film",{en:"AI film / TVC",ar:"\u0641\u064A\u0644\u0645 / \u0625\u0639\u0644\u0627\u0646"}],["social",{en:"Social content",ar:"\u0645\u062D\u062A\u0648\u0649 \u062A\u0648\u0627\u0635\u0644"}],["deck",{en:"Pitch deck / treatment",ar:"\u0639\u0631\u0636 / \u0645\u0639\u0627\u0644\u062C\u0629"}],["flow",{en:"Workflow setup",ar:"\u062A\u0623\u0633\u064A\u0633 \u0645\u0646\u0638\u0648\u0645\u0629"}]],WHENS:[{en:"This week (pitch)",ar:"\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 (\u0645\u0646\u0627\u0641\u0633\u0629)"},{en:"2\u20134 weeks",ar:"\u0645\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0646 \u0625\u0644\u0649 \u0664 \u0623\u0633\u0627\u0628\u064A\u0639"},{en:"Next month or later",ar:"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0642\u0627\u062F\u0645 \u0623\u0648 \u0628\u0639\u062F\u0647"},{en:"Ongoing / monthly",ar:"\u0645\u0633\u062A\u0645\u0631 / \u0634\u0647\u0631\u064A"}]};var aa={qafila169:1.7778,mainchar:.5625,mission:.5625,familyhall:.5625,rawaa:1.7778,suadwomen:1.7778,anthem:1.7778,adcb:1.7778,doux:.5625,rarespawn:.5625,horses:1.7778,skechers:1.7778,ladies:1.7778,reel900:.5625,v900:.5646,gameplay:.5625,reev:.5625,sf17:.5625,post7:.5625,couple:.5625,mallathontt:.5625,mallteaser5:.5625,hf0421:.5625,suadasmr:.5625,suadorient:.5625,"sb-hook":.5625,"td-hook":.5625,"eb-hook":.5625,"sp-hook":.5625,sixseconds:.5656,sevenlives:.5625,onewish:.5625,n07:1.7699,n09:1.7699,n10:1.7699,n11:1.7699,n05:1.7699,n06:1.7699,n08:1.7699,n12:.6669,n15:1.4995,n13:1.4995,n14:1.4995,n16:.6669,n17:.6669,n03:1.3389,n01:1.7778,n02:1.7778,n04:1.3389,n18:1.3869,trend:.7993,img06:.7993,oj09:.7993,post2:.7993,img3:.7993,img5:.7993,post14:.7993,img7:.7993,p1:.75,raceday:.8007,showup:.7993,sixam:.7937,img2:.7993};var de=i=>document.querySelector(i),Ah=document.documentElement,te=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ga={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Ht=/[?&]lang=ar/.test(location.search)||ga.get("lang")==="ar"?"ar":"en",Ve=i=>i==null?"":typeof i=="object"&&"en"in i?i[Ht]??i.en:i,fe=i=>Ie.T[Ht][i]??Ie.T.en[i]??i,Yg=i=>String(i).padStart(2,"0"),ci=matchMedia("(hover:none),(max-width:820px)").matches,_a=matchMedia("(prefers-reduced-motion:reduce)").matches,Zg=!!(navigator.connection&&navigator.connection.saveData),Ch={en:{title:"Khor 99",place:"Dubai Creek, a few updates from now",who:"Mostafa Elsayaad",role:"Creative Producer & AI Creative Director",intro:"You arrive with one sentence. In this city, sentences turn into films.",yours:"Your sentence",roll:"Suggest another",enter:"Enter the city",enterS:"Enter with sound",classic:"Classic view",film:"Film work",loading:"Building the street",job:"Main job",jobT:"Get your sentence rendered",map:"Map",close:"Close",sound:"Sound",open:"Open",key:"E",walk:ci?"Swipe up to walk, or hold the button":"Scroll or W to walk. S to go back. Click anything that glows.",hold:"Walk",travel:"Fast travel",all:"Everything on this street",eps:"Episodes out",next:"Written, waiting",deck:"Inside the deck",full:"Open full size",prev:"Previous",nxt:"Next",done:"Job complete",role2:"Role",status:"Status",talk:"Talk to Mostafa",nogl:"This browser cannot draw the city. The classic view has everything.",stats:"Character sheet",play:"Play"},ar:{title:"\u062E\u0648\u0631 \u0669\u0669",place:"\u062E\u0648\u0631 \u062F\u0628\u064A\u060C \u0628\u0639\u062F \u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0642\u0644\u064A\u0644\u0629 \u0645\u0646 \u0627\u0644\u0622\u0646",who:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F",role:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",intro:"\u062A\u0635\u0644 \u0648\u0645\u0639\u0643 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629. \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u060C \u0627\u0644\u062C\u0645\u0644 \u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0623\u0641\u0644\u0627\u0645.",yours:"\u062C\u0645\u0644\u062A\u0643",roll:"\u0627\u0642\u062A\u0631\u062D \u063A\u064A\u0631\u0647\u0627",enter:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",enterS:"\u0627\u062F\u062E\u0644 \u0645\u0639 \u0627\u0644\u0635\u0648\u062A",classic:"\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A",film:"\u0623\u0639\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0635\u0648\u0651\u0631\u0629",loading:"\u0646\u0628\u0646\u064A \u0627\u0644\u0634\u0627\u0631\u0639",job:"\u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",jobT:"\u062D\u0648\u0651\u0644 \u062C\u0645\u0644\u062A\u0643 \u0625\u0644\u0649 \u0641\u064A\u0644\u0645",map:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629",close:"\u0625\u063A\u0644\u0627\u0642",sound:"\u0627\u0644\u0635\u0648\u062A",open:"\u0627\u0641\u062A\u062D",key:"E",walk:ci?"\u0627\u0633\u062D\u0628 \u0644\u0623\u0639\u0644\u0649 \u0644\u062A\u0645\u0634\u064A\u060C \u0623\u0648 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0637\u0648\u0651\u0644\u064B\u0627":"\u0645\u0631\u0651\u0631 \u0623\u0648 \u0627\u0636\u063A\u0637 W \u0644\u062A\u0645\u0634\u064A\u060C \u0648S \u0644\u0644\u0631\u062C\u0648\u0639. \u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0623\u064A \u0634\u064A\u0621 \u064A\u0636\u064A\u0621.",hold:"\u0627\u0645\u0634\u0650",travel:"\u062A\u0646\u0642\u0651\u0644 \u0633\u0631\u064A\u0639",all:"\u0643\u0644 \u0645\u0627 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0634\u0627\u0631\u0639",eps:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",next:"\u0645\u0643\u062A\u0648\u0628\u0629 \u0648\u062A\u0646\u062A\u0638\u0631",deck:"\u0645\u0646 \u062F\u0627\u062E\u0644 \u0627\u0644\u0639\u0631\u0636",full:"\u0627\u0641\u062A\u062D \u0628\u0627\u0644\u062D\u062C\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",prev:"\u0627\u0644\u0633\u0627\u0628\u0642",nxt:"\u0627\u0644\u062A\u0627\u0644\u064A",done:"\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629",role2:"\u0627\u0644\u062F\u0648\u0631",status:"\u0627\u0644\u062D\u0627\u0644\u0629",talk:"\u062A\u062D\u062F\u0651\u062B \u0625\u0644\u0649 \u0645\u0635\u0637\u0641\u0649",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0633\u062A\u0637\u064A\u0639 \u0631\u0633\u0645 \u0627\u0644\u0645\u062F\u064A\u0646\u0629. \u0643\u0644 \u0634\u064A\u0621 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A.",stats:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629",play:"\u0634\u063A\u0651\u0644"}},Xn=i=>Ch[Ht][i]??Ch.en[i],We=(i,e)=>({en:i,ar:e}),yt=[{id:"arrival",s:0,name:We("ARRIVALS","\u0627\u0644\u0648\u0635\u0648\u0644"),sub:We("mind the puddles","\u0627\u0646\u062A\u0628\u0647 \u0644\u0644\u0628\u0650\u0631\u064E\u0643"),goal:We("Walk down the street and find the fixer","\u0627\u0645\u0634\u0650 \u0641\u064A \u0627\u0644\u0634\u0627\u0631\u0639 \u0648\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0648\u0633\u064A\u0637"),say:We("You made it. Mind the puddles, some are deeper than the budget.","\u0648\u0635\u0644\u062A \u0623\u062E\u064A\u0631\u064B\u0627. \u0627\u0646\u062A\u0628\u0647 \u0644\u0644\u0628\u0650\u0631\u064E\u0643\u060C \u0628\u0639\u0636\u0647\u0627 \u0623\u0639\u0645\u0642 \u0645\u0646 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629.")},{id:"fixer",s:40.2,name:We("THE FIXER","\u0627\u0644\u0648\u0633\u064A\u0637"),sub:We("Mostafa Elsayaad","\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F"),goal:We("Talk to the man with the camera","\u062A\u062D\u062F\u0651\u062B \u0625\u0644\u0649 \u0635\u0627\u062D\u0628 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"),say:We("Fourteen years on real sets. Then the city learned to dream, so I started directing it.","\u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u064B\u0627 \u0641\u064A \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631. \u062B\u0645 \u062A\u0639\u0644\u0651\u0645\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0623\u0646 \u062A\u062D\u0644\u0645\u060C \u0641\u0628\u062F\u0623\u062A \u0623\u062E\u0631\u062C \u0623\u062D\u0644\u0627\u0645\u0647\u0627.")},{id:"cinema",s:54,name:We("CINEMA ROW","\u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u064A\u0646\u0645\u0627"),sub:We("thirteen films","\u062B\u0644\u0627\u062B\u0629 \u0639\u0634\u0631 \u0641\u064A\u0644\u0645\u064B\u0627"),goal:We("Watch what a sentence can become","\u0634\u0627\u0647\u062F \u0645\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u0635\u0628\u062D \u0639\u0644\u064A\u0647 \u0627\u0644\u062C\u0645\u0644\u0629"),say:We("Thirteen films. Each one started as a sentence, same as yours.","\u062B\u0644\u0627\u062B\u0629 \u0639\u0634\u0631 \u0641\u064A\u0644\u0645\u064B\u0627. \u0643\u0644 \u0648\u0627\u062D\u062F \u0645\u0646\u0647\u0627 \u0628\u062F\u0623 \u0628\u062C\u0645\u0644\u0629\u060C \u0645\u062B\u0644 \u062C\u0645\u0644\u062A\u0643 \u062A\u0645\u0627\u0645\u064B\u0627.")},{id:"drama",s:124,name:We("DRAMA BLOCK","\u062D\u064A \u0627\u0644\u062F\u0631\u0627\u0645\u0627"),sub:We("seven series, floor to roof","\u0633\u0628\u0639\u0629 \u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0645\u0646 \u0627\u0644\u0623\u0631\u0636 \u0625\u0644\u0649 \u0627\u0644\u0633\u0637\u062D"),goal:We("Pick a tower and meet its characters","\u0627\u062E\u062A\u0631 \u0628\u0631\u062C\u064B\u0627 \u0648\u062A\u0639\u0631\u0651\u0641 \u0625\u0644\u0649 \u0634\u062E\u0635\u064A\u0627\u062A\u0647"),say:We("Seven series. Nobody on this block sleeps before the next episode.","\u0633\u0628\u0639\u0629 \u0645\u0633\u0644\u0633\u0644\u0627\u062A. \u0644\u0627 \u0623\u062D\u062F \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062D\u064A \u064A\u0646\u0627\u0645 \u0642\u0628\u0644 \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629.")},{id:"reels",s:184,name:We("REEL ALLEY","\u0632\u0642\u0627\u0642 \u0627\u0644\u0631\u064A\u0644\u0632"),sub:We("nine by sixteen","\u062A\u0633\u0639\u0629 \u0641\u064A \u0633\u062A\u0629 \u0639\u0634\u0631"),goal:We("Stop one scroll","\u0623\u0648\u0642\u0641 \u062A\u0645\u0631\u064A\u0631\u0629 \u0648\u0627\u062D\u062F\u0629"),say:We("Short attention spans live here. I like them, they are honest.","\u0647\u0646\u0627 \u064A\u0639\u064A\u0634 \u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0627\u0646\u062A\u0628\u0627\u0647 \u0627\u0644\u0642\u0635\u064A\u0631. \u0623\u062D\u0628\u0651\u0647\u0645\u060C \u0641\u0647\u0645 \u0635\u0627\u062F\u0642\u0648\u0646.")},{id:"posters",s:202,name:We("STICK NO BILLS","\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0644\u0635\u0642"),sub:We("key visuals","\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629"),goal:We("Read the walls","\u0627\u0642\u0631\u0623 \u0627\u0644\u062C\u062F\u0631\u0627\u0646"),say:We("They said stick no bills. So these are key visuals.","\u0642\u0627\u0644\u0648\u0627 \u0645\u0645\u0646\u0648\u0639 \u0644\u0635\u0642 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A. \u0644\u0630\u0644\u0643 \u0647\u0630\u0647 \u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629.")},{id:"workshop",s:241.5,name:We("THE WORKSHOP","\u0627\u0644\u0648\u0631\u0634\u0629"),sub:We("six upgrades, no surgery","\u0633\u062A \u062A\u0631\u0642\u064A\u0627\u062A \u0628\u0644\u0627 \u062C\u0631\u0627\u062D\u0629"),goal:We("Choose an upgrade for your brand","\u0627\u062E\u062A\u0631 \u062A\u0631\u0642\u064A\u0629 \u0644\u0639\u0644\u0627\u0645\u062A\u0643"),say:We("Six upgrades for your brand. No surgery, very little blinking.","\u0633\u062A \u062A\u0631\u0642\u064A\u0627\u062A \u0644\u0639\u0644\u0627\u0645\u062A\u0643. \u0628\u0644\u0627 \u062C\u0631\u0627\u062D\u0629\u060C \u0648\u0628\u0644\u0627 \u0623\u0636\u0648\u0627\u0621 \u062A\u0648\u0645\u0636 \u0643\u062B\u064A\u0631\u064B\u0627.")},{id:"line",s:261,name:We("THE LINE","\u062E\u0637 \u0627\u0644\u0625\u0646\u062A\u0627\u062C"),sub:We("one sentence in, one film out","\u062A\u062F\u062E\u0644 \u062C\u0645\u0644\u0629 \u0648\u064A\u062E\u0631\u062C \u0641\u064A\u0644\u0645"),goal:We("Carry your sentence through six stations","\u0645\u0631\u0651\u0631 \u062C\u0645\u0644\u062A\u0643 \u0639\u0628\u0631 \u0633\u062A \u0645\u062D\u0637\u0627\u062A"),say:We("Six stations. Walk through them, your sentence comes out as a film.","\u0633\u062A \u0645\u062D\u0637\u0627\u062A. \u0627\u0645\u0634\u0650 \u0639\u0628\u0631\u0647\u0627\u060C \u0648\u062A\u062E\u0631\u062C \u062C\u0645\u0644\u062A\u0643 \u0641\u064A\u0644\u0645\u064B\u0627.")},{id:"contracts",s:295,name:We("CONTRACTS","\u0627\u0644\u0639\u0642\u0648\u062F"),sub:We("four ways to start","\u0623\u0631\u0628\u0639 \u0637\u0631\u0642 \u0644\u0644\u0628\u062F\u0621"),goal:We("Pick a contract","\u0627\u062E\u062A\u0631 \u0639\u0642\u062F\u064B\u0627"),say:We("Four contracts on the board. Pick one, we talk numbers after the brief.","\u0623\u0631\u0628\u0639\u0629 \u0639\u0642\u0648\u062F \u0639\u0644\u0649 \u0627\u0644\u0644\u0648\u062D\u0629. \u0627\u062E\u062A\u0631 \u0648\u0627\u062D\u062F\u064B\u0627\u060C \u0648\u0646\u062A\u062D\u062F\u062B \u0639\u0646 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0628\u0639\u062F \u0627\u0644\u0645\u0648\u062C\u0632.")},{id:"contact",s:328,name:We("LAST CALL","\u0627\u0644\u0646\u062F\u0627\u0621 \u0627\u0644\u0623\u062E\u064A\u0631"),sub:We("karak is on me","\u0627\u0644\u0643\u0631\u0643 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u064A"),goal:We("Sit down and hand over your sentence","\u0627\u062C\u0644\u0633 \u0648\u0633\u0644\u0651\u0645 \u062C\u0645\u0644\u062A\u0643"),say:We("Sit. Karak is on me. Now, that sentence of yours.","\u0627\u062C\u0644\u0633\u060C \u0627\u0644\u0643\u0631\u0643 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u064A. \u0648\u0627\u0644\u0622\u0646\u060C \u0647\u0627\u062A \u062C\u0645\u0644\u062A\u0643.")}],Di=Ie.FILMS.map(i=>({kind:"film",id:i.id,client:i.client,title:i.title,line:i.seed,poster:`city/t/${i.id}.webp`,clip:`m/${i.id}.mp4`,src:`m/${i.id}.mp4`,ratio:aa[i.id],dur:i.dur,type:i.type})),la=Ie.REELS.map(i=>({kind:"film",id:i.id,client:i.client,title:i.title,line:i.seed,poster:`city/t/${i.id}.webp`,clip:`m/${i.id}.mp4`,src:`m/${i.id}.mp4`,ratio:aa[i.id]})),ca=Ie.STILLS.map(([i,e,t],n)=>({kind:"still",i:n,id:i,client:e,title:t,poster:`city/t/${i}.webp`,full:`i/${i}.jpg`,ratio:aa[i]})),Ii=(i,e)=>({list:i.map(t=>({kind:"film",id:t.id,client:t.client,title:t.title,line:t.seed,n:t.n,poster:`p/${t.id}.jpg`,src:`m/${t.id}.mp4`,ratio:.5625})),soon:e||[]}),In=i=>({en:Ie.T.en[i],ar:Ie.T.ar[i]}),Li=(i,e)=>Array.from({length:e},(t,n)=>`d/${i}-${Yg(n+1)}.jpg`),ha=[{id:"superstar",color:"#D4AF63",title:We(`${Ie.T.en.sbH1} ${Ie.T.en.sbH2}`,`${Ie.T.ar.sbH1} ${Ie.T.ar.sbH2}`),eye:["sbEye","sbPP"],tag:"sbTag",p:"sbP",facts:[["15","st1"],["70","sbSec"],["5","sbOut"],["1","sbCar"]],c2:"sbC2",note:"sbNote",eps:Ii(Ie.SB,Ie.SBSOON),deck:Li("sb",38),deckT:"tdDeckB",hook:"sb-hook",beats:["sbMh","sbMp",Ie.SBM.map(i=>[i[0],i[1],i[2]])]},{id:"tenthousand",color:"#FFA12B",title:In("tdH"),eye:["tdEye","tdPP"],tag:"tdTag",p:"tdP",facts:[["10","st1"],["~2 min","st2"],["2","tdOut"],["5","tdFl"]],c2:"tdC2",note:"tdNote",eps:Ii(Ie.TD,Ie.TDSOON),deck:Li("td",38),deckT:"tdDeckB",hook:"td-hook",beats:["tdMh","tdMp",Ie.TDM.map(i=>[i[0],i[1],i[2]])],cans:!0},{id:"dragonking",color:"#FF6A2B",title:We(`${Ie.T.en.ebPre} ${Ie.T.en.ebH}`,`${Ie.T.ar.ebPre} ${Ie.T.ar.ebH}`),eye:["ebEye"],tag:"ebTag",p:"ebP",facts:[["10","st1"],["~60s","st2"],[String(Ie.EB.length),"eb3"],["9:16","st3"]],c2:"ebC2",eps:Ii(Ie.EB),deck:Li("eb",21),hook:"eb-hook",soonText:["ebSoonN","ebSoonT"]},{id:"stormprince",color:"#7FB6FF",title:We(`${Ie.T.en.spH} ${Ie.T.en.spSub}`,`${Ie.T.ar.spH} ${Ie.T.ar.spSub}`),eye:["spEye"],tag:"spTag",p:"spP",facts:[["40","st1"],["70s","st2"],["5","sp3"],["9:16","st3"]],c2:"spC2",eps:Ii(Ie.STORM),deck:Li("sp",28),hook:"sp-hook"},{id:"sixseconds",color:"#FF3355",title:In("ssH"),eye:["ssEye"],tag:"ssTag",p:"ssP",facts:[["40","ss1"],["60s","st2"],["6","ss3"],["9:16","st3"]],c2:"ssC2",eps:Ii(Ie.SIX),deck:Li("ss",29),hook:"sixseconds"},{id:"sevenlives",color:"#F4E409",title:In("slH"),eye:["slEye"],tag:"slTag",p:"slP",sub:"slLives",facts:[["40","st1"],["60\u201390s","st2"],["4","sl3"],["9:16","st3"]],c2:"slC2",eps:Ii(Ie.SEVEN),deck:Li("sl",35),hook:"sevenlives"},{id:"onewish",color:"#2BE4E8",title:In("oH"),eye:["oEye"],tag:"oTag",p:"oP",facts:[["30","st1"],["60s","st2"],["9:16","st3"],["1","st4"]],c2:"c2",eps:Ii([{id:"onewish",client:In("oEye"),title:In("oH"),seed:In("oTag"),n:In("oCta")}]),deck:Li("s",34),hook:"onewish",gs:"https://docs.google.com/presentation/d/1mTpRGavv2RpFVtjkdSThhvzeegCCdZfCLZM_e4GEc9Y/view"}].map(i=>({...i,kind:"series",client:In(i.eye[0]),line:In(i.tag),poster:`city/t/${i.hook}.webp`,clip:`m/${i.hook}.mp4`,ratio:.5625})),Ol=Ie.SERVICES.map((i,e)=>({kind:"panel",panel:"workshop",i:e,title:i[1],client:yt[6].name,line:i[2]})),Bl=Ie.STEPS.map((i,e)=>({kind:"panel",panel:"line",i:e,title:i[0],client:yt[7].name,line:i[1]})),kl=Ie.PACKS.map((i,e)=>({kind:"panel",panel:"contracts",i:e,title:i.t,client:i.for,line:i.d})),zl={kind:"panel",panel:"fixer",title:We("Mostafa Elsayaad","\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F"),client:yt[1].name,line:We(Ie.T.en.aRole,Ie.T.ar.aRole)},Hl={kind:"panel",panel:"contact",title:We(`${Ie.T.en.ctH1} ${Ie.T.en.ctH2}`,`${Ie.T.ar.ctH1} ${Ie.T.ar.ctH2}`),client:yt[9].name,line:yt[9].say},hi=ga.get("sentence")||"",ms=0,Ih=()=>hi?We(hi,hi):{en:Ie.PROMPTS.en[ms],ar:Ie.PROMPTS.ar[ms]};function Lh(){Ah.lang=Ht,Ah.dir=Ht==="ar"?"rtl":"ltr",document.querySelectorAll("[data-g]").forEach(e=>{e.textContent=Xn(e.dataset.g)}),document.querySelectorAll("[data-gl]").forEach(e=>{e.setAttribute("aria-label",Xn(e.dataset.gl))}),de("#lang").textContent=de("#lang2").textContent=Ht==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629";let i=de("#sent");i.placeholder=Ie.PROMPTS[Ht][ms],hi&&(i.value=hi),jg(),ua>=0&&da(ua,!0),Qg(),fa&&qs(...fa)}function Jg(){Ht=Ht==="ar"?"en":"ar",ga.set("lang",Ht),Fe&&Fe.setLang(Ht),Lh()}var Kg=i=>{let e=0;for(;e<yt.length-2&&i>=yt[e+1].s;)e++;let t=yt[e].s,n=yt[e+1].s;return(e+Math.min(1,(i-t)/(n-t)))/(yt.length-1)*100};function jg(){de("#rail").innerHTML=yt.map((i,e)=>`<button type="button" data-i="${e}" style="inset-inline-start:${(e/(yt.length-1)*100).toFixed(2)}%"><i></i><span>${te(Ve(i.name))}</span></button>`).join("")+'<b id="here" aria-hidden="true"></b>'}function Qg(){let i={fixer:[zl],cinema:Di,drama:ha,reels:la,posters:ca,workshop:Ol,line:Bl,contracts:kl,contact:[Hl]};de("#mapBody").innerHTML="<div>"+yt.map((e,t)=>`<section><h3><button type="button" data-go="${t}">${t+1}. ${te(Ve(e.name))}</button></h3><ul>${(i[e.id]||[]).map((n,s)=>`<li><button type="button" data-d="${e.id}" data-k="${s}">${te(Ve(n.title))}</button></li>`).join("")}</ul></section>`).join("")+"</div>",de("#mapBody").onclick=e=>{let t=e.target.closest("button");t&&(t.dataset.go?(gs("#map"),_s(+t.dataset.go)):(gs("#map"),Ys(i[t.dataset.d][+t.dataset.k])))}}var ua=-1,Ul=0,Rh=new Set;function da(i,e){ua=i;let t=yt[i];Rh.add(i),de("#goal").textContent=Ve(t.goal),de("#rail").querySelectorAll("button").forEach((r,a)=>{r.classList.toggle("on",a===i),r.classList.toggle("seen",Rh.has(a))}),de("#where").textContent=Ve(t.name),clearInterval(Ul);let n=Ve(t.say),s=de("#line");if(de("#radio").classList.add("on"),e||_a)s.textContent=n;else{let r=0;s.textContent="",Ul=setInterval(()=>{r+=1,s.textContent=n.slice(0,r),r%3===0&&Uh(),r>=n.length&&clearInterval(Ul)},24)}clearTimeout(da.h),da.h=setTimeout(()=>de("#radio").classList.remove("on"),5200+n.length*40)}var fa=null,oa=null,Fe=null,oi=(i,e,t="")=>`<button type="button" class="b ${t}" ${e}>${te(i)}</button>`,e0=(i,e)=>`<button type="button" class="ep" data-ep="${e}"><img src="${i.poster}" alt="" loading="lazy" width="180" height="320"><span>${te(Ve(i.n))}</span><b>${te(Ve(i.title))}</b><em>${te(Ve(i.line))}</em></button>`,t0={fixer:()=>[yt[1].name,`<div class="fx"><img src="city/me-portrait.webp" alt="${te(Xn("who"))}" width="900" height="1200"><div><h2>${te(fe("aHi1"))} ${te(fe("aHi2"))}</h2><p class="lead">${te(fe("aRole"))}</p><dl class="stats"><div><dt>${te(fe("f1"))}</dt><dd>14</dd></div><div><dt>${te(fe("f2"))}</dt><dd>40+</dd></div><div><dt>${te(fe("f3"))}</dt><dd>3</dd></div><div><dt>${te(fe("f4"))}</dt><dd>AR / EN</dd></div></dl></div></div><p>${te(fe("a1"))}</p><p>${te(fe("a2"))}</p><p>${te(fe("a3"))}</p><p class="lead">${te(fe("a4a"))} ${te(fe("a4b"))} ${te(fe("a4c"))}</p><p class="brands">${Ie.BRANDS.map(te).join(" <i></i> ")}</p><div class="row">${oi(fe("aCta"),'data-p="contact"',"hot")}${oi(fe("cta1"),'data-go="2"')}</div>`],series:i=>{let e=ha.find(t=>t.id===i);return[yt[3].name,`<p class="tags">${e.eye.map(t=>`<span>${te(fe(t))}</span>`).join("")}</p><h2 style="color:${e.color}">${te(Ve(e.title))}</h2>${e.sub?`<p class="lead">${te(fe(e.sub))}</p>`:""}<p class="lead">${te(fe(e.tag))}</p><p>${te(fe(e.p))}</p><dl class="stats">${e.facts.map(([t,n])=>`<div><dt>${te(fe(n))}</dt><dd>${te(t)}</dd></div>`).join("")}</dl><p class="meta"><b>${te(fe("c1t"))}</b> ${te(fe("c1"))}<br><b>${te(fe("c2t"))}</b> ${te(fe(e.c2))}</p><div class="row">${oi(e.id==="onewish"?fe("oCta"):fe("slCta"),'data-ep="0"',"hot")}${oi(fe(e.deckT||"oDeck"),'data-dk="0"')}</div>${e.note?`<p class="small">${te(fe(e.note))}</p>`:""}<h3>${te(Xn("eps"))}</h3><div class="eps">${e.eps.list.map(e0).join("")}</div>${e.eps.soon.length?`<h3>${te(Xn("next"))}</h3><ul class="soon">${e.eps.soon.map(t=>`<li><img src="${t.img}" alt="" loading="lazy" width="72" height="128"><div><span>${te(Ve(t.n))}</span><b>${te(Ve(t.title))}</b><em>${te(Ve(t.s))}</em></div></li>`).join("")}</ul>`:""}${e.soonText?`<p class="lead">${te(fe(e.soonText[0]))}. ${te(fe(e.soonText[1]))}</p>`:""}${e.beats?`<h3>${te(fe(e.beats[0]))}</h3><p>${te(fe(e.beats[1]))}</p><ol class="beats">${e.beats[2].map(t=>`<li><span>${te(t[0])}</span><b>${te(Ve(t[1]))}</b><em>${te(Ve(t[2]))}</em></li>`).join("")}</ol>`:""}${e.cans?`<h3>${te(fe("tdCh"))}</h3><p>${te(fe("tdCp"))}</p><div class="cans">${Ie.TDCANS.map(t=>`<figure><img src="i/td-can-${t[0]}.jpg" alt="${te(Ve(t[2]))}" loading="lazy"><figcaption><b>${te(t[1])}</b><span>${te(Ve(t[2]))}</span><em>${te(Ve(t[3]))}</em></figcaption></figure>`).join("")}</div>`:""}<h3>${te(Xn("deck"))}</h3><div class="pages">${e.deck.map((t,n)=>`<button type="button" data-dk="${n}" aria-label="${n+1}"><img src="${t}" alt="" loading="lazy" width="240" height="135"></button>`).join("")}</div>`,e]},workshop:()=>[yt[6].name,`<h2>${te(fe("vH"))}</h2><p>${te(fe("vSub"))}</p><ol class="cards">${Ie.SERVICES.map((i,e)=>`<li id="it${e}"><b>${te(Ve(i[1]))}</b><p>${te(Ve(i[2]))}</p><p class="tags">${Ve(i[3]).map(t=>`<span>${te(t)}</span>`).join("")}</p></li>`).join("")}</ol><div class="row">${oi(fe("nCta"),'data-p="contact"',"hot")}</div>`],line:()=>[yt[7].name,`<h2>${te(fe("pH"))}</h2><p>${te(fe("pSub"))}</p><ol class="cards num">${Ie.STEPS.map((i,e)=>`<li id="it${e}"><b>${te(Ve(i[0]))}</b><p>${te(Ve(i[1]))}</p>${[`<div class="doc">${Ve({en:Ie.DOCS.en[0],ar:Ie.DOCS.ar[0]})}</div>`,`<div class="doc">${Ve({en:Ie.DOCS.en[1],ar:Ie.DOCS.ar[1]})}</div>`,`<figure><img src="i/rsheet.jpg" alt="" loading="lazy"><figcaption>${te(fe("lbl2"))}</figcaption></figure>`,`<figure><img src="i/r2.jpg" alt="" loading="lazy"><figcaption>${te(fe("lbl3"))}</figcaption></figure>`,`<figure><video src="m/rawaa.mp4" poster="p/rawaa.jpg" muted loop playsinline preload="none" data-auto></video><figcaption>${te(fe("lbl4"))}</figcaption></figure>`,oi(fe("watch")+": "+Ve(Di[4].title),'data-film="4"',"hot")][e]}</li>`).join("")}</ol>`],contracts:()=>[yt[8].name,`<h2>${te(fe("kgH"))}</h2><p>${te(fe("kgSub"))}</p><ol class="cards">${Ie.PACKS.map((i,e)=>`<li id="it${e}"><span class="for">${te(Ve(i.for))}</span><b>${te(Ve(i.t))}</b><p>${te(Ve(i.d))}</p><ul>${Ve(i.li).map(t=>`<li>${te(t)}</li>`).join("")}</ul><p class="small">${te(Ve(i.time))}</p>${oi(fe("nCta"),'data-p="contact"')}</li>`).join("")}</ol><h3>${te(fe("yEye"))}</h3><p class="lead">${te(fe("q1"))} ${te(fe("q2"))}</p><div class="cmp">${Ie.COMPARE.map((i,e)=>`<div${e?"":' class="h"'}><b>${te(Ve(i[0]))}</b><span>${te(Ve(i[1]))}</span><span>${te(Ve(i[2]))}</span></div>`).join("")}</div><h3>${te(fe("qEye"))}</h3>${Ie.FAQS.map(i=>`<details><summary>${te(Ve(i[0]))}</summary><p>${te(Ve(i[1]))}</p></details>`).join("")}`],contact:()=>[yt[9].name,`<h2>${te(fe("ctH1"))} ${te(fe("ctH2"))}</h2><form id="brief" novalidate><label>${te(fe("fLine"))}<textarea id="bLine" rows="3">${te(hi||Ih()[Ht])}</textarea></label><fieldset><legend>${te(fe("fNeed"))}</legend>${Ie.NEEDS.map(([i,e])=>`<label class="ck"><input type="checkbox" value="${i}" ${i==="film"?"checked":""}><span>${te(Ve(e))}</span></label>`).join("")}</fieldset><label>${te(fe("fWhen"))}<select id="bWhen">${Ie.WHENS.map((i,e)=>`<option ${e===1?"selected":""}>${te(Ve(i))}</option>`).join("")}</select></label><label>${te(fe("fCo"))}<input id="bCo" autocomplete="organization"></label><label>${te(fe("fName"))}<input id="bNm" autocomplete="name"></label><label>${te(fe("fMail"))}<input id="bEm" autocomplete="email"></label></form><h3>${te(fe("oBrief"))}</h3><pre id="bOut"></pre><div class="row"><a class="b hot" id="bWa" target="_blank" rel="noopener">${te(fe("oWa"))}</a><a class="b" id="bMail">${te(fe("oMail"))}</a>${oi(fe("oCopy"),"data-copy")}</div><p class="small">${te(fe("oNote"))}</p><p class="meta"><a href="mailto:${Vl}">${Vl}</a><br><a href="https://wa.me/971506479730" target="_blank" rel="noopener">WhatsApp <bdi>+971 50 647 9730</bdi></a></p><p class="small">${te(fe("foot2"))}</p>`]},Vl=["mostafa.elsayaad","gmail.com"].join("@");function Nl(){let i=s=>(de(s).value||"").trim(),e=fe("tbd"),t=[...document.querySelectorAll("#brief input:checked")].map(s=>Ve(Ie.NEEDS.find(r=>r[0]===s.value)[1])).join(" \xB7 ")||e,n=`${fe("briefHead")}

${fe("bLine")}: ${i("#bLine")||e}
${fe("bNeed")}: ${t}
${fe("bWhen")}: ${de("#bWhen").value}
${fe("bCo")}: ${i("#bCo")||e}
${fe("bFrom")}: ${[i("#bNm"),i("#bEm")].filter(Boolean).join(" \xB7 ")||e}`;return de("#bOut").textContent=n,de("#bWa").href="https://wa.me/971506479730?text="+encodeURIComponent(n),de("#bMail").href=`mailto:${Vl}?subject=${encodeURIComponent(fe("briefHead"))}&body=${encodeURIComponent(n)}`,n}function qs(i,e,t){let[n,s,r]=t0[i](e);fa=[i,e,t];let a=de("#panel");de("#pT").textContent=Ve(n);let o=de("#pB");if(o.innerHTML=s,va("#panel"),o.scrollTop=0,i==="contact"&&(de("#brief").addEventListener("input",Nl),de("#brief").addEventListener("submit",l=>l.preventDefault()),Nl()),t!=null){let l=de("#it"+t);l&&(l.classList.add("hit"),l.scrollIntoView({block:"center"}))}o.querySelectorAll("video[data-auto]").forEach(l=>{_a||l.play().catch(()=>{})}),o.onclick=l=>{let c=l.target.closest("button");if(!c)return;let h=c.dataset;if(h.ep!=null)Gl(r.eps.list,+h.ep);else if(h.dk!=null)n0(r.deck,+h.dk,Ve(r.title),r.gs);else if(h.film!=null)Gl(Di,+h.film);else if(h.p)gs("#panel"),_s(9),qs(h.p);else if(h.go)gs("#panel"),_s(+h.go);else if("copy"in h){let u=Nl(),f=()=>{c.textContent=fe("copied"),setTimeout(()=>{c.textContent=fe("oCopy")},2e3)};(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(f,()=>{let p=document.createRange();p.selectNodeContents(de("#bOut"));let g=getSelection();g.removeAllRanges(),g.addRange(p),c.textContent=fe("copyFail")})}}}var nn=[],qn=0,$s="v";function Gl(i,e){nn=i,qn=e,$s="v",Ks()}function n0(i,e,t,n){nn=i.map(s=>({full:s,title:t})),nn.gs=n,qn=e,$s="i",Ks()}function Ks(){let i=nn[qn],e=de("#vS");if(e.innerHTML="",$s==="v"){let t=document.createElement("video");t.controls=!0,t.playsInline=!0,t.autoplay=!0,t.src=i.src,t.poster=i.poster,e.append(t),t.play().catch(()=>{}),t.onended=()=>{qn+1<nn.length&&i.n&&(qn++,Ks())}}else{let t=document.createElement("img");t.src=i.full,t.alt=Ve(i.title),e.append(t)}de("#vC").textContent=i.client?Ve(i.client):"",de("#vT").textContent=Ve(i.title),de("#vL").textContent=i.line?Ve(i.line):"",de("#vN").textContent=nn.length>1?`${qn+1} / ${nn.length}`:"",de("#vP").hidden=de("#vX").hidden=nn.length<2,de("#vG").hidden=!($s==="i"&&nn.gs),nn.gs&&(de("#vG").href=nn.gs,de("#vG").textContent=fe("dkGs")),va("#view")}var pa=i=>{qn=(qn+i+nn.length)%nn.length,Ks()},ui=[];function va(i){let e=de(i);e.open||(ui.length||(oa=document.activeElement),e.showModal(),ui.push(i),Uh(220)),Fe&&(Fe.stopVideos(),Fe.pause(!0))}function gs(i){let e=de(i);e.open&&e.close()}["#panel","#view","#map"].forEach(i=>{let e=de(i);e.addEventListener("close",()=>{let t=ui.indexOf(i);t>=0&&ui.splice(t,1),i==="#view"&&(de("#vS").innerHTML=""),i==="#panel"&&(fa=null,de("#pB").innerHTML=""),ui.length||(Fe&&(Fe.pause(!1),Fe.resumeVideos()),oa&&oa.focus&&oa.focus({preventScroll:!0}))}),e.addEventListener("click",t=>{t.target===e&&gs(i)}),e.querySelector(".x").onclick=()=>gs(i)});de("#vP").onclick=()=>pa(-1);de("#vX").onclick=()=>pa(1);function Ys(i){if(i)if(i.kind==="film"){let e=Di.includes(i)?Di:la.includes(i)?la:[i];Gl(e,e.indexOf(i))}else i.kind==="still"?(nn=ca,qn=i.i,$s="i",Ks()):i.kind==="series"?qs("series",i.id):qs(i.panel,null,i.i)}function _s(i){let e=yt[i];if(!Fe)return;Math.abs(e.s-Fe.S.s)>40&&(document.body.classList.remove("cut"),document.body.offsetWidth,document.body.classList.add("cut"),Nh()),Fe.go(e.s)}var mt=null,li=null,Zs=!1,Fl=0;function Dh(i){if(Zs=i,de("#snd").setAttribute("aria-pressed",i),i&&!mt){mt=new(window.AudioContext||window.webkitAudioContext),li=mt.createGain(),li.gain.value=0,li.connect(mt.destination);let e=mt.createBuffer(1,mt.sampleRate*3,mt.sampleRate),t=e.getChannelData(0),n=0;for(let l=0;l<t.length;l++){let c=Math.random()*2-1;n=.97*n+.03*c,t[l]=c*.35+n*2.2}let s=mt.createBufferSource();s.buffer=e,s.loop=!0;let r=mt.createBiquadFilter();r.type="highpass",r.frequency.value=700;let a=mt.createBiquadFilter();a.type="lowpass",a.frequency.value=6500;let o=mt.createGain();o.gain.value=.11,s.connect(r).connect(a).connect(o).connect(li),s.start(),[[55,"sawtooth",.035],[55.35,"sawtooth",.035],[82.4,"triangle",.05],[110.2,"sine",.04]].forEach(([l,c,h],u)=>{let f=mt.createOscillator();f.type=c,f.frequency.value=l;let p=mt.createGain();p.gain.value=h;let g=mt.createBiquadFilter();g.type="lowpass",g.frequency.value=240;let v=mt.createOscillator();v.frequency.value=.05+u*.021;let m=mt.createGain();m.gain.value=110,v.connect(m).connect(g.frequency),v.start(),f.connect(g).connect(p).connect(li),f.start()})}mt&&(mt.resume(),li.gain.cancelScheduledValues(mt.currentTime),li.gain.linearRampToValueAtTime(i?.8:0,mt.currentTime+.6))}function ma(i,e,t,n="square"){if(!Zs||!mt)return;let s=mt.createOscillator(),r=mt.createGain();s.type=n,s.frequency.value=i,r.gain.setValueAtTime(t,mt.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,mt.currentTime+e),s.connect(r).connect(li),s.start(),s.stop(mt.currentTime+e)}var Uh=(i=640)=>ma(i+Math.random()*60,.05,.018),Nh=()=>{ma(90,.35,.09,"sawtooth"),ma(1800,.12,.03)},i0=()=>ma(68+Math.random()*14,.09,.13,"sine"),s0=ci||(navigator.hardwareConcurrency||8)<=4&&!/[?&]hq/.test(location.search);function r0(i,e){let t=de("#scan");if(!i||!e){t.classList.remove("on");return}t.classList.add("on");let n=10,s=Math.max(6,e.x-n),r=Math.max(6,e.y-n),a=Math.min(innerWidth-s-6,e.w+n*2),o=Math.min(innerHeight-r-6,e.h+n*2);t.style.transform=`translate(${s}px,${r}px)`,t.style.width=a+"px",t.style.height=o+"px",(t._it!==i||t._l!==Ht)&&(t._it=i,t._l=Ht,de("#scT").textContent=Ve(i.title),de("#scC").textContent=Ve(i.client)),t.classList.toggle("below",r<74)}var a0=0,Ph=null;function o0(){try{Fe=Th(de("#gl"),{base:"",low:s0,reduce:_a,saveData:Zg,lang:Ht,sentence:Ih,start:0,adapt:!/[?&]hq/.test(location.search),items:{dist:yt,films:Di,reels:la,stills:ca,series:ha,services:Ol,steps:Bl,packs:kl,fixer:zl,contact:Hl},onProgress:(i,e)=>{de("#bar").style.transform=`scaleX(${i/e})`,i>=e&&l0()},onHover:r0,onTick(i,e,t){de("#here").style.insetInlineStart=Kg(i).toFixed(2)+"%",Fl+=Math.abs(e)*t,Fl>1.35&&(Fl=0,i0());let n=0;if(yt.forEach((s,r)=>{i>=s.s-3&&(n=r)}),n!==ua&&document.body.classList.contains("in")&&da(n),++a0%9===0){ci&&!ui.length&&(Ph=Fe.ahead(),Fe.hover(Ph));let s=de("#scan").classList.contains("on")?de("#scan")._it:null,r=["fixer","workshop","line","contracts","contact"].includes(yt[n].id)?yt[n].id:null,a=de("#use");a.hidden=!(r||ci&&s),a.hidden||(a._a=ci&&s?()=>Ys(s):()=>qs(r),de("#useT").textContent=ci&&s?Ve(s.title):n===1?Xn("talk"):Xn("open")+": "+Ve(yt[n].name))}}})}catch(i){console.error(i),document.body.classList.add("nogl"),de("#msg").textContent=Xn("nogl");return}window.__city={world:Fe,travel:_s,act:Ys,SERIES:ha,FILMS:Di,items:{fixer:zl,workshop:Ol[0],line:Bl[0],contracts:kl[0],contact:Hl,still:ca[3]}}}var Wl=!1;function l0(){if(Wl)return;Wl=!0,document.body.classList.add("ready"),de("#go").disabled=de("#goS").disabled=!1;let i=+(/[?&]at=(\d+)/.exec(location.search)||[])[1];isNaN(i)||(xa(!1),Fe.S.s=i)}function xa(i){hi=de("#sent").value.trim(),ga.set("sentence",hi),Fe.redraw(),i&&Dh(!0),document.body.classList.add("in"),de("#start").setAttribute("inert",""),de("#hud").removeAttribute("inert"),Fe.start(),Fe.G.glitch=_a?0:1,Nh(),de("#gl").focus({preventScroll:!0}),setTimeout(()=>document.body.classList.add("hint"),1200),setTimeout(()=>document.body.classList.remove("hint"),9e3)}de("#go").onclick=()=>xa(!1);de("#goS").onclick=()=>xa(!0);de("#startF").addEventListener("submit",i=>{i.preventDefault(),Wl&&xa(!1)});de("#rollB").onclick=()=>{ms=(ms+1)%Ie.PROMPTS.en.length,de("#sent").value="",de("#sent").placeholder=Ie.PROMPTS[Ht][ms]};de("#lang").onclick=de("#lang2").onclick=Jg;de("#snd").onclick=()=>Dh(!Zs);de("#mapB").onclick=()=>va("#map");de("#use").onclick=()=>de("#use")._a&&de("#use")._a();de("#rail").addEventListener("click",i=>{let e=i.target.closest("button");e&&_s(+e.dataset.i)});var ya=()=>document.body.classList.contains("in")&&!ui.length;addEventListener("wheel",i=>{!ya()||!Fe||(Fe.S.to=null,Fe.S.v+=Math.max(-140,Math.min(140,i.deltaY))*.02,document.body.classList.remove("hint"))},{passive:!0});addEventListener("keydown",i=>{if(!ya()||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.code;if(e==="KeyW"||e==="ArrowUp")Fe.S.walk=1,Fe.S.to=null,i.preventDefault();else if(e==="KeyS"||e==="ArrowDown")Fe.S.walk=-1,Fe.S.to=null,i.preventDefault();else if(e==="KeyA")Fe.S.ty=.7;else if(e==="KeyD")Fe.S.ty=-.7;else if(e.startsWith("Shift"))Fe.S.run=!0;else if(e==="KeyM")va("#map");else if(e==="KeyE"){let t=de("#scan");t.classList.contains("on")?Ys(t._it):de("#use").hidden||de("#use").click()}else/^Digit\d$/.test(e)&&_s((+e.slice(5)+9)%10)});addEventListener("keyup",i=>{if(!Fe)return;let e=i.code;/KeyW|KeyS|ArrowUp|ArrowDown/.test(e)&&(Fe.S.walk=0),/KeyA|KeyD/.test(e)&&(Fe.S.ty=0),e.startsWith("Shift")&&(Fe.S.run=!1)});document.addEventListener("keydown",i=>{if(de("#view").open){let e=Ht==="ar"?-1:1;i.key==="ArrowRight"&&pa(e),i.key==="ArrowLeft"&&pa(-e)}});var Js=de("#gl"),sn=null;Js.addEventListener("pointerdown",i=>{sn={x:i.clientX,y:i.clientY,lx:i.clientX,ly:i.clientY,m:0,t:performance.now()},i.pointerType!=="mouse"&&Js.setPointerCapture(i.pointerId)});Js.addEventListener("pointermove",i=>{if(!(!Fe||!ya())){if(i.pointerType==="mouse"){Fe.S.ty=-(i.clientX/innerWidth-.5)*.85,Fe.S.tp=-(i.clientY/innerHeight-.5)*.3;let e=Fe.pick(i.clientX,i.clientY);Fe.hover(e),Js.style.cursor=e?"pointer":""}else if(sn){let e=sn.ly-i.clientY,t=i.clientX-sn.lx;sn.m+=Math.abs(t)+Math.abs(e),Fe.S.to=null,Fe.S.v=Math.max(-9,Math.min(9,Fe.S.v+e*.05)),Fe.S.ty=Math.max(-.8,Math.min(.8,Fe.S.ty+t*.0035)),sn.lx=i.clientX,sn.ly=i.clientY,document.body.classList.remove("hint")}}});Js.addEventListener("pointerup",i=>{if(!Fe||!sn||!ya()){sn=null;return}if(Math.hypot(i.clientX-sn.x,i.clientY-sn.y)<9&&sn.m<24){let e=Fe.pick(i.clientX,i.clientY);e&&Ys(e.userData.it)}i.pointerType!=="mouse"&&setTimeout(()=>{sn||(Fe.S.ty*=.35)},500),sn=null});var Fh=de("#walk");["pointerdown"].forEach(i=>Fh.addEventListener(i,e=>{e.preventDefault(),Fe&&(Fe.S.walk=1,Fe.S.to=null,document.body.classList.remove("hint"))}));["pointerup","pointercancel","pointerleave"].forEach(i=>Fh.addEventListener(i,()=>{Fe&&(Fe.S.walk=0)}));document.addEventListener("visibilitychange",()=>{Fe&&(document.hidden?(Fe.stopVideos(),mt&&Zs&&mt.suspend()):ui.length||(Fe.resumeVideos(),mt&&Zs&&mt.resume()))});ci&&document.body.classList.add("touch");Lh();Promise.race([Promise.all(['700 80px "Chakra Petch"','700 80px "Changa"'].map(i=>document.fonts.load(i,i.includes("Changa")?"\u062E\u0648\u0631":"Khor"))),new Promise(i=>setTimeout(i,3500))]).then(o0);})();
