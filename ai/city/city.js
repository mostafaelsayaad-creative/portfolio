(()=>{var ml="170";var zh=0,$l=1,Hh=2;var th=1,Vh=2,kn=3,Cn=0,Xt=1,Jt=2,An=0,ni=1,Rn=2,Yl=3,Zl=4,Gh=5,vi=100,Wh=101,Xh=102,qh=103,$h=104,Yh=200,Zh=201,Jh=202,Kh=203,to=204,no=205,jh=206,Qh=207,eu=208,tu=209,nu=210,iu=211,su=212,ru=213,au=214,io=0,so=1,ro=2,ts=3,ao=4,oo=5,lo=6,co=7,nh=0,ou=1,lu=2,ii=0,gl=1,_l=2,vl=3,xl=4,cu=5,yl=6,Ml=7;var ih=300,ns=301,is=302,ho=303,uo=304,jr=306,Si=1e3,Mi=1001,fo=1002,yn=1003,hu=1004;var er=1005;var dn=1006,Sa=1007;var bi=1008;var Gn=1009,sh=1010,rh=1011,Ds=1012,bl=1013,Ei=1014,zn=1015,Qt=1016,Sl=1017,El=1018,ss=1020,ah=35902,oh=1021,lh=1022,xn=1023,ch=1024,hh=1025,ji=1026,rs=1027,uh=1028,wl=1029,dh=1030,Tl=1031;var Al=1033,wr=33776,Tr=33777,Ar=33778,Cr=33779,po=35840,mo=35841,go=35842,_o=35843,vo=36196,xo=37492,yo=37496,Mo=37808,bo=37809,So=37810,Eo=37811,wo=37812,To=37813,Ao=37814,Co=37815,Ro=37816,Po=37817,Io=37818,Lo=37819,Do=37820,Uo=37821,Rr=36492,No=36494,Fo=36495,fh=36283,Oo=36284,Bo=36285,ko=36286;var Pr=2300,zo=2301,Ea=2302,Jl=2400,Kl=2401,jl=2402;var uu=3200,du=3201;var fu=0,pu=1,ti="",Lt="srgb",us="srgb-linear",Qr="linear",_t="srgb";var Fi=7680;var Ql=519,mu=512,gu=513,_u=514,ph=515,vu=516,xu=517,yu=518,Mu=519,ec=35044;var tc="300 es",Hn=2e3,Ir=2001,si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nc=1234567,Ps=Math.PI/180,Us=180/Math.PI;function ds(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function Cl(i,e){return(i%e+e)%e}function bu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Su(i,e,t){return i!==e?(t-i)/(e-i):0}function Is(i,e,t){return(1-t)*i+t*e}function Eu(i,e,t,n){return Is(i,e,1-Math.exp(-t*n))}function wu(i,e=1){return e-Math.abs(Cl(i,e*2)-e)}function Tu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Au(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ru(i,e){return i+Math.random()*(e-i)}function Pu(i){return i*(.5-Math.random())}function Iu(i){i!==void 0&&(nc=i);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lu(i){return i*Ps}function Du(i){return i*Us}function Uu(i){return(i&i-1)===0&&i!==0}function Nu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ou(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fs={DEG2RAD:Ps,RAD2DEG:Us,generateUUID:ds,clamp:Bt,euclideanModulo:Cl,mapLinear:bu,inverseLerp:Su,lerp:Is,damp:Eu,pingpong:wu,smoothstep:Tu,smootherstep:Au,randInt:Cu,randFloat:Ru,randFloatSpread:Pu,seededRandom:Iu,degToRad:Lu,radToDeg:Du,isPowerOfTwo:Uu,ceilPowerOfTwo:Nu,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Ou,normalize:Yt,denormalize:Ji},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],w=s[1],E=s[4],M=s[7],O=s[2],R=s[5],C=s[8];return r[0]=a*v+o*w+l*O,r[3]=a*m+o*E+l*R,r[6]=a*d+o*M+l*C,r[1]=c*v+h*w+u*O,r[4]=c*m+h*E+u*R,r[7]=c*d+h*M+u*C,r[2]=f*v+p*w+g*O,r[5]=f*m+p*E+g*R,r[8]=f*d+p*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wa=new Ke;function mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=Ns("canvas");return i.style.display="block",i}var ic={};function Cs(i){i in ic||(ic[i]=!0,console.warn(i))}function ku(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zu(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hu(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ct={enabled:!0,workingColorSpace:us,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(i.r=Vn(i.r),i.g=Vn(i.g),i.b=Vn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ti?Qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sc=[.64,.33,.3,.6,.15,.06],rc=[.2126,.7152,.0722],ac=[.3127,.329],oc=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ct.define({[us]:{primaries:sc,whitePoint:ac,transfer:Qr,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:rc,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:sc,whitePoint:ac,transfer:_t,toXYZ:oc,fromXYZ:lc,luminanceCoefficients:rc,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});var Oi,Ho=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Oi===void 0&&(Oi=Ns("canvas")),Oi.width=e.width,Oi.height=e.height;let n=Oi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Oi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ns("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vu=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ta(s[a].image)):r.push(Ta(s[a]))}else r=Ta(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gu=0,jt=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=dn,a=bi,o=xn,l=Gn,c=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=ds(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=ih;jt.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(p+1)/2,O=(d+1)/2,R=(h+f)/4,C=(u+v)/4,D=(g+m)/4;return E>M&&E>O?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=R/n,r=C/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=D/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=C/r,s=D/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends si{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new jt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Lr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dt=class extends Vo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*v,w=d>=0?1:-1,E=1-d*d;if(E>Number.EPSILON){let O=Math.sqrt(E),R=Math.atan2(O,d*w);m=Math.sin(m*R)/O,o=Math.sin(o*R)/O}let M=o*w;if(l=l*m+f*M,c=c*m+p*M,h=h*m+g*M,u=u*m+v*M,m===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Aa=new U,cc=new ri,wi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),nr.subVectors(this.max,Ss),Bi.subVectors(e.a,Ss),ki.subVectors(e.b,Ss),zi.subVectors(e.c,Ss),Zn.subVectors(ki,Bi),Jn.subVectors(zi,ki),ui.subVectors(Bi,zi);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];return!Ca(t,Bi,ki,zi,nr)||(t=[1,0,0,0,1,0,0,0,1],!Ca(t,Bi,ki,zi,nr))?!1:(ir.crossVectors(Zn,Jn),t=[ir.x,ir.y,ir.z],Ca(t,Bi,ki,zi,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Un=[new U,new U,new U,new U,new U,new U,new U,new U],mn=new U,tr=new wi,Bi=new U,ki=new U,zi=new U,Zn=new U,Jn=new U,ui=new U,Ss=new U,nr=new U,ir=new U,di=new U;function Ca(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wu=new wi,Es=new U,Ra=new U,as=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);let t=Es.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ra)),this.expandByPoint(Es.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new U,Pa=new U,sr=new U,Kn=new U,Ia=new U,rr=new U,La=new U,Fs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Nn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Nn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Nn.copy(this.origin).addScaledVector(this.direction,t),Nn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pa.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Pa);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sr),o=Kn.dot(this.direction),l=-Kn.dot(sr),c=Kn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pa).addScaledVector(sr,f),p}intersectSphere(e,t){Nn.subVectors(e.center,this.origin);let n=Nn.dot(this.direction),s=Nn.dot(Nn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Nn)!==null}intersectTriangle(e,t,n,s,r){Ia.subVectors(t,e),rr.subVectors(n,e),La.crossVectors(Ia,rr);let a=this.direction.dot(La),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);let l=o*this.direction.dot(rr.crossVectors(Kn,rr));if(l<0)return null;let c=o*this.direction.dot(Ia.cross(Kn));if(c<0||l+c>a)return null;let h=-o*Kn.dot(La);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xu,e,qu)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),jn.crossVectors(n,on),jn.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),jn.crossVectors(n,on)),jn.normalize(),ar.crossVectors(on,jn),s[0]=jn.x,s[4]=ar.x,s[8]=on.x,s[1]=jn.y,s[5]=ar.y,s[9]=on.y,s[2]=jn.z,s[6]=ar.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],w=n[3],E=n[7],M=n[11],O=n[15],R=s[0],C=s[4],D=s[8],b=s[12],y=s[1],A=s[5],G=s[9],V=s[13],$=s[2],j=s[6],X=s[10],ae=s[14],W=s[3],he=s[7],le=s[11],Le=s[15];return r[0]=a*R+o*y+l*$+c*W,r[4]=a*C+o*A+l*j+c*he,r[8]=a*D+o*G+l*X+c*le,r[12]=a*b+o*V+l*ae+c*Le,r[1]=h*R+u*y+f*$+p*W,r[5]=h*C+u*A+f*j+p*he,r[9]=h*D+u*G+f*X+p*le,r[13]=h*b+u*V+f*ae+p*Le,r[2]=g*R+v*y+m*$+d*W,r[6]=g*C+v*A+m*j+d*he,r[10]=g*D+v*G+m*X+d*le,r[14]=g*b+v*V+m*ae+d*Le,r[3]=w*R+E*y+M*$+O*W,r[7]=w*C+E*A+M*j+O*he,r[11]=w*D+E*G+M*X+O*le,r[15]=w*b+E*V+M*ae+O*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],w=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,E=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,M=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,O=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,R=t*w+n*E+s*M+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/R;return e[0]=w*C,e[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*C,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*C,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*C,e[4]=E*C,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*C,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*C,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*C,e[8]=M*C,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*d-t*u*d)*C,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*d+t*o*d)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=O*C,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*m+t*u*m)*C,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,w=l*c,E=l*h,M=l*u,O=n.x,R=n.y,C=n.z;return s[0]=(1-(v+d))*O,s[1]=(p+M)*O,s[2]=(g-E)*O,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(f+d))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+E)*C,s[9]=(m-w)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let c=1/r,h=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Hn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Hn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ir)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,v;if(o===Hn)g=(a+r)*u,v=-2*u;else if(o===Ir)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new U,gn=new Et,Xu=new U(0,0,0),qu=new U(1,1,1),jn=new U,ar=new U,on=new U,hc=new Et,uc=new ri,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var Os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$u=0,dc=new U,Vi=new ri,Fn=new Et,or=new U,ws=new U,Yu=new U,Zu=new ri,fc=new U(1,0,0),pc=new U(0,1,0),mc=new U(0,0,1),gc={type:"added"},Ju={type:"removed"},Gi={type:"childadded",child:null},Da={type:"childremoved",child:null},fn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new ri,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Ke}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?or.copy(e):or.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(ws,or,this.up):Fn.lookAt(or,ws,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Fn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ju),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Yu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};fn.DEFAULT_UP=new U(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new U,On=new U,Ua=new U,Bn=new U,Wi=new U,Xi=new U,_c=new U,Na=new U,Fa=new U,Oa=new U,Ba=new At,ka=new At,za=new At,xi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),On.subVectors(n,t),Ua.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(On),l=_n.dot(Ua),c=On.dot(On),h=On.dot(Ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),ka.setScalar(0),za.setScalar(0),Ba.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),za.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(za,r.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),On.subVectors(e,t),_n.cross(On).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),On.subVectors(this.a,this.b),_n.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Na.subVectors(e,n);let l=Wi.dot(Na),c=Xi.dot(Na);if(l<=0&&c<=0)return t.copy(n);Fa.subVectors(e,s);let h=Wi.dot(Fa),u=Xi.dot(Fa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Wi,a);Oa.subVectors(e,r);let p=Wi.dot(Oa),g=Xi.dot(Oa);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Xi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return _c.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(_c,o);let d=1/(m+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function Ha(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=Cl(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ha(a,r,e+1/3),this.g=Ha(a,r,e),this.b=Ha(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return ct.fromWorkingColorSpace(Wt.copy(this),e),Math.round(Bt(Wt.r*255,0,255))*65536+Math.round(Bt(Wt.g*255,0,255))*256+Math.round(Bt(Wt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Wt.copy(this),t);let n=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Lt){ct.fromWorkingColorSpace(Wt.copy(this),e);let t=Wt.r,n=Wt.g,s=Wt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(lr);let n=Is(Qn.h,lr.h,t),s=Is(Qn.s,lr.s,t),r=Is(Qn.l,lr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new ke;ke.NAMES=gh;var Ku=0,Ti=class extends si{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ds(),this.name="",this.blending=ni,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=to,this.blendDst=no,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ni&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==to&&(n.blendSrc=this.blendSrc),this.blendDst!==no&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ut=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new U,cr=new Ze,Kt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ec,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ec&&(e.usage=this.usage),e}};var Ur=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ju=0,un=new Et,Va=new fn,qi=new U,ln=new wi,Ts=new wi,Ot=new U,tn=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mh(e)?Nr:Ur)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(ln.min,Ts.min),ln.expandByPoint(Ot),Ot.addVectors(ln.max,Ts.max),ln.expandByPoint(Ot)):(ln.expandByPoint(Ts.min),ln.expandByPoint(Ts.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ot.fromBufferAttribute(o,c),l&&(qi.fromBufferAttribute(e,c),Ot.add(qi)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new U,l[D]=new U;let c=new U,h=new U,u=new U,f=new Ze,p=new Ze,g=new Ze,v=new U,m=new U;function d(D,b,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[D].add(v),o[b].add(v),o[y].add(v),l[D].add(m),l[b].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let D=0,b=w.length;D<b;++D){let y=w[D],A=y.start,G=y.count;for(let V=A,$=A+G;V<$;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let E=new U,M=new U,O=new U,R=new U;function C(D){O.fromBufferAttribute(s,D),R.copy(O);let b=o[D];E.copy(b),E.sub(O.multiplyScalar(O.dot(b))).normalize(),M.crossVectors(R,b);let A=M.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,A)}for(let D=0,b=w.length;D<b;++D){let y=w[D],A=y.start,G=y.count;for(let V=A,$=A+G;V<$;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new Kt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new Et,fi=new Fs,hr=new as,xc=new U,ur=new U,dr=new U,fr=new U,Ga=new U,pr=new U,yc=new U,mr=new U,tt=class extends fn{constructor(e=new tn,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ga.fromBufferAttribute(u,e),a?pr.addScaledVector(Ga,h):pr.addScaledVector(Ga.sub(t),h))}t.add(pr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),fi.copy(e.ray).recast(e.near),!(hr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(hr,xc)===null||fi.origin.distanceToSquared(xc)>(e.far-e.near)**2))&&(vc.copy(r).invert(),fi.copy(e.ray).applyMatrix4(vc),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=E;M<O;M+=3){let R=o.getX(M),C=o.getX(M+1),D=o.getX(M+2);s=gr(this,d,e,n,c,h,u,R,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=gr(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,O=E;M<O;M+=3){let R=M,C=M+1,D=M+2;s=gr(this,d,e,n,c,h,u,R,C,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let w=m,E=m+1,M=m+2;s=gr(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qu(i,e,t,n,s,r,a,o){let l;if(e.side===Xt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Cn,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mr);return c<t.near||c>t.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,dr),i.getVertexPosition(c,fr);let h=Qu(i,e,t,n,ur,dr,fr,yc);if(h){let u=new U;xi.getBarycoord(yc,ur,dr,fr,u),s&&(h.uv=xi.getInterpolatedAttribute(s,o,l,c,u,new Ze)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,l,c,u,new Ze)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new U,materialIndex:0};xi.getNormal(ur,dr,fr,f.normal),h.face=f,h.barycoord=u}return h}var qt=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(v,m,d,w,E,M,O,R,C,D,b){let y=M/C,A=O/D,G=M/2,V=O/2,$=R/2,j=C+1,X=D+1,ae=0,W=0,he=new U;for(let le=0;le<X;le++){let Le=le*A-V;for(let je=0;je<j;je++){let ht=je*y-G;he[v]=ht*w,he[m]=Le*E,he[d]=$,c.push(he.x,he.y,he.z),he[v]=0,he[m]=0,he[d]=R>0?1:-1,h.push(he.x,he.y,he.z),u.push(je/C),u.push(1-le/D),ae+=1}}for(let le=0;le<D;le++)for(let Le=0;Le<C;Le++){let je=f+Le+j*le,ht=f+Le+j*(le+1),Y=f+(Le+1)+j*(le+1),oe=f+(Le+1)+j*le;l.push(je,ht,oe),l.push(ht,Y,oe),W+=6}o.addGroup(p,W,b),p+=W,f+=ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Zt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function ed(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Pn={clone:os,merge:Zt},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rt=class extends Ti{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new U,Mc=new Ze,bc=new Ze,kt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ps*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Ps*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Mc,bc),t.subVectors(bc,Mc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ps*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$i=-90,Yi=1,Wo=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kt($i,Yi,e,t);s.layers=this.layers,this.add(s);let r=new kt($i,Yi,e,t);r.layers=this.layers,this.add(r);let a=new kt($i,Yi,e,t);a.layers=this.layers,this.add(a);let o=new kt($i,Yi,e,t);o.layers=this.layers,this.add(o);let l=new kt($i,Yi,e,t);l.layers=this.layers,this.add(l);let c=new kt($i,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Or=class extends jt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ns,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Dt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qt(5,5,5),r=new Rt({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:An});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=dn),new Wo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wa=new U,id=new U,sd=new Ke,vn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wa.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sd.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new as,_r=new U,Br=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],w=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,f-c,m-p,M-d).normalize(),n[1].setComponents(l+r,f+c,m+p,M+d).normalize(),n[2].setComponents(l+a,f+h,m+g,M+w).normalize(),n[3].setComponents(l-a,f-h,m-g,M-w).normalize(),n[4].setComponents(l-o,f-u,m-v,M-E).normalize(),t===Hn)n[5].setComponents(l+o,f+u,m+v,M+E).normalize();else if(t===Ir)n[5].setComponents(o,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ls=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let w=d*f-a;for(let E=0;E<c;E++){let M=E*u-r;g.push(M,-w,0),v.push(0,0,1),m.push(E/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let E=w+c*d,M=w+c*(d+1),O=w+1+c*(d+1),R=w+1+c*d;p.push(E,M,R),p.push(M,O,R)}this.setIndex(p),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ud=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,fd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pd=`#ifdef USE_BATCHING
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
#endif`,md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Yd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kd=`uniform bool receiveShadow;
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
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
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
#endif`,rf=`struct PhysicalMaterial {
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pf=`#ifdef USE_MAP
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
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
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
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ef=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kf=`#ifdef DITHERING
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
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jf=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`#include <common>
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
}`,fp=`#if DEPTH_PACKING == 3200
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
}`,pp=`#define DISTANCE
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
}`,mp=`#define DISTANCE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,Mp=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,Sp=`#define LAMBERT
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
}`,Ep=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Pp=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Up=`uniform float size;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Fp=`#include <common>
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
}`,Op=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,kp=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:ad,alphahash_pars_fragment:od,alphamap_fragment:ld,alphamap_pars_fragment:cd,alphatest_fragment:hd,alphatest_pars_fragment:ud,aomap_fragment:dd,aomap_pars_fragment:fd,batching_pars_vertex:pd,batching_vertex:md,begin_vertex:gd,beginnormal_vertex:_d,bsdfs:vd,iridescence_fragment:xd,bumpmap_pars_fragment:yd,clipping_planes_fragment:Md,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:Ed,color_fragment:wd,color_pars_fragment:Td,color_pars_vertex:Ad,color_vertex:Cd,common:Rd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:Ud,emissivemap_pars_fragment:Nd,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:kd,envmap_pars_fragment:zd,envmap_pars_vertex:Hd,envmap_physical_pars_fragment:jd,envmap_vertex:Vd,fog_vertex:Gd,fog_pars_vertex:Wd,fog_fragment:Xd,fog_pars_fragment:qd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Yd,lights_lambert_fragment:Zd,lights_lambert_pars_fragment:Jd,lights_pars_begin:Kd,lights_toon_fragment:Qd,lights_toon_pars_fragment:ef,lights_phong_fragment:tf,lights_phong_pars_fragment:nf,lights_physical_fragment:sf,lights_physical_pars_fragment:rf,lights_fragment_begin:af,lights_fragment_maps:of,lights_fragment_end:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:df,map_fragment:ff,map_pars_fragment:pf,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:vf,morphinstance_vertex:xf,morphcolor_vertex:yf,morphnormal_vertex:Mf,morphtarget_pars_vertex:bf,morphtarget_vertex:Sf,normal_fragment_begin:Ef,normal_fragment_maps:wf,normal_pars_fragment:Tf,normal_pars_vertex:Af,normal_vertex:Cf,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:Uf,packing:Nf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:Bf,dithering_pars_fragment:kf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:qf,skinning_pars_vertex:$f,skinning_vertex:Yf,skinnormal_vertex:Zf,specularmap_fragment:Jf,specularmap_pars_fragment:Kf,tonemapping_fragment:jf,tonemapping_pars_fragment:Qf,transmission_fragment:ep,transmission_pars_fragment:tp,uv_pars_fragment:np,uv_pars_vertex:ip,uv_vertex:sp,worldpos_vertex:rp,background_vert:ap,background_frag:op,backgroundCube_vert:lp,backgroundCube_frag:cp,cube_vert:hp,cube_frag:up,depth_vert:dp,depth_frag:fp,distanceRGBA_vert:pp,distanceRGBA_frag:mp,equirect_vert:gp,equirect_frag:_p,linedashed_vert:vp,linedashed_frag:xp,meshbasic_vert:yp,meshbasic_frag:Mp,meshlambert_vert:bp,meshlambert_frag:Sp,meshmatcap_vert:Ep,meshmatcap_frag:wp,meshnormal_vert:Tp,meshnormal_frag:Ap,meshphong_vert:Cp,meshphong_frag:Rp,meshphysical_vert:Pp,meshphysical_frag:Ip,meshtoon_vert:Lp,meshtoon_frag:Dp,points_vert:Up,points_frag:Np,shadow_vert:Fp,shadow_frag:Op,sprite_vert:Bp,sprite_frag:kp},_e={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},wn={basic:{uniforms:Zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:Zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:Zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:Zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:Zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ke(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:Zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:Zt([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:Zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:Zt([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:Zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:Zt([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:Zt([_e.common,_e.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:Zt([_e.lights,_e.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};wn.physical={uniforms:Zt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var vr={r:0,b:0,g:0},mi=new Wn,zp=new Et;function Hp(i,e,t,n,s,r,a){let o=new ke(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function v(w){let E=!1,M=g(w);M===null?d(o,l):M&&M.isColor&&(d(M,1),E=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,E){let M=g(E);M&&(M.isCubeTexture||M.mapping===jr)?(h===void 0&&(h=new tt(new qt(1,1,1),new Rt({name:"BackgroundCubeMaterial",uniforms:os(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(E.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(mi)),h.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new tt(new ls(2,2),new Rt({name:"BackgroundMaterial",uniforms:os(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ct.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,E){w.getRGB(vr,_h(i)),n.buffers.color.setClear(vr.r,vr.g,vr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(o,l)},render:v,addToRenderList:m}}function Vp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,A,G,V,$){let j=!1,X=u(V,G,A);r!==X&&(r=X,c(r.object)),j=p(y,V,G,$),j&&g(y,V,G,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,M(y,A,G,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,G){let V=G.wireframe===!0,$=n[y.id];$===void 0&&($={},n[y.id]=$);let j=$[A.id];j===void 0&&(j={},$[A.id]=j);let X=j[V];return X===void 0&&(X=f(l()),j[V]=X),X}function f(y){let A=[],G=[],V=[];for(let $=0;$<t;$++)A[$]=0,G[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:G,attributeDivisors:V,object:y,attributes:{},index:null}}function p(y,A,G,V){let $=r.attributes,j=A.attributes,X=0,ae=G.getAttributes();for(let W in ae)if(ae[W].location>=0){let le=$[W],Le=j[W];if(Le===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(Le=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(Le=y.instanceColor)),le===void 0||le.attribute!==Le||Le&&le.data!==Le.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(y,A,G,V){let $={},j=A.attributes,X=0,ae=G.getAttributes();for(let W in ae)if(ae[W].location>=0){let le=j[W];le===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));let Le={};Le.attribute=le,le&&le.data&&(Le.data=le.data),$[W]=Le,X++}r.attributes=$,r.attributesNum=X,r.index=V}function v(){let y=r.newAttributes;for(let A=0,G=y.length;A<G;A++)y[A]=0}function m(y){d(y,0)}function d(y,A){let G=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;G[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),$[y]!==A&&(i.vertexAttribDivisor(y,A),$[y]=A)}function w(){let y=r.newAttributes,A=r.enabledAttributes;for(let G=0,V=A.length;G<V;G++)A[G]!==y[G]&&(i.disableVertexAttribArray(G),A[G]=0)}function E(y,A,G,V,$,j,X){X===!0?i.vertexAttribIPointer(y,A,G,$,j):i.vertexAttribPointer(y,A,G,V,$,j)}function M(y,A,G,V){v();let $=V.attributes,j=G.getAttributes(),X=A.defaultAttributeValues;for(let ae in j){let W=j[ae];if(W.location>=0){let he=$[ae];if(he===void 0&&(ae==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),ae==="instanceColor"&&y.instanceColor&&(he=y.instanceColor)),he!==void 0){let le=he.normalized,Le=he.itemSize,je=e.get(he);if(je===void 0)continue;let ht=je.buffer,Y=je.type,oe=je.bytesPerElement,Ae=Y===i.INT||Y===i.UNSIGNED_INT||he.gpuType===bl;if(he.isInterleavedBufferAttribute){let ce=he.data,Se=ce.stride,Xe=he.offset;if(ce.isInstancedInterleavedBuffer){for(let Qe=0;Qe<W.locationSize;Qe++)d(W.location+Qe,ce.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Qe=0;Qe<W.locationSize;Qe++)m(W.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Qe=0;Qe<W.locationSize;Qe++)E(W.location+Qe,Le/W.locationSize,Y,le,Se*oe,(Xe+Le/W.locationSize*Qe)*oe,Ae)}else{if(he.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)d(W.location+ce,he.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let ce=0;ce<W.locationSize;ce++)E(W.location+ce,Le/W.locationSize,Y,le,Le*oe,Le/W.locationSize*ce*oe,Ae)}}else if(X!==void 0){let le=X[ae];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}w()}function O(){D();for(let y in n){let A=n[y];for(let G in A){let V=A[G];for(let $ in V)h(V[$].object),delete V[$];delete A[G]}delete n[y]}}function R(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let G in A){let V=A[G];for(let $ in V)h(V[$].object),delete V[$];delete A[G]}delete n[y.id]}function C(y){for(let A in n){let G=n[A];if(G[y.id]===void 0)continue;let V=G[y.id];for(let $ in V)h(V[$].object),delete V[$];delete G[y.id]}}function D(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Gp(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Wp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let D=C===Qt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:O,maxSamples:R}}function Xp(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,E=w*4,M=d.clippingState||null;l.value=M,M=h(g,f,E,p);for(let O=0;O!==E;++O)M[O]=t[O];d.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,M=p;E!==v;++E,M+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function qp(i){let e=new WeakMap;function t(a,o){return o===ho?a.mapping=ns:o===uo&&(a.mapping=is),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ho||o===uo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Xo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Bs=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ki=4,Sc=[.125,.215,.35,.446,.526,.582],yi=20,Xa=new Bs,Ec=new ke,qa=null,$a=0,Ya=0,Za=!1,_i=(1+Math.sqrt(5))/2,Zi=1/_i,wc=[new U(-_i,Zi,0),new U(_i,Zi,0),new U(-Zi,0,_i),new U(Zi,0,_i),new U(0,_i,-Zi),new U(0,_i,Zi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],kr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ac(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,$a,Ya),this._renderer.xr.enabled=Za,e.scissorTest=!1,xr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ya=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Qt,format:xn,colorSpace:us,depthBuffer:!1},s=Tc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Tc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(r)),this._blurMaterial=Yp(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Xa)}_sceneToCubeUV(e,t,n,s){let o=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ec),h.toneMapping=ii,h.autoClear=!1;let p=new Ut({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new tt(new qt,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Ec),v=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let E=this._cubeSize;xr(s,w*E,d>2?E:0,E,E),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ns||e.mapping===is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ac());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;xr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=wc[(s-r-1)%wc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new tt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let d=[],w=0;for(let C=0;C<yi;++C){let D=C/v,b=Math.exp(-D*D/2);d.push(b),C===0?w+=b:C<m&&(w+=2*b)}for(let C=0;C<d.length;C++)d[C]=d[C]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=g,f.mipInt.value=E-n;let M=this._sizeLods[s],O=3*M*(s>E-Ki?s-E+Ki:0),R=4*(this._cubeSize-M);xr(t,O,R,3*M,2*M),l.setRenderTarget(t),l.render(u,Xa)}};function $p(i){let e=[],t=[],n=[],s=i,r=i-Ki+1+Sc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ki?l=Sc[a-i+Ki-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,w=new Float32Array(v*g*p),E=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let R=0;R<p;R++){let C=R%3*2/3-1,D=R>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];w.set(b,v*g*R),E.set(f,m*g*R);let y=[R,R,R,R,R,R];M.set(y,d*g*R)}let O=new tn;O.setAttribute("position",new Kt(w,v)),O.setAttribute("uv",new Kt(E,m)),O.setAttribute("faceIndex",new Kt(M,d)),e.push(O),s>Ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Tc(i,e,t){let n=new Dt(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Yp(i,e,t){let n=new Float32Array(yi),s=new U(0,1,0);return new Rt({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ac(){return new Rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Cc(){return new Rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function Zp(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ho||l===uo,h=l===ns||l===is;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new kr(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new kr(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Jp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kp(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let E=0,M=w.length;E<M;E+=3){let O=w[E+0],R=w[E+1],C=w[E+2];f.push(O,R,R,C,C,O)}}else if(g!==void 0){let w=g.array;v=g.version;for(let E=0,M=w.length/3-1;E<M;E+=3){let O=E+0,R=E+1,C=E+2;f.push(O,R,R,C,C,O)}}else return;let m=new(mh(f)?Nr:Ur)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function jp(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let w=0;w<g;w++)d+=p[w]*v[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function em(i,e,t){let n=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,O=1;M>e.maxTextureSize&&(O=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let R=new Float32Array(M*O*4*u),C=new Dr(R,M,O,u);C.type=zn,C.needsUpdate=!0;let D=E*4;for(let y=0;y<u;y++){let A=m[y],G=d[y],V=w[y],$=M*O*4*y;for(let j=0;j<A.count;j++){let X=j*D;p===!0&&(s.fromBufferAttribute(A,j),R[$+X+0]=s.x,R[$+X+1]=s.y,R[$+X+2]=s.z,R[$+X+3]=0),g===!0&&(s.fromBufferAttribute(G,j),R[$+X+4]=s.x,R[$+X+5]=s.y,R[$+X+6]=s.z,R[$+X+7]=0),v===!0&&(s.fromBufferAttribute(V,j),R[$+X+8]=s.x,R[$+X+9]=s.y,R[$+X+10]=s.z,R[$+X+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Ze(M,O)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function tm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var zr=class extends jt{constructor(e,t,n,s,r,a,o,l,c,h=ji){if(h!==ji&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ji&&(n=Ei),n===void 0&&h===rs&&(n=ss),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xh=new jt,Rc=new zr(1,1),yh=new Dr,Mh=new Go,bh=new Or,Pc=[],Ic=[],Lc=new Float32Array(16),Dc=new Float32Array(9),Uc=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Pc[s];if(r===void 0&&(r=new Float32Array(s),Pc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=Ic[e];t===void 0&&(t=new Int32Array(e),Ic[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ft(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ft(t,e)}}function rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ft(t,e)}}function am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Uc.set(n),i.uniformMatrix2fv(this.addr,!1,Uc),Ft(t,n)}}function om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Dc.set(n),i.uniformMatrix3fv(this.addr,!1,Dc),Ft(t,n)}}function lm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Nt(t,n))return;Lc.set(n),i.uniformMatrix4fv(this.addr,!1,Lc),Ft(t,n)}}function cm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ft(t,e)}}function um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ft(t,e)}}function dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ft(t,e)}}function fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ft(t,e)}}function mm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ft(t,e)}}function gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ft(t,e)}}function _m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Rc.compareFunction=ph,r=Rc):r=xh,t.setTexture2D(e||r,s)}function vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bh,s)}function ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yh,s)}function Mm(i){switch(i){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return am;case 35675:return om;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return ym}}function bm(i,e){i.uniform1fv(this.addr,e)}function Sm(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function Em(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function wm(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Tm(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Am(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cm(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rm(i,e){i.uniform1iv(this.addr,e)}function Pm(i,e){i.uniform2iv(this.addr,e)}function Im(i,e){i.uniform3iv(this.addr,e)}function Lm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function Um(i,e){i.uniform2uiv(this.addr,e)}function Nm(i,e){i.uniform3uiv(this.addr,e)}function Fm(i,e){i.uniform4uiv(this.addr,e)}function Om(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||xh,r[a])}function Bm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function km(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bh,r[a])}function zm(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ft(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||yh,r[a])}function Hm(i){switch(i){case 5126:return bm;case 35664:return Sm;case 35665:return Em;case 35666:return wm;case 35674:return Tm;case 35675:return Am;case 35676:return Cm;case 5124:case 35670:return Rm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Um;case 36295:return Nm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Om;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}var qo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mm(t.type)}},$o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hm(t.type)}},Yo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function Nc(i,e){i.seq.push(e),i.map[e.id]=e}function Vm(i,e,t){let n=i.name,s=n.length;for(Ja.lastIndex=0;;){let r=Ja.exec(n),a=Ja.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nc(t,c===void 0?new qo(o,i,e):new $o(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Yo(o),Nc(t,u)),t=u}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Vm(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gm=37297,Wm=0;function Xm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Oc=new Ke;function qm(i){ct._getMatrix(Oc,ct.workingColorSpace,i);let e=`mat3( ${Oc.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xm(i.getShaderSource(e),a)}else return s}function $m(i,e){let t=qm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ym(i,e){let t;switch(e){case gl:t="Linear";break;case _l:t="Reinhard";break;case vl:t="Cineon";break;case xl:t="ACESFilmic";break;case yl:t="AgX";break;case Ml:t="Neutral";break;case cu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yr=new U;function Zm(){ct.getLuminanceCoefficients(yr);let i=yr.x.toFixed(4),e=yr.y.toFixed(4),t=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Km(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rs(i){return i!==""}function kc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function zc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(i){return i.replace(Qm,tg)}var eg=new Map;function tg(i,e){let t=et[e];if(t===void 0){let n=eg.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zo(t)}var ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hc(i){return i.replace(ng,ig)}function ig(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Vh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function rg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ns:case is:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ag(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case is:e="ENVMAP_MODE_REFRACTION";break}return e}function og(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case ou:e="ENVMAP_BLENDING_MIX";break;case lu:e="ENVMAP_BLENDING_ADD";break}return e}function lg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function cg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=sg(t),c=rg(t),h=ag(t),u=og(t),f=lg(t),p=Jm(t),g=Km(r),v=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Rs).join(`
`),d.length>0&&(d+=`
`)):(m=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),d=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?et.tonemapping_pars_fragment:"",t.toneMapping!==ii?Ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,$m("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Zo(a),a=kc(a,t),a=zc(a,t),o=Zo(o),o=kc(o,t),o=zc(o,t),a=Hc(a),o=Hc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let E=w+m+a,M=w+d+o,O=Fc(s,s.VERTEX_SHADER,E),R=Fc(s,s.FRAGMENT_SHADER,M);s.attachShader(v,O),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(A){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v).trim(),V=s.getShaderInfoLog(O).trim(),$=s.getShaderInfoLog(R).trim(),j=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,O,R);else{let ae=Bc(s,O,"vertex"),W=Bc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+ae+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||$==="")&&(X=!1);X&&(A.diagnostics={runnable:j,programLog:G,vertexShader:{log:V,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(O),s.deleteShader(R),D=new es(s,v),b=jm(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Gm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=R,this}var hg=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ko(e),t.set(e,n)),n}},Ko=class{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}};function ug(i,e,t,n,s,r,a){let o=new Os,l=new Jo,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,A,G,V){let $=G.fog,j=V.geometry,X=b.isMeshStandardMaterial?G.environment:null,ae=(b.isMeshStandardMaterial?t:e).get(b.envMap||X),W=ae&&ae.mapping===jr?ae.image.height:null,he=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let le=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Le=le!==void 0?le.length:0,je=0;j.morphAttributes.position!==void 0&&(je=1),j.morphAttributes.normal!==void 0&&(je=2),j.morphAttributes.color!==void 0&&(je=3);let ht,Y,oe,Ae;if(he){let ut=wn[he];ht=ut.vertexShader,Y=ut.fragmentShader}else ht=b.vertexShader,Y=b.fragmentShader,l.update(b),oe=l.getVertexShaderID(b),Ae=l.getFragmentShaderID(b);let ce=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Xe=V.isInstancedMesh===!0,Qe=V.isBatchedMesh===!0,dt=!!b.map,it=!!b.matcap,Ct=!!ae,N=!!b.aoMap,$t=!!b.lightMap,nt=!!b.bumpMap,st=!!b.normalMap,Oe=!!b.displacementMap,xt=!!b.emissiveMap,Ne=!!b.metalnessMap,S=!!b.roughnessMap,_=b.anisotropy>0,B=b.clearcoat>0,J=b.dispersion>0,ee=b.iridescence>0,Z=b.sheen>0,Pe=b.transmission>0,ve=_&&!!b.anisotropyMap,Ee=B&&!!b.clearcoatMap,He=B&&!!b.clearcoatNormalMap,ie=B&&!!b.clearcoatRoughnessMap,be=ee&&!!b.iridescenceMap,Fe=ee&&!!b.iridescenceThicknessMap,Ve=Z&&!!b.sheenColorMap,Me=Z&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Je=!!b.specularColorMap,ft=!!b.specularIntensityMap,I=Pe&&!!b.transmissionMap,de=Pe&&!!b.thicknessMap,q=!!b.gradientMap,K=!!b.alphaMap,ye=b.alphaTest>0,fe=!!b.alphaHash,qe=!!b.extensions,wt=ii;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Pt={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:ht,fragmentShader:Y,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Qe,batchingColor:Qe&&V._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&V.instanceColor!==null,instancingMorph:Xe&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:us,alphaToCoverage:!!b.alphaToCoverage,map:dt,matcap:it,envMap:Ct,envMapMode:Ct&&ae.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:$t,bumpMap:nt,normalMap:st,displacementMap:f&&Oe,emissiveMap:xt,normalMapObjectSpace:st&&b.normalMapType===pu,normalMapTangentSpace:st&&b.normalMapType===fu,metalnessMap:Ne,roughnessMap:S,anisotropy:_,anisotropyMap:ve,clearcoat:B,clearcoatMap:Ee,clearcoatNormalMap:He,clearcoatRoughnessMap:ie,dispersion:J,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Ve,sheenRoughnessMap:Me,specularMap:ne,specularColorMap:Je,specularIntensityMap:ft,transmission:Pe,transmissionMap:I,thicknessMap:de,gradientMap:q,opaque:b.transparent===!1&&b.blending===ni&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ye,alphaHash:fe,combine:b.combine,mapUv:dt&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:$t&&v(b.lightMap.channel),bumpMapUv:nt&&v(b.bumpMap.channel),normalMapUv:st&&v(b.normalMap.channel),displacementMapUv:Oe&&v(b.displacementMap.channel),emissiveMapUv:xt&&v(b.emissiveMap.channel),metalnessMapUv:Ne&&v(b.metalnessMap.channel),roughnessMapUv:S&&v(b.roughnessMap.channel),anisotropyMapUv:ve&&v(b.anisotropyMap.channel),clearcoatMapUv:Ee&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:He&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(b.sheenRoughnessMap.channel),specularMapUv:ne&&v(b.specularMap.channel),specularColorMapUv:Je&&v(b.specularColorMap.channel),specularIntensityMapUv:ft&&v(b.specularIntensityMap.channel),transmissionMapUv:I&&v(b.transmissionMap.channel),thicknessMapUv:de&&v(b.thicknessMap.channel),alphaMapUv:K&&v(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(st||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!j.attributes.uv&&(dt||K),fog:!!$,useFog:b.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Se,skinning:V.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:je,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:dt&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===_t,decodeVideoTextureEmissive:xt&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===_t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Jt,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:qe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&b.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)y.push(A),y.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(w(y,b),E(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function E(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function M(b){let y=g[b.type],A;if(y){let G=wn[y];A=Pn.clone(G.uniforms)}else A=b.uniforms;return A}function O(b,y){let A;for(let G=0,V=h.length;G<V;G++){let $=h[G];if($.cacheKey===y){A=$,++A.usedTimes;break}}return A===void 0&&(A=new cg(i,y,b,r),h.push(A)),A}function R(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function C(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:O,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:D}}function dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Gc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wc(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function o(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||fg),n.length>1&&n.sort(f||Gc),s.length>1&&s.sort(f||Gc)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wc,i.set(n,[a])):s>=r.length?(a=new Wc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _g=0;function vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xg(i){let e=new mg,t=gg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Et,a=new Et;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,w=0,E=0,M=0,O=0,R=0,C=0;c.sort(vg);for(let b=0,y=c.length;b<y;b++){let A=c[b],G=A.color,V=A.intensity,$=A.distance,j=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=G.r*V,u+=G.g*V,f+=G.b*V;else if(A.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(A.sh.coefficients[X],V);C++}else if(A.isDirectionalLight){let X=e.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let ae=A.shadow,W=t.get(A);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=j,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=X,p++}else if(A.isSpotLight){let X=e.get(A);X.position.setFromMatrixPosition(A.matrixWorld),X.color.copy(G).multiplyScalar(V),X.distance=$,X.coneCos=Math.cos(A.angle),X.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),X.decay=A.decay,n.spot[v]=X;let ae=A.shadow;if(A.map&&(n.spotLightMap[O]=A.map,O++,ae.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=ae.matrix,A.castShadow){let W=t.get(A);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=j,M++}v++}else if(A.isRectAreaLight){let X=e.get(A);X.color.copy(G).multiplyScalar(V),X.halfWidth.set(A.width*.5,0,0),X.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=X,m++}else if(A.isPointLight){let X=e.get(A);if(X.color.copy(A.color).multiplyScalar(A.intensity),X.distance=A.distance,X.decay=A.decay,A.castShadow){let ae=A.shadow,W=t.get(A);W.shadowIntensity=ae.intensity,W.shadowBias=ae.bias,W.shadowNormalBias=ae.normalBias,W.shadowRadius=ae.radius,W.shadowMapSize=ae.mapSize,W.shadowCameraNear=ae.camera.near,W.shadowCameraFar=ae.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=j,n.pointShadowMatrix[g]=A.shadow.matrix,E++}n.point[g]=X,g++}else if(A.isHemisphereLight){let X=e.get(A);X.skyColor.copy(A.color).multiplyScalar(V),X.groundColor.copy(A.groundColor).multiplyScalar(V),n.hemi[d]=X,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==m||D.hemiLength!==d||D.numDirectionalShadows!==w||D.numPointShadows!==E||D.numSpotShadows!==M||D.numSpotMaps!==O||D.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=p,D.pointLength=g,D.spotLength=v,D.rectAreaLength=m,D.hemiLength=d,D.numDirectionalShadows=w,D.numPointShadows=E,D.numSpotShadows=M,D.numSpotMaps=O,D.numLightProbes=C,n.version=_g++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let E=c[d];if(E.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let M=n.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Xc(i){let e=new xg(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xc(i),e.set(s,[o])):r>=a.length?(o=new Xc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jo=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qo=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Sg(i,e,t){let n=new Br,s=new Ze,r=new Ze,a=new At,o=new jo({depthPacking:du}),l=new Qo,c={},h=t.maxTextureSize,u={[Cn]:Xt,[Xt]:Cn,[Jt]:Jt},f=new Rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let d=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),G=i.state;G.setBlending(An),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let V=d!==kn&&this.type===kn,$=d===kn&&this.type!==kn;for(let j=0,X=R.length;j<X;j++){let ae=R[j],W=ae.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||V===!0||$===!0){let Le=this.type!==kn?{minFilter:yn,magFilter:yn}:{};W.map!==null&&W.map.dispose(),W.map=new Dt(s.x,s.y,Le),W.map.texture.name=ae.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let le=W.getViewportCount();for(let Le=0;Le<le;Le++){let je=W.getViewport(Le);a.set(r.x*je.x,r.y*je.y,r.x*je.z,r.y*je.w),G.viewport(a),W.updateMatrices(ae,Le),n=W.getFrustum(),M(C,D,W.camera,ae,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&w(W,D),W.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,A)};function w(R,C){let D=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Dt(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,p,v,null)}function E(R,C,D,b){let y=null,A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=y.uuid,V=C.uuid,$=c[G];$===void 0&&($={},c[G]=$);let j=$[V];j===void 0&&(j=y.clone(),$[V]=j,C.addEventListener("dispose",O)),y=j}if(y.visible=C.visible,y.wireframe=C.wireframe,b===kn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:u[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let G=i.properties.get(y);G.light=D}return y}function M(R,C,D,b,y){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===kn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);let V=e.update(R),$=R.material;if(Array.isArray($)){let j=V.groups;for(let X=0,ae=j.length;X<ae;X++){let W=j[X],he=$[W.materialIndex];if(he&&he.visible){let le=E(R,he,b,y);R.onBeforeShadow(i,R,C,D,V,le,W),i.renderBufferDirect(D,null,V,le,R,W),R.onAfterShadow(i,R,C,D,V,le,W)}}}else if($.visible){let j=E(R,$,b,y);R.onBeforeShadow(i,R,C,D,V,j,null),i.renderBufferDirect(D,null,V,j,R,null),R.onAfterShadow(i,R,C,D,V,j,null)}}let G=R.children;for(let V=0,$=G.length;V<$;V++)M(G[V],C,D,b,y)}function O(R){R.target.removeEventListener("dispose",O);for(let D in c){let b=c[D],y=R.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Eg={[io]:so,[ro]:lo,[ao]:co,[ts]:oo,[so]:io,[lo]:ro,[co]:ao,[oo]:ts};function wg(i,e){function t(){let I=!1,de=new At,q=null,K=new At(0,0,0,0);return{setMask:function(ye){q!==ye&&!I&&(i.colorMask(ye,ye,ye,ye),q=ye)},setLocked:function(ye){I=ye},setClear:function(ye,fe,qe,wt,Pt){Pt===!0&&(ye*=wt,fe*=wt,qe*=wt),de.set(ye,fe,qe,wt),K.equals(de)===!1&&(i.clearColor(ye,fe,qe,wt),K.copy(de))},reset:function(){I=!1,q=null,K.set(-1,0,0,0)}}}function n(){let I=!1,de=!1,q=null,K=null,ye=null;return{setReversed:function(fe){if(de!==fe){let qe=e.get("EXT_clip_control");de?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);let wt=ye;ye=null,this.setClear(wt)}de=fe},getReversed:function(){return de},setTest:function(fe){fe?ce(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(fe){q!==fe&&!I&&(i.depthMask(fe),q=fe)},setFunc:function(fe){if(de&&(fe=Eg[fe]),K!==fe){switch(fe){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=fe}},setLocked:function(fe){I=fe},setClear:function(fe){ye!==fe&&(de&&(fe=1-fe),i.clearDepth(fe),ye=fe)},reset:function(){I=!1,q=null,K=null,ye=null,de=!1}}}function s(){let I=!1,de=null,q=null,K=null,ye=null,fe=null,qe=null,wt=null,Pt=null;return{setTest:function(ut){I||(ut?ce(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ut){de!==ut&&!I&&(i.stencilMask(ut),de=ut)},setFunc:function(ut,Vt,en){(q!==ut||K!==Vt||ye!==en)&&(i.stencilFunc(ut,Vt,en),q=ut,K=Vt,ye=en)},setOp:function(ut,Vt,en){(fe!==ut||qe!==Vt||wt!==en)&&(i.stencilOp(ut,Vt,en),fe=ut,qe=Vt,wt=en)},setLocked:function(ut){I=ut},setClear:function(ut){Pt!==ut&&(i.clearStencil(ut),Pt=ut)},reset:function(){I=!1,de=null,q=null,K=null,ye=null,fe=null,qe=null,wt=null,Pt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,E=null,M=null,O=null,R=null,C=new ke(0,0,0),D=0,b=!1,y=null,A=null,G=null,V=null,$=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=ae>=1):W.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=ae>=2);let he=null,le={},Le=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ht=new At().fromArray(Le),Y=new At().fromArray(je);function oe(I,de,q,K){let ye=new Uint8Array(4),fe=i.createTexture();i.bindTexture(I,fe),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<q;qe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(de+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return fe}let Ae={};Ae[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(ts),nt(!1),st($l),ce(i.CULL_FACE),N(An);function ce(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Se(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Xe(I,de){return u[I]!==de?(i.bindFramebuffer(I,de),u[I]=de,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Qe(I,de){let q=p,K=!1;if(I){q=f.get(de),q===void 0&&(q=[],f.set(de,q));let ye=I.textures;if(q.length!==ye.length||q[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,qe=ye.length;fe<qe;fe++)q[fe]=i.COLOR_ATTACHMENT0+fe;q.length=ye.length,K=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,K=!0);K&&i.drawBuffers(q)}function dt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}let it={[vi]:i.FUNC_ADD,[Wh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};it[qh]=i.MIN,it[$h]=i.MAX;let Ct={[Yh]:i.ZERO,[Zh]:i.ONE,[Jh]:i.SRC_COLOR,[to]:i.SRC_ALPHA,[nu]:i.SRC_ALPHA_SATURATE,[eu]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Kh]:i.ONE_MINUS_SRC_COLOR,[no]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[Qh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[su]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function N(I,de,q,K,ye,fe,qe,wt,Pt,ut){if(I===An){v===!0&&(Se(i.BLEND),v=!1);return}if(v===!1&&(ce(i.BLEND),v=!0),I!==Gh){if(I!==m||ut!==b){if((d!==vi||M!==vi)&&(i.blendEquation(i.FUNC_ADD),d=vi,M=vi),ut)switch(I){case ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,O=null,R=null,C.set(0,0,0),D=0,m=I,b=ut}return}ye=ye||de,fe=fe||q,qe=qe||K,(de!==d||ye!==M)&&(i.blendEquationSeparate(it[de],it[ye]),d=de,M=ye),(q!==w||K!==E||fe!==O||qe!==R)&&(i.blendFuncSeparate(Ct[q],Ct[K],Ct[fe],Ct[qe]),w=q,E=K,O=fe,R=qe),(wt.equals(C)===!1||Pt!==D)&&(i.blendColor(wt.r,wt.g,wt.b,Pt),C.copy(wt),D=Pt),m=I,b=!1}function $t(I,de){I.side===Jt?Se(i.CULL_FACE):ce(i.CULL_FACE);let q=I.side===Xt;de&&(q=!q),nt(q),I.blending===ni&&I.transparent===!1?N(An):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),xt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(I){y!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),y=I)}function st(I){I!==zh?(ce(i.CULL_FACE),I!==A&&(I===$l?i.cullFace(i.BACK):I===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),A=I}function Oe(I){I!==G&&(X&&i.lineWidth(I),G=I)}function xt(I,de,q){I?(ce(i.POLYGON_OFFSET_FILL),(V!==de||$!==q)&&(i.polygonOffset(de,q),V=de,$=q)):Se(i.POLYGON_OFFSET_FILL)}function Ne(I){I?ce(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function S(I){I===void 0&&(I=i.TEXTURE0+j-1),he!==I&&(i.activeTexture(I),he=I)}function _(I,de,q){q===void 0&&(he===null?q=i.TEXTURE0+j-1:q=he);let K=le[q];K===void 0&&(K={type:void 0,texture:void 0},le[q]=K),(K.type!==I||K.texture!==de)&&(he!==q&&(i.activeTexture(q),he=q),i.bindTexture(I,de||Ae[I]),K.type=I,K.texture=de)}function B(){let I=le[he];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ve(I){ht.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ht.copy(I))}function Me(I){Y.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function ne(I,de){let q=c.get(de);q===void 0&&(q=new WeakMap,c.set(de,q));let K=q.get(I);K===void 0&&(K=i.getUniformBlockIndex(de,I.name),q.set(I,K))}function Je(I,de){let K=c.get(de).get(I);l.get(de)!==K&&(i.uniformBlockBinding(de,K,I.__bindingPointIndex),l.set(de,K))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},he=null,le={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,w=null,E=null,M=null,O=null,R=null,C=new ke(0,0,0),D=0,b=!1,y=null,A=null,G=null,V=null,$=null,ht.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Se,bindFramebuffer:Xe,drawBuffers:Qe,useProgram:dt,setBlending:N,setMaterial:$t,setFlipSided:nt,setCullFace:st,setLineWidth:Oe,setPolygonOffset:xt,setScissorTest:Ne,activeTexture:S,bindTexture:_,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:be,texImage3D:Fe,updateUBOMapping:ne,uniformBlockBinding:Je,texStorage2D:He,texStorage3D:ie,texSubImage2D:Z,texSubImage3D:Pe,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Ve,viewport:Me,reset:ft}}function qc(i,e,t,n){let s=Tg(n);switch(t){case oh:return i*e;case ch:return i*e;case hh:return i*e*2;case uh:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case dh:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case lh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ar:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mo:case _o:return Math.max(i,16)*Math.max(e,8)/4;case po:case go:return Math.max(i,8)*Math.max(e,8)/2;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rr:case No:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fh:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(i){switch(i){case Gn:case sh:return{byteLength:1,components:1};case Ds:case rh:case Qt:return{byteLength:2,components:1};case Sl:case El:return{byteLength:2,components:4};case Ei:case bl:case zn:return{byteLength:4,components:1};case ah:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ag(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,_){return p?new OffscreenCanvas(S,_):Ns("canvas")}function v(S,_,B){let J=1,ee=Ne(S);if((ee.width>B||ee.height>B)&&(J=B/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Z=Math.floor(J*ee.width),Pe=Math.floor(J*ee.height);u===void 0&&(u=g(Z,Pe));let ve=_?g(Z,Pe):u;return ve.width=Z,ve.height=Pe,ve.getContext("2d").drawImage(S,0,0,Z,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Pe+")."),ve}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),S;return S}function m(S){return S.generateMipmaps}function d(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(S,_,B,J,ee=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Z=_;if(_===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),_===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){let Pe=ee?Qr:ct.getTransfer(J);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=Pe===_t?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(S,_){let B;return S?_===null||_===Ei||_===ss?B=i.DEPTH24_STENCIL8:_===zn?B=i.DEPTH32F_STENCIL8:_===Ds&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ei||_===ss?B=i.DEPTH_COMPONENT24:_===zn?B=i.DEPTH_COMPONENT32F:_===Ds&&(B=i.DEPTH_COMPONENT16),B}function O(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==yn&&S.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){let _=S.target;_.removeEventListener("dispose",R),D(_),_.isVideoTexture&&h.delete(_)}function C(S){let _=S.target;_.removeEventListener("dispose",C),y(_)}function D(S){let _=n.get(S);if(_.__webglInit===void 0)return;let B=S.source,J=f.get(B);if(J){let ee=J[_.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&b(S),Object.keys(J).length===0&&f.delete(B)}n.remove(S)}function b(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let B=S.source,J=f.get(B);delete J[_.__cacheKey],a.memory.textures--}function y(S){let _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ee=0;ee<_.__webglFramebuffer[J].length;ee++)i.deleteFramebuffer(_.__webglFramebuffer[J][ee]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let B=S.textures;for(let J=0,ee=B.length;J<ee;J++){let Z=n.get(B[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(S)}let A=0;function G(){A=0}function V(){let S=A;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),A+=1,S}function $(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function j(S,_){let B=n.get(S);if(S.isVideoTexture&&Oe(S),S.isRenderTargetTexture===!1&&S.version>0&&B.__version!==S.version){let J=S.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,S,_);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function X(S,_){let B=n.get(S);if(S.version>0&&B.__version!==S.version){Y(B,S,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function ae(S,_){let B=n.get(S);if(S.version>0&&B.__version!==S.version){Y(B,S,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function W(S,_){let B=n.get(S);if(S.version>0&&B.__version!==S.version){oe(B,S,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let he={[Si]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},le={[yn]:i.NEAREST,[hu]:i.NEAREST_MIPMAP_NEAREST,[er]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Le={[mu]:i.NEVER,[Mu]:i.ALWAYS,[gu]:i.LESS,[ph]:i.LEQUAL,[_u]:i.EQUAL,[yu]:i.GEQUAL,[vu]:i.GREATER,[xu]:i.NOTEQUAL};function je(S,_){if(_.type===zn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===Sa||_.magFilter===er||_.magFilter===bi||_.minFilter===dn||_.minFilter===Sa||_.minFilter===er||_.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,he[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,he[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,he[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,le[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,le[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,Le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===yn||_.minFilter!==er&&_.minFilter!==bi||_.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ht(S,_){let B=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));let J=_.source,ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));let Z=$(_);if(Z!==S.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[Z].usedTimes++;let Pe=ee[S.__cacheKey];Pe!==void 0&&(ee[S.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(_)),S.__cacheKey=Z,S.__webglTexture=ee[Z].texture}return B}function Y(S,_,B){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let ee=ht(S,_),Z=_.source;t.bindTexture(J,S.__webglTexture,i.TEXTURE0+B);let Pe=n.get(Z);if(Z.version!==Pe.__version||ee===!0){t.activeTexture(i.TEXTURE0+B);let ve=ct.getPrimaries(ct.workingColorSpace),Ee=_.colorSpace===ti?null:ct.getPrimaries(_.colorSpace),He=_.colorSpace===ti||ve===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ie=v(_.image,!1,s.maxTextureSize);ie=xt(_,ie);let be=r.convert(_.format,_.colorSpace),Fe=r.convert(_.type),Ve=E(_.internalFormat,be,Fe,_.colorSpace,_.isVideoTexture);je(J,_);let Me,ne=_.mipmaps,Je=_.isVideoTexture!==!0,ft=Pe.__version===void 0||ee===!0,I=Z.dataReady,de=O(_,ie);if(_.isDepthTexture)Ve=M(_.format===rs,_.type),ft&&(Je?t.texStorage2D(i.TEXTURE_2D,1,Ve,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,be,Fe,null));else if(_.isDataTexture)if(ne.length>0){Je&&ft&&t.texStorage2D(i.TEXTURE_2D,de,Ve,ne[0].width,ne[0].height);for(let q=0,K=ne.length;q<K;q++)Me=ne[q],Je?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Me.width,Me.height,be,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Me.width,Me.height,0,be,Fe,Me.data);_.generateMipmaps=!1}else Je?(ft&&t.texStorage2D(i.TEXTURE_2D,de,Ve,ie.width,ie.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,be,Fe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,ie.width,ie.height,0,be,Fe,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Je&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ve,ne[0].width,ne[0].height,ie.depth);for(let q=0,K=ne.length;q<K;q++)if(Me=ne[q],_.format!==xn)if(be!==null)if(Je){if(I)if(_.layerUpdates.size>0){let ye=qc(Me.width,Me.height,_.format,_.type);for(let fe of _.layerUpdates){let qe=Me.data.subarray(fe*ye/Me.data.BYTES_PER_ELEMENT,(fe+1)*ye/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,fe,Me.width,Me.height,1,be,qe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ie.depth,be,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Me.width,Me.height,ie.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ie.depth,be,Fe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,Ve,Me.width,Me.height,ie.depth,0,be,Fe,Me.data)}else{Je&&ft&&t.texStorage2D(i.TEXTURE_2D,de,Ve,ne[0].width,ne[0].height);for(let q=0,K=ne.length;q<K;q++)Me=ne[q],_.format!==xn?be!==null?Je?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,Me.width,Me.height,be,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,q,Ve,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Me.width,Me.height,be,Fe,Me.data):t.texImage2D(i.TEXTURE_2D,q,Ve,Me.width,Me.height,0,be,Fe,Me.data)}else if(_.isDataArrayTexture)if(Je){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Ve,ie.width,ie.height,ie.depth),I)if(_.layerUpdates.size>0){let q=qc(ie.width,ie.height,_.format,_.type);for(let K of _.layerUpdates){let ye=ie.data.subarray(K*q/ie.data.BYTES_PER_ELEMENT,(K+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,be,Fe,ye)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,be,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,ie.width,ie.height,ie.depth,0,be,Fe,ie.data);else if(_.isData3DTexture)Je?(ft&&t.texStorage3D(i.TEXTURE_3D,de,Ve,ie.width,ie.height,ie.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,be,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,ie.width,ie.height,ie.depth,0,be,Fe,ie.data);else if(_.isFramebufferTexture){if(ft)if(Je)t.texStorage2D(i.TEXTURE_2D,de,Ve,ie.width,ie.height);else{let q=ie.width,K=ie.height;for(let ye=0;ye<de;ye++)t.texImage2D(i.TEXTURE_2D,ye,Ve,q,K,0,be,Fe,null),q>>=1,K>>=1}}else if(ne.length>0){if(Je&&ft){let q=Ne(ne[0]);t.texStorage2D(i.TEXTURE_2D,de,Ve,q.width,q.height)}for(let q=0,K=ne.length;q<K;q++)Me=ne[q],Je?I&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,be,Fe,Me):t.texImage2D(i.TEXTURE_2D,q,Ve,be,Fe,Me);_.generateMipmaps=!1}else if(Je){if(ft){let q=Ne(ie);t.texStorage2D(i.TEXTURE_2D,de,Ve,q.width,q.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,Ve,be,Fe,ie);m(_)&&d(J),Pe.__version=Z.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function oe(S,_,B){if(_.image.length!==6)return;let J=ht(S,_),ee=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+B);let Z=n.get(ee);if(ee.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let Pe=ct.getPrimaries(ct.workingColorSpace),ve=_.colorSpace===ti?null:ct.getPrimaries(_.colorSpace),Ee=_.colorSpace===ti||Pe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let He=_.isCompressedTexture||_.image[0].isCompressedTexture,ie=_.image[0]&&_.image[0].isDataTexture,be=[];for(let K=0;K<6;K++)!He&&!ie?be[K]=v(_.image[K],!0,s.maxCubemapSize):be[K]=ie?_.image[K].image:_.image[K],be[K]=xt(_,be[K]);let Fe=be[0],Ve=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),ne=E(_.internalFormat,Ve,Me,_.colorSpace),Je=_.isVideoTexture!==!0,ft=Z.__version===void 0||J===!0,I=ee.dataReady,de=O(_,Fe);je(i.TEXTURE_CUBE_MAP,_);let q;if(He){Je&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,ne,Fe.width,Fe.height);for(let K=0;K<6;K++){q=be[K].mipmaps;for(let ye=0;ye<q.length;ye++){let fe=q[ye];_.format!==xn?Ve!==null?Je?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,fe.width,fe.height,Ve,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ne,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,fe.width,fe.height,Ve,Me,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ne,fe.width,fe.height,0,Ve,Me,fe.data)}}}else{if(q=_.mipmaps,Je&&ft){q.length>0&&de++;let K=Ne(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,ne,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Je?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,be[K].width,be[K].height,Ve,Me,be[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ne,be[K].width,be[K].height,0,Ve,Me,be[K].data);for(let ye=0;ye<q.length;ye++){let qe=q[ye].image[K].image;Je?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,qe.width,qe.height,Ve,Me,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ne,qe.width,qe.height,0,Ve,Me,qe.data)}}else{Je?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ve,Me,be[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ne,Ve,Me,be[K]);for(let ye=0;ye<q.length;ye++){let fe=q[ye];Je?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,Ve,Me,fe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ne,Ve,Me,fe.image[K])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),Z.__version=ee.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Ae(S,_,B,J,ee,Z){let Pe=r.convert(B.format,B.colorSpace),ve=r.convert(B.type),Ee=E(B.internalFormat,Pe,ve,B.colorSpace),He=n.get(_),ie=n.get(B);if(ie.__renderTarget=_,!He.__hasExternalTextures){let be=Math.max(1,_.width>>Z),Fe=Math.max(1,_.height>>Z);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,Ee,be,Fe,_.depth,0,Pe,ve,null):t.texImage2D(ee,Z,Ee,be,Fe,0,Pe,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,ee,ie.__webglTexture,0,nt(_)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,ee,ie.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(S,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let J=_.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Z=M(_.stencilBuffer,ee),Pe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=nt(_);st(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,Z,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,S)}else{let J=_.textures;for(let ee=0;ee<J.length;ee++){let Z=J[ee],Pe=r.convert(Z.format,Z.colorSpace),ve=r.convert(Z.type),Ee=E(Z.internalFormat,Pe,ve,Z.colorSpace),He=nt(_);B&&st(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Ee,_.width,_.height):st(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,Ee,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let ee=J.__webglTexture,Z=nt(_);if(_.depthTexture.format===ji)st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(_.depthTexture.format===rs)st(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Xe(S){let _=n.get(S),B=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let J=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let ee=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),_.__depthDisposeCallback=ee}_.__boundDepthTexture=J}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Se(_.__webglFramebuffer,S)}else if(B){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),ce(_.__webglDepthbuffer[J],S,!1);else{let ee=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ce(_.__webglDepthbuffer,S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(S,_,B){let J=n.get(S);_!==void 0&&Ae(J.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Xe(S)}function dt(S){let _=S.texture,B=n.get(S),J=n.get(_);S.addEventListener("dispose",C);let ee=S.textures,Z=S.isWebGLCubeRenderTarget===!0,Pe=ee.length>1;if(Pe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<_.mipmaps.length;Ee++)B.__webglFramebuffer[ve][Ee]=i.createFramebuffer()}else B.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){B.__webglFramebuffer=[];for(let ve=0;ve<_.mipmaps.length;ve++)B.__webglFramebuffer[ve]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ve=0,Ee=ee.length;ve<Ee;ve++){let He=n.get(ee[ve]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&st(S)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ve=0;ve<ee.length;ve++){let Ee=ee[ve];B.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ve]);let He=r.convert(Ee.format,Ee.colorSpace),ie=r.convert(Ee.type),be=E(Ee.internalFormat,He,ie,Ee.colorSpace,S.isXRRenderTarget===!0),Fe=nt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,be,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,B.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(B.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),je(i.TEXTURE_CUBE_MAP,_);for(let ve=0;ve<6;ve++)if(_.mipmaps&&_.mipmaps.length>0)for(let Ee=0;Ee<_.mipmaps.length;Ee++)Ae(B.__webglFramebuffer[ve][Ee],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else Ae(B.__webglFramebuffer[ve],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,Ee=ee.length;ve<Ee;ve++){let He=ee[ve],ie=n.get(He);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),je(i.TEXTURE_2D,He),Ae(B.__webglFramebuffer,S,He,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(He)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ve=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,J.__webglTexture),je(ve,_),_.mipmaps&&_.mipmaps.length>0)for(let Ee=0;Ee<_.mipmaps.length;Ee++)Ae(B.__webglFramebuffer[Ee],S,_,i.COLOR_ATTACHMENT0,ve,Ee);else Ae(B.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,ve,0);m(_)&&d(ve),t.unbindTexture()}S.depthBuffer&&Xe(S)}function it(S){let _=S.textures;for(let B=0,J=_.length;B<J;B++){let ee=_[B];if(m(ee)){let Z=w(S),Pe=n.get(ee).__webglTexture;t.bindTexture(Z,Pe),d(Z),t.unbindTexture()}}}let Ct=[],N=[];function $t(S){if(S.samples>0){if(st(S)===!1){let _=S.textures,B=S.width,J=S.height,ee=i.COLOR_BUFFER_BIT,Z=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(S),ve=_.length>1;if(ve)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let He=n.get(_[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,ee,i.NEAREST),l===!0&&(Ct.length=0,N.length=0,Ct.push(i.COLOR_ATTACHMENT0+Ee),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Ct.push(Z),N.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ee]);let He=n.get(_[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function nt(S){return Math.min(s.maxSamples,S.samples)}function st(S){let _=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Oe(S){let _=a.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function xt(S,_){let B=S.colorSpace,J=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||B!==us&&B!==ti&&(ct.getTransfer(B)===_t?(J!==xn||ee!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),_}function Ne(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=X,this.setTexture3D=ae,this.setTextureCube=W,this.rebindTextures=Qe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=st}function Cg(i,e){function t(n,s=ti){let r,a=ct.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===El)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===bl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Qt)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===xn)return i.RGBA;if(n===ch)return i.LUMINANCE;if(n===hh)return i.LUMINANCE_ALPHA;if(n===ji)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===uh)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===dh)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Ar||n===Cr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mo||n===bo||n===So||n===Eo||n===wo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===Uo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===So)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Co)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===No||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===Oo||n===Bo||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var el=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new jt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Rt({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nl=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new tl,m=t.getContextAttributes(),d=null,w=null,E=[],M=[],O=new Ze,R=null,C=new kt;C.viewport=new At;let D=new kt;D.viewport=new At;let b=[C,D],y=new el,A=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Ls,E[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Ls,E[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Ls,E[Y]=oe),oe.getHandSpace()};function V(Y){let oe=M.indexOf(Y.inputSource);if(oe===-1)return;let Ae=E[oe];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,c||a),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<E.length;Y++){let oe=M[Y];oe!==null&&(M[Y]=null,E[Y].disconnect(oe))}A=null,G=null,v.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,w=null,ht.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Dt(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,Ae=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?rs:ji,Ae=m.stencil?ss:Ei);let Se={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Dt(f.textureWidth,f.textureHeight,{format:xn,type:Gn,depthTexture:new zr(f.textureWidth,f.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(Y){for(let oe=0;oe<Y.removed.length;oe++){let Ae=Y.removed[oe],ce=M.indexOf(Ae);ce>=0&&(M[ce]=null,E[ce].disconnect(Ae))}for(let oe=0;oe<Y.added.length;oe++){let Ae=Y.added[oe],ce=M.indexOf(Ae);if(ce===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=M.length){M.push(Ae),ce=Xe;break}else if(M[Xe]===null){M[Xe]=Ae,ce=Xe;break}if(ce===-1)break}let Se=E[ce];Se&&Se.connect(Ae)}}let X=new U,ae=new U;function W(Y,oe,Ae){X.setFromMatrixPosition(oe.matrixWorld),ae.setFromMatrixPosition(Ae.matrixWorld);let ce=X.distanceTo(ae),Se=oe.projectionMatrix.elements,Xe=Ae.projectionMatrix.elements,Qe=Se[14]/(Se[10]-1),dt=Se[14]/(Se[10]+1),it=(Se[9]+1)/Se[5],Ct=(Se[9]-1)/Se[5],N=(Se[8]-1)/Se[0],$t=(Xe[8]+1)/Xe[0],nt=Qe*N,st=Qe*$t,Oe=ce/(-N+$t),xt=Oe*-N;if(oe.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xt),Y.translateZ(Oe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ne=Qe+Oe,S=dt+Oe,_=nt-xt,B=st+(ce-xt),J=it*dt/S*Ne,ee=Ct*dt/S*Ne;Y.projectionMatrix.makePerspective(_,B,J,ee,Ne,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let oe=Y.near,Ae=Y.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Ae=v.depthFar)),y.near=D.near=C.near=oe,y.far=D.far=C.far=Ae,(A!==y.near||G!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,G=y.far),C.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;let ce=Y.parent,Se=y.cameras;he(y,ce);for(let Xe=0;Xe<Se.length;Xe++)he(Se[Xe],ce);Se.length===2?W(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),le(Y,y,ce)};function le(Y,oe,Ae){Ae===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Le=null;function je(Y,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){let Ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ce=!1;Ae.length!==y.cameras.length&&(y.cameras.length=0,ce=!0);for(let Xe=0;Xe<Ae.length;Xe++){let Qe=Ae[Xe],dt=null;if(p!==null)dt=p.getViewport(Qe);else{let Ct=u.getViewSubImage(f,Qe);dt=Ct.viewport,Xe===0&&(e.setRenderTargetTextures(w,Ct.colorTexture,f.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(w))}let it=b[Xe];it===void 0&&(it=new kt,it.layers.enable(Xe),it.viewport=new At,b[Xe]=it),it.matrix.fromArray(Qe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Qe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(dt.x,dt.y,dt.width,dt.height),Xe===0&&(y.matrix.copy(it.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ce===!0&&y.cameras.push(it)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Xe=u.getDepthInformation(Ae[0]);Xe&&Xe.isValid&&Xe.texture&&v.init(e,Xe,s.renderState)}}for(let Ae=0;Ae<E.length;Ae++){let ce=M[Ae],Se=E[Ae];ce!==null&&Se!==void 0&&Se.update(ce,oe,c||a)}Le&&Le(Y,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let ht=new vh;ht.setAnimationLoop(je),this.setAnimationLoop=function(Y){Le=Y},this.dispose=function(){}}},gi=new Wn,Lg=new Et;function Dg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,_h(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,E,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,w,E):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Xt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Xt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,M=w.envMapRotation;E&&(m.envMap.value=E,gi.copy(M),gi.x*=-1,gi.y*=-1,gi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(gi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,w,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=E*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ug(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){let M=E.program;n.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let O=E.program;n.updateUBOMapping(w,O);let R=e.render.frame;r[w.id]!==R&&(f(w),r[w.id]=R)}function h(w){let E=u();w.__bindingPointIndex=E;let M=i.createBuffer(),O=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let E=s[w.id],M=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,C=M.length;R<C;R++){let D=Array.isArray(M[R])?M[R]:[M[R]];for(let b=0,y=D.length;b<y;b++){let A=D[b];if(p(A,R,b,O)===!0){let G=A.__offset,V=Array.isArray(A.value)?A.value:[A.value],$=0;for(let j=0;j<V.length;j++){let X=V[j],ae=v(X);typeof X=="number"||typeof X=="boolean"?(A.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,G+$,A.__data)):X.isMatrix3?(A.__data[0]=X.elements[0],A.__data[1]=X.elements[1],A.__data[2]=X.elements[2],A.__data[3]=0,A.__data[4]=X.elements[3],A.__data[5]=X.elements[4],A.__data[6]=X.elements[5],A.__data[7]=0,A.__data[8]=X.elements[6],A.__data[9]=X.elements[7],A.__data[10]=X.elements[8],A.__data[11]=0):(X.toArray(A.__data,$),$+=ae.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,E,M,O){let R=w.value,C=E+"_"+M;if(O[C]===void 0)return typeof R=="number"||typeof R=="boolean"?O[C]=R:O[C]=R.clone(),!0;{let D=O[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return O[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(w){let E=w.uniforms,M=0,O=16;for(let C=0,D=E.length;C<D;C++){let b=Array.isArray(E[C])?E[C]:[E[C]];for(let y=0,A=b.length;y<A;y++){let G=b[y],V=Array.isArray(G.value)?G.value:[G.value];for(let $=0,j=V.length;$<j;$++){let X=V[$],ae=v(X),W=M%O,he=W%ae.boundary,le=W+he;M+=he,le!==0&&O-le<ae.storage&&(M+=O-le),G.__data=new Float32Array(ae.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=ae.storage}}}let R=M%O;return R>0&&(M+=O-R),w.__size=M,w.__cache={},this}function v(w){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){let E=w.target;E.removeEventListener("dispose",m);let M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Hr=class{constructor(e={}){let{canvas:t=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=ii,this.toneMappingExposure=1;let M=this,O=!1,R=0,C=0,D=null,b=-1,y=null,A=new At,G=new At,V=null,$=new ke(0),j=0,X=t.width,ae=t.height,W=1,he=null,le=null,Le=new At(0,0,X,ae),je=new At(0,0,X,ae),ht=!1,Y=new Br,oe=!1,Ae=!1,ce=new Et,Se=new Et,Xe=new U,Qe=new At,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function Ct(){return D===null?W:1}let N=n;function $t(x,P){return t.getContext(x,P)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ml}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",fe,!1),N===null){let P="webgl2";if(N=$t(P,x),N===null)throw $t(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let nt,st,Oe,xt,Ne,S,_,B,J,ee,Z,Pe,ve,Ee,He,ie,be,Fe,Ve,Me,ne,Je,ft,I;function de(){nt=new Jp(N),nt.init(),Je=new Cg(N,nt),st=new Wp(N,nt,e,Je),Oe=new wg(N,nt),st.reverseDepthBuffer&&f&&Oe.buffers.depth.setReversed(!0),xt=new Qp(N),Ne=new dg,S=new Ag(N,nt,Oe,Ne,st,Je,xt),_=new qp(M),B=new Zp(M),J=new rd(N),ft=new Vp(N,J),ee=new Kp(N,J,xt,ft),Z=new tm(N,ee,J,xt),Ve=new em(N,st,S),ie=new Xp(Ne),Pe=new ug(M,_,B,nt,st,ft,ie),ve=new Dg(M,Ne),Ee=new pg,He=new yg(nt),Fe=new Hp(M,_,B,Oe,Z,p,l),be=new Sg(M,Z,st),I=new Ug(N,xt,st,Oe),Me=new Gp(N,nt,xt),ne=new jp(N,nt,xt),xt.programs=Pe.programs,M.capabilities=st,M.extensions=nt,M.properties=Ne,M.renderLists=Ee,M.shadowMap=be,M.state=Oe,M.info=xt}de();let q=new nl(M,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let x=nt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=nt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(x){x!==void 0&&(W=x,this.setSize(X,ae,!1))},this.getSize=function(x){return x.set(X,ae)},this.setSize=function(x,P,z=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=x,ae=P,t.width=Math.floor(x*W),t.height=Math.floor(P*W),z===!0&&(t.style.width=x+"px",t.style.height=P+"px"),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(X*W,ae*W).floor()},this.setDrawingBufferSize=function(x,P,z){X=x,ae=P,W=z,t.width=Math.floor(x*z),t.height=Math.floor(P*z),this.setViewport(0,0,x,P)},this.getCurrentViewport=function(x){return x.copy(A)},this.getViewport=function(x){return x.copy(Le)},this.setViewport=function(x,P,z,k){x.isVector4?Le.set(x.x,x.y,x.z,x.w):Le.set(x,P,z,k),Oe.viewport(A.copy(Le).multiplyScalar(W).round())},this.getScissor=function(x){return x.copy(je)},this.setScissor=function(x,P,z,k){x.isVector4?je.set(x.x,x.y,x.z,x.w):je.set(x,P,z,k),Oe.scissor(G.copy(je).multiplyScalar(W).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(x){Oe.setScissorTest(ht=x)},this.setOpaqueSort=function(x){he=x},this.setTransparentSort=function(x){le=x},this.getClearColor=function(x){return x.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(x=!0,P=!0,z=!0){let k=0;if(x){let L=!1;if(D!==null){let re=D.texture.format;L=re===Al||re===Tl||re===wl}if(L){let re=D.texture.type,xe=re===Gn||re===Ei||re===Ds||re===ss||re===Sl||re===El,we=Fe.getClearColor(),Re=Fe.getClearAlpha(),Ge=we.r,$e=we.g,Te=we.b;xe?(g[0]=Ge,g[1]=$e,g[2]=Te,g[3]=Re,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Ge,v[1]=$e,v[2]=Te,v[3]=Re,N.clearBufferiv(N.COLOR,0,v))}else k|=N.COLOR_BUFFER_BIT}P&&(k|=N.DEPTH_BUFFER_BIT),z&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ee.dispose(),He.dispose(),Ne.dispose(),_.dispose(),B.dispose(),Z.dispose(),ft.dispose(),I.dispose(),Pe.dispose(),q.dispose(),q.removeEventListener("sessionstart",Di),q.removeEventListener("sessionend",Ui),Sn.stop()};function K(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let x=xt.autoReset,P=be.enabled,z=be.autoUpdate,k=be.needsUpdate,L=be.type;de(),xt.autoReset=x,be.enabled=P,be.autoUpdate=z,be.needsUpdate=k,be.type=L}function fe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function qe(x){let P=x.target;P.removeEventListener("dispose",qe),wt(P)}function wt(x){Pt(x),Ne.remove(x)}function Pt(x){let P=Ne.get(x).programs;P!==void 0&&(P.forEach(function(z){Pe.releaseProgram(z)}),x.isShaderMaterial&&Pe.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,z,k,L,re){P===null&&(P=dt);let xe=L.isMesh&&L.matrixWorld.determinant()<0,we=pe(x,P,z,k,L);Oe.setMaterial(k,xe);let Re=z.index,Ge=1;if(k.wireframe===!0){if(Re=ee.getWireframeAttribute(z),Re===void 0)return;Ge=2}let $e=z.drawRange,Te=z.attributes.position,lt=$e.start*Ge,pt=($e.start+$e.count)*Ge;re!==null&&(lt=Math.max(lt,re.start*Ge),pt=Math.min(pt,(re.start+re.count)*Ge)),Re!==null?(lt=Math.max(lt,0),pt=Math.min(pt,Re.count)):Te!=null&&(lt=Math.max(lt,0),pt=Math.min(pt,Te.count));let Mt=pt-lt;if(Mt<0||Mt===1/0)return;ft.setup(L,k,we,z,Re);let mt,ot=Me;if(Re!==null&&(mt=J.get(Re),ot=ne,ot.setIndex(mt)),L.isMesh)k.wireframe===!0?(Oe.setLineWidth(k.wireframeLinewidth*Ct()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(L.isLine){let Ce=k.linewidth;Ce===void 0&&(Ce=1),Oe.setLineWidth(Ce*Ct()),L.isLineSegments?ot.setMode(N.LINES):L.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else L.isPoints?ot.setMode(N.POINTS):L.isSprite&&ot.setMode(N.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)ot.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ot.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ce=L._multiDrawStarts,Dn=L._multiDrawCounts,gt=L._multiDrawCount,pn=Re?J.get(Re).bytesPerElement:1,Ni=Ne.get(k).currentProgram.getUniforms();for(let an=0;an<gt;an++)Ni.setValue(N,"_gl_DrawID",an),ot.render(Ce[an]/pn,Dn[an])}else if(L.isInstancedMesh)ot.renderInstances(lt,Mt,L.count);else if(z.isInstancedBufferGeometry){let Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Dn=Math.min(z.instanceCount,Ce);ot.renderInstances(lt,Mt,Dn)}else ot.render(lt,Mt)};function ut(x,P,z){x.transparent===!0&&x.side===Jt&&x.forceSinglePass===!1?(x.side=Xt,x.needsUpdate=!0,me(x,P,z),x.side=Cn,x.needsUpdate=!0,me(x,P,z),x.side=Jt):me(x,P,z)}this.compile=function(x,P,z=null){z===null&&(z=x),d=He.get(z),d.init(P),E.push(d),z.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),x!==z&&x.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),d.setupLights();let k=new Set;return x.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let re=L.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let we=re[xe];ut(we,z,L),k.add(we)}else ut(re,z,L),k.add(re)}),E.pop(),d=null,k},this.compileAsync=function(x,P,z=null){let k=this.compile(x,P,z);return new Promise(L=>{function re(){if(k.forEach(function(xe){Ne.get(xe).currentProgram.isReady()&&k.delete(xe)}),k.size===0){L(x);return}setTimeout(re,10)}nt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Vt=null;function en(x){Vt&&Vt(x)}function Di(){Sn.stop()}function Ui(){Sn.start()}let Sn=new vh;Sn.setAnimationLoop(en),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(x){Vt=x,q.setAnimationLoop(x),x===null?Sn.stop():Sn.start()},q.addEventListener("sessionstart",Di),q.addEventListener("sessionend",Ui),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(P),P=q.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,P,D),d=He.get(x,E.length),d.init(P),E.push(d),Se.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Y.setFromProjectionMatrix(Se),Ae=this.localClippingEnabled,oe=ie.init(this.clippingPlanes,Ae),m=Ee.get(x,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){let re=M.xr.getDepthSensingMesh();re!==null&&T(re,P,-1/0,M.sortObjects)}T(x,P,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(he,le),it=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,it&&Fe.addToRenderList(m,x),this.info.render.frame++,oe===!0&&ie.beginShadows();let z=d.state.shadowsArray;be.render(z,x,P),oe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,L=m.transmissive;if(d.setupLights(),P.isArrayCamera){let re=P.cameras;if(L.length>0)for(let xe=0,we=re.length;xe<we;xe++){let Re=re[xe];H(k,L,x,Re)}it&&Fe.render(x);for(let xe=0,we=re.length;xe<we;xe++){let Re=re[xe];F(m,x,Re,Re.viewport)}}else L.length>0&&H(k,L,x,P),it&&Fe.render(x),F(m,x,P);D!==null&&(S.updateMultisampleRenderTarget(D),S.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(M,x,P),ft.resetDefaultState(),b=-1,y=null,E.pop(),E.length>0?(d=E[E.length-1],oe===!0&&ie.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function T(x,P,z,k){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)z=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Y.intersectsSprite(x)){k&&Qe.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Se);let xe=Z.update(x),we=x.material;we.visible&&m.push(x,xe,we,z,Qe.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Y.intersectsObject(x))){let xe=Z.update(x),we=x.material;if(k&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Qe.copy(x.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Qe.copy(xe.boundingSphere.center)),Qe.applyMatrix4(x.matrixWorld).applyMatrix4(Se)),Array.isArray(we)){let Re=xe.groups;for(let Ge=0,$e=Re.length;Ge<$e;Ge++){let Te=Re[Ge],lt=we[Te.materialIndex];lt&&lt.visible&&m.push(x,xe,lt,z,Qe.z,Te)}}else we.visible&&m.push(x,xe,we,z,Qe.z,null)}}let re=x.children;for(let xe=0,we=re.length;xe<we;xe++)T(re[xe],P,z,k)}function F(x,P,z,k){let L=x.opaque,re=x.transmissive,xe=x.transparent;d.setupLightsView(z),oe===!0&&ie.setGlobalState(M.clippingPlanes,z),k&&Oe.viewport(A.copy(k)),L.length>0&&Q(L,P,z),re.length>0&&Q(re,P,z),xe.length>0&&Q(xe,P,z),Oe.buffers.depth.setTest(!0),Oe.buffers.depth.setMask(!0),Oe.buffers.color.setMask(!0),Oe.setPolygonOffset(!1)}function H(x,P,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[k.id]===void 0&&(d.state.transmissionRenderTarget[k.id]=new Dt(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Qt:Gn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let re=d.state.transmissionRenderTarget[k.id],xe=k.viewport||A;re.setSize(xe.z,xe.w);let we=M.getRenderTarget();M.setRenderTarget(re),M.getClearColor($),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),it&&Fe.render(z);let Re=M.toneMapping;M.toneMapping=ii;let Ge=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),d.setupLightsView(k),oe===!0&&ie.setGlobalState(M.clippingPlanes,k),Q(x,z,k),S.updateMultisampleRenderTarget(re),S.updateRenderTargetMipmap(re),nt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Te=0,lt=P.length;Te<lt;Te++){let pt=P[Te],Mt=pt.object,mt=pt.geometry,ot=pt.material,Ce=pt.group;if(ot.side===Jt&&Mt.layers.test(k.layers)){let Dn=ot.side;ot.side=Xt,ot.needsUpdate=!0,se(Mt,z,k,mt,ot,Ce),ot.side=Dn,ot.needsUpdate=!0,$e=!0}}$e===!0&&(S.updateMultisampleRenderTarget(re),S.updateRenderTargetMipmap(re))}M.setRenderTarget(we),M.setClearColor($,j),Ge!==void 0&&(k.viewport=Ge),M.toneMapping=Re}function Q(x,P,z){let k=P.isScene===!0?P.overrideMaterial:null;for(let L=0,re=x.length;L<re;L++){let xe=x[L],we=xe.object,Re=xe.geometry,Ge=k===null?xe.material:k,$e=xe.group;we.layers.test(z.layers)&&se(we,P,z,Re,Ge,$e)}}function se(x,P,z,k,L,re){x.onBeforeRender(M,P,z,k,L,re),x.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),L.onBeforeRender(M,P,z,k,x,re),L.transparent===!0&&L.side===Jt&&L.forceSinglePass===!1?(L.side=Xt,L.needsUpdate=!0,M.renderBufferDirect(z,P,k,L,x,re),L.side=Cn,L.needsUpdate=!0,M.renderBufferDirect(z,P,k,L,x,re),L.side=Jt):M.renderBufferDirect(z,P,k,L,x,re),x.onAfterRender(M,P,z,k,L,re)}function me(x,P,z){P.isScene!==!0&&(P=dt);let k=Ne.get(x),L=d.state.lights,re=d.state.shadowsArray,xe=L.state.version,we=Pe.getParameters(x,L.state,re,P,z),Re=Pe.getProgramCacheKey(we),Ge=k.programs;k.environment=x.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(x.isMeshStandardMaterial?B:_).get(x.envMap||k.environment),k.envMapRotation=k.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Ge===void 0&&(x.addEventListener("dispose",qe),Ge=new Map,k.programs=Ge);let $e=Ge.get(Re);if($e!==void 0){if(k.currentProgram===$e&&k.lightsStateVersion===xe)return rt(x,we),$e}else we.uniforms=Pe.getUniforms(x),x.onBeforeCompile(we,M),$e=Pe.acquireProgram(we,Re),Ge.set(Re,$e),k.uniforms=we.uniforms;let Te=k.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Te.clippingPlanes=ie.uniform),rt(x,we),k.needsLights=at(x),k.lightsStateVersion=xe,k.needsLights&&(Te.ambientLightColor.value=L.state.ambient,Te.lightProbe.value=L.state.probe,Te.directionalLights.value=L.state.directional,Te.directionalLightShadows.value=L.state.directionalShadow,Te.spotLights.value=L.state.spot,Te.spotLightShadows.value=L.state.spotShadow,Te.rectAreaLights.value=L.state.rectArea,Te.ltc_1.value=L.state.rectAreaLTC1,Te.ltc_2.value=L.state.rectAreaLTC2,Te.pointLights.value=L.state.point,Te.pointLightShadows.value=L.state.pointShadow,Te.hemisphereLights.value=L.state.hemi,Te.directionalShadowMap.value=L.state.directionalShadowMap,Te.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Te.spotShadowMap.value=L.state.spotShadowMap,Te.spotLightMatrix.value=L.state.spotLightMatrix,Te.spotLightMap.value=L.state.spotLightMap,Te.pointShadowMap.value=L.state.pointShadowMap,Te.pointShadowMatrix.value=L.state.pointShadowMatrix),k.currentProgram=$e,k.uniformsList=null,$e}function De(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=es.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function rt(x,P){let z=Ne.get(x);z.outputColorSpace=P.outputColorSpace,z.batching=P.batching,z.batchingColor=P.batchingColor,z.instancing=P.instancing,z.instancingColor=P.instancingColor,z.instancingMorph=P.instancingMorph,z.skinning=P.skinning,z.morphTargets=P.morphTargets,z.morphNormals=P.morphNormals,z.morphColors=P.morphColors,z.morphTargetsCount=P.morphTargetsCount,z.numClippingPlanes=P.numClippingPlanes,z.numIntersection=P.numClipIntersection,z.vertexAlphas=P.vertexAlphas,z.vertexTangents=P.vertexTangents,z.toneMapping=P.toneMapping}function pe(x,P,z,k,L){P.isScene!==!0&&(P=dt),S.resetTextureUnits();let re=P.fog,xe=k.isMeshStandardMaterial?P.environment:null,we=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:us,Re=(k.isMeshStandardMaterial?B:_).get(k.envMap||xe),Ge=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,$e=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Te=!!z.morphAttributes.position,lt=!!z.morphAttributes.normal,pt=!!z.morphAttributes.color,Mt=ii;k.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Mt=M.toneMapping);let mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ot=mt!==void 0?mt.length:0,Ce=Ne.get(k),Dn=d.state.lights;if(oe===!0&&(Ae===!0||x!==y)){let hn=x===y&&k.id===b;ie.setState(k,x,hn)}let gt=!1;k.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Dn.state.version||Ce.outputColorSpace!==we||L.isBatchedMesh&&Ce.batching===!1||!L.isBatchedMesh&&Ce.batching===!0||L.isBatchedMesh&&Ce.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ce.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ce.instancing===!1||!L.isInstancedMesh&&Ce.instancing===!0||L.isSkinnedMesh&&Ce.skinning===!1||!L.isSkinnedMesh&&Ce.skinning===!0||L.isInstancedMesh&&Ce.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ce.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ce.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ce.instancingMorph===!1&&L.morphTexture!==null||Ce.envMap!==Re||k.fog===!0&&Ce.fog!==re||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ie.numPlanes||Ce.numIntersection!==ie.numIntersection)||Ce.vertexAlphas!==Ge||Ce.vertexTangents!==$e||Ce.morphTargets!==Te||Ce.morphNormals!==lt||Ce.morphColors!==pt||Ce.toneMapping!==Mt||Ce.morphTargetsCount!==ot)&&(gt=!0):(gt=!0,Ce.__version=k.version);let pn=Ce.currentProgram;gt===!0&&(pn=me(k,P,L));let Ni=!1,an=!1,Ms=!1,St=pn.getUniforms(),En=Ce.uniforms;if(Oe.useProgram(pn.program)&&(Ni=!0,an=!0,Ms=!0),k.id!==b&&(b=k.id,an=!0),Ni||y!==x){Oe.buffers.depth.getReversed()?(ce.copy(x.projectionMatrix),zu(ce),Hu(ce),St.setValue(N,"projectionMatrix",ce)):St.setValue(N,"projectionMatrix",x.projectionMatrix),St.setValue(N,"viewMatrix",x.matrixWorldInverse);let $n=St.map.cameraPosition;$n!==void 0&&$n.setValue(N,Xe.setFromMatrixPosition(x.matrixWorld)),st.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&St.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,an=!0,Ms=!0)}if(L.isSkinnedMesh){St.setOptional(N,L,"bindMatrix"),St.setOptional(N,L,"bindMatrixInverse");let hn=L.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),St.setValue(N,"boneTexture",hn.boneTexture,S))}L.isBatchedMesh&&(St.setOptional(N,L,"batchingTexture"),St.setValue(N,"batchingTexture",L._matricesTexture,S),St.setOptional(N,L,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",L._indirectTexture,S),St.setOptional(N,L,"batchingColorTexture"),L._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",L._colorsTexture,S));let bs=z.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Ve.update(L,z,pn),(an||Ce.receiveShadow!==L.receiveShadow)&&(Ce.receiveShadow=L.receiveShadow,St.setValue(N,"receiveShadow",L.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(En.envMap.value=Re,En.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(En.envMapIntensity.value=P.environmentIntensity),an&&(St.setValue(N,"toneMappingExposure",M.toneMappingExposure),Ce.needsLights&&Be(En,Ms),re&&k.fog===!0&&ve.refreshFogUniforms(En,re),ve.refreshMaterialUniforms(En,k,W,ae,d.state.transmissionRenderTarget[x.id]),es.upload(N,De(Ce),En,S)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(es.upload(N,De(Ce),En,S),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&St.setValue(N,"center",L.center),St.setValue(N,"modelViewMatrix",L.modelViewMatrix),St.setValue(N,"normalMatrix",L.normalMatrix),St.setValue(N,"modelMatrix",L.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let hn=k.uniformsGroups;for(let $n=0,Yn=hn.length;$n<Yn;$n++){let ql=hn[$n];I.update(ql,pn),I.bind(ql,pn)}}return pn}function Be(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function at(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,P,z){Ne.get(x.texture).__webglTexture=P,Ne.get(x.depthTexture).__webglTexture=z;let k=Ne.get(x);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,P){let z=Ne.get(x);z.__webglFramebuffer=P,z.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,z=0){D=x,R=P,C=z;let k=!0,L=null,re=!1,xe=!1;if(x){let Re=Ne.get(x);if(Re.__useDefaultFramebuffer!==void 0)Oe.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(Re.__webglFramebuffer===void 0)S.setupRenderTarget(x);else if(Re.__hasExternalTextures)S.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Te=x.depthTexture;if(Re.__boundDepthTexture!==Te){if(Te!==null&&Ne.has(Te)&&(x.width!==Te.image.width||x.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(x)}}let Ge=x.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(xe=!0);let $e=Ne.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray($e[P])?L=$e[P][z]:L=$e[P],re=!0):x.samples>0&&S.useMultisampledRTT(x)===!1?L=Ne.get(x).__webglMultisampledFramebuffer:Array.isArray($e)?L=$e[z]:L=$e,A.copy(x.viewport),G.copy(x.scissor),V=x.scissorTest}else A.copy(Le).multiplyScalar(W).floor(),G.copy(je).multiplyScalar(W).floor(),V=ht;if(Oe.bindFramebuffer(N.FRAMEBUFFER,L)&&k&&Oe.drawBuffers(x,L),Oe.viewport(A),Oe.scissor(G),Oe.setScissorTest(V),re){let Re=Ne.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,Re.__webglTexture,z)}else if(xe){let Re=Ne.get(x.texture),Ge=P||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.__webglTexture,z||0,Ge)}b=-1},this.readRenderTargetPixels=function(x,P,z,k,L,re,xe){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){Oe.bindFramebuffer(N.FRAMEBUFFER,we);try{let Re=x.texture,Ge=Re.format,$e=Re.type;if(!st.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-k&&z>=0&&z<=x.height-L&&N.readPixels(P,z,k,L,Je.convert(Ge),Je.convert($e),re)}finally{let Re=D!==null?Ne.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(x,P,z,k,L,re,xe){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){let Re=x.texture,Ge=Re.format,$e=Re.type;if(!st.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=x.width-k&&z>=0&&z<=x.height-L){Oe.bindFramebuffer(N.FRAMEBUFFER,we);let Te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.bufferData(N.PIXEL_PACK_BUFFER,re.byteLength,N.STREAM_READ),N.readPixels(P,z,k,L,Je.convert(Ge),Je.convert($e),0);let lt=D!==null?Ne.get(D).__webglFramebuffer:null;Oe.bindFramebuffer(N.FRAMEBUFFER,lt);let pt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ku(N,pt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,re),N.deleteBuffer(Te),N.deleteSync(pt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,P=null,z=0){x.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,x=arguments[1]);let k=Math.pow(2,-z),L=Math.floor(x.image.width*k),re=Math.floor(x.image.height*k),xe=P!==null?P.x:0,we=P!==null?P.y:0;S.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,xe,we,L,re),Oe.unbindTexture()},this.copyTextureToTexture=function(x,P,z=null,k=null,L=0){x.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,x=arguments[1],P=arguments[2],L=arguments[3]||0,z=null);let re,xe,we,Re,Ge,$e,Te,lt,pt,Mt=x.isCompressedTexture?x.mipmaps[L]:x.image;z!==null?(re=z.max.x-z.min.x,xe=z.max.y-z.min.y,we=z.isBox3?z.max.z-z.min.z:1,Re=z.min.x,Ge=z.min.y,$e=z.isBox3?z.min.z:0):(re=Mt.width,xe=Mt.height,we=Mt.depth||1,Re=0,Ge=0,$e=0),k!==null?(Te=k.x,lt=k.y,pt=k.z):(Te=0,lt=0,pt=0);let mt=Je.convert(P.format),ot=Je.convert(P.type),Ce;P.isData3DTexture?(S.setTexture3D(P,0),Ce=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(S.setTexture2DArray(P,0),Ce=N.TEXTURE_2D_ARRAY):(S.setTexture2D(P,0),Ce=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let Dn=N.getParameter(N.UNPACK_ROW_LENGTH),gt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ni=N.getParameter(N.UNPACK_SKIP_ROWS),an=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Mt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Mt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,$e);let Ms=x.isDataArrayTexture||x.isData3DTexture,St=P.isDataArrayTexture||P.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let En=Ne.get(x),bs=Ne.get(P),hn=Ne.get(En.__renderTarget),$n=Ne.get(bs.__renderTarget);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,hn.__webglFramebuffer),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Yn=0;Yn<we;Yn++)Ms&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,L,$e+Yn),x.isDepthTexture?(St&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(P).__webglTexture,L,pt+Yn),N.blitFramebuffer(Re,Ge,re,xe,Te,lt,re,xe,N.DEPTH_BUFFER_BIT,N.NEAREST)):St?N.copyTexSubImage3D(Ce,L,Te,lt,pt+Yn,Re,Ge,re,xe):N.copyTexSubImage2D(Ce,L,Te,lt,pt+Yn,Re,Ge,re,xe);Oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),Oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else St?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(Ce,L,Te,lt,pt,re,xe,we,mt,ot,Mt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,L,Te,lt,pt,re,xe,we,mt,Mt.data):N.texSubImage3D(Ce,L,Te,lt,pt,re,xe,we,mt,ot,Mt):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,L,Te,lt,re,xe,mt,ot,Mt.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,L,Te,lt,Mt.width,Mt.height,mt,Mt.data):N.texSubImage2D(N.TEXTURE_2D,L,Te,lt,re,xe,mt,ot,Mt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Dn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ni),N.pixelStorei(N.UNPACK_SKIP_IMAGES,an),L===0&&P.generateMipmaps&&N.generateMipmap(Ce),Oe.unbindTexture()},this.copyTextureToTexture3D=function(x,P,z=null,k=null,L=0){return x.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,x=arguments[2],P=arguments[3],L=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,P,z,k,L)},this.initRenderTarget=function(x){Ne.get(x).__webglFramebuffer===void 0&&S.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?S.setTextureCube(x,0):x.isData3DTexture?S.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?S.setTexture2DArray(x,0):S.setTexture2D(x,0),Oe.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,Oe.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}},Vr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ks=class extends Ti{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wr=new U,Xr=new U,$c=new Et,As=new Fs,Mr=new as,Ka=new U,Yc=new U,il=class extends fn{constructor(e=new tn,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wr.fromBufferAttribute(t,s-1),Xr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wr.distanceTo(Xr);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,e.ray.intersectsSphere(Mr)===!1)return;$c.copy(s).invert(),As.copy(e.ray).applyMatrix4($c);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=h.getX(v),w=h.getX(v+1),E=br(this,e,As,l,d,w);E&&t.push(E)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),d=br(this,e,As,l,v,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let d=br(this,e,As,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=br(this,e,As,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function br(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Wr.fromBufferAttribute(a,s),Xr.fromBufferAttribute(a,r),t.distanceSqToSegment(Wr,Xr,Ka,Yc)>n)return;Ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ka);if(!(l<e.near||l>e.far))return{distance:l,point:Yc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Zc=new U,Jc=new U,zs=class extends il{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zc.fromBufferAttribute(t,s),Jc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zc.distanceTo(Jc);e.setAttribute("lineDistance",new zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qr=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:dn,this.magFilter=r!==void 0?r:dn,this.generateMipmaps=!1;let h=this;function u(){h.needsUpdate=!0,e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};var Ai=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ze:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,s=[],r=[],a=[],o=new U,l=new Et;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Bt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Bt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Pl(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sr=new U,ja=new Pl,Qa=new Pl,eo=new Pl,$r=class extends sl{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ja.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Qa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),eo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ja.calc(l),Qa.calc(l),eo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Yr=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=n/2,d=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(f,3)),this.setAttribute("uv",new zt(p,2));function w(){let M=new U,O=new U,R=0,C=(t-e)/n;for(let D=0;D<=r;D++){let b=[],y=D/r,A=y*(t-e)+e;for(let G=0;G<=s;G++){let V=G/s,$=V*l+o,j=Math.sin($),X=Math.cos($);O.x=A*j,O.y=-y*n+m,O.z=A*X,u.push(O.x,O.y,O.z),M.set(j,C,X).normalize(),f.push(M.x,M.y,M.z),p.push(V,1-y),b.push(g++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let y=v[b][D],A=v[b+1][D],G=v[b+1][D+1],V=v[b][D+1];(e>0||b!==0)&&(h.push(y,A,V),R+=3),(t>0||b!==r-1)&&(h.push(A,G,V),R+=3)}c.addGroup(d,R,0),d+=R}function E(M){let O=g,R=new Ze,C=new U,D=0,b=M===!0?e:t,y=M===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let A=g;for(let G=0;G<=s;G++){let $=G/s*l+o,j=Math.cos($),X=Math.sin($);C.x=b*X,C.y=m*y,C.z=b*j,u.push(C.x,C.y,C.z),f.push(0,y,0),R.x=j*.5+.5,R.y=X*.5*y+.5,p.push(R.x,R.y),g++}for(let G=0;G<s;G++){let V=O+G,$=A+G;M===!0?h.push($,$+1,V):h.push($+1,$,V),D+=3}c.addGroup(d,D,M===!0?1:2),d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zr=class extends Rt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}};function Er(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ng(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rl=class extends cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kl:r=e,o=2*t-n;break;case jl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:a=e,l=2*n-t;break;case jl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,w=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,E=(-1-p)*m+(1.5+p)*v+.5*g,M=p*m-p*v;for(let O=0;O!==o;++O)r[O]=d*a[h+O]+w*a[c+O]+E*a[l+O]+M*a[u+O];return r}},al=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ol=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ea}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ng(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=zo;var Ci=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Pr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Mn{};ll.prototype.ValueTypeName="color";var cl=class extends Mn{};cl.prototype.ValueTypeName="number";var hl=class extends cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},Jr=class extends Mn{InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Pr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Mn{};ul.prototype.ValueTypeName="vector";var Kc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Hs=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Fg=new Hs,Vs=class{constructor(e){this.manager=e!==void 0?e:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var dl=class extends Vs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Kc.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=Ns("img");function l(){h(),Kc.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var Gs=class extends Vs{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new dl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var hs=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=jc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function jc(){return performance.now()}var Il="\\[\\]\\.:\\/",Og=new RegExp("["+Il+"]","g"),Ll="[^"+Il+"]",Bg="[^"+Il.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Ll),zg=/(WCOD+)?/.source.replace("WCOD",Bg),Hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),Vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),Gg=new RegExp("^"+kg+zg+Hg+Vg+"$"),Wg=["material","materials","bones","map"],fl=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Og,"")}static parseTrackName(e){let t=Gg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=fl;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var u0=new Float32Array(1);var Qc=new Et,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qc),this}intersectObject(e,t=!0,n=[]){return pl(e,this,n,t),n.sort(eh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)pl(e[s],this,n,t);return n.sort(eh),n}};function eh(i,e){return i.distance-e.distance}function pl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)pl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);var ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},qg=new Bs(-1,1,1,-1,0,1),Dl=class extends tn{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}},$g=new Dl,ai=class{constructor(e){this._mesh=new tt($g,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,qg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ms=class extends cn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pn.clone(e.uniforms),this.material=new Rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ai(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ws=class extends cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},na=class extends cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ia=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ze);this._width=n.width,this._height=n.height,t=new Dt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ms(ta),this.copyPass.material.blending=An,this.clock=new hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ws!==void 0&&(a instanceof Ws?n=!0:a instanceof na&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sa=class extends cn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ke}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Sh={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gs=class i extends cn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ze(e.x,e.y):new Ze(256,256),this.clearColor=new ke(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dt(r,a,{type:Qt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new Dt(r,a,{type:Qt});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new Dt(r,a,{type:Qt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=Sh;this.highPassUniforms=Pn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=ta;this.copyUniforms=Pn.clone(h.uniforms),this.blendMaterial=new Rt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Rn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ke,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new ai(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ze(.5,.5)},direction:{value:new Ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};gs.BlurDirectionX=new Ze(1,0);gs.BlurDirectionY=new Ze(0,1);var Eh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ra=class extends cn{constructor(){super();let e=Eh;this.uniforms=Pn.clone(e.uniforms),this.material=new Zr({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ai(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===gl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===vl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ml&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Xs=class i extends tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new kt;let n=this,s=t.color!==void 0?new ke(t.color):new ke(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new vn,u=new U,f=new U,p=new U,g=new Et,v=new U(0,0,-1),m=new At,d=new U,w=new U,E=new At,M=new Et,O=this.camera,R=new Dt(r,a,{samples:c,type:Qt}),C=new Rt({name:l.name!==void 0?l.name:"unspecified",uniforms:Pn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});C.uniforms.tDiffuse.value=R.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=M,this.material=C,this.onBeforeRender=function(D,b,y){if(f.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(y.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),d.subVectors(f,p),d.dot(u)>0)return;d.reflect(u).negate(),d.add(f),g.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(p),w.subVectors(f,v),w.reflect(u).negate(),w.add(f),O.position.copy(d),O.up.set(0,1,0),O.up.applyMatrix4(g),O.up.reflect(u),O.lookAt(w),O.far=y.far,O.updateMatrixWorld(),O.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(O.projectionMatrix),M.multiply(O.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(O.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let A=O.projectionMatrix;E.x=(Math.sign(m.x)+A.elements[8])/A.elements[0],E.y=(Math.sign(m.y)+A.elements[9])/A.elements[5],E.z=-1,E.w=(1+A.elements[10])/A.elements[14],m.multiplyScalar(2/m.dot(E)),A.elements[2]=m.x,A.elements[6]=m.y,A.elements[10]=m.z+1-o,A.elements[14]=m.w,n.visible=!1;let G=D.getRenderTarget(),V=D.xr.enabled,$=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(R),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(b,O),D.xr.enabled=V,D.shadowMap.autoUpdate=$,D.setRenderTarget(G);let j=y.viewport;j!==void 0&&D.state.viewport(j),n.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),n.material.dispose()}}};Xs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ye={yellow:"#F4E409",cyan:"#2BE4E8",red:"#FF3355",amber:"#FFA12B",ink:"#06090C",paper:"#EAF2F1"},Ul=661276,Xn=6.6,aa=new $r([[0,14],[0,-40],[5,-82],[4,-122],[-7,-166],[-6,-206],[3,-248],[2,-292],[0,-334],[0,-372]].map(i=>new U(i[0],0,i[1])));aa.arcLengthDivisions=800;var Yg=aa.getLength(),Nl=new U,qs=new U,wh=330;function nn(i,e=0,t=0){let n=fs.clamp((i+14)/Yg,0,1);aa.getPointAt(n,Nl),aa.getTangentAt(n,qs);let s=new U(-qs.z,0,qs.x);return{p:new U(Nl.x+s.x*e,t,Nl.z+s.z*e),yaw:Math.atan2(-qs.x,-qs.z)}}var yt=(i=>()=>(i=i*16807%2147483647)/2147483647)(9907);function Th(i,e,{color:t=Ye.yellow,size:n=120,sub:s="",plate:r=!1,ar:a=!1,pad:o=46,box:l=!1}={}){let c=i.getContext("2d"),h=v=>a?`700 ${v}px "Changa","Chakra Petch",sans-serif`:`700 ${v}px "Chakra Petch","Changa",sans-serif`;c.font=h(n);let u=String(e).split(`
`),f=Math.max(...u.map(v=>c.measureText(v).width)),p=s?n*.34:0;c.font=h(p||10);let g=s?c.measureText(s).width:0;if(i.width=Math.ceil(Math.max(f,g)+o*2),i.height=Math.ceil(u.length*n*1.12+(s?p*1.7:0)+o*1.7),r){c.fillStyle="rgba(4,8,10,1)",c.beginPath();let v=26;c.moveTo(0,0),c.lineTo(i.width-v,0),c.lineTo(i.width,v),c.lineTo(i.width,i.height),c.lineTo(v,i.height),c.lineTo(0,i.height-v),c.fill(),l&&(c.strokeStyle=t,c.lineWidth=5,c.stroke())}c.textAlign="center",c.textBaseline="middle",c.direction=a?"rtl":"ltr",u.forEach((v,m)=>{let d=o*.85+n*1.12*(m+.5);c.font=h(n),c.shadowColor=t,c.shadowBlur=n*.3,c.fillStyle=t,c.fillText(v,i.width/2,d),c.shadowBlur=n*.1,c.fillText(v,i.width/2,d),c.shadowBlur=0,c.globalAlpha=.55,c.fillStyle="#fff",c.fillText(v,i.width/2,d),c.globalAlpha=1}),s&&(c.font=h(p),c.fillStyle=Ye.paper,c.shadowColor=t,c.shadowBlur=10,c.fillText(s,i.width/2,i.height-o*.8-p*.45),c.shadowBlur=0)}function $s(i,e){let t=String(i).split(" "),n=[""];return t.forEach(s=>{(n[n.length-1]+" "+s).trim().length>e&&n[n.length-1]?n.push(s):n[n.length-1]=(n[n.length-1]+" "+s).trim()}),n}function Ah(i,e){let{items:t,base:n,low:s,reduce:r,onHover:a,onTick:o}=e,l=e.lang,c=s?0:1,h=new Hr({canvas:i,antialias:!s,powerPreference:"high-performance"});h.setPixelRatio(Math.min(devicePixelRatio||1,s?1.3:1.6)),h.outputColorSpace=Lt;let u=new Gr;u.background=new ke(Ul),u.fog=new Vr(Ul,.0165);let f=new kt(68,1,.1,400),p=new Hs;p.onProgress=(T,F,H)=>e.onProgress&&e.onProgress(F,H);let g=new Gs(p),v=new Gs,m=(T,F)=>{let H=g.load(n+"city/"+T);return H.colorSpace=Lt,H.anisotropy=s?2:8,F&&(H.wrapS=H.wrapT=Si),H},d=T=>new Ut(T),w=(T,F)=>new ls(T,F),E={a:m("f_house.webp",1),b:m("f_tower.webp",1),c:m("f_souk.webp",1),shops:["shops","shops2","shops3"].map(T=>m(T+".webp",1)),sky:m("sky.webp"),ground:m("ground.webp",1),me:m("me-full.webp"),stall:m("stall.webp"),walkers:m("walkers.webp"),abra:m("abra.webp")},M=[],O=[],R=[],C=[],D=[],b=["a","c","a","b","c","a","c","b"],y=(T,F)=>T>330,A={};["a","b","c"].forEach(T=>{A[T]=[.95,.42].map(F=>d({map:E[T],color:new ke(F,F,F)}))});let G=E.shops.map(T=>d({map:T,color:new ke(.95,.95,.95)})),V=d({map:E.b,color:new ke(.3,.34,.36)}),$=d({color:329995}),j=0;for(let T of[-1,1]){let F=-16+(T>0?3:0);for(;F<346;){let H=10+yt()*3.5,Q=22+yt()*34,se=9,me=b[j++%b.length],De=yt()*1.1,rt=nn(F+H/2,T*(Xn+De+se/2)),pe=new qt(H,Q,se),Be=pe.attributes.uv,at=Math.floor(yt()*3)*.13,x=H*1.5;for(let mt=0;mt<Be.count;mt++){let ot=Math.floor(mt/4),Ce=ot<2?se/H:1;Be.setXY(mt,Be.getX(mt)*Ce,Be.getY(mt)*(Q/x)+at)}let[P,z]=A[me],k=new tt(pe,[z,z,$,$,P,P]);k.position.copy(rt.p),k.position.y=Q/2,k.rotation.y=rt.yaw+(T>0?-Math.PI/2:Math.PI/2),u.add(k);let L=(j*2+(T>0?1:0))%3,re=5,xe=w(H,re),we=xe.attributes.uv,Re=Math.floor(yt()*3)/3;for(let mt=0;mt<we.count;mt++)we.setXY(mt,Re+we.getX(mt)*(H/9.6),[.165,.19,.125][L]+we.getY(mt)*.78);let Ge=nn(F+H/2,T*(Xn+De-.06),re/2),$e=new tt(xe,G[L]);$e.position.copy(Ge.p),$e.rotation.y=Ge.yaw+(T>0?-Math.PI/2:Math.PI/2),u.add($e);let Te=new tt(new qt(H*.92,.12,1.5),d({color:[1708560,860196,2234888][j%3]})),lt=nn(F+H/2,T*(Xn+De-.7),5);Te.position.copy(lt.p),Te.rotation.set(0,lt.yaw+(T>0?-Math.PI/2:Math.PI/2),0),Te.rotateX(.22),u.add(Te);let pt=new tt(new qt(H*.8,.05,.05),d({color:[Ye.amber,Ye.cyan,Ye.yellow,Ye.red][j%4],fog:!0})),Mt=nn(F+H/2,T*(Xn+De-1.42),4.8);pt.position.copy(Mt.p),pt.rotation.y=Mt.yaw+Math.PI/2,u.add(pt);for(let mt=0;mt<5;mt++){let ot=new tt(new qt(.8+yt()*.5,.55+yt()*.3,.5),V),Ce=nn(F+1+yt()*(H-2),T*(Xn+De-.2),6+yt()*13);ot.position.copy(Ce.p),ot.rotation.y=Ce.yaw+Math.PI/2,u.add(ot)}F+=H+(yt()>.72?1.6:.15)}}{let T=[];for(let F=0;F<70;F++){let H=-8+F*5+yt()*3,Q=nn(H,-Xn,8+yt()*9).p,se=nn(H+yt()*5-2,Xn,8+yt()*9).p,me=1+yt()*2,De=null;for(let rt=0;rt<=10;rt++){let pe=rt/10,Be=Q.clone().lerp(se,pe);Be.y-=Math.sin(Math.PI*pe)*me,De&&T.push(De,Be),De=Be}}u.add(new zs(new tn().setFromPoints(T),new ks({color:198151})))}let X=new tt(new Yr(170,170,98,40,1,!0,Math.PI*.72,Math.PI*.56),new Ut({map:E.sky,color:new ke(1.7,1.7,1.7),side:Xt,fog:!1,transparent:!0,depthWrite:!1}));E.sky.wrapS=Si,E.sky.repeat.x=-1,X.position.y=29,X.renderOrder=-2,u.add(X);let ae=s?384:1024,W=new Xs(w(60,420),{textureWidth:ae,textureHeight:ae,clipBias:.003,multisample:0,shader:{name:"Wet",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tG:{value:null},time:{value:0},fogC:{value:new ke(Ul)}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vR; varying vec3 vW; varying float vD; void main(){ vR=textureMatrix*vec4(position,1.); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform sampler2D tDiffuse,tG; uniform float time; uniform vec3 fogC; varying vec4 vR; varying vec3 vW; varying float vD;
      float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float ring(vec2 p){ vec2 c=floor(p); vec2 f=fract(p)-.5; float t=fract(time*.9+h(c)); float r=length(f+(vec2(h(c+3.),h(c+7.))-.5)*.5); return sin(clamp((r-t*.42)*46.,-3.14,3.14))*(1.-t)*step(r,.46); }
      void main(){ vec3 g=texture2D(tG,vW.xz*.14).rgb; float l=dot(g,vec3(.333)); float pud=smoothstep(.42,.62,n(vW.xz*.32)+(.3-l)*.6);
        vec2 dis=(g.rg-l)*.10+vec2(n(vW.xz*3.)-.5,n(vW.zx*3.)-.5)*mix(.035,.006,pud)+ring(vW.xz*1.7)*.004*pud; vec4 q=vR; q.xy+=dis*q.w; float sp=mix(.045,.008,pud);
        vec3 r=vec3(0.); float tw=0.; for(int i=0;i<7;i++){ float k=float(i)/6.; float w=1.-k*.75; vec4 z=q; z.y-=k*sp*q.w; z.x+=(h(vW.xz*31.+k)-.5)*sp*.35*q.w; r+=texture2DProj(tDiffuse,z).rgb*w; tw+=w; } r/=tw;
        vec3 c=g*vec3(.20,.25,.28)*.55+r*mix(.34,.92,pud); float f=1.-exp(-vD*vD*.0165*.0165); gl_FragColor=vec4(mix(c,fogC,f),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}});W.material.uniforms.tG.value=E.ground,W.rotation.x=-Math.PI/2,W.position.set(0,0,-165),u.add(W);function he(T,F){let H=document.createElement("canvas"),Q=new Ai(H);Q.colorSpace=Lt,Q.anisotropy=4;let se=new Ut({map:Q,transparent:!0,depthWrite:!1,side:F.two?Jt:Cn,blending:F.add?Rn:ni,fog:F.fog!==!1}),me=new tt(w(1,1),se),De={m:me,draw(){let rt=typeof T=="function"?T(l):T,pe=rt[l]||rt.en,Be=F.sub?F.sub[l]||F.sub.en:"";Th(H,pe,{...F,sub:Be,ar:l==="ar"}),Q.dispose(),Q.needsUpdate=!0;let at=H.width/H.height;F.w?me.scale.set(F.w,F.w/at,1):me.scale.set(F.h*at,F.h,1),F.maxW&&me.scale.x>F.maxW&&me.scale.multiplyScalar(F.maxW/me.scale.x)}};return De.draw(),R.push(De),u.add(me),me}function le(T,F,H,Q,se=0){let me=nn(F,H,Q);return T.position.copy(me.p),T.rotation.y=me.yaw+se,T}let Le=(T,F,H,Q=.06)=>{let se=new Tn,me=d({color:H});return[[T+Q,Q,0,F/2],[T+Q,Q,0,-F/2],[Q,F,-T/2,0],[Q,F,T/2,0]].forEach(([De,rt,pe,Be])=>{let at=new tt(new qt(De,rt,Q),me);at.position.set(pe,Be,0),se.add(at)}),se},je=(()=>{let T=document.createElement("canvas");T.width=T.height=128;let F=T.getContext("2d"),H=F.createRadialGradient(64,64,0,64,64,64);return H.addColorStop(0,"rgba(255,255,255,.9)"),H.addColorStop(.35,"rgba(255,255,255,.28)"),H.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=H,F.fillRect(0,0,128,128),new Ai(T)})(),ht=(T,F,H,Q=.35)=>new tt(w(F,H),new Ut({map:je,color:T,transparent:!0,opacity:Q,depthWrite:!1,blending:Rn,fog:!0}));function Y(T,F,H,Q,se,me,De,rt){let pe=new Tn;le(pe,F,H,Q,rt);let Be=d({color:726296}),at=new tt(w(se,me),Be);at.position.z=.07,pe.add(at);let x=new tt(new qt(se+.3,me+.3,.12),d({color:329995}));pe.add(x);let P=Le(se+.22,me+.22,De);P.position.z=.06,pe.add(P);let z=ht(De,se*1.7,me*1.7,.16);z.position.z=-.12,pe.add(z),at.userData={it:T,w:se,h:me},M.push(at),u.add(pe);let k={s:F,g:pe,p:at,mat:Be,it:T,poster:null,video:null};return D.push(k),C.push({s:F,go(){v.load(n+T.poster,L=>{L.colorSpace=Lt,L.anisotropy=4,k.poster=L,k.video||(Be.map=L,Be.color.set(16777215),Be.needsUpdate=!0),oe(L,se,me,T.ar||16/9)})}}),k}function oe(T,F,H,Q){let se=F/H,me=T.image&&T.image.videoWidth?T.image.videoWidth/T.image.videoHeight:T.image?T.image.width/T.image.height:Q;me>se?(T.repeat.set(se/me,1),T.offset.set((1-se/me)/2,0)):(T.repeat.set(1,me/se),T.offset.set(0,(1-me/se)/2))}let Ae=T=>T>0?-Math.PI/2+.62:Math.PI/2-.62;function ce(T,F,H,Q){let se=new Tn;le(se,T,0,0,0);let me=d({color:462867}),De=d({color:Q});[[-5.4],[5.4]].forEach(([at])=>{let x=new tt(new qt(.42,6.6,.42),me);x.position.set(at,3.3,0),se.add(x);let P=new tt(new qt(.07,5.6,.07),De);P.position.set(at*.955,3.2,.24),se.add(P)});let rt=new tt(new qt(11.4,1.5,.4),me);rt.position.set(0,7,0),se.add(rt);let pe=new tt(new qt(11.4,.06,.06),De);pe.position.set(0,6.2,.24),se.add(pe),u.add(se);let Be=he(F,{h:1.7,color:Q,size:130,sub:H,maxW:10.6});return le(Be,T-.3,0,7.05,0),se}let Se=t.dist,Xe=he(T=>{let F=$s(e.sentence()[T],T==="ar"?26:24).slice(0,4).join(`
`);return{en:F,ar:F}},{w:9.6,color:Ye.cyan,size:92,add:!0,pad:60});le(Xe,30,0,6.6,0);let Qe=ht(Ye.cyan,20,10,.13);le(Qe,30.4,0,6.6,0),u.add(Qe);{let T=document.createElement("canvas");T.width=T.height=512;let F=T.getContext("2d");F.strokeStyle=Ye.cyan,F.lineWidth=2.4;for(let Q=0;Q<4;Q++)for(let se=0;se<4;se++){let me=Q*128+64,De=se*128+64;[0,Math.PI/4].forEach(rt=>{F.beginPath();for(let pe=0;pe<5;pe++){let Be=rt+pe*Math.PI/2+Math.PI/4;F[pe?"lineTo":"moveTo"](me+Math.cos(Be)*62,De+Math.sin(Be)*62)}F.stroke()}),F.beginPath(),F.arc(me,De,24,0,7),F.stroke()}let H=new Ai(T);H.wrapS=H.wrapT=Si,[[52,9.5],[122,13],[198,11],[284,12]].forEach(([Q,se],me)=>{let De=H.clone();De.repeat.set(3,.75),De.needsUpdate=!0;let rt=new tt(w(13,3.4),new Ut({map:De,transparent:!0,opacity:.3,blending:Rn,depthWrite:!1,side:Jt}));le(rt,Q,0,se,0),u.add(rt),O.push(pe=>{De.offset.x=pe*.012*(me%2?1:-1),rt.material.opacity=.22+Math.sin(pe*1.3+me)*.07})})}let dt=new tt(w(1,1),new Ut({map:E.me,color:new ke(1.45,1.4,1.35),transparent:!0,alphaTest:.08}));dt.scale.set(1.93*(1664/2496)*1.02,1.93*1.02,1),le(dt,43.9,-1.15,.985,.2),dt.userData={it:t.fixer,w:.9,h:1.95},u.add(dt),M.push(dt);let it=ht(Ye.amber,3,4,.22);le(it,44.3,-1.15,1.3,.2),u.add(it);let Ct=he(Se[1].name,{h:.62,color:Ye.yellow,size:110,sub:Se[1].sub,plate:!0,box:!0,maxW:3.2});le(Ct,44.6,-1.5,2.72,.16),ce(57,Se[2].name,Se[2].sub,Ye.yellow),t.films.forEach((T,F)=>{let H=F%2?1:-1,Q=T.ratio<1;Y(T,63.5+F*4.5,H*(Q?4.9:4.7),Q?5.1:4.6+F%3*.35,Q?2.7:5.1,Q?4.8:2.87,[Ye.yellow,Ye.cyan,Ye.amber][F%3],Ae(H))}),ce(127,Se[3].name,Se[3].sub,Ye.red),t.series.forEach((T,F)=>{let H=F%2?1:-1,Q=135+F*6.6,se=Y(T,Q,H*4.75,6.4,5,8.88,T.color||Ye.red,Ae(H)),me=he({en:T.title.en.toUpperCase(),ar:T.title.ar},{h:.95,color:T.color||Ye.red,size:110,plate:!0,box:!0,maxW:5}),De=se.g;me.position.copy(De.position),me.position.y=1.35,me.rotation.y=De.rotation.y,me.translateZ(.12)}),ce(187,Se[4].name,Se[4].sub,Ye.cyan),t.reels.forEach((T,F)=>{let H=F<6?-1:1,Q=F%6,se=Math.floor(Q/2),me=Q%2;Y(T,192.6+se*2.35,H*4.6,1.75+me*2.75,1.42,2.5,[Ye.cyan,Ye.red][F%2],Ae(H))}),ce(205,Se[5].name,Se[5].sub,Ye.amber);{let T=t.stills,F=209.5,H=209.5,Q=[0,0];T.forEach((se,me)=>{let De=me%2,rt=De?1:-1,pe=se.ratio,Be=pe>1.2?1.75:2.15,at=Be*pe,x=Q[De]%2,P=(De?H:F)+at*.32;Y(se,P,rt*(5.5-x*.1),1.55+x*2.45,at,Be,1582634,rt>0?-Math.PI/2+.34:Math.PI/2-.34),x&&(De?H+=Math.max(at,2.4)*.98:F+=Math.max(at,2.4)*.98),Q[De]++})}ce(243,Se[6].name,Se[6].sub,Ye.red),t.services.forEach((T,F)=>{let H=F%2?1:-1,Q=250+Math.floor(F/2)*4.4+F%2*.9,se=he({en:`${F+1}
`+$s(T.title.en,15).join(`
`),ar:`${F+1}
`+$s(T.title.ar,15).join(`
`)},{h:2.1,color:[Ye.yellow,Ye.cyan,Ye.red][F%3],size:84,plate:!0,box:!0,maxW:3.1});le(se,Q,H*3.9,2.1,H>0?-.75:.75),se.userData={it:T,w:1,h:1,unit:!0},M.push(se),O.push(me=>{se.position.y=2.1+Math.sin(me*.9+F)*.05})}),ce(263,Se[7].name,Se[7].sub,Ye.yellow),t.steps.forEach((T,F)=>{let H=268+F*4.4,Q=[Ye.yellow,Ye.amber,Ye.red,Ye.cyan,Ye.cyan,Ye.yellow][F],se=Le(6.8,4.5,Q,.08);le(se,H,0,2.3,0),u.add(se);let me=he({en:`0${F+1}  ${T.title.en}`,ar:`${F+1}  ${T.title.ar}`},{h:.62,color:Q,size:100,plate:!0,maxW:5.6});le(me,H-.1,0,4.15,0),me.userData={it:T,w:1,h:1,unit:!0},M.push(me);let De=new tt(w(6.7,4.4),new Ut({color:Q,transparent:!0,opacity:.035,blending:Rn,depthWrite:!1,side:Jt}));le(De,H,0,2.3,0),u.add(De)}),ce(297,Se[8].name,Se[8].sub,Ye.red),t.packs.forEach((T,F)=>{let H=F%2?1:-1,Q=304+Math.floor(F/2)*6+F%2*1.2,se=he({en:$s(T.title.en,12).join(`
`).toUpperCase(),ar:$s(T.title.ar,12).join(`
`)},{h:2,color:F===1?Ye.yellow:Ye.cyan,size:110,plate:!0,box:!0,maxW:3.4,sub:T.client});le(se,Q,H*3.7,2.15,H>0?-.7:.7),se.userData={it:T,w:1,h:1,unit:!0},M.push(se)});let N=new tt(w(15.4,8.66),new Ut({map:E.stall,transparent:!0,fog:!1}));le(N,341,.4,4,0),N.userData={it:t.contact,w:5,h:5},u.add(N),M.push(N),ce(320,Se[9].name,Se[9].sub,Ye.amber);let $t=[["\u0643\u0631\u0643 \u0662\u0664 \u0633\u0627\u0639\u0629","KARAK 24H"],["\u062A\u0635\u0644\u064A\u062D \u0623\u062D\u0644\u0627\u0645","DREAM REPAIR"],["\u0639\u0648\u062F \u0631\u0642\u0645\u064A","DIGITAL OUD"],["\u0628\u0631\u062C\u064A\u0644 \u0644\u0644\u062A\u0628\u0631\u064A\u062F","BARJEEL COOLING"],["\u0630\u0627\u0643\u0631\u0629 \u0645\u0633\u062A\u0639\u0645\u0644\u0629","USED MEMORY"],["\u062E\u064A\u0627\u0637 \u0627\u0644\u0636\u0648\u0621","LIGHT TAILOR"],["\u0645\u0648\u0642\u0641 \u0639\u0628\u0631\u0627\u062A","ABRA STOP 9"],["\u062A\u0645\u0631 \u0645\u0639\u062F\u0651\u0644","MODDED DATES"],["\u0646\u0638\u0627\u0631\u0627\u062A","OPTICS"],["\u0644\u0627 \u0646\u0628\u064A\u0639 \u0627\u0644\u0646\u0648\u0645","NO SLEEP SOLD"]];for(let T=0;T<34;T++){let F=4+T*9.6+yt()*3,H=T%2?1:-1,Q=$t[T%$t.length],se=T%3!==1,me=[Ye.red,Ye.amber,Ye.cyan,Ye.yellow][T%4],De=document.createElement("canvas");Th(De,se?Q[0]:Q[1],{color:me,size:90,plate:!0,box:!0,ar:se});let rt=new Ai(De);rt.colorSpace=Lt;let pe=.8+yt()*.5,Be=new tt(w(pe*De.width/De.height,pe),new Ut({map:rt,transparent:!0,side:Jt}));Be.scale.setScalar(Math.min(1,3.4/(pe*De.width/De.height))),le(Be,F,H*(Xn-1.5),9.4+yt()*4.6,0),u.add(Be),T%5===0&&O.push(at=>{Be.material.opacity=Math.sin(at*31)>.92||Math.sin(at*7.3)>.985?.25:1})}for(let T=0;T<46;T++){let F=[Ye.amber,Ye.cyan,Ye.yellow,Ye.red][T%4],H=ht(F,7,5,.13);le(H,-4+T*7.6,(T%2?1:-1)*(Xn-.4),2.4+yt()*3,T%2?-Math.PI/2+.5:Math.PI/2-.5),u.add(H)}let nt=[];for(let T=0;T<(s?7:15);T++){let F=T%3,H=w(1,1),Q=H.attributes.uv;for(let me=0;me<Q.count;me++)Q.setX(me,(F+Q.getX(me))/3);let se=new tt(H,new Ut({map:E.walkers,transparent:!0,alphaTest:.1}));se.scale.set(1.24,1.86,1),u.add(se),nt.push({m:se,s:14+T*21+yt()*9,side:(T%2?1:-1)*(2.7+yt()*1.1),v:.45+yt()*.35,ph:yt()*9})}let st=[0,1,2].map(T=>{let F=new tt(w(9,6),new Ut({map:E.abra,transparent:!0,side:Jt}));return u.add(F),{m:F,i:T}}),Oe=[];for(let T=0;T<(s?8:18);T++){let F=new tt(w(3,4.5),new Ut({map:je,color:9417912,transparent:!0,opacity:.08,depthWrite:!1})),H=nn(10+T*18+yt()*8,(yt()-.5)*9,1);F.position.copy(H.p),u.add(F),Oe.push({m:F,ph:yt()*6,y:1})}let xt=s?900:2600,Ne=new Float32Array(xt*6),S=new Float32Array(xt*2);for(let T=0;T<xt;T++){let F=yt()*26,H=yt()*18,Q=yt()*34;Ne.set([F,H,Q,F,H,Q],T*6),S.set([0,1],T*2)}let _=new tn;_.setAttribute("position",new Kt(Ne,3)),_.setAttribute("k",new Kt(S,1));let B=new zs(_,new Rt({transparent:!0,depthWrite:!1,blending:Rn,uniforms:{t:{value:0},c:{value:new U}},vertexShader:"attribute float k; uniform float t; uniform vec3 c; varying float a; void main(){ vec3 p=position; p.y-=t*15.; p.x-=t*1.2; p=mod(p-c+vec3(13.,2.,17.),vec3(26.,18.,34.))-vec3(13.,2.,17.)+c; p.y+=k*.42; p.x+=k*.034; a=mix(.0,.34,k); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:"varying float a; void main(){ gl_FragColor=vec4(.62,.86,.9,a*.62); }"}));B.frustumCulled=!1,u.add(B);let J=new Set([W,X,B,N,...nt.map(T=>T.m),...st.map(T=>T.m)]),ee=Array.from({length:121},(T,F)=>{let H=-15+F*3;return{s:H,p:nn(H).p}}),Z=u.children.filter(T=>!J.has(T)&&!T.isLineSegments).map(T=>{let F=1e9,H=0;return ee.forEach(Q=>{let se=(Q.p.x-T.position.x)**2+(Q.p.z-T.position.z)**2;se<F&&(F=se,H=Q.s)}),{o:T,s:H}}),Pe=1e9,ve=s?95:150;function Ee(){Math.abs(ne.s-Pe)<2||(Pe=ne.s,Z.forEach(T=>{let F=T.s-ne.s;T.o.visible=F>-18&&F<ve}))}let He=null,ie,be,Fe={glitch:0};function Ve(){He=new ia(h,new Dt(innerWidth,innerHeight,{type:Qt,samples:4})),He.addPass(new sa(u,f)),ie=new gs(new Ze(innerWidth/2,innerHeight/2),.46,.62,.62),He.addPass(ie),He.addPass(new ra),be=new ms({uniforms:{tDiffuse:{value:null},t:{value:0},g:{value:0}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float t,g; varying vec2 v; float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);} void main(){ vec2 u=v; float b=floor(u.y*18.+floor(t*24.)*7.); u.x+=(h(vec2(b,floor(t*24.)))-.5)*.16*g*step(.45,h(vec2(b,3.))); vec2 d=(u-.5); float r=dot(d,d); vec2 o=d*(.0012+.0052*r)+vec2(.02*g,0.); vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b); c*=1.-r*.72; c+=(h(v*900.+t)-.5)*.035; gl_FragColor=vec4(c,1.); }"}),He.addPass(be),Me()}function Me(){let T=innerWidth,F=innerHeight;h.setSize(T,F,!1),f.aspect=T/F,f.fov=T<F?78:66,f.updateProjectionMatrix(),He&&(He.setPixelRatio(h.getPixelRatio()),He.setSize(T,F))}addEventListener("resize",Me),Me(),s||Ve();let ne={s:e.start||0,v:0,to:null,yaw:0,pitch:0,ty:0,tp:0,walk:0,step:0,run:!1,paused:!1},Je=[[44,.2,5]],ft=new Kr,I=new Ze(9,9),de=null,q=[new U,new U,new U,new U];function K(T){let F=T.userData,H=F.unit?.5:T.geometry.parameters.width/2*(T===dt?.42:1),Q=T.geometry.parameters.height/2,se=1e9,me=1e9,De=-1e9,rt=-1e9,pe=!1;return[[-H,-Q],[H,-Q],[-H,Q],[H,Q]].forEach(([Be,at],x)=>{let P=q[x].set(Be,at,0);T.localToWorld(P).project(f),P.z>1&&(pe=!0);let z=(P.x*.5+.5)*innerWidth,k=(-P.y*.5+.5)*innerHeight;se=Math.min(se,z),De=Math.max(De,z),me=Math.min(me,k),rt=Math.max(rt,k)}),pe?null:{x:se,y:me,w:De-se,h:rt-me}}function ye(T,F){I.set(T/innerWidth*2-1,-(F/innerHeight)*2+1),ft.setFromCamera(I,f),ft.far=34;let H=ft.intersectObjects(M,!1)[0];return H?H.object:null}let fe=Array.from({length:s?1:2},()=>{let T=document.createElement("video");T.muted=!0,T.loop=!0,T.playsInline=!0,T.preload="none",T.crossOrigin="anonymous";let F=new qr(T);return F.colorSpace=Lt,{v:T,t:F,S:null}}),qe=0;function wt(T){if(qe-=T,qe>0||r||e.saveData)return;qe=.6;let F=D.filter(H=>H.it.clip&&H.s>ne.s+1.2&&H.s<ne.s+17).sort((H,Q)=>H.s-Q.s).slice(0,fe.length);fe.forEach(H=>{H.S&&!F.includes(H.S)&&(H.S.video=null,H.S.mat.map=H.S.poster,H.S.mat.needsUpdate=!0,H.v.pause(),H.v.removeAttribute("src"),H.v.load(),H.S=null)}),!(Math.abs(ne.v)>7)&&F.forEach(H=>{if(fe.some(se=>se.S===H))return;let Q=fe.find(se=>!se.S);Q&&(Q.S=H,H.video=Q,Q.v.src=n+H.it.clip,Q.v.onplaying=()=>{Q.S===H&&(oe(Q.t,H.p.userData.w,H.p.userData.h),H.mat.map=Q.t,H.mat.color.set(16777215),H.mat.needsUpdate=!0)},Q.v.play().catch(()=>{}))})}let Pt=new hs,ut=!0,Vt=60,en=0,Di=0,Ui=new U;function Sn(){if(!ut)return;requestAnimationFrame(Sn);let T=Pt.getDelta(),F=Math.min(T,.1),H=Pt.elapsedTime;if(ne.paused&&!ne.force)return;if(ne.force=!1,ne.to!=null){let pe=ne.to-ne.s;ne.v=fs.clamp(pe*2.4,-26,26),Math.abs(pe)<.05&&(ne.to=null,ne.v=0)}else ne.v+=ne.walk*(ne.run?26:13)*F,ne.v*=Math.exp(-F*3.1),ne.v=fs.clamp(ne.v,-9,ne.run?11:7);ne.s=fs.clamp(ne.s+ne.v*F,0,wh),(ne.s===0||ne.s===wh)&&(ne.v*=.5),ne.step+=Math.abs(ne.v)*F;let Q=0;Je.forEach(([pe,Be,at])=>{Q+=Be*Math.exp(-Math.pow((ne.s-pe+4.5)/at,2))}),ne.yaw+=(ne.ty+Q-ne.yaw)*(1-Math.exp(-F*4)),ne.pitch+=(ne.tp-ne.pitch)*(1-Math.exp(-F*4));let se=nn(ne.s),me=nn(ne.s+7),De=r?0:Math.sin(ne.step*2.5)*.035*Math.min(1,Math.abs(ne.v)/3);f.position.set(se.p.x+(r?0:Math.cos(ne.step*1.25)*.02),1.7+De,se.p.z),Ui.copy(me.p).sub(se.p).normalize();let rt=Math.atan2(-Ui.x,-Ui.z);f.rotation.set(0,0,0),f.rotation.order="YXZ",f.rotation.y=rt+ne.yaw,f.rotation.x=.055+ne.pitch,X.position.x=f.position.x,X.position.z=f.position.z,X.rotation.y=-.16,O.forEach(pe=>pe(H)),W.material.uniforms.time.value=H,B.material.uniforms.t.value=H%1e3,B.material.uniforms.c.value.copy(f.position),Xe.material.opacity=.92+Math.sin(H*2.1)*.06-(Math.sin(H*47)>.985?.5:0),it.material.opacity=.2+Math.sin(H*1.7)*.04,nt.forEach(pe=>{pe.s+=pe.v*F,pe.s>318&&(pe.s=-4);let Be=pe.s-ne.s;if(Be<-8||Be>75){pe.m.visible=!1;return}pe.m.visible=Be>2.2;let at=nn(pe.s,pe.side,.93+Math.abs(Math.sin(H*pe.v*5+pe.ph))*.03);pe.m.position.copy(at.p),pe.m.rotation.y=Math.atan2(f.position.x-at.p.x,f.position.z-at.p.z)}),st.forEach(({m:pe,i:Be})=>{let at=Math.floor((ne.s+60)/90)*90+Be*34,x=(H*.035+Be*.37)%1*2-1,P=nn(at+26,x*34,17+Be*3+Math.sin(H*.6+Be)*.5);pe.position.copy(P.p),pe.rotation.y=P.yaw}),Oe.forEach(pe=>{let Be=(H*.16+pe.ph)%1;pe.m.position.y=1+Be*5,pe.m.material.opacity=Math.sin(Be*Math.PI)*.09,pe.m.scale.setScalar(.7+Be*1.4),pe.m.rotation.y=f.rotation.y});for(let pe=C.length-1;pe>=0;pe--)C[pe].s<ne.s+62&&C[pe].s>ne.s-20&&(C[pe].go(),C.splice(pe,1));Ee(),N.material.opacity=fs.smoothstep(ne.s,241,279),wt(F),de&&a(de.userData.it,K(de)),Fe.glitch*=Math.exp(-F*7),He?(be.uniforms.t.value=H%100,be.uniforms.g.value=Fe.glitch,He.render(F)):h.render(u,f),o(ne.s,ne.v,F),en+=T,Di++,en>2.5&&(Vt=Di/en,en=Di=0,H>5&&e.adapt!==!1&&document.visibilityState==="visible"&&(Vt<32&&He?(He.dispose(),He=null,h.setPixelRatio(1),Me()):Vt<24&&h.getPixelRatio()>.75&&(h.setPixelRatio(.75),Me())))}return{S:ne,G:Fe,start(){Sn()},setLang(T){l=T,R.forEach(F=>F.draw())},redraw(){R.forEach(T=>T.draw())},pick:ye,hover(T){return T!==de&&(de=T,T||a(null)),T?T.userData.it:null},ahead(){let T=null,F=1e9;return M.forEach(H=>{let Q=H.getWorldPosition(new U),se=Q.distanceTo(f.position);if(se>13||se<1.5||(Q.project(f),Q.z>1))return;let me=Math.hypot(Q.x,Q.y*.8)+se*.03;me<F&&Math.abs(Q.x)<.75&&(F=me,T=H)}),T},go(T,F){Fe.glitch=r?0:1,(F||Math.abs(T-ne.s)>40)&&(ne.s=Math.max(0,T-(F?0:9)),ne.v=0),ne.to=T},pause(T){ne.paused=T,T||Pt.getDelta()},stopVideos(){fe.forEach(T=>{T.v.pause()})},resumeVideos(){fe.forEach(T=>{T.S&&T.v.play().catch(()=>{})})},info:()=>({fps:Vt,post:!!He,calls:h.info.render.calls,tex:h.info.memory.textures})}}var Ie={T:{en:{nTd:"Branded drama",tdEye:"Branded micro-drama",tdPP:"Product placement",tdH:"Ten Thousand Drinks to Revenge",tdTag:"Framed in one hour. Thirty days to pour her way back.",tdP:"A Dubai revenge drama in ten vertical episodes, written to show how a brand can live inside the plot. Luc\xEDa, the city\u2019s best mixologist, is framed and fired. Her way back runs through a canal caf\xE9 and a case of Mai Dubai that nobody had opened. Every can she cracks drops a ring-pull in the jar, and ten thousand by midnight on Day 30 saves the caf\xE9 and her visa.",tdJar:"ring-pulls in the jar \xB7 target 10,000",tdOut:"episodes out now",tdFl:"flavours in the story",tdC2:"2 episodes produced \xB7 all 10 written",tdDeckB:"Open the brand deck",tdNote:"Spec branded series. Mai Dubai is the example brand; this is not a commissioned campaign.",tdMh:"One Mai Dubai moment in every episode",tdMp:"The product never interrupts the story. It gets discovered, tasted, counted and poured, and each time the plot needs it.",tdCh:"Five cans, five signature drinks",tdCp:"Each flavour becomes a drink on Joe\u2019s menu, and every claim is read straight off the can.",tdSoon:"Written",nSb:"Li Auto drama",sbEye:"Branded micro-drama",sbPP:"In-car placement",sbH1:"The Superstar",sbH2:"in My Back Seat",sbTag:"He asked for twenty minutes. Then he vanished.",sbP:"A Riyadh thriller in fifteen vertical episodes, built around the Li L9. Ninety minutes before the biggest show of Riyadh Season, pop star Arlo Vance asks his driver, Claire, to switch off the tracking. Then he disappears. Every piece of evidence points at her, and the car is where she finds the truth: a voice in the headrest, a guitar pick in the third row, a home video on the ceiling screen.",sbSec:"seconds per episode",sbLive:"tracking off",sbTo:"to showtime \xB7 Riyadh Season",sbOut:"episodes out now",sbCar:"car, in every episode",sbC2:"5 episodes produced \xB7 all 15 written",sbNote:"Spec branded series, pitched by THREE59 to Li Auto. Not a commissioned campaign.",sbMh:"One Li L9 feature in every episode",sbMp:"The car never stops the story. It hides the clue, carries the call and keeps the secret, and each time the plot needs it.",nAbout:"About",aEye:"About",aHi1:"Hi, I\u2019m",aHi2:"Mostafa",aRole:"Creative Producer & AI Creative Director",a1:"For over 14 years, I\u2019ve been turning ideas into campaigns, films, and branded stories and making sense of briefs that start with \u201Cwe want something different.\u201D",a2:"I work with brands and agencies to shape concepts, lead creative production, and bring ambitious ideas to life. AI is a big part of how I create, but the story always comes first.",a3:"I also help companies turn their capabilities into compelling pitches, presentations, and creative proposals, giving business development teams a clear story to sell, backed by a vision for how it can actually be made.",a4a:"Based in Dubai.",a4b:"I take the work seriously.",a4c:"Myself, a little less.",aCta:"Work with me",brand:"Mostafa Elsayaad",role:"Creative Producer & AI Creative Director",nWork:"Work",nServices:"Services",nProcess:"Process",nPackages:"Packages",nFilms:"Film work",nCta:"Start a project",h1a:"Ideas that",h1b:"render.",lede:"I take a brand from one sentence to finished films, key visuals and pitch decks, with fourteen years of real production behind every frame.",cta1:"See the work",cta2:"Brief me in one line",f1:"years in production",f2:"AI films & visuals",f3:"markets: UAE \xB7 KSA \xB7 Egypt",f4:"native creative",wEye:"Selected films",wH:"Every frame began as a sentence.",wSub:"Hover a film to read the line that started it. Click to watch with sound.",sEye:"Short form \xB7 9:16",sH:"Made for the scroll.",nSeries:"Six Seconds",ssNew:"NEW",ssBadge:"Six Seconds \xB7 original micro-drama, 6 episodes out",ssEye:"Original micro-drama series",ssH:"Six Seconds",ssTag:"Saving his brother means forgetting him.",ssP:"A London thriller told in one-minute vertical episodes. Two street kids fall into a begging racket run by a man posing as a charity benefactor. After an accident, one of them can see six seconds into the future, and every time he looks, he loses a memory of the brother he is trying to save. Written, designed and directed by me with AI.",ss1:"episodes",ss3:"episodes out now",ssC2:"6 episodes produced \xB7 all 40 written",ssCta:"Watch episode 1",spEye:"Original micro-drama series",spH:"The Storm Prince",spSub:"refused his bride for a mortal",spTag:"First the axe. Then the sky.",spP:"A Norse-inspired fantasy romance told in vertical episodes of about 70 seconds. Halvar, heir of a kingdom in the sky, carries an axe that only wakes for a heart that is whole. He falls for a mortal sea-rescue medic and refuses his bride in front of the whole court, and she walks down to his oldest enemy with the one secret that can end him. Written, designed and directed by me with AI.",sp3:"episodes out now",spC2:"5 episodes produced \xB7 all 40 written",spCta:"Watch episode 1",slEye:"Original micro-drama series",slH:"Seven Lives",slLives:"Six lives spent. One kept.",slTag:"He lost his name. Not his heart.",slP:"A New York revenge drama told in vertical episodes of 60 to 90 seconds. The day before his wedding, a developer signs everything he owns over to his fianc\xE9e, then loses his memory in a crash on the FDR Drive and wakes up with no name. A stray tabby who can see what people can\u2019t leads him back to the top, and pays for every rescue with one of his seven lives. Written, designed and directed by me with AI.",sl3:"episodes out now",slC2:"4 episodes produced \xB7 all 40 written",slCta:"Watch episode 1",ssBand:["New original series","Six Seconds","Six episodes out now","London","40 \xD7 60 seconds"],oEye:"Original micro-drama series",oH:"One Wish Before Dawn",oTag:"Every wish has a price.",oP:"A romantic fantasy thriller told in one-minute vertical episodes. A grieving photographer slips into the Great Pyramid in search of a scarab said to grant one wish, and finds a living world, a cursed guardian and a love that costs a life. Written, designed and directed by me with AI, in English and Arabic.",st1:"episodes",st2:"per episode",st3:"vertical, mobile-first",st4:"night, sunset to dawn",c1t:"Role",c1:"Creator \xB7 Writer \xB7 Director \xB7 AI Artist",c2t:"Status",c2:"2 episodes produced \xB7 all 30 written",oCta:"Watch the trailer",oDeck:"Open the series deck",peek:"Inside the deck \xB7 tap any page",dkGs:"Open in Google Slides",kEye:"Key visuals",kH:"Stills that stop thumbs.",vEye:"What I make",vH:"One director. The whole pipeline.",vSub:"Hire me for one piece of the chain or the full run, from the first idea to the final master in every ratio.",pEye:"Process",pH:"From one sentence to the screen.",pSub:"Here is how the Rawaa film was built, step by step. Every project follows the same six stages.",lbl2:"World sheet \xB7 locked look",lbl3:"Keyframe 02 / 06",lbl4:"Motion pass",super:"The longer the grain, the longer the table.",yEye:"Why a producer behind the prompt",q1:"The machine is fast. Taste isn't automatic.",q2:"Fourteen years of sets, crews and client rooms go into every prompt.",kgEye:"Ways to work together",kgH:"Pick a starting point.",kgSub:"Every project is quoted on the brief. These are the four ways most clients start.",qEye:"Questions clients ask",qH:"Before you brief.",ctEye:"Start a project",ctH1:"Have a sentence?",ctH2:"Let's render it.",fLine:"Your idea or brief, in one line",fNeed:"What do you need?",fWhen:"Timeline",fCo:"Brand or agency",fName:"Your name",fMail:"Your email or phone",fBuild:"Build my brief",oBrief:"Your brief",oCopy:"Copy brief",oMail:"Open in email",oWa:"Send on WhatsApp",mQuick:"Chat on WhatsApp now",oSend:"Send it to",oNote:"I reply within one working day with questions, an approach and a quote.",foot1:"Mostafa Elsayaad \xB7 Creative Producer & AI Creative Director \xB7 Dubai, UAE",foot2:"All work shown was created with AI under my direction for the brands named.",all:"All",copied:"Brief copied",copyFail:"Select the text and copy it",langBtn:"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",watch:"Watch",briefHead:"NEW BRIEF",bLine:"Idea",bNeed:"Needs",bWhen:"Timeline",bCo:"Brand",bFrom:"From",tbd:"to discuss",ebEye:"Original micro-drama series",ebPre:"From Dockhand to",ebH:"Dragon King",ebTag:"He was born to burn. She was born to stop him.",ebP:"A fantasy drama in ten vertical chapters of about a minute each. Twelve years after the Iron Veil burned his village, Kael hauls crates on the docks of Sereth and hides the one thing the empire swore was dead: he is half dragon. The only healer who can quiet his fire is the daughter of the man who lit it, and her blood is leading the hunters to his door. Written, designed and directed by me with AI.",eb3:"episodes out now",ebC2:"5 episodes produced \xB7 all 10 written",ebCta:"Watch episode 1",ebSoonN:"Chapters 06\u201310",ebSoonT:"Written. Waiting for a home."},ar:{nTd:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A",tdEye:"\u062F\u0631\u0627\u0645\u0627 \u0642\u0635\u064A\u0631\u0629 \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",tdPP:"\u0625\u062F\u0645\u0627\u062C \u0627\u0644\u0645\u0646\u062A\u062C",tdH:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645",tdTag:"\u0644\u064F\u0641\u0651\u0642\u062A \u0644\u0647\u0627 \u0627\u0644\u062A\u0647\u0645\u0629 \u0641\u064A \u0633\u0627\u0639\u0629\u060C \u0648\u0623\u0645\u0627\u0645\u0647\u0627 \u062B\u0644\u0627\u062B\u0648\u0646 \u064A\u0648\u0645\u0627\u064B \u0644\u062A\u0633\u062A\u0639\u064A\u062F \u062D\u064A\u0627\u062A\u0647\u0627 \u0643\u0648\u0628\u0627\u064B \u0628\u0639\u062F \u0643\u0648\u0628.",tdP:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0646\u062A\u0642\u0627\u0645 \u0641\u064A \u062F\u0628\u064A \u0645\u0646 \u0639\u0634\u0631 \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0643\u064F\u062A\u0628\u062A \u0644\u062A\u064F\u0638\u0647\u0631 \u0643\u064A\u0641 \u062A\u0639\u064A\u0634 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062D\u0628\u0643\u0629. \u0644\u0648\u0633\u064A\u0627\u060C \u0623\u0645\u0647\u0631 \u0635\u0627\u0646\u0639\u0629 \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0641\u064A \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u060C \u062A\u064F\u0644\u0641\u064E\u0651\u0642 \u0644\u0647\u0627 \u062A\u0647\u0645\u0629 \u0648\u062A\u064F\u0637\u0631\u062F. \u0637\u0631\u064A\u0642 \u0639\u0648\u062F\u062A\u0647\u0627 \u064A\u0645\u0631\u0651 \u0628\u0645\u0642\u0647\u0649 \u0639\u0644\u0649 \u0627\u0644\u0642\u0646\u0627\u0629 \u0648\u0635\u0646\u062F\u0648\u0642 \u0645\u0646 \xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0644\u0645 \u064A\u0641\u062A\u062D\u0647 \u0623\u062D\u062F. \u0643\u0644 \u0639\u0644\u0628\u0629 \u062A\u0641\u062A\u062D\u0647\u0627 \u062A\u064F\u0633\u0642\u0637 \u062D\u0644\u0642\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u062C\u0631\u0629\u060C \u0648\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u062D\u0644\u0642\u0629 \u0642\u0628\u0644 \u0645\u0646\u062A\u0635\u0641 \u0644\u064A\u0644 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0646 \u062A\u0646\u0642\u0630 \u0627\u0644\u0645\u0642\u0647\u0649 \u0648\u062A\u0623\u0634\u064A\u0631\u062A\u0647\u0627.",tdJar:"\u062D\u0644\u0642\u0629 \u0639\u0644\u0628\u0629 \u0641\u064A \u0627\u0644\u062C\u0631\u0629 \xB7 \u0627\u0644\u0647\u062F\u0641 \u0661\u0660\u066C\u0660\u0660\u0660",tdOut:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u062A\u0627\u062D\u062A\u0627\u0646 \u0627\u0644\u0622\u0646",tdFl:"\u0646\u0643\u0647\u0627\u062A \u062F\u0627\u062E\u0644 \u0627\u0644\u0642\u0635\u0629",tdC2:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u0646\u062A\u062C\u062A\u0627\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0639\u0634\u0631 \u0645\u0643\u062A\u0648\u0628\u0629",tdDeckB:"\u0627\u0641\u062A\u062D \u0639\u0631\u0636 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629",tdNote:"\u0645\u0633\u0644\u0633\u0644 \u0645\u0642\u062A\u0631\u062D \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0648\xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0641\u064A\u0647 \u0645\u062B\u0627\u0644 \u062A\u0648\u0636\u064A\u062D\u064A\u060C \u0648\u0644\u064A\u0633 \u062D\u0645\u0644\u0629 \u0628\u062A\u0643\u0644\u064A\u0641 \u0645\u0646 \u0627\u0644\u0639\u0644\u0627\u0645\u0629.",tdMh:"\u0644\u062D\u0638\u0629 \u0644\u0640\xAB\u0645\u0627\u064A \u062F\u0628\u064A\xBB \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",tdMp:"\u0627\u0644\u0645\u0646\u062A\u062C \u0644\u0627 \u064A\u0642\u0637\u0639 \u0627\u0644\u0642\u0635\u0629 \u0623\u0628\u062F\u0627\u064B. \u064A\u064F\u0643\u062A\u0634\u064E\u0641 \u0648\u064A\u064F\u062A\u0630\u0648\u064E\u0651\u0642 \u0648\u064A\u064F\u0639\u064E\u062F\u0651 \u0648\u064A\u064F\u0633\u0643\u0628\u060C \u0648\u0627\u0644\u062D\u0628\u0643\u0629 \u062A\u062D\u062A\u0627\u062C\u0647 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629.",tdCh:"\u062E\u0645\u0633 \u0639\u0644\u0628\u060C \u062E\u0645\u0633\u0629 \u0645\u0634\u0631\u0648\u0628\u0627\u062A \u0645\u0645\u064A\u0651\u0632\u0629",tdCp:"\u0643\u0644 \u0646\u0643\u0647\u0629 \u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0645\u0634\u0631\u0648\u0628 \u0641\u064A \u0642\u0627\u0626\u0645\u0629 \u0645\u0642\u0647\u0649 \u062C\u0648\u060C \u0648\u0643\u0644 \u0645\u0639\u0644\u0648\u0645\u0629 \u0645\u0642\u0631\u0648\u0621\u0629 \u0643\u0645\u0627 \u0647\u064A \u0639\u0644\u0649 \u0627\u0644\u0639\u0644\u0628\u0629.",tdSoon:"\u0645\u0643\u062A\u0648\u0628\u0629",nSb:"\u062F\u0631\u0627\u0645\u0627 \u0644\u064A \u0623\u0648\u062A\u0648",sbEye:"\u062F\u0631\u0627\u0645\u0627 \u0642\u0635\u064A\u0631\u0629 \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629",sbPP:"\u0625\u062F\u0645\u0627\u062C \u062F\u0627\u062E\u0644 \u0627\u0644\u0633\u064A\u0627\u0631\u0629",sbH1:"\u0627\u0644\u0646\u062C\u0645",sbH2:"\u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A",sbTag:"\u0637\u0644\u0628 \u0639\u0634\u0631\u064A\u0646 \u062F\u0642\u064A\u0642\u0629 \u0641\u0642\u0637\u060C \u062B\u0645 \u0627\u062E\u062A\u0641\u0649.",sbP:"\u0645\u0633\u0644\u0633\u0644 \u062A\u0634\u0648\u064A\u0642 \u0641\u064A \u0627\u0644\u0631\u064A\u0627\u0636 \u0645\u0646 \u062E\u0645\u0633 \u0639\u0634\u0631\u0629 \u062D\u0644\u0642\u0629 \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0628\u064F\u0646\u064A \u062D\u0648\u0644 \u0633\u064A\u0627\u0631\u0629 Li L9. \u0642\u0628\u0644 \u062A\u0633\u0639\u064A\u0646 \u062F\u0642\u064A\u0642\u0629 \u0645\u0646 \u0623\u0643\u0628\u0631 \u062D\u0641\u0644\u0627\u062A \u0645\u0648\u0633\u0645 \u0627\u0644\u0631\u064A\u0627\u0636\u060C \u064A\u0637\u0644\u0628 \u0646\u062C\u0645 \u0627\u0644\u0628\u0648\u0628 \u0622\u0631\u0644\u0648 \u0641\u0627\u0646\u0633 \u0645\u0646 \u0633\u0627\u0626\u0642\u062A\u0647 \u0643\u0644\u064A\u0631 \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u062A\u062A\u0628\u0651\u0639\u060C \u062B\u0645 \u064A\u062E\u062A\u0641\u064A. \u0643\u0644 \u0627\u0644\u0623\u062F\u0644\u0629 \u062A\u0634\u064A\u0631 \u0625\u0644\u064A\u0647\u0627\u060C \u0648\u0641\u064A \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0646\u0641\u0633\u0647\u0627 \u062A\u062C\u062F \u0627\u0644\u062D\u0642\u064A\u0642\u0629: \u0635\u0648\u062A \u0641\u064A \u0645\u0633\u0646\u062F \u0627\u0644\u0631\u0623\u0633\u060C \u0648\u0631\u064A\u0634\u0629 \u062C\u064A\u062A\u0627\u0631 \u0641\u064A \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B\u060C \u0648\u0641\u064A\u062F\u064A\u0648 \u0639\u0627\u0626\u0644\u064A \u0639\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641.",sbSec:"\u062B\u0627\u0646\u064A\u0629 \u0644\u0643\u0644 \u062D\u0644\u0642\u0629 \u062A\u0642\u0631\u064A\u0628\u0627\u064B",sbLive:"\u0627\u0644\u062A\u062A\u0628\u0651\u0639 \u0645\u062A\u0648\u0642\u0641",sbTo:"\u062D\u062A\u0649 \u0628\u062F\u0621 \u0627\u0644\u0639\u0631\u0636 \xB7 \u0645\u0648\u0633\u0645 \u0627\u0644\u0631\u064A\u0627\u0636",sbOut:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",sbCar:"\u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",sbC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u0640\u0661\u0665 \u0643\u0644\u0647\u0627 \u0645\u0643\u062A\u0648\u0628\u0629",sbNote:"\u0645\u0633\u0644\u0633\u0644 \u0645\u0642\u062A\u0631\u062D \u0628\u0639\u0644\u0627\u0645\u0629 \u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0642\u062F\u0651\u0645\u062A\u0647 THREE59 \u0625\u0644\u0649 \u0644\u064A \u0623\u0648\u062A\u0648\u060C \u0648\u0644\u064A\u0633 \u062D\u0645\u0644\u0629 \u0628\u062A\u0643\u0644\u064A\u0641 \u0645\u0646 \u0627\u0644\u0639\u0644\u0627\u0645\u0629.",sbMh:"\u0645\u064A\u0632\u0629 \u0645\u0646 Li L9 \u0641\u064A \u0643\u0644 \u062D\u0644\u0642\u0629",sbMp:"\u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0644\u0627 \u062A\u0648\u0642\u0641 \u0627\u0644\u0642\u0635\u0629 \u0623\u0628\u062F\u0627\u064B. \u062A\u064F\u062E\u0641\u064A \u0627\u0644\u062F\u0644\u064A\u0644\u060C \u0648\u062A\u062D\u0645\u0644 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629\u060C \u0648\u062A\u062D\u0641\u0638 \u0627\u0644\u0633\u0631\u060C \u0648\u0627\u0644\u062D\u0628\u0643\u0629 \u062A\u062D\u062A\u0627\u062C\u0647\u0627 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629.",nAbout:"\u0645\u0646 \u0623\u0646\u0627",aEye:"\u0645\u0646 \u0623\u0646\u0627",aHi1:"\u0623\u0647\u0644\u0627\u064B\u060C \u0623\u0646\u0627",aHi2:"\u0645\u0635\u0637\u0641\u0649",aRole:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",a1:"\u0645\u0646\u0630 \u0623\u0643\u062B\u0631 \u0645\u0646 \u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0648\u0623\u0646\u0627 \u0623\u062D\u0648\u0651\u0644 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0625\u0644\u0649 \u062D\u0645\u0644\u0627\u062A \u0648\u0623\u0641\u0644\u0627\u0645 \u0648\u0642\u0635\u0635 \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629\u060C \u0648\u0623\u0641\u0643\u0651 \u0634\u064A\u0641\u0631\u0629 \u0627\u0644\u0645\u0648\u062C\u0632\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0628\u062F\u0623 \u0628\u0639\u0628\u0627\u0631\u0629 \xAB\u0646\u0631\u064A\u062F \u0634\u064A\u0626\u0627\u064B \u0645\u062E\u062A\u0644\u0641\u0627\u064B\xBB.",a2:"\u0623\u0639\u0645\u0644 \u0645\u0639 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0648\u0627\u0644\u0648\u0643\u0627\u0644\u0627\u062A \u0639\u0644\u0649 \u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0642\u064A\u0627\u062F\u0629 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0625\u0628\u062F\u0627\u0639\u064A \u0648\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0637\u0645\u0648\u062D\u0627\u062A \u0627\u0644\u0643\u0628\u064A\u0631\u0629 \u0625\u0644\u0649 \u0623\u0639\u0645\u0627\u0644 \u062D\u0642\u064A\u0642\u064A\u0629. \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062C\u0632\u0621 \u0623\u0633\u0627\u0633\u064A \u0645\u0646 \u0637\u0631\u064A\u0642\u062A\u064A \u0641\u064A \u0627\u0644\u0625\u0628\u062F\u0627\u0639\u060C \u0644\u0643\u0646 \u0627\u0644\u0642\u0635\u0629 \u062A\u0623\u062A\u064A \u062F\u0627\u0626\u0645\u0627\u064B \u0623\u0648\u0644\u0627\u064B.",a3:"\u0648\u0623\u0633\u0627\u0639\u062F \u0627\u0644\u0634\u0631\u0643\u0627\u062A \u0623\u064A\u0636\u0627\u064B \u0639\u0644\u0649 \u062A\u062D\u0648\u064A\u0644 \u0642\u062F\u0631\u0627\u062A\u0647\u0627 \u0625\u0644\u0649 \u0639\u0631\u0648\u0636 \u0645\u0646\u0627\u0641\u0633\u0629 \u0648\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A \u0625\u0628\u062F\u0627\u0639\u064A\u0629 \u0645\u0642\u0646\u0639\u0629\u060C \u062A\u0645\u0646\u062D \u0641\u0631\u0642 \u062A\u0637\u0648\u064A\u0631 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0642\u0635\u0629 \u0648\u0627\u0636\u062D\u0629 \u062A\u0628\u064A\u0639\u0647\u0627\u060C \u0648\u0631\u0624\u064A\u0629 \u0639\u0645\u0644\u064A\u0629 \u0644\u0643\u064A\u0641\u064A\u0629 \u062A\u0646\u0641\u064A\u0630\u0647\u0627 \u0641\u0639\u0644\u0627\u064B.",a4a:"\u0645\u0642\u064A\u0645 \u0641\u064A \u062F\u0628\u064A.",a4b:"\u0622\u062E\u0630 \u0627\u0644\u0639\u0645\u0644 \u0628\u062C\u062F\u064A\u0629.",a4c:"\u0648\u0646\u0641\u0633\u064A\u2026 \u0623\u0642\u0644 \u0642\u0644\u064A\u0644\u0627\u064B.",aCta:"\u0644\u0646\u0639\u0645\u0644 \u0645\u0639\u0627\u064B",brand:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F",role:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",nWork:"\u0627\u0644\u0623\u0639\u0645\u0627\u0644",nServices:"\u0627\u0644\u062E\u062F\u0645\u0627\u062A",nProcess:"\u0627\u0644\u0645\u0646\u0647\u062C",nPackages:"\u0627\u0644\u0628\u0627\u0642\u0627\u062A",nFilms:"\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0625\u0646\u062A\u0627\u062C",nCta:"\u0627\u0628\u062F\u0623 \u0645\u0634\u0631\u0648\u0639\u0643",h1a:"\u0623\u0641\u0643\u0627\u0631\u064C",h1b:"\u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629.",lede:"\u0622\u062E\u0630 \u0639\u0644\u0627\u0645\u062A\u0643 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0645\u0646 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0625\u0644\u0649 \u0623\u0641\u0644\u0627\u0645 \u0645\u0643\u062A\u0645\u0644\u0629 \u0648\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629\u060C \u0648\u0645\u0639\u064A \u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0645\u0646 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u062E\u0644\u0641 \u0643\u0644 \u0644\u0642\u0637\u0629.",cta1:"\u0634\u0627\u0647\u062F \u0627\u0644\u0623\u0639\u0645\u0627\u0644",cta2:"\u0623\u0631\u0633\u0644 \u0641\u0643\u0631\u062A\u0643 \u0641\u064A \u0633\u0637\u0631",f1:"\u0639\u0627\u0645\u0627\u064B \u0641\u064A \u0627\u0644\u0625\u0646\u062A\u0627\u062C",f2:"\u0641\u064A\u0644\u0645\u0627\u064B \u0648\u062A\u0635\u0645\u064A\u0645\u0627\u064B \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",f3:"\u0623\u0633\u0648\u0627\u0642: \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A \xB7 \u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629 \xB7 \u0645\u0635\u0631",f4:"\u0625\u0628\u062F\u0627\u0639 \u0628\u0644\u063A\u062A\u064A\u0646",wEye:"\u0623\u0641\u0644\u0627\u0645 \u0645\u062E\u062A\u0627\u0631\u0629",wH:"\u0643\u0644 \u0644\u0642\u0637\u0629 \u0628\u062F\u0623\u062A \u0628\u062C\u0645\u0644\u0629.",wSub:"\u0645\u0631\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0641\u064A\u0644\u0645 \u0644\u062A\u0642\u0631\u0623 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0630\u064A \u0628\u062F\u0623\u0647\u060C \u0648\u0627\u0636\u063A\u0637 \u0644\u062A\u0634\u0627\u0647\u062F\u0647 \u0628\u0627\u0644\u0635\u0648\u062A.",sEye:"\u0645\u062D\u062A\u0648\u0649 \u0642\u0635\u064A\u0631 \xB7 \u0669:\u0661\u0666",sH:"\u0635\u064F\u0646\u0639 \u0644\u064A\u0648\u0642\u0641 \u0627\u0644\u062A\u0645\u0631\u064A\u0631.",nSeries:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D",ssNew:"\u062C\u062F\u064A\u062F",ssBadge:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A\u0629\u060C \u0666 \u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629",ssEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",ssH:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D",ssTag:"\u0625\u0646\u0642\u0627\u0630 \u0623\u062E\u064A\u0647 \u064A\u0639\u0646\u064A \u0623\u0646 \u064A\u0646\u0633\u0627\u0647.",ssP:"\u062F\u0631\u0627\u0645\u0627 \u062A\u0634\u0648\u064A\u0642 \u0644\u0646\u062F\u0646\u064A\u0629 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u062F\u0642\u064A\u0642\u0629. \u0637\u0641\u0644\u0627\u0646 \u0645\u0646 \u0627\u0644\u0634\u0627\u0631\u0639 \u064A\u0642\u0639\u0627\u0646 \u0641\u064A \u0634\u0628\u0643\u0629 \u062A\u0633\u0648\u0651\u0644 \u064A\u062F\u064A\u0631\u0647\u0627 \u0631\u062C\u0644 \u064A\u062E\u062A\u0628\u0626 \u062E\u0644\u0641 \u0642\u0646\u0627\u0639 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u062E\u064A\u0631\u064A. \u0628\u0639\u062F \u062D\u0627\u062F\u062B\u060C \u064A\u0635\u0628\u062D \u0623\u062D\u062F\u0647\u0645\u0627 \u0642\u0627\u062F\u0631\u0627\u064B \u0639\u0644\u0649 \u0631\u0624\u064A\u0629 \u0633\u062A \u062B\u0648\u0627\u0646\u064D \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644\u060C \u0644\u0643\u0646\u0647 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629 \u064A\u0646\u0638\u0631 \u0641\u064A\u0647\u0627 \u064A\u0641\u0642\u062F \u0630\u0643\u0631\u0649 \u0645\u0646 \u0627\u0644\u0623\u062E \u0627\u0644\u0630\u064A \u064A\u062D\u0627\u0648\u0644 \u0625\u0646\u0642\u0627\u0630\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",ss1:"\u062D\u0644\u0642\u0629",ss3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",ssC2:"\u0666 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",ssCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",spEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",spH:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629",spSub:"\u0631\u0641\u0636 \u0639\u0631\u0648\u0633\u0647 \u0645\u0646 \u0623\u062C\u0644 \u0641\u0627\u0646\u064A\u0629",spTag:"\u0627\u0644\u0641\u0623\u0633 \u0623\u0648\u0644\u0627\u064B. \u062B\u0645 \u0627\u0644\u0633\u0645\u0627\u0621.",spP:"\u0631\u0648\u0645\u0627\u0646\u0633\u064A\u0629 \u0641\u0627\u0646\u062A\u0627\u0632\u064A\u0629 \u0645\u0633\u062A\u0648\u062D\u0627\u0629 \u0645\u0646 \u0627\u0644\u0623\u0633\u0627\u0637\u064A\u0631 \u0627\u0644\u0625\u0633\u0643\u0646\u062F\u0646\u0627\u0641\u064A\u0629\u060C \u062A\u064F\u0631\u0648\u0649 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u0646\u062D\u0648 \u0667\u0660 \u062B\u0627\u0646\u064A\u0629. \u0647\u0627\u0644\u0641\u0627\u0631\u060C \u0648\u0631\u064A\u062B \u0645\u0645\u0644\u0643\u0629 \u0641\u064A \u0627\u0644\u0633\u0645\u0627\u0621\u060C \u064A\u062D\u0645\u0644 \u0641\u0623\u0633\u0627\u064B \u0644\u0627 \u062A\u0633\u062A\u064A\u0642\u0638 \u0625\u0644\u0627 \u0644\u0642\u0644\u0628\u064D \u0643\u0627\u0645\u0644. \u064A\u0642\u0639 \u0641\u064A \u062D\u0628 \u0645\u064F\u0633\u0639\u0641\u0629 \u0625\u0646\u0642\u0627\u0630 \u0628\u062D\u0631\u064A \u0645\u0646 \u0639\u0627\u0644\u0645 \u0627\u0644\u0628\u0634\u0631 \u0648\u064A\u0631\u0641\u0636 \u0639\u0631\u0648\u0633\u0647 \u0623\u0645\u0627\u0645 \u0627\u0644\u0628\u0644\u0627\u0637 \u0643\u0644\u0647\u060C \u0641\u062A\u0646\u0632\u0644 \u0625\u0644\u0649 \u0623\u0644\u062F\u0651 \u0623\u0639\u062F\u0627\u0626\u0647 \u0648\u0645\u0639\u0647\u0627 \u0627\u0644\u0633\u0631 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0642\u0627\u062F\u0631 \u0639\u0644\u0649 \u0625\u0646\u0647\u0627\u0626\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",sp3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",spC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",spCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",slEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",slH:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D",slLives:"\u0633\u062A\u0651 \u0623\u0631\u0648\u0627\u062D \u0623\u064F\u0646\u0641\u0642\u062A\u060C \u0648\u0628\u0642\u064A\u062A \u0648\u0627\u062D\u062F\u0629.",slTag:"\u0641\u0642\u062F \u0627\u0633\u0645\u0647\u060C \u0648\u0644\u0645 \u064A\u0641\u0642\u062F \u0642\u0644\u0628\u0647.",slP:"\u062F\u0631\u0627\u0645\u0627 \u0627\u0646\u062A\u0642\u0627\u0645 \u0646\u064A\u0648\u064A\u0648\u0631\u0643\u064A\u0629 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u062A\u062A\u0631\u0627\u0648\u062D \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u0628\u064A\u0646 \u0666\u0660 \u0648\u0669\u0660 \u062B\u0627\u0646\u064A\u0629. \u0642\u0628\u0644 \u0632\u0641\u0627\u0641\u0647 \u0628\u064A\u0648\u0645\u060C \u064A\u062A\u0646\u0627\u0632\u0644 \u0631\u062C\u0644 \u0623\u0639\u0645\u0627\u0644 \u0639\u0646 \u0643\u0644 \u0645\u0627 \u064A\u0645\u0644\u0643 \u0644\u062E\u0637\u064A\u0628\u062A\u0647\u060C \u062B\u0645 \u064A\u0641\u0642\u062F \u0630\u0627\u0643\u0631\u062A\u0647 \u0641\u064A \u062D\u0627\u062F\u062B \u0639\u0644\u0649 \u0637\u0631\u064A\u0642 FDR \u0648\u064A\u0633\u062A\u064A\u0642\u0638 \u0628\u0644\u0627 \u0627\u0633\u0645. \u0642\u0637\u064C\u0651 \u0634\u0627\u0631\u062F \u064A\u0631\u0649 \u0645\u0627 \u0644\u0627 \u064A\u0631\u0627\u0647 \u0627\u0644\u0628\u0634\u0631 \u064A\u0639\u064A\u062F\u0647 \u0625\u0644\u0649 \u0627\u0644\u0642\u0645\u0629\u060C \u0648\u064A\u062F\u0641\u0639 \u062B\u0645\u0646 \u0643\u0644 \u0625\u0646\u0642\u0627\u0630 \u0631\u0648\u062D\u0627\u064B \u0645\u0646 \u0623\u0631\u0648\u0627\u062D\u0647 \u0627\u0644\u0633\u0628\u0639. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",sl3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",slC2:"\u0664 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0664\u0660 \u062D\u0644\u0642\u0629 \u0645\u0643\u062A\u0648\u0628\u0629",slCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",ssBand:["\u0645\u0633\u0644\u0633\u0644 \u0623\u0635\u0644\u064A \u062C\u062F\u064A\u062F","\u0633\u062A \u062B\u0648\u0627\u0646\u064D","\u0633\u062A \u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629","\u0644\u0646\u062F\u0646","\u0664\u0660 \xD7 \u0666\u0660 \u062B\u0627\u0646\u064A\u0629"],oEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",oH:"\u0623\u0645\u0646\u064A\u0629 \u0642\u0628\u0644 \u0627\u0644\u0641\u062C\u0631",oTag:"\u0644\u0643\u0644 \u0623\u0645\u0646\u064A\u0629 \u062B\u0645\u0646.",oP:"\u062A\u0634\u0648\u064A\u0642 \u0631\u0648\u0645\u0627\u0646\u0633\u064A \u062E\u064A\u0627\u0644\u064A \u064A\u064F\u0631\u0648\u0649 \u0641\u064A \u062D\u0644\u0642\u0627\u062A \u0639\u0645\u0648\u062F\u064A\u0629 \u0645\u062F\u0629 \u0643\u0644 \u0645\u0646\u0647\u0627 \u062F\u0642\u064A\u0642\u0629. \u0645\u0635\u0648\u0651\u0631\u0629 \u0645\u0641\u062C\u0648\u0639\u0629 \u062A\u062A\u0633\u0644\u0651\u0644 \u0625\u0644\u0649 \u0627\u0644\u0647\u0631\u0645 \u0627\u0644\u0623\u0643\u0628\u0631 \u0628\u062D\u062B\u0627\u064B \u0639\u0646 \u062C\u0639\u0631\u0627\u0646\u064D \u064A\u064F\u0642\u0627\u0644 \u0625\u0646\u0647 \u064A\u062D\u0642\u0642 \u0623\u0645\u0646\u064A\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0641\u062A\u062C\u062F \u0639\u0627\u0644\u0645\u0627\u064B \u062D\u064A\u0651\u0627\u064B \u0648\u062D\u0627\u0631\u0633\u0627\u064B \u0645\u0644\u0639\u0648\u0646\u0627\u064B \u0648\u062D\u0628\u0627\u064B \u062B\u0645\u0646\u0647 \u062D\u064A\u0627\u0629. \u0645\u0646 \u0643\u062A\u0627\u0628\u062A\u064A \u0648\u062A\u0635\u0645\u064A\u0645\u064A \u0648\u0625\u062E\u0631\u0627\u062C\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.",st1:"\u062D\u0644\u0642\u0629",st2:"\u0644\u0643\u0644 \u062D\u0644\u0642\u0629",st3:"\u0639\u0645\u0648\u062F\u064A\u060C \u0644\u0644\u062C\u0648\u0627\u0644 \u0623\u0648\u0644\u0627\u064B",st4:"\u0644\u064A\u0644\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0645\u0646 \u0627\u0644\u063A\u0631\u0648\u0628 \u0625\u0644\u0649 \u0627\u0644\u0641\u062C\u0631",c1t:"\u0627\u0644\u062F\u0648\u0631",c1:"\u0635\u0627\u062D\u0628 \u0627\u0644\u0641\u0643\u0631\u0629 \xB7 \u0643\u0627\u062A\u0628 \xB7 \u0645\u062E\u0631\u062C \xB7 \u0641\u0646\u0627\u0646 \u0630\u0643\u0627\u0621 \u0627\u0635\u0637\u0646\u0627\u0639\u064A",c2t:"\u0627\u0644\u062D\u0627\u0644\u0629",c2:"\u062D\u0644\u0642\u062A\u0627\u0646 \u0645\u0646\u062A\u062C\u062A\u0627\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0627\u062A \u0627\u0644\u062B\u0644\u0627\u062B\u0648\u0646 \u0645\u0643\u062A\u0648\u0628\u0629",oCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u062A\u0634\u0648\u064A\u0642\u064A",oDeck:"\u0627\u0641\u062A\u062D \u0639\u0631\u0636 \u0627\u0644\u0645\u0633\u0644\u0633\u0644",peek:"\u062F\u0627\u062E\u0644 \u0627\u0644\u0639\u0631\u0636 \xB7 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0635\u0641\u062D\u0629",dkGs:"\u0627\u0641\u062A\u062D \u0641\u064A Google Slides",kEye:"\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629",kH:"\u0635\u0648\u0631\u064C \u062A\u0648\u0642\u0641 \u0627\u0644\u0625\u0628\u0647\u0627\u0645.",vEye:"\u0645\u0627\u0630\u0627 \u0623\u0635\u0646\u0639",vH:"\u0645\u062E\u0631\u062C \u0648\u0627\u062D\u062F. \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0643\u0627\u0645\u0644\u0629.",vSub:"\u0627\u0633\u062A\u0639\u0646 \u0628\u064A \u0641\u064A \u062D\u0644\u0642\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0627\u0644\u0633\u0644\u0633\u0644\u0629 \u0623\u0648 \u0641\u064A \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u0627\u0645\u0644\u0627\u064B\u060C \u0645\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u062D\u062A\u0649 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A.",pEye:"\u0627\u0644\u0645\u0646\u0647\u062C",pH:"\u0645\u0646 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629.",pSub:"\u0647\u0643\u0630\u0627 \u0635\u064F\u0646\u0639 \u0641\u064A\u0644\u0645 \xAB\u0631\u0648\u0627\u0621\xBB \u062E\u0637\u0648\u0629 \u0628\u062E\u0637\u0648\u0629. \u0648\u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u064A\u0645\u0631\u0651 \u0628\u0627\u0644\u0645\u0631\u0627\u062D\u0644 \u0627\u0644\u0633\u062A \u0646\u0641\u0633\u0647\u0627.",lbl2:"\u0644\u0648\u062D\u0629 \u0627\u0644\u0639\u0627\u0644\u0645 \xB7 \u0645\u0638\u0647\u0631 \u062B\u0627\u0628\u062A",lbl3:"\u0625\u0637\u0627\u0631 \u0631\u0626\u064A\u0633\u064A \u0660\u0662 / \u0660\u0666",lbl4:"\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062D\u0631\u0643\u0629",super:"\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629.",yEye:"\u0644\u0645\u0627\u0630\u0627 \u0645\u0646\u062A\u062C\u064C \u062E\u0644\u0641 \u0627\u0644\u0623\u0645\u0631 \u0627\u0644\u0646\u0635\u064A",q1:"\u0627\u0644\u0622\u0644\u0629 \u0633\u0631\u064A\u0639\u0629\u060C \u0644\u0643\u0646 \u0627\u0644\u0630\u0648\u0642 \u0644\u0627 \u064A\u0623\u062A\u064A \u062A\u0644\u0642\u0627\u0626\u064A\u0627\u064B.",q2:"\u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0645\u0646 \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0648\u0641\u0631\u0642 \u0627\u0644\u0639\u0645\u0644 \u0648\u063A\u0631\u0641 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u062A\u062F\u062E\u0644 \u0641\u064A \u0643\u0644 \u0623\u0645\u0631 \u0646\u0635\u064A.",kgEye:"\u0637\u0631\u0642 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0627\u064B",kgH:"\u0627\u062E\u062A\u0631 \u0646\u0642\u0637\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629.",kgSub:"\u064A\u064F\u0633\u0639\u064E\u0651\u0631 \u0643\u0644 \u0645\u0634\u0631\u0648\u0639 \u0628\u062D\u0633\u0628 \u0627\u0644\u0645\u0648\u062C\u0632. \u0647\u0630\u0647 \u0627\u0644\u0637\u0631\u0642 \u0627\u0644\u0623\u0631\u0628\u0639 \u0627\u0644\u062A\u064A \u064A\u0628\u062F\u0623 \u0628\u0647\u0627 \u0645\u0639\u0638\u0645 \u0627\u0644\u0639\u0645\u0644\u0627\u0621.",qEye:"\u0623\u0633\u0626\u0644\u0629 \u064A\u0637\u0631\u062D\u0647\u0627 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",qH:"\u0642\u0628\u0644 \u0623\u0646 \u062A\u0631\u0633\u0644 \u0627\u0644\u0645\u0648\u062C\u0632.",ctEye:"\u0627\u0628\u062F\u0623 \u0645\u0634\u0631\u0648\u0639\u0643",ctH1:"\u0644\u062F\u064A\u0643 \u062C\u0645\u0644\u0629\u061F",ctH2:"\u062F\u0639\u0646\u0627 \u0646\u062D\u0648\u0651\u0644\u0647\u0627 \u0625\u0644\u0649 \u0635\u0648\u0631\u0629.",fLine:"\u0641\u0643\u0631\u062A\u0643 \u0623\u0648 \u0645\u0648\u062C\u0632\u0643 \u0641\u064A \u0633\u0637\u0631 \u0648\u0627\u062D\u062F",fNeed:"\u0645\u0627\u0630\u0627 \u062A\u062D\u062A\u0627\u062C\u061F",fWhen:"\u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0632\u0645\u0646\u064A",fCo:"\u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0623\u0648 \u0627\u0644\u0648\u0643\u0627\u0644\u0629",fName:"\u0627\u0633\u0645\u0643",fMail:"\u0628\u0631\u064A\u062F\u0643 \u0623\u0648 \u0647\u0627\u062A\u0641\u0643",fBuild:"\u0623\u0646\u0634\u0626 \u0645\u0648\u062C\u0632\u064A",oBrief:"\u0645\u0648\u062C\u0632\u0643",oCopy:"\u0627\u0646\u0633\u062E \u0627\u0644\u0645\u0648\u062C\u0632",oMail:"\u0627\u0641\u062A\u062D \u0641\u064A \u0627\u0644\u0628\u0631\u064A\u062F",oWa:"\u0623\u0631\u0633\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628",mQuick:"\u062A\u0648\u0627\u0635\u0644 \u0639\u0628\u0631 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0622\u0646",oSend:"\u0623\u0631\u0633\u0644\u0647 \u0625\u0644\u0649",oNote:"\u0623\u0631\u062F\u0651 \u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0648\u0627\u062D\u062F \u0628\u0623\u0633\u0626\u0644\u0629 \u0648\u0645\u0642\u0627\u0631\u0628\u0629 \u0648\u0639\u0631\u0636 \u0633\u0639\u0631.",foot1:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F \xB7 \u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \xB7 \u062F\u0628\u064A\u060C \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A",foot2:"\u062C\u0645\u064A\u0639 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0635\u064F\u0646\u0639\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062A\u062D\u062A \u0625\u062E\u0631\u0627\u062C\u064A \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u0645\u0630\u0643\u0648\u0631\u0629.",all:"\u0627\u0644\u0643\u0644",copied:"\u062A\u0645 \u0646\u0633\u062E \u0627\u0644\u0645\u0648\u062C\u0632",copyFail:"\u062D\u062F\u0651\u062F \u0627\u0644\u0646\u0635 \u0648\u0627\u0646\u0633\u062E\u0647",langBtn:"English",watch:"\u0634\u0627\u0647\u062F",briefHead:"\u0645\u0648\u062C\u0632 \u062C\u062F\u064A\u062F",bLine:"\u0627\u0644\u0641\u0643\u0631\u0629",bNeed:"\u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C",bWhen:"\u0627\u0644\u0625\u0637\u0627\u0631 \u0627\u0644\u0632\u0645\u0646\u064A",bCo:"\u0627\u0644\u0639\u0644\u0627\u0645\u0629",bFrom:"\u0645\u0646",tbd:"\u0644\u0644\u0646\u0642\u0627\u0634",ebEye:"\u0645\u0633\u0644\u0633\u0644 \u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0623\u0635\u0644\u064A",ebPre:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649",ebH:"\u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646",ebTag:"\u0648\u064F\u0644\u062F \u0644\u064A\u062D\u062A\u0631\u0642. \u0648\u0648\u064F\u0644\u062F\u062A \u0644\u062A\u0648\u0642\u0641\u0647.",ebP:"\u062F\u0631\u0627\u0645\u0627 \u0641\u0627\u0646\u062A\u0627\u0632\u064A\u0629 \u0641\u064A \u0639\u0634\u0631\u0629 \u0641\u0635\u0648\u0644 \u0639\u0645\u0648\u062F\u064A\u0629\u060C \u0645\u062F\u0629 \u0643\u0644 \u0641\u0635\u0644 \u0646\u062D\u0648 \u062F\u0642\u064A\u0642\u0629. \u0628\u0639\u062F \u0627\u062B\u0646\u064A \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u0639\u0644\u0649 \u0625\u062D\u0631\u0627\u0642 \xAB\u0627\u0644\u062D\u062C\u0627\u0628 \u0627\u0644\u062D\u062F\u064A\u062F\u064A\xBB \u0644\u0642\u0631\u064A\u062A\u0647\u060C \u064A\u062D\u0645\u0644 \u0643\u0627\u064A\u0644 \u0627\u0644\u0635\u0646\u0627\u062F\u064A\u0642 \u0639\u0644\u0649 \u0623\u0631\u0635\u0641\u0629 \u0633\u064A\u0631\u064A\u062B \u0648\u064A\u064F\u062E\u0641\u064A \u0627\u0644\u0634\u064A\u0621 \u0627\u0644\u0648\u062D\u064A\u062F \u0627\u0644\u0630\u064A \u0623\u0642\u0633\u0645\u062A \u0627\u0644\u0625\u0645\u0628\u0631\u0627\u0637\u0648\u0631\u064A\u0629 \u0623\u0646\u0647 \u0627\u0646\u0642\u0631\u0636: \u0646\u0635\u0641\u0647 \u062A\u0646\u0651\u064A\u0646. \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u0650\u062C\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u0627\u0644\u0642\u0627\u062F\u0631\u0629 \u0639\u0644\u0649 \u062A\u0647\u062F\u0626\u0629 \u0646\u0627\u0631\u0647 \u0647\u064A \u0627\u0628\u0646\u0629 \u0627\u0644\u0631\u062C\u0644 \u0627\u0644\u0630\u064A \u0623\u0634\u0639\u0644\u0647\u0627\u060C \u0648\u062F\u0645\u0647\u0627 \u064A\u0642\u0648\u062F \u0627\u0644\u0635\u064A\u0651\u0627\u062F\u064A\u0646 \u0625\u0644\u0649 \u0628\u0627\u0628\u0647. \u0643\u062A\u0627\u0628\u0629 \u0648\u062A\u0635\u0645\u064A\u0645 \u0648\u0625\u062E\u0631\u0627\u062C \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A.",eb3:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",ebC2:"\u0665 \u062D\u0644\u0642\u0627\u062A \u0645\u0646\u062A\u064E\u062C\u0629 \xB7 \u0661\u0660 \u062D\u0644\u0642\u0627\u062A \u0645\u0643\u062A\u0648\u0628\u0629",ebCta:"\u0634\u0627\u0647\u062F \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u0623\u0648\u0644\u0649",ebSoonN:"\u0627\u0644\u0641\u0635\u0648\u0644 \u0660\u0666\u2013\u0661\u0660",ebSoonT:"\u0645\u0643\u062A\u0648\u0628\u0629. \u0628\u0627\u0646\u062A\u0638\u0627\u0631 \u0645\u0646\u0635\u0651\u0629."}},SIX:[{id:"ss-ep1",n:{en:"Episode 01 \xB7 0:42",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0660:\u0664\u0662"},client:{en:"Six Seconds \xB7 Episode 01",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Price",ar:"\u0627\u0644\u062B\u0645\u0646"},seed:{en:"\u201CI\u2019m here to buy my brother back.\u201D",ar:"\xAB\u062C\u0626\u062A \u0644\u0623\u0634\u062A\u0631\u064A \u0623\u062E\u064A.\xBB"}},{id:"ss-ep2",n:{en:"Episode 02 \xB7 0:46",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0664\u0666"},client:{en:"Six Seconds \xB7 Episode 02",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Debt Book",ar:"\u062F\u0641\u062A\u0631 \u0627\u0644\u062F\u064A\u0648\u0646"},seed:{en:"\u201CNow the other one has a reason to come back.\u201D",ar:"\xAB\u0627\u0644\u0622\u0646 \u0635\u0627\u0631 \u0644\u0644\u0622\u062E\u0631 \u0633\u0628\u0628 \u0644\u064A\u0639\u0648\u062F.\xBB"}},{id:"ss-ep3",n:{en:"Episode 03 \xB7 0:32",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0663\u0662"},client:{en:"Six Seconds \xB7 Episode 03",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Officer",ar:"\u0627\u0644\u0634\u0631\u0637\u064A\u0629"},seed:{en:"\u201CAre you here on your own?\u201D",ar:"\xAB\u0647\u0644 \u0623\u0646\u062A \u0647\u0646\u0627 \u0648\u062D\u062F\u0643\u061F\xBB"}},{id:"ss-ep4",n:{en:"Episode 04 \xB7 0:38",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0663\u0668"},client:{en:"Six Seconds \xB7 Episode 04",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"The Last Coin",ar:"\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u0623\u062E\u064A\u0631\u0629"},seed:{en:"\u201CNo one saw him come in.\u201D",ar:"\xAB\u0644\u0645 \u064A\u0631\u0647 \u0623\u062D\u062F \u0648\u0647\u0648 \u064A\u062F\u062E\u0644.\xBB"}},{id:"ss-ep5",n:{en:"Episode 05 \xB7 0:45",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0664\u0665"},client:{en:"Six Seconds \xB7 Episode 05",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"The Second Sound",ar:"\u0627\u0644\u0635\u0648\u062A \u0627\u0644\u062B\u0627\u0646\u064A"},seed:{en:"He hears it before it happens.",ar:"\u064A\u0633\u0645\u0639\u0647 \u0642\u0628\u0644 \u0623\u0646 \u064A\u062D\u062F\u062B."}},{id:"ss-ep6",n:{en:"Episode 06 \xB7 0:56",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666 \xB7 \u0660:\u0665\u0666"},client:{en:"Six Seconds \xB7 Episode 06",ar:"\u0633\u062A \u062B\u0648\u0627\u0646\u064D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666"},title:{en:"Change It",ar:"\u063A\u064A\u0650\u0651\u0631\u0647"},seed:{en:"\u201CCount the drips.\u201D",ar:"\xAB\u0639\u064F\u062F\u064E\u0651 \u0627\u0644\u0642\u0637\u0631\u0627\u062A.\xBB"}}],SB:[{id:"sb-ep01",n:{en:"Episode 01 \xB7 1:19",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0661\u0669"},client:{en:"The Superstar in My Back Seat \xB7 Episode 01",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Twenty Minutes",ar:"\u0639\u0634\u0631\u0648\u0646 \u062F\u0642\u064A\u0642\u0629"},seed:{en:"His phone lights up in the door pocket: \u201CIs it done?\u201D",ar:"\u0647\u0627\u062A\u0641\u0647 \u064A\u0636\u064A\u0621 \u0641\u064A \u062C\u064A\u0628 \u0627\u0644\u0628\u0627\u0628: \xAB\u0647\u0644 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0623\u0645\u0631\u061F\xBB"}},{id:"sb-ep02",n:{en:"Episode 02 \xB7 1:13",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0661\u0663"},client:{en:"The Superstar in My Back Seat \xB7 Episode 02",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"Is It Done?",ar:"\u0647\u0644 \u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0623\u0645\u0631\u061F"},seed:{en:"A text lands on Jade\u2019s phone: \u201CGot him. On the way.\u201D",ar:"\u0631\u0633\u0627\u0644\u0629 \u062A\u0635\u0644 \u0625\u0644\u0649 \u0647\u0627\u062A\u0641 \u062C\u0627\u064A\u062F: \xAB\u0623\u0645\u0633\u0643\u0646\u0627\u0647. \u0641\u064A \u0627\u0644\u0637\u0631\u064A\u0642.\xBB"}},{id:"sb-ep03",n:{en:"Episode 03 \xB7 1:17",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0661:\u0661\u0667"},client:{en:"The Superstar in My Back Seat \xB7 Episode 03",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Log",ar:"\u0627\u0644\u0633\u062C\u0644\u0651"},seed:{en:"Her headrest glows: \u201CI sent Tom home. Not you.\u201D",ar:"\u0645\u0633\u0646\u062F \u0631\u0623\u0633\u0647\u0627 \u064A\u0636\u064A\u0621: \xAB\u0623\u0646\u0627 \u0645\u064E\u0646 \u0623\u0631\u0633\u0644 \u062A\u0648\u0645 \u0625\u0644\u0649 \u0627\u0644\u0628\u064A\u062A\u060C \u0644\u0627 \u0623\u0646\u062A\u0650.\xBB"}},{id:"sb-ep04",n:{en:"Episode 04 \xB7 1:11",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0661:\u0661\u0661"},client:{en:"The Superstar in My Back Seat \xB7 Episode 04",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Driver Only",ar:"\u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},seed:{en:"Ruby Nash goes live: the driver switched off the tracking.",ar:"\u0631\u0648\u0628\u064A \u0646\u0627\u0634 \u062A\u0628\u062B\u0651 \u0645\u0628\u0627\u0634\u0631\u0629: \u0627\u0644\u0633\u0627\u0626\u0642\u0629 \u0623\u0648\u0642\u0641\u062A \u0627\u0644\u062A\u062A\u0628\u0651\u0639."}},{id:"sb-ep05",n:{en:"Episode 05 \xB7 1:00",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0661:\u0660\u0660"},client:{en:"The Superstar in My Back Seat \xB7 Episode 05",ar:"\u0627\u0644\u0646\u062C\u0645 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"The Pick",ar:"\u0627\u0644\u0631\u064A\u0634\u0629"},seed:{en:"One press tilts the third row. Two letters: H.V.",ar:"\u0636\u063A\u0637\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u064F\u0645\u064A\u0644 \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B. \u062D\u0631\u0641\u0627\u0646: H.V."}}],SBSOON:[{img:"p/sb-ep06.jpg",n:{en:"Episode 06",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0666"},title:{en:"Statement",ar:"\u0627\u0644\u0625\u0641\u0627\u062F\u0629"},s:{en:"The ceiling screen wakes on its own: RIYADH_1999.",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641 \u062A\u0639\u0645\u0644 \u0648\u062D\u062F\u0647\u0627: RIYADH_1999."}},{img:"p/sb-ep07.jpg",n:{en:"Episode 07",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0667"},title:{en:"Riyadh, 1999",ar:"\u0627\u0644\u0631\u064A\u0627\u0636\u060C \u0661\u0669\u0669\u0669"},s:{en:"One search from the back seat, fifteen kilometres away.",ar:"\u0628\u062D\u062B \u0648\u0627\u062D\u062F \u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A\u060C \u0639\u0644\u0649 \u0628\u064F\u0639\u062F \u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0643\u064A\u0644\u0648\u0645\u062A\u0631\u0627\u064B."}},{img:"p/sb-ep08.jpg",n:{en:"Episode 08",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0668"},title:{en:"The Race",ar:"\u0627\u0644\u0633\u0628\u0627\u0642"},s:{en:"Jade confesses what she told Arlo that morning.",ar:"\u062C\u0627\u064A\u062F \u062A\u0639\u062A\u0631\u0641 \u0628\u0645\u0627 \u0642\u0627\u0644\u062A\u0647 \u0644\u0622\u0631\u0644\u0648 \u0635\u0628\u0627\u062D \u0630\u0644\u0643 \u0627\u0644\u064A\u0648\u0645."}},{img:"p/sb-ep09.jpg",n:{en:"Episode 09",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0669"},title:{en:"The Letter",ar:"\u0627\u0644\u0631\u0633\u0627\u0644\u0629"},s:{en:"A letter for every birthday. He never got one.",ar:"\u0631\u0633\u0627\u0644\u0629 \u0641\u064A \u0643\u0644 \u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F\u060C \u0648\u0644\u0645 \u062A\u0635\u0644\u0647 \u0648\u0627\u062D\u062F\u0629."}},{img:"p/sb-ep10.jpg",n:{en:"Episode 10",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0660"},title:{en:"Fifteen Years",ar:"\u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B"},s:{en:"Driver-only: Nadine admits she kept every envelope.",ar:"\u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0644\u0644\u0633\u0627\u0626\u0642\u0629 \u0641\u0642\u0637: \u0646\u0627\u062F\u064A\u0646 \u062A\u0639\u062A\u0631\u0641 \u0628\u0623\u0646\u0647\u0627 \u0627\u062D\u062A\u0641\u0638\u062A \u0628\u0643\u0644 \u0627\u0644\u0631\u0633\u0627\u0626\u0644."}},{img:"p/sb-ep11.jpg",n:{en:"Episode 11",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0661"},title:{en:"Palm Grove",ar:"\u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641"},s:{en:"The barrier lifts for the L9 alone.",ar:"\u0627\u0644\u062D\u0627\u062C\u0632 \u064A\u0631\u062A\u0641\u0639 \u0644\u0633\u064A\u0627\u0631\u0629 L9 \u0648\u062D\u062F\u0647\u0627."}},{img:"p/sb-ep12.jpg",n:{en:"Episode 12",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0662"},title:{en:"Hi, Dad",ar:"\u0645\u0631\u062D\u0628\u0627\u064B \u064A\u0627 \u0623\u0628\u064A"},s:{en:"Fifteen years, two words.",ar:"\u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B\u060C \u0648\u0643\u0644\u0645\u062A\u0627\u0646."}},{img:"p/sb-ep13.jpg",n:{en:"Episode 13",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0663"},title:{en:"The Long Way Back",ar:"\u0637\u0631\u064A\u0642 \u0627\u0644\u0639\u0648\u062F\u0629 \u0627\u0644\u0637\u0648\u064A\u0644"},s:{en:"Side by side in the back, he warms his father\u2019s zone to 25\xB0.",ar:"\u062C\u0646\u0628\u0627\u064B \u0625\u0644\u0649 \u062C\u0646\u0628 \u0641\u064A \u0627\u0644\u062E\u0644\u0641\u060C \u064A\u0631\u0641\u0639 \u062D\u0631\u0627\u0631\u0629 \u0645\u0646\u0637\u0642\u0629 \u0648\u0627\u0644\u062F\u0647 \u0625\u0644\u0649 \u0662\u0665\xB0."}},{img:"p/sb-ep14.jpg",n:{en:"Episode 14",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0664"},title:{en:"Encore",ar:"\u0627\u0644\u0625\u0639\u0627\u062F\u0629"},s:{en:"\u201CThis one\u2019s for the man in seat 1A.\u201D The seat is empty.",ar:"\xAB\u0647\u0630\u0647 \u0644\u0644\u0631\u062C\u0644 \u0641\u064A \u0627\u0644\u0645\u0642\u0639\u062F 1A.\xBB \u0648\u0627\u0644\u0645\u0642\u0639\u062F \u0641\u0627\u0631\u063A."}},{img:"p/sb-ep15.jpg",n:{en:"Episode 15",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0661\u0665"},title:{en:"Front Row",ar:"\u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644"},s:{en:"\u201CClaire, it\u2019s Henry. I didn\u2019t get on the plane.\u201D",ar:"\xAB\u0643\u0644\u064A\u0631\u060C \u0623\u0646\u0627 \u0647\u0646\u0631\u064A. \u0644\u0645 \u0623\u0631\u0643\u0628 \u0627\u0644\u0637\u0627\u0626\u0631\u0629.\xBB"}}],SBM:[["01",{en:"Zero Gravity seats",ar:"\u0645\u0642\u0627\u0639\u062F \u0627\u0646\u0639\u062F\u0627\u0645 \u0627\u0644\u062C\u0627\u0630\u0628\u064A\u0629"},{en:"His seat, still reclined, after he\u2019s gone.",ar:"\u0645\u0642\u0639\u062F\u0647 \u0645\u0627 \u0632\u0627\u0644 \u0645\u0627\u0626\u0644\u0627\u064B \u0628\u0639\u062F \u0631\u062D\u064A\u0644\u0647."},1],["02",{en:"Tracking log",ar:"\u0633\u062C\u0644\u0651 \u0627\u0644\u062A\u062A\u0628\u0651\u0639"},{en:"Claire switches the tracking back on and drives to the arena.",ar:"\u0643\u0644\u064A\u0631 \u062A\u0639\u064A\u062F \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u062A\u062A\u0628\u0651\u0639 \u0648\u062A\u062A\u062C\u0647 \u0625\u0644\u0649 \u0627\u0644\u0633\u0627\u062D\u0629."},1],["03",{en:"Driver-only audio",ar:"\u0635\u0648\u062A \u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},{en:"Arlo\u2019s voice, for her ears only.",ar:"\u0635\u0648\u062A \u0622\u0631\u0644\u0648\u060C \u0644\u0623\u0630\u0646\u064A\u0647\u0627 \u0648\u062D\u062F\u0647\u0627."},1],["04",{en:"29-inch screen",ar:"\u0634\u0627\u0634\u0629 \u0662\u0669 \u0628\u0648\u0635\u0629"},{en:"Ruby Nash goes live on the car\u2019s own screen.",ar:"\u0631\u0648\u0628\u064A \u0646\u0627\u0634 \u062A\u0628\u062B\u0651 \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0646\u0641\u0633\u0647\u0627."},1],["05",{en:"One-touch 3rd-row tilt",ar:"\u0625\u0645\u0627\u0644\u0629 \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0628\u0644\u0645\u0633\u0629"},{en:"One press, and the guitar pick turns up.",ar:"\u0636\u063A\u0637\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u0641\u062A\u0638\u0647\u0631 \u0631\u064A\u0634\u0629 \u0627\u0644\u062C\u064A\u062A\u0627\u0631."},1],["06",{en:"21-inch ceiling screen",ar:"\u0634\u0627\u0634\u0629 \u0627\u0644\u0633\u0642\u0641 \u0662\u0661 \u0628\u0648\u0635\u0629"},{en:"A home video wakes above the seats.",ar:"\u0641\u064A\u062F\u064A\u0648 \u0639\u0627\u0626\u0644\u064A \u064A\u0639\u0645\u0644 \u0641\u0648\u0642 \u0627\u0644\u0645\u0642\u0627\u0639\u062F."},0],["07",{en:"Navigation history",ar:"\u0633\u062C\u0644\u0651 \u0627\u0644\u0645\u0644\u0627\u062D\u0629"},{en:"One search from the back seat leads to Palm Grove.",ar:"\u0628\u062D\u062B \u0648\u0627\u062D\u062F \u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A \u064A\u0642\u0648\u062F \u0625\u0644\u0649 \u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641."},0],["08",{en:"Hands-free calling",ar:"\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u062F\u0648\u0646 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u064A\u062F\u064A\u0646"},{en:"On the highway to Palm Grove, every call stays on the wheel.",ar:"\u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0633\u0631\u064A\u0639 \u0625\u0644\u0649 \u0628\u0627\u0644\u0645 \u062C\u0631\u0648\u0641\u060C \u0643\u0644 \u0645\u0643\u0627\u0644\u0645\u0629 \u0645\u0646 \u0627\u0644\u0645\u0642\u0648\u062F."},0],["09",{en:"29-inch screen",ar:"\u0634\u0627\u0634\u0629 \u0662\u0669 \u0628\u0648\u0635\u0629"},{en:"NADINE CALLING lights up the cabin.",ar:"\xAB\u0646\u0627\u062F\u064A\u0646 \u062A\u062A\u0635\u0644\xBB \u062A\u0636\u064A\u0621 \u0627\u0644\u0645\u0642\u0635\u0648\u0631\u0629."},0],["10",{en:"Driver-only audio",ar:"\u0635\u0648\u062A \u0644\u0644\u0633\u0627\u0626\u0642 \u0641\u0642\u0637"},{en:"She takes the call so Jade can\u2019t hear it.",ar:"\u062A\u0623\u062E\u0630 \u0627\u0644\u0645\u0643\u0627\u0644\u0645\u0629 \u0643\u064A \u0644\u0627 \u062A\u0633\u0645\u0639\u0647\u0627 \u062C\u0627\u064A\u062F."},0],["11",{en:"Exterior presence",ar:"\u0627\u0644\u062D\u0636\u0648\u0631 \u0627\u0644\u062E\u0627\u0631\u062C\u064A"},{en:"At the gate, only the L9 gets in.",ar:"\u0639\u0646\u062F \u0627\u0644\u0628\u0648\u0627\u0628\u0629\u060C \u0644\u0627 \u064A\u062F\u062E\u0644 \u0633\u0648\u0649 L9."},0],["12",{en:"The car as witness",ar:"\u0627\u0644\u0633\u064A\u0627\u0631\u0629 \u0634\u0627\u0647\u062F\u0629"},{en:"Waiting at the kerb while father and son meet.",ar:"\u062A\u0646\u062A\u0638\u0631 \u0639\u0646\u062F \u0627\u0644\u0631\u0635\u064A\u0641 \u0628\u064A\u0646\u0645\u0627 \u064A\u0644\u062A\u0642\u064A \u0627\u0644\u0623\u0628 \u0648\u0627\u0628\u0646\u0647."},0],["13",{en:"Climate \xB7 range extender",ar:"\u0627\u0644\u062A\u0643\u064A\u064A\u0641 \xB7 \u0645\u0648\u0633\u0651\u0639 \u0627\u0644\u0645\u062F\u0649"},{en:"He warms his father\u2019s zone to 25\xB0. The generator keeps them going.",ar:"\u064A\u062F\u0641\u0626 \u0645\u0646\u0637\u0642\u0629 \u0648\u0627\u0644\u062F\u0647 \u0625\u0644\u0649 \u0662\u0665\xB0\u060C \u0648\u0627\u0644\u0645\u0648\u0644\u0651\u062F \u064A\u064F\u0628\u0642\u064A\u0647\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642."},0],["14",{en:"Artist tunnel arrival",ar:"\u0627\u0644\u0648\u0635\u0648\u0644 \u0625\u0644\u0649 \u0646\u0641\u0642 \u0627\u0644\u0641\u0646\u0627\u0646\u064A\u0646"},{en:"The L9 brakes in the tunnel. Fifteen years of letters, handed back.",ar:"L9 \u062A\u062A\u0648\u0642\u0641 \u0641\u064A \u0627\u0644\u0646\u0641\u0642\u060C \u0648\u0631\u0633\u0627\u0626\u0644 \u062E\u0645\u0633\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u0627\u064B \u062A\u0639\u0648\u062F \u0625\u0644\u0649 \u0635\u0627\u062D\u0628\u0647\u0627."},0],["15",{en:"33-speaker sound",ar:"\u0635\u0648\u062A \u0645\u0646 \u0663\u0663 \u0633\u0645\u0627\u0639\u0629"},{en:"Henry hears his son\u2019s concert, alone in the car.",ar:"\u0647\u0646\u0631\u064A \u064A\u0633\u0645\u0639 \u062D\u0641\u0644 \u0627\u0628\u0646\u0647 \u0648\u062D\u062F\u0647 \u0641\u064A \u0627\u0644\u0633\u064A\u0627\u0631\u0629."},0]],TD:[{id:"td-ep1",n:{en:"Episode 01 \xB7 2:12",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0662:\u0661\u0662"},client:{en:"Ten Thousand Drinks to Revenge \xB7 Episode 01",ar:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Framed",ar:"\u0627\u0644\u062A\u0644\u0641\u064A\u0642"},seed:{en:"A red light on the terrace blinks off. \u201CWho\u2019s out there?\u201D",ar:"\u0636\u0648\u0621 \u0623\u062D\u0645\u0631 \u064A\u0646\u0637\u0641\u0626 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062D. \xAB\u0645\u064E\u0646 \u0647\u0646\u0627\u0643\u061F\xBB"}},{id:"td-ep2",n:{en:"Episode 02 \xB7 1:53",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0665\u0663"},client:{en:"Ten Thousand Drinks to Revenge \xB7 Episode 02",ar:"\u0639\u0634\u0631\u0629 \u0622\u0644\u0627\u0641 \u0645\u0634\u0631\u0648\u0628 \u0646\u062D\u0648 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0645 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Discovery",ar:"\u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641"},seed:{en:"Joe\u2019s son calls Adrian: \u201CHe\u2019s smiling.\u201D",ar:"\u0627\u0628\u0646 \u062C\u0648 \u064A\u062A\u0635\u0644 \u0628\u0623\u062F\u0631\u064A\u0627\u0646: \xAB\u0625\u0646\u0647 \u064A\u0628\u062A\u0633\u0645.\xBB"}}],TDSOON:[{img:"p/td-ep3.jpg",n:{en:"Episode 03",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Mood Menu",ar:"\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0632\u0627\u062C"},s:{en:"\u201CPick the one you\u2019d be today.\u201D",ar:"\xAB\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u064A \u062A\u0634\u0628\u0647\u0643 \u0627\u0644\u064A\u0648\u0645.\xBB"}},{img:"p/td-ep4.jpg",n:{en:"Episode 04",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Copycat",ar:"\u0627\u0644\u0645\u0642\u0644\u0650\u0651\u062F\u0648\u0646"},s:{en:"One sip turns a paid takedown into a confession.",ar:"\u0631\u0634\u0641\u0629 \u0648\u0627\u062D\u062F\u0629 \u062A\u062D\u0648\u0651\u0644 \u0647\u062C\u0648\u0645\u0627\u064B \u0645\u062F\u0641\u0648\u0639\u0627\u064B \u0625\u0644\u0649 \u0627\u0639\u062A\u0631\u0627\u0641."}}],TDM:[["01",{en:"The Crack",ar:"\u0627\u0644\u0637\u064E\u0651\u0642\u0651\u0629"},{en:"Flash-forward to Day 30 at Joe\u2019s. A Tonic Water can opens and the room goes quiet.",ar:"\u0642\u0641\u0632\u0629 \u0625\u0644\u0649 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u064A\u0646 \u0641\u064A \u0645\u0642\u0647\u0649 \u062C\u0648. \u0639\u0644\u0628\u0629 \xAB\u062A\u0648\u0646\u064A\u0643\xBB \u062A\u064F\u0641\u062A\u062D \u0641\u064A\u0635\u0645\u062A \u0627\u0644\u0645\u0643\u0627\u0646."},"#C9A15B",1],["02",{en:"The Discovery",ar:"\u0627\u0644\u0627\u0643\u062A\u0634\u0627\u0641"},{en:"Maria\u2019s case. Luc\xEDa tastes Orange Passionfruit and reads the label twice.",ar:"\u0635\u0646\u062F\u0648\u0642 \u0645\u0627\u0631\u064A\u0627. \u0644\u0648\u0633\u064A\u0627 \u062A\u062A\u0630\u0648\u0651\u0642 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644 \u0648\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0622\u0644\u0627\u0645 \u0648\u062A\u0642\u0631\u0623 \u0627\u0644\u0645\u0644\u0635\u0642 \u0645\u0631\u062A\u064A\u0646."},"#C9782A",1],["03",{en:"The Choice",ar:"\u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631"},{en:"Five cans on the counter: \u201CPick the one you\u2019d be today.\u201D",ar:"\u062E\u0645\u0633 \u0639\u0644\u0628 \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0648\u0644\u0629: \xAB\u0627\u062E\u062A\u0631 \u0627\u0644\u062A\u064A \u062A\u0634\u0628\u0647\u0643 \u0627\u0644\u064A\u0648\u0645.\xBB"},"#3E8C82",0],["04",{en:"Ruby Cloud",ar:"\u0631\u0648\u0628\u064A \u0643\u0644\u0627\u0648\u062F"},{en:"Watermelon Raspberry turns a paid takedown into a live confession.",ar:"\u0627\u0644\u0628\u0637\u064A\u062E \u0648\u062A\u0648\u062A \u0627\u0644\u0639\u0644\u064A\u0642 \u064A\u062D\u0648\u0651\u0644 \u0647\u062C\u0648\u0645\u0627\u064B \u0645\u062F\u0641\u0648\u0639\u0627\u064B \u0625\u0644\u0649 \u0627\u0639\u062A\u0631\u0627\u0641 \u0639\u0644\u0649 \u0627\u0644\u0647\u0648\u0627\u0621."},"#C2384F",0],["05",{en:"The Tab",ar:"\u0627\u0644\u0639\u062F\u0651"},{en:"Every ring-pull goes in the jar, and the count clears her name.",ar:"\u0643\u0644 \u062D\u0644\u0642\u0629 \u0639\u0644\u0628\u0629 \u062A\u062F\u062E\u0644 \u0627\u0644\u062C\u0631\u0629\u060C \u0648\u0627\u0644\u0639\u062F\u0651 \u064A\u0628\u0631\u0651\u0626 \u0627\u0633\u0645\u0647\u0627."},"#9AAAA7",0],["06",{en:"Canal Breeze",ar:"\u0646\u0633\u064A\u0645 \u0627\u0644\u0642\u0646\u0627\u0629"},{en:"500 drinks with no machine. The canal brings ice and cold cans.",ar:"\u062E\u0645\u0633\u0645\u0626\u0629 \u0645\u0634\u0631\u0648\u0628 \u0628\u0644\u0627 \u0622\u0644\u0629\u060C \u0648\u0627\u0644\u062C\u064A\u0631\u0627\u0646 \u064A\u0623\u062A\u0648\u0646 \u0628\u0627\u0644\u062B\u0644\u062C \u0648\u0627\u0644\u0639\u0644\u0628 \u0627\u0644\u0628\u0627\u0631\u062F\u0629."},"#6FA3AC",0],["07",{en:"The Clock",ar:"\u0627\u0644\u0633\u0627\u0639\u0629"},{en:"The jar passes 8,300 as the evidence lands.",ar:"\u0627\u0644\u062C\u0631\u0629 \u062A\u062A\u062C\u0627\u0648\u0632 \u0668\u066C\u0663\u0660\u0660 \u0645\u0639 \u0648\u0635\u0648\u0644 \u0627\u0644\u062F\u0644\u064A\u0644."},"#3E8C82",0],["08",{en:"The Listen",ar:"\u0627\u0644\u0625\u0635\u063A\u0627\u0621"},{en:"Struck off the guest list in the caf\xE9 she saved, she keeps opening cans.",ar:"\u0634\u064F\u0637\u0628 \u0627\u0633\u0645\u0647\u0627 \u0645\u0646 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0636\u064A\u0648\u0641 \u0641\u064A \u0627\u0644\u0645\u0642\u0647\u0649 \u0627\u0644\u0630\u064A \u0623\u0646\u0642\u0630\u062A\u0647\u060C \u0641\u062A\u0648\u0627\u0635\u0644 \u0641\u062A\u062D \u0627\u0644\u0639\u0644\u0628."},"#8A6BA0",0],["09",{en:"The Shatter",ar:"\u0627\u0644\u062A\u062D\u0637\u0651\u0645"},{en:"9,999 ring-pulls across the floor. The hook, seen from the other side.",ar:"\u0669\u066C\u0669\u0669\u0669 \u062D\u0644\u0642\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636. \u0627\u0644\u0645\u0634\u0647\u062F \u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D\u064A \u0645\u0646 \u0627\u0644\u062C\u0647\u0629 \u0627\u0644\u0623\u062E\u0631\u0649."},"#C2384F",0],["10",{en:"The Second Pour",ar:"\u0627\u0644\u0633\u0643\u0628\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629"},{en:"Opened at 11:58, poured at midnight. Drink number 10,000.",ar:"\u0641\u064F\u062A\u062D\u062A \u0639\u0646\u062F \u0661\u0661:\u0665\u0668 \u0648\u0633\u064F\u0643\u0628\u062A \u0639\u0646\u062F \u0645\u0646\u062A\u0635\u0641 \u0627\u0644\u0644\u064A\u0644. \u0627\u0644\u0645\u0634\u0631\u0648\u0628 \u0631\u0642\u0645 \u0661\u0660\u066C\u0660\u0660\u0660."},"#C9A15B",0]],TDCANS:[["orange","Sunrise Brew",{en:"Orange Passionfruit",ar:"\u0628\u0631\u062A\u0642\u0627\u0644 \u0648\u0641\u0627\u0643\u0647\u0629 \u0627\u0644\u0622\u0644\u0627\u0645"},{en:"0 sugar \xB7 0 calories",ar:"0 \u0633\u0643\u0631 \xB7 0 \u0633\u0639\u0631\u0627\u062A"},"#A8682A",0],["watermelon","Ruby Cloud",{en:"Watermelon Raspberry",ar:"\u0628\u0637\u064A\u062E \u0648\u062A\u0648\u062A \u0627\u0644\u0639\u0644\u064A\u0642"},{en:"0 sugar \xB7 0 calories",ar:"0 \u0633\u0643\u0631 \xB7 0 \u0633\u0639\u0631\u0627\u062A"},"#9E2F3E",0],["figs","The Truce",{en:"Figs",ar:"\u062A\u064A\u0646"},{en:"Sweetened with date juice",ar:"\u0645\u064F\u062D\u0644\u0651\u0649 \u0628\u0639\u0635\u064A\u0631 \u0627\u0644\u062A\u0645\u0631"},"#4A3A57",0],["sparkling","Canal Breeze",{en:"Sparkling Water",ar:"\u0645\u064A\u0627\u0647 \u0641\u0648\u0651\u0627\u0631\u0629"},{en:"Zero sodium",ar:"\u062E\u0627\u0644\u064D \u0645\u0646 \u0627\u0644\u0635\u0648\u062F\u064A\u0648\u0645"},"#1E4A45",0],["tonic","The Second Pour",{en:"Tonic Water",ar:"\u0645\u064A\u0627\u0647 \u062A\u0648\u0646\u064A\u0643"},{en:"Low sodium",ar:"\u0645\u0646\u062E\u0641\u0636 \u0627\u0644\u0635\u0648\u062F\u064A\u0648\u0645"},"#C9A15B",1]],EB:[{id:"eb-ep1",n:{en:"Episode 01 \xB7 1:02",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0660\u0662"},client:{en:"From Dockhand to Dragon King \xB7 Episode 01",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"Nothing Left",ar:"\u0644\u0645 \u064A\u0628\u0642\u064E \u0634\u064A\u0621"},seed:{en:"\u201CNot now. Not again.\u201D",ar:"\xAB\u0644\u064A\u0633 \u0627\u0644\u0622\u0646. \u0644\u064A\u0633 \u0645\u062C\u062F\u062F\u0627\u064B.\xBB"}},{id:"eb-ep2",n:{en:"Episode 02 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 02",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Burning",ar:"\u0627\u0644\u0627\u0634\u062A\u0639\u0627\u0644"},seed:{en:"\u201CWake the Commander. A dragon breathes in Sereth.\u201D",ar:"\xAB\u0623\u064A\u0642\u0638\u0648\u0627 \u0627\u0644\u0642\u0627\u0626\u062F. \u062A\u0646\u0651\u064A\u0646\u064C \u064A\u062A\u0646\u0641\u0651\u0633 \u0641\u064A \u0633\u064A\u0631\u064A\u062B.\xBB"}},{id:"eb-ep3v3",n:{en:"Episode 03 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 03",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"The Healer",ar:"\u0627\u0644\u0645\u0639\u0627\u0644\u0650\u062C\u0629"},seed:{en:"\u201CForgive me, Father. I didn\u2019t tell them. Not yet.\u201D",ar:"\xAB\u0633\u0627\u0645\u062D\u0646\u064A \u064A\u0627 \u0623\u0628\u064A. \u0644\u0645 \u0623\u062E\u0628\u0631\u0647\u0645. \u0644\u064A\u0633 \u0628\u0639\u062F.\xBB"}},{id:"eb-ep4",n:{en:"Episode 04 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 04",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Then Let Them Hunt",ar:"\u0641\u0644\u064A\u0637\u0627\u0631\u062F\u0648\u0646\u064A \u0625\u0630\u0646"},seed:{en:"\u201CGive us the dragon, or watch them hang.\u201D",ar:"\xAB\u0633\u0644\u0651\u0645\u0648\u0646\u0627 \u0627\u0644\u062A\u0646\u0651\u064A\u0646\u060C \u0623\u0648 \u0634\u0627\u0647\u062F\u0648\u0647\u0645 \u064A\u064F\u0634\u0646\u0642\u0648\u0646.\xBB"}},{id:"eb-ep5",n:{en:"Episode 05 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0665\u0665"},client:{en:"From Dockhand to Dragon King \xB7 Episode 05",ar:"\u0645\u0646 \u0639\u0627\u0645\u0644 \u0645\u064A\u0646\u0627\u0621 \u0625\u0644\u0649 \u0645\u0644\u0643 \u0627\u0644\u062A\u0646\u0627\u0646\u064A\u0646 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"Emberborn",ar:"\u0627\u0644\u0645\u0648\u0644\u0648\u062F \u0645\u0646 \u0627\u0644\u062C\u0645\u0631"},seed:{en:"\u201CAnd the man who lit the torch still lives.\u201D",ar:"\xAB\u0648\u0627\u0644\u0631\u062C\u0644 \u0627\u0644\u0630\u064A \u0623\u0634\u0639\u0644 \u0627\u0644\u0634\u0639\u0644\u0629 \u0645\u0627 \u0632\u0627\u0644 \u062D\u064A\u0651\u0627\u064B.\xBB"}}],STORM:[{id:"sp-ep1",n:{en:"Episode 01 \xB7 1:30",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0663\u0660"},client:{en:"The Storm Prince \xB7 Episode 01",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Night Aldrheim Burned",ar:"\u0644\u064A\u0644\u0629 \u0627\u062D\u062A\u0631\u0627\u0642 \u0623\u0644\u062F\u0631\u0647\u0627\u064A\u0645"},seed:{en:"\u201CEveryone cheered. Nobody asked me.\u201D",ar:"\xAB\u0647\u062A\u0641 \u0627\u0644\u062C\u0645\u064A\u0639. \u0648\u0644\u0645 \u064A\u0633\u0623\u0644\u0646\u064A \u0623\u062D\u062F.\xBB"}},{id:"sp-ep2",n:{en:"Episode 02 \xB7 0:52",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0660:\u0665\u0662"},client:{en:"The Storm Prince \xB7 Episode 02",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The Winter Rose",ar:"\u0648\u0631\u062F\u0629 \u0627\u0644\u0634\u062A\u0627\u0621"},seed:{en:"\u201CThe axe hears you, boy. It goes quiet when you lie.\u201D",ar:"\xAB\u0627\u0644\u0641\u0623\u0633 \u062A\u0633\u0645\u0639\u0643 \u064A\u0627 \u0641\u062A\u0649. \u062A\u0635\u0645\u062A \u062D\u064A\u0646 \u062A\u0643\u0630\u0628.\xBB"}},{id:"sp-ep3",n:{en:"Episode 03 \xB7 0:44",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0664\u0664"},client:{en:"The Storm Prince \xB7 Episode 03",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"Greyhaven",ar:"\u063A\u0631\u0627\u064A\u0647\u064A\u0641\u0646"},seed:{en:"\u201CDon\u2019t move. I don\u2019t care what you are.\u201D",ar:"\xAB\u0644\u0627 \u062A\u062A\u062D\u0631\u0643. \u0644\u0627 \u064A\u0647\u0645\u0646\u064A \u0645\u0627 \u062A\u0643\u0648\u0646.\xBB"}},{id:"sp-ep4",n:{en:"Episode 04 \xB7 0:41",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0664\u0661"},client:{en:"The Storm Prince \xB7 Episode 04",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"Stitches",ar:"\u063A\u064F\u0631\u064E\u0632"},seed:{en:"\u201CI hate storms.\u201D",ar:"\xAB\u0623\u0643\u0631\u0647 \u0627\u0644\u0639\u0648\u0627\u0635\u0641.\xBB"}},{id:"sp-ep5",n:{en:"Episode 05 \xB7 0:55",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665 \xB7 \u0660:\u0665\u0665"},client:{en:"The Storm Prince \xB7 Episode 05",ar:"\u0623\u0645\u064A\u0631 \u0627\u0644\u0639\u0627\u0635\u0641\u0629 \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0665"},title:{en:"Three Days Mortal",ar:"\u062B\u0644\u0627\u062B\u0629 \u0623\u064A\u0627\u0645 \u0641\u0627\u0646\u064A\u0627\u064B"},seed:{en:"Their hands meet on the pier. Then thunder.",ar:"\u062A\u0644\u062A\u0642\u064A \u064A\u062F\u0627\u0647\u0645\u0627 \u0639\u0644\u0649 \u0627\u0644\u0631\u0635\u064A\u0641. \u062B\u0645 \u064A\u062F\u0648\u0651\u064A \u0627\u0644\u0631\u0639\u062F."}}],SEVEN:[{id:"sl-ep1",n:{en:"Episode 01 \xB7 1:39",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661 \xB7 \u0661:\u0663\u0669"},client:{en:"Seven Lives \xB7 Episode 01",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0661"},title:{en:"The Signature",ar:"\u0627\u0644\u062A\u0648\u0642\u064A\u0639"},seed:{en:"\u201CThe sidewalk you left me on\u2026 is still warm.\u201D",ar:"\xAB\u0627\u0644\u0631\u0635\u064A\u0641 \u0627\u0644\u0630\u064A \u062A\u0631\u0643\u062A\u0650\u0646\u064A \u0639\u0644\u064A\u0647\u2026 \u0645\u0627 \u0632\u0627\u0644 \u062F\u0627\u0641\u0626\u0627\u064B.\xBB"}},{id:"sl-ep2",n:{en:"Episode 02 \xB7 1:01",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662 \xB7 \u0661:\u0660\u0661"},client:{en:"Seven Lives \xB7 Episode 02",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0662"},title:{en:"The FDR",ar:"\u0637\u0631\u064A\u0642 FDR"},seed:{en:"\u201CSorry, partner. Nobody\u2019s going to know who you are.\u201D",ar:"\xAB\u0622\u0633\u0641 \u064A\u0627 \u0634\u0631\u064A\u0643\u064A. \u0644\u0646 \u064A\u0639\u0631\u0641 \u0623\u062D\u062F \u0645\u0646 \u062A\u0643\u0648\u0646.\xBB"}},{id:"sl-ep3",n:{en:"Episode 03 \xB7 0:56",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663 \xB7 \u0660:\u0665\u0666"},client:{en:"Seven Lives \xB7 Episode 03",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0663"},title:{en:"Unknown Male",ar:"\u0645\u062C\u0647\u0648\u0644 \u0627\u0644\u0647\u0648\u064A\u0629"},seed:{en:"\u201CNo. Wrong bed.\u201D",ar:"\xAB\u0644\u0627. \u0633\u0631\u064A\u0631 \u062E\u0637\u0623.\xBB"}},{id:"sl-ep4",n:{en:"Episode 04 \xB7 0:43",ar:"\u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664 \xB7 \u0660:\u0664\u0663"},client:{en:"Seven Lives \xB7 Episode 04",ar:"\u0633\u0628\u0639 \u0623\u0631\u0648\u0627\u062D \xB7 \u0627\u0644\u062D\u0644\u0642\u0629 \u0660\u0664"},title:{en:"No Name",ar:"\u0628\u0644\u0627 \u0627\u0633\u0645"},seed:{en:"\u201CWhy does her face hurt?\u201D",ar:"\xAB\u0644\u0645\u0627\u0630\u0627 \u064A\u0624\u0644\u0645\u0646\u064A \u0648\u062C\u0647\u0647\u0627\u061F\xBB"}}],PROMPTS:{en:["a caravan crosses the dunes at dusk, led by a silver SUV","grain falls in slow motion into a copper bowl, a family table waits","a whole city looks up as the anthem begins","a photographer follows a scarab into the Great Pyramid at sunset","a saddle-maker's hands, then a gallop along the Dubai shoreline"],ar:["\u0642\u0627\u0641\u0644\u0629 \u062A\u0639\u0628\u0631 \u0627\u0644\u0643\u062B\u0628\u0627\u0646 \u0639\u0646\u062F \u0627\u0644\u063A\u0631\u0648\u0628\u060C \u0648\u0641\u064A \u0645\u0642\u062F\u0645\u062A\u0647\u0627 \u0633\u064A\u0627\u0631\u0629 \u0641\u0636\u064A\u0629","\u062D\u0628\u0651\u0627\u062A \u0627\u0644\u0623\u0631\u0632 \u062A\u062A\u0633\u0627\u0642\u0637 \u0628\u0628\u0637\u0621 \u0641\u064A \u0648\u0639\u0627\u0621 \u0646\u062D\u0627\u0633\u064A\u060C \u0648\u0645\u0627\u0626\u062F\u0629 \u0639\u0627\u0626\u0644\u064A\u0629 \u062A\u0646\u062A\u0638\u0631","\u0645\u062F\u064A\u0646\u0629 \u0628\u0623\u0643\u0645\u0644\u0647\u0627 \u062A\u0631\u0641\u0639 \u0631\u0623\u0633\u0647\u0627 \u0645\u0639 \u0623\u0648\u0644 \u0646\u063A\u0645\u0629 \u0645\u0646 \u0627\u0644\u0646\u0634\u064A\u062F","\u0645\u0635\u0648\u0651\u0631\u0629 \u062A\u062A\u0628\u0639 \u062C\u0639\u0631\u0627\u0646\u0627\u064B \u0625\u0644\u0649 \u062F\u0627\u062E\u0644 \u0627\u0644\u0647\u0631\u0645 \u0627\u0644\u0623\u0643\u0628\u0631 \u0639\u0646\u062F \u0627\u0644\u063A\u0631\u0648\u0628","\u064A\u062F\u0627 \u0635\u0627\u0646\u0639 \u0627\u0644\u0633\u0631\u0648\u062C\u060C \u062B\u0645 \u0639\u064E\u062F\u0652\u0648\u064C \u0639\u0644\u0649 \u0634\u0627\u0637\u0626 \u062F\u0628\u064A"]},BRANDS:["LYNK & CO","Galadari","JAECOO","OMODA","iCAUR","ADCB","Skechers","Sorbonne University Abu Dhabi","Dubai Mallathon","Rawaa","Doux","TDesign"],FILMS:[{id:"qafila169",cls:"xl",dur:"0:30",client:{en:"LYNK & CO 900 \xB7 Galadari",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Qafila",ar:"\u0642\u0627\u0641\u0644\u0629"},seed:{en:"What if the desert's oldest travellers met its newest one?",ar:"\u0645\u0627\u0630\u0627 \u0644\u0648 \u0627\u0644\u062A\u0642\u0649 \u0623\u0642\u062F\u0645 \u0645\u0633\u0627\u0641\u0631\u064A \u0627\u0644\u0635\u062D\u0631\u0627\u0621 \u0628\u0623\u062D\u062F\u062B\u0647\u0645\u061F"},type:{en:"Hybrid 2D animation \xD7 CG automotive",ar:"\u0631\u0633\u0648\u0645 \u062B\u0646\u0627\u0626\u064A\u0629 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u0645\u0639 \u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u0642\u0639\u064A\u0629"}},{id:"mainchar",cls:"v",dur:"0:18",client:{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},title:{en:"Main Character",ar:"\u0627\u0644\u0628\u0637\u0644 \u0627\u0644\u0631\u0626\u064A\u0633\u064A"},seed:{en:"Every world has a main character.",ar:"\u0644\u0643\u0644 \u0639\u0627\u0644\u0645\u064D \u0628\u0637\u0644\u064C \u0631\u0626\u064A\u0633\u064A."}},{id:"mission",cls:"v",dur:"0:29",client:{en:"iCAUR \xB7 Galadari",ar:"\u0622\u064A \u0643\u0627\u0631 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Mission Complete",ar:"\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629"},seed:{en:"Pick your car, cross Dubai, park at the Frame.",ar:"\u0627\u062E\u062A\u0631 \u0633\u064A\u0627\u0631\u062A\u0643\u060C \u0627\u0639\u0628\u0631 \u062F\u0628\u064A\u060C \u0648\u062A\u0648\u0642\u0651\u0641 \u0639\u0646\u062F \u0627\u0644\u0628\u0631\u0648\u0627\u0632."}},{id:"familyhall",cls:"v",dur:"0:24",client:{en:"TDesign \xB7 Interior film",ar:"TDesign \xB7 \u0641\u064A\u0644\u0645 \u062A\u0635\u0645\u064A\u0645 \u062F\u0627\u062E\u0644\u064A"},title:{en:"Family Hall",ar:"\u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629"},seed:{en:"A walk through the family hall, from daylight to dusk.",ar:"\u062C\u0648\u0644\u0629 \u0641\u064A \u0635\u0627\u0644\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629\u060C \u0645\u0646 \u0636\u0648\u0621 \u0627\u0644\u0646\u0647\u0627\u0631 \u0625\u0644\u0649 \u0627\u0644\u0645\u0633\u0627\u0621."}},{id:"rawaa",cls:"l",dur:"0:20",client:{en:"Rawaa Rice",ar:"\u0623\u0631\u0632 \u0631\u0648\u0627\u0621"},title:{en:"The Longer Table",ar:"\u0627\u0644\u0645\u0627\u0626\u062F\u0629 \u0627\u0644\u0623\u0637\u0648\u0644"},seed:{en:"The longer the grain, the longer the table.",ar:"\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629."}},{id:"suadwomen",cls:"s",dur:"0:35",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Weaving Tomorrow",ar:"\u064A\u0646\u0633\u062C\u0646 \u0627\u0644\u063A\u062F"},seed:{en:"Women, weaving tomorrow forward.",ar:"\u0646\u0633\u0627\u0621\u064C \u064A\u0646\u0633\u062C\u0646 \u0627\u0644\u063A\u062F \u0625\u0644\u0649 \u0627\u0644\u0623\u0645\u0627\u0645."}},{id:"anthem",cls:"",dur:"1:34",client:{en:"UAE National Anthem Film",ar:"\u0641\u064A\u0644\u0645 \u0627\u0644\u0646\u0634\u064A\u062F \u0627\u0644\u0648\u0637\u0646\u064A \u0627\u0644\u0625\u0645\u0627\u0631\u0627\u062A\u064A"},title:{en:"One Anthem",ar:"\u0646\u0634\u064A\u062F\u064C \u0648\u0627\u062D\u062F"},seed:{en:"A whole nation, from every walk of life, looks up at the same moment.",ar:"\u0648\u0637\u0646 \u0628\u0623\u0643\u0645\u0644\u0647\u060C \u0645\u0646 \u0643\u0644 \u0627\u0644\u062F\u0631\u0648\u0628\u060C \u064A\u0631\u0641\u0639 \u0631\u0623\u0633\u0647 \u0641\u064A \u0627\u0644\u0644\u062D\u0638\u0629 \u0646\u0641\u0633\u0647\u0627."}},{id:"adcb",cls:"",dur:"1:08",client:{en:"ADCB \xB7 Eid",ar:"\u0628\u0646\u0643 \u0623\u0628\u0648\u0638\u0628\u064A \u0627\u0644\u062A\u062C\u0627\u0631\u064A \xB7 \u0627\u0644\u0639\u064A\u062F"},title:{en:"Eid in the Details",ar:"\u0627\u0644\u0639\u064A\u062F \u0641\u064A \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"},seed:{en:"Eid lives in small gestures: a ghutra straightened, a date shared, a city lit.",ar:"\u0627\u0644\u0639\u064A\u062F \u064A\u0633\u0643\u0646 \u0627\u0644\u0625\u064A\u0645\u0627\u0621\u0627\u062A \u0627\u0644\u0635\u063A\u064A\u0631\u0629: \u063A\u062A\u0631\u0629 \u062A\u064F\u0639\u062F\u064E\u0651\u0644\u060C \u0648\u062A\u0645\u0631\u0629 \u062A\u064F\u0642\u0633\u064E\u0645\u060C \u0648\u0645\u062F\u064A\u0646\u0629 \u062A\u064F\u0636\u0627\u0621."}},{id:"doux",cls:"v",dur:"0:44",client:{en:"Doux \xB7 Chicken",ar:"\u062F\u0648 \xB7 \u062F\u062C\u0627\u062C"},title:{en:"A Day in Doux",ar:"\u064A\u0648\u0645\u064C \u0645\u0639 \u062F\u0648"},seed:{en:"What if the chicken lived the life it's cooked for?",ar:"\u0645\u0627\u0630\u0627 \u0644\u0648 \u0639\u0627\u0634\u062A \u0627\u0644\u062F\u062C\u0627\u062C\u0629 \u0627\u0644\u062D\u064A\u0627\u0629 \u0627\u0644\u062A\u064A \u062A\u064F\u0637\u0647\u0649 \u0644\u0623\u062C\u0644\u0647\u0627\u061F"}},{id:"rarespawn",cls:"v",dur:"0:20",client:{en:"Automotive \xB7 Gaming hook",ar:"\u0633\u064A\u0627\u0631\u0627\u062A \xB7 \u0641\u0643\u0631\u0629 \u0623\u0644\u0639\u0627\u0628"},title:{en:"Rare in the Game",ar:"\u0646\u0627\u062F\u0631\u0629 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629"},seed:{en:"Rare in the game, real on the road.",ar:"\u0646\u0627\u062F\u0631\u0629 \u0641\u064A \u0627\u0644\u0644\u0639\u0628\u0629\u060C \u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642."}},{id:"horses",cls:"v",dur:"0:27",client:{en:"Equestrian heritage",ar:"\u0625\u0631\u062B \u0627\u0644\u0641\u0631\u0648\u0633\u064A\u0629"},title:{en:"Heritage in Motion",ar:"\u0625\u0631\u062B\u064C \u064A\u062C\u0631\u064A"},seed:{en:"From the saddle-maker's hands to a gallop on the shoreline.",ar:"\u0645\u0646 \u064A\u062F\u064A \u0635\u0627\u0646\u0639 \u0627\u0644\u0633\u0631\u0648\u062C \u0625\u0644\u0649 \u0639\u064E\u062F\u0652\u0648\u064D \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0637\u0626."}},{id:"skechers",cls:"",dur:"0:55",client:{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},title:{en:"Step Into the Story",ar:"\u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u0627\u0644\u062D\u0643\u0627\u064A\u0629"},seed:{en:"Every step into school is a step into a story.",ar:"\u0643\u0644 \u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u062E\u0637\u0648\u0629 \u0625\u0644\u0649 \u062D\u0643\u0627\u064A\u0629."}},{id:"ladies",cls:"",dur:"0:17",client:{en:"Dubai Mallathon \xB7 Ladies Track",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646 \xB7 \u0645\u0633\u0627\u0631 \u0627\u0644\u0633\u064A\u062F\u0627\u062A"},title:{en:"The Wall Becomes a Start Line",ar:"\u0627\u0644\u062C\u062F\u0627\u0631 \u064A\u0635\u0628\u062D \u062E\u0637 \u0627\u0644\u0628\u062F\u0627\u064A\u0629"},seed:{en:"She pushes the wall, and the mall opens into a track of light.",ar:"\u062A\u062F\u0641\u0639 \u0627\u0644\u062C\u062F\u0627\u0631\u060C \u0641\u064A\u0646\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0644 \u0639\u0644\u0649 \u0645\u0633\u0627\u0631 \u0645\u0646 \u0627\u0644\u0636\u0648\u0621."}}],REELS:[{id:"reel900",cat:"auto",client:{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},title:{en:"6 AM to 10 PM",ar:"\u0645\u0646 \u0666 \u0635\u0628\u0627\u062D\u0627\u064B \u0625\u0644\u0649 \u0661\u0660 \u0645\u0633\u0627\u0621\u064B"},seed:{en:"One car, one day, every version of you.",ar:"\u0633\u064A\u0627\u0631\u0629 \u0648\u0627\u062D\u062F\u0629\u060C \u064A\u0648\u0645 \u0648\u0627\u062D\u062F\u060C \u0648\u0643\u0644 \u0646\u0633\u062E\u0629 \u0645\u0646\u0643."}},{id:"v900",cat:"auto",client:{en:"LYNK & CO 900 \xB7 Galadari",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900 \xB7 \u0642\u0644\u062F\u0627\u0631\u064A"},title:{en:"Above the Rest",ar:"\u0641\u0648\u0642 \u0627\u0644\u062C\u0645\u064A\u0639"},seed:{en:"Beyond the expected, above the rest.",ar:"\u0623\u0628\u0639\u062F \u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0642\u0639\u060C \u0641\u0648\u0642 \u0627\u0644\u062C\u0645\u064A\u0639."}},{id:"gameplay",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Choose Your Driver",ar:"\u0627\u062E\u062A\u0631 \u0633\u0627\u0626\u0642\u0643"},seed:{en:"Turn the test drive into a game the viewer plays.",ar:"\u062D\u0648\u0651\u0644 \u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u0625\u0644\u0649 \u0644\u0639\u0628\u0629 \u064A\u0644\u0639\u0628\u0647\u0627 \u0627\u0644\u0645\u0634\u0627\u0647\u062F."}},{id:"reev",cat:"auto",client:{en:"iCAUR \xB7 Explainer",ar:"\u0622\u064A \u0643\u0627\u0631 \xB7 \u0634\u0631\u062D \u062A\u0642\u0646\u064A"},title:{en:"What Is REEV?",ar:"\u0645\u0627 \u0647\u064A \u062A\u0642\u0646\u064A\u0629 REEV\u061F"},seed:{en:"Explain the engine without losing the thrill.",ar:"\u0627\u0634\u0631\u062D \u0627\u0644\u0645\u062D\u0631\u0643 \u0645\u0646 \u062F\u0648\u0646 \u0623\u0646 \u062A\u0641\u0642\u062F \u0627\u0644\u0625\u062B\u0627\u0631\u0629."}},{id:"sf17",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Built for the Unpaved",ar:"\u0635\u064F\u0646\u0639\u062A \u0644\u0645\u0627 \u0628\u0639\u062F \u0627\u0644\u0637\u0631\u064A\u0642"},seed:{en:"No limits ahead.",ar:"\u0644\u0627 \u062D\u062F\u0648\u062F \u0623\u0645\u0627\u0645\u0643."}},{id:"post7",cat:"auto",client:{en:"iCAUR",ar:"\u0622\u064A \u0643\u0627\u0631"},title:{en:"Not All Electric Is the Same",ar:"\u0644\u064A\u0633\u062A \u0643\u0644 \u0627\u0644\u0643\u0647\u0631\u0628\u0627\u0621 \u0633\u0648\u0627\u0621"},seed:{en:"One road, one drone, one claim.",ar:"\u0637\u0631\u064A\u0642 \u0648\u0627\u062D\u062F\u060C \u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u062D\u062F\u0629\u060C \u0648\u0639\u062F \u0648\u0627\u062D\u062F."}},{id:"couple",cat:"sport",client:{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},title:{en:"Tomorrow We Race",ar:"\u063A\u062F\u0627\u064B \u0646\u0631\u0643\u0636"},seed:{en:"Plant the flag at the top of the city.",ar:"\u0627\u063A\u0631\u0633 \u0627\u0644\u0631\u0627\u064A\u0629 \u0641\u064A \u0642\u0645\u0629 \u0627\u0644\u0645\u062F\u064A\u0646\u0629."}},{id:"mallathontt",cat:"sport",client:{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},title:{en:"Six Malls, One Run",ar:"\u0633\u062A\u0629 \u0645\u0648\u0644\u0627\u062A\u060C \u0633\u0628\u0627\u0642 \u0648\u0627\u062D\u062F"},seed:{en:"Giant mascots, real runners, one city moving.",ar:"\u0645\u062C\u0633\u0651\u0645\u0627\u062A \u0639\u0645\u0644\u0627\u0642\u0629\u060C \u0648\u0639\u062F\u0651\u0627\u0624\u0648\u0646 \u062D\u0642\u064A\u0642\u064A\u0648\u0646\u060C \u0648\u0645\u062F\u064A\u0646\u0629 \u062A\u062A\u062D\u0631\u0643."}},{id:"mallteaser5",cat:"sport",client:{en:"Dubai Mallathon \xB7 Teaser",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646 \xB7 \u062A\u0634\u0648\u064A\u0642"},title:{en:"5:00 AM",ar:"\u0627\u0644\u062E\u0627\u0645\u0633\u0629 \u0641\u062C\u0631\u0627\u064B"},seed:{en:"The alarm is the starting gun.",ar:"\u0627\u0644\u0645\u0646\u0628\u0651\u0647 \u0647\u0648 \u0637\u0644\u0642\u0629 \u0627\u0644\u0628\u062F\u0627\u064A\u0629."}},{id:"hf0421",cat:"heritage",client:{en:"Equestrian heritage",ar:"\u0625\u0631\u062B \u0627\u0644\u0641\u0631\u0648\u0633\u064A\u0629"},title:{en:"The Stable at Dawn",ar:"\u0627\u0644\u0625\u0633\u0637\u0628\u0644 \u0639\u0646\u062F \u0627\u0644\u0641\u062C\u0631"},seed:{en:"The quiet hour before the ride.",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0647\u0627\u062F\u0626\u0629 \u0642\u0628\u0644 \u0627\u0644\u0631\u0643\u0648\u0628."}},{id:"suadasmr",cat:"edu",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Campus ASMR",ar:"\u0623\u0635\u0648\u0627\u062A \u0627\u0644\u062D\u0631\u0645 \u0627\u0644\u062C\u0627\u0645\u0639\u064A"},seed:{en:"Let the campus be heard before it is seen.",ar:"\u062F\u0639 \u0627\u0644\u062D\u0631\u0645 \u064A\u064F\u0633\u0645\u064E\u0639 \u0642\u0628\u0644 \u0623\u0646 \u064A\u064F\u0631\u0649."}},{id:"suadorient",cat:"edu",client:{en:"Sorbonne University Abu Dhabi",ar:"\u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0633\u0648\u0631\u0628\u0648\u0646 \u0623\u0628\u0648\u0638\u0628\u064A"},title:{en:"Orientation Day",ar:"\u064A\u0648\u0645 \u0627\u0644\u062A\u0639\u0631\u064A\u0641"},seed:{en:"To welcome. To draft your future. To push.",ar:"\u0644\u0646\u0631\u062D\u0651\u0628. \u0644\u0646\u0643\u062A\u0628 \u0645\u0633\u062A\u0642\u0628\u0644\u0643. \u0644\u0646\u062F\u0641\u0639\u0643."}}],STILLS:[["n07",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Mountain pass",ar:"\u0627\u0644\u0645\u0645\u0631 \u0627\u0644\u062C\u0628\u0644\u064A"},1600,904],["n09",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Golden hour",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0630\u0647\u0628\u064A\u0629"},1600,904],["n10",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Blue hour",ar:"\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621"},1600,904],["n11",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Where the road ends",ar:"\u062D\u064A\u062B \u064A\u0646\u062A\u0647\u064A \u0627\u0644\u0637\u0631\u064A\u0642"},1600,904],["n05",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"The drive",ar:"\u0627\u0644\u0631\u062D\u0644\u0629"},1600,904],["n06",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Closer",ar:"\u0623\u0642\u0631\u0628"},1600,904],["n08",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"Comfort, touched",ar:"\u0631\u0627\u062D\u0629 \u0628\u0644\u0645\u0633\u0629"},1600,904],["n12",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Lift-off",ar:"\u0627\u0646\u0637\u0644\u0627\u0642"},1067,1600],["n15",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Ride the road",ar:"\u0627\u0631\u0643\u0628 \u0627\u0644\u0637\u0631\u064A\u0642"},1600,1067],["n13",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Every stride",ar:"\u0643\u0644 \u062E\u0637\u0648\u0629"},1600,1067],["n14",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Above the road",ar:"\u0641\u0648\u0642 \u0627\u0644\u0637\u0631\u064A\u0642"},1600,1067],["n16",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Light as air",ar:"\u062E\u0641\u064A\u0641 \u0643\u0627\u0644\u0647\u0648\u0627\u0621"},1067,1600],["n17",{en:"Skechers \xB7 Aero Burst",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 Aero Burst"},{en:"Carbon infused",ar:"\u0645\u062F\u0639\u0651\u0645 \u0628\u0627\u0644\u0643\u0631\u0628\u0648\u0646"},1067,1600],["n03",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"High five",ar:"\u0643\u0641\u0651 \u0628\u0643\u0641\u0651"},1600,1195],["n01",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Art class",ar:"\u062D\u0635\u0629 \u0627\u0644\u0631\u0633\u0645"},1600,900],["n02",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"First day",ar:"\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0623\u0648\u0644"},1600,900],["n04",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Locker talk",ar:"\u062D\u062F\u064A\u062B \u0627\u0644\u062E\u0632\u0627\u0626\u0646"},1600,1195],["n18",{en:"Skechers \xB7 Back to School",ar:"\u0633\u0643\u064A\u062A\u0634\u0631\u0632 \xB7 \u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u0633"},{en:"Back to play",ar:"\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0644\u0639\u0628"},1477,1065],["trend",{en:"LYNK & CO 900",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 900"},{en:"The back-seat view",ar:"\u0645\u0646 \u0627\u0644\u0645\u0642\u0639\u062F \u0627\u0644\u062E\u0644\u0641\u064A"},900,1126],["img06",{en:"OMODA C7",ar:"\u0623\u0648\u0645\u0648\u062F\u0627 C7"},{en:"Nothing wasted",ar:"\u0644\u0627 \u0634\u064A\u0621 \u064A\u064F\u0647\u062F\u064E\u0631"},900,1126],["oj09",{en:"JAECOO",ar:"\u062C\u0627\u064A\u0643\u0648"},{en:"Waves of energy",ar:"\u0645\u0648\u062C\u0627\u062A \u0645\u0646 \u0627\u0644\u0637\u0627\u0642\u0629"},900,1126],["post2",{en:"iCAUR 03T",ar:"\u0622\u064A \u0643\u0627\u0631 03T"},{en:"City & beyond",ar:"\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0648\u0645\u0627 \u0628\u0639\u062F\u0647\u0627"},900,1126],["img3",{en:"LYNK & CO 01",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 01"},{en:"Serve in style",ar:"\u0623\u0631\u0633\u0644 \u0628\u0623\u0646\u0627\u0642\u0629"},900,1126],["img5",{en:"LYNK & CO 06",ar:"\u0644\u064A\u0646\u0643 \u0622\u0646\u062F \u0643\u0648 06"},{en:"Bold color",ar:"\u0644\u0648\u0646 \u062C\u0631\u064A\u0621"},900,1126],["post14",{en:"JAECOO",ar:"\u062C\u0627\u064A\u0643\u0648"},{en:"Designed in",ar:"\u0627\u0644\u062A\u0635\u0645\u064A\u0645 \u0641\u064A \u0627\u0644\u0623\u0633\u0627\u0633"},900,1126],["img7",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Run for your flag",ar:"\u0627\u0631\u0643\u0636 \u0644\u0639\u064E\u0644\u064E\u0645\u0643"},900,1126],["p1",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"6 AM in Dubai",ar:"\u0627\u0644\u0633\u0627\u062F\u0633\u0629 \u0635\u0628\u0627\u062D\u0627\u064B \u0641\u064A \u062F\u0628\u064A"},900,1200],["raceday",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"It's race day",ar:"\u0625\u0646\u0647 \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u0627\u0642"},900,1124],["showup",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Show up anyway",ar:"\u0627\u062D\u0636\u0631 \u0639\u0644\u0649 \u0623\u064A \u062D\u0627\u0644"},900,1126],["sixam",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"Every pair has a story",ar:"\u0644\u0643\u0644 \u062D\u0630\u0627\u0621 \u062D\u0643\u0627\u064A\u0629"},900,1134],["img2",{en:"Dubai Mallathon",ar:"\u062F\u0628\u064A \u0645\u0648\u0644\u062B\u0648\u0646"},{en:"It's back",ar:"\u0639\u0627\u062F \u0645\u0646 \u062C\u062F\u064A\u062F"},900,1126]],SERVICES:[["idea",{en:"Ideas & Strategy",ar:"\u0627\u0644\u0623\u0641\u0643\u0627\u0631 \u0648\u0627\u0644\u0627\u0633\u062A\u0631\u0627\u062A\u064A\u062C\u064A\u0629"},{en:"Insight, the big idea and the campaign platform, with scripts, taglines and supers written in Arabic and English.",ar:"\u0627\u0644\u0628\u0635\u064A\u0631\u0629 \u0648\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0643\u0628\u0631\u0649 \u0648\u0645\u0646\u0635\u0629 \u0627\u0644\u062D\u0645\u0644\u0629\u060C \u0645\u0639 \u0646\u0635\u0648\u0635 \u0648\u0634\u0639\u0627\u0631\u0627\u062A \u0648\u0639\u0628\u0627\u0631\u0627\u062A \u0645\u0643\u062A\u0648\u0628\u0629 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629."},{en:["Insight","Big idea","Scripts","Taglines"],ar:["\u0627\u0644\u0628\u0635\u064A\u0631\u0629","\u0627\u0644\u0641\u0643\u0631\u0629 \u0627\u0644\u0643\u0628\u0631\u0649","\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648","\u0627\u0644\u0634\u0639\u0627\u0631"]}],["flow",{en:"AI Workflows",ar:"\u0645\u0646\u0638\u0648\u0645\u0627\u062A \u0627\u0644\u0639\u0645\u0644 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},{en:"Custom pipelines that keep characters, products and locations consistent, plus prompt systems your team can reuse.",ar:"\u0645\u0646\u0638\u0648\u0645\u0627\u062A \u0645\u0635\u0645\u0651\u0645\u0629 \u062A\u062D\u0627\u0641\u0638 \u0639\u0644\u0649 \u062B\u0628\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0627\u0644\u0645\u0648\u0627\u0642\u0639\u060C \u0648\u0623\u0646\u0638\u0645\u0629 \u0623\u0648\u0627\u0645\u0631 \u0646\u0635\u064A\u0629 \u064A\u0639\u064A\u062F \u0641\u0631\u064A\u0642\u0643 \u0627\u0633\u062A\u062E\u062F\u0627\u0645\u0647\u0627."},{en:["Model selection","Consistency","Prompt systems","Training"],ar:["\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0646\u0645\u0627\u0630\u062C","\u0627\u0644\u062B\u0628\u0627\u062A \u0627\u0644\u0628\u0635\u0631\u064A","\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0623\u0648\u0627\u0645\u0631","\u0627\u0644\u062A\u062F\u0631\u064A\u0628"]}],["kv",{en:"Key Visuals & Design",ar:"\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u062A\u0635\u0645\u064A\u0645"},{en:"Campaign key visuals, product scenes, social posts and outdoor, art-directed and delivered in every ratio.",ar:"\u0635\u0648\u0631 \u0627\u0644\u062D\u0645\u0644\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0645\u0634\u0627\u0647\u062F \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u0648\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0648\u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629\u060C \u0628\u0625\u062E\u0631\u0627\u062C \u0641\u0646\u064A \u0648\u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A."},{en:["Campaign KVs","Product","Social","OOH"],ar:["\u0635\u0648\u0631 \u0627\u0644\u062D\u0645\u0644\u0629","\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A","\u0627\u0644\u062A\u0648\u0627\u0635\u0644","\u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629"]}],["film",{en:"AI Films & Commercials",ar:"\u0623\u0641\u0644\u0627\u0645 \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},{en:"TVCs, brand films, hybrid animation and social cut-downs, directed shot by shot, then edited, scored and graded.",ar:"\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A\u0629 \u0648\u0623\u0641\u0644\u0627\u0645 \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0648\u0631\u0633\u0648\u0645 \u0647\u062C\u064A\u0646\u0629 \u0648\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629\u060C \u0645\u064F\u062E\u0631\u062C\u0629 \u0644\u0642\u0637\u0629 \u0628\u0644\u0642\u0637\u0629\u060C \u062B\u0645 \u0645\u0648\u0646\u062A\u0627\u062C \u0648\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u062A\u0644\u0648\u064A\u0646."},{en:["TVC","Brand film","Animation","Cut-downs"],ar:["\u0625\u0639\u0644\u0627\u0646 \u062A\u0644\u0641\u0632\u064A\u0648\u0646\u064A","\u0641\u064A\u0644\u0645 \u0639\u0644\u0627\u0645\u0629","\u0631\u0633\u0648\u0645 \u0645\u062A\u062D\u0631\u0643\u0629","\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629"]}],["deck",{en:"Presentations & Treatments",ar:"\u0627\u0644\u0639\u0631\u0648\u0636 \u0648\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0627\u062A \u0627\u0644\u0625\u062E\u0631\u0627\u062C\u064A\u0629"},{en:"Pitch decks, director's treatments, storyboards and mood films that help an agency win the room.",ar:"\u0639\u0631\u0648\u0636 \u062A\u0642\u062F\u064A\u0645\u064A\u0629 \u0648\u0645\u0639\u0627\u0644\u062C\u0627\u062A \u0625\u062E\u0631\u0627\u062C\u064A\u0629 \u0648\u0644\u0648\u062D\u0627\u062A \u0642\u0635\u0635\u064A\u0629 \u0648\u0623\u0641\u0644\u0627\u0645 \u0645\u0632\u0627\u062C \u062A\u0633\u0627\u0639\u062F \u0627\u0644\u0648\u0643\u0627\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0641\u0648\u0632 \u0641\u064A \u063A\u0631\u0641\u0629 \u0627\u0644\u0627\u062C\u062A\u0645\u0627\u0639."},{en:["Pitch decks","Treatments","Storyboards","Mood films"],ar:["\u0639\u0631\u0648\u0636 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629","\u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0627\u062A","\u0627\u0644\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0642\u0635\u0635\u064A\u0629","\u0623\u0641\u0644\u0627\u0645 \u0627\u0644\u0645\u0632\u0627\u062C"]}],["story",{en:"Original Stories",ar:"\u0642\u0635\u0635 \u0623\u0635\u0644\u064A\u0629"},{en:"Micro-dramas, trailers and branded series built as IP that audiences follow episode after episode.",ar:"\u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629 \u0648\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0634\u0648\u064A\u0642\u064A\u0629 \u0648\u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u062A\u064F\u0628\u0646\u0649 \u0643\u0645\u0644\u0643\u064A\u0629 \u0641\u0643\u0631\u064A\u0629 \u064A\u062A\u0627\u0628\u0639\u0647\u0627 \u0627\u0644\u062C\u0645\u0647\u0648\u0631 \u062D\u0644\u0642\u0629 \u0628\u0639\u062F \u062D\u0644\u0642\u0629."},{en:["Micro-drama","Series","Trailers","Characters"],ar:["\u062F\u0631\u0627\u0645\u0627 \u0645\u0635\u063A\u0651\u0631\u0629","\u0645\u0633\u0644\u0633\u0644\u0627\u062A","\u0625\u0639\u0644\u0627\u0646\u0627\u062A \u062A\u0634\u0648\u064A\u0642\u064A\u0629","\u0634\u062E\u0635\u064A\u0627\u062A"]}]],STEPS:[[{en:"Brief & insight",ar:"\u0627\u0644\u0645\u0648\u062C\u0632 \u0648\u0627\u0644\u0628\u0635\u064A\u0631\u0629"},{en:"I read the brief like a producer and find the human truth the film should stand on.",ar:"\u0623\u0642\u0631\u0623 \u0627\u0644\u0645\u0648\u062C\u0632 \u0628\u0639\u064A\u0646 \u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0623\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u062D\u0642\u064A\u0642\u0629 \u0627\u0644\u0625\u0646\u0633\u0627\u0646\u064A\u0629 \u0627\u0644\u062A\u064A \u064A\u0642\u0641 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0641\u064A\u0644\u0645."}],[{en:"Idea & script",ar:"\u0627\u0644\u0641\u0643\u0631\u0629 \u0648\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648"},{en:"One line becomes a script, shot list and supers, approved before anything is generated.",ar:"\u064A\u062A\u062D\u0648\u0651\u0644 \u0627\u0644\u0633\u0637\u0631 \u0627\u0644\u0648\u0627\u062D\u062F \u0625\u0644\u0649 \u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u0648\u0642\u0627\u0626\u0645\u0629 \u0644\u0642\u0637\u0627\u062A \u0648\u0639\u0628\u0627\u0631\u0627\u062A\u060C \u062A\u064F\u0639\u062A\u0645\u062F \u0642\u0628\u0644 \u062A\u0648\u0644\u064A\u062F \u0623\u064A \u0635\u0648\u0631\u0629."}],[{en:"World sheets",ar:"\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645"},{en:"Characters, locations, product and light are designed and locked so every frame belongs to the same world.",ar:"\u062A\u064F\u0635\u0645\u064E\u0651\u0645 \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0648\u0627\u0642\u0639 \u0648\u0627\u0644\u0645\u0646\u062A\u062C \u0648\u0627\u0644\u0625\u0636\u0627\u0621\u0629 \u0648\u062A\u064F\u062B\u0628\u064E\u0651\u062A\u060C \u0644\u062A\u0646\u062A\u0645\u064A \u0643\u0644 \u0644\u0642\u0637\u0629 \u0625\u0644\u0649 \u0627\u0644\u0639\u0627\u0644\u0645 \u0646\u0641\u0633\u0647."}],[{en:"Keyframes",ar:"\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629"},{en:"Every shot is built as a still first. You approve the film as a storyboard before motion starts.",ar:"\u062A\u064F\u0628\u0646\u0649 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0643\u0635\u0648\u0631\u0629 \u062B\u0627\u0628\u062A\u0629 \u0623\u0648\u0644\u0627\u064B\u060C \u0648\u062A\u0639\u062A\u0645\u062F \u0627\u0644\u0641\u064A\u0644\u0645 \u0643\u0644\u0648\u062D\u0629 \u0642\u0635\u0635\u064A\u0629 \u0642\u0628\u0644 \u0623\u0646 \u062A\u0628\u062F\u0623 \u0627\u0644\u062D\u0631\u0643\u0629."}],[{en:"Motion",ar:"\u0627\u0644\u062D\u0631\u0643\u0629"},{en:"Camera moves, performance and transitions are directed shot by shot across the best video models.",ar:"\u062A\u064F\u062F\u0627\u0631 \u062D\u0631\u0643\u0629 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627 \u0648\u0627\u0644\u0623\u062F\u0627\u0621 \u0648\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644\u0627\u062A \u0644\u0642\u0637\u0629\u064B \u0628\u0644\u0642\u0637\u0629 \u0639\u0628\u0631 \u0623\u0641\u0636\u0644 \u0646\u0645\u0627\u0630\u062C \u0627\u0644\u0641\u064A\u062F\u064A\u0648."}],[{en:"Finish",ar:"\u0627\u0644\u062A\u0634\u0637\u064A\u0628"},{en:"Edit, sound design, voice, music and grade, then masters and cut-downs in every ratio you need.",ar:"\u0645\u0648\u0646\u062A\u0627\u062C \u0648\u062A\u0635\u0645\u064A\u0645 \u0635\u0648\u062A \u0648\u062A\u0639\u0644\u064A\u0642 \u0648\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u062A\u0644\u0648\u064A\u0646\u060C \u062B\u0645 \u0627\u0644\u0646\u0633\u062E \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0648\u0627\u0644\u0642\u0635\u064A\u0631\u0629 \u0628\u0643\u0644 \u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A."}]],DOCS:{en:['<span class="k">BRIEF</span><b>Rawaa long-grain rice</b><span>Launch a premium rice to Gulf families.</span><span class="k">INSIGHT</span><span>In our homes, the table is never set for one. Good rice is the reason people stay seated a little longer.</span><span class="k">ROLE OF FILM</span><span>Make the grain the hero, and the family the reward.</span>','<span class="k">LINE</span><b>"The longer the grain, the longer the table."</b><span class="k">SHOT LIST</span><span>01 \xB7 Macro: single grains fall through light</span><span>02 \xB7 Rice pours into a copper bowl</span><span>03 \xB7 Grandmother carries the platter outside</span><span>04 \xB7 Three generations reach for the same dish</span><span>05 \xB7 Pack shot on the table \xB7 super</span>'],ar:['<span class="k">\u0627\u0644\u0645\u0648\u062C\u0632</span><b>\u0623\u0631\u0632 \u0631\u0648\u0627\u0621 \u0637\u0648\u064A\u0644 \u0627\u0644\u062D\u0628\u0651\u0629</b><span>\u0625\u0637\u0644\u0627\u0642 \u0623\u0631\u0632 \u0641\u0627\u062E\u0631 \u0644\u0644\u0639\u0627\u0626\u0644\u0627\u062A \u0627\u0644\u062E\u0644\u064A\u062C\u064A\u0629.</span><span class="k">\u0627\u0644\u0628\u0635\u064A\u0631\u0629</span><span>\u0641\u064A \u0628\u064A\u0648\u062A\u0646\u0627\u060C \u0644\u0627 \u062A\u064F\u0641\u0631\u064E\u0634 \u0627\u0644\u0645\u0627\u0626\u062F\u0629 \u0644\u0634\u062E\u0635 \u0648\u0627\u062D\u062F. \u0648\u0627\u0644\u0623\u0631\u0632 \u0627\u0644\u0637\u064A\u0651\u0628 \u0647\u0648 \u0645\u0627 \u064A\u064F\u0628\u0642\u064A \u0627\u0644\u062C\u0645\u064A\u0639 \u062C\u0627\u0644\u0633\u064A\u0646 \u0648\u0642\u062A\u0627\u064B \u0623\u0637\u0648\u0644.</span><span class="k">\u062F\u0648\u0631 \u0627\u0644\u0641\u064A\u0644\u0645</span><span>\u0623\u0646 \u062A\u0643\u0648\u0646 \u0627\u0644\u062D\u0628\u0651\u0629 \u0647\u064A \u0627\u0644\u0628\u0637\u0644\u060C \u0648\u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0647\u064A \u0627\u0644\u0645\u0643\u0627\u0641\u0623\u0629.</span>','<span class="k">\u0627\u0644\u0633\u0637\u0631</span><b>\xAB\u0643\u0644\u0645\u0627 \u0637\u0627\u0644\u062A \u0627\u0644\u062D\u0628\u0651\u0629\u060C \u0637\u0627\u0644\u062A \u0627\u0644\u0645\u0627\u0626\u062F\u0629.\xBB</b><span class="k">\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0644\u0642\u0637\u0627\u062A</span><span>\u0660\u0661 \xB7 \u0644\u0642\u0637\u0629 \u0645\u0642\u0631\u0651\u0628\u0629: \u062D\u0628\u0651\u0627\u062A \u062A\u062A\u0633\u0627\u0642\u0637 \u0639\u0628\u0631 \u0627\u0644\u0636\u0648\u0621</span><span>\u0660\u0662 \xB7 \u0627\u0644\u0623\u0631\u0632 \u064A\u0646\u0633\u0643\u0628 \u0641\u064A \u0648\u0639\u0627\u0621 \u0646\u062D\u0627\u0633\u064A</span><span>\u0660\u0663 \xB7 \u0627\u0644\u062C\u062F\u0651\u0629 \u062A\u062D\u0645\u0644 \u0627\u0644\u0637\u0628\u0642 \u0625\u0644\u0649 \u0627\u0644\u062E\u0627\u0631\u062C</span><span>\u0660\u0664 \xB7 \u062B\u0644\u0627\u062B\u0629 \u0623\u062C\u064A\u0627\u0644 \u062A\u0645\u062F\u0651 \u0623\u064A\u062F\u064A\u0647\u0627 \u0625\u0644\u0649 \u0627\u0644\u0637\u0628\u0642 \u0646\u0641\u0633\u0647</span><span>\u0660\u0665 \xB7 \u0644\u0642\u0637\u0629 \u0627\u0644\u0645\u0646\u062A\u062C \u0639\u0644\u0649 \u0627\u0644\u0645\u0627\u0626\u062F\u0629 \xB7 \u0627\u0644\u0639\u0628\u0627\u0631\u0629</span>']},COMPARE:[[{en:"",ar:""},{en:"Traditional shoot",ar:"\u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A"},{en:"AI-led, with me",ar:"\u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A\u060C \u0645\u0639\u064A"}],[{en:"Locations",ar:"\u0627\u0644\u0645\u0648\u0627\u0642\u0639"},{en:"Permits, travel, weather and recce days",ar:"\u062A\u0635\u0627\u0631\u064A\u062D \u0648\u0633\u0641\u0631 \u0648\u0637\u0642\u0633 \u0648\u0623\u064A\u0627\u0645 \u0645\u0639\u0627\u064A\u0646\u0629"},{en:"Any world, from the dunes to orbit, built on screen",ar:"\u0623\u064A \u0639\u0627\u0644\u0645\u060C \u0645\u0646 \u0627\u0644\u0643\u062B\u0628\u0627\u0646 \u0625\u0644\u0649 \u0627\u0644\u0645\u062F\u0627\u0631\u060C \u064A\u064F\u0628\u0646\u0649 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629"}],[{en:"Changes",ar:"\u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A"},{en:"A new idea after the shoot means a reshoot",ar:"\u0623\u064A \u0641\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\u0629 \u0628\u0639\u062F \u0627\u0644\u062A\u0635\u0648\u064A\u0631 \u062A\u0639\u0646\u064A \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u0635\u0648\u064A\u0631"},{en:"Change a shot, not a schedule",ar:"\u0639\u062F\u0651\u0644 \u0644\u0642\u0637\u0629\u060C \u0644\u0627 \u062C\u062F\u0648\u0644\u0627\u064B \u0643\u0627\u0645\u0644\u0627\u064B"}],[{en:"Cast & continuity",ar:"\u0627\u0644\u0645\u0645\u062B\u0644\u0648\u0646 \u0648\u0627\u0644\u0627\u0633\u062A\u0645\u0631\u0627\u0631\u064A\u0629"},{en:"Casting, call sheets, wardrobe on the day",ar:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0645\u0645\u062B\u0644\u064A\u0646 \u0648\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0627\u0633\u062A\u062F\u0639\u0627\u0621 \u0648\u0627\u0644\u0623\u0632\u064A\u0627\u0621 \u064A\u0648\u0645 \u0627\u0644\u062A\u0635\u0648\u064A\u0631"},{en:"Characters and products locked across every frame",ar:"\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0645\u0646\u062A\u062C\u0627\u062A \u062B\u0627\u0628\u062A\u0629 \u0641\u064A \u0643\u0644 \u0644\u0642\u0637\u0629"}],[{en:"Formats",ar:"\u0627\u0644\u0645\u0642\u0627\u0633\u0627\u062A"},{en:"Re-framed in the edit, often compromised",ar:"\u064A\u064F\u0639\u0627\u062F \u062A\u0623\u0637\u064A\u0631\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0648\u0646\u062A\u0627\u062C\u060C \u0648\u063A\u0627\u0644\u0628\u0627\u064B \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u0635\u0648\u0631\u0629"},{en:"16:9, 9:16 and 4:5 planned from the first frame",ar:"\u0661\u0666:\u0669 \u0648\u0669:\u0661\u0666 \u0648\u0664:\u0665 \u0645\u062E\u0637\u0651\u0637\u0629 \u0645\u0646\u0630 \u0627\u0644\u0644\u0642\u0637\u0629 \u0627\u0644\u0623\u0648\u0644\u0649"}],[{en:"What stays",ar:"\u0645\u0627 \u064A\u0628\u0642\u0649 \u062B\u0627\u0628\u062A\u0627\u064B"},{en:"Taste, story and a director's eye",ar:"\u0627\u0644\u0630\u0648\u0642 \u0648\u0627\u0644\u0642\u0635\u0629 \u0648\u0639\u064A\u0646 \u0627\u0644\u0645\u062E\u0631\u062C"},{en:"The same: idea first, craft always",ar:"\u0643\u0645\u0627 \u0647\u0648: \u0627\u0644\u0641\u0643\u0631\u0629 \u0623\u0648\u0644\u0627\u064B\u060C \u0648\u0627\u0644\u062D\u0650\u0631\u0641\u0629 \u062F\u0627\u0626\u0645\u0627\u064B"}]],PACKS:[{hot:!1,for:{en:"For agencies",ar:"\u0644\u0644\u0648\u0643\u0627\u0644\u0627\u062A"},t:{en:"Pitch Sprint",ar:"\u0633\u0628\u0627\u0642 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629"},d:{en:"Walk into the pitch with the idea already alive on screen.",ar:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629 \u0648\u0627\u0644\u0641\u0643\u0631\u0629 \u062D\u064A\u0651\u0629 \u0639\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629."},li:{en:["Concept & key message","3\u20135 key visuals","20\u201330s mood film","Treatment deck"],ar:["\u0627\u0644\u0641\u0643\u0631\u0629 \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","\u0663 \u0625\u0644\u0649 \u0665 \u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629","\u0641\u064A\u0644\u0645 \u0645\u0632\u0627\u062C \u0645\u0646 \u0662\u0660 \u0625\u0644\u0649 \u0663\u0660 \u062B\u0627\u0646\u064A\u0629","\u0639\u0631\u0636 \u0627\u0644\u0645\u0639\u0627\u0644\u062C\u0629 \u0627\u0644\u0625\u062E\u0631\u0627\u062C\u064A\u0629"]},time:{en:"Typically 5\u20137 working days",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0665 \u0625\u0644\u0649 \u0667 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644"}},{hot:!0,for:{en:"For brands",ar:"\u0644\u0644\u0639\u0644\u0627\u0645\u0627\u062A \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629"},t:{en:"AI Commercial",ar:"\u0625\u0639\u0644\u0627\u0646 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A"},d:{en:"A finished 15\u201360 second film, from script to master.",ar:"\u0641\u064A\u0644\u0645 \u0645\u0643\u062A\u0645\u0644 \u0645\u0646 \u0661\u0665 \u0625\u0644\u0649 \u0666\u0660 \u062B\u0627\u0646\u064A\u0629\u060C \u0645\u0646 \u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u062D\u062A\u0649 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629."},li:{en:["Script & storyboard","World sheets & keyframes","Motion, edit, sound, grade","Masters + social cut-downs"],ar:["\u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648 \u0648\u0627\u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u0642\u0635\u0635\u064A\u0629","\u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645 \u0648\u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","\u062D\u0631\u0643\u0629 \u0648\u0645\u0648\u0646\u062A\u0627\u062C \u0648\u0635\u0648\u062A \u0648\u062A\u0644\u0648\u064A\u0646","\u0646\u0633\u062E \u0646\u0647\u0627\u0626\u064A\u0629 \u0648\u0646\u0633\u062E \u0642\u0635\u064A\u0631\u0629"]},time:{en:"Typically 2\u20134 weeks",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0646 \u0625\u0644\u0649 \u0664 \u0623\u0633\u0627\u0628\u064A\u0639"}},{hot:!1,for:{en:"For always-on",ar:"\u0644\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0633\u062A\u0645\u0631"},t:{en:"Content Engine",ar:"\u0645\u062D\u0631\u0651\u0643 \u0627\u0644\u0645\u062D\u062A\u0648\u0649"},d:{en:"A monthly flow of reels and key visuals in one consistent look.",ar:"\u062A\u062F\u0641\u0651\u0642 \u0634\u0647\u0631\u064A \u0645\u0646 \u0627\u0644\u0645\u0642\u0627\u0637\u0639 \u0648\u0627\u0644\u0635\u0648\u0631 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0628\u0647\u0648\u064A\u0629 \u0628\u0635\u0631\u064A\u0629 \u0648\u0627\u062D\u062F\u0629."},li:{en:["Monthly content plan","Reels & KVs","Arabic & English copy","All platform ratios"],ar:["\u062E\u0637\u0629 \u0645\u062D\u062A\u0648\u0649 \u0634\u0647\u0631\u064A\u0629","\u0645\u0642\u0627\u0637\u0639 \u0648\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629","\u0646\u0635\u0648\u0635 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629","\u0643\u0644 \u0645\u0642\u0627\u0633\u0627\u062A \u0627\u0644\u0645\u0646\u0635\u0627\u062A"]},time:{en:"Monthly retainer",ar:"\u0627\u0634\u062A\u0631\u0627\u0643 \u0634\u0647\u0631\u064A"}},{hot:!1,for:{en:"For in-house teams",ar:"\u0644\u0644\u0641\u0631\u0642 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629"},t:{en:"Workflow Setup",ar:"\u062A\u0623\u0633\u064A\u0633 \u0645\u0646\u0638\u0648\u0645\u0629 \u0627\u0644\u0639\u0645\u0644"},d:{en:"I build the pipeline, then hand it over so your team can run it.",ar:"\u0623\u0628\u0646\u064A \u0627\u0644\u0645\u0646\u0638\u0648\u0645\u0629 \u062B\u0645 \u0623\u0633\u0644\u0651\u0645\u0647\u0627 \u0644\u0641\u0631\u064A\u0642\u0643 \u0644\u064A\u062F\u064A\u0631\u0647\u0627 \u0628\u0646\u0641\u0633\u0647."},li:{en:["Tool & model stack","Brand prompt library","Consistency method","Team training"],ar:["\u0627\u0644\u0623\u062F\u0648\u0627\u062A \u0648\u0627\u0644\u0646\u0645\u0627\u0630\u062C","\u0645\u0643\u062A\u0628\u0629 \u0623\u0648\u0627\u0645\u0631 \u062E\u0627\u0635\u0629 \u0628\u0639\u0644\u0627\u0645\u062A\u0643","\u0645\u0646\u0647\u062C \u0627\u0644\u062B\u0628\u0627\u062A \u0627\u0644\u0628\u0635\u0631\u064A","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u0641\u0631\u064A\u0642"]},time:{en:"Typically 1\u20132 weeks",ar:"\u0639\u0627\u062F\u0629\u064B \u0645\u0646 \u0623\u0633\u0628\u0648\u0639 \u0625\u0644\u0649 \u0623\u0633\u0628\u0648\u0639\u064A\u0646"}}],FAQS:[[{en:"Who owns the final work?",ar:"\u0644\u0645\u0646 \u062A\u0639\u0648\u062F \u0645\u0644\u0643\u064A\u0629 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u061F"},{en:"You do. Final files are delivered to you with usage rights for your campaign. I use commercially licensed tools, and I keep the prompts and project files on record for every job.",ar:"\u0644\u0643. \u062A\u064F\u0633\u0644\u064E\u0651\u0645 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0645\u0639 \u062D\u0642\u0648\u0642 \u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0644\u062D\u0645\u0644\u062A\u0643. \u0623\u0639\u0645\u0644 \u0628\u0623\u062F\u0648\u0627\u062A \u0645\u0631\u062E\u0651\u0635\u0629 \u062A\u062C\u0627\u0631\u064A\u0627\u064B\u060C \u0648\u0623\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u0623\u0648\u0627\u0645\u0631 \u0627\u0644\u0646\u0635\u064A\u0629 \u0648\u0645\u0644\u0641\u0627\u062A \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0644\u0643\u0644 \u0639\u0645\u0644."}],[{en:"Can characters and products stay consistent?",ar:"\u0647\u0644 \u062A\u0628\u0642\u0649 \u0627\u0644\u0634\u062E\u0635\u064A\u0627\u062A \u0648\u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A \u062B\u0627\u0628\u062A\u0629\u061F"},{en:"Yes. That is what world sheets are for. Each character, location and product is designed once and locked, then every keyframe is built from those references.",ar:"\u0646\u0639\u0645\u060C \u0648\u0644\u0647\u0630\u0627 \u0648\u064F\u062C\u062F\u062A \u0644\u0648\u062D\u0627\u062A \u0627\u0644\u0639\u0627\u0644\u0645. \u062A\u064F\u0635\u0645\u064E\u0651\u0645 \u0643\u0644 \u0634\u062E\u0635\u064A\u0629 \u0648\u0645\u0648\u0642\u0639 \u0648\u0645\u0646\u062A\u062C \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u0648\u062A\u064F\u062B\u0628\u064E\u0651\u062A\u060C \u062B\u0645 \u062A\u064F\u0628\u0646\u0649 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0645\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0631\u0627\u062C\u0639."}],[{en:"Do you write and direct in Arabic?",ar:"\u0647\u0644 \u062A\u0643\u062A\u0628 \u0648\u062A\u064F\u062E\u0631\u062C \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629\u061F"},{en:"Yes. Scripts, voice-over and supers are written natively in Arabic (MSA or Gulf) and English, not translated.",ar:"\u0646\u0639\u0645. \u062A\u064F\u0643\u062A\u0628 \u0627\u0644\u0646\u0635\u0648\u0635 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0642 \u0627\u0644\u0635\u0648\u062A\u064A \u0648\u0627\u0644\u0639\u0628\u0627\u0631\u0627\u062A \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649 \u0623\u0648 \u0627\u0644\u062E\u0644\u064A\u062C\u064A\u0629 \u0648\u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629 \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u0644\u0627 \u062A\u0631\u062C\u0645\u0629\u064B."}],[{en:"How do approvals and revisions work?",ar:"\u0643\u064A\u0641 \u062A\u062A\u0645 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0627\u062A \u0648\u0627\u0644\u062A\u0639\u062F\u064A\u0644\u0627\u062A\u061F"},{en:"You approve at three gates: script, keyframes, and the first cut. Because motion starts only after keyframes are signed off, late surprises are rare.",ar:"\u062A\u0648\u0627\u0641\u0642 \u0639\u0646\u062F \u062B\u0644\u0627\u062B \u0645\u062D\u0637\u0627\u062A: \u0627\u0644\u0633\u064A\u0646\u0627\u0631\u064A\u0648\u060C \u062B\u0645 \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629\u060C \u062B\u0645 \u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0623\u0648\u0644\u0649. \u0648\u0644\u0623\u0646 \u0627\u0644\u062D\u0631\u0643\u0629 \u0644\u0627 \u062A\u0628\u062F\u0623 \u0625\u0644\u0627 \u0628\u0639\u062F \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0625\u0637\u0627\u0631\u0627\u062A\u060C \u062A\u0642\u0644\u0651 \u0627\u0644\u0645\u0641\u0627\u062C\u0622\u062A \u0627\u0644\u0645\u062A\u0623\u062E\u0631\u0629."}],[{en:"Is AI content safe for my brand?",ar:"\u0647\u0644 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0622\u0645\u0646 \u0644\u0639\u0644\u0627\u0645\u062A\u064A\u061F"},{en:"I don't use real people's likenesses without consent, I check every frame for artefacts and logo accuracy, and I follow your brand guidelines and local content rules.",ar:"\u0644\u0627 \u0623\u0633\u062A\u062E\u062F\u0645 \u0645\u0644\u0627\u0645\u062D \u0623\u0634\u062E\u0627\u0635 \u062D\u0642\u064A\u0642\u064A\u064A\u0646 \u062F\u0648\u0646 \u0645\u0648\u0627\u0641\u0642\u062A\u0647\u0645\u060C \u0648\u0623\u0631\u0627\u062C\u0639 \u0643\u0644 \u0644\u0642\u0637\u0629 \u0628\u062D\u062B\u0627\u064B \u0639\u0646 \u0627\u0644\u0639\u064A\u0648\u0628 \u0648\u062F\u0642\u0629 \u0627\u0644\u0634\u0639\u0627\u0631\u0627\u062A\u060C \u0648\u0623\u0644\u062A\u0632\u0645 \u0628\u0625\u0631\u0634\u0627\u062F\u0627\u062A \u0639\u0644\u0627\u0645\u062A\u0643 \u0648\u0627\u0644\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 \u0644\u0644\u0645\u062D\u062A\u0648\u0649."}],[{en:"Do you work with agencies?",ar:"\u0647\u0644 \u062A\u0639\u0645\u0644 \u0645\u0639 \u0627\u0644\u0648\u0643\u0627\u0644\u0627\u062A\u061F"},{en:"Often. I can work white-label inside your team, from a pitch sprint to a full production, and present alongside you to the client.",ar:"\u0643\u062B\u064A\u0631\u0627\u064B. \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0639\u0645\u0644 \u0636\u0645\u0646 \u0641\u0631\u064A\u0642\u0643 \u0628\u0627\u0633\u0645 \u0648\u0643\u0627\u0644\u062A\u0643\u060C \u0645\u0646 \u0633\u0628\u0627\u0642 \u0627\u0644\u0645\u0646\u0627\u0641\u0633\u0629 \u0625\u0644\u0649 \u0627\u0644\u0625\u0646\u062A\u0627\u062C \u0627\u0644\u0643\u0627\u0645\u0644\u060C \u0648\u0623\u0642\u062F\u0651\u0645 \u0627\u0644\u0639\u0645\u0644 \u0645\u0639\u0643 \u0623\u0645\u0627\u0645 \u0627\u0644\u0639\u0645\u064A\u0644."}]],NEEDS:[["idea",{en:"Idea & script",ar:"\u0641\u0643\u0631\u0629 \u0648\u0633\u064A\u0646\u0627\u0631\u064A\u0648"}],["kv",{en:"Key visuals",ar:"\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629"}],["film",{en:"AI film / TVC",ar:"\u0641\u064A\u0644\u0645 / \u0625\u0639\u0644\u0627\u0646"}],["social",{en:"Social content",ar:"\u0645\u062D\u062A\u0648\u0649 \u062A\u0648\u0627\u0635\u0644"}],["deck",{en:"Pitch deck / treatment",ar:"\u0639\u0631\u0636 / \u0645\u0639\u0627\u0644\u062C\u0629"}],["flow",{en:"Workflow setup",ar:"\u062A\u0623\u0633\u064A\u0633 \u0645\u0646\u0638\u0648\u0645\u0629"}]],WHENS:[{en:"This week (pitch)",ar:"\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639 (\u0645\u0646\u0627\u0641\u0633\u0629)"},{en:"2\u20134 weeks",ar:"\u0645\u0646 \u0623\u0633\u0628\u0648\u0639\u064A\u0646 \u0625\u0644\u0649 \u0664 \u0623\u0633\u0627\u0628\u064A\u0639"},{en:"Next month or later",ar:"\u0627\u0644\u0634\u0647\u0631 \u0627\u0644\u0642\u0627\u062F\u0645 \u0623\u0648 \u0628\u0639\u062F\u0647"},{en:"Ongoing / monthly",ar:"\u0645\u0633\u062A\u0645\u0631 / \u0634\u0647\u0631\u064A"}]};var oa={qafila169:1.7778,mainchar:.5625,mission:.5625,familyhall:.5625,rawaa:1.7778,suadwomen:1.7778,anthem:1.7778,adcb:1.7778,doux:.5625,rarespawn:.5625,horses:1.7778,skechers:1.7778,ladies:1.7778,reel900:.5625,v900:.5646,gameplay:.5625,reev:.5625,sf17:.5625,post7:.5625,couple:.5625,mallathontt:.5625,mallteaser5:.5625,hf0421:.5625,suadasmr:.5625,suadorient:.5625,"sb-hook":.5625,"td-hook":.5625,"eb-hook":.5625,"sp-hook":.5625,sixseconds:.5656,sevenlives:.5625,onewish:.5625,n07:1.7699,n09:1.7699,n10:1.7699,n11:1.7699,n05:1.7699,n06:1.7699,n08:1.7699,n12:.6669,n15:1.4995,n13:1.4995,n14:1.4995,n16:.6669,n17:.6669,n03:1.3389,n01:1.7778,n02:1.7778,n04:1.3389,n18:1.3869,trend:.7993,img06:.7993,oj09:.7993,post2:.7993,img3:.7993,img5:.7993,post14:.7993,img7:.7993,p1:.75,raceday:.8007,showup:.7993,sixam:.7937,img2:.7993};var ue=i=>document.querySelector(i),Ch=document.documentElement,te=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),xa={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Ht=/[?&]lang=ar/.test(location.search)||xa.get("lang")==="ar"?"ar":"en",ze=i=>i==null?"":typeof i=="object"&&"en"in i?i[Ht]??i.en:i,ge=i=>Ie.T[Ht][i]??Ie.T.en[i]??i,Kg=i=>String(i).padStart(2,"0"),Ln=matchMedia("(hover:none),(max-width:820px)").matches,ya=matchMedia("(prefers-reduced-motion:reduce)").matches,jg=!!(navigator.connection&&navigator.connection.saveData),Rh={en:{title:"Khor 99",place:"Dubai Creek, a few updates from now",who:"Mostafa Elsayaad",role:"Creative Producer & AI Creative Director",intro:"You arrive with one sentence. In this city, sentences turn into films.",yours:"Your sentence",roll:"Suggest another",enter:"Enter the city",enterS:"Enter with sound",classic:"Classic view",film:"Film work",loading:"Building the street",job:"Main job",jobT:"Get your sentence rendered",map:"Map",close:"Close",sound:"Sound",open:"Open",key:"E",walk:Ln?"Swipe up to walk, or hold the button":"Scroll or W to walk. S to go back. Click anything that glows.",hold:"Walk",travel:"Fast travel",all:"Everything on this street",eps:"Episodes out",next:"Written, waiting",deck:"Inside the deck",full:"Open full size",prev:"Previous",nxt:"Next",done:"Job complete",role2:"Role",status:"Status",talk:"Talk to Mostafa",nogl:"This browser cannot draw the city. The classic view has everything.",stats:"Character sheet",play:"Play"},ar:{title:"\u062E\u0648\u0631 \u0669\u0669",place:"\u062E\u0648\u0631 \u062F\u0628\u064A\u060C \u0628\u0639\u062F \u062A\u062D\u062F\u064A\u062B\u0627\u062A \u0642\u0644\u064A\u0644\u0629 \u0645\u0646 \u0627\u0644\u0622\u0646",who:"\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F",role:"\u0645\u0646\u062A\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0648\u0645\u062E\u0631\u062C \u0625\u0628\u062F\u0627\u0639\u064A \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",intro:"\u062A\u0635\u0644 \u0648\u0645\u0639\u0643 \u062C\u0645\u0644\u0629 \u0648\u0627\u062D\u062F\u0629. \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u062F\u064A\u0646\u0629\u060C \u0627\u0644\u062C\u0645\u0644 \u062A\u062A\u062D\u0648\u0651\u0644 \u0625\u0644\u0649 \u0623\u0641\u0644\u0627\u0645.",yours:"\u062C\u0645\u0644\u062A\u0643",roll:"\u0627\u0642\u062A\u0631\u062D \u063A\u064A\u0631\u0647\u0627",enter:"\u0627\u062F\u062E\u0644 \u0627\u0644\u0645\u062F\u064A\u0646\u0629",enterS:"\u0627\u062F\u062E\u0644 \u0645\u0639 \u0627\u0644\u0635\u0648\u062A",classic:"\u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A",film:"\u0623\u0639\u0645\u0627\u0644\u064A \u0627\u0644\u0645\u0635\u0648\u0651\u0631\u0629",loading:"\u0646\u0628\u0646\u064A \u0627\u0644\u0634\u0627\u0631\u0639",job:"\u0627\u0644\u0645\u0647\u0645\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",jobT:"\u062D\u0648\u0651\u0644 \u062C\u0645\u0644\u062A\u0643 \u0625\u0644\u0649 \u0641\u064A\u0644\u0645",map:"\u0627\u0644\u062E\u0631\u064A\u0637\u0629",close:"\u0625\u063A\u0644\u0627\u0642",sound:"\u0627\u0644\u0635\u0648\u062A",open:"\u0627\u0641\u062A\u062D",key:"E",walk:Ln?"\u0627\u0633\u062D\u0628 \u0644\u0623\u0639\u0644\u0649 \u0644\u062A\u0645\u0634\u064A\u060C \u0623\u0648 \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u0645\u0637\u0648\u0651\u0644\u064B\u0627":"\u0645\u0631\u0651\u0631 \u0623\u0648 \u0627\u0636\u063A\u0637 W \u0644\u062A\u0645\u0634\u064A\u060C \u0648S \u0644\u0644\u0631\u062C\u0648\u0639. \u0627\u0646\u0642\u0631 \u0639\u0644\u0649 \u0623\u064A \u0634\u064A\u0621 \u064A\u0636\u064A\u0621.",hold:"\u0627\u0645\u0634\u0650",travel:"\u062A\u0646\u0642\u0651\u0644 \u0633\u0631\u064A\u0639",all:"\u0643\u0644 \u0645\u0627 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u0634\u0627\u0631\u0639",eps:"\u062D\u0644\u0642\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0627\u0644\u0622\u0646",next:"\u0645\u0643\u062A\u0648\u0628\u0629 \u0648\u062A\u0646\u062A\u0638\u0631",deck:"\u0645\u0646 \u062F\u0627\u062E\u0644 \u0627\u0644\u0639\u0631\u0636",full:"\u0627\u0641\u062A\u062D \u0628\u0627\u0644\u062D\u062C\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",prev:"\u0627\u0644\u0633\u0627\u0628\u0642",nxt:"\u0627\u0644\u062A\u0627\u0644\u064A",done:"\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0645\u0647\u0645\u0629",role2:"\u0627\u0644\u062F\u0648\u0631",status:"\u0627\u0644\u062D\u0627\u0644\u0629",talk:"\u062A\u062D\u062F\u0651\u062B \u0625\u0644\u0649 \u0645\u0635\u0637\u0641\u0649",nogl:"\u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u0633\u062A\u0637\u064A\u0639 \u0631\u0633\u0645 \u0627\u0644\u0645\u062F\u064A\u0646\u0629. \u0643\u0644 \u0634\u064A\u0621 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u0639\u0631\u0636 \u0627\u0644\u062A\u0642\u0644\u064A\u062F\u064A.",stats:"\u0628\u0637\u0627\u0642\u0629 \u0627\u0644\u0634\u062E\u0635\u064A\u0629",play:"\u0634\u063A\u0651\u0644"}},bn=i=>Rh[Ht][i]??Rh.en[i],We=(i,e)=>({en:i,ar:e}),bt=[{id:"arrival",s:0,name:We("ARRIVALS","\u0627\u0644\u0648\u0635\u0648\u0644"),sub:We("mind the puddles","\u0627\u0646\u062A\u0628\u0647 \u0644\u0644\u0628\u0650\u0631\u064E\u0643"),goal:We("Walk down the street and find the fixer","\u0627\u0645\u0634\u0650 \u0641\u064A \u0627\u0644\u0634\u0627\u0631\u0639 \u0648\u0627\u0628\u062D\u062B \u0639\u0646 \u0627\u0644\u0648\u0633\u064A\u0637"),say:We("You made it. Mind the puddles, some are deeper than the budget.","\u0648\u0635\u0644\u062A \u0623\u062E\u064A\u0631\u064B\u0627. \u0627\u0646\u062A\u0628\u0647 \u0644\u0644\u0628\u0650\u0631\u064E\u0643\u060C \u0628\u0639\u0636\u0647\u0627 \u0623\u0639\u0645\u0642 \u0645\u0646 \u0627\u0644\u0645\u064A\u0632\u0627\u0646\u064A\u0629.")},{id:"fixer",s:40.2,name:We("THE FIXER","\u0627\u0644\u0648\u0633\u064A\u0637"),sub:We("Mostafa Elsayaad","\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F"),goal:We("Talk to the man with the camera","\u062A\u062D\u062F\u0651\u062B \u0625\u0644\u0649 \u0635\u0627\u062D\u0628 \u0627\u0644\u0643\u0627\u0645\u064A\u0631\u0627"),say:We("Fourteen years on real sets. Then the city learned to dream, so I started directing it.","\u0623\u0631\u0628\u0639\u0629 \u0639\u0634\u0631 \u0639\u0627\u0645\u064B\u0627 \u0641\u064A \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u062A\u0635\u0648\u064A\u0631. \u062B\u0645 \u062A\u0639\u0644\u0651\u0645\u062A \u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0623\u0646 \u062A\u062D\u0644\u0645\u060C \u0641\u0628\u062F\u0623\u062A \u0623\u062E\u0631\u062C \u0623\u062D\u0644\u0627\u0645\u0647\u0627.")},{id:"cinema",s:54,name:We("CINEMA ROW","\u0634\u0627\u0631\u0639 \u0627\u0644\u0633\u064A\u0646\u0645\u0627"),sub:We("thirteen films","\u062B\u0644\u0627\u062B\u0629 \u0639\u0634\u0631 \u0641\u064A\u0644\u0645\u064B\u0627"),goal:We("Watch what a sentence can become","\u0634\u0627\u0647\u062F \u0645\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u062A\u0635\u0628\u062D \u0639\u0644\u064A\u0647 \u0627\u0644\u062C\u0645\u0644\u0629"),say:We("Thirteen films. Each one started as a sentence, same as yours.","\u062B\u0644\u0627\u062B\u0629 \u0639\u0634\u0631 \u0641\u064A\u0644\u0645\u064B\u0627. \u0643\u0644 \u0648\u0627\u062D\u062F \u0645\u0646\u0647\u0627 \u0628\u062F\u0623 \u0628\u062C\u0645\u0644\u0629\u060C \u0645\u062B\u0644 \u062C\u0645\u0644\u062A\u0643 \u062A\u0645\u0627\u0645\u064B\u0627.")},{id:"drama",s:124,name:We("DRAMA BLOCK","\u062D\u064A \u0627\u0644\u062F\u0631\u0627\u0645\u0627"),sub:We("seven series, floor to roof","\u0633\u0628\u0639\u0629 \u0645\u0633\u0644\u0633\u0644\u0627\u062A \u0645\u0646 \u0627\u0644\u0623\u0631\u0636 \u0625\u0644\u0649 \u0627\u0644\u0633\u0637\u062D"),goal:We("Pick a tower and meet its characters","\u0627\u062E\u062A\u0631 \u0628\u0631\u062C\u064B\u0627 \u0648\u062A\u0639\u0631\u0651\u0641 \u0625\u0644\u0649 \u0634\u062E\u0635\u064A\u0627\u062A\u0647"),say:We("Seven series. Nobody on this block sleeps before the next episode.","\u0633\u0628\u0639\u0629 \u0645\u0633\u0644\u0633\u0644\u0627\u062A. \u0644\u0627 \u0623\u062D\u062F \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062D\u064A \u064A\u0646\u0627\u0645 \u0642\u0628\u0644 \u0627\u0644\u062D\u0644\u0642\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629.")},{id:"reels",s:184,name:We("REEL ALLEY","\u0632\u0642\u0627\u0642 \u0627\u0644\u0631\u064A\u0644\u0632"),sub:We("nine by sixteen","\u062A\u0633\u0639\u0629 \u0641\u064A \u0633\u062A\u0629 \u0639\u0634\u0631"),goal:We("Stop one scroll","\u0623\u0648\u0642\u0641 \u062A\u0645\u0631\u064A\u0631\u0629 \u0648\u0627\u062D\u062F\u0629"),say:We("Short attention spans live here. I like them, they are honest.","\u0647\u0646\u0627 \u064A\u0639\u064A\u0634 \u0623\u0635\u062D\u0627\u0628 \u0627\u0644\u0627\u0646\u062A\u0628\u0627\u0647 \u0627\u0644\u0642\u0635\u064A\u0631. \u0623\u062D\u0628\u0651\u0647\u0645\u060C \u0641\u0647\u0645 \u0635\u0627\u062F\u0642\u0648\u0646.")},{id:"posters",s:202,name:We("STICK NO BILLS","\u0645\u0645\u0646\u0648\u0639 \u0627\u0644\u0644\u0635\u0642"),sub:We("key visuals","\u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629"),goal:We("Read the walls","\u0627\u0642\u0631\u0623 \u0627\u0644\u062C\u062F\u0631\u0627\u0646"),say:We("They said stick no bills. So these are key visuals.","\u0642\u0627\u0644\u0648\u0627 \u0645\u0645\u0646\u0648\u0639 \u0644\u0635\u0642 \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A. \u0644\u0630\u0644\u0643 \u0647\u0630\u0647 \u0635\u0648\u0631 \u0631\u0626\u064A\u0633\u064A\u0629.")},{id:"workshop",s:241.5,name:We("THE WORKSHOP","\u0627\u0644\u0648\u0631\u0634\u0629"),sub:We("six upgrades, no surgery","\u0633\u062A \u062A\u0631\u0642\u064A\u0627\u062A \u0628\u0644\u0627 \u062C\u0631\u0627\u062D\u0629"),goal:We("Choose an upgrade for your brand","\u0627\u062E\u062A\u0631 \u062A\u0631\u0642\u064A\u0629 \u0644\u0639\u0644\u0627\u0645\u062A\u0643"),say:We("Six upgrades for your brand. No surgery, very little blinking.","\u0633\u062A \u062A\u0631\u0642\u064A\u0627\u062A \u0644\u0639\u0644\u0627\u0645\u062A\u0643. \u0628\u0644\u0627 \u062C\u0631\u0627\u062D\u0629\u060C \u0648\u0628\u0644\u0627 \u0623\u0636\u0648\u0627\u0621 \u062A\u0648\u0645\u0636 \u0643\u062B\u064A\u0631\u064B\u0627.")},{id:"line",s:261,name:We("THE LINE","\u062E\u0637 \u0627\u0644\u0625\u0646\u062A\u0627\u062C"),sub:We("one sentence in, one film out","\u062A\u062F\u062E\u0644 \u062C\u0645\u0644\u0629 \u0648\u064A\u062E\u0631\u062C \u0641\u064A\u0644\u0645"),goal:We("Carry your sentence through six stations","\u0645\u0631\u0651\u0631 \u062C\u0645\u0644\u062A\u0643 \u0639\u0628\u0631 \u0633\u062A \u0645\u062D\u0637\u0627\u062A"),say:We("Six stations. Walk through them, your sentence comes out as a film.","\u0633\u062A \u0645\u062D\u0637\u0627\u062A. \u0627\u0645\u0634\u0650 \u0639\u0628\u0631\u0647\u0627\u060C \u0648\u062A\u062E\u0631\u062C \u062C\u0645\u0644\u062A\u0643 \u0641\u064A\u0644\u0645\u064B\u0627.")},{id:"contracts",s:295,name:We("CONTRACTS","\u0627\u0644\u0639\u0642\u0648\u062F"),sub:We("four ways to start","\u0623\u0631\u0628\u0639 \u0637\u0631\u0642 \u0644\u0644\u0628\u062F\u0621"),goal:We("Pick a contract","\u0627\u062E\u062A\u0631 \u0639\u0642\u062F\u064B\u0627"),say:We("Four contracts on the board. Pick one, we talk numbers after the brief.","\u0623\u0631\u0628\u0639\u0629 \u0639\u0642\u0648\u062F \u0639\u0644\u0649 \u0627\u0644\u0644\u0648\u062D\u0629. \u0627\u062E\u062A\u0631 \u0648\u0627\u062D\u062F\u064B\u0627\u060C \u0648\u0646\u062A\u062D\u062F\u062B \u0639\u0646 \u0627\u0644\u0623\u0631\u0642\u0627\u0645 \u0628\u0639\u062F \u0627\u0644\u0645\u0648\u062C\u0632.")},{id:"contact",s:328,name:We("LAST CALL","\u0627\u0644\u0646\u062F\u0627\u0621 \u0627\u0644\u0623\u062E\u064A\u0631"),sub:We("karak is on me","\u0627\u0644\u0643\u0631\u0643 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u064A"),goal:We("Sit down and hand over your sentence","\u0627\u062C\u0644\u0633 \u0648\u0633\u0644\u0651\u0645 \u062C\u0645\u0644\u062A\u0643"),say:We("Sit. Karak is on me. Now, that sentence of yours.","\u0627\u062C\u0644\u0633\u060C \u0627\u0644\u0643\u0631\u0643 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628\u064A. \u0648\u0627\u0644\u0622\u0646\u060C \u0647\u0627\u062A \u062C\u0645\u0644\u062A\u0643.")}],Li=Ie.FILMS.map(i=>({kind:"film",id:i.id,client:i.client,title:i.title,line:i.seed,poster:`city/t/${i.id}.webp`,clip:`m/${i.id}.mp4`,src:`m/${i.id}.mp4`,ratio:oa[i.id],dur:i.dur,type:i.type})),ha=Ie.REELS.map(i=>({kind:"film",id:i.id,client:i.client,title:i.title,line:i.seed,poster:`city/t/${i.id}.webp`,clip:`m/${i.id}.mp4`,src:`m/${i.id}.mp4`,ratio:oa[i.id]})),ua=Ie.STILLS.map(([i,e,t],n)=>({kind:"still",i:n,id:i,client:e,title:t,poster:`city/t/${i}.webp`,full:`i/${i}.jpg`,ratio:oa[i]})),Pi=(i,e)=>({list:i.map(t=>({kind:"film",id:t.id,client:t.client,title:t.title,line:t.seed,n:t.n,poster:`p/${t.id}.jpg`,src:`m/${t.id}.mp4`,ratio:.5625})),soon:e||[]}),In=i=>({en:Ie.T.en[i],ar:Ie.T.ar[i]}),Ii=(i,e)=>Array.from({length:e},(t,n)=>`d/${i}-${Kg(n+1)}.jpg`),da=[{id:"superstar",color:"#D4AF63",title:We(`${Ie.T.en.sbH1} ${Ie.T.en.sbH2}`,`${Ie.T.ar.sbH1} ${Ie.T.ar.sbH2}`),eye:["sbEye","sbPP"],tag:"sbTag",p:"sbP",facts:[["15","st1"],["70","sbSec"],["5","sbOut"],["1","sbCar"]],c2:"sbC2",note:"sbNote",eps:Pi(Ie.SB,Ie.SBSOON),deck:Ii("sb",38),deckT:"tdDeckB",hook:"sb-hook",beats:["sbMh","sbMp",Ie.SBM.map(i=>[i[0],i[1],i[2]])]},{id:"tenthousand",color:"#FFA12B",title:In("tdH"),eye:["tdEye","tdPP"],tag:"tdTag",p:"tdP",facts:[["10","st1"],["~2 min","st2"],["2","tdOut"],["5","tdFl"]],c2:"tdC2",note:"tdNote",eps:Pi(Ie.TD,Ie.TDSOON),deck:Ii("td",38),deckT:"tdDeckB",hook:"td-hook",beats:["tdMh","tdMp",Ie.TDM.map(i=>[i[0],i[1],i[2]])],cans:!0},{id:"dragonking",color:"#FF6A2B",title:We(`${Ie.T.en.ebPre} ${Ie.T.en.ebH}`,`${Ie.T.ar.ebPre} ${Ie.T.ar.ebH}`),eye:["ebEye"],tag:"ebTag",p:"ebP",facts:[["10","st1"],["~60s","st2"],[String(Ie.EB.length),"eb3"],["9:16","st3"]],c2:"ebC2",eps:Pi(Ie.EB),deck:Ii("eb",21),hook:"eb-hook",soonText:["ebSoonN","ebSoonT"]},{id:"stormprince",color:"#7FB6FF",title:We(`${Ie.T.en.spH} ${Ie.T.en.spSub}`,`${Ie.T.ar.spH} ${Ie.T.ar.spSub}`),eye:["spEye"],tag:"spTag",p:"spP",facts:[["40","st1"],["70s","st2"],["5","sp3"],["9:16","st3"]],c2:"spC2",eps:Pi(Ie.STORM),deck:Ii("sp",28),hook:"sp-hook"},{id:"sixseconds",color:"#FF3355",title:In("ssH"),eye:["ssEye"],tag:"ssTag",p:"ssP",facts:[["40","ss1"],["60s","st2"],["6","ss3"],["9:16","st3"]],c2:"ssC2",eps:Pi(Ie.SIX),deck:Ii("ss",29),hook:"sixseconds"},{id:"sevenlives",color:"#F4E409",title:In("slH"),eye:["slEye"],tag:"slTag",p:"slP",sub:"slLives",facts:[["40","st1"],["60\u201390s","st2"],["4","sl3"],["9:16","st3"]],c2:"slC2",eps:Pi(Ie.SEVEN),deck:Ii("sl",35),hook:"sevenlives"},{id:"onewish",color:"#2BE4E8",title:In("oH"),eye:["oEye"],tag:"oTag",p:"oP",facts:[["30","st1"],["60s","st2"],["9:16","st3"],["1","st4"]],c2:"c2",eps:Pi([{id:"onewish",client:In("oEye"),title:In("oH"),seed:In("oTag"),n:In("oCta")}]),deck:Ii("s",34),hook:"onewish",gs:"https://docs.google.com/presentation/d/1mTpRGavv2RpFVtjkdSThhvzeegCCdZfCLZM_e4GEc9Y/view"}].map(i=>({...i,kind:"series",client:In(i.eye[0]),line:In(i.tag),poster:`city/t/${i.hook}.webp`,clip:`m/${i.hook}.mp4`,ratio:.5625})),kl=Ie.SERVICES.map((i,e)=>({kind:"panel",panel:"workshop",i:e,title:i[1],client:bt[6].name,line:i[2]})),zl=Ie.STEPS.map((i,e)=>({kind:"panel",panel:"line",i:e,title:i[0],client:bt[7].name,line:i[1]})),Hl=Ie.PACKS.map((i,e)=>({kind:"panel",panel:"contracts",i:e,title:i.t,client:i.for,line:i.d})),la={kind:"panel",panel:"fixer",title:We("Mostafa Elsayaad","\u0645\u0635\u0637\u0641\u0649 \u0627\u0644\u0635\u064A\u0627\u062F"),client:bt[1].name,line:We(Ie.T.en.aRole,Ie.T.ar.aRole)},Vl={kind:"panel",panel:"contact",title:We(`${Ie.T.en.ctH1} ${Ie.T.en.ctH2}`,`${Ie.T.ar.ctH1} ${Ie.T.ar.ctH2}`),client:bt[9].name,line:bt[9].say},ci=xa.get("sentence")||"",_s=0,Dh=()=>ci?We(ci,ci):{en:Ie.PROMPTS.en[_s],ar:Ie.PROMPTS.ar[_s]};function Uh(){Ch.lang=Ht,Ch.dir=Ht==="ar"?"rtl":"ltr",document.querySelectorAll("[data-g]").forEach(e=>{e.textContent=bn(e.dataset.g)}),document.querySelectorAll("[data-gl]").forEach(e=>{e.setAttribute("aria-label",bn(e.dataset.gl))}),ue("#lang").textContent=ue("#lang2").textContent=Ht==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629";let i=ue("#sent");i.placeholder=Ie.PROMPTS[Ht][_s],ci&&(i.value=ci),t0(),fa>=0&&pa(fa,!0),n0(),ma&&Ys(...ma)}function Qg(){Ht=Ht==="ar"?"en":"ar",xa.set("lang",Ht),Ue&&Ue.setLang(Ht),Uh()}var e0=i=>{let e=0;for(;e<bt.length-2&&i>=bt[e+1].s;)e++;let t=bt[e].s,n=bt[e+1].s;return(e+Math.min(1,(i-t)/(n-t)))/(bt.length-1)*100};function t0(){ue("#rail").innerHTML=bt.map((i,e)=>`<button type="button" data-i="${e}" style="inset-inline-start:${(e/(bt.length-1)*100).toFixed(2)}%"><i></i><span>${te(ze(i.name))}</span></button>`).join("")+'<b id="here" aria-hidden="true"></b>'}function n0(){let i={fixer:[la],cinema:Li,drama:da,reels:ha,posters:ua,workshop:kl,line:zl,contracts:Hl,contact:[Vl]};ue("#mapBody").innerHTML="<div>"+bt.map((e,t)=>`<section><h3><button type="button" data-go="${t}">${t+1}. ${te(ze(e.name))}</button></h3><ul>${(i[e.id]||[]).map((n,s)=>`<li><button type="button" data-d="${e.id}" data-k="${s}">${te(ze(n.title))}</button></li>`).join("")}</ul></section>`).join("")+"</div>",ue("#mapBody").onclick=e=>{let t=e.target.closest("button");t&&(t.dataset.go?(vs("#map"),xs(+t.dataset.go)):(vs("#map"),Js(i[t.dataset.d][+t.dataset.k])))}}var fa=-1,Fl=0,Ph=new Set;function pa(i,e){fa=i;let t=bt[i];Ph.add(i),ue("#goal").textContent=ze(t.goal),ue("#rail").querySelectorAll("button").forEach((r,a)=>{r.classList.toggle("on",a===i),r.classList.toggle("seen",Ph.has(a))}),ue("#where").textContent=ze(t.name),clearInterval(Fl);let n=ze(t.say),s=ue("#line");if(ue("#radio").classList.add("on"),e||ya)s.textContent=n;else{let r=0;s.textContent="",Fl=setInterval(()=>{r+=1,s.textContent=n.slice(0,r),r%3===0&&Fh(),r>=n.length&&clearInterval(Fl)},24)}clearTimeout(pa.h),pa.h=setTimeout(()=>ue("#radio").classList.remove("on"),5200+n.length*40)}var ma=null,ca=null,Ue=null,oi=(i,e,t="")=>`<button type="button" class="b ${t}" ${e}>${te(i)}</button>`,i0=(i,e)=>`<button type="button" class="ep" data-ep="${e}"><img src="${i.poster}" alt="" loading="lazy" width="180" height="320"><span>${te(ze(i.n))}</span><b>${te(ze(i.title))}</b><em>${te(ze(i.line))}</em></button>`,s0={fixer:()=>[bt[1].name,`<div class="fx"><img src="city/me-portrait.webp" alt="${te(bn("who"))}" width="900" height="1200"><div><h2>${te(ge("aHi1"))} ${te(ge("aHi2"))}</h2><p class="lead">${te(ge("aRole"))}</p><dl class="stats"><div><dt>${te(ge("f1"))}</dt><dd>14</dd></div><div><dt>${te(ge("f2"))}</dt><dd>40+</dd></div><div><dt>${te(ge("f3"))}</dt><dd>3</dd></div><div><dt>${te(ge("f4"))}</dt><dd>AR / EN</dd></div></dl></div></div><p>${te(ge("a1"))}</p><p>${te(ge("a2"))}</p><p>${te(ge("a3"))}</p><p class="lead">${te(ge("a4a"))} ${te(ge("a4b"))} ${te(ge("a4c"))}</p><p class="brands">${Ie.BRANDS.map(te).join(" <i></i> ")}</p><div class="row">${oi(ge("aCta"),'data-p="contact"',"hot")}${oi(ge("cta1"),'data-go="2"')}</div>`],series:i=>{let e=da.find(t=>t.id===i);return[bt[3].name,`<p class="tags">${e.eye.map(t=>`<span>${te(ge(t))}</span>`).join("")}</p><h2 style="color:${e.color}">${te(ze(e.title))}</h2>${e.sub?`<p class="lead">${te(ge(e.sub))}</p>`:""}<p class="lead">${te(ge(e.tag))}</p><p>${te(ge(e.p))}</p><dl class="stats">${e.facts.map(([t,n])=>`<div><dt>${te(ge(n))}</dt><dd>${te(t)}</dd></div>`).join("")}</dl><p class="meta"><b>${te(ge("c1t"))}</b> ${te(ge("c1"))}<br><b>${te(ge("c2t"))}</b> ${te(ge(e.c2))}</p><div class="row">${oi(e.id==="onewish"?ge("oCta"):ge("slCta"),'data-ep="0"',"hot")}${oi(ge(e.deckT||"oDeck"),'data-dk="0"')}</div>${e.note?`<p class="small">${te(ge(e.note))}</p>`:""}<h3>${te(bn("eps"))}</h3><div class="eps">${e.eps.list.map(i0).join("")}</div>${e.eps.soon.length?`<h3>${te(bn("next"))}</h3><ul class="soon">${e.eps.soon.map(t=>`<li><img src="${t.img}" alt="" loading="lazy" width="72" height="128"><div><span>${te(ze(t.n))}</span><b>${te(ze(t.title))}</b><em>${te(ze(t.s))}</em></div></li>`).join("")}</ul>`:""}${e.soonText?`<p class="lead">${te(ge(e.soonText[0]))}. ${te(ge(e.soonText[1]))}</p>`:""}${e.beats?`<h3>${te(ge(e.beats[0]))}</h3><p>${te(ge(e.beats[1]))}</p><ol class="beats">${e.beats[2].map(t=>`<li><span>${te(t[0])}</span><b>${te(ze(t[1]))}</b><em>${te(ze(t[2]))}</em></li>`).join("")}</ol>`:""}${e.cans?`<h3>${te(ge("tdCh"))}</h3><p>${te(ge("tdCp"))}</p><div class="cans">${Ie.TDCANS.map(t=>`<figure><img src="i/td-can-${t[0]}.jpg" alt="${te(ze(t[2]))}" loading="lazy"><figcaption><b>${te(t[1])}</b><span>${te(ze(t[2]))}</span><em>${te(ze(t[3]))}</em></figcaption></figure>`).join("")}</div>`:""}<h3>${te(bn("deck"))}</h3><div class="pages">${e.deck.map((t,n)=>`<button type="button" data-dk="${n}" aria-label="${n+1}"><img src="${t}" alt="" loading="lazy" width="240" height="135"></button>`).join("")}</div>`,e]},workshop:()=>[bt[6].name,`<h2>${te(ge("vH"))}</h2><p>${te(ge("vSub"))}</p><ol class="cards">${Ie.SERVICES.map((i,e)=>`<li id="it${e}"><b>${te(ze(i[1]))}</b><p>${te(ze(i[2]))}</p><p class="tags">${ze(i[3]).map(t=>`<span>${te(t)}</span>`).join("")}</p></li>`).join("")}</ol><div class="row">${oi(ge("nCta"),'data-p="contact"',"hot")}</div>`],line:()=>[bt[7].name,`<h2>${te(ge("pH"))}</h2><p>${te(ge("pSub"))}</p><ol class="cards num">${Ie.STEPS.map((i,e)=>`<li id="it${e}"><b>${te(ze(i[0]))}</b><p>${te(ze(i[1]))}</p>${[`<div class="doc">${ze({en:Ie.DOCS.en[0],ar:Ie.DOCS.ar[0]})}</div>`,`<div class="doc">${ze({en:Ie.DOCS.en[1],ar:Ie.DOCS.ar[1]})}</div>`,`<figure><img src="i/rsheet.jpg" alt="" loading="lazy"><figcaption>${te(ge("lbl2"))}</figcaption></figure>`,`<figure><img src="i/r2.jpg" alt="" loading="lazy"><figcaption>${te(ge("lbl3"))}</figcaption></figure>`,`<figure><video src="m/rawaa.mp4" poster="p/rawaa.jpg" muted loop playsinline preload="none" data-auto></video><figcaption>${te(ge("lbl4"))}</figcaption></figure>`,oi(ge("watch")+": "+ze(Li[4].title),'data-film="4"',"hot")][e]}</li>`).join("")}</ol>`],contracts:()=>[bt[8].name,`<h2>${te(ge("kgH"))}</h2><p>${te(ge("kgSub"))}</p><ol class="cards">${Ie.PACKS.map((i,e)=>`<li id="it${e}"><span class="for">${te(ze(i.for))}</span><b>${te(ze(i.t))}</b><p>${te(ze(i.d))}</p><ul>${ze(i.li).map(t=>`<li>${te(t)}</li>`).join("")}</ul><p class="small">${te(ze(i.time))}</p>${oi(ge("nCta"),'data-p="contact"')}</li>`).join("")}</ol><h3>${te(ge("yEye"))}</h3><p class="lead">${te(ge("q1"))} ${te(ge("q2"))}</p><div class="cmp">${Ie.COMPARE.map((i,e)=>`<div${e?"":' class="h"'}><b>${te(ze(i[0]))}</b><span>${te(ze(i[1]))}</span><span>${te(ze(i[2]))}</span></div>`).join("")}</div><h3>${te(ge("qEye"))}</h3>${Ie.FAQS.map(i=>`<details><summary>${te(ze(i[0]))}</summary><p>${te(ze(i[1]))}</p></details>`).join("")}`],contact:()=>[bt[9].name,`<h2>${te(ge("ctH1"))} ${te(ge("ctH2"))}</h2><form id="brief" novalidate><label>${te(ge("fLine"))}<textarea id="bLine" rows="3">${te(ci||Dh()[Ht])}</textarea></label><fieldset><legend>${te(ge("fNeed"))}</legend>${Ie.NEEDS.map(([i,e])=>`<label class="ck"><input type="checkbox" value="${i}" ${i==="film"?"checked":""}><span>${te(ze(e))}</span></label>`).join("")}</fieldset><label>${te(ge("fWhen"))}<select id="bWhen">${Ie.WHENS.map((i,e)=>`<option ${e===1?"selected":""}>${te(ze(i))}</option>`).join("")}</select></label><label>${te(ge("fCo"))}<input id="bCo" autocomplete="organization"></label><label>${te(ge("fName"))}<input id="bNm" autocomplete="name"></label><label>${te(ge("fMail"))}<input id="bEm" autocomplete="email"></label></form><h3>${te(ge("oBrief"))}</h3><pre id="bOut"></pre><div class="row"><a class="b hot" id="bWa" target="_blank" rel="noopener">${te(ge("oWa"))}</a><a class="b" id="bMail">${te(ge("oMail"))}</a>${oi(ge("oCopy"),"data-copy")}</div><p class="small">${te(ge("oNote"))}</p><p class="meta"><a href="mailto:${Gl}">${Gl}</a><br><a href="https://wa.me/971506479730" target="_blank" rel="noopener">WhatsApp <bdi>+971 50 647 9730</bdi></a></p><p class="small">${te(ge("foot2"))}</p>`]},Gl=["mostafa.elsayaad","gmail.com"].join("@");function Ol(){let i=s=>(ue(s).value||"").trim(),e=ge("tbd"),t=[...document.querySelectorAll("#brief input:checked")].map(s=>ze(Ie.NEEDS.find(r=>r[0]===s.value)[1])).join(" \xB7 ")||e,n=`${ge("briefHead")}

${ge("bLine")}: ${i("#bLine")||e}
${ge("bNeed")}: ${t}
${ge("bWhen")}: ${ue("#bWhen").value}
${ge("bCo")}: ${i("#bCo")||e}
${ge("bFrom")}: ${[i("#bNm"),i("#bEm")].filter(Boolean).join(" \xB7 ")||e}`;return ue("#bOut").textContent=n,ue("#bWa").href="https://wa.me/971506479730?text="+encodeURIComponent(n),ue("#bMail").href=`mailto:${Gl}?subject=${encodeURIComponent(ge("briefHead"))}&body=${encodeURIComponent(n)}`,n}function Ys(i,e,t){let[n,s,r]=s0[i](e);ma=[i,e,t];let a=ue("#panel");ue("#pT").textContent=ze(n);let o=ue("#pB");if(o.innerHTML=s,Ma("#panel"),o.scrollTop=0,i==="contact"&&(ue("#brief").addEventListener("input",Ol),ue("#brief").addEventListener("submit",l=>l.preventDefault()),Ol()),t!=null){let l=ue("#it"+t);l&&(l.classList.add("hit"),l.scrollIntoView({block:"center"}))}o.querySelectorAll("video[data-auto]").forEach(l=>{ya||l.play().catch(()=>{})}),o.onclick=l=>{let c=l.target.closest("button");if(!c)return;let h=c.dataset;if(h.ep!=null)Wl(r.eps.list,+h.ep);else if(h.dk!=null)r0(r.deck,+h.dk,ze(r.title),r.gs);else if(h.film!=null)Wl(Li,+h.film);else if(h.p)vs("#panel"),xs(9),Ys(h.p);else if(h.go)vs("#panel"),xs(+h.go);else if("copy"in h){let u=Ol(),f=()=>{c.textContent=ge("copied"),setTimeout(()=>{c.textContent=ge("oCopy")},2e3)};(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(f,()=>{let p=document.createRange();p.selectNodeContents(ue("#bOut"));let g=getSelection();g.removeAllRanges(),g.addRange(p),c.textContent=ge("copyFail")})}}}var sn=[],qn=0,Zs="v";function Wl(i,e){sn=i,qn=e,Zs="v",js()}function r0(i,e,t,n){sn=i.map(s=>({full:s,title:t})),sn.gs=n,qn=e,Zs="i",js()}function js(){let i=sn[qn],e=ue("#vS");if(e.innerHTML="",Zs==="v"){let t=document.createElement("video");t.controls=!0,t.playsInline=!0,t.autoplay=!0,t.src=i.src,t.poster=i.poster,e.append(t),t.play().catch(()=>{}),t.onended=()=>{qn+1<sn.length&&i.n&&(qn++,js())}}else{let t=document.createElement("img");t.src=i.full,t.alt=ze(i.title),e.append(t)}ue("#vC").textContent=i.client?ze(i.client):"",ue("#vT").textContent=ze(i.title),ue("#vL").textContent=i.line?ze(i.line):"",ue("#vN").textContent=sn.length>1?`${qn+1} / ${sn.length}`:"",ue("#vP").hidden=ue("#vX").hidden=sn.length<2,ue("#vG").hidden=!(Zs==="i"&&sn.gs),sn.gs&&(ue("#vG").href=sn.gs,ue("#vG").textContent=ge("dkGs")),Ma("#view")}var ga=i=>{qn=(qn+i+sn.length)%sn.length,js()},hi=[];function Ma(i){let e=ue(i);e.open||(hi.length||(ca=document.activeElement),e.showModal(),hi.push(i),Fh(220)),Ue&&(Ue.stopVideos(),Ue.pause(!0))}function vs(i){let e=ue(i);e.open&&e.close()}["#panel","#view","#map"].forEach(i=>{let e=ue(i);e.addEventListener("close",()=>{let t=hi.indexOf(i);t>=0&&hi.splice(t,1),i==="#view"&&(ue("#vS").innerHTML=""),i==="#panel"&&(ma=null,ue("#pB").innerHTML=""),hi.length||(Ue&&(Ue.pause(!1),Ue.resumeVideos()),ca&&ca.focus&&ca.focus({preventScroll:!0}))}),e.addEventListener("click",t=>{t.target===e&&vs(i)}),e.querySelector(".x").onclick=()=>vs(i)});ue("#vP").onclick=()=>ga(-1);ue("#vX").onclick=()=>ga(1);function Js(i){if(i)if(i.kind==="film"){let e=Li.includes(i)?Li:ha.includes(i)?ha:[i];Wl(e,e.indexOf(i))}else i.kind==="still"?(sn=ua,qn=i.i,Zs="i",js()):i.kind==="series"?Ys("series",i.id):Ys(i.panel,null,i.i)}function xs(i){let e=bt[i];if(!Ue)return;Math.abs(e.s-Ue.S.s)>40&&(document.body.classList.remove("cut"),document.body.offsetWidth,document.body.classList.add("cut"),Oh()),Ue.go(e.s)}var vt=null,li=null,Ks=!1,Bl=0;function Nh(i){if(Ks=i,ue("#snd").setAttribute("aria-pressed",i),i&&!vt){vt=new(window.AudioContext||window.webkitAudioContext),li=vt.createGain(),li.gain.value=0,li.connect(vt.destination);let e=vt.createBuffer(1,vt.sampleRate*3,vt.sampleRate),t=e.getChannelData(0),n=0;for(let l=0;l<t.length;l++){let c=Math.random()*2-1;n=.97*n+.03*c,t[l]=c*.35+n*2.2}let s=vt.createBufferSource();s.buffer=e,s.loop=!0;let r=vt.createBiquadFilter();r.type="highpass",r.frequency.value=700;let a=vt.createBiquadFilter();a.type="lowpass",a.frequency.value=6500;let o=vt.createGain();o.gain.value=.11,s.connect(r).connect(a).connect(o).connect(li),s.start(),[[55,"sawtooth",.035],[55.35,"sawtooth",.035],[82.4,"triangle",.05],[110.2,"sine",.04]].forEach(([l,c,h],u)=>{let f=vt.createOscillator();f.type=c,f.frequency.value=l;let p=vt.createGain();p.gain.value=h;let g=vt.createBiquadFilter();g.type="lowpass",g.frequency.value=240;let v=vt.createOscillator();v.frequency.value=.05+u*.021;let m=vt.createGain();m.gain.value=110,v.connect(m).connect(g.frequency),v.start(),f.connect(g).connect(p).connect(li),f.start()})}vt&&(vt.resume(),li.gain.cancelScheduledValues(vt.currentTime),li.gain.linearRampToValueAtTime(i?.8:0,vt.currentTime+.6))}function _a(i,e,t,n="square"){if(!Ks||!vt)return;let s=vt.createOscillator(),r=vt.createGain();s.type=n,s.frequency.value=i,r.gain.setValueAtTime(t,vt.currentTime),r.gain.exponentialRampToValueAtTime(1e-4,vt.currentTime+e),s.connect(r).connect(li),s.start(),s.stop(vt.currentTime+e)}var Fh=(i=640)=>_a(i+Math.random()*60,.05,.018),Oh=()=>{_a(90,.35,.09,"sawtooth"),_a(1800,.12,.03)},a0=()=>_a(68+Math.random()*14,.09,.13,"sine"),o0=Ln||(navigator.hardwareConcurrency||8)<=4&&!/[?&]hq/.test(location.search);function l0(i,e){let t=ue("#scan");if(!i||!e){t.classList.remove("on");return}t.classList.add("on");let n=10,s=Math.max(6,e.x-n),r=Math.max(6,e.y-n),a=Math.min(innerWidth-s-6,e.w+n*2),o=Math.min(innerHeight-r-6,e.h+n*2);t.style.transform=`translate(${s}px,${r}px)`,t.style.width=a+"px",t.style.height=o+"px",(t._it!==i||t._l!==Ht)&&(t._it=i,t._l=Ht,ue("#scT").textContent=ze(i.title),ue("#scC").textContent=ze(i.client)),t.classList.toggle("below",r<74)}var Ih=0,Lh=null;function c0(){try{Ue=Ah(ue("#gl"),{base:"",low:o0,reduce:ya,saveData:jg,lang:Ht,sentence:Dh,start:0,adapt:!/[?&]hq/.test(location.search),items:{dist:bt,films:Li,reels:ha,stills:ua,series:da,services:kl,steps:zl,packs:Hl,fixer:la,contact:Vl},onProgress:(i,e)=>{ue("#bar").style.transform=`scaleX(${i/e})`,i>=e&&h0()},onHover:l0,onTick(i,e,t){ue("#here").style.insetInlineStart=e0(i).toFixed(2)+"%",Bl+=Math.abs(e)*t,Bl>1.35&&(Bl=0,a0());let n=0;if(bt.forEach((s,r)=>{i>=s.s-3&&(n=r)}),n!==fa&&document.body.classList.contains("in")&&pa(n),Ih%5===0&&!Ln&&Bh(),++Ih%9===0){Ln&&!hi.length&&(Lh=Ue.ahead(),Ue.hover(Lh));let s=ue("#scan").classList.contains("on")?ue("#scan")._it:null,r=["fixer","workshop","line","contracts","contact"].includes(bt[n].id)?bt[n].id:null,a=ue("#use");a.hidden=!(r||Ln&&s),a.hidden||(a._a=Ln&&s?()=>Js(s):()=>Ys(r),ue("#useT").textContent=Ln&&s&&s!==la?(s.kind==="film"?bn("play"):bn("open"))+": "+ze(s.title):n===1?bn("talk"):bn("open")+": "+ze(bt[n].name))}}})}catch(i){console.error(i),document.body.classList.add("nogl"),ue("#msg").textContent=bn("nogl");return}window.__city={world:Ue,travel:xs,act:Js,SERIES:da,FILMS:Li,items:{fixer:la,workshop:kl[0],line:zl[0],contracts:Hl[0],contact:Vl,still:ua[3]}}}var Xl=!1;function h0(){if(Xl)return;Xl=!0,document.body.classList.add("ready"),ue("#go").disabled=ue("#goS").disabled=!1;let i=+(/[?&]at=(\d+)/.exec(location.search)||[])[1];isNaN(i)||(ba(!1),Ue.S.s=i)}function ba(i){ci=ue("#sent").value.trim(),xa.set("sentence",ci),Ue.redraw(),i&&Nh(!0),document.body.classList.add("in"),ue("#start").setAttribute("inert",""),ue("#hud").removeAttribute("inert"),Ue.start(),Ue.G.glitch=ya?0:1,Oh(),ue("#gl").focus({preventScroll:!0}),setTimeout(()=>document.body.classList.add("hint"),1200),setTimeout(()=>document.body.classList.remove("hint"),9e3)}ue("#go").onclick=()=>ba(!1);ue("#goS").onclick=()=>ba(!0);ue("#startF").addEventListener("submit",i=>{i.preventDefault(),Xl&&ba(!1)});ue("#rollB").onclick=()=>{_s=(_s+1)%Ie.PROMPTS.en.length,ue("#sent").value="",ue("#sent").placeholder=Ie.PROMPTS[Ht][_s]};ue("#lang").onclick=ue("#lang2").onclick=Qg;ue("#snd").onclick=()=>Nh(!Ks);ue("#mapB").onclick=()=>Ma("#map");ue("#use").onclick=()=>ue("#use")._a&&ue("#use")._a();ue("#rail").addEventListener("click",i=>{let e=i.target.closest("button");e&&xs(+e.dataset.i)});var Qs=()=>document.body.classList.contains("in")&&!hi.length;addEventListener("wheel",i=>{!Qs()||!Ue||(Ue.S.to=null,Ue.S.v+=Math.max(-140,Math.min(140,i.deltaY))*.02,document.body.classList.remove("hint"))},{passive:!0});addEventListener("keydown",i=>{if(!Qs()||/INPUT|TEXTAREA|SELECT/.test(i.target.tagName))return;let e=i.code;if(e==="KeyW"||e==="ArrowUp")Ue.S.walk=1,Ue.S.to=null,i.preventDefault();else if(e==="KeyS"||e==="ArrowDown")Ue.S.walk=-1,Ue.S.to=null,i.preventDefault();else if(e==="KeyA")Ue.S.ty=.7;else if(e==="KeyD")Ue.S.ty=-.7;else if(e.startsWith("Shift"))Ue.S.run=!0;else if(e==="KeyM")Ma("#map");else if(e==="KeyE"){let t=ue("#scan");t.classList.contains("on")?Js(t._it):ue("#use").hidden||ue("#use").click()}else/^Digit\d$/.test(e)&&xs((+e.slice(5)+9)%10)});addEventListener("keyup",i=>{if(!Ue)return;let e=i.code;/KeyW|KeyS|ArrowUp|ArrowDown/.test(e)&&(Ue.S.walk=0),/KeyA|KeyD/.test(e)&&(Ue.S.ty=0),e.startsWith("Shift")&&(Ue.S.run=!1)});document.addEventListener("keydown",i=>{if(ue("#view").open){let e=Ht==="ar"?-1:1;i.key==="ArrowRight"&&ga(e),i.key==="ArrowLeft"&&ga(-e)}});var ys=ue("#gl"),rn=null,va=null;function Bh(){if(!va||!Qs())return;let i=Ue.pick(...va);Ue.hover(i),ys.style.cursor=i?"pointer":""}ys.addEventListener("pointerleave",()=>{va=null,Ue&&!Ln&&Ue.hover(null)});ys.addEventListener("pointerdown",i=>{rn={x:i.clientX,y:i.clientY,lx:i.clientX,ly:i.clientY,m:0,t:performance.now()},i.pointerType!=="mouse"&&ys.setPointerCapture(i.pointerId)});ys.addEventListener("pointermove",i=>{if(!(!Ue||!Qs())){if(i.pointerType==="mouse")Ue.S.ty=-(i.clientX/innerWidth-.5)*.62,Ue.S.tp=-(i.clientY/innerHeight-.5)*.3,va=[i.clientX,i.clientY],Bh();else if(rn){let e=rn.ly-i.clientY,t=i.clientX-rn.lx;rn.m+=Math.abs(t)+Math.abs(e),Ue.S.to=null,Ue.S.v=Math.max(-9,Math.min(9,Ue.S.v+e*.05)),Ue.S.ty=Math.max(-.8,Math.min(.8,Ue.S.ty+t*.0035)),rn.lx=i.clientX,rn.ly=i.clientY,document.body.classList.remove("hint")}}});ys.addEventListener("pointerup",i=>{if(!Ue||!rn||!Qs()){rn=null;return}if(Math.hypot(i.clientX-rn.x,i.clientY-rn.y)<9&&rn.m<24){let e=Ue.pick(i.clientX,i.clientY);e&&Js(e.userData.it)}i.pointerType!=="mouse"&&setTimeout(()=>{rn||(Ue.S.ty*=.35)},500),rn=null});var kh=ue("#walk");["pointerdown"].forEach(i=>kh.addEventListener(i,e=>{e.preventDefault(),Ue&&(Ue.S.walk=1,Ue.S.to=null,document.body.classList.remove("hint"))}));["pointerup","pointercancel","pointerleave"].forEach(i=>kh.addEventListener(i,()=>{Ue&&(Ue.S.walk=0)}));document.addEventListener("visibilitychange",()=>{Ue&&(document.hidden?(Ue.stopVideos(),vt&&Ks&&vt.suspend()):hi.length||(Ue.resumeVideos(),vt&&Ks&&vt.resume()))});Ln&&document.body.classList.add("touch");Uh();Promise.race([Promise.all(['700 80px "Chakra Petch"','700 80px "Changa"'].map(i=>document.fonts.load(i,i.includes("Changa")?"\u062E\u0648\u0631":"Khor"))),new Promise(i=>setTimeout(i,3500))]).then(c0);})();
