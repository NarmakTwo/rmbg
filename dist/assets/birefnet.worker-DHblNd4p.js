/*!
 * ONNX Runtime Web v1.31.1
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Licensed under the MIT License.
 */var Xw=Object.create,fi=Object.defineProperty,Zw=Object.getOwnPropertyDescriptor,Jw=Object.getOwnPropertyNames,Qw=Object.getPrototypeOf,Yw=Object.prototype.hasOwnProperty,us=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),I=(e,t,r)=>()=>{if(r)throw r[0];try{return e&&(t=e(e=0)),t}catch(a){throw r=[a],a}},H=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(r){throw t=0,r}},Rn=(e,t)=>{for(var r in t)fi(e,r,{get:t[r],enumerable:!0})},cf=(e,t,r,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Jw(t))!Yw.call(e,l)&&l!==r&&fi(e,l,{get:()=>t[l],enumerable:!(a=Zw(t,l))||a.enumerable});return e},ee=(e,t,r)=>(r=e!=null?Xw(Qw(e)):{},cf(!e||!e.__esModule?fi(r,"default",{value:e,enumerable:!0}):r,e)),Or=e=>cf(fi({},"__esModule",{value:!0}),e),Tn,_t,Ii,fn,Si,hf,ff,ga=I(()=>{"use strict";Tn=new Map,_t=[],Ii=new WeakMap,fn=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let a=Tn.get(e);if(a===void 0)Tn.set(e,{backend:t,priority:r});else{if(a.priority>r)return;if(a.priority===r&&a.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let l=_t.indexOf(e);l!==-1&&_t.splice(l,1);for(let u=0;u<_t.length;u++)if(Tn.get(_t[u]).priority<=r){_t.splice(u,0,e);return}_t.push(e)}return}throw new TypeError("not a valid backend")},Si=async e=>{let t=Tn.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{if(!r){let a=t.backend,l=Ii.get(a);t.initPromise=l?l.then(async()=>a.init(e),async()=>a.init(e)):a.init(e),Ii.set(a,t.initPromise)}return await t.initPromise,t.initialized=!0,t.backend}catch(a){return r||(t.error=`${a}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},hf=async e=>{let t=e.executionProviders||[],r=t.map(o=>typeof o=="string"?o:o.name),a=r.length===0?_t:r,l,u=[],p=new Set;for(let o of a){let n=await Si(o);typeof n=="string"?u.push({name:o,err:n}):(l||(l=n),l===n&&p.add(o))}if(!l)throw new Error(`no available backend found. ERR: ${u.map(o=>`[${o.name}] ${o.err}`).join(", ")}`);for(let{name:o,err:n}of u)r.includes(o)&&console.warn(`removing requested execution provider "${o}" from session options because it is not available: ${n}`);let d=t.filter(o=>p.has(typeof o=="string"?o:o.name));return[l,new Proxy(e,{get:(o,n)=>n==="executionProviders"?d:Reflect.get(o,n)})]},ff=async()=>{let e=[];for(let r of _t){if(typeof Tn.get(r).backend.createLoraAdapterHandler!="function")continue;let a=await Si(r);if(typeof a!="string")return a;e.push({name:r,err:a})}let t=e.length===0?"":` ERR: ${e.map(r=>`[${r.name}] ${r.err}`).join(", ")}`;throw new Error(`no available backend supports LoRA adapters.${t}`)}}),ev=I(()=>{"use strict";ga()}),gf,tv=I(()=>{"use strict";gf="1.31.1"}),Oi,ke,mf=I(()=>{"use strict";tv(),Oi="warning",ke={wasm:{},webgl:{},webgpu:{},versions:{common:gf},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);Oi=e}},get logLevel(){return Oi}},Object.defineProperty(ke,"logLevel",{enumerable:!0})}),Z,nv=I(()=>{"use strict";mf(),Z=ke}),ti,Ei,nt,Ke,gn,mn,ma=I(()=>{"use strict";mf(),ti=(e,t)=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.timeStamp(`${e}::ORT::${t}`)},Ei=(e,t)=>{var l;let r=((l=new Error().stack)==null?void 0:l.split(/\r\n|\r|\n/g))||[],a=!1;for(let u=0;u<r.length;u++){if(a&&!r[u].includes("TRACE_FUNC")){let p=`FUNC_${e}::${r[u].trim().split(" ")[1]}`;t&&(p+=`::${t}`),ti("CPU",p);return}r[u].includes("TRACE_FUNC")&&(a=!0)}},nt=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||Ei("BEGIN",e)},Ke=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||Ei("END",e)},gn=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.time(`ORT::${e}`)},mn=e=>{(typeof ke.trace>"u"?!ke.wasm.trace:!ke.trace)||console.timeEnd(`ORT::${e}`)}}),ba,bf=I(()=>{"use strict";ga(),ma(),ba=class yf{constructor(t,r){this.backend=t,this.handler=r}static async create(t){if(nt(),typeof t!="string"&&!(t instanceof Uint8Array))throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let r=await ff(),a=await r.createLoraAdapterHandler(t);return Ke(),new yf(r,a)}async release(){return this.handler.dispose()}}}),_f,wf,rv=I(()=>{"use strict";_f=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let a=r.getContext("2d");if(a!=null){let l,u;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(l=e.dims[2],u=e.dims[3]):(l=e.dims[3],u=e.dims[2]);let p=(t==null?void 0:t.format)!==void 0?t.format:"RGB",d=t==null?void 0:t.norm,o,n;d===void 0||d.mean===void 0?o=[255,255,255,255]:typeof d.mean=="number"?o=[d.mean,d.mean,d.mean,d.mean]:(o=[d.mean[0],d.mean[1],d.mean[2],0],d.mean[3]!==void 0&&(o[3]=d.mean[3])),d===void 0||d.bias===void 0?n=[0,0,0,0]:typeof d.bias=="number"?n=[d.bias,d.bias,d.bias,d.bias]:(n=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(n[3]=d.bias[3]));let i=u*l,s=0,c=i,h=i*2,f=-1;p==="RGBA"?(s=0,c=i,h=i*2,f=i*3):p==="RGB"?(s=0,c=i,h=i*2):p==="RBG"&&(s=0,h=i,c=i*2);for(let g=0;g<u;g++)for(let y=0;y<l;y++){let b=(e.data[s++]-n[0])*o[0],m=(e.data[c++]-n[1])*o[1],_=(e.data[h++]-n[2])*o[2],v=f===-1?255:(e.data[f++]-n[3])*o[3];a.fillStyle="rgba("+b+","+m+","+_+","+v+")",a.fillRect(y,g,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},wf=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),a;if(r!=null){let l,u,p;(t==null?void 0:t.tensorLayout)!==void 0&&t.tensorLayout==="NHWC"?(l=e.dims[2],u=e.dims[1],p=e.dims[3]):(l=e.dims[3],u=e.dims[2],p=e.dims[1]);let d=t!==void 0&&t.format!==void 0?t.format:"RGB",o=t==null?void 0:t.norm,n,i;o===void 0||o.mean===void 0?n=[255,255,255,255]:typeof o.mean=="number"?n=[o.mean,o.mean,o.mean,o.mean]:(n=[o.mean[0],o.mean[1],o.mean[2],255],o.mean[3]!==void 0&&(n[3]=o.mean[3])),o===void 0||o.bias===void 0?i=[0,0,0,0]:typeof o.bias=="number"?i=[o.bias,o.bias,o.bias,o.bias]:(i=[o.bias[0],o.bias[1],o.bias[2],0],o.bias[3]!==void 0&&(i[3]=o.bias[3]));let s=u*l;if(t!==void 0&&(t.format!==void 0&&p===4&&t.format!=="RGBA"||p===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let c=4,h=0,f=1,g=2,y=3,b=0,m=s,_=s*2,v=-1;d==="RGBA"?(b=0,m=s,_=s*2,v=s*3):d==="RGB"?(b=0,m=s,_=s*2):d==="RBG"&&(b=0,_=s,m=s*2),a=r.createImageData(l,u);for(let x=0;x<u*l;h+=c,f+=c,g+=c,y+=c,x++)a.data[h]=(e.data[b++]-i[0])*n[0],a.data[f]=(e.data[m++]-i[1])*n[1],a.data[g]=(e.data[_++]-i[2])*n[2],a.data[y]=v===-1?255:(e.data[v++]-i[3])*n[3]}else throw new Error("Can not access image data");return a}}),Dr,vf,xf,$f,Tf,If,iv=I(()=>{"use strict";ya(),Dr=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:a}=t,l=t.norm??{mean:255,bias:0},u,p;typeof l.mean=="number"?u=[l.mean,l.mean,l.mean,l.mean]:u=[l.mean[0],l.mean[1],l.mean[2],l.mean[3]??255],typeof l.bias=="number"?p=[l.bias,l.bias,l.bias,l.bias]:p=[l.bias[0],l.bias[1],l.bias[2],l.bias[3]??0];let d=t.format!==void 0?t.format:"RGBA",o=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",n=r*a,i=o==="RGBA"?new Float32Array(n*4):new Float32Array(n*3),s=4,c=0,h=1,f=2,g=3,y=0,b=n,m=n*2,_=-1;d==="RGB"&&(s=3,c=0,h=1,f=2,g=-1),o==="RGBA"?_=n*3:o==="RBG"?(y=0,m=n,b=n*2):o==="BGR"&&(m=0,b=n,y=n*2);for(let v=0;v<n;v++,c+=s,f+=s,h+=s,g+=s)i[y++]=(e[c]+p[0])/u[0],i[b++]=(e[h]+p[1])/u[1],i[m++]=(e[f]+p[2])/u[2],_!==-1&&g!==-1&&(i[_++]=(e[g]+p[3])/u[3]);return o==="RGBA"?new He("float32",i,[1,4,r,a]):new He("float32",i,[1,3,r,a])},vf=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,a=typeof ImageData<"u"&&e instanceof ImageData,l=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,u=typeof e=="string",p,d=t??{},o=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},n=i=>typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||i instanceof OffscreenCanvas?i.getContext("2d"):null;if(r){let i=o();i.width=e.width,i.height=e.height;let s=n(i);if(s!=null){let c=e.height,h=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(c=t.resizedHeight,h=t.resizedWidth),t!==void 0){if(d=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");d.tensorFormat="RGBA",d.height=c,d.width=h}else d.tensorFormat="RGBA",d.height=c,d.width=h;s.drawImage(e,0,0),p=s.getImageData(0,0,h,c).data}else throw new Error("Can not access image data")}else if(a){let i,s;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(i=t.resizedHeight,s=t.resizedWidth):(i=e.height,s=e.width),t!==void 0&&(d=t),d.format="RGBA",d.height=i,d.width=s,t!==void 0){let c=o();c.width=s,c.height=i;let h=n(c);if(h!=null)h.putImageData(e,0,0),p=h.getImageData(0,0,s,i).data;else throw new Error("Can not access image data")}else p=e.data}else if(l){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let i=o();i.width=e.width,i.height=e.height;let s=n(i);if(s!=null){let c=e.height,h=e.width;return s.drawImage(e,0,0,h,c),p=s.getImageData(0,0,h,c).data,d.height=c,d.width=h,Dr(p,d)}else throw new Error("Can not access image data")}else{if(u)return new Promise((i,s)=>{let c=o(),h=n(c);if(!e||!h)return s();let f=new Image;f.crossOrigin="Anonymous",f.src=e,f.onload=()=>{c.width=f.width,c.height=f.height,h.drawImage(f,0,0,c.width,c.height);let g=h.getImageData(0,0,c.width,c.height);d.height=c.height,d.width=c.width,i(Dr(g.data,d))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(p!==void 0)return Dr(p,d);throw new Error("Input data provided is not supported - aborted tensor creation")},xf=(e,t)=>{let{width:r,height:a,download:l,dispose:u}=t,p=[1,a,r,4];return new He({location:"texture",type:"float32",texture:e,dims:p,download:l,dispose:u})},$f=(e,t)=>{let{dataType:r,dims:a,download:l,dispose:u}=t;return new He({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:a,download:l,dispose:u})},Tf=(e,t)=>{let{dataType:r,dims:a,download:l,dispose:u}=t;return new He({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:a,download:l,dispose:u})},If=(e,t,r)=>new He({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),ln,or,Pi,Sf,ov=I(()=>{"use strict";ln=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),or=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),Pi=!1,Sf=()=>{if(!Pi){Pi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=globalThis.Float16Array,a=typeof r<"u"&&r.from;e&&(ln.set("int64",BigInt64Array),or.set(BigInt64Array,"int64")),t&&(ln.set("uint64",BigUint64Array),or.set(BigUint64Array,"uint64")),a?(ln.set("float16",r),or.set(r,"float16")):ln.set("float16",Uint16Array)}}}),Of,Ef,sv=I(()=>{"use strict";ya(),Of=e=>{let t=1;for(let r=0;r<e.length;r++){let a=e[r];if(typeof a!="number"||!Number.isSafeInteger(a))throw new TypeError(`dims[${r}] must be an integer, got: ${a}`);if(a<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${a}`);t*=a}return t},Ef=(e,t)=>{switch(e.location){case"cpu":return new He(e.type,e.data,t);case"cpu-pinned":return new He({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new He({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new He({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new He({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),He,ya=I(()=>{"use strict";rv(),iv(),ov(),sv(),He=class{constructor(e,t,r){Sf();let a,l;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,a=e.type,l=e.dims,e.location){case"cpu-pinned":{let p=ln.get(a);if(!p)throw new TypeError(`unsupported type "${a}" to create tensor from pinned buffer`);if(!(e.data instanceof p))throw new TypeError(`buffer should be of type ${p.name}`);this.cpuData=e.data;break}case"texture":{if(a!=="float32")throw new TypeError(`unsupported type "${a}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(a!=="float32"&&a!=="float16"&&a!=="int32"&&a!=="int64"&&a!=="uint32"&&a!=="uint64"&&a!=="int8"&&a!=="uint8"&&a!=="bool"&&a!=="uint4"&&a!=="int4")throw new TypeError(`unsupported type "${a}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let p,d;if(typeof e=="string")if(a=e,d=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");p=t}else{let o=ln.get(e);if(o===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&o===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${o.name} as data.`);e==="uint64"||e==="int64"?p=o.from(t,BigInt):p=o.from(t)}else if(t instanceof o)p=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")p=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else if(e==="float16"&&t instanceof Uint16Array&&o!==Uint16Array)p=new globalThis.Float16Array(t.buffer,t.byteOffset,t.length);else throw new TypeError(`A ${a} tensor's data must be type of ${o}`)}else if(d=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let o=typeof e[0];if(o==="string")a="string",p=e;else if(o==="boolean")a="bool",p=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${o}.`)}else if(e instanceof Uint8ClampedArray)a="uint8",p=Uint8Array.from(e);else{let o=or.get(e.constructor);if(o===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);a=o,p=e}if(d===void 0)d=[p.length];else if(!Array.isArray(d))throw new TypeError("A tensor's dims must be a number array");l=d,this.cpuData=p,this.dataLocation="cpu"}let u=Of(l);if(this.cpuData&&u!==this.cpuData.length&&!((a==="uint4"||a==="int4")&&Math.ceil(u/2)===this.cpuData.length))throw new Error(`Tensor's size(${u}) does not match data length(${this.cpuData.length}).`);this.type=a,this.dims=l,this.size=u}static async fromImage(e,t){return vf(e,t)}static fromTexture(e,t){return xf(e,t)}static fromGpuBuffer(e,t){return $f(e,t)}static fromMLTensor(e,t){return Tf(e,t)}static fromPinnedBuffer(e,t,r){return If(e,t,r)}toDataURL(e){return _f(this,e)}toImageData(e){return wf(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Ef(this,e)}}}),tt,Pf=I(()=>{"use strict";ya(),tt=He}),kf,av=I(()=>{"use strict";ga(),bf(),Pf(),ma(),kf=class Af{constructor(t,r){this.handler=t,this.backend=r}async run(t,r,a){nt(),gn("InferenceSession.run");let l={},u={};if(typeof t!="object"||t===null||t instanceof tt||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let p=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof tt)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");p=!1;for(let i of r){if(typeof i!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(i)===-1)throw new RangeError(`'fetches' contains invalid output name: ${i}.`);l[i]=null}if(typeof a=="object"&&a!==null)u=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else{let i=!1,s=Object.getOwnPropertyNames(r);for(let c of this.outputNames)if(s.indexOf(c)!==-1){let h=r[c];(h===null||h instanceof tt)&&(i=!0,p=!1,l[c]=h)}if(i){if(typeof a=="object"&&a!==null)u=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else u=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let i of this.inputNames)if(typeof t[i]>"u")throw new Error(`input '${i}' is missing in 'feeds'.`);if(p)for(let i of this.outputNames)l[i]=null;let d;if(u.activeLoraAdapters!==void 0){if(!Array.isArray(u.activeLoraAdapters))throw new TypeError("'activeLoraAdapters' must be an array.");d=u.activeLoraAdapters.map(i=>{if(!(i instanceof ba))throw new TypeError("'activeLoraAdapters' must be an array of LoraAdapter objects.");if(i.backend!==this.backend)throw new Error("LoRA adapter was created by a different backend than the session.");return i.handler})}let o=await this.handler.run(t,l,u,d),n={};for(let i in o)if(Object.hasOwnProperty.call(o,i)){let s=o[i];s instanceof tt?n[i]=s:n[i]=new tt(s.type,s.data,s.dims)}return mn("InferenceSession.run"),Ke(),n}async release(){return this.handler.dispose()}static async create(t,r,a,l){nt(),gn("InferenceSession.create");let u,p={};if(typeof t=="string"){if(u=t,typeof r=="object"&&r!==null)p=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(u=t,typeof r=="object"&&r!==null)p=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let i=t,s=0,c=t.byteLength;if(typeof r=="object"&&r!==null)p=r;else if(typeof r=="number"){if(s=r,!Number.isSafeInteger(s))throw new RangeError("'byteOffset' must be an integer.");if(s<0||s>=i.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${i.byteLength}).`);if(c=t.byteLength-s,typeof a=="number"){if(c=a,!Number.isSafeInteger(c))throw new RangeError("'byteLength' must be an integer.");if(c<=0||s+c>i.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${i.byteLength-s}].`);if(typeof l=="object"&&l!==null)p=l;else if(typeof l<"u")throw new TypeError("'options' must be an object.")}else if(typeof a<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");u=new Uint8Array(i,s,c)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[d,o]=await hf(p),n=await d.createInferenceSessionHandler(u,o);return mn("InferenceSession.create"),Ke(),new Af(n,d)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}get inputMetadata(){return this.handler.inputMetadata}get outputMetadata(){return this.handler.outputMetadata}}}),ni,uv=I(()=>{"use strict";av(),ni=kf}),Df,lv=I(()=>{"use strict";bf(),Df=ba}),dv=I(()=>{"use strict"}),pv=I(()=>{"use strict"}),cv=I(()=>{"use strict"}),hv=I(()=>{"use strict"}),fv={};Rn(fv,{InferenceSession:()=>ni,LoraAdapter:()=>Df,TRACE:()=>ti,TRACE_EVENT_BEGIN:()=>gn,TRACE_EVENT_END:()=>mn,TRACE_FUNC_BEGIN:()=>nt,TRACE_FUNC_END:()=>Ke,Tensor:()=>tt,env:()=>Z,registerBackend:()=>fn});var Ne=I(()=>{"use strict";ev(),nv(),uv(),lv(),Pf(),dv(),pv(),ma(),cv(),hv()});function dn(e,t,r,a){if(t===void 0)return gv(e);if(r===void 0)zr(e,t);else if(typeof r=="number"&&a===void 0)zr(e,t);else if(typeof r=="string"&&a===void 0)zr(e,r,1,t);else if(typeof r=="string"&&typeof a=="number")zr(e,r,a,t);else throw new TypeError("input is valid")}function gv(e){return{verbose:dn.verbose.bind(null,e),info:dn.info.bind(null,e),warning:dn.warning.bind(null,e),error:dn.error.bind(null,e),fatal:dn.fatal.bind(null,e)}}function zr(e,t,r,a){let l=An[a||""]||An[""];ls[e]<ls[l.minimalSeverity]||(l.logDateTime&&(t=`${new Date().toISOString()}|${t}`),l.logSourceLocation,zf[l.provider].log(e,t,a))}var au,uu,ls,zf,ki,An,Te,Ai,Di,Nf,Vn,pt=I(()=>{"use strict";au=class{log(e,t,r){}},uu=class{log(e,t,r){console.log(`${this.color(e)} ${r?"\x1B[35m"+r+"\x1B[0m ":""}${t}`)}color(e){switch(e){case"verbose":return"\x1B[34;40mv\x1B[0m";case"info":return"\x1B[32mi\x1B[0m";case"warning":return"\x1B[30;43mw\x1B[0m";case"error":return"\x1B[31;40me\x1B[0m";case"fatal":return"\x1B[101mf\x1B[0m";default:throw new Error(`unsupported severity: ${e}`)}}},ls={verbose:1e3,info:2e3,warning:4e3,error:5e3,fatal:6e3},zf={none:new au,console:new uu},ki={provider:"console",minimalSeverity:"warning",logDateTime:!0,logSourceLocation:!1},An={"":ki},(e=>{function t(n,i){e("verbose",n,i)}e.verbose=t;function r(n,i){e("info",n,i)}e.info=r;function a(n,i){e("warning",n,i)}e.warning=a;function l(n,i){e("error",n,i)}e.error=l;function u(n,i){e("fatal",n,i)}e.fatal=u;function p(n){An={},d("",n||{})}e.reset=p;function d(n,i){if(n==="*")p(i);else{let s=An[n]||ki;An[n]={provider:i.provider||s.provider,minimalSeverity:i.minimalSeverity||s.minimalSeverity,logDateTime:i.logDateTime===void 0?s.logDateTime:i.logDateTime,logSourceLocation:i.logSourceLocation===void 0?s.logSourceLocation:i.logSourceLocation}}}e.set=d;function o(n){let i={};n.logLevel&&(i.minimalSeverity=n.logLevel),d("",i)}e.setWithEnv=o})(dn||(dn={})),Te=dn,Ai=class{constructor(e,t,r,a,l,u){this.category=e,this.name=t,this.startTime=r,this.endCallback=a,this.timer=l,this.ctx=u}async end(){return this.endCallback(this)}async checkTimer(){if(this.ctx===void 0||this.timer===void 0)throw new Error("No webgl timer found");return this.ctx.endTimer(),this.ctx.waitForQueryAndGetTime(this.timer)}},Di=class{constructor(e,t,r,a){this.category=e,this.name=t,this.startTime=r,this.endTime=a}},Nf=class{constructor(e,t,r){this._started=!1,this._flushPointer=0,this._started=!1,this._maxNumberEvents=e===void 0?1e4:e,this._flushBatchSize=t===void 0?10:t,this._flushIntervalInMilliseconds=r===void 0?5e3:r}static create(e){return e===void 0?new this:new this(e.maxNumberEvents,e.flushBatchSize,e.flushIntervalInMilliseconds)}start(){this._started=!0,this._timingEvents=[],this._flushTime=Vn(),this._flushPointer=0}stop(){for(this._started=!1;this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer])}event(e,t,r,a){let l=this._started?this.begin(e,t,a):void 0,u=!1,p=r();if(p&&typeof p.then=="function")return u=!0,new Promise((d,o)=>{p.then(async n=>{l&&await l.end(),d(n)},async n=>{l&&await l.end(),o(n)})});if(!u&&l){let d=l.end();if(d&&typeof d.then=="function")return new Promise((o,n)=>{d.then(()=>{o(p)},i=>{n(i)})})}return p}begin(e,t,r){if(!this._started)throw new Error("profiler is not started yet");if(r===void 0){let a=Vn();return this.flush(a),new Ai(e,t,a,l=>this.endSync(l))}else{let a=r.beginTimer();return new Ai(e,t,0,async l=>this.end(l),a,r)}}async end(e){let t=await e.checkTimer();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Di(e.category,e.name,e.startTime,t)),this.flush(t))}endSync(e){let t=Vn();this._timingEvents.length<this._maxNumberEvents&&(this._timingEvents.push(new Di(e.category,e.name,e.startTime,t)),this.flush(t))}logOneEvent(e){Te.verbose(`Profiler.${e.category}`,`${(e.endTime-e.startTime).toFixed(2)}ms on event '${e.name}' at ${e.endTime.toFixed(2)}`)}flush(e){if(this._timingEvents.length-this._flushPointer>=this._flushBatchSize||e-this._flushTime>=this._flushIntervalInMilliseconds){for(let t=this._flushPointer;this._flushPointer<t+this._flushBatchSize&&this._flushPointer<this._timingEvents.length;this._flushPointer++)this.logOneEvent(this._timingEvents[this._flushPointer]);this._flushTime=Vn()}}get started(){return this._started}},Vn=typeof performance<"u"&&performance.now?()=>performance.now():Date.now});function mv(e,t,r){for(let a of r){let l=a[0],u=a[1],p=a[2],d=a[3],o=a[4];if(e.opType===l){for(let n of t)if((n.domain===u||n.domain==="ai.onnx"&&u==="")&&bv(n.version,p))return{opImpl:d,opInit:o}}}throw new TypeError(`cannot resolve operator '${e.opType}' with opsets: ${t.map(a=>`${a.domain||"ai.onnx"} v${a.version}`).join(", ")}`)}function bv(e,t){if(t.endsWith("+")){let r=Number.parseInt(t.substring(0,t.length-1),10);return!isNaN(r)&&r<=e}else if(t.split("-").length===2){let r=t.split("-"),a=Number.parseInt(r[0],10),l=Number.parseInt(r[1],10);return!isNaN(a)&&!isNaN(l)&&a<=e&&e<=l}else return Number.parseInt(t,10)===e}var yv=I(()=>{"use strict"}),_v=H(e=>{"use strict";e.__esModule=!0;var t=(function(){function r(a){if(!a)throw new TypeError("Invalid argument; `value` has no value.");this.value=r.EMPTY,a&&r.isGuid(a)&&(this.value=a)}return r.isGuid=function(a){var l=a.toString();return a&&(a instanceof r||r.validator.test(l))},r.create=function(){return new r([r.gen(2),r.gen(1),r.gen(1),r.gen(1),r.gen(3)].join("-"))},r.createEmpty=function(){return new r("emptyguid")},r.parse=function(a){return new r(a)},r.raw=function(){return[r.gen(2),r.gen(1),r.gen(1),r.gen(1),r.gen(3)].join("-")},r.gen=function(a){for(var l="",u=0;u<a;u++)l+=((1+Math.random())*65536|0).toString(16).substring(1);return l},r.prototype.equals=function(a){return r.isGuid(a)&&this.value===a.toString()},r.prototype.isEmpty=function(){return this.value===r.EMPTY},r.prototype.toString=function(){return this.value},r.prototype.toJSON=function(){return{value:this.value}},r.validator=new RegExp("^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$","i"),r.EMPTY="00000000-0000-0000-0000-000000000000",r})();e.Guid=t});function be(e,t,r){this.low=e|0,this.high=t|0,this.unsigned=!!r}function Re(e){return(e&&e.__isLong__)===!0}function lu(e){var t=Math.clz32(e&-e);return e?31-t:t}function Ut(e,t){var r,a,l;return t?(e>>>=0,(l=0<=e&&e<256)&&(a=ps[e],a)?a:(r=he(e,0,!0),l&&(ps[e]=r),r)):(e|=0,(l=-128<=e&&e<128)&&(a=ds[e],a)?a:(r=he(e,e<0?-1:0,!1),l&&(ds[e]=r),r))}function et(e,t){if(isNaN(e))return t?gt:Ye;if(t){if(e<0)return gt;if(e>=cs)return gs}else{if(e<=-hs)return Me;if(e+1>=hs)return fs}return e<0?et(-e,t).neg():he(e%pn|0,e/pn|0,t)}function he(e,t,r){return new be(e,t,r)}function _a(e,t,r){if(e.length===0)throw Error("empty string");if(typeof t=="number"?(r=t,t=!1):t=!!t,e==="NaN"||e==="Infinity"||e==="+Infinity"||e==="-Infinity")return t?gt:Ye;if(r=r||10,r<2||36<r)throw RangeError("radix");var a;if((a=e.indexOf("-"))>0)throw Error("interior hyphen");if(a===0)return _a(e.substring(1),t,r).neg();for(var l=et(fr(r,8)),u=Ye,p=0;p<e.length;p+=8){var d=Math.min(8,e.length-p),o=parseInt(e.substring(p,p+d),r);if(d<8){var n=et(fr(r,d));u=u.mul(n).add(et(o))}else u=u.mul(l),u=u.add(et(o))}return u.unsigned=t,u}function Ze(e,t){return typeof e=="number"?et(e,t):typeof e=="string"?_a(e,t):he(e.low,e.high,typeof t=="boolean"?t:e.unsigned)}var Le,ds,ps,fr,zi,du,pn,cs,hs,Ni,Ye,gt,qt,Ci,Nr,fs,gs,Me,C,bn,Cf=I(()=>{Le=null;try{Le=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}be.prototype.__isLong__,Object.defineProperty(be.prototype,"__isLong__",{value:!0}),be.isLong=Re,ds={},ps={},be.fromInt=Ut,be.fromNumber=et,be.fromBits=he,fr=Math.pow,be.fromString=_a,be.fromValue=Ze,zi=65536,du=1<<24,pn=zi*zi,cs=pn*pn,hs=cs/2,Ni=Ut(du),Ye=Ut(0),be.ZERO=Ye,gt=Ut(0,!0),be.UZERO=gt,qt=Ut(1),be.ONE=qt,Ci=Ut(1,!0),be.UONE=Ci,Nr=Ut(-1),be.NEG_ONE=Nr,fs=he(-1,2147483647,!1),be.MAX_VALUE=fs,gs=he(-1,-1,!0),be.MAX_UNSIGNED_VALUE=gs,Me=he(0,-2147483648,!1),be.MIN_VALUE=Me,C=be.prototype,C.toInt=function(){return this.unsigned?this.low>>>0:this.low},C.toNumber=function(){return this.unsigned?(this.high>>>0)*pn+(this.low>>>0):this.high*pn+(this.low>>>0)},C.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Me)){var t=et(e),r=this.div(t),a=r.mul(t).sub(this);return r.toString(e)+a.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var l=et(fr(e,6),this.unsigned),u=this,p="";;){var d=u.div(l),o=u.sub(d.mul(l)).toInt()>>>0,n=o.toString(e);if(u=d,u.isZero())return n+p;for(;n.length<6;)n="0"+n;p=""+n+p}},C.getHighBits=function(){return this.high},C.getHighBitsUnsigned=function(){return this.high>>>0},C.getLowBits=function(){return this.low},C.getLowBitsUnsigned=function(){return this.low>>>0},C.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Me)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1},C.isSafeInteger=function(){var e=this.high>>21;return e?this.unsigned?!1:e===-1&&!(this.low===0&&this.high===-2097152):!0},C.isZero=function(){return this.high===0&&this.low===0},C.eqz=C.isZero,C.isNegative=function(){return!this.unsigned&&this.high<0},C.isPositive=function(){return this.unsigned||this.high>=0},C.isOdd=function(){return(this.low&1)===1},C.isEven=function(){return(this.low&1)===0},C.equals=function(e){return Re(e)||(e=Ze(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low},C.eq=C.equals,C.notEquals=function(e){return!this.eq(e)},C.neq=C.notEquals,C.ne=C.notEquals,C.lessThan=function(e){return this.comp(e)<0},C.lt=C.lessThan,C.lessThanOrEqual=function(e){return this.comp(e)<=0},C.lte=C.lessThanOrEqual,C.le=C.lessThanOrEqual,C.greaterThan=function(e){return this.comp(e)>0},C.gt=C.greaterThan,C.greaterThanOrEqual=function(e){return this.comp(e)>=0},C.gte=C.greaterThanOrEqual,C.ge=C.greaterThanOrEqual,C.compare=function(e){if(Re(e)||(e=Ze(e)),this.eq(e))return 0;var t=this.isNegative(),r=e.isNegative();return t&&!r?-1:!t&&r?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1},C.comp=C.compare,C.negate=function(){return!this.unsigned&&this.eq(Me)?Me:this.not().add(qt)},C.neg=C.negate,C.add=function(e){Re(e)||(e=Ze(e));var t=this.high>>>16,r=this.high&65535,a=this.low>>>16,l=this.low&65535,u=e.high>>>16,p=e.high&65535,d=e.low>>>16,o=e.low&65535,n=0,i=0,s=0,c=0;return c+=l+o,s+=c>>>16,c&=65535,s+=a+d,i+=s>>>16,s&=65535,i+=r+p,n+=i>>>16,i&=65535,n+=t+u,n&=65535,he(s<<16|c,n<<16|i,this.unsigned)},C.subtract=function(e){return Re(e)||(e=Ze(e)),this.add(e.neg())},C.sub=C.subtract,C.multiply=function(e){if(this.isZero())return this;if(Re(e)||(e=Ze(e)),Le){var t=Le.mul(this.low,this.high,e.low,e.high);return he(t,Le.get_high(),this.unsigned)}if(e.isZero())return this.unsigned?gt:Ye;if(this.eq(Me))return e.isOdd()?Me:Ye;if(e.eq(Me))return this.isOdd()?Me:Ye;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(Ni)&&e.lt(Ni))return et(this.toNumber()*e.toNumber(),this.unsigned);var r=this.high>>>16,a=this.high&65535,l=this.low>>>16,u=this.low&65535,p=e.high>>>16,d=e.high&65535,o=e.low>>>16,n=e.low&65535,i=0,s=0,c=0,h=0;return h+=u*n,c+=h>>>16,h&=65535,c+=l*n,s+=c>>>16,c&=65535,c+=u*o,s+=c>>>16,c&=65535,s+=a*n,i+=s>>>16,s&=65535,s+=l*o,i+=s>>>16,s&=65535,s+=u*d,i+=s>>>16,s&=65535,i+=r*n+a*o+l*d+u*p,i&=65535,he(c<<16|h,i<<16|s,this.unsigned)},C.mul=C.multiply,C.divide=function(e){if(Re(e)||(e=Ze(e)),e.isZero())throw Error("division by zero");if(Le){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?Le.div_u:Le.div_s)(this.low,this.high,e.low,e.high);return he(t,Le.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?gt:Ye;var r,a,l;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return gt;if(e.gt(this.shru(1)))return Ci;l=gt}else{if(this.eq(Me)){if(e.eq(qt)||e.eq(Nr))return Me;if(e.eq(Me))return qt;var u=this.shr(1);return r=u.div(e).shl(1),r.eq(Ye)?e.isNegative()?qt:Nr:(a=this.sub(e.mul(r)),l=r.add(a.div(e)),l)}else if(e.eq(Me))return this.unsigned?gt:Ye;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();l=Ye}for(a=this;a.gte(e);){r=Math.max(1,Math.floor(a.toNumber()/e.toNumber()));for(var p=Math.ceil(Math.log(r)/Math.LN2),d=p<=48?1:fr(2,p-48),o=et(r),n=o.mul(e);n.isNegative()||n.gt(a);)r-=d,o=et(r,this.unsigned),n=o.mul(e);o.isZero()&&(o=qt),l=l.add(o),a=a.sub(n)}return l},C.div=C.divide,C.modulo=function(e){if(Re(e)||(e=Ze(e)),Le){var t=(this.unsigned?Le.rem_u:Le.rem_s)(this.low,this.high,e.low,e.high);return he(t,Le.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))},C.mod=C.modulo,C.rem=C.modulo,C.not=function(){return he(~this.low,~this.high,this.unsigned)},C.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},C.clz=C.countLeadingZeros,C.countTrailingZeros=function(){return this.low?lu(this.low):lu(this.high)+32},C.ctz=C.countTrailingZeros,C.and=function(e){return Re(e)||(e=Ze(e)),he(this.low&e.low,this.high&e.high,this.unsigned)},C.or=function(e){return Re(e)||(e=Ze(e)),he(this.low|e.low,this.high|e.high,this.unsigned)},C.xor=function(e){return Re(e)||(e=Ze(e)),he(this.low^e.low,this.high^e.high,this.unsigned)},C.shiftLeft=function(e){return Re(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?he(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):he(0,this.low<<e-32,this.unsigned)},C.shl=C.shiftLeft,C.shiftRight=function(e){return Re(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?he(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):he(this.high>>e-32,this.high>=0?0:-1,this.unsigned)},C.shr=C.shiftRight,C.shiftRightUnsigned=function(e){return Re(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?he(this.low>>>e|this.high<<32-e,this.high>>>e,this.unsigned):e===32?he(this.high,0,this.unsigned):he(this.high>>>e-32,0,this.unsigned)},C.shru=C.shiftRightUnsigned,C.shr_u=C.shiftRightUnsigned,C.rotateLeft=function(e){var t;return Re(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?he(this.high,this.low,this.unsigned):e<32?(t=32-e,he(this.low<<e|this.high>>>t,this.high<<e|this.low>>>t,this.unsigned)):(e-=32,t=32-e,he(this.high<<e|this.low>>>t,this.low<<e|this.high>>>t,this.unsigned))},C.rotl=C.rotateLeft,C.rotateRight=function(e){var t;return Re(e)&&(e=e.toInt()),(e&=63)===0?this:e===32?he(this.high,this.low,this.unsigned):e<32?(t=32-e,he(this.high<<t|this.low>>>e,this.low<<t|this.high>>>e,this.unsigned)):(e-=32,t=32-e,he(this.low<<t|this.high>>>e,this.high<<t|this.low>>>e,this.unsigned))},C.rotr=C.rotateRight,C.toSigned=function(){return this.unsigned?he(this.low,this.high,!1):this},C.toUnsigned=function(){return this.unsigned?this:he(this.low,this.high,!0)},C.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()},C.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]},C.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]},be.fromBytes=function(e,t,r){return r?be.fromBytesLE(e,t):be.fromBytesBE(e,t)},be.fromBytesLE=function(e,t){return new be(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)},be.fromBytesBE=function(e,t){return new be(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)},typeof BigInt=="function"&&(be.fromBigInt=function(e,t){var r=Number(BigInt.asIntN(32,e)),a=Number(BigInt.asIntN(32,e>>BigInt(32)));return he(r,a,t)},be.fromValue=function(e,t){return typeof e=="bigint"?be.fromBigInt(e,t):Ze(e,t)},C.toBigInt=function(){var e=BigInt(this.low>>>0),t=BigInt(this.unsigned?this.high>>>0:this.high);return t<<BigInt(32)|e}),bn=be}),Rf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ArgType=void 0;var t;(function(r){r[r.INPUT=0]="INPUT",r[r.OUTPUT=1]="OUTPUT"})(t||(e.ArgType=t={}))}),wa=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.SIZE_PREFIX_LENGTH=e.FILE_IDENTIFIER_LENGTH=e.SIZEOF_INT=e.SIZEOF_SHORT=void 0,e.SIZEOF_SHORT=2,e.SIZEOF_INT=4,e.FILE_IDENTIFIER_LENGTH=4,e.SIZE_PREFIX_LENGTH=4}),Bf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.isLittleEndian=e.float64=e.float32=e.int32=void 0,e.int32=new Int32Array(2),e.float32=new Float32Array(e.int32.buffer),e.float64=new Float64Array(e.int32.buffer),e.isLittleEndian=new Uint16Array(new Uint8Array([1,0]).buffer)[0]===1}),Mf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=void 0;var t;(function(r){r[r.UTF8_BYTES=1]="UTF8_BYTES",r[r.UTF16_STRING=2]="UTF16_STRING"})(t||(e.Encoding=t={}))}),Ff=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.ByteBuffer=void 0;var t=wa(),r=Mf(),a=Bf(),l=class jf{constructor(p){this.bytes_=p,this.position_=0,this.text_decoder_=new TextDecoder}static allocate(p){return new jf(new Uint8Array(p))}clear(){this.position_=0}bytes(){return this.bytes_}position(){return this.position_}setPosition(p){this.position_=p}capacity(){return this.bytes_.length}readInt8(p){return this.readUint8(p)<<24>>24}readUint8(p){return this.bytes_[p]}readInt16(p){return this.readUint16(p)<<16>>16}readUint16(p){return this.bytes_[p]|this.bytes_[p+1]<<8}readInt32(p){return this.bytes_[p]|this.bytes_[p+1]<<8|this.bytes_[p+2]<<16|this.bytes_[p+3]<<24}readUint32(p){return this.readInt32(p)>>>0}readInt64(p){return BigInt.asIntN(64,BigInt(this.readUint32(p))+(BigInt(this.readUint32(p+4))<<BigInt(32)))}readUint64(p){return BigInt.asUintN(64,BigInt(this.readUint32(p))+(BigInt(this.readUint32(p+4))<<BigInt(32)))}readFloat32(p){return a.int32[0]=this.readInt32(p),a.float32[0]}readFloat64(p){return a.int32[a.isLittleEndian?0:1]=this.readInt32(p),a.int32[a.isLittleEndian?1:0]=this.readInt32(p+4),a.float64[0]}writeInt8(p,d){this.bytes_[p]=d}writeUint8(p,d){this.bytes_[p]=d}writeInt16(p,d){this.bytes_[p]=d,this.bytes_[p+1]=d>>8}writeUint16(p,d){this.bytes_[p]=d,this.bytes_[p+1]=d>>8}writeInt32(p,d){this.bytes_[p]=d,this.bytes_[p+1]=d>>8,this.bytes_[p+2]=d>>16,this.bytes_[p+3]=d>>24}writeUint32(p,d){this.bytes_[p]=d,this.bytes_[p+1]=d>>8,this.bytes_[p+2]=d>>16,this.bytes_[p+3]=d>>24}writeInt64(p,d){this.writeInt32(p,Number(BigInt.asIntN(32,d))),this.writeInt32(p+4,Number(BigInt.asIntN(32,d>>BigInt(32))))}writeUint64(p,d){this.writeUint32(p,Number(BigInt.asUintN(32,d))),this.writeUint32(p+4,Number(BigInt.asUintN(32,d>>BigInt(32))))}writeFloat32(p,d){a.float32[0]=d,this.writeInt32(p,a.int32[0])}writeFloat64(p,d){a.float64[0]=d,this.writeInt32(p,a.int32[a.isLittleEndian?0:1]),this.writeInt32(p+4,a.int32[a.isLittleEndian?1:0])}getBufferIdentifier(){if(this.bytes_.length<this.position_+t.SIZEOF_INT+t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: ByteBuffer is too short to contain an identifier.");let p="";for(let d=0;d<t.FILE_IDENTIFIER_LENGTH;d++)p+=String.fromCharCode(this.readInt8(this.position_+t.SIZEOF_INT+d));return p}__offset(p,d){let o=p-this.readInt32(p);return d<this.readInt16(o)?this.readInt16(o+d):0}__union(p,d){return p.bb_pos=d+this.readInt32(d),p.bb=this,p}__string(p,d){p+=this.readInt32(p);let o=this.readInt32(p);p+=t.SIZEOF_INT;let n=this.bytes_.subarray(p,p+o);return d===r.Encoding.UTF8_BYTES?n:this.text_decoder_.decode(n)}__union_with_string(p,d){return typeof p=="string"?this.__string(d):this.__union(p,d)}__indirect(p){return p+this.readInt32(p)}__vector(p){return p+this.readInt32(p)+t.SIZEOF_INT}__vector_len(p){return this.readInt32(p+this.readInt32(p))}__has_identifier(p){if(p.length!=t.FILE_IDENTIFIER_LENGTH)throw new Error("FlatBuffers: file identifier must be length "+t.FILE_IDENTIFIER_LENGTH);for(let d=0;d<t.FILE_IDENTIFIER_LENGTH;d++)if(p.charCodeAt(d)!=this.readInt8(this.position()+t.SIZEOF_INT+d))return!1;return!0}createScalarList(p,d){let o=[];for(let n=0;n<d;++n){let i=p(n);i!==null&&o.push(i)}return o}createObjList(p,d){let o=[];for(let n=0;n<d;++n){let i=p(n);i!==null&&o.push(i.unpack())}return o}};e.ByteBuffer=l}),wv=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Builder=void 0;var t=Ff(),r=wa(),a=class Lf{constructor(u){this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null,this.text_encoder=new TextEncoder;let p;u?p=u:p=1024,this.bb=t.ByteBuffer.allocate(p),this.space=p}clear(){this.bb.clear(),this.space=this.bb.capacity(),this.minalign=1,this.vtable=null,this.vtable_in_use=0,this.isNested=!1,this.object_start=0,this.vtables=[],this.vector_num_elems=0,this.force_defaults=!1,this.string_maps=null}forceDefaults(u){this.force_defaults=u}dataBuffer(){return this.bb}asUint8Array(){return this.bb.bytes().subarray(this.bb.position(),this.bb.position()+this.offset())}prep(u,p){u>this.minalign&&(this.minalign=u);let d=~(this.bb.capacity()-this.space+p)+1&u-1;for(;this.space<d+u+p;){let o=this.bb.capacity();this.bb=Lf.growByteBuffer(this.bb),this.space+=this.bb.capacity()-o}this.pad(d)}pad(u){for(let p=0;p<u;p++)this.bb.writeInt8(--this.space,0)}writeInt8(u){this.bb.writeInt8(this.space-=1,u)}writeInt16(u){this.bb.writeInt16(this.space-=2,u)}writeInt32(u){this.bb.writeInt32(this.space-=4,u)}writeInt64(u){this.bb.writeInt64(this.space-=8,u)}writeFloat32(u){this.bb.writeFloat32(this.space-=4,u)}writeFloat64(u){this.bb.writeFloat64(this.space-=8,u)}addInt8(u){this.prep(1,0),this.writeInt8(u)}addInt16(u){this.prep(2,0),this.writeInt16(u)}addInt32(u){this.prep(4,0),this.writeInt32(u)}addInt64(u){this.prep(8,0),this.writeInt64(u)}addFloat32(u){this.prep(4,0),this.writeFloat32(u)}addFloat64(u){this.prep(8,0),this.writeFloat64(u)}addFieldInt8(u,p,d){(this.force_defaults||p!=d)&&(this.addInt8(p),this.slot(u))}addFieldInt16(u,p,d){(this.force_defaults||p!=d)&&(this.addInt16(p),this.slot(u))}addFieldInt32(u,p,d){(this.force_defaults||p!=d)&&(this.addInt32(p),this.slot(u))}addFieldInt64(u,p,d){(this.force_defaults||p!==d)&&(this.addInt64(p),this.slot(u))}addFieldFloat32(u,p,d){(this.force_defaults||p!=d)&&(this.addFloat32(p),this.slot(u))}addFieldFloat64(u,p,d){(this.force_defaults||p!=d)&&(this.addFloat64(p),this.slot(u))}addFieldOffset(u,p,d){(this.force_defaults||p!=d)&&(this.addOffset(p),this.slot(u))}addFieldStruct(u,p,d){p!=d&&(this.nested(p),this.slot(u))}nested(u){if(u!=this.offset())throw new TypeError("FlatBuffers: struct must be serialized inline.")}notNested(){if(this.isNested)throw new TypeError("FlatBuffers: object serialization must not be nested.")}slot(u){this.vtable!==null&&(this.vtable[u]=this.offset())}offset(){return this.bb.capacity()-this.space}static growByteBuffer(u){let p=u.capacity();if(p&3221225472)throw new Error("FlatBuffers: cannot grow buffer beyond 2 gigabytes.");let d=p<<1,o=t.ByteBuffer.allocate(d);return o.setPosition(d-p),o.bytes().set(u.bytes(),d-p),o}addOffset(u){this.prep(r.SIZEOF_INT,0),this.writeInt32(this.offset()-u+r.SIZEOF_INT)}startObject(u){this.notNested(),this.vtable==null&&(this.vtable=[]),this.vtable_in_use=u;for(let p=0;p<u;p++)this.vtable[p]=0;this.isNested=!0,this.object_start=this.offset()}endObject(){if(this.vtable==null||!this.isNested)throw new Error("FlatBuffers: endObject called without startObject");this.addInt32(0);let u=this.offset(),p=this.vtable_in_use-1;for(;p>=0&&this.vtable[p]==0;p--);let d=p+1;for(;p>=0;p--)this.addInt16(this.vtable[p]!=0?u-this.vtable[p]:0);let o=2;this.addInt16(u-this.object_start);let n=(d+o)*r.SIZEOF_SHORT;this.addInt16(n);let i=0,s=this.space;e:for(p=0;p<this.vtables.length;p++){let c=this.bb.capacity()-this.vtables[p];if(n==this.bb.readInt16(c)){for(let h=r.SIZEOF_SHORT;h<n;h+=r.SIZEOF_SHORT)if(this.bb.readInt16(s+h)!=this.bb.readInt16(c+h))continue e;i=this.vtables[p];break}}return i?(this.space=this.bb.capacity()-u,this.bb.writeInt32(this.space,i-u)):(this.vtables.push(this.offset()),this.bb.writeInt32(this.bb.capacity()-u,this.offset()-u)),this.isNested=!1,u}finish(u,p,d){let o=d?r.SIZE_PREFIX_LENGTH:0;if(p){let n=p;if(this.prep(this.minalign,r.SIZEOF_INT+r.FILE_IDENTIFIER_LENGTH+o),n.length!=r.FILE_IDENTIFIER_LENGTH)throw new TypeError("FlatBuffers: file identifier must be length "+r.FILE_IDENTIFIER_LENGTH);for(let i=r.FILE_IDENTIFIER_LENGTH-1;i>=0;i--)this.writeInt8(n.charCodeAt(i))}this.prep(this.minalign,r.SIZEOF_INT+o),this.addOffset(u),o&&this.addInt32(this.bb.capacity()-this.space),this.bb.setPosition(this.space)}finishSizePrefixed(u,p){this.finish(u,p,!0)}requiredField(u,p){let d=this.bb.capacity()-u,o=d-this.bb.readInt32(d);if(!(p<this.bb.readInt16(o)&&this.bb.readInt16(o+p)!=0))throw new TypeError("FlatBuffers: field "+p+" must be set")}startVector(u,p,d){this.notNested(),this.vector_num_elems=p,this.prep(r.SIZEOF_INT,u*p),this.prep(d,u*p)}endVector(){return this.writeInt32(this.vector_num_elems),this.offset()}createSharedString(u){if(!u)return 0;if(this.string_maps||(this.string_maps=new Map),this.string_maps.has(u))return this.string_maps.get(u);let p=this.createString(u);return this.string_maps.set(u,p),p}createString(u){if(u==null)return 0;let p;return u instanceof Uint8Array?p=u:p=this.text_encoder.encode(u),this.addInt8(0),this.startVector(1,p.length,1),this.bb.setPosition(this.space-=p.length),this.bb.bytes().set(p,this.space),this.endVector()}createByteVector(u){return u==null?0:(this.startVector(1,u.length,1),this.bb.setPosition(this.space-=u.length),this.bb.bytes().set(u,this.space),this.endVector())}createObjectOffset(u){return u===null?0:typeof u=="string"?this.createString(u):u.pack(this)}createObjectOffsetList(u){let p=[];for(let d=0;d<u.length;++d){let o=u[d];if(o!==null)p.push(this.createObjectOffset(o));else throw new TypeError("FlatBuffers: Argument for createObjectOffsetList cannot contain null.")}return p}createStructOffsetList(u,p){return p(this,u.length),this.createObjectOffsetList(u.slice().reverse()),this.endVector()}};e.Builder=a}),fe=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.Encoding=e.ByteBuffer=e.Builder=e.isLittleEndian=e.int32=e.float64=e.float32=e.SIZE_PREFIX_LENGTH=e.SIZEOF_SHORT=e.SIZEOF_INT=e.FILE_IDENTIFIER_LENGTH=void 0;var t=wa();Object.defineProperty(e,"FILE_IDENTIFIER_LENGTH",{enumerable:!0,get:function(){return t.FILE_IDENTIFIER_LENGTH}}),Object.defineProperty(e,"SIZEOF_INT",{enumerable:!0,get:function(){return t.SIZEOF_INT}}),Object.defineProperty(e,"SIZEOF_SHORT",{enumerable:!0,get:function(){return t.SIZEOF_SHORT}}),Object.defineProperty(e,"SIZE_PREFIX_LENGTH",{enumerable:!0,get:function(){return t.SIZE_PREFIX_LENGTH}});var r=Bf();Object.defineProperty(e,"float32",{enumerable:!0,get:function(){return r.float32}}),Object.defineProperty(e,"float64",{enumerable:!0,get:function(){return r.float64}}),Object.defineProperty(e,"int32",{enumerable:!0,get:function(){return r.int32}}),Object.defineProperty(e,"isLittleEndian",{enumerable:!0,get:function(){return r.isLittleEndian}});var a=wv();Object.defineProperty(e,"Builder",{enumerable:!0,get:function(){return a.Builder}});var l=Ff();Object.defineProperty(e,"ByteBuffer",{enumerable:!0,get:function(){return l.ByteBuffer}});var u=Mf();Object.defineProperty(e,"Encoding",{enumerable:!0,get:function(){return u.Encoding}})}),Vf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ArgTypeAndIndex=void 0;var l=a(fe()),u=Rf(),p=class Jt{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsArgTypeAndIndex(o,n){return(n||new Jt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsArgTypeAndIndex(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Jt).__init(o.readInt32(o.position())+o.position(),o)}argType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):u.ArgType.INPUT}index(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint32(this.bb_pos+o):0}static startArgTypeAndIndex(o){o.startObject(2)}static addArgType(o,n){o.addFieldInt8(0,n,u.ArgType.INPUT)}static addIndex(o,n){o.addFieldInt32(1,n,0)}static endArgTypeAndIndex(o){return o.endObject()}static createArgTypeAndIndex(o,n,i){return Jt.startArgTypeAndIndex(o),Jt.addArgType(o,n),Jt.addIndex(o,i),Jt.endArgTypeAndIndex(o)}};e.ArgTypeAndIndex=p}),Uf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.AttributeType=void 0;var t;(function(r){r[r.UNDEFINED=0]="UNDEFINED",r[r.FLOAT=1]="FLOAT",r[r.INT=2]="INT",r[r.STRING=3]="STRING",r[r.TENSOR=4]="TENSOR",r[r.GRAPH=5]="GRAPH",r[r.FLOATS=6]="FLOATS",r[r.INTS=7]="INTS",r[r.STRINGS=8]="STRINGS",r[r.TENSORS=9]="TENSORS",r[r.GRAPHS=10]="GRAPHS",r[r.SPARSE_TENSOR=11]="SPARSE_TENSOR",r[r.SPARSE_TENSORS=12]="SPARSE_TENSORS"})(t||(e.AttributeType=t={}))}),qf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.NodeType=void 0;var t;(function(r){r[r.Primitive=0]="Primitive",r[r.Fused=1]="Fused"})(t||(e.NodeType=t={}))}),Gf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,n,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(n,i);(!c||("get"in c?!n.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return n[i]}}),Object.defineProperty(o,s,c)}:function(o,n,i,s){s===void 0&&(s=i),o[s]=n[i]}),r=e&&e.__setModuleDefault||(Object.create?function(o,n){Object.defineProperty(o,"default",{enumerable:!0,value:n})}:function(o,n){o.default=n}),a=e&&e.__importStar||(function(){var o=function(n){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},o(n)};return function(n){if(n&&n.__esModule)return n;var i={};if(n!=null)for(var s=o(n),c=0;c<s.length;c++)s[c]!=="default"&&t(i,n,s[c]);return r(i,n),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Node=void 0;var l=a(fe()),u=ug(),p=qf(),d=class Pe{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}static getRootAsNode(n,i){return(i||new Pe).__init(n.readInt32(n.position())+n.position(),n)}static getSizePrefixedRootAsNode(n,i){return n.setPosition(n.position()+l.SIZE_PREFIX_LENGTH),(i||new Pe).__init(n.readInt32(n.position())+n.position(),n)}name(n){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,n):null}docString(n){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__string(this.bb_pos+i,n):null}domain(n){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.__string(this.bb_pos+i,n):null}sinceVersion(){let n=this.bb.__offset(this.bb_pos,10);return n?this.bb.readInt32(this.bb_pos+n):0}index(){let n=this.bb.__offset(this.bb_pos,12);return n?this.bb.readUint32(this.bb_pos+n):0}opType(n){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb_pos+i,n):null}type(){let n=this.bb.__offset(this.bb_pos,16);return n?this.bb.readInt32(this.bb_pos+n):p.NodeType.Primitive}executionProviderType(n){let i=this.bb.__offset(this.bb_pos,18);return i?this.bb.__string(this.bb_pos+i,n):null}inputs(n,i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+n*4,i):null}inputsLength(){let n=this.bb.__offset(this.bb_pos,20);return n?this.bb.__vector_len(this.bb_pos+n):0}outputs(n,i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+n*4,i):null}outputsLength(){let n=this.bb.__offset(this.bb_pos,22);return n?this.bb.__vector_len(this.bb_pos+n):0}attributes(n,i){let s=this.bb.__offset(this.bb_pos,24);return s?(i||new u.Attribute).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+n*4),this.bb):null}attributesLength(){let n=this.bb.__offset(this.bb_pos,24);return n?this.bb.__vector_len(this.bb_pos+n):0}inputArgCounts(n){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.readInt32(this.bb.__vector(this.bb_pos+i)+n*4):0}inputArgCountsLength(){let n=this.bb.__offset(this.bb_pos,26);return n?this.bb.__vector_len(this.bb_pos+n):0}inputArgCountsArray(){let n=this.bb.__offset(this.bb_pos,26);return n?new Int32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+n),this.bb.__vector_len(this.bb_pos+n)):null}implicitInputs(n,i){let s=this.bb.__offset(this.bb_pos,28);return s?this.bb.__string(this.bb.__vector(this.bb_pos+s)+n*4,i):null}implicitInputsLength(){let n=this.bb.__offset(this.bb_pos,28);return n?this.bb.__vector_len(this.bb_pos+n):0}static startNode(n){n.startObject(13)}static addName(n,i){n.addFieldOffset(0,i,0)}static addDocString(n,i){n.addFieldOffset(1,i,0)}static addDomain(n,i){n.addFieldOffset(2,i,0)}static addSinceVersion(n,i){n.addFieldInt32(3,i,0)}static addIndex(n,i){n.addFieldInt32(4,i,0)}static addOpType(n,i){n.addFieldOffset(5,i,0)}static addType(n,i){n.addFieldInt32(6,i,p.NodeType.Primitive)}static addExecutionProviderType(n,i){n.addFieldOffset(7,i,0)}static addInputs(n,i){n.addFieldOffset(8,i,0)}static createInputsVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addOffset(i[s]);return n.endVector()}static startInputsVector(n,i){n.startVector(4,i,4)}static addOutputs(n,i){n.addFieldOffset(9,i,0)}static createOutputsVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addOffset(i[s]);return n.endVector()}static startOutputsVector(n,i){n.startVector(4,i,4)}static addAttributes(n,i){n.addFieldOffset(10,i,0)}static createAttributesVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addOffset(i[s]);return n.endVector()}static startAttributesVector(n,i){n.startVector(4,i,4)}static addInputArgCounts(n,i){n.addFieldOffset(11,i,0)}static createInputArgCountsVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addInt32(i[s]);return n.endVector()}static startInputArgCountsVector(n,i){n.startVector(4,i,4)}static addImplicitInputs(n,i){n.addFieldOffset(12,i,0)}static createImplicitInputsVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addOffset(i[s]);return n.endVector()}static startImplicitInputsVector(n,i){n.startVector(4,i,4)}static endNode(n){return n.endObject()}static createNode(n,i,s,c,h,f,g,y,b,m,_,v,x,$){return Pe.startNode(n),Pe.addName(n,i),Pe.addDocString(n,s),Pe.addDomain(n,c),Pe.addSinceVersion(n,h),Pe.addIndex(n,f),Pe.addOpType(n,g),Pe.addType(n,y),Pe.addExecutionProviderType(n,b),Pe.addInputs(n,m),Pe.addOutputs(n,_),Pe.addAttributes(n,v),Pe.addInputArgCounts(n,x),Pe.addImplicitInputs(n,$),Pe.endNode(n)}};e.Node=d}),Hf=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.EdgeEnd=void 0;var t=class{constructor(){this.bb=null,this.bb_pos=0}__init(r,a){return this.bb_pos=r,this.bb=a,this}nodeIndex(){return this.bb.readUint32(this.bb_pos)}srcArgIndex(){return this.bb.readInt32(this.bb_pos+4)}dstArgIndex(){return this.bb.readInt32(this.bb_pos+8)}static sizeOf(){return 12}static createEdgeEnd(r,a,l,u){return r.prep(4,12),r.writeInt32(u),r.writeInt32(l),r.writeInt32(a),r.offset()}};e.EdgeEnd=t}),Wf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodeEdge=void 0;var l=a(fe()),u=Hf(),p=class At{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsNodeEdge(o,n){return(n||new At).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsNodeEdge(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new At).__init(o.readInt32(o.position())+o.position(),o)}nodeIndex(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb_pos+o):0}inputEdges(o,n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new u.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}inputEdgesLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}outputEdges(o,n){let i=this.bb.__offset(this.bb_pos,8);return i?(n||new u.EdgeEnd).__init(this.bb.__vector(this.bb_pos+i)+o*12,this.bb):null}outputEdgesLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startNodeEdge(o){o.startObject(3)}static addNodeIndex(o,n){o.addFieldInt32(0,n,0)}static addInputEdges(o,n){o.addFieldOffset(1,n,0)}static startInputEdgesVector(o,n){o.startVector(12,n,4)}static addOutputEdges(o,n){o.addFieldOffset(2,n,0)}static startOutputEdgesVector(o,n){o.startVector(12,n,4)}static endNodeEdge(o){return o.endObject()}static createNodeEdge(o,n,i,s){return At.startNodeEdge(o),At.addNodeIndex(o,n),At.addInputEdges(o,i),At.addOutputEdges(o,s),At.endNodeEdge(o)}};e.NodeEdge=p}),Kf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,d,o,n){n===void 0&&(n=o);var i=Object.getOwnPropertyDescriptor(d,o);(!i||("get"in i?!d.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(p,n,i)}:function(p,d,o,n){n===void 0&&(n=o),p[n]=d[o]}),r=e&&e.__setModuleDefault||(Object.create?function(p,d){Object.defineProperty(p,"default",{enumerable:!0,value:d})}:function(p,d){p.default=d}),a=e&&e.__importStar||(function(){var p=function(d){return p=Object.getOwnPropertyNames||function(o){var n=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(n[n.length]=i);return n},p(d)};return function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var n=p(d),i=0;i<n.length;i++)n[i]!=="default"&&t(o,d,n[i]);return r(o,d),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.NodesToOptimizeIndices=void 0;var l=a(fe()),u=class Je{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsNodesToOptimizeIndices(d,o){return(o||new Je).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsNodesToOptimizeIndices(d,o){return d.setPosition(d.position()+l.SIZE_PREFIX_LENGTH),(o||new Je).__init(d.readInt32(d.position())+d.position(),d)}nodeIndices(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+d*4):0}nodeIndicesLength(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.__vector_len(this.bb_pos+d):0}nodeIndicesArray(){let d=this.bb.__offset(this.bb_pos,4);return d?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+d),this.bb.__vector_len(this.bb_pos+d)):null}numInputs(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readUint32(this.bb_pos+d):0}numOutputs(){let d=this.bb.__offset(this.bb_pos,8);return d?this.bb.readUint32(this.bb_pos+d):0}hasVariadicInput(){let d=this.bb.__offset(this.bb_pos,10);return d?!!this.bb.readInt8(this.bb_pos+d):!1}hasVariadicOutput(){let d=this.bb.__offset(this.bb_pos,12);return d?!!this.bb.readInt8(this.bb_pos+d):!1}numVariadicInputs(){let d=this.bb.__offset(this.bb_pos,14);return d?this.bb.readUint32(this.bb_pos+d):0}numVariadicOutputs(){let d=this.bb.__offset(this.bb_pos,16);return d?this.bb.readUint32(this.bb_pos+d):0}static startNodesToOptimizeIndices(d){d.startObject(7)}static addNodeIndices(d,o){d.addFieldOffset(0,o,0)}static createNodeIndicesVector(d,o){d.startVector(4,o.length,4);for(let n=o.length-1;n>=0;n--)d.addInt32(o[n]);return d.endVector()}static startNodeIndicesVector(d,o){d.startVector(4,o,4)}static addNumInputs(d,o){d.addFieldInt32(1,o,0)}static addNumOutputs(d,o){d.addFieldInt32(2,o,0)}static addHasVariadicInput(d,o){d.addFieldInt8(3,+o,0)}static addHasVariadicOutput(d,o){d.addFieldInt8(4,+o,0)}static addNumVariadicInputs(d,o){d.addFieldInt32(5,o,0)}static addNumVariadicOutputs(d,o){d.addFieldInt32(6,o,0)}static endNodesToOptimizeIndices(d){return d.endObject()}static createNodesToOptimizeIndices(d,o,n,i,s,c,h,f){return Je.startNodesToOptimizeIndices(d),Je.addNodeIndices(d,o),Je.addNumInputs(d,n),Je.addNumOutputs(d,i),Je.addHasVariadicInput(d,s),Je.addHasVariadicOutput(d,c),Je.addNumVariadicInputs(d,h),Je.addNumVariadicOutputs(d,f),Je.endNodesToOptimizeIndices(d)}};e.NodesToOptimizeIndices=u}),Xf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecord=void 0;var l=a(fe()),u=Kf(),p=class ms{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsRuntimeOptimizationRecord(o,n){return(n||new ms).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecord(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new ms).__init(o.readInt32(o.position())+o.position(),o)}actionId(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}nodesToOptimizeIndices(o){let n=this.bb.__offset(this.bb_pos,6);return n?(o||new u.NodesToOptimizeIndices).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}producedOpIds(o,n){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,n):null}producedOpIdsLength(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecord(o){o.startObject(4)}static addActionId(o,n){o.addFieldOffset(0,n,0)}static addNodesToOptimizeIndices(o,n){o.addFieldOffset(1,n,0)}static addProducedOpIds(o,n){o.addFieldOffset(3,n,0)}static createProducedOpIdsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startProducedOpIdsVector(o,n){o.startVector(4,n,4)}static endRuntimeOptimizationRecord(o){return o.endObject()}};e.RuntimeOptimizationRecord=p}),Zf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizationRecordContainerEntry=void 0;var l=a(fe()),u=Xf(),p=class Qt{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsRuntimeOptimizationRecordContainerEntry(o,n){return(n||new Qt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizationRecordContainerEntry(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Qt).__init(o.readInt32(o.position())+o.position(),o)}optimizerName(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}runtimeOptimizationRecords(o,n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new u.RuntimeOptimizationRecord).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}runtimeOptimizationRecordsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizationRecordContainerEntry(o){o.startObject(2)}static addOptimizerName(o,n){o.addFieldOffset(0,n,0)}static addRuntimeOptimizationRecords(o,n){o.addFieldOffset(1,n,0)}static createRuntimeOptimizationRecordsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startRuntimeOptimizationRecordsVector(o,n){o.startVector(4,n,4)}static endRuntimeOptimizationRecordContainerEntry(o){let n=o.endObject();return o.requiredField(n,4),n}static createRuntimeOptimizationRecordContainerEntry(o,n,i){return Qt.startRuntimeOptimizationRecordContainerEntry(o),Qt.addOptimizerName(o,n),Qt.addRuntimeOptimizationRecords(o,i),Qt.endRuntimeOptimizationRecordContainerEntry(o)}};e.RuntimeOptimizationRecordContainerEntry=p}),Jf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.RuntimeOptimizations=void 0;var l=a(fe()),u=Zf(),p=class Sn{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsRuntimeOptimizations(o,n){return(n||new Sn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsRuntimeOptimizations(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Sn).__init(o.readInt32(o.position())+o.position(),o)}records(o,n){let i=this.bb.__offset(this.bb_pos,4);return i?(n||new u.RuntimeOptimizationRecordContainerEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}recordsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startRuntimeOptimizations(o){o.startObject(1)}static addRecords(o,n){o.addFieldOffset(0,n,0)}static createRecordsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startRecordsVector(o,n){o.startVector(4,n,4)}static endRuntimeOptimizations(o){return o.endObject()}static createRuntimeOptimizations(o,n){return Sn.startRuntimeOptimizations(o),Sn.addRecords(o,n),Sn.endRuntimeOptimizations(o)}};e.RuntimeOptimizations=p}),gi=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TensorDataType=void 0;var t;(function(r){r[r.UNDEFINED=0]="UNDEFINED",r[r.FLOAT=1]="FLOAT",r[r.UINT8=2]="UINT8",r[r.INT8=3]="INT8",r[r.UINT16=4]="UINT16",r[r.INT16=5]="INT16",r[r.INT32=6]="INT32",r[r.INT64=7]="INT64",r[r.STRING=8]="STRING",r[r.BOOL=9]="BOOL",r[r.FLOAT16=10]="FLOAT16",r[r.DOUBLE=11]="DOUBLE",r[r.UINT32=12]="UINT32",r[r.UINT64=13]="UINT64",r[r.COMPLEX64=14]="COMPLEX64",r[r.COMPLEX128=15]="COMPLEX128",r[r.BFLOAT16=16]="BFLOAT16",r[r.FLOAT8E4M3FN=17]="FLOAT8E4M3FN",r[r.FLOAT8E4M3FNUZ=18]="FLOAT8E4M3FNUZ",r[r.FLOAT8E5M2=19]="FLOAT8E5M2",r[r.FLOAT8E5M2FNUZ=20]="FLOAT8E5M2FNUZ"})(t||(e.TensorDataType=t={}))}),mi=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Tensor=void 0;var l=a(fe()),u=gi(),p=class Qe{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsTensor(o,n){return(n||new Qe).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTensor(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Qe).__init(o.readInt32(o.position())+o.position(),o)}name(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}docString(o){let n=this.bb.__offset(this.bb_pos,6);return n?this.bb.__string(this.bb_pos+n,o):null}dims(o){let n=this.bb.__offset(this.bb_pos,8);return n?this.bb.readInt64(this.bb.__vector(this.bb_pos+n)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}dataType(){let o=this.bb.__offset(this.bb_pos,10);return o?this.bb.readInt32(this.bb_pos+o):u.TensorDataType.UNDEFINED}rawData(o){let n=this.bb.__offset(this.bb_pos,12);return n?this.bb.readUint8(this.bb.__vector(this.bb_pos+n)+o):0}rawDataLength(){let o=this.bb.__offset(this.bb_pos,12);return o?this.bb.__vector_len(this.bb_pos+o):0}rawDataArray(){let o=this.bb.__offset(this.bb_pos,12);return o?new Uint8Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+o),this.bb.__vector_len(this.bb_pos+o)):null}stringData(o,n){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.__string(this.bb.__vector(this.bb_pos+i)+o*4,n):null}stringDataLength(){let o=this.bb.__offset(this.bb_pos,14);return o?this.bb.__vector_len(this.bb_pos+o):0}externalDataOffset(){let o=this.bb.__offset(this.bb_pos,16);return o?this.bb.readInt64(this.bb_pos+o):BigInt("-1")}static startTensor(o){o.startObject(7)}static addName(o,n){o.addFieldOffset(0,n,0)}static addDocString(o,n){o.addFieldOffset(1,n,0)}static addDims(o,n){o.addFieldOffset(2,n,0)}static createDimsVector(o,n){o.startVector(8,n.length,8);for(let i=n.length-1;i>=0;i--)o.addInt64(n[i]);return o.endVector()}static startDimsVector(o,n){o.startVector(8,n,8)}static addDataType(o,n){o.addFieldInt32(3,n,u.TensorDataType.UNDEFINED)}static addRawData(o,n){o.addFieldOffset(4,n,0)}static createRawDataVector(o,n){o.startVector(1,n.length,1);for(let i=n.length-1;i>=0;i--)o.addInt8(n[i]);return o.endVector()}static startRawDataVector(o,n){o.startVector(1,n,1)}static addStringData(o,n){o.addFieldOffset(5,n,0)}static createStringDataVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startStringDataVector(o,n){o.startVector(4,n,4)}static addExternalDataOffset(o,n){o.addFieldInt64(6,n,BigInt("-1"))}static endTensor(o){return o.endObject()}static createTensor(o,n,i,s,c,h,f,g){return Qe.startTensor(o),Qe.addName(o,n),Qe.addDocString(o,i),Qe.addDims(o,s),Qe.addDataType(o,c),Qe.addRawData(o,h),Qe.addStringData(o,f),Qe.addExternalDataOffset(o,g),Qe.endTensor(o)}};e.Tensor=p}),Qf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SparseTensor=void 0;var l=a(fe()),u=mi(),p=class bs{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsSparseTensor(o,n){return(n||new bs).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSparseTensor(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new bs).__init(o.readInt32(o.position())+o.position(),o)}values(o){let n=this.bb.__offset(this.bb_pos,4);return n?(o||new u.Tensor).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}indices(o){let n=this.bb.__offset(this.bb_pos,6);return n?(o||new u.Tensor).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}dims(o){let n=this.bb.__offset(this.bb_pos,8);return n?this.bb.readInt64(this.bb.__vector(this.bb_pos+n)+o*8):BigInt(0)}dimsLength(){let o=this.bb.__offset(this.bb_pos,8);return o?this.bb.__vector_len(this.bb_pos+o):0}static startSparseTensor(o){o.startObject(3)}static addValues(o,n){o.addFieldOffset(0,n,0)}static addIndices(o,n){o.addFieldOffset(1,n,0)}static addDims(o,n){o.addFieldOffset(2,n,0)}static createDimsVector(o,n){o.startVector(8,n.length,8);for(let i=n.length-1;i>=0;i--)o.addInt64(n[i]);return o.endVector()}static startDimsVector(o,n){o.startVector(8,n,8)}static endSparseTensor(o){return o.endObject()}};e.SparseTensor=p}),Yf=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,n,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(n,i);(!c||("get"in c?!n.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return n[i]}}),Object.defineProperty(o,s,c)}:function(o,n,i,s){s===void 0&&(s=i),o[s]=n[i]}),r=e&&e.__setModuleDefault||(Object.create?function(o,n){Object.defineProperty(o,"default",{enumerable:!0,value:n})}:function(o,n){o.default=n}),a=e&&e.__importStar||(function(){var o=function(n){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},o(n)};return function(n){if(n&&n.__esModule)return n;var i={};if(n!=null)for(var s=o(n),c=0;c<s.length;c++)s[c]!=="default"&&t(i,n,s[c]);return r(i,n),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.MapType=void 0;var l=a(fe()),u=gi(),p=bi(),d=class ys{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}static getRootAsMapType(n,i){return(i||new ys).__init(n.readInt32(n.position())+n.position(),n)}static getSizePrefixedRootAsMapType(n,i){return n.setPosition(n.position()+l.SIZE_PREFIX_LENGTH),(i||new ys).__init(n.readInt32(n.position())+n.position(),n)}keyType(){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.readInt32(this.bb_pos+n):u.TensorDataType.UNDEFINED}valueType(n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new p.TypeInfo).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startMapType(n){n.startObject(2)}static addKeyType(n,i){n.addFieldInt32(0,i,u.TensorDataType.UNDEFINED)}static addValueType(n,i){n.addFieldOffset(1,i,0)}static endMapType(n){return n.endObject()}};e.MapType=d}),eg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.SequenceType=void 0;var l=a(fe()),u=bi(),p=class On{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsSequenceType(o,n){return(n||new On).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsSequenceType(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new On).__init(o.readInt32(o.position())+o.position(),o)}elemType(o){let n=this.bb.__offset(this.bb_pos,4);return n?(o||new u.TypeInfo).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}static startSequenceType(o){o.startObject(1)}static addElemType(o,n){o.addFieldOffset(0,n,0)}static endSequenceType(o){return o.endObject()}static createSequenceType(o,n){return On.startSequenceType(o),On.addElemType(o,n),On.endSequenceType(o)}};e.SequenceType=p}),tg=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValueType=void 0;var t;(function(r){r[r.UNKNOWN=0]="UNKNOWN",r[r.VALUE=1]="VALUE",r[r.PARAM=2]="PARAM"})(t||(e.DimensionValueType=t={}))}),ng=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DimensionValue=void 0;var l=a(fe()),u=tg(),p=class Dt{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsDimensionValue(o,n){return(n||new Dt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimensionValue(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Dt).__init(o.readInt32(o.position())+o.position(),o)}dimType(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readInt8(this.bb_pos+o):u.DimensionValueType.UNKNOWN}dimValue(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readInt64(this.bb_pos+o):BigInt("0")}dimParam(o){let n=this.bb.__offset(this.bb_pos,8);return n?this.bb.__string(this.bb_pos+n,o):null}static startDimensionValue(o){o.startObject(3)}static addDimType(o,n){o.addFieldInt8(0,n,u.DimensionValueType.UNKNOWN)}static addDimValue(o,n){o.addFieldInt64(1,n,BigInt("0"))}static addDimParam(o,n){o.addFieldOffset(2,n,0)}static endDimensionValue(o){return o.endObject()}static createDimensionValue(o,n,i,s){return Dt.startDimensionValue(o),Dt.addDimType(o,n),Dt.addDimValue(o,i),Dt.addDimParam(o,s),Dt.endDimensionValue(o)}};e.DimensionValue=p}),rg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Dimension=void 0;var l=a(fe()),u=ng(),p=class Yt{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsDimension(o,n){return(n||new Yt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDimension(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Yt).__init(o.readInt32(o.position())+o.position(),o)}value(o){let n=this.bb.__offset(this.bb_pos,4);return n?(o||new u.DimensionValue).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}denotation(o){let n=this.bb.__offset(this.bb_pos,6);return n?this.bb.__string(this.bb_pos+n,o):null}static startDimension(o){o.startObject(2)}static addValue(o,n){o.addFieldOffset(0,n,0)}static addDenotation(o,n){o.addFieldOffset(1,n,0)}static endDimension(o){return o.endObject()}static createDimension(o,n,i){return Yt.startDimension(o),Yt.addValue(o,n),Yt.addDenotation(o,i),Yt.endDimension(o)}};e.Dimension=p}),ig=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Shape=void 0;var l=a(fe()),u=rg(),p=class En{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsShape(o,n){return(n||new En).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsShape(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new En).__init(o.readInt32(o.position())+o.position(),o)}dim(o,n){let i=this.bb.__offset(this.bb_pos,4);return i?(n||new u.Dimension).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}dimLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startShape(o){o.startObject(1)}static addDim(o,n){o.addFieldOffset(0,n,0)}static createDimVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startDimVector(o,n){o.startVector(4,n,4)}static endShape(o){return o.endObject()}static createShape(o,n){return En.startShape(o),En.addDim(o,n),En.endShape(o)}};e.Shape=p}),og=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,n,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(n,i);(!c||("get"in c?!n.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return n[i]}}),Object.defineProperty(o,s,c)}:function(o,n,i,s){s===void 0&&(s=i),o[s]=n[i]}),r=e&&e.__setModuleDefault||(Object.create?function(o,n){Object.defineProperty(o,"default",{enumerable:!0,value:n})}:function(o,n){o.default=n}),a=e&&e.__importStar||(function(){var o=function(n){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},o(n)};return function(n){if(n&&n.__esModule)return n;var i={};if(n!=null)for(var s=o(n),c=0;c<s.length;c++)s[c]!=="default"&&t(i,n,s[c]);return r(i,n),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TensorTypeAndShape=void 0;var l=a(fe()),u=ig(),p=gi(),d=class _s{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}static getRootAsTensorTypeAndShape(n,i){return(i||new _s).__init(n.readInt32(n.position())+n.position(),n)}static getSizePrefixedRootAsTensorTypeAndShape(n,i){return n.setPosition(n.position()+l.SIZE_PREFIX_LENGTH),(i||new _s).__init(n.readInt32(n.position())+n.position(),n)}elemType(){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.readInt32(this.bb_pos+n):p.TensorDataType.UNDEFINED}shape(n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new u.Shape).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startTensorTypeAndShape(n){n.startObject(2)}static addElemType(n,i){n.addFieldInt32(0,i,p.TensorDataType.UNDEFINED)}static addShape(n,i){n.addFieldOffset(1,i,0)}static endTensorTypeAndShape(n){return n.endObject()}};e.TensorTypeAndShape=d}),sg=H(e=>{"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfoValue=void 0,e.unionToTypeInfoValue=u,e.unionListToTypeInfoValue=p;var t=Yf(),r=eg(),a=og(),l;(function(d){d[d.NONE=0]="NONE",d[d.tensor_type=1]="tensor_type",d[d.sequence_type=2]="sequence_type",d[d.map_type=3]="map_type"})(l||(e.TypeInfoValue=l={}));function u(d,o){switch(l[d]){case"NONE":return null;case"tensor_type":return o(new a.TensorTypeAndShape);case"sequence_type":return o(new r.SequenceType);case"map_type":return o(new t.MapType);default:return null}}function p(d,o,n){switch(l[d]){case"NONE":return null;case"tensor_type":return o(n,new a.TensorTypeAndShape);case"sequence_type":return o(n,new r.SequenceType);case"map_type":return o(n,new t.MapType);default:return null}}}),bi=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.TypeInfo=void 0;var l=a(fe()),u=sg(),p=class zt{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsTypeInfo(o,n){return(n||new zt).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsTypeInfo(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new zt).__init(o.readInt32(o.position())+o.position(),o)}denotation(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}valueType(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint8(this.bb_pos+o):u.TypeInfoValue.NONE}value(o){let n=this.bb.__offset(this.bb_pos,8);return n?this.bb.__union(o,this.bb_pos+n):null}static startTypeInfo(o){o.startObject(3)}static addDenotation(o,n){o.addFieldOffset(0,n,0)}static addValueType(o,n){o.addFieldInt8(1,n,u.TypeInfoValue.NONE)}static addValue(o,n){o.addFieldOffset(2,n,0)}static endTypeInfo(o){return o.endObject()}static createTypeInfo(o,n,i,s){return zt.startTypeInfo(o),zt.addDenotation(o,n),zt.addValueType(o,i),zt.addValue(o,s),zt.endTypeInfo(o)}};e.TypeInfo=p}),ag=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.ValueInfo=void 0;var l=a(fe()),u=bi(),p=class ws{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsValueInfo(o,n){return(n||new ws).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsValueInfo(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new ws).__init(o.readInt32(o.position())+o.position(),o)}name(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}docString(o){let n=this.bb.__offset(this.bb_pos,6);return n?this.bb.__string(this.bb_pos+n,o):null}type(o){let n=this.bb.__offset(this.bb_pos,8);return n?(o||new u.TypeInfo).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}static startValueInfo(o){o.startObject(3)}static addName(o,n){o.addFieldOffset(0,n,0)}static addDocString(o,n){o.addFieldOffset(1,n,0)}static addType(o,n){o.addFieldOffset(2,n,0)}static endValueInfo(o){return o.endObject()}};e.ValueInfo=p}),va=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(c,h,f,g){g===void 0&&(g=f);var y=Object.getOwnPropertyDescriptor(h,f);(!y||("get"in y?!h.__esModule:y.writable||y.configurable))&&(y={enumerable:!0,get:function(){return h[f]}}),Object.defineProperty(c,g,y)}:function(c,h,f,g){g===void 0&&(g=f),c[g]=h[f]}),r=e&&e.__setModuleDefault||(Object.create?function(c,h){Object.defineProperty(c,"default",{enumerable:!0,value:h})}:function(c,h){c.default=h}),a=e&&e.__importStar||(function(){var c=function(h){return c=Object.getOwnPropertyNames||function(f){var g=[];for(var y in f)Object.prototype.hasOwnProperty.call(f,y)&&(g[g.length]=y);return g},c(h)};return function(h){if(h&&h.__esModule)return h;var f={};if(h!=null)for(var g=c(h),y=0;y<g.length;y++)g[y]!=="default"&&t(f,h,g[y]);return r(f,h),f}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Graph=void 0;var l=a(fe()),u=Gf(),p=Wf(),d=Jf(),o=Qf(),n=mi(),i=ag(),s=class vs{constructor(){this.bb=null,this.bb_pos=0}__init(h,f){return this.bb_pos=h,this.bb=f,this}static getRootAsGraph(h,f){return(f||new vs).__init(h.readInt32(h.position())+h.position(),h)}static getSizePrefixedRootAsGraph(h,f){return h.setPosition(h.position()+l.SIZE_PREFIX_LENGTH),(f||new vs).__init(h.readInt32(h.position())+h.position(),h)}initializers(h,f){let g=this.bb.__offset(this.bb_pos,4);return g?(f||new n.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}initializersLength(){let h=this.bb.__offset(this.bb_pos,4);return h?this.bb.__vector_len(this.bb_pos+h):0}nodeArgs(h,f){let g=this.bb.__offset(this.bb_pos,6);return g?(f||new i.ValueInfo).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodeArgsLength(){let h=this.bb.__offset(this.bb_pos,6);return h?this.bb.__vector_len(this.bb_pos+h):0}nodes(h,f){let g=this.bb.__offset(this.bb_pos,8);return g?(f||new u.Node).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodesLength(){let h=this.bb.__offset(this.bb_pos,8);return h?this.bb.__vector_len(this.bb_pos+h):0}maxNodeIndex(){let h=this.bb.__offset(this.bb_pos,10);return h?this.bb.readUint32(this.bb_pos+h):0}nodeEdges(h,f){let g=this.bb.__offset(this.bb_pos,12);return g?(f||new p.NodeEdge).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}nodeEdgesLength(){let h=this.bb.__offset(this.bb_pos,12);return h?this.bb.__vector_len(this.bb_pos+h):0}inputs(h,f){let g=this.bb.__offset(this.bb_pos,14);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+h*4,f):null}inputsLength(){let h=this.bb.__offset(this.bb_pos,14);return h?this.bb.__vector_len(this.bb_pos+h):0}outputs(h,f){let g=this.bb.__offset(this.bb_pos,16);return g?this.bb.__string(this.bb.__vector(this.bb_pos+g)+h*4,f):null}outputsLength(){let h=this.bb.__offset(this.bb_pos,16);return h?this.bb.__vector_len(this.bb_pos+h):0}sparseInitializers(h,f){let g=this.bb.__offset(this.bb_pos,18);return g?(f||new o.SparseTensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+g)+h*4),this.bb):null}sparseInitializersLength(){let h=this.bb.__offset(this.bb_pos,18);return h?this.bb.__vector_len(this.bb_pos+h):0}runtimeOptimizations(h){let f=this.bb.__offset(this.bb_pos,20);return f?(h||new d.RuntimeOptimizations).__init(this.bb.__indirect(this.bb_pos+f),this.bb):null}static startGraph(h){h.startObject(9)}static addInitializers(h,f){h.addFieldOffset(0,f,0)}static createInitializersVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startInitializersVector(h,f){h.startVector(4,f,4)}static addNodeArgs(h,f){h.addFieldOffset(1,f,0)}static createNodeArgsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodeArgsVector(h,f){h.startVector(4,f,4)}static addNodes(h,f){h.addFieldOffset(2,f,0)}static createNodesVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodesVector(h,f){h.startVector(4,f,4)}static addMaxNodeIndex(h,f){h.addFieldInt32(3,f,0)}static addNodeEdges(h,f){h.addFieldOffset(4,f,0)}static createNodeEdgesVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startNodeEdgesVector(h,f){h.startVector(4,f,4)}static addInputs(h,f){h.addFieldOffset(5,f,0)}static createInputsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startInputsVector(h,f){h.startVector(4,f,4)}static addOutputs(h,f){h.addFieldOffset(6,f,0)}static createOutputsVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startOutputsVector(h,f){h.startVector(4,f,4)}static addSparseInitializers(h,f){h.addFieldOffset(7,f,0)}static createSparseInitializersVector(h,f){h.startVector(4,f.length,4);for(let g=f.length-1;g>=0;g--)h.addOffset(f[g]);return h.endVector()}static startSparseInitializersVector(h,f){h.startVector(4,f,4)}static addRuntimeOptimizations(h,f){h.addFieldOffset(8,f,0)}static endGraph(h){return h.endObject()}};e.Graph=s}),ug=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(n,i,s,c){c===void 0&&(c=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(n,c,h)}:function(n,i,s,c){c===void 0&&(c=s),n[c]=i[s]}),r=e&&e.__setModuleDefault||(Object.create?function(n,i){Object.defineProperty(n,"default",{enumerable:!0,value:i})}:function(n,i){n.default=i}),a=e&&e.__importStar||(function(){var n=function(i){return n=Object.getOwnPropertyNames||function(s){var c=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(c[c.length]=h);return c},n(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var c=n(i),h=0;h<c.length;h++)c[h]!=="default"&&t(s,i,c[h]);return r(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Attribute=void 0;var l=a(fe()),u=Uf(),p=va(),d=mi(),o=class xs{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsAttribute(i,s){return(s||new xs).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsAttribute(i,s){return i.setPosition(i.position()+l.SIZE_PREFIX_LENGTH),(s||new xs).__init(i.readInt32(i.position())+i.position(),i)}name(i){let s=this.bb.__offset(this.bb_pos,4);return s?this.bb.__string(this.bb_pos+s,i):null}docString(i){let s=this.bb.__offset(this.bb_pos,6);return s?this.bb.__string(this.bb_pos+s,i):null}type(){let i=this.bb.__offset(this.bb_pos,8);return i?this.bb.readInt32(this.bb_pos+i):u.AttributeType.UNDEFINED}f(){let i=this.bb.__offset(this.bb_pos,10);return i?this.bb.readFloat32(this.bb_pos+i):0}i(){let i=this.bb.__offset(this.bb_pos,12);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}s(i){let s=this.bb.__offset(this.bb_pos,14);return s?this.bb.__string(this.bb_pos+s,i):null}t(i){let s=this.bb.__offset(this.bb_pos,16);return s?(i||new d.Tensor).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}g(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new p.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}floats(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.readFloat32(this.bb.__vector(this.bb_pos+s)+i*4):0}floatsLength(){let i=this.bb.__offset(this.bb_pos,20);return i?this.bb.__vector_len(this.bb_pos+i):0}floatsArray(){let i=this.bb.__offset(this.bb_pos,20);return i?new Float32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+i),this.bb.__vector_len(this.bb_pos+i)):null}ints(i){let s=this.bb.__offset(this.bb_pos,22);return s?this.bb.readInt64(this.bb.__vector(this.bb_pos+s)+i*8):BigInt(0)}intsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}strings(i,s){let c=this.bb.__offset(this.bb_pos,24);return c?this.bb.__string(this.bb.__vector(this.bb_pos+c)+i*4,s):null}stringsLength(){let i=this.bb.__offset(this.bb_pos,24);return i?this.bb.__vector_len(this.bb_pos+i):0}tensors(i,s){let c=this.bb.__offset(this.bb_pos,26);return c?(s||new d.Tensor).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}tensorsLength(){let i=this.bb.__offset(this.bb_pos,26);return i?this.bb.__vector_len(this.bb_pos+i):0}graphs(i,s){let c=this.bb.__offset(this.bb_pos,28);return c?(s||new p.Graph).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}graphsLength(){let i=this.bb.__offset(this.bb_pos,28);return i?this.bb.__vector_len(this.bb_pos+i):0}static startAttribute(i){i.startObject(13)}static addName(i,s){i.addFieldOffset(0,s,0)}static addDocString(i,s){i.addFieldOffset(1,s,0)}static addType(i,s){i.addFieldInt32(2,s,u.AttributeType.UNDEFINED)}static addF(i,s){i.addFieldFloat32(3,s,0)}static addI(i,s){i.addFieldInt64(4,s,BigInt("0"))}static addS(i,s){i.addFieldOffset(5,s,0)}static addT(i,s){i.addFieldOffset(6,s,0)}static addG(i,s){i.addFieldOffset(7,s,0)}static addFloats(i,s){i.addFieldOffset(8,s,0)}static createFloatsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addFloat32(s[c]);return i.endVector()}static startFloatsVector(i,s){i.startVector(4,s,4)}static addInts(i,s){i.addFieldOffset(9,s,0)}static createIntsVector(i,s){i.startVector(8,s.length,8);for(let c=s.length-1;c>=0;c--)i.addInt64(s[c]);return i.endVector()}static startIntsVector(i,s){i.startVector(8,s,8)}static addStrings(i,s){i.addFieldOffset(10,s,0)}static createStringsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startStringsVector(i,s){i.startVector(4,s,4)}static addTensors(i,s){i.addFieldOffset(11,s,0)}static createTensorsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startTensorsVector(i,s){i.startVector(4,s,4)}static addGraphs(i,s){i.addFieldOffset(12,s,0)}static createGraphsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startGraphsVector(i,s){i.startVector(4,s,4)}static endAttribute(i){return i.endObject()}};e.Attribute=o}),lg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,d,o,n){n===void 0&&(n=o);var i=Object.getOwnPropertyDescriptor(d,o);(!i||("get"in i?!d.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(p,n,i)}:function(p,d,o,n){n===void 0&&(n=o),p[n]=d[o]}),r=e&&e.__setModuleDefault||(Object.create?function(p,d){Object.defineProperty(p,"default",{enumerable:!0,value:d})}:function(p,d){p.default=d}),a=e&&e.__importStar||(function(){var p=function(d){return p=Object.getOwnPropertyNames||function(o){var n=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(n[n.length]=i);return n},p(d)};return function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var n=p(d),i=0;i<n.length;i++)n[i]!=="default"&&t(o,d,n[i]);return r(o,d),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedKernelCreateInfos=void 0;var l=a(fe()),u=class en{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsDeprecatedKernelCreateInfos(d,o){return(o||new en).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsDeprecatedKernelCreateInfos(d,o){return d.setPosition(d.position()+l.SIZE_PREFIX_LENGTH),(o||new en).__init(d.readInt32(d.position())+d.position(),d)}nodeIndices(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.readUint32(this.bb.__vector(this.bb_pos+o)+d*4):0}nodeIndicesLength(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.__vector_len(this.bb_pos+d):0}nodeIndicesArray(){let d=this.bb.__offset(this.bb_pos,4);return d?new Uint32Array(this.bb.bytes().buffer,this.bb.bytes().byteOffset+this.bb.__vector(this.bb_pos+d),this.bb.__vector_len(this.bb_pos+d)):null}kernelDefHashes(d){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.readUint64(this.bb.__vector(this.bb_pos+o)+d*8):BigInt(0)}kernelDefHashesLength(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.__vector_len(this.bb_pos+d):0}static startDeprecatedKernelCreateInfos(d){d.startObject(2)}static addNodeIndices(d,o){d.addFieldOffset(0,o,0)}static createNodeIndicesVector(d,o){d.startVector(4,o.length,4);for(let n=o.length-1;n>=0;n--)d.addInt32(o[n]);return d.endVector()}static startNodeIndicesVector(d,o){d.startVector(4,o,4)}static addKernelDefHashes(d,o){d.addFieldOffset(1,o,0)}static createKernelDefHashesVector(d,o){d.startVector(8,o.length,8);for(let n=o.length-1;n>=0;n--)d.addInt64(o[n]);return d.endVector()}static startKernelDefHashesVector(d,o){d.startVector(8,o,8)}static endDeprecatedKernelCreateInfos(d){return d.endObject()}static createDeprecatedKernelCreateInfos(d,o,n){return en.startDeprecatedKernelCreateInfos(d),en.addNodeIndices(d,o),en.addKernelDefHashes(d,n),en.endDeprecatedKernelCreateInfos(d)}};e.DeprecatedKernelCreateInfos=u}),vv=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,d,o,n){n===void 0&&(n=o);var i=Object.getOwnPropertyDescriptor(d,o);(!i||("get"in i?!d.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(p,n,i)}:function(p,d,o,n){n===void 0&&(n=o),p[n]=d[o]}),r=e&&e.__setModuleDefault||(Object.create?function(p,d){Object.defineProperty(p,"default",{enumerable:!0,value:d})}:function(p,d){p.default=d}),a=e&&e.__importStar||(function(){var p=function(d){return p=Object.getOwnPropertyNames||function(o){var n=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(n[n.length]=i);return n},p(d)};return function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var n=p(d),i=0;i<n.length;i++)n[i]!=="default"&&t(o,d,n[i]);return r(o,d),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedNodeIndexAndKernelDefHash=void 0;var l=a(fe()),u=class tn{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsDeprecatedNodeIndexAndKernelDefHash(d,o){return(o||new tn).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsDeprecatedNodeIndexAndKernelDefHash(d,o){return d.setPosition(d.position()+l.SIZE_PREFIX_LENGTH),(o||new tn).__init(d.readInt32(d.position())+d.position(),d)}nodeIndex(){let d=this.bb.__offset(this.bb_pos,4);return d?this.bb.readUint32(this.bb_pos+d):0}kernelDefHash(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readUint64(this.bb_pos+d):BigInt("0")}static startDeprecatedNodeIndexAndKernelDefHash(d){d.startObject(2)}static addNodeIndex(d,o){d.addFieldInt32(0,o,0)}static addKernelDefHash(d,o){d.addFieldInt64(1,o,BigInt("0"))}static endDeprecatedNodeIndexAndKernelDefHash(d){return d.endObject()}static createDeprecatedNodeIndexAndKernelDefHash(d,o,n){return tn.startDeprecatedNodeIndexAndKernelDefHash(d),tn.addNodeIndex(d,o),tn.addKernelDefHash(d,n),tn.endDeprecatedNodeIndexAndKernelDefHash(d)}};e.DeprecatedNodeIndexAndKernelDefHash=u}),dg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSubGraphSessionState=void 0;var l=a(fe()),u=pg(),p=class $s{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsDeprecatedSubGraphSessionState(o,n){return(n||new $s).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsDeprecatedSubGraphSessionState(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new $s).__init(o.readInt32(o.position())+o.position(),o)}graphId(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}sessionState(o){let n=this.bb.__offset(this.bb_pos,6);return n?(o||new u.DeprecatedSessionState).__init(this.bb.__indirect(this.bb_pos+n),this.bb):null}static startDeprecatedSubGraphSessionState(o){o.startObject(2)}static addGraphId(o,n){o.addFieldOffset(0,n,0)}static addSessionState(o,n){o.addFieldOffset(1,n,0)}static endDeprecatedSubGraphSessionState(o){let n=o.endObject();return o.requiredField(n,4),n}};e.DeprecatedSubGraphSessionState=p}),pg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,n,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(n,i);(!c||("get"in c?!n.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return n[i]}}),Object.defineProperty(o,s,c)}:function(o,n,i,s){s===void 0&&(s=i),o[s]=n[i]}),r=e&&e.__setModuleDefault||(Object.create?function(o,n){Object.defineProperty(o,"default",{enumerable:!0,value:n})}:function(o,n){o.default=n}),a=e&&e.__importStar||(function(){var o=function(n){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},o(n)};return function(n){if(n&&n.__esModule)return n;var i={};if(n!=null)for(var s=o(n),c=0;c<s.length;c++)s[c]!=="default"&&t(i,n,s[c]);return r(i,n),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.DeprecatedSessionState=void 0;var l=a(fe()),u=lg(),p=dg(),d=class nn{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}static getRootAsDeprecatedSessionState(n,i){return(i||new nn).__init(n.readInt32(n.position())+n.position(),n)}static getSizePrefixedRootAsDeprecatedSessionState(n,i){return n.setPosition(n.position()+l.SIZE_PREFIX_LENGTH),(i||new nn).__init(n.readInt32(n.position())+n.position(),n)}kernels(n){let i=this.bb.__offset(this.bb_pos,4);return i?(n||new u.DeprecatedKernelCreateInfos).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}subGraphSessionStates(n,i){let s=this.bb.__offset(this.bb_pos,6);return s?(i||new p.DeprecatedSubGraphSessionState).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+s)+n*4),this.bb):null}subGraphSessionStatesLength(){let n=this.bb.__offset(this.bb_pos,6);return n?this.bb.__vector_len(this.bb_pos+n):0}static startDeprecatedSessionState(n){n.startObject(2)}static addKernels(n,i){n.addFieldOffset(0,i,0)}static addSubGraphSessionStates(n,i){n.addFieldOffset(1,i,0)}static createSubGraphSessionStatesVector(n,i){n.startVector(4,i.length,4);for(let s=i.length-1;s>=0;s--)n.addOffset(i[s]);return n.endVector()}static startSubGraphSessionStatesVector(n,i){n.startVector(4,i,4)}static endDeprecatedSessionState(n){return n.endObject()}static createDeprecatedSessionState(n,i,s){return nn.startDeprecatedSessionState(n),nn.addKernels(n,i),nn.addSubGraphSessionStates(n,s),nn.endDeprecatedSessionState(n)}};e.DeprecatedSessionState=d}),cg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrArgsEntry=void 0;var l=a(fe()),u=Vf(),p=class rn{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsKernelTypeStrArgsEntry(o,n){return(n||new rn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrArgsEntry(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new rn).__init(o.readInt32(o.position())+o.position(),o)}kernelTypeStr(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}args(o,n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new u.ArgTypeAndIndex).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}argsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrArgsEntry(o){o.startObject(2)}static addKernelTypeStr(o,n){o.addFieldOffset(0,n,0)}static addArgs(o,n){o.addFieldOffset(1,n,0)}static createArgsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startArgsVector(o,n){o.startVector(4,n,4)}static endKernelTypeStrArgsEntry(o){let n=o.endObject();return o.requiredField(n,4),n}static createKernelTypeStrArgsEntry(o,n,i){return rn.startKernelTypeStrArgsEntry(o),rn.addKernelTypeStr(o,n),rn.addArgs(o,i),rn.endKernelTypeStrArgsEntry(o)}};e.KernelTypeStrArgsEntry=p}),hg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OpIdKernelTypeStrArgsEntry=void 0;var l=a(fe()),u=cg(),p=class on{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsOpIdKernelTypeStrArgsEntry(o,n){return(n||new on).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsOpIdKernelTypeStrArgsEntry(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new on).__init(o.readInt32(o.position())+o.position(),o)}opId(o){let n=this.bb.__offset(this.bb_pos,4);return n?this.bb.__string(this.bb_pos+n,o):null}kernelTypeStrArgs(o,n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new u.KernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}kernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__vector_len(this.bb_pos+o):0}static startOpIdKernelTypeStrArgsEntry(o){o.startObject(2)}static addOpId(o,n){o.addFieldOffset(0,n,0)}static addKernelTypeStrArgs(o,n){o.addFieldOffset(1,n,0)}static createKernelTypeStrArgsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startKernelTypeStrArgsVector(o,n){o.startVector(4,n,4)}static endOpIdKernelTypeStrArgsEntry(o){let n=o.endObject();return o.requiredField(n,4),n}static createOpIdKernelTypeStrArgsEntry(o,n,i){return on.startOpIdKernelTypeStrArgsEntry(o),on.addOpId(o,n),on.addKernelTypeStrArgs(o,i),on.endOpIdKernelTypeStrArgsEntry(o)}};e.OpIdKernelTypeStrArgsEntry=p}),fg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(d,o,n,i){i===void 0&&(i=n);var s=Object.getOwnPropertyDescriptor(o,n);(!s||("get"in s?!o.__esModule:s.writable||s.configurable))&&(s={enumerable:!0,get:function(){return o[n]}}),Object.defineProperty(d,i,s)}:function(d,o,n,i){i===void 0&&(i=n),d[i]=o[n]}),r=e&&e.__setModuleDefault||(Object.create?function(d,o){Object.defineProperty(d,"default",{enumerable:!0,value:o})}:function(d,o){d.default=o}),a=e&&e.__importStar||(function(){var d=function(o){return d=Object.getOwnPropertyNames||function(n){var i=[];for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&(i[i.length]=s);return i},d(o)};return function(o){if(o&&o.__esModule)return o;var n={};if(o!=null)for(var i=d(o),s=0;s<i.length;s++)i[s]!=="default"&&t(n,o,i[s]);return r(n,o),n}})();Object.defineProperty(e,"__esModule",{value:!0}),e.KernelTypeStrResolver=void 0;var l=a(fe()),u=hg(),p=class Pn{constructor(){this.bb=null,this.bb_pos=0}__init(o,n){return this.bb_pos=o,this.bb=n,this}static getRootAsKernelTypeStrResolver(o,n){return(n||new Pn).__init(o.readInt32(o.position())+o.position(),o)}static getSizePrefixedRootAsKernelTypeStrResolver(o,n){return o.setPosition(o.position()+l.SIZE_PREFIX_LENGTH),(n||new Pn).__init(o.readInt32(o.position())+o.position(),o)}opKernelTypeStrArgs(o,n){let i=this.bb.__offset(this.bb_pos,4);return i?(n||new u.OpIdKernelTypeStrArgsEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+i)+o*4),this.bb):null}opKernelTypeStrArgsLength(){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__vector_len(this.bb_pos+o):0}static startKernelTypeStrResolver(o){o.startObject(1)}static addOpKernelTypeStrArgs(o,n){o.addFieldOffset(0,n,0)}static createOpKernelTypeStrArgsVector(o,n){o.startVector(4,n.length,4);for(let i=n.length-1;i>=0;i--)o.addOffset(n[i]);return o.endVector()}static startOpKernelTypeStrArgsVector(o,n){o.startVector(4,n,4)}static endKernelTypeStrResolver(o){return o.endObject()}static createKernelTypeStrResolver(o,n){return Pn.startKernelTypeStrResolver(o),Pn.addOpKernelTypeStrArgs(o,n),Pn.endKernelTypeStrResolver(o)}};e.KernelTypeStrResolver=p}),gg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,d,o,n){n===void 0&&(n=o);var i=Object.getOwnPropertyDescriptor(d,o);(!i||("get"in i?!d.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(p,n,i)}:function(p,d,o,n){n===void 0&&(n=o),p[n]=d[o]}),r=e&&e.__setModuleDefault||(Object.create?function(p,d){Object.defineProperty(p,"default",{enumerable:!0,value:d})}:function(p,d){p.default=d}),a=e&&e.__importStar||(function(){var p=function(d){return p=Object.getOwnPropertyNames||function(o){var n=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(n[n.length]=i);return n},p(d)};return function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var n=p(d),i=0;i<n.length;i++)n[i]!=="default"&&t(o,d,n[i]);return r(o,d),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.OperatorSetId=void 0;var l=a(fe()),u=class sn{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsOperatorSetId(d,o){return(o||new sn).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsOperatorSetId(d,o){return d.setPosition(d.position()+l.SIZE_PREFIX_LENGTH),(o||new sn).__init(d.readInt32(d.position())+d.position(),d)}domain(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,d):null}version(){let d=this.bb.__offset(this.bb_pos,6);return d?this.bb.readInt64(this.bb_pos+d):BigInt("0")}static startOperatorSetId(d){d.startObject(2)}static addDomain(d,o){d.addFieldOffset(0,o,0)}static addVersion(d,o){d.addFieldInt64(1,o,BigInt("0"))}static endOperatorSetId(d){return d.endObject()}static createOperatorSetId(d,o,n){return sn.startOperatorSetId(d),sn.addDomain(d,o),sn.addVersion(d,n),sn.endOperatorSetId(d)}};e.OperatorSetId=u}),mg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(p,d,o,n){n===void 0&&(n=o);var i=Object.getOwnPropertyDescriptor(d,o);(!i||("get"in i?!d.__esModule:i.writable||i.configurable))&&(i={enumerable:!0,get:function(){return d[o]}}),Object.defineProperty(p,n,i)}:function(p,d,o,n){n===void 0&&(n=o),p[n]=d[o]}),r=e&&e.__setModuleDefault||(Object.create?function(p,d){Object.defineProperty(p,"default",{enumerable:!0,value:d})}:function(p,d){p.default=d}),a=e&&e.__importStar||(function(){var p=function(d){return p=Object.getOwnPropertyNames||function(o){var n=[];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(n[n.length]=i);return n},p(d)};return function(d){if(d&&d.__esModule)return d;var o={};if(d!=null)for(var n=p(d),i=0;i<n.length;i++)n[i]!=="default"&&t(o,d,n[i]);return r(o,d),o}})();Object.defineProperty(e,"__esModule",{value:!0}),e.StringStringEntry=void 0;var l=a(fe()),u=class an{constructor(){this.bb=null,this.bb_pos=0}__init(d,o){return this.bb_pos=d,this.bb=o,this}static getRootAsStringStringEntry(d,o){return(o||new an).__init(d.readInt32(d.position())+d.position(),d)}static getSizePrefixedRootAsStringStringEntry(d,o){return d.setPosition(d.position()+l.SIZE_PREFIX_LENGTH),(o||new an).__init(d.readInt32(d.position())+d.position(),d)}key(d){let o=this.bb.__offset(this.bb_pos,4);return o?this.bb.__string(this.bb_pos+o,d):null}value(d){let o=this.bb.__offset(this.bb_pos,6);return o?this.bb.__string(this.bb_pos+o,d):null}static startStringStringEntry(d){d.startObject(2)}static addKey(d,o){d.addFieldOffset(0,o,0)}static addValue(d,o){d.addFieldOffset(1,o,0)}static endStringStringEntry(d){return d.endObject()}static createStringStringEntry(d,o,n){return an.startStringStringEntry(d),an.addKey(d,o),an.addValue(d,n),an.endStringStringEntry(d)}};e.StringStringEntry=u}),bg=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(n,i,s,c){c===void 0&&(c=s);var h=Object.getOwnPropertyDescriptor(i,s);(!h||("get"in h?!i.__esModule:h.writable||h.configurable))&&(h={enumerable:!0,get:function(){return i[s]}}),Object.defineProperty(n,c,h)}:function(n,i,s,c){c===void 0&&(c=s),n[c]=i[s]}),r=e&&e.__setModuleDefault||(Object.create?function(n,i){Object.defineProperty(n,"default",{enumerable:!0,value:i})}:function(n,i){n.default=i}),a=e&&e.__importStar||(function(){var n=function(i){return n=Object.getOwnPropertyNames||function(s){var c=[];for(var h in s)Object.prototype.hasOwnProperty.call(s,h)&&(c[c.length]=h);return c},n(i)};return function(i){if(i&&i.__esModule)return i;var s={};if(i!=null)for(var c=n(i),h=0;h<c.length;h++)c[h]!=="default"&&t(s,i,c[h]);return r(s,i),s}})();Object.defineProperty(e,"__esModule",{value:!0}),e.Model=void 0;var l=a(fe()),u=va(),p=gg(),d=mg(),o=class Ts{constructor(){this.bb=null,this.bb_pos=0}__init(i,s){return this.bb_pos=i,this.bb=s,this}static getRootAsModel(i,s){return(s||new Ts).__init(i.readInt32(i.position())+i.position(),i)}static getSizePrefixedRootAsModel(i,s){return i.setPosition(i.position()+l.SIZE_PREFIX_LENGTH),(s||new Ts).__init(i.readInt32(i.position())+i.position(),i)}irVersion(){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}opsetImport(i,s){let c=this.bb.__offset(this.bb_pos,6);return c?(s||new p.OperatorSetId).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}opsetImportLength(){let i=this.bb.__offset(this.bb_pos,6);return i?this.bb.__vector_len(this.bb_pos+i):0}producerName(i){let s=this.bb.__offset(this.bb_pos,8);return s?this.bb.__string(this.bb_pos+s,i):null}producerVersion(i){let s=this.bb.__offset(this.bb_pos,10);return s?this.bb.__string(this.bb_pos+s,i):null}domain(i){let s=this.bb.__offset(this.bb_pos,12);return s?this.bb.__string(this.bb_pos+s,i):null}modelVersion(){let i=this.bb.__offset(this.bb_pos,14);return i?this.bb.readInt64(this.bb_pos+i):BigInt("0")}docString(i){let s=this.bb.__offset(this.bb_pos,16);return s?this.bb.__string(this.bb_pos+s,i):null}graph(i){let s=this.bb.__offset(this.bb_pos,18);return s?(i||new u.Graph).__init(this.bb.__indirect(this.bb_pos+s),this.bb):null}graphDocString(i){let s=this.bb.__offset(this.bb_pos,20);return s?this.bb.__string(this.bb_pos+s,i):null}metadataProps(i,s){let c=this.bb.__offset(this.bb_pos,22);return c?(s||new d.StringStringEntry).__init(this.bb.__indirect(this.bb.__vector(this.bb_pos+c)+i*4),this.bb):null}metadataPropsLength(){let i=this.bb.__offset(this.bb_pos,22);return i?this.bb.__vector_len(this.bb_pos+i):0}static startModel(i){i.startObject(10)}static addIrVersion(i,s){i.addFieldInt64(0,s,BigInt("0"))}static addOpsetImport(i,s){i.addFieldOffset(1,s,0)}static createOpsetImportVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startOpsetImportVector(i,s){i.startVector(4,s,4)}static addProducerName(i,s){i.addFieldOffset(2,s,0)}static addProducerVersion(i,s){i.addFieldOffset(3,s,0)}static addDomain(i,s){i.addFieldOffset(4,s,0)}static addModelVersion(i,s){i.addFieldInt64(5,s,BigInt("0"))}static addDocString(i,s){i.addFieldOffset(6,s,0)}static addGraph(i,s){i.addFieldOffset(7,s,0)}static addGraphDocString(i,s){i.addFieldOffset(8,s,0)}static addMetadataProps(i,s){i.addFieldOffset(9,s,0)}static createMetadataPropsVector(i,s){i.startVector(4,s.length,4);for(let c=s.length-1;c>=0;c--)i.addOffset(s[c]);return i.endVector()}static startMetadataPropsVector(i,s){i.startVector(4,s,4)}static endModel(i){return i.endObject()}};e.Model=o}),xv=H(e=>{"use strict";var t=e&&e.__createBinding||(Object.create?function(o,n,i,s){s===void 0&&(s=i);var c=Object.getOwnPropertyDescriptor(n,i);(!c||("get"in c?!n.__esModule:c.writable||c.configurable))&&(c={enumerable:!0,get:function(){return n[i]}}),Object.defineProperty(o,s,c)}:function(o,n,i,s){s===void 0&&(s=i),o[s]=n[i]}),r=e&&e.__setModuleDefault||(Object.create?function(o,n){Object.defineProperty(o,"default",{enumerable:!0,value:n})}:function(o,n){o.default=n}),a=e&&e.__importStar||(function(){var o=function(n){return o=Object.getOwnPropertyNames||function(i){var s=[];for(var c in i)Object.prototype.hasOwnProperty.call(i,c)&&(s[s.length]=c);return s},o(n)};return function(n){if(n&&n.__esModule)return n;var i={};if(n!=null)for(var s=o(n),c=0;c<s.length;c++)s[c]!=="default"&&t(i,n,s[c]);return r(i,n),i}})();Object.defineProperty(e,"__esModule",{value:!0}),e.InferenceSession=void 0;var l=a(fe()),u=fg(),p=bg(),d=class Is{constructor(){this.bb=null,this.bb_pos=0}__init(n,i){return this.bb_pos=n,this.bb=i,this}static getRootAsInferenceSession(n,i){return(i||new Is).__init(n.readInt32(n.position())+n.position(),n)}static getSizePrefixedRootAsInferenceSession(n,i){return n.setPosition(n.position()+l.SIZE_PREFIX_LENGTH),(i||new Is).__init(n.readInt32(n.position())+n.position(),n)}static bufferHasIdentifier(n){return n.__has_identifier("ORTM")}ortVersion(n){let i=this.bb.__offset(this.bb_pos,4);return i?this.bb.__string(this.bb_pos+i,n):null}model(n){let i=this.bb.__offset(this.bb_pos,6);return i?(n||new p.Model).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}kernelTypeStrResolver(n){let i=this.bb.__offset(this.bb_pos,10);return i?(n||new u.KernelTypeStrResolver).__init(this.bb.__indirect(this.bb_pos+i),this.bb):null}static startInferenceSession(n){n.startObject(4)}static addOrtVersion(n,i){n.addFieldOffset(0,i,0)}static addModel(n,i){n.addFieldOffset(1,i,0)}static addKernelTypeStrResolver(n,i){n.addFieldOffset(3,i,0)}static endInferenceSession(n){return n.endObject()}static finishInferenceSessionBuffer(n,i){n.finish(i,"ORTM")}static finishSizePrefixedInferenceSessionBuffer(n,i){n.finish(i,"ORTM",!0)}};e.InferenceSession=d}),$v,Tv,Ss,lt,Iv,Sv,Ov,Ev,Pv,kv,Av,Dv,yg,_g,zv,Nv,Cv,Rv,wg,Bv,Mv,Fv,jv,Lv,Vv,Uv,qv,Gv,Hv,Wv,Kv,Xv,Jr,vg,Zv,xg,Jv,Qv=I(()=>{"use strict";$v=ee(Rf()),Tv=ee(Vf()),Ss=ee(ug()),lt=ee(Uf()),Iv=ee(lg()),Sv=ee(vv()),Ov=ee(pg()),Ev=ee(dg()),Pv=ee(rg()),kv=ee(ng()),Av=ee(tg()),Dv=ee(Hf()),yg=ee(va()),_g=ee(xv()),zv=ee(cg()),Nv=ee(fg()),Cv=ee(Yf()),Rv=ee(bg()),wg=ee(Gf()),Bv=ee(Wf()),Mv=ee(qf()),Fv=ee(Kf()),jv=ee(hg()),Lv=ee(gg()),Vv=ee(Xf()),Uv=ee(Zf()),qv=ee(Jf()),Gv=ee(eg()),Hv=ee(ig()),Wv=ee(Qf()),Kv=ee(mg()),Xv=ee(mi()),Jr=ee(gi()),vg=ee(og()),Zv=ee(bi()),xg=ee(sg()),Jv=ee(ag())}),yi=I(()=>{"use strict";Qv()}),Yv=H((e,t)=>{"use strict";t.exports=r;function r(a,l){for(var u=new Array(arguments.length-1),p=0,d=2,o=!0;d<arguments.length;)u[p++]=arguments[d++];return new Promise(function(n,i){u[p]=function(s){if(o)if(o=!1,s)i(s);else{for(var c=new Array(arguments.length-1),h=0;h<c.length;)c[h++]=arguments[h];n.apply(null,c)}};try{a.apply(l||null,u)}catch(s){o&&(o=!1,i(s))}})}}),e1=H(e=>{"use strict";var t=e;t.length=function(p){var d=p.length;if(!d)return 0;for(var o=0;--d%4>1&&p.charAt(d)==="=";)++o;return Math.ceil(p.length*3)/4-o};var r=new Array(64),a=new Array(123);for(l=0;l<64;)a[r[l]=l<26?l+65:l<52?l+71:l<62?l-4:l-59|43]=l++;var l;t.encode=function(p,d,o){for(var n=null,i=[],s=0,c=0,h;d<o;){var f=p[d++];switch(c){case 0:i[s++]=r[f>>2],h=(f&3)<<4,c=1;break;case 1:i[s++]=r[h|f>>4],h=(f&15)<<2,c=2;break;case 2:i[s++]=r[h|f>>6],i[s++]=r[f&63],c=0;break}s>8191&&((n||(n=[])).push(String.fromCharCode.apply(String,i)),s=0)}return c&&(i[s++]=r[h],i[s++]=61,c===1&&(i[s++]=61)),n?(s&&n.push(String.fromCharCode.apply(String,i.slice(0,s))),n.join("")):String.fromCharCode.apply(String,i.slice(0,s))};var u="invalid encoding";t.decode=function(p,d,o){for(var n=o,i=0,s,c=0;c<p.length;){var h=p.charCodeAt(c++);if(h===61&&i>1)break;if((h=a[h])===void 0)throw Error(u);switch(i){case 0:s=h,i=1;break;case 1:d[o++]=s<<2|(h&48)>>4,s=h,i=2;break;case 2:d[o++]=(s&15)<<4|(h&60)>>2,s=h,i=3;break;case 3:d[o++]=(s&3)<<6|h,i=0;break}}if(i===1)throw Error(u);return o-n},t.test=function(p){return/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(p)}}),t1=H((e,t)=>{"use strict";t.exports=r;function r(){this._listeners=Object.create(null)}r.prototype.on=function(a,l,u){return(this._listeners[a]||(this._listeners[a]=[])).push({fn:l,ctx:u||this}),this},r.prototype.off=function(a,l){if(a===void 0)this._listeners=Object.create(null);else if(l===void 0)this._listeners[a]=[];else{var u=this._listeners[a];if(!u)return this;for(var p=0;p<u.length;)u[p].fn===l?u.splice(p,1):++p}return this},r.prototype.emit=function(a){var l=this._listeners[a];if(l){for(var u=[],p=1;p<arguments.length;)u.push(arguments[p++]);for(p=0;p<l.length;)l[p].fn.apply(l[p++].ctx,u)}return this}}),n1=H((e,t)=>{"use strict";t.exports=r(r);function r(d){return typeof Float32Array<"u"?(function(){var o=new Float32Array([-0]),n=new Uint8Array(o.buffer),i=n[3]===128;function s(g,y,b){o[0]=g,y[b]=n[0],y[b+1]=n[1],y[b+2]=n[2],y[b+3]=n[3]}function c(g,y,b){o[0]=g,y[b]=n[3],y[b+1]=n[2],y[b+2]=n[1],y[b+3]=n[0]}d.writeFloatLE=i?s:c,d.writeFloatBE=i?c:s;function h(g,y){return n[0]=g[y],n[1]=g[y+1],n[2]=g[y+2],n[3]=g[y+3],o[0]}function f(g,y){return n[3]=g[y],n[2]=g[y+1],n[1]=g[y+2],n[0]=g[y+3],o[0]}d.readFloatLE=i?h:f,d.readFloatBE=i?f:h})():(function(){function o(i,s,c,h){var f=s<0?1:0;if(f&&(s=-s),s===0)i(1/s>0?0:2147483648,c,h);else if(isNaN(s))i(2143289344,c,h);else if(s>34028234663852886e22)i((f<<31|2139095040)>>>0,c,h);else if(s<11754943508222875e-54)i((f<<31|Math.round(s/1401298464324817e-60))>>>0,c,h);else{var g=Math.floor(Math.log(s)/Math.LN2),y=Math.round(s*Math.pow(2,-g)*8388608)&8388607;i((f<<31|g+127<<23|y)>>>0,c,h)}}d.writeFloatLE=o.bind(null,a),d.writeFloatBE=o.bind(null,l);function n(i,s,c){var h=i(s,c),f=(h>>31)*2+1,g=h>>>23&255,y=h&8388607;return g===255?y?NaN:f*(1/0):g===0?f*1401298464324817e-60*y:f*Math.pow(2,g-150)*(y+8388608)}d.readFloatLE=n.bind(null,u),d.readFloatBE=n.bind(null,p)})(),typeof Float64Array<"u"?(function(){var o=new Float64Array([-0]),n=new Uint8Array(o.buffer),i=n[7]===128;function s(g,y,b){o[0]=g,y[b]=n[0],y[b+1]=n[1],y[b+2]=n[2],y[b+3]=n[3],y[b+4]=n[4],y[b+5]=n[5],y[b+6]=n[6],y[b+7]=n[7]}function c(g,y,b){o[0]=g,y[b]=n[7],y[b+1]=n[6],y[b+2]=n[5],y[b+3]=n[4],y[b+4]=n[3],y[b+5]=n[2],y[b+6]=n[1],y[b+7]=n[0]}d.writeDoubleLE=i?s:c,d.writeDoubleBE=i?c:s;function h(g,y){return n[0]=g[y],n[1]=g[y+1],n[2]=g[y+2],n[3]=g[y+3],n[4]=g[y+4],n[5]=g[y+5],n[6]=g[y+6],n[7]=g[y+7],o[0]}function f(g,y){return n[7]=g[y],n[6]=g[y+1],n[5]=g[y+2],n[4]=g[y+3],n[3]=g[y+4],n[2]=g[y+5],n[1]=g[y+6],n[0]=g[y+7],o[0]}d.readDoubleLE=i?h:f,d.readDoubleBE=i?f:h})():(function(){function o(i,s,c,h,f,g){var y=h<0?1:0;if(y&&(h=-h),h===0)i(0,f,g+s),i(1/h>0?0:2147483648,f,g+c);else if(isNaN(h))i(0,f,g+s),i(2146959360,f,g+c);else if(h>17976931348623157e292)i(0,f,g+s),i((y<<31|2146435072)>>>0,f,g+c);else{var b;if(h<22250738585072014e-324)b=h/5e-324,i(b>>>0,f,g+s),i((y<<31|b/4294967296)>>>0,f,g+c);else{var m=Math.floor(Math.log(h)/Math.LN2);m===1024&&(m=1023),b=h*Math.pow(2,-m),i(b*4503599627370496>>>0,f,g+s),i((y<<31|m+1023<<20|b*1048576&1048575)>>>0,f,g+c)}}}d.writeDoubleLE=o.bind(null,a,0,4),d.writeDoubleBE=o.bind(null,l,4,0);function n(i,s,c,h,f){var g=i(h,f+s),y=i(h,f+c),b=(y>>31)*2+1,m=y>>>20&2047,_=4294967296*(y&1048575)+g;return m===2047?_?NaN:b*(1/0):m===0?b*5e-324*_:b*Math.pow(2,m-1075)*(_+4503599627370496)}d.readDoubleLE=n.bind(null,u,0,4),d.readDoubleBE=n.bind(null,p,4,0)})(),d}function a(d,o,n){o[n]=d&255,o[n+1]=d>>>8&255,o[n+2]=d>>>16&255,o[n+3]=d>>>24}function l(d,o,n){o[n]=d>>>24,o[n+1]=d>>>16&255,o[n+2]=d>>>8&255,o[n+3]=d&255}function u(d,o){return(d[o]|d[o+1]<<8|d[o+2]<<16|d[o+3]<<24)>>>0}function p(d,o){return(d[o]<<24|d[o+1]<<16|d[o+2]<<8|d[o+3])>>>0}}),r1=H((e,t)=>{"use strict";t.exports=r;function r(a){try{if(typeof us!="function")return null;var l=us(a);return l&&(l.length||Object.keys(l).length)?l:null}catch{return null}}}),i1=H(e=>{"use strict";var t=e,r="�";t.length=function(a){for(var l=0,u=0,p=0;p<a.length;++p)u=a.charCodeAt(p),u<128?l+=1:u<2048?l+=2:(u&64512)===55296&&(a.charCodeAt(p+1)&64512)===56320?(++p,l+=4):l+=3;return l},t.read=function(a,l,u){if(u-l<1)return"";for(var p="",d=l;d<u;){var o=a[d++];if(o<=127)p+=String.fromCharCode(o);else if(o>=192&&o<224){var n=(o&31)<<6|a[d++]&63;p+=n>=128?String.fromCharCode(n):r}else if(o>=224&&o<240){var i=(o&15)<<12|(a[d++]&63)<<6|a[d++]&63;p+=i>=2048?String.fromCharCode(i):r}else if(o>=240){var s=(o&7)<<18|(a[d++]&63)<<12|(a[d++]&63)<<6|a[d++]&63;s<65536||s>1114111?p+=r:(s-=65536,p+=String.fromCharCode(55296+(s>>10)),p+=String.fromCharCode(56320+(s&1023)))}}return p},t.write=function(a,l,u){for(var p=u,d,o,n=0;n<a.length;++n)d=a.charCodeAt(n),d<128?l[u++]=d:d<2048?(l[u++]=d>>6|192,l[u++]=d&63|128):(d&64512)===55296&&((o=a.charCodeAt(n+1))&64512)===56320?(d=65536+((d&1023)<<10)+(o&1023),++n,l[u++]=d>>18|240,l[u++]=d>>12&63|128,l[u++]=d>>6&63|128,l[u++]=d&63|128):(l[u++]=d>>12|224,l[u++]=d>>6&63|128,l[u++]=d&63|128);return u-p}}),o1=H((e,t)=>{"use strict";t.exports=r;function r(a,l,u){var p=u||8192,d=p>>>1,o=null,n=p;return function(i){if(i<1||i>d)return a(i);n+i>p&&(o=a(p),n=0);var s=l.call(o,n,n+=i);return n&7&&(n=(n|7)+1),s}}}),s1=H((e,t)=>{"use strict";t.exports=a;var r=vn();function a(d,o){this.lo=d>>>0,this.hi=o>>>0}var l=a.zero=new a(0,0);l.toNumber=function(){return 0},l.zzEncode=l.zzDecode=function(){return this},l.length=function(){return 1};var u=a.zeroHash="\0\0\0\0\0\0\0\0";a.fromNumber=function(d){if(d===0)return l;var o=d<0;o&&(d=-d);var n=d>>>0,i=(d-n)/4294967296>>>0;return o&&(i=~i>>>0,n=~n>>>0,++n>4294967295&&(n=0,++i>4294967295&&(i=0))),new a(n,i)},a.from=function(d){if(typeof d=="number")return a.fromNumber(d);if(r.isString(d))if(r.Long)d=r.Long.fromString(d);else return a.fromNumber(parseInt(d,10));return d.low||d.high?new a(d.low>>>0,d.high>>>0):l},a.prototype.toNumber=function(d){if(!d&&this.hi>>>31){var o=~this.lo+1>>>0,n=~this.hi>>>0;return o||(n=n+1>>>0),-(o+n*4294967296)}return this.lo+this.hi*4294967296},a.prototype.toLong=function(d){return r.Long?new r.Long(this.lo|0,this.hi|0,!!d):{low:this.lo|0,high:this.hi|0,unsigned:!!d}};var p=String.prototype.charCodeAt;a.fromHash=function(d){return d===u?l:new a((p.call(d,0)|p.call(d,1)<<8|p.call(d,2)<<16|p.call(d,3)<<24)>>>0,(p.call(d,4)|p.call(d,5)<<8|p.call(d,6)<<16|p.call(d,7)<<24)>>>0)},a.prototype.toHash=function(){return String.fromCharCode(this.lo&255,this.lo>>>8&255,this.lo>>>16&255,this.lo>>>24,this.hi&255,this.hi>>>8&255,this.hi>>>16&255,this.hi>>>24)},a.prototype.zzEncode=function(){var d=this.hi>>31;return this.hi=((this.hi<<1|this.lo>>>31)^d)>>>0,this.lo=(this.lo<<1^d)>>>0,this},a.prototype.zzDecode=function(){var d=-(this.lo&1);return this.lo=((this.lo>>>1|this.hi<<31)^d)>>>0,this.hi=(this.hi>>>1^d)>>>0,this},a.prototype.length=function(){var d=this.lo,o=(this.lo>>>28|this.hi<<4)>>>0,n=this.hi>>>24;return n===0?o===0?d<16384?d<128?1:2:d<2097152?3:4:o<16384?o<128?5:6:o<2097152?7:8:n<128?9:10}}),a1=H((e,t)=>{(function(r,a){function l(u){return u.default||u}typeof define=="function"&&define.amd?define([],function(){var u={};return a(u),l(u)}):typeof e=="object"?(a(e),typeof t=="object"&&(t.exports=l(e))):(function(){var u={};a(u),r.Long=l(u)})()})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:e,function(r){"use strict";Object.defineProperty(r,"__esModule",{value:!0}),r.default=void 0;var a=null;try{a=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function l(w,k,N){this.low=w|0,this.high=k|0,this.unsigned=!!N}l.prototype.__isLong__,Object.defineProperty(l.prototype,"__isLong__",{value:!0});function u(w){return(w&&w.__isLong__)===!0}function p(w){var k=Math.clz32(w&-w);return w?31-k:k}l.isLong=u;var d={},o={};function n(w,k){var N,V,F;return k?(w>>>=0,(F=0<=w&&w<256)&&(V=o[w],V)?V:(N=s(w,0,!0),F&&(o[w]=N),N)):(w|=0,(F=-128<=w&&w<128)&&(V=d[w],V)?V:(N=s(w,w<0?-1:0,!1),F&&(d[w]=N),N))}l.fromInt=n;function i(w,k){if(isNaN(w))return k?$:x;if(k){if(w<0)return $;if(w>=m)return G}else{if(w<=-_)return B;if(w+1>=_)return R}return w<0?i(-w,k).neg():s(w%b|0,w/b|0,k)}l.fromNumber=i;function s(w,k,N){return new l(w,k,N)}l.fromBits=s;var c=Math.pow;function h(w,k,N){if(w.length===0)throw Error("empty string");if(typeof k=="number"?(N=k,k=!1):k=!!k,w==="NaN"||w==="Infinity"||w==="+Infinity"||w==="-Infinity")return k?$:x;if(N=N||10,N<2||36<N)throw RangeError("radix");var V;if((V=w.indexOf("-"))>0)throw Error("interior hyphen");if(V===0)return h(w.substring(1),k,N).neg();for(var F=i(c(N,8)),X=x,O=0;O<w.length;O+=8){var M=Math.min(8,w.length-O),j=parseInt(w.substring(O,O+M),N);if(M<8){var z=i(c(N,M));X=X.mul(z).add(i(j))}else X=X.mul(F),X=X.add(i(j))}return X.unsigned=k,X}l.fromString=h;function f(w,k){return typeof w=="number"?i(w,k):typeof w=="string"?h(w,k):s(w.low,w.high,typeof k=="boolean"?k:w.unsigned)}l.fromValue=f;var g=65536,y=1<<24,b=g*g,m=b*b,_=m/2,v=n(y),x=n(0);l.ZERO=x;var $=n(0,!0);l.UZERO=$;var T=n(1);l.ONE=T;var E=n(1,!0);l.UONE=E;var D=n(-1);l.NEG_ONE=D;var R=s(-1,2147483647,!1);l.MAX_VALUE=R;var G=s(-1,-1,!0);l.MAX_UNSIGNED_VALUE=G;var B=s(0,-2147483648,!1);l.MIN_VALUE=B;var S=l.prototype;S.toInt=function(){return this.unsigned?this.low>>>0:this.low},S.toNumber=function(){return this.unsigned?(this.high>>>0)*b+(this.low>>>0):this.high*b+(this.low>>>0)},S.toString=function(w){if(w=w||10,w<2||36<w)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(B)){var k=i(w),N=this.div(k),V=N.mul(k).sub(this);return N.toString(w)+V.toInt().toString(w)}else return"-"+this.neg().toString(w);for(var F=i(c(w,6),this.unsigned),X=this,O="";;){var M=X.div(F),j=X.sub(M.mul(F)).toInt()>>>0,z=j.toString(w);if(X=M,X.isZero())return z+O;for(;z.length<6;)z="0"+z;O=""+z+O}},S.getHighBits=function(){return this.high},S.getHighBitsUnsigned=function(){return this.high>>>0},S.getLowBits=function(){return this.low},S.getLowBitsUnsigned=function(){return this.low>>>0},S.getNumBitsAbs=function(){if(this.isNegative())return this.eq(B)?64:this.neg().getNumBitsAbs();for(var w=this.high!=0?this.high:this.low,k=31;k>0&&(w&1<<k)==0;k--);return this.high!=0?k+33:k+1},S.isSafeInteger=function(){var w=this.high>>21;return w?this.unsigned?!1:w===-1&&!(this.low===0&&this.high===-2097152):!0},S.isZero=function(){return this.high===0&&this.low===0},S.eqz=S.isZero,S.isNegative=function(){return!this.unsigned&&this.high<0},S.isPositive=function(){return this.unsigned||this.high>=0},S.isOdd=function(){return(this.low&1)===1},S.isEven=function(){return(this.low&1)===0},S.equals=function(w){return u(w)||(w=f(w)),this.unsigned!==w.unsigned&&this.high>>>31===1&&w.high>>>31===1?!1:this.high===w.high&&this.low===w.low},S.eq=S.equals,S.notEquals=function(w){return!this.eq(w)},S.neq=S.notEquals,S.ne=S.notEquals,S.lessThan=function(w){return this.comp(w)<0},S.lt=S.lessThan,S.lessThanOrEqual=function(w){return this.comp(w)<=0},S.lte=S.lessThanOrEqual,S.le=S.lessThanOrEqual,S.greaterThan=function(w){return this.comp(w)>0},S.gt=S.greaterThan,S.greaterThanOrEqual=function(w){return this.comp(w)>=0},S.gte=S.greaterThanOrEqual,S.ge=S.greaterThanOrEqual,S.compare=function(w){if(u(w)||(w=f(w)),this.eq(w))return 0;var k=this.isNegative(),N=w.isNegative();return k&&!N?-1:!k&&N?1:this.unsigned?w.high>>>0>this.high>>>0||w.high===this.high&&w.low>>>0>this.low>>>0?-1:1:this.sub(w).isNegative()?-1:1},S.comp=S.compare,S.negate=function(){return!this.unsigned&&this.eq(B)?B:this.not().add(T)},S.neg=S.negate,S.add=function(w){u(w)||(w=f(w));var k=this.high>>>16,N=this.high&65535,V=this.low>>>16,F=this.low&65535,X=w.high>>>16,O=w.high&65535,M=w.low>>>16,j=w.low&65535,z=0,oe=0,te=0,re=0;return re+=F+j,te+=re>>>16,re&=65535,te+=V+M,oe+=te>>>16,te&=65535,oe+=N+O,z+=oe>>>16,oe&=65535,z+=k+X,z&=65535,s(te<<16|re,z<<16|oe,this.unsigned)},S.subtract=function(w){return u(w)||(w=f(w)),this.add(w.neg())},S.sub=S.subtract,S.multiply=function(w){if(this.isZero())return this;if(u(w)||(w=f(w)),a){var k=a.mul(this.low,this.high,w.low,w.high);return s(k,a.get_high(),this.unsigned)}if(w.isZero())return this.unsigned?$:x;if(this.eq(B))return w.isOdd()?B:x;if(w.eq(B))return this.isOdd()?B:x;if(this.isNegative())return w.isNegative()?this.neg().mul(w.neg()):this.neg().mul(w).neg();if(w.isNegative())return this.mul(w.neg()).neg();if(this.lt(v)&&w.lt(v))return i(this.toNumber()*w.toNumber(),this.unsigned);var N=this.high>>>16,V=this.high&65535,F=this.low>>>16,X=this.low&65535,O=w.high>>>16,M=w.high&65535,j=w.low>>>16,z=w.low&65535,oe=0,te=0,re=0,ze=0;return ze+=X*z,re+=ze>>>16,ze&=65535,re+=F*z,te+=re>>>16,re&=65535,re+=X*j,te+=re>>>16,re&=65535,te+=V*z,oe+=te>>>16,te&=65535,te+=F*j,oe+=te>>>16,te&=65535,te+=X*M,oe+=te>>>16,te&=65535,oe+=N*z+V*j+F*M+X*O,oe&=65535,s(re<<16|ze,oe<<16|te,this.unsigned)},S.mul=S.multiply,S.divide=function(w){if(u(w)||(w=f(w)),w.isZero())throw Error("division by zero");if(a){if(!this.unsigned&&this.high===-2147483648&&w.low===-1&&w.high===-1)return this;var k=(this.unsigned?a.div_u:a.div_s)(this.low,this.high,w.low,w.high);return s(k,a.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?$:x;var N,V,F;if(this.unsigned){if(w.unsigned||(w=w.toUnsigned()),w.gt(this))return $;if(w.gt(this.shru(1)))return E;F=$}else{if(this.eq(B)){if(w.eq(T)||w.eq(D))return B;if(w.eq(B))return T;var X=this.shr(1);return N=X.div(w).shl(1),N.eq(x)?w.isNegative()?T:D:(V=this.sub(w.mul(N)),F=N.add(V.div(w)),F)}else if(w.eq(B))return this.unsigned?$:x;if(this.isNegative())return w.isNegative()?this.neg().div(w.neg()):this.neg().div(w).neg();if(w.isNegative())return this.div(w.neg()).neg();F=x}for(V=this;V.gte(w);){N=Math.max(1,Math.floor(V.toNumber()/w.toNumber()));for(var O=Math.ceil(Math.log(N)/Math.LN2),M=O<=48?1:c(2,O-48),j=i(N),z=j.mul(w);z.isNegative()||z.gt(V);)N-=M,j=i(N,this.unsigned),z=j.mul(w);j.isZero()&&(j=T),F=F.add(j),V=V.sub(z)}return F},S.div=S.divide,S.modulo=function(w){if(u(w)||(w=f(w)),a){var k=(this.unsigned?a.rem_u:a.rem_s)(this.low,this.high,w.low,w.high);return s(k,a.get_high(),this.unsigned)}return this.sub(this.div(w).mul(w))},S.mod=S.modulo,S.rem=S.modulo,S.not=function(){return s(~this.low,~this.high,this.unsigned)},S.countLeadingZeros=function(){return this.high?Math.clz32(this.high):Math.clz32(this.low)+32},S.clz=S.countLeadingZeros,S.countTrailingZeros=function(){return this.low?p(this.low):p(this.high)+32},S.ctz=S.countTrailingZeros,S.and=function(w){return u(w)||(w=f(w)),s(this.low&w.low,this.high&w.high,this.unsigned)},S.or=function(w){return u(w)||(w=f(w)),s(this.low|w.low,this.high|w.high,this.unsigned)},S.xor=function(w){return u(w)||(w=f(w)),s(this.low^w.low,this.high^w.high,this.unsigned)},S.shiftLeft=function(w){return u(w)&&(w=w.toInt()),(w&=63)===0?this:w<32?s(this.low<<w,this.high<<w|this.low>>>32-w,this.unsigned):s(0,this.low<<w-32,this.unsigned)},S.shl=S.shiftLeft,S.shiftRight=function(w){return u(w)&&(w=w.toInt()),(w&=63)===0?this:w<32?s(this.low>>>w|this.high<<32-w,this.high>>w,this.unsigned):s(this.high>>w-32,this.high>=0?0:-1,this.unsigned)},S.shr=S.shiftRight,S.shiftRightUnsigned=function(w){return u(w)&&(w=w.toInt()),(w&=63)===0?this:w<32?s(this.low>>>w|this.high<<32-w,this.high>>>w,this.unsigned):w===32?s(this.high,0,this.unsigned):s(this.high>>>w-32,0,this.unsigned)},S.shru=S.shiftRightUnsigned,S.shr_u=S.shiftRightUnsigned,S.rotateLeft=function(w){var k;return u(w)&&(w=w.toInt()),(w&=63)===0?this:w===32?s(this.high,this.low,this.unsigned):w<32?(k=32-w,s(this.low<<w|this.high>>>k,this.high<<w|this.low>>>k,this.unsigned)):(w-=32,k=32-w,s(this.high<<w|this.low>>>k,this.low<<w|this.high>>>k,this.unsigned))},S.rotl=S.rotateLeft,S.rotateRight=function(w){var k;return u(w)&&(w=w.toInt()),(w&=63)===0?this:w===32?s(this.high,this.low,this.unsigned):w<32?(k=32-w,s(this.high<<k|this.low>>>w,this.low<<k|this.high>>>w,this.unsigned)):(w-=32,k=32-w,s(this.low<<k|this.high>>>w,this.high<<k|this.low>>>w,this.unsigned))},S.rotr=S.rotateRight,S.toSigned=function(){return this.unsigned?s(this.low,this.high,!1):this},S.toUnsigned=function(){return this.unsigned?this:s(this.low,this.high,!0)},S.toBytes=function(w){return w?this.toBytesLE():this.toBytesBE()},S.toBytesLE=function(){var w=this.high,k=this.low;return[k&255,k>>>8&255,k>>>16&255,k>>>24,w&255,w>>>8&255,w>>>16&255,w>>>24]},S.toBytesBE=function(){var w=this.high,k=this.low;return[w>>>24,w>>>16&255,w>>>8&255,w&255,k>>>24,k>>>16&255,k>>>8&255,k&255]},l.fromBytes=function(w,k,N){return N?l.fromBytesLE(w,k):l.fromBytesBE(w,k)},l.fromBytesLE=function(w,k){return new l(w[0]|w[1]<<8|w[2]<<16|w[3]<<24,w[4]|w[5]<<8|w[6]<<16|w[7]<<24,k)},l.fromBytesBE=function(w,k){return new l(w[4]<<24|w[5]<<16|w[6]<<8|w[7],w[0]<<24|w[1]<<16|w[2]<<8|w[3],k)},typeof BigInt=="function"&&(l.fromBigInt=function(w,k){var N=Number(BigInt.asIntN(32,w)),V=Number(BigInt.asIntN(32,w>>BigInt(32)));return s(N,V,k)},l.fromValue=function(w,k){return typeof w=="bigint"?l.fromBigInt(w,k):f(w,k)},S.toBigInt=function(){var w=BigInt(this.low>>>0),k=BigInt(this.unsigned?this.high>>>0:this.high);return k<<BigInt(32)|w});var Y=r.default=l})}),vn=H(e=>{"use strict";var t=e;t.asPromise=Yv(),t.base64=e1(),t.EventEmitter=t1(),t.float=n1(),t.inquire=r1(),t.utf8=i1(),t.pool=o1(),t.LongBits=s1();function r(u){return u==="__proto__"||u==="prototype"||u==="constructor"}t.isUnsafeProperty=r,t.isNode=!!(typeof global<"u"&&global&&global.process&&global.process.versions&&global.process.versions.node),t.global=t.isNode&&global||typeof window<"u"&&window||typeof self<"u"&&self||e,t.emptyArray=Object.freeze?Object.freeze([]):[],t.emptyObject=Object.freeze?Object.freeze({}):{},t.isInteger=Number.isInteger||function(u){return typeof u=="number"&&isFinite(u)&&Math.floor(u)===u},t.isString=function(u){return typeof u=="string"||u instanceof String},t.isObject=function(u){return u&&typeof u=="object"},t.isset=t.isSet=function(u,p){var d=u[p];return d!=null&&Object.hasOwnProperty.call(u,p)?typeof d!="object"||(Array.isArray(d)?d.length:Object.keys(d).length)>0:!1},t.Buffer=(function(){try{var u=t.global.Buffer;return u.prototype.utf8Write?u:null}catch{return null}})(),t._Buffer_from=null,t._Buffer_allocUnsafe=null,t.newBuffer=function(u){return typeof u=="number"?t.Buffer?t._Buffer_allocUnsafe(u):new t.Array(u):t.Buffer?t._Buffer_from(u):typeof Uint8Array>"u"?u:new Uint8Array(u)},t.Array=typeof Uint8Array<"u"?Uint8Array:Array,t.Long=t.global.dcodeIO&&t.global.dcodeIO.Long||t.global.Long||(function(){try{var u=a1();return u&&u.isLong?u:null}catch{return null}})(),t.key2Re=/^true|false|0|1$/,t.key32Re=/^-?(?:0|[1-9][0-9]*)$/,t.key64Re=/^(?:[\\x00-\\xff]{8}|-?(?:0|[1-9][0-9]*))$/,t.longToHash=function(u){return u?t.LongBits.from(u).toHash():t.LongBits.zeroHash},t.longFromHash=function(u,p){var d=t.LongBits.fromHash(u);return t.Long?t.Long.fromBits(d.lo,d.hi,p):d.toNumber(!!p)};function a(u){var p=typeof arguments[arguments.length-1]=="boolean",d=p?arguments.length-1:arguments.length;p=p&&arguments[arguments.length-1];for(var o=1;o<d;++o){var n=arguments[o];if(n)for(var i=Object.keys(n),s=0;s<i.length;++s)!r(i[s])&&(u[i[s]]===void 0||!p)&&(u[i[s]]=n[i[s]])}return u}t.merge=a,t.nestingLimit=32,t.recursionLimit=100,t.makeProp=function(u,p){Object.defineProperty(u,p,{enumerable:!0,configurable:!0,writable:!0})},t.lcFirst=function(u){return u.charAt(0).toLowerCase()+u.substring(1)};function l(u){function p(d,o){if(!(this instanceof p))return new p(d,o);Object.defineProperty(this,"message",{get:function(){return d}}),Error.captureStackTrace?Error.captureStackTrace(this,p):Object.defineProperty(this,"stack",{value:new Error().stack||""}),o&&a(this,o)}return p.prototype=Object.create(Error.prototype,{constructor:{value:p,writable:!0,enumerable:!1,configurable:!0},name:{get:function(){return u},set:void 0,enumerable:!1,configurable:!0},toString:{value:function(){return this.name+": "+this.message},writable:!0,enumerable:!1,configurable:!0}}),p}t.newError=l,t.ProtocolError=l("ProtocolError"),t.oneOfGetter=function(u){for(var p={},d=0;d<u.length;++d)p[u[d]]=1;return function(){for(var o=Object.keys(this),n=o.length-1;n>-1;--n)if(p[o[n]]===1&&this[o[n]]!==void 0&&this[o[n]]!==null)return o[n]}},t.oneOfSetter=function(u){return function(p){for(var d=0;d<u.length;++d)u[d]!==p&&delete this[u[d]]}},t.toJSONOptions={longs:String,enums:String,bytes:String,json:!0},t._configure=function(){var u=t.Buffer;if(!u){t._Buffer_from=t._Buffer_allocUnsafe=null;return}t._Buffer_from=u.from!==Uint8Array.from&&u.from||function(p,d){return new u(p,d)},t._Buffer_allocUnsafe=u.allocUnsafe||function(p){return new u(p)}}}),$g=H((e,t)=>{"use strict";t.exports=i;var r=vn(),a,l=r.LongBits,u=r.base64,p=r.utf8;function d(m,_,v){this.fn=m,this.len=_,this.next=void 0,this.val=v}function o(){}function n(m){this.head=m.head,this.tail=m.tail,this.len=m.len,this.next=m.states}function i(){this.len=0,this.head=new d(o,0,0),this.tail=this.head,this.states=null}var s=function(){return r.Buffer?function(){return(i.create=function(){return new a})()}:function(){return new i}};i.create=s(),i.alloc=function(m){return new r.Array(m)},r.Array!==Array&&(i.alloc=r.pool(i.alloc,r.Array.prototype.subarray)),i.prototype._push=function(m,_,v){return this.tail=this.tail.next=new d(m,_,v),this.len+=_,this};function c(m,_,v){_[v]=m&255}function h(m,_,v){for(;m>127;)_[v++]=m&127|128,m>>>=7;_[v]=m}function f(m,_){this.len=m,this.next=void 0,this.val=_}f.prototype=Object.create(d.prototype),f.prototype.fn=h,i.prototype.uint32=function(m){return this.len+=(this.tail=this.tail.next=new f((m=m>>>0)<128?1:m<16384?2:m<2097152?3:m<268435456?4:5,m)).len,this},i.prototype.int32=function(m){return(m|=0)<0?this._push(g,10,l.fromNumber(m)):this.uint32(m)},i.prototype.sint32=function(m){return this.uint32((m<<1^m>>31)>>>0)};function g(m,_,v){for(var x=m.lo,$=m.hi;$;)_[v++]=x&127|128,x=(x>>>7|$<<25)>>>0,$>>>=7;for(;x>127;)_[v++]=x&127|128,x=x>>>7;_[v++]=x}i.prototype.uint64=function(m){var _=l.from(m);return this._push(g,_.length(),_)},i.prototype.int64=i.prototype.uint64,i.prototype.sint64=function(m){var _=l.from(m).zzEncode();return this._push(g,_.length(),_)},i.prototype.bool=function(m){return this._push(c,1,m?1:0)};function y(m,_,v){_[v]=m&255,_[v+1]=m>>>8&255,_[v+2]=m>>>16&255,_[v+3]=m>>>24}i.prototype.fixed32=function(m){return this._push(y,4,m>>>0)},i.prototype.sfixed32=i.prototype.fixed32,i.prototype.fixed64=function(m){var _=l.from(m);return this._push(y,4,_.lo)._push(y,4,_.hi)},i.prototype.sfixed64=i.prototype.fixed64,i.prototype.float=function(m){return this._push(r.float.writeFloatLE,4,m)},i.prototype.double=function(m){return this._push(r.float.writeDoubleLE,8,m)};var b=r.Array.prototype.set?function(m,_,v){_.set(m,v)}:function(m,_,v){for(var x=0;x<m.length;++x)_[v+x]=m[x]};i.prototype.bytes=function(m){var _=m.length>>>0;if(!_)return this._push(c,1,0);if(r.isString(m)){var v=i.alloc(_=u.length(m));u.decode(m,v,0),m=v}return this.uint32(_)._push(b,_,m)},i.prototype.string=function(m){var _=p.length(m);return _?this.uint32(_)._push(p.write,_,m):this._push(c,1,0)},i.prototype.fork=function(){return this.states=new n(this),this.head=this.tail=new d(o,0,0),this.len=0,this},i.prototype.reset=function(){return this.states?(this.head=this.states.head,this.tail=this.states.tail,this.len=this.states.len,this.states=this.states.next):(this.head=this.tail=new d(o,0,0),this.len=0),this},i.prototype.ldelim=function(){var m=this.head,_=this.tail,v=this.len;return this.reset().uint32(v),v&&(this.tail.next=m.next,this.tail=_,this.len+=v),this},i.prototype.finish=function(){for(var m=this.head.next,_=this.constructor.alloc(this.len),v=0;m;)m.fn(m.val,_,v),v+=m.len,m=m.next;return _},i._configure=function(m){a=m,i.create=s(),a._configure()}}),u1=H((e,t)=>{"use strict";t.exports=l;var r=$g();(l.prototype=Object.create(r.prototype)).constructor=l;var a=vn();function l(){r.call(this)}l._configure=function(){l.alloc=a._Buffer_allocUnsafe,l.writeBytesBuffer=a.Buffer&&a.Buffer.prototype instanceof Uint8Array&&a.Buffer.prototype.set.name==="set"?function(p,d,o){d.set(p,o)}:function(p,d,o){if(p.copy)p.copy(d,o,0,p.length);else for(var n=0;n<p.length;)d[o++]=p[n++]}},l.prototype.bytes=function(p){a.isString(p)&&(p=a._Buffer_from(p,"base64"));var d=p.length>>>0;return this.uint32(d),d&&this._push(l.writeBytesBuffer,d,p),this};function u(p,d,o){p.length<40?a.utf8.write(p,d,o):d.utf8Write?d.utf8Write(p,o):d.write(p,o)}l.prototype.string=function(p){var d=a.Buffer.byteLength(p);return this.uint32(d),d&&this._push(u,d,p),this},l._configure()}),Tg=H((e,t)=>{"use strict";t.exports=d;var r=vn(),a,l=r.LongBits,u=r.utf8;function p(h,f){return RangeError("index out of range: "+h.pos+" + "+(f||1)+" > "+h.len)}function d(h){this.buf=h,this.pos=0,this.len=h.length}var o=typeof Uint8Array<"u"?function(h){if(h instanceof Uint8Array||Array.isArray(h))return new d(h);throw Error("illegal buffer")}:function(h){if(Array.isArray(h))return new d(h);throw Error("illegal buffer")},n=function(){return r.Buffer?function(h){return(d.create=function(f){return r.Buffer.isBuffer(f)?new a(f):o(f)})(h)}:o};d.create=n(),d.prototype._slice=r.Array.prototype.subarray||r.Array.prototype.slice,d.prototype.uint32=(function(){var h=4294967295;return function(){if(h=(this.buf[this.pos]&127)>>>0,this.buf[this.pos++]<128||(h=(h|(this.buf[this.pos]&127)<<7)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<14)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&127)<<21)>>>0,this.buf[this.pos++]<128)||(h=(h|(this.buf[this.pos]&15)<<28)>>>0,this.buf[this.pos++]<128))return h;if((this.pos+=5)>this.len)throw this.pos=this.len,p(this,10);return h}})(),d.prototype.int32=function(){return this.uint32()|0},d.prototype.sint32=function(){var h=this.uint32();return h>>>1^-(h&1)|0};function i(){var h=new l(0,0),f=0;if(this.len-this.pos>4){for(;f<4;++f)if(h.lo=(h.lo|(this.buf[this.pos]&127)<<f*7)>>>0,this.buf[this.pos++]<128)return h;if(h.lo=(h.lo|(this.buf[this.pos]&127)<<28)>>>0,h.hi=(h.hi|(this.buf[this.pos]&127)>>4)>>>0,this.buf[this.pos++]<128)return h;f=0}else{for(;f<3;++f){if(this.pos>=this.len)throw p(this);if(h.lo=(h.lo|(this.buf[this.pos]&127)<<f*7)>>>0,this.buf[this.pos++]<128)return h}return h.lo=(h.lo|(this.buf[this.pos++]&127)<<f*7)>>>0,h}if(this.len-this.pos>4){for(;f<5;++f)if(h.hi=(h.hi|(this.buf[this.pos]&127)<<f*7+3)>>>0,this.buf[this.pos++]<128)return h}else for(;f<5;++f){if(this.pos>=this.len)throw p(this);if(h.hi=(h.hi|(this.buf[this.pos]&127)<<f*7+3)>>>0,this.buf[this.pos++]<128)return h}throw Error("invalid varint encoding")}d.prototype.bool=function(){return this.uint32()!==0};function s(h,f){return(h[f-4]|h[f-3]<<8|h[f-2]<<16|h[f-1]<<24)>>>0}d.prototype.fixed32=function(){if(this.pos+4>this.len)throw p(this,4);return s(this.buf,this.pos+=4)},d.prototype.sfixed32=function(){if(this.pos+4>this.len)throw p(this,4);return s(this.buf,this.pos+=4)|0};function c(){if(this.pos+8>this.len)throw p(this,8);return new l(s(this.buf,this.pos+=4),s(this.buf,this.pos+=4))}d.prototype.float=function(){if(this.pos+4>this.len)throw p(this,4);var h=r.float.readFloatLE(this.buf,this.pos);return this.pos+=4,h},d.prototype.double=function(){if(this.pos+8>this.len)throw p(this,4);var h=r.float.readDoubleLE(this.buf,this.pos);return this.pos+=8,h},d.prototype.bytes=function(){var h=this.uint32(),f=this.pos,g=this.pos+h;if(g>this.len)throw p(this,h);if(this.pos+=h,Array.isArray(this.buf))return this.buf.slice(f,g);if(f===g){var y=r.Buffer;return y?y.alloc(0):new this.buf.constructor(0)}return this._slice.call(this.buf,f,g)},d.prototype.string=function(){var h=this.bytes();return u.read(h,0,h.length)},d.prototype.skip=function(h){if(typeof h=="number"){if(this.pos+h>this.len)throw p(this,h);this.pos+=h}else do if(this.pos>=this.len)throw p(this);while(this.buf[this.pos++]&128);return this},d.recursionLimit=r.recursionLimit,d.prototype.skipType=function(h,f){if(f===void 0&&(f=0),f>d.recursionLimit)throw Error("maximum nesting depth exceeded");switch(h){case 0:this.skip();break;case 1:this.skip(8);break;case 2:this.skip(this.uint32());break;case 3:for(;(h=this.uint32()&7)!==4;)this.skipType(h,f+1);break;case 5:this.skip(4);break;default:throw Error("invalid wire type "+h+" at offset "+this.pos)}return this},d._configure=function(h){a=h,d.create=n(),a._configure();var f=r.Long?"toLong":"toNumber";r.merge(d.prototype,{int64:function(){return i.call(this)[f](!1)},uint64:function(){return i.call(this)[f](!0)},sint64:function(){return i.call(this).zzDecode()[f](!1)},fixed64:function(){return c.call(this)[f](!0)},sfixed64:function(){return c.call(this)[f](!1)}})}}),l1=H((e,t)=>{"use strict";t.exports=l;var r=Tg();(l.prototype=Object.create(r.prototype)).constructor=l;var a=vn();function l(u){r.call(this,u)}l._configure=function(){a.Buffer&&(l.prototype._slice=a.Buffer.prototype.slice)},l.prototype.string=function(){var u=this.uint32();return this.buf.utf8Slice?this.buf.utf8Slice(this.pos,this.pos=Math.min(this.pos+u,this.len)):this.buf.toString("utf-8",this.pos,this.pos=Math.min(this.pos+u,this.len))},l._configure()}),d1=H((e,t)=>{"use strict";t.exports=a;var r=vn();(a.prototype=Object.create(r.EventEmitter.prototype)).constructor=a;function a(l,u,p){if(typeof l!="function")throw TypeError("rpcImpl must be a function");r.EventEmitter.call(this),this.rpcImpl=l,this.requestDelimited=!!u,this.responseDelimited=!!p}a.prototype.rpcCall=function l(u,p,d,o,n){if(!o)throw TypeError("request must be specified");var i=this;if(!n)return r.asPromise(l,i,u,p,d,o);if(!i.rpcImpl){setTimeout(function(){n(Error("already ended"))},0);return}try{return i.rpcImpl(u,p[i.requestDelimited?"encodeDelimited":"encode"](o).finish(),function(s,c){if(s)return i.emit("error",s,u),n(s);if(c===null){i.end(!0);return}if(!(c instanceof d))try{c=d[i.responseDelimited?"decodeDelimited":"decode"](c)}catch(h){return i.emit("error",h,u),n(h)}return i.emit("data",c,u),n(null,c)})}catch(s){i.emit("error",s,u),setTimeout(function(){n(s)},0);return}},a.prototype.end=function(l){return this.rpcImpl&&(l||this.rpcImpl(null,null,null),this.rpcImpl=null,this.emit("end").off()),this}}),p1=H(e=>{"use strict";var t=e;t.Service=d1()}),c1=H((e,t)=>{"use strict";t.exports=Object.create(null)}),h1=H(e=>{"use strict";var t=e;t.build="minimal",t.Writer=$g(),t.BufferWriter=u1(),t.Reader=Tg(),t.BufferReader=l1(),t.util=vn(),t.rpc=p1(),t.roots=c1(),t.configure=r;function r(){t.util._configure(),t.Writer._configure(t.BufferWriter),t.Reader._configure(t.BufferReader)}r()}),f1=H((e,t)=>{"use strict";t.exports=h1()}),Er=H((e,t)=>{"use strict";var r=f1(),a=r.Reader,l=r.Writer,u=r.util,p=r.roots.default||(r.roots.default={});p.onnx=(function(){var d={};return d.Version=(function(){var o={},n=Object.create(o);return n[o[0]="_START_VERSION"]=0,n[o[1]="IR_VERSION_2017_10_10"]=1,n[o[2]="IR_VERSION_2017_10_30"]=2,n[o[3]="IR_VERSION_2017_11_3"]=3,n[o[4]="IR_VERSION_2019_1_22"]=4,n[o[5]="IR_VERSION_2019_3_18"]=5,n[o[6]="IR_VERSION_2019_9_19"]=6,n[o[7]="IR_VERSION_2020_5_8"]=7,n[o[8]="IR_VERSION_2021_7_30"]=8,n[o[9]="IR_VERSION"]=9,n})(),d.AttributeProto=(function(){function o(n){if(this.floats=[],this.ints=[],this.strings=[],this.tensors=[],this.graphs=[],this.sparseTensors=[],this.typeProtos=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.name="",o.prototype.refAttrName="",o.prototype.docString="",o.prototype.type=0,o.prototype.f=0,o.prototype.i=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.s=u.newBuffer([]),o.prototype.t=null,o.prototype.g=null,o.prototype.sparseTensor=null,o.prototype.tp=null,o.prototype.floats=u.emptyArray,o.prototype.ints=u.emptyArray,o.prototype.strings=u.emptyArray,o.prototype.tensors=u.emptyArray,o.prototype.graphs=u.emptyArray,o.prototype.sparseTensors=u.emptyArray,o.prototype.typeProtos=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(10).string(n.name),n.f!=null&&Object.hasOwnProperty.call(n,"f")&&i.uint32(21).float(n.f),n.i!=null&&Object.hasOwnProperty.call(n,"i")&&i.uint32(24).int64(n.i),n.s!=null&&Object.hasOwnProperty.call(n,"s")&&i.uint32(34).bytes(n.s),n.t!=null&&Object.hasOwnProperty.call(n,"t")&&p.onnx.TensorProto.encode(n.t,i.uint32(42).fork()).ldelim(),n.g!=null&&Object.hasOwnProperty.call(n,"g")&&p.onnx.GraphProto.encode(n.g,i.uint32(50).fork()).ldelim(),n.floats!=null&&n.floats.length){i.uint32(58).fork();for(var s=0;s<n.floats.length;++s)i.float(n.floats[s]);i.ldelim()}if(n.ints!=null&&n.ints.length){i.uint32(66).fork();for(var s=0;s<n.ints.length;++s)i.int64(n.ints[s]);i.ldelim()}if(n.strings!=null&&n.strings.length)for(var s=0;s<n.strings.length;++s)i.uint32(74).bytes(n.strings[s]);if(n.tensors!=null&&n.tensors.length)for(var s=0;s<n.tensors.length;++s)p.onnx.TensorProto.encode(n.tensors[s],i.uint32(82).fork()).ldelim();if(n.graphs!=null&&n.graphs.length)for(var s=0;s<n.graphs.length;++s)p.onnx.GraphProto.encode(n.graphs[s],i.uint32(90).fork()).ldelim();if(n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(106).string(n.docString),n.tp!=null&&Object.hasOwnProperty.call(n,"tp")&&p.onnx.TypeProto.encode(n.tp,i.uint32(114).fork()).ldelim(),n.typeProtos!=null&&n.typeProtos.length)for(var s=0;s<n.typeProtos.length;++s)p.onnx.TypeProto.encode(n.typeProtos[s],i.uint32(122).fork()).ldelim();if(n.type!=null&&Object.hasOwnProperty.call(n,"type")&&i.uint32(160).int32(n.type),n.refAttrName!=null&&Object.hasOwnProperty.call(n,"refAttrName")&&i.uint32(170).string(n.refAttrName),n.sparseTensor!=null&&Object.hasOwnProperty.call(n,"sparseTensor")&&p.onnx.SparseTensorProto.encode(n.sparseTensor,i.uint32(178).fork()).ldelim(),n.sparseTensors!=null&&n.sparseTensors.length)for(var s=0;s<n.sparseTensors.length;++s)p.onnx.SparseTensorProto.encode(n.sparseTensors[s],i.uint32(186).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.AttributeProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.name=n.string();break}case 21:{c.refAttrName=n.string();break}case 13:{c.docString=n.string();break}case 20:{c.type=n.int32();break}case 2:{c.f=n.float();break}case 3:{c.i=n.int64();break}case 4:{c.s=n.bytes();break}case 5:{c.t=p.onnx.TensorProto.decode(n,n.uint32());break}case 6:{c.g=p.onnx.GraphProto.decode(n,n.uint32());break}case 22:{c.sparseTensor=p.onnx.SparseTensorProto.decode(n,n.uint32());break}case 14:{c.tp=p.onnx.TypeProto.decode(n,n.uint32());break}case 7:{if(c.floats&&c.floats.length||(c.floats=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.floats.push(n.float());else c.floats.push(n.float());break}case 8:{if(c.ints&&c.ints.length||(c.ints=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.ints.push(n.int64());else c.ints.push(n.int64());break}case 9:{c.strings&&c.strings.length||(c.strings=[]),c.strings.push(n.bytes());break}case 10:{c.tensors&&c.tensors.length||(c.tensors=[]),c.tensors.push(p.onnx.TensorProto.decode(n,n.uint32()));break}case 11:{c.graphs&&c.graphs.length||(c.graphs=[]),c.graphs.push(p.onnx.GraphProto.decode(n,n.uint32()));break}case 23:{c.sparseTensors&&c.sparseTensors.length||(c.sparseTensors=[]),c.sparseTensors.push(p.onnx.SparseTensorProto.decode(n,n.uint32()));break}case 15:{c.typeProtos&&c.typeProtos.length||(c.typeProtos=[]),c.typeProtos.push(p.onnx.TypeProto.decode(n,n.uint32()));break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.refAttrName!=null&&n.hasOwnProperty("refAttrName")&&!u.isString(n.refAttrName))return"refAttrName: string expected";if(n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString))return"docString: string expected";if(n.type!=null&&n.hasOwnProperty("type"))switch(n.type){default:return"type: enum value expected";case 0:case 1:case 2:case 3:case 4:case 5:case 11:case 13:case 6:case 7:case 8:case 9:case 10:case 12:case 14:break}if(n.f!=null&&n.hasOwnProperty("f")&&typeof n.f!="number")return"f: number expected";if(n.i!=null&&n.hasOwnProperty("i")&&!u.isInteger(n.i)&&!(n.i&&u.isInteger(n.i.low)&&u.isInteger(n.i.high)))return"i: integer|Long expected";if(n.s!=null&&n.hasOwnProperty("s")&&!(n.s&&typeof n.s.length=="number"||u.isString(n.s)))return"s: buffer expected";if(n.t!=null&&n.hasOwnProperty("t")){var i=p.onnx.TensorProto.verify(n.t);if(i)return"t."+i}if(n.g!=null&&n.hasOwnProperty("g")){var i=p.onnx.GraphProto.verify(n.g);if(i)return"g."+i}if(n.sparseTensor!=null&&n.hasOwnProperty("sparseTensor")){var i=p.onnx.SparseTensorProto.verify(n.sparseTensor);if(i)return"sparseTensor."+i}if(n.tp!=null&&n.hasOwnProperty("tp")){var i=p.onnx.TypeProto.verify(n.tp);if(i)return"tp."+i}if(n.floats!=null&&n.hasOwnProperty("floats")){if(!Array.isArray(n.floats))return"floats: array expected";for(var s=0;s<n.floats.length;++s)if(typeof n.floats[s]!="number")return"floats: number[] expected"}if(n.ints!=null&&n.hasOwnProperty("ints")){if(!Array.isArray(n.ints))return"ints: array expected";for(var s=0;s<n.ints.length;++s)if(!u.isInteger(n.ints[s])&&!(n.ints[s]&&u.isInteger(n.ints[s].low)&&u.isInteger(n.ints[s].high)))return"ints: integer|Long[] expected"}if(n.strings!=null&&n.hasOwnProperty("strings")){if(!Array.isArray(n.strings))return"strings: array expected";for(var s=0;s<n.strings.length;++s)if(!(n.strings[s]&&typeof n.strings[s].length=="number"||u.isString(n.strings[s])))return"strings: buffer[] expected"}if(n.tensors!=null&&n.hasOwnProperty("tensors")){if(!Array.isArray(n.tensors))return"tensors: array expected";for(var s=0;s<n.tensors.length;++s){var i=p.onnx.TensorProto.verify(n.tensors[s]);if(i)return"tensors."+i}}if(n.graphs!=null&&n.hasOwnProperty("graphs")){if(!Array.isArray(n.graphs))return"graphs: array expected";for(var s=0;s<n.graphs.length;++s){var i=p.onnx.GraphProto.verify(n.graphs[s]);if(i)return"graphs."+i}}if(n.sparseTensors!=null&&n.hasOwnProperty("sparseTensors")){if(!Array.isArray(n.sparseTensors))return"sparseTensors: array expected";for(var s=0;s<n.sparseTensors.length;++s){var i=p.onnx.SparseTensorProto.verify(n.sparseTensors[s]);if(i)return"sparseTensors."+i}}if(n.typeProtos!=null&&n.hasOwnProperty("typeProtos")){if(!Array.isArray(n.typeProtos))return"typeProtos: array expected";for(var s=0;s<n.typeProtos.length;++s){var i=p.onnx.TypeProto.verify(n.typeProtos[s]);if(i)return"typeProtos."+i}}return null},o.fromObject=function(n){if(n instanceof p.onnx.AttributeProto)return n;var i=new p.onnx.AttributeProto;switch(n.name!=null&&(i.name=String(n.name)),n.refAttrName!=null&&(i.refAttrName=String(n.refAttrName)),n.docString!=null&&(i.docString=String(n.docString)),n.type){default:if(typeof n.type=="number"){i.type=n.type;break}break;case"UNDEFINED":case 0:i.type=0;break;case"FLOAT":case 1:i.type=1;break;case"INT":case 2:i.type=2;break;case"STRING":case 3:i.type=3;break;case"TENSOR":case 4:i.type=4;break;case"GRAPH":case 5:i.type=5;break;case"SPARSE_TENSOR":case 11:i.type=11;break;case"TYPE_PROTO":case 13:i.type=13;break;case"FLOATS":case 6:i.type=6;break;case"INTS":case 7:i.type=7;break;case"STRINGS":case 8:i.type=8;break;case"TENSORS":case 9:i.type=9;break;case"GRAPHS":case 10:i.type=10;break;case"SPARSE_TENSORS":case 12:i.type=12;break;case"TYPE_PROTOS":case 14:i.type=14;break}if(n.f!=null&&(i.f=Number(n.f)),n.i!=null&&(u.Long?(i.i=u.Long.fromValue(n.i)).unsigned=!1:typeof n.i=="string"?i.i=parseInt(n.i,10):typeof n.i=="number"?i.i=n.i:typeof n.i=="object"&&(i.i=new u.LongBits(n.i.low>>>0,n.i.high>>>0).toNumber())),n.s!=null&&(typeof n.s=="string"?u.base64.decode(n.s,i.s=u.newBuffer(u.base64.length(n.s)),0):n.s.length>=0&&(i.s=n.s)),n.t!=null){if(typeof n.t!="object")throw TypeError(".onnx.AttributeProto.t: object expected");i.t=p.onnx.TensorProto.fromObject(n.t)}if(n.g!=null){if(typeof n.g!="object")throw TypeError(".onnx.AttributeProto.g: object expected");i.g=p.onnx.GraphProto.fromObject(n.g)}if(n.sparseTensor!=null){if(typeof n.sparseTensor!="object")throw TypeError(".onnx.AttributeProto.sparseTensor: object expected");i.sparseTensor=p.onnx.SparseTensorProto.fromObject(n.sparseTensor)}if(n.tp!=null){if(typeof n.tp!="object")throw TypeError(".onnx.AttributeProto.tp: object expected");i.tp=p.onnx.TypeProto.fromObject(n.tp)}if(n.floats){if(!Array.isArray(n.floats))throw TypeError(".onnx.AttributeProto.floats: array expected");i.floats=[];for(var s=0;s<n.floats.length;++s)i.floats[s]=Number(n.floats[s])}if(n.ints){if(!Array.isArray(n.ints))throw TypeError(".onnx.AttributeProto.ints: array expected");i.ints=[];for(var s=0;s<n.ints.length;++s)u.Long?(i.ints[s]=u.Long.fromValue(n.ints[s])).unsigned=!1:typeof n.ints[s]=="string"?i.ints[s]=parseInt(n.ints[s],10):typeof n.ints[s]=="number"?i.ints[s]=n.ints[s]:typeof n.ints[s]=="object"&&(i.ints[s]=new u.LongBits(n.ints[s].low>>>0,n.ints[s].high>>>0).toNumber())}if(n.strings){if(!Array.isArray(n.strings))throw TypeError(".onnx.AttributeProto.strings: array expected");i.strings=[];for(var s=0;s<n.strings.length;++s)typeof n.strings[s]=="string"?u.base64.decode(n.strings[s],i.strings[s]=u.newBuffer(u.base64.length(n.strings[s])),0):n.strings[s].length>=0&&(i.strings[s]=n.strings[s])}if(n.tensors){if(!Array.isArray(n.tensors))throw TypeError(".onnx.AttributeProto.tensors: array expected");i.tensors=[];for(var s=0;s<n.tensors.length;++s){if(typeof n.tensors[s]!="object")throw TypeError(".onnx.AttributeProto.tensors: object expected");i.tensors[s]=p.onnx.TensorProto.fromObject(n.tensors[s])}}if(n.graphs){if(!Array.isArray(n.graphs))throw TypeError(".onnx.AttributeProto.graphs: array expected");i.graphs=[];for(var s=0;s<n.graphs.length;++s){if(typeof n.graphs[s]!="object")throw TypeError(".onnx.AttributeProto.graphs: object expected");i.graphs[s]=p.onnx.GraphProto.fromObject(n.graphs[s])}}if(n.sparseTensors){if(!Array.isArray(n.sparseTensors))throw TypeError(".onnx.AttributeProto.sparseTensors: array expected");i.sparseTensors=[];for(var s=0;s<n.sparseTensors.length;++s){if(typeof n.sparseTensors[s]!="object")throw TypeError(".onnx.AttributeProto.sparseTensors: object expected");i.sparseTensors[s]=p.onnx.SparseTensorProto.fromObject(n.sparseTensors[s])}}if(n.typeProtos){if(!Array.isArray(n.typeProtos))throw TypeError(".onnx.AttributeProto.typeProtos: array expected");i.typeProtos=[];for(var s=0;s<n.typeProtos.length;++s){if(typeof n.typeProtos[s]!="object")throw TypeError(".onnx.AttributeProto.typeProtos: object expected");i.typeProtos[s]=p.onnx.TypeProto.fromObject(n.typeProtos[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.floats=[],s.ints=[],s.strings=[],s.tensors=[],s.graphs=[],s.typeProtos=[],s.sparseTensors=[]),i.defaults){if(s.name="",s.f=0,u.Long){var c=new u.Long(0,0,!1);s.i=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.i=i.longs===String?"0":0;i.bytes===String?s.s="":(s.s=[],i.bytes!==Array&&(s.s=u.newBuffer(s.s))),s.t=null,s.g=null,s.docString="",s.tp=null,s.type=i.enums===String?"UNDEFINED":0,s.refAttrName="",s.sparseTensor=null}if(n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.f!=null&&n.hasOwnProperty("f")&&(s.f=i.json&&!isFinite(n.f)?String(n.f):n.f),n.i!=null&&n.hasOwnProperty("i")&&(typeof n.i=="number"?s.i=i.longs===String?String(n.i):n.i:s.i=i.longs===String?u.Long.prototype.toString.call(n.i):i.longs===Number?new u.LongBits(n.i.low>>>0,n.i.high>>>0).toNumber():n.i),n.s!=null&&n.hasOwnProperty("s")&&(s.s=i.bytes===String?u.base64.encode(n.s,0,n.s.length):i.bytes===Array?Array.prototype.slice.call(n.s):n.s),n.t!=null&&n.hasOwnProperty("t")&&(s.t=p.onnx.TensorProto.toObject(n.t,i)),n.g!=null&&n.hasOwnProperty("g")&&(s.g=p.onnx.GraphProto.toObject(n.g,i)),n.floats&&n.floats.length){s.floats=[];for(var h=0;h<n.floats.length;++h)s.floats[h]=i.json&&!isFinite(n.floats[h])?String(n.floats[h]):n.floats[h]}if(n.ints&&n.ints.length){s.ints=[];for(var h=0;h<n.ints.length;++h)typeof n.ints[h]=="number"?s.ints[h]=i.longs===String?String(n.ints[h]):n.ints[h]:s.ints[h]=i.longs===String?u.Long.prototype.toString.call(n.ints[h]):i.longs===Number?new u.LongBits(n.ints[h].low>>>0,n.ints[h].high>>>0).toNumber():n.ints[h]}if(n.strings&&n.strings.length){s.strings=[];for(var h=0;h<n.strings.length;++h)s.strings[h]=i.bytes===String?u.base64.encode(n.strings[h],0,n.strings[h].length):i.bytes===Array?Array.prototype.slice.call(n.strings[h]):n.strings[h]}if(n.tensors&&n.tensors.length){s.tensors=[];for(var h=0;h<n.tensors.length;++h)s.tensors[h]=p.onnx.TensorProto.toObject(n.tensors[h],i)}if(n.graphs&&n.graphs.length){s.graphs=[];for(var h=0;h<n.graphs.length;++h)s.graphs[h]=p.onnx.GraphProto.toObject(n.graphs[h],i)}if(n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.tp!=null&&n.hasOwnProperty("tp")&&(s.tp=p.onnx.TypeProto.toObject(n.tp,i)),n.typeProtos&&n.typeProtos.length){s.typeProtos=[];for(var h=0;h<n.typeProtos.length;++h)s.typeProtos[h]=p.onnx.TypeProto.toObject(n.typeProtos[h],i)}if(n.type!=null&&n.hasOwnProperty("type")&&(s.type=i.enums===String?p.onnx.AttributeProto.AttributeType[n.type]===void 0?n.type:p.onnx.AttributeProto.AttributeType[n.type]:n.type),n.refAttrName!=null&&n.hasOwnProperty("refAttrName")&&(s.refAttrName=n.refAttrName),n.sparseTensor!=null&&n.hasOwnProperty("sparseTensor")&&(s.sparseTensor=p.onnx.SparseTensorProto.toObject(n.sparseTensor,i)),n.sparseTensors&&n.sparseTensors.length){s.sparseTensors=[];for(var h=0;h<n.sparseTensors.length;++h)s.sparseTensors[h]=p.onnx.SparseTensorProto.toObject(n.sparseTensors[h],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.AttributeProto"},o.AttributeType=(function(){var n={},i=Object.create(n);return i[n[0]="UNDEFINED"]=0,i[n[1]="FLOAT"]=1,i[n[2]="INT"]=2,i[n[3]="STRING"]=3,i[n[4]="TENSOR"]=4,i[n[5]="GRAPH"]=5,i[n[11]="SPARSE_TENSOR"]=11,i[n[13]="TYPE_PROTO"]=13,i[n[6]="FLOATS"]=6,i[n[7]="INTS"]=7,i[n[8]="STRINGS"]=8,i[n[9]="TENSORS"]=9,i[n[10]="GRAPHS"]=10,i[n[12]="SPARSE_TENSORS"]=12,i[n[14]="TYPE_PROTOS"]=14,i})(),o})(),d.ValueInfoProto=(function(){function o(n){if(n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.name="",o.prototype.type=null,o.prototype.docString="",o.create=function(n){return new o(n)},o.encode=function(n,i){return i||(i=l.create()),n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(10).string(n.name),n.type!=null&&Object.hasOwnProperty.call(n,"type")&&p.onnx.TypeProto.encode(n.type,i.uint32(18).fork()).ldelim(),n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(26).string(n.docString),i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.ValueInfoProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.name=n.string();break}case 2:{c.type=p.onnx.TypeProto.decode(n,n.uint32());break}case 3:{c.docString=n.string();break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.type!=null&&n.hasOwnProperty("type")){var i=p.onnx.TypeProto.verify(n.type);if(i)return"type."+i}return n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString)?"docString: string expected":null},o.fromObject=function(n){if(n instanceof p.onnx.ValueInfoProto)return n;var i=new p.onnx.ValueInfoProto;if(n.name!=null&&(i.name=String(n.name)),n.type!=null){if(typeof n.type!="object")throw TypeError(".onnx.ValueInfoProto.type: object expected");i.type=p.onnx.TypeProto.fromObject(n.type)}return n.docString!=null&&(i.docString=String(n.docString)),i},o.toObject=function(n,i){i||(i={});var s={};return i.defaults&&(s.name="",s.type=null,s.docString=""),n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.type!=null&&n.hasOwnProperty("type")&&(s.type=p.onnx.TypeProto.toObject(n.type,i)),n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.ValueInfoProto"},o})(),d.NodeProto=(function(){function o(n){if(this.input=[],this.output=[],this.attribute=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.name="",o.prototype.opType="",o.prototype.domain="",o.prototype.attribute=u.emptyArray,o.prototype.docString="",o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.input!=null&&n.input.length)for(var s=0;s<n.input.length;++s)i.uint32(10).string(n.input[s]);if(n.output!=null&&n.output.length)for(var s=0;s<n.output.length;++s)i.uint32(18).string(n.output[s]);if(n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(26).string(n.name),n.opType!=null&&Object.hasOwnProperty.call(n,"opType")&&i.uint32(34).string(n.opType),n.attribute!=null&&n.attribute.length)for(var s=0;s<n.attribute.length;++s)p.onnx.AttributeProto.encode(n.attribute[s],i.uint32(42).fork()).ldelim();return n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(50).string(n.docString),n.domain!=null&&Object.hasOwnProperty.call(n,"domain")&&i.uint32(58).string(n.domain),i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.NodeProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.input&&c.input.length||(c.input=[]),c.input.push(n.string());break}case 2:{c.output&&c.output.length||(c.output=[]),c.output.push(n.string());break}case 3:{c.name=n.string();break}case 4:{c.opType=n.string();break}case 7:{c.domain=n.string();break}case 5:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(p.onnx.AttributeProto.decode(n,n.uint32()));break}case 6:{c.docString=n.string();break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.input!=null&&n.hasOwnProperty("input")){if(!Array.isArray(n.input))return"input: array expected";for(var i=0;i<n.input.length;++i)if(!u.isString(n.input[i]))return"input: string[] expected"}if(n.output!=null&&n.hasOwnProperty("output")){if(!Array.isArray(n.output))return"output: array expected";for(var i=0;i<n.output.length;++i)if(!u.isString(n.output[i]))return"output: string[] expected"}if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.opType!=null&&n.hasOwnProperty("opType")&&!u.isString(n.opType))return"opType: string expected";if(n.domain!=null&&n.hasOwnProperty("domain")&&!u.isString(n.domain))return"domain: string expected";if(n.attribute!=null&&n.hasOwnProperty("attribute")){if(!Array.isArray(n.attribute))return"attribute: array expected";for(var i=0;i<n.attribute.length;++i){var s=p.onnx.AttributeProto.verify(n.attribute[i]);if(s)return"attribute."+s}}return n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString)?"docString: string expected":null},o.fromObject=function(n){if(n instanceof p.onnx.NodeProto)return n;var i=new p.onnx.NodeProto;if(n.input){if(!Array.isArray(n.input))throw TypeError(".onnx.NodeProto.input: array expected");i.input=[];for(var s=0;s<n.input.length;++s)i.input[s]=String(n.input[s])}if(n.output){if(!Array.isArray(n.output))throw TypeError(".onnx.NodeProto.output: array expected");i.output=[];for(var s=0;s<n.output.length;++s)i.output[s]=String(n.output[s])}if(n.name!=null&&(i.name=String(n.name)),n.opType!=null&&(i.opType=String(n.opType)),n.domain!=null&&(i.domain=String(n.domain)),n.attribute){if(!Array.isArray(n.attribute))throw TypeError(".onnx.NodeProto.attribute: array expected");i.attribute=[];for(var s=0;s<n.attribute.length;++s){if(typeof n.attribute[s]!="object")throw TypeError(".onnx.NodeProto.attribute: object expected");i.attribute[s]=p.onnx.AttributeProto.fromObject(n.attribute[s])}}return n.docString!=null&&(i.docString=String(n.docString)),i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[]),i.defaults&&(s.name="",s.opType="",s.docString="",s.domain=""),n.input&&n.input.length){s.input=[];for(var c=0;c<n.input.length;++c)s.input[c]=n.input[c]}if(n.output&&n.output.length){s.output=[];for(var c=0;c<n.output.length;++c)s.output[c]=n.output[c]}if(n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.opType!=null&&n.hasOwnProperty("opType")&&(s.opType=n.opType),n.attribute&&n.attribute.length){s.attribute=[];for(var c=0;c<n.attribute.length;++c)s.attribute[c]=p.onnx.AttributeProto.toObject(n.attribute[c],i)}return n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.domain!=null&&n.hasOwnProperty("domain")&&(s.domain=n.domain),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.NodeProto"},o})(),d.TrainingInfoProto=(function(){function o(n){if(this.initializationBinding=[],this.updateBinding=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.initialization=null,o.prototype.algorithm=null,o.prototype.initializationBinding=u.emptyArray,o.prototype.updateBinding=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.initialization!=null&&Object.hasOwnProperty.call(n,"initialization")&&p.onnx.GraphProto.encode(n.initialization,i.uint32(10).fork()).ldelim(),n.algorithm!=null&&Object.hasOwnProperty.call(n,"algorithm")&&p.onnx.GraphProto.encode(n.algorithm,i.uint32(18).fork()).ldelim(),n.initializationBinding!=null&&n.initializationBinding.length)for(var s=0;s<n.initializationBinding.length;++s)p.onnx.StringStringEntryProto.encode(n.initializationBinding[s],i.uint32(26).fork()).ldelim();if(n.updateBinding!=null&&n.updateBinding.length)for(var s=0;s<n.updateBinding.length;++s)p.onnx.StringStringEntryProto.encode(n.updateBinding[s],i.uint32(34).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.TrainingInfoProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.initialization=p.onnx.GraphProto.decode(n,n.uint32());break}case 2:{c.algorithm=p.onnx.GraphProto.decode(n,n.uint32());break}case 3:{c.initializationBinding&&c.initializationBinding.length||(c.initializationBinding=[]),c.initializationBinding.push(p.onnx.StringStringEntryProto.decode(n,n.uint32()));break}case 4:{c.updateBinding&&c.updateBinding.length||(c.updateBinding=[]),c.updateBinding.push(p.onnx.StringStringEntryProto.decode(n,n.uint32()));break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.initialization!=null&&n.hasOwnProperty("initialization")){var i=p.onnx.GraphProto.verify(n.initialization);if(i)return"initialization."+i}if(n.algorithm!=null&&n.hasOwnProperty("algorithm")){var i=p.onnx.GraphProto.verify(n.algorithm);if(i)return"algorithm."+i}if(n.initializationBinding!=null&&n.hasOwnProperty("initializationBinding")){if(!Array.isArray(n.initializationBinding))return"initializationBinding: array expected";for(var s=0;s<n.initializationBinding.length;++s){var i=p.onnx.StringStringEntryProto.verify(n.initializationBinding[s]);if(i)return"initializationBinding."+i}}if(n.updateBinding!=null&&n.hasOwnProperty("updateBinding")){if(!Array.isArray(n.updateBinding))return"updateBinding: array expected";for(var s=0;s<n.updateBinding.length;++s){var i=p.onnx.StringStringEntryProto.verify(n.updateBinding[s]);if(i)return"updateBinding."+i}}return null},o.fromObject=function(n){if(n instanceof p.onnx.TrainingInfoProto)return n;var i=new p.onnx.TrainingInfoProto;if(n.initialization!=null){if(typeof n.initialization!="object")throw TypeError(".onnx.TrainingInfoProto.initialization: object expected");i.initialization=p.onnx.GraphProto.fromObject(n.initialization)}if(n.algorithm!=null){if(typeof n.algorithm!="object")throw TypeError(".onnx.TrainingInfoProto.algorithm: object expected");i.algorithm=p.onnx.GraphProto.fromObject(n.algorithm)}if(n.initializationBinding){if(!Array.isArray(n.initializationBinding))throw TypeError(".onnx.TrainingInfoProto.initializationBinding: array expected");i.initializationBinding=[];for(var s=0;s<n.initializationBinding.length;++s){if(typeof n.initializationBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.initializationBinding: object expected");i.initializationBinding[s]=p.onnx.StringStringEntryProto.fromObject(n.initializationBinding[s])}}if(n.updateBinding){if(!Array.isArray(n.updateBinding))throw TypeError(".onnx.TrainingInfoProto.updateBinding: array expected");i.updateBinding=[];for(var s=0;s<n.updateBinding.length;++s){if(typeof n.updateBinding[s]!="object")throw TypeError(".onnx.TrainingInfoProto.updateBinding: object expected");i.updateBinding[s]=p.onnx.StringStringEntryProto.fromObject(n.updateBinding[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.initializationBinding=[],s.updateBinding=[]),i.defaults&&(s.initialization=null,s.algorithm=null),n.initialization!=null&&n.hasOwnProperty("initialization")&&(s.initialization=p.onnx.GraphProto.toObject(n.initialization,i)),n.algorithm!=null&&n.hasOwnProperty("algorithm")&&(s.algorithm=p.onnx.GraphProto.toObject(n.algorithm,i)),n.initializationBinding&&n.initializationBinding.length){s.initializationBinding=[];for(var c=0;c<n.initializationBinding.length;++c)s.initializationBinding[c]=p.onnx.StringStringEntryProto.toObject(n.initializationBinding[c],i)}if(n.updateBinding&&n.updateBinding.length){s.updateBinding=[];for(var c=0;c<n.updateBinding.length;++c)s.updateBinding[c]=p.onnx.StringStringEntryProto.toObject(n.updateBinding[c],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.TrainingInfoProto"},o})(),d.ModelProto=(function(){function o(n){if(this.opsetImport=[],this.metadataProps=[],this.trainingInfo=[],this.functions=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.irVersion=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.opsetImport=u.emptyArray,o.prototype.producerName="",o.prototype.producerVersion="",o.prototype.domain="",o.prototype.modelVersion=u.Long?u.Long.fromBits(0,0,!1):0,o.prototype.docString="",o.prototype.graph=null,o.prototype.metadataProps=u.emptyArray,o.prototype.trainingInfo=u.emptyArray,o.prototype.functions=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.irVersion!=null&&Object.hasOwnProperty.call(n,"irVersion")&&i.uint32(8).int64(n.irVersion),n.producerName!=null&&Object.hasOwnProperty.call(n,"producerName")&&i.uint32(18).string(n.producerName),n.producerVersion!=null&&Object.hasOwnProperty.call(n,"producerVersion")&&i.uint32(26).string(n.producerVersion),n.domain!=null&&Object.hasOwnProperty.call(n,"domain")&&i.uint32(34).string(n.domain),n.modelVersion!=null&&Object.hasOwnProperty.call(n,"modelVersion")&&i.uint32(40).int64(n.modelVersion),n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(50).string(n.docString),n.graph!=null&&Object.hasOwnProperty.call(n,"graph")&&p.onnx.GraphProto.encode(n.graph,i.uint32(58).fork()).ldelim(),n.opsetImport!=null&&n.opsetImport.length)for(var s=0;s<n.opsetImport.length;++s)p.onnx.OperatorSetIdProto.encode(n.opsetImport[s],i.uint32(66).fork()).ldelim();if(n.metadataProps!=null&&n.metadataProps.length)for(var s=0;s<n.metadataProps.length;++s)p.onnx.StringStringEntryProto.encode(n.metadataProps[s],i.uint32(114).fork()).ldelim();if(n.trainingInfo!=null&&n.trainingInfo.length)for(var s=0;s<n.trainingInfo.length;++s)p.onnx.TrainingInfoProto.encode(n.trainingInfo[s],i.uint32(162).fork()).ldelim();if(n.functions!=null&&n.functions.length)for(var s=0;s<n.functions.length;++s)p.onnx.FunctionProto.encode(n.functions[s],i.uint32(202).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.ModelProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.irVersion=n.int64();break}case 8:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(p.onnx.OperatorSetIdProto.decode(n,n.uint32()));break}case 2:{c.producerName=n.string();break}case 3:{c.producerVersion=n.string();break}case 4:{c.domain=n.string();break}case 5:{c.modelVersion=n.int64();break}case 6:{c.docString=n.string();break}case 7:{c.graph=p.onnx.GraphProto.decode(n,n.uint32());break}case 14:{c.metadataProps&&c.metadataProps.length||(c.metadataProps=[]),c.metadataProps.push(p.onnx.StringStringEntryProto.decode(n,n.uint32()));break}case 20:{c.trainingInfo&&c.trainingInfo.length||(c.trainingInfo=[]),c.trainingInfo.push(p.onnx.TrainingInfoProto.decode(n,n.uint32()));break}case 25:{c.functions&&c.functions.length||(c.functions=[]),c.functions.push(p.onnx.FunctionProto.decode(n,n.uint32()));break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.irVersion!=null&&n.hasOwnProperty("irVersion")&&!u.isInteger(n.irVersion)&&!(n.irVersion&&u.isInteger(n.irVersion.low)&&u.isInteger(n.irVersion.high)))return"irVersion: integer|Long expected";if(n.opsetImport!=null&&n.hasOwnProperty("opsetImport")){if(!Array.isArray(n.opsetImport))return"opsetImport: array expected";for(var i=0;i<n.opsetImport.length;++i){var s=p.onnx.OperatorSetIdProto.verify(n.opsetImport[i]);if(s)return"opsetImport."+s}}if(n.producerName!=null&&n.hasOwnProperty("producerName")&&!u.isString(n.producerName))return"producerName: string expected";if(n.producerVersion!=null&&n.hasOwnProperty("producerVersion")&&!u.isString(n.producerVersion))return"producerVersion: string expected";if(n.domain!=null&&n.hasOwnProperty("domain")&&!u.isString(n.domain))return"domain: string expected";if(n.modelVersion!=null&&n.hasOwnProperty("modelVersion")&&!u.isInteger(n.modelVersion)&&!(n.modelVersion&&u.isInteger(n.modelVersion.low)&&u.isInteger(n.modelVersion.high)))return"modelVersion: integer|Long expected";if(n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString))return"docString: string expected";if(n.graph!=null&&n.hasOwnProperty("graph")){var s=p.onnx.GraphProto.verify(n.graph);if(s)return"graph."+s}if(n.metadataProps!=null&&n.hasOwnProperty("metadataProps")){if(!Array.isArray(n.metadataProps))return"metadataProps: array expected";for(var i=0;i<n.metadataProps.length;++i){var s=p.onnx.StringStringEntryProto.verify(n.metadataProps[i]);if(s)return"metadataProps."+s}}if(n.trainingInfo!=null&&n.hasOwnProperty("trainingInfo")){if(!Array.isArray(n.trainingInfo))return"trainingInfo: array expected";for(var i=0;i<n.trainingInfo.length;++i){var s=p.onnx.TrainingInfoProto.verify(n.trainingInfo[i]);if(s)return"trainingInfo."+s}}if(n.functions!=null&&n.hasOwnProperty("functions")){if(!Array.isArray(n.functions))return"functions: array expected";for(var i=0;i<n.functions.length;++i){var s=p.onnx.FunctionProto.verify(n.functions[i]);if(s)return"functions."+s}}return null},o.fromObject=function(n){if(n instanceof p.onnx.ModelProto)return n;var i=new p.onnx.ModelProto;if(n.irVersion!=null&&(u.Long?(i.irVersion=u.Long.fromValue(n.irVersion)).unsigned=!1:typeof n.irVersion=="string"?i.irVersion=parseInt(n.irVersion,10):typeof n.irVersion=="number"?i.irVersion=n.irVersion:typeof n.irVersion=="object"&&(i.irVersion=new u.LongBits(n.irVersion.low>>>0,n.irVersion.high>>>0).toNumber())),n.opsetImport){if(!Array.isArray(n.opsetImport))throw TypeError(".onnx.ModelProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<n.opsetImport.length;++s){if(typeof n.opsetImport[s]!="object")throw TypeError(".onnx.ModelProto.opsetImport: object expected");i.opsetImport[s]=p.onnx.OperatorSetIdProto.fromObject(n.opsetImport[s])}}if(n.producerName!=null&&(i.producerName=String(n.producerName)),n.producerVersion!=null&&(i.producerVersion=String(n.producerVersion)),n.domain!=null&&(i.domain=String(n.domain)),n.modelVersion!=null&&(u.Long?(i.modelVersion=u.Long.fromValue(n.modelVersion)).unsigned=!1:typeof n.modelVersion=="string"?i.modelVersion=parseInt(n.modelVersion,10):typeof n.modelVersion=="number"?i.modelVersion=n.modelVersion:typeof n.modelVersion=="object"&&(i.modelVersion=new u.LongBits(n.modelVersion.low>>>0,n.modelVersion.high>>>0).toNumber())),n.docString!=null&&(i.docString=String(n.docString)),n.graph!=null){if(typeof n.graph!="object")throw TypeError(".onnx.ModelProto.graph: object expected");i.graph=p.onnx.GraphProto.fromObject(n.graph)}if(n.metadataProps){if(!Array.isArray(n.metadataProps))throw TypeError(".onnx.ModelProto.metadataProps: array expected");i.metadataProps=[];for(var s=0;s<n.metadataProps.length;++s){if(typeof n.metadataProps[s]!="object")throw TypeError(".onnx.ModelProto.metadataProps: object expected");i.metadataProps[s]=p.onnx.StringStringEntryProto.fromObject(n.metadataProps[s])}}if(n.trainingInfo){if(!Array.isArray(n.trainingInfo))throw TypeError(".onnx.ModelProto.trainingInfo: array expected");i.trainingInfo=[];for(var s=0;s<n.trainingInfo.length;++s){if(typeof n.trainingInfo[s]!="object")throw TypeError(".onnx.ModelProto.trainingInfo: object expected");i.trainingInfo[s]=p.onnx.TrainingInfoProto.fromObject(n.trainingInfo[s])}}if(n.functions){if(!Array.isArray(n.functions))throw TypeError(".onnx.ModelProto.functions: array expected");i.functions=[];for(var s=0;s<n.functions.length;++s){if(typeof n.functions[s]!="object")throw TypeError(".onnx.ModelProto.functions: object expected");i.functions[s]=p.onnx.FunctionProto.fromObject(n.functions[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.opsetImport=[],s.metadataProps=[],s.trainingInfo=[],s.functions=[]),i.defaults){if(u.Long){var c=new u.Long(0,0,!1);s.irVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.irVersion=i.longs===String?"0":0;if(s.producerName="",s.producerVersion="",s.domain="",u.Long){var c=new u.Long(0,0,!1);s.modelVersion=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.modelVersion=i.longs===String?"0":0;s.docString="",s.graph=null}if(n.irVersion!=null&&n.hasOwnProperty("irVersion")&&(typeof n.irVersion=="number"?s.irVersion=i.longs===String?String(n.irVersion):n.irVersion:s.irVersion=i.longs===String?u.Long.prototype.toString.call(n.irVersion):i.longs===Number?new u.LongBits(n.irVersion.low>>>0,n.irVersion.high>>>0).toNumber():n.irVersion),n.producerName!=null&&n.hasOwnProperty("producerName")&&(s.producerName=n.producerName),n.producerVersion!=null&&n.hasOwnProperty("producerVersion")&&(s.producerVersion=n.producerVersion),n.domain!=null&&n.hasOwnProperty("domain")&&(s.domain=n.domain),n.modelVersion!=null&&n.hasOwnProperty("modelVersion")&&(typeof n.modelVersion=="number"?s.modelVersion=i.longs===String?String(n.modelVersion):n.modelVersion:s.modelVersion=i.longs===String?u.Long.prototype.toString.call(n.modelVersion):i.longs===Number?new u.LongBits(n.modelVersion.low>>>0,n.modelVersion.high>>>0).toNumber():n.modelVersion),n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.graph!=null&&n.hasOwnProperty("graph")&&(s.graph=p.onnx.GraphProto.toObject(n.graph,i)),n.opsetImport&&n.opsetImport.length){s.opsetImport=[];for(var h=0;h<n.opsetImport.length;++h)s.opsetImport[h]=p.onnx.OperatorSetIdProto.toObject(n.opsetImport[h],i)}if(n.metadataProps&&n.metadataProps.length){s.metadataProps=[];for(var h=0;h<n.metadataProps.length;++h)s.metadataProps[h]=p.onnx.StringStringEntryProto.toObject(n.metadataProps[h],i)}if(n.trainingInfo&&n.trainingInfo.length){s.trainingInfo=[];for(var h=0;h<n.trainingInfo.length;++h)s.trainingInfo[h]=p.onnx.TrainingInfoProto.toObject(n.trainingInfo[h],i)}if(n.functions&&n.functions.length){s.functions=[];for(var h=0;h<n.functions.length;++h)s.functions[h]=p.onnx.FunctionProto.toObject(n.functions[h],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.ModelProto"},o})(),d.StringStringEntryProto=(function(){function o(n){if(n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.key="",o.prototype.value="",o.create=function(n){return new o(n)},o.encode=function(n,i){return i||(i=l.create()),n.key!=null&&Object.hasOwnProperty.call(n,"key")&&i.uint32(10).string(n.key),n.value!=null&&Object.hasOwnProperty.call(n,"value")&&i.uint32(18).string(n.value),i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.StringStringEntryProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.key=n.string();break}case 2:{c.value=n.string();break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){return typeof n!="object"||n===null?"object expected":n.key!=null&&n.hasOwnProperty("key")&&!u.isString(n.key)?"key: string expected":n.value!=null&&n.hasOwnProperty("value")&&!u.isString(n.value)?"value: string expected":null},o.fromObject=function(n){if(n instanceof p.onnx.StringStringEntryProto)return n;var i=new p.onnx.StringStringEntryProto;return n.key!=null&&(i.key=String(n.key)),n.value!=null&&(i.value=String(n.value)),i},o.toObject=function(n,i){i||(i={});var s={};return i.defaults&&(s.key="",s.value=""),n.key!=null&&n.hasOwnProperty("key")&&(s.key=n.key),n.value!=null&&n.hasOwnProperty("value")&&(s.value=n.value),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.StringStringEntryProto"},o})(),d.TensorAnnotation=(function(){function o(n){if(this.quantParameterTensorNames=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.tensorName="",o.prototype.quantParameterTensorNames=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.tensorName!=null&&Object.hasOwnProperty.call(n,"tensorName")&&i.uint32(10).string(n.tensorName),n.quantParameterTensorNames!=null&&n.quantParameterTensorNames.length)for(var s=0;s<n.quantParameterTensorNames.length;++s)p.onnx.StringStringEntryProto.encode(n.quantParameterTensorNames[s],i.uint32(18).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.TensorAnnotation;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.tensorName=n.string();break}case 2:{c.quantParameterTensorNames&&c.quantParameterTensorNames.length||(c.quantParameterTensorNames=[]),c.quantParameterTensorNames.push(p.onnx.StringStringEntryProto.decode(n,n.uint32()));break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.tensorName!=null&&n.hasOwnProperty("tensorName")&&!u.isString(n.tensorName))return"tensorName: string expected";if(n.quantParameterTensorNames!=null&&n.hasOwnProperty("quantParameterTensorNames")){if(!Array.isArray(n.quantParameterTensorNames))return"quantParameterTensorNames: array expected";for(var i=0;i<n.quantParameterTensorNames.length;++i){var s=p.onnx.StringStringEntryProto.verify(n.quantParameterTensorNames[i]);if(s)return"quantParameterTensorNames."+s}}return null},o.fromObject=function(n){if(n instanceof p.onnx.TensorAnnotation)return n;var i=new p.onnx.TensorAnnotation;if(n.tensorName!=null&&(i.tensorName=String(n.tensorName)),n.quantParameterTensorNames){if(!Array.isArray(n.quantParameterTensorNames))throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: array expected");i.quantParameterTensorNames=[];for(var s=0;s<n.quantParameterTensorNames.length;++s){if(typeof n.quantParameterTensorNames[s]!="object")throw TypeError(".onnx.TensorAnnotation.quantParameterTensorNames: object expected");i.quantParameterTensorNames[s]=p.onnx.StringStringEntryProto.fromObject(n.quantParameterTensorNames[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.quantParameterTensorNames=[]),i.defaults&&(s.tensorName=""),n.tensorName!=null&&n.hasOwnProperty("tensorName")&&(s.tensorName=n.tensorName),n.quantParameterTensorNames&&n.quantParameterTensorNames.length){s.quantParameterTensorNames=[];for(var c=0;c<n.quantParameterTensorNames.length;++c)s.quantParameterTensorNames[c]=p.onnx.StringStringEntryProto.toObject(n.quantParameterTensorNames[c],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.TensorAnnotation"},o})(),d.GraphProto=(function(){function o(n){if(this.node=[],this.initializer=[],this.sparseInitializer=[],this.input=[],this.output=[],this.valueInfo=[],this.quantizationAnnotation=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.node=u.emptyArray,o.prototype.name="",o.prototype.initializer=u.emptyArray,o.prototype.sparseInitializer=u.emptyArray,o.prototype.docString="",o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.valueInfo=u.emptyArray,o.prototype.quantizationAnnotation=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.node!=null&&n.node.length)for(var s=0;s<n.node.length;++s)p.onnx.NodeProto.encode(n.node[s],i.uint32(10).fork()).ldelim();if(n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(18).string(n.name),n.initializer!=null&&n.initializer.length)for(var s=0;s<n.initializer.length;++s)p.onnx.TensorProto.encode(n.initializer[s],i.uint32(42).fork()).ldelim();if(n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(82).string(n.docString),n.input!=null&&n.input.length)for(var s=0;s<n.input.length;++s)p.onnx.ValueInfoProto.encode(n.input[s],i.uint32(90).fork()).ldelim();if(n.output!=null&&n.output.length)for(var s=0;s<n.output.length;++s)p.onnx.ValueInfoProto.encode(n.output[s],i.uint32(98).fork()).ldelim();if(n.valueInfo!=null&&n.valueInfo.length)for(var s=0;s<n.valueInfo.length;++s)p.onnx.ValueInfoProto.encode(n.valueInfo[s],i.uint32(106).fork()).ldelim();if(n.quantizationAnnotation!=null&&n.quantizationAnnotation.length)for(var s=0;s<n.quantizationAnnotation.length;++s)p.onnx.TensorAnnotation.encode(n.quantizationAnnotation[s],i.uint32(114).fork()).ldelim();if(n.sparseInitializer!=null&&n.sparseInitializer.length)for(var s=0;s<n.sparseInitializer.length;++s)p.onnx.SparseTensorProto.encode(n.sparseInitializer[s],i.uint32(122).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.GraphProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.node&&c.node.length||(c.node=[]),c.node.push(p.onnx.NodeProto.decode(n,n.uint32()));break}case 2:{c.name=n.string();break}case 5:{c.initializer&&c.initializer.length||(c.initializer=[]),c.initializer.push(p.onnx.TensorProto.decode(n,n.uint32()));break}case 15:{c.sparseInitializer&&c.sparseInitializer.length||(c.sparseInitializer=[]),c.sparseInitializer.push(p.onnx.SparseTensorProto.decode(n,n.uint32()));break}case 10:{c.docString=n.string();break}case 11:{c.input&&c.input.length||(c.input=[]),c.input.push(p.onnx.ValueInfoProto.decode(n,n.uint32()));break}case 12:{c.output&&c.output.length||(c.output=[]),c.output.push(p.onnx.ValueInfoProto.decode(n,n.uint32()));break}case 13:{c.valueInfo&&c.valueInfo.length||(c.valueInfo=[]),c.valueInfo.push(p.onnx.ValueInfoProto.decode(n,n.uint32()));break}case 14:{c.quantizationAnnotation&&c.quantizationAnnotation.length||(c.quantizationAnnotation=[]),c.quantizationAnnotation.push(p.onnx.TensorAnnotation.decode(n,n.uint32()));break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.node!=null&&n.hasOwnProperty("node")){if(!Array.isArray(n.node))return"node: array expected";for(var i=0;i<n.node.length;++i){var s=p.onnx.NodeProto.verify(n.node[i]);if(s)return"node."+s}}if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.initializer!=null&&n.hasOwnProperty("initializer")){if(!Array.isArray(n.initializer))return"initializer: array expected";for(var i=0;i<n.initializer.length;++i){var s=p.onnx.TensorProto.verify(n.initializer[i]);if(s)return"initializer."+s}}if(n.sparseInitializer!=null&&n.hasOwnProperty("sparseInitializer")){if(!Array.isArray(n.sparseInitializer))return"sparseInitializer: array expected";for(var i=0;i<n.sparseInitializer.length;++i){var s=p.onnx.SparseTensorProto.verify(n.sparseInitializer[i]);if(s)return"sparseInitializer."+s}}if(n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString))return"docString: string expected";if(n.input!=null&&n.hasOwnProperty("input")){if(!Array.isArray(n.input))return"input: array expected";for(var i=0;i<n.input.length;++i){var s=p.onnx.ValueInfoProto.verify(n.input[i]);if(s)return"input."+s}}if(n.output!=null&&n.hasOwnProperty("output")){if(!Array.isArray(n.output))return"output: array expected";for(var i=0;i<n.output.length;++i){var s=p.onnx.ValueInfoProto.verify(n.output[i]);if(s)return"output."+s}}if(n.valueInfo!=null&&n.hasOwnProperty("valueInfo")){if(!Array.isArray(n.valueInfo))return"valueInfo: array expected";for(var i=0;i<n.valueInfo.length;++i){var s=p.onnx.ValueInfoProto.verify(n.valueInfo[i]);if(s)return"valueInfo."+s}}if(n.quantizationAnnotation!=null&&n.hasOwnProperty("quantizationAnnotation")){if(!Array.isArray(n.quantizationAnnotation))return"quantizationAnnotation: array expected";for(var i=0;i<n.quantizationAnnotation.length;++i){var s=p.onnx.TensorAnnotation.verify(n.quantizationAnnotation[i]);if(s)return"quantizationAnnotation."+s}}return null},o.fromObject=function(n){if(n instanceof p.onnx.GraphProto)return n;var i=new p.onnx.GraphProto;if(n.node){if(!Array.isArray(n.node))throw TypeError(".onnx.GraphProto.node: array expected");i.node=[];for(var s=0;s<n.node.length;++s){if(typeof n.node[s]!="object")throw TypeError(".onnx.GraphProto.node: object expected");i.node[s]=p.onnx.NodeProto.fromObject(n.node[s])}}if(n.name!=null&&(i.name=String(n.name)),n.initializer){if(!Array.isArray(n.initializer))throw TypeError(".onnx.GraphProto.initializer: array expected");i.initializer=[];for(var s=0;s<n.initializer.length;++s){if(typeof n.initializer[s]!="object")throw TypeError(".onnx.GraphProto.initializer: object expected");i.initializer[s]=p.onnx.TensorProto.fromObject(n.initializer[s])}}if(n.sparseInitializer){if(!Array.isArray(n.sparseInitializer))throw TypeError(".onnx.GraphProto.sparseInitializer: array expected");i.sparseInitializer=[];for(var s=0;s<n.sparseInitializer.length;++s){if(typeof n.sparseInitializer[s]!="object")throw TypeError(".onnx.GraphProto.sparseInitializer: object expected");i.sparseInitializer[s]=p.onnx.SparseTensorProto.fromObject(n.sparseInitializer[s])}}if(n.docString!=null&&(i.docString=String(n.docString)),n.input){if(!Array.isArray(n.input))throw TypeError(".onnx.GraphProto.input: array expected");i.input=[];for(var s=0;s<n.input.length;++s){if(typeof n.input[s]!="object")throw TypeError(".onnx.GraphProto.input: object expected");i.input[s]=p.onnx.ValueInfoProto.fromObject(n.input[s])}}if(n.output){if(!Array.isArray(n.output))throw TypeError(".onnx.GraphProto.output: array expected");i.output=[];for(var s=0;s<n.output.length;++s){if(typeof n.output[s]!="object")throw TypeError(".onnx.GraphProto.output: object expected");i.output[s]=p.onnx.ValueInfoProto.fromObject(n.output[s])}}if(n.valueInfo){if(!Array.isArray(n.valueInfo))throw TypeError(".onnx.GraphProto.valueInfo: array expected");i.valueInfo=[];for(var s=0;s<n.valueInfo.length;++s){if(typeof n.valueInfo[s]!="object")throw TypeError(".onnx.GraphProto.valueInfo: object expected");i.valueInfo[s]=p.onnx.ValueInfoProto.fromObject(n.valueInfo[s])}}if(n.quantizationAnnotation){if(!Array.isArray(n.quantizationAnnotation))throw TypeError(".onnx.GraphProto.quantizationAnnotation: array expected");i.quantizationAnnotation=[];for(var s=0;s<n.quantizationAnnotation.length;++s){if(typeof n.quantizationAnnotation[s]!="object")throw TypeError(".onnx.GraphProto.quantizationAnnotation: object expected");i.quantizationAnnotation[s]=p.onnx.TensorAnnotation.fromObject(n.quantizationAnnotation[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.node=[],s.initializer=[],s.input=[],s.output=[],s.valueInfo=[],s.quantizationAnnotation=[],s.sparseInitializer=[]),i.defaults&&(s.name="",s.docString=""),n.node&&n.node.length){s.node=[];for(var c=0;c<n.node.length;++c)s.node[c]=p.onnx.NodeProto.toObject(n.node[c],i)}if(n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.initializer&&n.initializer.length){s.initializer=[];for(var c=0;c<n.initializer.length;++c)s.initializer[c]=p.onnx.TensorProto.toObject(n.initializer[c],i)}if(n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.input&&n.input.length){s.input=[];for(var c=0;c<n.input.length;++c)s.input[c]=p.onnx.ValueInfoProto.toObject(n.input[c],i)}if(n.output&&n.output.length){s.output=[];for(var c=0;c<n.output.length;++c)s.output[c]=p.onnx.ValueInfoProto.toObject(n.output[c],i)}if(n.valueInfo&&n.valueInfo.length){s.valueInfo=[];for(var c=0;c<n.valueInfo.length;++c)s.valueInfo[c]=p.onnx.ValueInfoProto.toObject(n.valueInfo[c],i)}if(n.quantizationAnnotation&&n.quantizationAnnotation.length){s.quantizationAnnotation=[];for(var c=0;c<n.quantizationAnnotation.length;++c)s.quantizationAnnotation[c]=p.onnx.TensorAnnotation.toObject(n.quantizationAnnotation[c],i)}if(n.sparseInitializer&&n.sparseInitializer.length){s.sparseInitializer=[];for(var c=0;c<n.sparseInitializer.length;++c)s.sparseInitializer[c]=p.onnx.SparseTensorProto.toObject(n.sparseInitializer[c],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.GraphProto"},o})(),d.TensorProto=(function(){function o(n){if(this.dims=[],this.floatData=[],this.int32Data=[],this.stringData=[],this.int64Data=[],this.externalData=[],this.doubleData=[],this.uint64Data=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.dims=u.emptyArray,o.prototype.dataType=0,o.prototype.segment=null,o.prototype.floatData=u.emptyArray,o.prototype.int32Data=u.emptyArray,o.prototype.stringData=u.emptyArray,o.prototype.int64Data=u.emptyArray,o.prototype.name="",o.prototype.docString="",o.prototype.rawData=u.newBuffer([]),o.prototype.externalData=u.emptyArray,o.prototype.dataLocation=0,o.prototype.doubleData=u.emptyArray,o.prototype.uint64Data=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.dims!=null&&n.dims.length){i.uint32(10).fork();for(var s=0;s<n.dims.length;++s)i.int64(n.dims[s]);i.ldelim()}if(n.dataType!=null&&Object.hasOwnProperty.call(n,"dataType")&&i.uint32(16).int32(n.dataType),n.segment!=null&&Object.hasOwnProperty.call(n,"segment")&&p.onnx.TensorProto.Segment.encode(n.segment,i.uint32(26).fork()).ldelim(),n.floatData!=null&&n.floatData.length){i.uint32(34).fork();for(var s=0;s<n.floatData.length;++s)i.float(n.floatData[s]);i.ldelim()}if(n.int32Data!=null&&n.int32Data.length){i.uint32(42).fork();for(var s=0;s<n.int32Data.length;++s)i.int32(n.int32Data[s]);i.ldelim()}if(n.stringData!=null&&n.stringData.length)for(var s=0;s<n.stringData.length;++s)i.uint32(50).bytes(n.stringData[s]);if(n.int64Data!=null&&n.int64Data.length){i.uint32(58).fork();for(var s=0;s<n.int64Data.length;++s)i.int64(n.int64Data[s]);i.ldelim()}if(n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(66).string(n.name),n.rawData!=null&&Object.hasOwnProperty.call(n,"rawData")&&i.uint32(74).bytes(n.rawData),n.doubleData!=null&&n.doubleData.length){i.uint32(82).fork();for(var s=0;s<n.doubleData.length;++s)i.double(n.doubleData[s]);i.ldelim()}if(n.uint64Data!=null&&n.uint64Data.length){i.uint32(90).fork();for(var s=0;s<n.uint64Data.length;++s)i.uint64(n.uint64Data[s]);i.ldelim()}if(n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(98).string(n.docString),n.externalData!=null&&n.externalData.length)for(var s=0;s<n.externalData.length;++s)p.onnx.StringStringEntryProto.encode(n.externalData[s],i.uint32(106).fork()).ldelim();return n.dataLocation!=null&&Object.hasOwnProperty.call(n,"dataLocation")&&i.uint32(112).int32(n.dataLocation),i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.TensorProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.dims.push(n.int64());else c.dims.push(n.int64());break}case 2:{c.dataType=n.int32();break}case 3:{c.segment=p.onnx.TensorProto.Segment.decode(n,n.uint32());break}case 4:{if(c.floatData&&c.floatData.length||(c.floatData=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.floatData.push(n.float());else c.floatData.push(n.float());break}case 5:{if(c.int32Data&&c.int32Data.length||(c.int32Data=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.int32Data.push(n.int32());else c.int32Data.push(n.int32());break}case 6:{c.stringData&&c.stringData.length||(c.stringData=[]),c.stringData.push(n.bytes());break}case 7:{if(c.int64Data&&c.int64Data.length||(c.int64Data=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.int64Data.push(n.int64());else c.int64Data.push(n.int64());break}case 8:{c.name=n.string();break}case 12:{c.docString=n.string();break}case 9:{c.rawData=n.bytes();break}case 13:{c.externalData&&c.externalData.length||(c.externalData=[]),c.externalData.push(p.onnx.StringStringEntryProto.decode(n,n.uint32()));break}case 14:{c.dataLocation=n.int32();break}case 10:{if(c.doubleData&&c.doubleData.length||(c.doubleData=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.doubleData.push(n.double());else c.doubleData.push(n.double());break}case 11:{if(c.uint64Data&&c.uint64Data.length||(c.uint64Data=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.uint64Data.push(n.uint64());else c.uint64Data.push(n.uint64());break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.dims!=null&&n.hasOwnProperty("dims")){if(!Array.isArray(n.dims))return"dims: array expected";for(var i=0;i<n.dims.length;++i)if(!u.isInteger(n.dims[i])&&!(n.dims[i]&&u.isInteger(n.dims[i].low)&&u.isInteger(n.dims[i].high)))return"dims: integer|Long[] expected"}if(n.dataType!=null&&n.hasOwnProperty("dataType")&&!u.isInteger(n.dataType))return"dataType: integer expected";if(n.segment!=null&&n.hasOwnProperty("segment")){var s=p.onnx.TensorProto.Segment.verify(n.segment);if(s)return"segment."+s}if(n.floatData!=null&&n.hasOwnProperty("floatData")){if(!Array.isArray(n.floatData))return"floatData: array expected";for(var i=0;i<n.floatData.length;++i)if(typeof n.floatData[i]!="number")return"floatData: number[] expected"}if(n.int32Data!=null&&n.hasOwnProperty("int32Data")){if(!Array.isArray(n.int32Data))return"int32Data: array expected";for(var i=0;i<n.int32Data.length;++i)if(!u.isInteger(n.int32Data[i]))return"int32Data: integer[] expected"}if(n.stringData!=null&&n.hasOwnProperty("stringData")){if(!Array.isArray(n.stringData))return"stringData: array expected";for(var i=0;i<n.stringData.length;++i)if(!(n.stringData[i]&&typeof n.stringData[i].length=="number"||u.isString(n.stringData[i])))return"stringData: buffer[] expected"}if(n.int64Data!=null&&n.hasOwnProperty("int64Data")){if(!Array.isArray(n.int64Data))return"int64Data: array expected";for(var i=0;i<n.int64Data.length;++i)if(!u.isInteger(n.int64Data[i])&&!(n.int64Data[i]&&u.isInteger(n.int64Data[i].low)&&u.isInteger(n.int64Data[i].high)))return"int64Data: integer|Long[] expected"}if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString))return"docString: string expected";if(n.rawData!=null&&n.hasOwnProperty("rawData")&&!(n.rawData&&typeof n.rawData.length=="number"||u.isString(n.rawData)))return"rawData: buffer expected";if(n.externalData!=null&&n.hasOwnProperty("externalData")){if(!Array.isArray(n.externalData))return"externalData: array expected";for(var i=0;i<n.externalData.length;++i){var s=p.onnx.StringStringEntryProto.verify(n.externalData[i]);if(s)return"externalData."+s}}if(n.dataLocation!=null&&n.hasOwnProperty("dataLocation"))switch(n.dataLocation){default:return"dataLocation: enum value expected";case 0:case 1:break}if(n.doubleData!=null&&n.hasOwnProperty("doubleData")){if(!Array.isArray(n.doubleData))return"doubleData: array expected";for(var i=0;i<n.doubleData.length;++i)if(typeof n.doubleData[i]!="number")return"doubleData: number[] expected"}if(n.uint64Data!=null&&n.hasOwnProperty("uint64Data")){if(!Array.isArray(n.uint64Data))return"uint64Data: array expected";for(var i=0;i<n.uint64Data.length;++i)if(!u.isInteger(n.uint64Data[i])&&!(n.uint64Data[i]&&u.isInteger(n.uint64Data[i].low)&&u.isInteger(n.uint64Data[i].high)))return"uint64Data: integer|Long[] expected"}return null},o.fromObject=function(n){if(n instanceof p.onnx.TensorProto)return n;var i=new p.onnx.TensorProto;if(n.dims){if(!Array.isArray(n.dims))throw TypeError(".onnx.TensorProto.dims: array expected");i.dims=[];for(var s=0;s<n.dims.length;++s)u.Long?(i.dims[s]=u.Long.fromValue(n.dims[s])).unsigned=!1:typeof n.dims[s]=="string"?i.dims[s]=parseInt(n.dims[s],10):typeof n.dims[s]=="number"?i.dims[s]=n.dims[s]:typeof n.dims[s]=="object"&&(i.dims[s]=new u.LongBits(n.dims[s].low>>>0,n.dims[s].high>>>0).toNumber())}if(n.dataType!=null&&(i.dataType=n.dataType|0),n.segment!=null){if(typeof n.segment!="object")throw TypeError(".onnx.TensorProto.segment: object expected");i.segment=p.onnx.TensorProto.Segment.fromObject(n.segment)}if(n.floatData){if(!Array.isArray(n.floatData))throw TypeError(".onnx.TensorProto.floatData: array expected");i.floatData=[];for(var s=0;s<n.floatData.length;++s)i.floatData[s]=Number(n.floatData[s])}if(n.int32Data){if(!Array.isArray(n.int32Data))throw TypeError(".onnx.TensorProto.int32Data: array expected");i.int32Data=[];for(var s=0;s<n.int32Data.length;++s)i.int32Data[s]=n.int32Data[s]|0}if(n.stringData){if(!Array.isArray(n.stringData))throw TypeError(".onnx.TensorProto.stringData: array expected");i.stringData=[];for(var s=0;s<n.stringData.length;++s)typeof n.stringData[s]=="string"?u.base64.decode(n.stringData[s],i.stringData[s]=u.newBuffer(u.base64.length(n.stringData[s])),0):n.stringData[s].length>=0&&(i.stringData[s]=n.stringData[s])}if(n.int64Data){if(!Array.isArray(n.int64Data))throw TypeError(".onnx.TensorProto.int64Data: array expected");i.int64Data=[];for(var s=0;s<n.int64Data.length;++s)u.Long?(i.int64Data[s]=u.Long.fromValue(n.int64Data[s])).unsigned=!1:typeof n.int64Data[s]=="string"?i.int64Data[s]=parseInt(n.int64Data[s],10):typeof n.int64Data[s]=="number"?i.int64Data[s]=n.int64Data[s]:typeof n.int64Data[s]=="object"&&(i.int64Data[s]=new u.LongBits(n.int64Data[s].low>>>0,n.int64Data[s].high>>>0).toNumber())}if(n.name!=null&&(i.name=String(n.name)),n.docString!=null&&(i.docString=String(n.docString)),n.rawData!=null&&(typeof n.rawData=="string"?u.base64.decode(n.rawData,i.rawData=u.newBuffer(u.base64.length(n.rawData)),0):n.rawData.length>=0&&(i.rawData=n.rawData)),n.externalData){if(!Array.isArray(n.externalData))throw TypeError(".onnx.TensorProto.externalData: array expected");i.externalData=[];for(var s=0;s<n.externalData.length;++s){if(typeof n.externalData[s]!="object")throw TypeError(".onnx.TensorProto.externalData: object expected");i.externalData[s]=p.onnx.StringStringEntryProto.fromObject(n.externalData[s])}}switch(n.dataLocation){default:if(typeof n.dataLocation=="number"){i.dataLocation=n.dataLocation;break}break;case"DEFAULT":case 0:i.dataLocation=0;break;case"EXTERNAL":case 1:i.dataLocation=1;break}if(n.doubleData){if(!Array.isArray(n.doubleData))throw TypeError(".onnx.TensorProto.doubleData: array expected");i.doubleData=[];for(var s=0;s<n.doubleData.length;++s)i.doubleData[s]=Number(n.doubleData[s])}if(n.uint64Data){if(!Array.isArray(n.uint64Data))throw TypeError(".onnx.TensorProto.uint64Data: array expected");i.uint64Data=[];for(var s=0;s<n.uint64Data.length;++s)u.Long?(i.uint64Data[s]=u.Long.fromValue(n.uint64Data[s])).unsigned=!0:typeof n.uint64Data[s]=="string"?i.uint64Data[s]=parseInt(n.uint64Data[s],10):typeof n.uint64Data[s]=="number"?i.uint64Data[s]=n.uint64Data[s]:typeof n.uint64Data[s]=="object"&&(i.uint64Data[s]=new u.LongBits(n.uint64Data[s].low>>>0,n.uint64Data[s].high>>>0).toNumber(!0))}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[],s.floatData=[],s.int32Data=[],s.stringData=[],s.int64Data=[],s.doubleData=[],s.uint64Data=[],s.externalData=[]),i.defaults&&(s.dataType=0,s.segment=null,s.name="",i.bytes===String?s.rawData="":(s.rawData=[],i.bytes!==Array&&(s.rawData=u.newBuffer(s.rawData))),s.docString="",s.dataLocation=i.enums===String?"DEFAULT":0),n.dims&&n.dims.length){s.dims=[];for(var c=0;c<n.dims.length;++c)typeof n.dims[c]=="number"?s.dims[c]=i.longs===String?String(n.dims[c]):n.dims[c]:s.dims[c]=i.longs===String?u.Long.prototype.toString.call(n.dims[c]):i.longs===Number?new u.LongBits(n.dims[c].low>>>0,n.dims[c].high>>>0).toNumber():n.dims[c]}if(n.dataType!=null&&n.hasOwnProperty("dataType")&&(s.dataType=n.dataType),n.segment!=null&&n.hasOwnProperty("segment")&&(s.segment=p.onnx.TensorProto.Segment.toObject(n.segment,i)),n.floatData&&n.floatData.length){s.floatData=[];for(var c=0;c<n.floatData.length;++c)s.floatData[c]=i.json&&!isFinite(n.floatData[c])?String(n.floatData[c]):n.floatData[c]}if(n.int32Data&&n.int32Data.length){s.int32Data=[];for(var c=0;c<n.int32Data.length;++c)s.int32Data[c]=n.int32Data[c]}if(n.stringData&&n.stringData.length){s.stringData=[];for(var c=0;c<n.stringData.length;++c)s.stringData[c]=i.bytes===String?u.base64.encode(n.stringData[c],0,n.stringData[c].length):i.bytes===Array?Array.prototype.slice.call(n.stringData[c]):n.stringData[c]}if(n.int64Data&&n.int64Data.length){s.int64Data=[];for(var c=0;c<n.int64Data.length;++c)typeof n.int64Data[c]=="number"?s.int64Data[c]=i.longs===String?String(n.int64Data[c]):n.int64Data[c]:s.int64Data[c]=i.longs===String?u.Long.prototype.toString.call(n.int64Data[c]):i.longs===Number?new u.LongBits(n.int64Data[c].low>>>0,n.int64Data[c].high>>>0).toNumber():n.int64Data[c]}if(n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.rawData!=null&&n.hasOwnProperty("rawData")&&(s.rawData=i.bytes===String?u.base64.encode(n.rawData,0,n.rawData.length):i.bytes===Array?Array.prototype.slice.call(n.rawData):n.rawData),n.doubleData&&n.doubleData.length){s.doubleData=[];for(var c=0;c<n.doubleData.length;++c)s.doubleData[c]=i.json&&!isFinite(n.doubleData[c])?String(n.doubleData[c]):n.doubleData[c]}if(n.uint64Data&&n.uint64Data.length){s.uint64Data=[];for(var c=0;c<n.uint64Data.length;++c)typeof n.uint64Data[c]=="number"?s.uint64Data[c]=i.longs===String?String(n.uint64Data[c]):n.uint64Data[c]:s.uint64Data[c]=i.longs===String?u.Long.prototype.toString.call(n.uint64Data[c]):i.longs===Number?new u.LongBits(n.uint64Data[c].low>>>0,n.uint64Data[c].high>>>0).toNumber(!0):n.uint64Data[c]}if(n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.externalData&&n.externalData.length){s.externalData=[];for(var c=0;c<n.externalData.length;++c)s.externalData[c]=p.onnx.StringStringEntryProto.toObject(n.externalData[c],i)}return n.dataLocation!=null&&n.hasOwnProperty("dataLocation")&&(s.dataLocation=i.enums===String?p.onnx.TensorProto.DataLocation[n.dataLocation]===void 0?n.dataLocation:p.onnx.TensorProto.DataLocation[n.dataLocation]:n.dataLocation),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.TensorProto"},o.DataType=(function(){var n={},i=Object.create(n);return i[n[0]="UNDEFINED"]=0,i[n[1]="FLOAT"]=1,i[n[2]="UINT8"]=2,i[n[3]="INT8"]=3,i[n[4]="UINT16"]=4,i[n[5]="INT16"]=5,i[n[6]="INT32"]=6,i[n[7]="INT64"]=7,i[n[8]="STRING"]=8,i[n[9]="BOOL"]=9,i[n[10]="FLOAT16"]=10,i[n[11]="DOUBLE"]=11,i[n[12]="UINT32"]=12,i[n[13]="UINT64"]=13,i[n[14]="COMPLEX64"]=14,i[n[15]="COMPLEX128"]=15,i[n[16]="BFLOAT16"]=16,i[n[17]="FLOAT8E4M3FN"]=17,i[n[18]="FLOAT8E4M3FNUZ"]=18,i[n[19]="FLOAT8E5M2"]=19,i[n[20]="FLOAT8E5M2FNUZ"]=20,i})(),o.Segment=(function(){function n(i){if(i)for(var s=Object.keys(i),c=0;c<s.length;++c)i[s[c]]!=null&&(this[s[c]]=i[s[c]])}return n.prototype.begin=u.Long?u.Long.fromBits(0,0,!1):0,n.prototype.end=u.Long?u.Long.fromBits(0,0,!1):0,n.create=function(i){return new n(i)},n.encode=function(i,s){return s||(s=l.create()),i.begin!=null&&Object.hasOwnProperty.call(i,"begin")&&s.uint32(8).int64(i.begin),i.end!=null&&Object.hasOwnProperty.call(i,"end")&&s.uint32(16).int64(i.end),s},n.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},n.decode=function(i,s){i instanceof a||(i=a.create(i));for(var c=s===void 0?i.len:i.pos+s,h=new p.onnx.TensorProto.Segment;i.pos<c;){var f=i.uint32();switch(f>>>3){case 1:{h.begin=i.int64();break}case 2:{h.end=i.int64();break}default:i.skipType(f&7);break}}return h},n.decodeDelimited=function(i){return i instanceof a||(i=new a(i)),this.decode(i,i.uint32())},n.verify=function(i){return typeof i!="object"||i===null?"object expected":i.begin!=null&&i.hasOwnProperty("begin")&&!u.isInteger(i.begin)&&!(i.begin&&u.isInteger(i.begin.low)&&u.isInteger(i.begin.high))?"begin: integer|Long expected":i.end!=null&&i.hasOwnProperty("end")&&!u.isInteger(i.end)&&!(i.end&&u.isInteger(i.end.low)&&u.isInteger(i.end.high))?"end: integer|Long expected":null},n.fromObject=function(i){if(i instanceof p.onnx.TensorProto.Segment)return i;var s=new p.onnx.TensorProto.Segment;return i.begin!=null&&(u.Long?(s.begin=u.Long.fromValue(i.begin)).unsigned=!1:typeof i.begin=="string"?s.begin=parseInt(i.begin,10):typeof i.begin=="number"?s.begin=i.begin:typeof i.begin=="object"&&(s.begin=new u.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber())),i.end!=null&&(u.Long?(s.end=u.Long.fromValue(i.end)).unsigned=!1:typeof i.end=="string"?s.end=parseInt(i.end,10):typeof i.end=="number"?s.end=i.end:typeof i.end=="object"&&(s.end=new u.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber())),s},n.toObject=function(i,s){s||(s={});var c={};if(s.defaults){if(u.Long){var h=new u.Long(0,0,!1);c.begin=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else c.begin=s.longs===String?"0":0;if(u.Long){var h=new u.Long(0,0,!1);c.end=s.longs===String?h.toString():s.longs===Number?h.toNumber():h}else c.end=s.longs===String?"0":0}return i.begin!=null&&i.hasOwnProperty("begin")&&(typeof i.begin=="number"?c.begin=s.longs===String?String(i.begin):i.begin:c.begin=s.longs===String?u.Long.prototype.toString.call(i.begin):s.longs===Number?new u.LongBits(i.begin.low>>>0,i.begin.high>>>0).toNumber():i.begin),i.end!=null&&i.hasOwnProperty("end")&&(typeof i.end=="number"?c.end=s.longs===String?String(i.end):i.end:c.end=s.longs===String?u.Long.prototype.toString.call(i.end):s.longs===Number?new u.LongBits(i.end.low>>>0,i.end.high>>>0).toNumber():i.end),c},n.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},n.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TensorProto.Segment"},n})(),o.DataLocation=(function(){var n={},i=Object.create(n);return i[n[0]="DEFAULT"]=0,i[n[1]="EXTERNAL"]=1,i})(),o})(),d.SparseTensorProto=(function(){function o(n){if(this.dims=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.values=null,o.prototype.indices=null,o.prototype.dims=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.values!=null&&Object.hasOwnProperty.call(n,"values")&&p.onnx.TensorProto.encode(n.values,i.uint32(10).fork()).ldelim(),n.indices!=null&&Object.hasOwnProperty.call(n,"indices")&&p.onnx.TensorProto.encode(n.indices,i.uint32(18).fork()).ldelim(),n.dims!=null&&n.dims.length){i.uint32(26).fork();for(var s=0;s<n.dims.length;++s)i.int64(n.dims[s]);i.ldelim()}return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.SparseTensorProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.values=p.onnx.TensorProto.decode(n,n.uint32());break}case 2:{c.indices=p.onnx.TensorProto.decode(n,n.uint32());break}case 3:{if(c.dims&&c.dims.length||(c.dims=[]),(h&7)===2)for(var f=n.uint32()+n.pos;n.pos<f;)c.dims.push(n.int64());else c.dims.push(n.int64());break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.values!=null&&n.hasOwnProperty("values")){var i=p.onnx.TensorProto.verify(n.values);if(i)return"values."+i}if(n.indices!=null&&n.hasOwnProperty("indices")){var i=p.onnx.TensorProto.verify(n.indices);if(i)return"indices."+i}if(n.dims!=null&&n.hasOwnProperty("dims")){if(!Array.isArray(n.dims))return"dims: array expected";for(var s=0;s<n.dims.length;++s)if(!u.isInteger(n.dims[s])&&!(n.dims[s]&&u.isInteger(n.dims[s].low)&&u.isInteger(n.dims[s].high)))return"dims: integer|Long[] expected"}return null},o.fromObject=function(n){if(n instanceof p.onnx.SparseTensorProto)return n;var i=new p.onnx.SparseTensorProto;if(n.values!=null){if(typeof n.values!="object")throw TypeError(".onnx.SparseTensorProto.values: object expected");i.values=p.onnx.TensorProto.fromObject(n.values)}if(n.indices!=null){if(typeof n.indices!="object")throw TypeError(".onnx.SparseTensorProto.indices: object expected");i.indices=p.onnx.TensorProto.fromObject(n.indices)}if(n.dims){if(!Array.isArray(n.dims))throw TypeError(".onnx.SparseTensorProto.dims: array expected");i.dims=[];for(var s=0;s<n.dims.length;++s)u.Long?(i.dims[s]=u.Long.fromValue(n.dims[s])).unsigned=!1:typeof n.dims[s]=="string"?i.dims[s]=parseInt(n.dims[s],10):typeof n.dims[s]=="number"?i.dims[s]=n.dims[s]:typeof n.dims[s]=="object"&&(i.dims[s]=new u.LongBits(n.dims[s].low>>>0,n.dims[s].high>>>0).toNumber())}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dims=[]),i.defaults&&(s.values=null,s.indices=null),n.values!=null&&n.hasOwnProperty("values")&&(s.values=p.onnx.TensorProto.toObject(n.values,i)),n.indices!=null&&n.hasOwnProperty("indices")&&(s.indices=p.onnx.TensorProto.toObject(n.indices,i)),n.dims&&n.dims.length){s.dims=[];for(var c=0;c<n.dims.length;++c)typeof n.dims[c]=="number"?s.dims[c]=i.longs===String?String(n.dims[c]):n.dims[c]:s.dims[c]=i.longs===String?u.Long.prototype.toString.call(n.dims[c]):i.longs===Number?new u.LongBits(n.dims[c].low>>>0,n.dims[c].high>>>0).toNumber():n.dims[c]}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.SparseTensorProto"},o})(),d.TensorShapeProto=(function(){function o(n){if(this.dim=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.dim=u.emptyArray,o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.dim!=null&&n.dim.length)for(var s=0;s<n.dim.length;++s)p.onnx.TensorShapeProto.Dimension.encode(n.dim[s],i.uint32(10).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.TensorShapeProto;n.pos<s;){var h=n.uint32();h>>>3===1?(c.dim&&c.dim.length||(c.dim=[]),c.dim.push(p.onnx.TensorShapeProto.Dimension.decode(n,n.uint32()))):n.skipType(h&7)}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.dim!=null&&n.hasOwnProperty("dim")){if(!Array.isArray(n.dim))return"dim: array expected";for(var i=0;i<n.dim.length;++i){var s=p.onnx.TensorShapeProto.Dimension.verify(n.dim[i]);if(s)return"dim."+s}}return null},o.fromObject=function(n){if(n instanceof p.onnx.TensorShapeProto)return n;var i=new p.onnx.TensorShapeProto;if(n.dim){if(!Array.isArray(n.dim))throw TypeError(".onnx.TensorShapeProto.dim: array expected");i.dim=[];for(var s=0;s<n.dim.length;++s){if(typeof n.dim[s]!="object")throw TypeError(".onnx.TensorShapeProto.dim: object expected");i.dim[s]=p.onnx.TensorShapeProto.Dimension.fromObject(n.dim[s])}}return i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.dim=[]),n.dim&&n.dim.length){s.dim=[];for(var c=0;c<n.dim.length;++c)s.dim[c]=p.onnx.TensorShapeProto.Dimension.toObject(n.dim[c],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.TensorShapeProto"},o.Dimension=(function(){function n(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}n.prototype.dimValue=null,n.prototype.dimParam=null,n.prototype.denotation="";var i;return Object.defineProperty(n.prototype,"value",{get:u.oneOfGetter(i=["dimValue","dimParam"]),set:u.oneOfSetter(i)}),n.create=function(s){return new n(s)},n.encode=function(s,c){return c||(c=l.create()),s.dimValue!=null&&Object.hasOwnProperty.call(s,"dimValue")&&c.uint32(8).int64(s.dimValue),s.dimParam!=null&&Object.hasOwnProperty.call(s,"dimParam")&&c.uint32(18).string(s.dimParam),s.denotation!=null&&Object.hasOwnProperty.call(s,"denotation")&&c.uint32(26).string(s.denotation),c},n.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},n.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TensorShapeProto.Dimension;s.pos<h;){var g=s.uint32();switch(g>>>3){case 1:{f.dimValue=s.int64();break}case 2:{f.dimParam=s.string();break}case 3:{f.denotation=s.string();break}default:s.skipType(g&7);break}}return f},n.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},n.verify=function(s){if(typeof s!="object"||s===null)return"object expected";var c={};if(s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(c.value=1,!u.isInteger(s.dimValue)&&!(s.dimValue&&u.isInteger(s.dimValue.low)&&u.isInteger(s.dimValue.high))))return"dimValue: integer|Long expected";if(s.dimParam!=null&&s.hasOwnProperty("dimParam")){if(c.value===1)return"value: multiple values";if(c.value=1,!u.isString(s.dimParam))return"dimParam: string expected"}return s.denotation!=null&&s.hasOwnProperty("denotation")&&!u.isString(s.denotation)?"denotation: string expected":null},n.fromObject=function(s){if(s instanceof p.onnx.TensorShapeProto.Dimension)return s;var c=new p.onnx.TensorShapeProto.Dimension;return s.dimValue!=null&&(u.Long?(c.dimValue=u.Long.fromValue(s.dimValue)).unsigned=!1:typeof s.dimValue=="string"?c.dimValue=parseInt(s.dimValue,10):typeof s.dimValue=="number"?c.dimValue=s.dimValue:typeof s.dimValue=="object"&&(c.dimValue=new u.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber())),s.dimParam!=null&&(c.dimParam=String(s.dimParam)),s.denotation!=null&&(c.denotation=String(s.denotation)),c},n.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.denotation=""),s.dimValue!=null&&s.hasOwnProperty("dimValue")&&(typeof s.dimValue=="number"?h.dimValue=c.longs===String?String(s.dimValue):s.dimValue:h.dimValue=c.longs===String?u.Long.prototype.toString.call(s.dimValue):c.longs===Number?new u.LongBits(s.dimValue.low>>>0,s.dimValue.high>>>0).toNumber():s.dimValue,c.oneofs&&(h.value="dimValue")),s.dimParam!=null&&s.hasOwnProperty("dimParam")&&(h.dimParam=s.dimParam,c.oneofs&&(h.value="dimParam")),s.denotation!=null&&s.hasOwnProperty("denotation")&&(h.denotation=s.denotation),h},n.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},n.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TensorShapeProto.Dimension"},n})(),o})(),d.TypeProto=(function(){function o(i){if(i)for(var s=Object.keys(i),c=0;c<s.length;++c)i[s[c]]!=null&&(this[s[c]]=i[s[c]])}o.prototype.tensorType=null,o.prototype.sequenceType=null,o.prototype.mapType=null,o.prototype.optionalType=null,o.prototype.sparseTensorType=null,o.prototype.denotation="";var n;return Object.defineProperty(o.prototype,"value",{get:u.oneOfGetter(n=["tensorType","sequenceType","mapType","optionalType","sparseTensorType"]),set:u.oneOfSetter(n)}),o.create=function(i){return new o(i)},o.encode=function(i,s){return s||(s=l.create()),i.tensorType!=null&&Object.hasOwnProperty.call(i,"tensorType")&&p.onnx.TypeProto.Tensor.encode(i.tensorType,s.uint32(10).fork()).ldelim(),i.sequenceType!=null&&Object.hasOwnProperty.call(i,"sequenceType")&&p.onnx.TypeProto.Sequence.encode(i.sequenceType,s.uint32(34).fork()).ldelim(),i.mapType!=null&&Object.hasOwnProperty.call(i,"mapType")&&p.onnx.TypeProto.Map.encode(i.mapType,s.uint32(42).fork()).ldelim(),i.denotation!=null&&Object.hasOwnProperty.call(i,"denotation")&&s.uint32(50).string(i.denotation),i.sparseTensorType!=null&&Object.hasOwnProperty.call(i,"sparseTensorType")&&p.onnx.TypeProto.SparseTensor.encode(i.sparseTensorType,s.uint32(66).fork()).ldelim(),i.optionalType!=null&&Object.hasOwnProperty.call(i,"optionalType")&&p.onnx.TypeProto.Optional.encode(i.optionalType,s.uint32(74).fork()).ldelim(),s},o.encodeDelimited=function(i,s){return this.encode(i,s).ldelim()},o.decode=function(i,s){i instanceof a||(i=a.create(i));for(var c=s===void 0?i.len:i.pos+s,h=new p.onnx.TypeProto;i.pos<c;){var f=i.uint32();switch(f>>>3){case 1:{h.tensorType=p.onnx.TypeProto.Tensor.decode(i,i.uint32());break}case 4:{h.sequenceType=p.onnx.TypeProto.Sequence.decode(i,i.uint32());break}case 5:{h.mapType=p.onnx.TypeProto.Map.decode(i,i.uint32());break}case 9:{h.optionalType=p.onnx.TypeProto.Optional.decode(i,i.uint32());break}case 8:{h.sparseTensorType=p.onnx.TypeProto.SparseTensor.decode(i,i.uint32());break}case 6:{h.denotation=i.string();break}default:i.skipType(f&7);break}}return h},o.decodeDelimited=function(i){return i instanceof a||(i=new a(i)),this.decode(i,i.uint32())},o.verify=function(i){if(typeof i!="object"||i===null)return"object expected";var s={};if(i.tensorType!=null&&i.hasOwnProperty("tensorType")){s.value=1;{var c=p.onnx.TypeProto.Tensor.verify(i.tensorType);if(c)return"tensorType."+c}}if(i.sequenceType!=null&&i.hasOwnProperty("sequenceType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=p.onnx.TypeProto.Sequence.verify(i.sequenceType);if(c)return"sequenceType."+c}}if(i.mapType!=null&&i.hasOwnProperty("mapType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=p.onnx.TypeProto.Map.verify(i.mapType);if(c)return"mapType."+c}}if(i.optionalType!=null&&i.hasOwnProperty("optionalType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=p.onnx.TypeProto.Optional.verify(i.optionalType);if(c)return"optionalType."+c}}if(i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")){if(s.value===1)return"value: multiple values";s.value=1;{var c=p.onnx.TypeProto.SparseTensor.verify(i.sparseTensorType);if(c)return"sparseTensorType."+c}}return i.denotation!=null&&i.hasOwnProperty("denotation")&&!u.isString(i.denotation)?"denotation: string expected":null},o.fromObject=function(i){if(i instanceof p.onnx.TypeProto)return i;var s=new p.onnx.TypeProto;if(i.tensorType!=null){if(typeof i.tensorType!="object")throw TypeError(".onnx.TypeProto.tensorType: object expected");s.tensorType=p.onnx.TypeProto.Tensor.fromObject(i.tensorType)}if(i.sequenceType!=null){if(typeof i.sequenceType!="object")throw TypeError(".onnx.TypeProto.sequenceType: object expected");s.sequenceType=p.onnx.TypeProto.Sequence.fromObject(i.sequenceType)}if(i.mapType!=null){if(typeof i.mapType!="object")throw TypeError(".onnx.TypeProto.mapType: object expected");s.mapType=p.onnx.TypeProto.Map.fromObject(i.mapType)}if(i.optionalType!=null){if(typeof i.optionalType!="object")throw TypeError(".onnx.TypeProto.optionalType: object expected");s.optionalType=p.onnx.TypeProto.Optional.fromObject(i.optionalType)}if(i.sparseTensorType!=null){if(typeof i.sparseTensorType!="object")throw TypeError(".onnx.TypeProto.sparseTensorType: object expected");s.sparseTensorType=p.onnx.TypeProto.SparseTensor.fromObject(i.sparseTensorType)}return i.denotation!=null&&(s.denotation=String(i.denotation)),s},o.toObject=function(i,s){s||(s={});var c={};return s.defaults&&(c.denotation=""),i.tensorType!=null&&i.hasOwnProperty("tensorType")&&(c.tensorType=p.onnx.TypeProto.Tensor.toObject(i.tensorType,s),s.oneofs&&(c.value="tensorType")),i.sequenceType!=null&&i.hasOwnProperty("sequenceType")&&(c.sequenceType=p.onnx.TypeProto.Sequence.toObject(i.sequenceType,s),s.oneofs&&(c.value="sequenceType")),i.mapType!=null&&i.hasOwnProperty("mapType")&&(c.mapType=p.onnx.TypeProto.Map.toObject(i.mapType,s),s.oneofs&&(c.value="mapType")),i.denotation!=null&&i.hasOwnProperty("denotation")&&(c.denotation=i.denotation),i.sparseTensorType!=null&&i.hasOwnProperty("sparseTensorType")&&(c.sparseTensorType=p.onnx.TypeProto.SparseTensor.toObject(i.sparseTensorType,s),s.oneofs&&(c.value="sparseTensorType")),i.optionalType!=null&&i.hasOwnProperty("optionalType")&&(c.optionalType=p.onnx.TypeProto.Optional.toObject(i.optionalType,s),s.oneofs&&(c.value="optionalType")),c},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(i){return i===void 0&&(i="type.googleapis.com"),i+"/onnx.TypeProto"},o.Tensor=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=l.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&p.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TypeProto.Tensor;s.pos<h;){var g=s.uint32();switch(g>>>3){case 1:{f.elemType=s.int32();break}case 2:{f.shape=p.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return f},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!u.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=p.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},i.fromObject=function(s){if(s instanceof p.onnx.TypeProto.Tensor)return s;var c=new p.onnx.TypeProto.Tensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.Tensor.shape: object expected");c.shape=p.onnx.TensorShapeProto.fromObject(s.shape)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=p.onnx.TensorShapeProto.toObject(s.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Tensor"},i})(),o.Sequence=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=l.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TypeProto.Sequence;s.pos<h;){var g=s.uint32();g>>>3===1?f.elemType=p.onnx.TypeProto.decode(s,s.uint32()):s.skipType(g&7)}return f},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=p.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(s){if(s instanceof p.onnx.TypeProto.Sequence)return s;var c=new p.onnx.TypeProto.Sequence;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Sequence.elemType: object expected");c.elemType=p.onnx.TypeProto.fromObject(s.elemType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=p.onnx.TypeProto.toObject(s.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Sequence"},i})(),o.Map=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.keyType=0,i.prototype.valueType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=l.create()),s.keyType!=null&&Object.hasOwnProperty.call(s,"keyType")&&c.uint32(8).int32(s.keyType),s.valueType!=null&&Object.hasOwnProperty.call(s,"valueType")&&p.onnx.TypeProto.encode(s.valueType,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TypeProto.Map;s.pos<h;){var g=s.uint32();switch(g>>>3){case 1:{f.keyType=s.int32();break}case 2:{f.valueType=p.onnx.TypeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return f},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.keyType!=null&&s.hasOwnProperty("keyType")&&!u.isInteger(s.keyType))return"keyType: integer expected";if(s.valueType!=null&&s.hasOwnProperty("valueType")){var c=p.onnx.TypeProto.verify(s.valueType);if(c)return"valueType."+c}return null},i.fromObject=function(s){if(s instanceof p.onnx.TypeProto.Map)return s;var c=new p.onnx.TypeProto.Map;if(s.keyType!=null&&(c.keyType=s.keyType|0),s.valueType!=null){if(typeof s.valueType!="object")throw TypeError(".onnx.TypeProto.Map.valueType: object expected");c.valueType=p.onnx.TypeProto.fromObject(s.valueType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.keyType=0,h.valueType=null),s.keyType!=null&&s.hasOwnProperty("keyType")&&(h.keyType=s.keyType),s.valueType!=null&&s.hasOwnProperty("valueType")&&(h.valueType=p.onnx.TypeProto.toObject(s.valueType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Map"},i})(),o.Optional=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=l.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&p.onnx.TypeProto.encode(s.elemType,c.uint32(10).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TypeProto.Optional;s.pos<h;){var g=s.uint32();g>>>3===1?f.elemType=p.onnx.TypeProto.decode(s,s.uint32()):s.skipType(g&7)}return f},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")){var c=p.onnx.TypeProto.verify(s.elemType);if(c)return"elemType."+c}return null},i.fromObject=function(s){if(s instanceof p.onnx.TypeProto.Optional)return s;var c=new p.onnx.TypeProto.Optional;if(s.elemType!=null){if(typeof s.elemType!="object")throw TypeError(".onnx.TypeProto.Optional.elemType: object expected");c.elemType=p.onnx.TypeProto.fromObject(s.elemType)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=p.onnx.TypeProto.toObject(s.elemType,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.Optional"},i})(),o.SparseTensor=(function(){function i(s){if(s)for(var c=Object.keys(s),h=0;h<c.length;++h)s[c[h]]!=null&&(this[c[h]]=s[c[h]])}return i.prototype.elemType=0,i.prototype.shape=null,i.create=function(s){return new i(s)},i.encode=function(s,c){return c||(c=l.create()),s.elemType!=null&&Object.hasOwnProperty.call(s,"elemType")&&c.uint32(8).int32(s.elemType),s.shape!=null&&Object.hasOwnProperty.call(s,"shape")&&p.onnx.TensorShapeProto.encode(s.shape,c.uint32(18).fork()).ldelim(),c},i.encodeDelimited=function(s,c){return this.encode(s,c).ldelim()},i.decode=function(s,c){s instanceof a||(s=a.create(s));for(var h=c===void 0?s.len:s.pos+c,f=new p.onnx.TypeProto.SparseTensor;s.pos<h;){var g=s.uint32();switch(g>>>3){case 1:{f.elemType=s.int32();break}case 2:{f.shape=p.onnx.TensorShapeProto.decode(s,s.uint32());break}default:s.skipType(g&7);break}}return f},i.decodeDelimited=function(s){return s instanceof a||(s=new a(s)),this.decode(s,s.uint32())},i.verify=function(s){if(typeof s!="object"||s===null)return"object expected";if(s.elemType!=null&&s.hasOwnProperty("elemType")&&!u.isInteger(s.elemType))return"elemType: integer expected";if(s.shape!=null&&s.hasOwnProperty("shape")){var c=p.onnx.TensorShapeProto.verify(s.shape);if(c)return"shape."+c}return null},i.fromObject=function(s){if(s instanceof p.onnx.TypeProto.SparseTensor)return s;var c=new p.onnx.TypeProto.SparseTensor;if(s.elemType!=null&&(c.elemType=s.elemType|0),s.shape!=null){if(typeof s.shape!="object")throw TypeError(".onnx.TypeProto.SparseTensor.shape: object expected");c.shape=p.onnx.TensorShapeProto.fromObject(s.shape)}return c},i.toObject=function(s,c){c||(c={});var h={};return c.defaults&&(h.elemType=0,h.shape=null),s.elemType!=null&&s.hasOwnProperty("elemType")&&(h.elemType=s.elemType),s.shape!=null&&s.hasOwnProperty("shape")&&(h.shape=p.onnx.TensorShapeProto.toObject(s.shape,c)),h},i.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},i.getTypeUrl=function(s){return s===void 0&&(s="type.googleapis.com"),s+"/onnx.TypeProto.SparseTensor"},i})(),o})(),d.OperatorSetIdProto=(function(){function o(n){if(n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.domain="",o.prototype.version=u.Long?u.Long.fromBits(0,0,!1):0,o.create=function(n){return new o(n)},o.encode=function(n,i){return i||(i=l.create()),n.domain!=null&&Object.hasOwnProperty.call(n,"domain")&&i.uint32(10).string(n.domain),n.version!=null&&Object.hasOwnProperty.call(n,"version")&&i.uint32(16).int64(n.version),i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.OperatorSetIdProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.domain=n.string();break}case 2:{c.version=n.int64();break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){return typeof n!="object"||n===null?"object expected":n.domain!=null&&n.hasOwnProperty("domain")&&!u.isString(n.domain)?"domain: string expected":n.version!=null&&n.hasOwnProperty("version")&&!u.isInteger(n.version)&&!(n.version&&u.isInteger(n.version.low)&&u.isInteger(n.version.high))?"version: integer|Long expected":null},o.fromObject=function(n){if(n instanceof p.onnx.OperatorSetIdProto)return n;var i=new p.onnx.OperatorSetIdProto;return n.domain!=null&&(i.domain=String(n.domain)),n.version!=null&&(u.Long?(i.version=u.Long.fromValue(n.version)).unsigned=!1:typeof n.version=="string"?i.version=parseInt(n.version,10):typeof n.version=="number"?i.version=n.version:typeof n.version=="object"&&(i.version=new u.LongBits(n.version.low>>>0,n.version.high>>>0).toNumber())),i},o.toObject=function(n,i){i||(i={});var s={};if(i.defaults)if(s.domain="",u.Long){var c=new u.Long(0,0,!1);s.version=i.longs===String?c.toString():i.longs===Number?c.toNumber():c}else s.version=i.longs===String?"0":0;return n.domain!=null&&n.hasOwnProperty("domain")&&(s.domain=n.domain),n.version!=null&&n.hasOwnProperty("version")&&(typeof n.version=="number"?s.version=i.longs===String?String(n.version):n.version:s.version=i.longs===String?u.Long.prototype.toString.call(n.version):i.longs===Number?new u.LongBits(n.version.low>>>0,n.version.high>>>0).toNumber():n.version),s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.OperatorSetIdProto"},o})(),d.OperatorStatus=(function(){var o={},n=Object.create(o);return n[o[0]="EXPERIMENTAL"]=0,n[o[1]="STABLE"]=1,n})(),d.FunctionProto=(function(){function o(n){if(this.input=[],this.output=[],this.attribute=[],this.attributeProto=[],this.node=[],this.opsetImport=[],n)for(var i=Object.keys(n),s=0;s<i.length;++s)n[i[s]]!=null&&(this[i[s]]=n[i[s]])}return o.prototype.name="",o.prototype.input=u.emptyArray,o.prototype.output=u.emptyArray,o.prototype.attribute=u.emptyArray,o.prototype.attributeProto=u.emptyArray,o.prototype.node=u.emptyArray,o.prototype.docString="",o.prototype.opsetImport=u.emptyArray,o.prototype.domain="",o.create=function(n){return new o(n)},o.encode=function(n,i){if(i||(i=l.create()),n.name!=null&&Object.hasOwnProperty.call(n,"name")&&i.uint32(10).string(n.name),n.input!=null&&n.input.length)for(var s=0;s<n.input.length;++s)i.uint32(34).string(n.input[s]);if(n.output!=null&&n.output.length)for(var s=0;s<n.output.length;++s)i.uint32(42).string(n.output[s]);if(n.attribute!=null&&n.attribute.length)for(var s=0;s<n.attribute.length;++s)i.uint32(50).string(n.attribute[s]);if(n.node!=null&&n.node.length)for(var s=0;s<n.node.length;++s)p.onnx.NodeProto.encode(n.node[s],i.uint32(58).fork()).ldelim();if(n.docString!=null&&Object.hasOwnProperty.call(n,"docString")&&i.uint32(66).string(n.docString),n.opsetImport!=null&&n.opsetImport.length)for(var s=0;s<n.opsetImport.length;++s)p.onnx.OperatorSetIdProto.encode(n.opsetImport[s],i.uint32(74).fork()).ldelim();if(n.domain!=null&&Object.hasOwnProperty.call(n,"domain")&&i.uint32(82).string(n.domain),n.attributeProto!=null&&n.attributeProto.length)for(var s=0;s<n.attributeProto.length;++s)p.onnx.AttributeProto.encode(n.attributeProto[s],i.uint32(90).fork()).ldelim();return i},o.encodeDelimited=function(n,i){return this.encode(n,i).ldelim()},o.decode=function(n,i){n instanceof a||(n=a.create(n));for(var s=i===void 0?n.len:n.pos+i,c=new p.onnx.FunctionProto;n.pos<s;){var h=n.uint32();switch(h>>>3){case 1:{c.name=n.string();break}case 4:{c.input&&c.input.length||(c.input=[]),c.input.push(n.string());break}case 5:{c.output&&c.output.length||(c.output=[]),c.output.push(n.string());break}case 6:{c.attribute&&c.attribute.length||(c.attribute=[]),c.attribute.push(n.string());break}case 11:{c.attributeProto&&c.attributeProto.length||(c.attributeProto=[]),c.attributeProto.push(p.onnx.AttributeProto.decode(n,n.uint32()));break}case 7:{c.node&&c.node.length||(c.node=[]),c.node.push(p.onnx.NodeProto.decode(n,n.uint32()));break}case 8:{c.docString=n.string();break}case 9:{c.opsetImport&&c.opsetImport.length||(c.opsetImport=[]),c.opsetImport.push(p.onnx.OperatorSetIdProto.decode(n,n.uint32()));break}case 10:{c.domain=n.string();break}default:n.skipType(h&7);break}}return c},o.decodeDelimited=function(n){return n instanceof a||(n=new a(n)),this.decode(n,n.uint32())},o.verify=function(n){if(typeof n!="object"||n===null)return"object expected";if(n.name!=null&&n.hasOwnProperty("name")&&!u.isString(n.name))return"name: string expected";if(n.input!=null&&n.hasOwnProperty("input")){if(!Array.isArray(n.input))return"input: array expected";for(var i=0;i<n.input.length;++i)if(!u.isString(n.input[i]))return"input: string[] expected"}if(n.output!=null&&n.hasOwnProperty("output")){if(!Array.isArray(n.output))return"output: array expected";for(var i=0;i<n.output.length;++i)if(!u.isString(n.output[i]))return"output: string[] expected"}if(n.attribute!=null&&n.hasOwnProperty("attribute")){if(!Array.isArray(n.attribute))return"attribute: array expected";for(var i=0;i<n.attribute.length;++i)if(!u.isString(n.attribute[i]))return"attribute: string[] expected"}if(n.attributeProto!=null&&n.hasOwnProperty("attributeProto")){if(!Array.isArray(n.attributeProto))return"attributeProto: array expected";for(var i=0;i<n.attributeProto.length;++i){var s=p.onnx.AttributeProto.verify(n.attributeProto[i]);if(s)return"attributeProto."+s}}if(n.node!=null&&n.hasOwnProperty("node")){if(!Array.isArray(n.node))return"node: array expected";for(var i=0;i<n.node.length;++i){var s=p.onnx.NodeProto.verify(n.node[i]);if(s)return"node."+s}}if(n.docString!=null&&n.hasOwnProperty("docString")&&!u.isString(n.docString))return"docString: string expected";if(n.opsetImport!=null&&n.hasOwnProperty("opsetImport")){if(!Array.isArray(n.opsetImport))return"opsetImport: array expected";for(var i=0;i<n.opsetImport.length;++i){var s=p.onnx.OperatorSetIdProto.verify(n.opsetImport[i]);if(s)return"opsetImport."+s}}return n.domain!=null&&n.hasOwnProperty("domain")&&!u.isString(n.domain)?"domain: string expected":null},o.fromObject=function(n){if(n instanceof p.onnx.FunctionProto)return n;var i=new p.onnx.FunctionProto;if(n.name!=null&&(i.name=String(n.name)),n.input){if(!Array.isArray(n.input))throw TypeError(".onnx.FunctionProto.input: array expected");i.input=[];for(var s=0;s<n.input.length;++s)i.input[s]=String(n.input[s])}if(n.output){if(!Array.isArray(n.output))throw TypeError(".onnx.FunctionProto.output: array expected");i.output=[];for(var s=0;s<n.output.length;++s)i.output[s]=String(n.output[s])}if(n.attribute){if(!Array.isArray(n.attribute))throw TypeError(".onnx.FunctionProto.attribute: array expected");i.attribute=[];for(var s=0;s<n.attribute.length;++s)i.attribute[s]=String(n.attribute[s])}if(n.attributeProto){if(!Array.isArray(n.attributeProto))throw TypeError(".onnx.FunctionProto.attributeProto: array expected");i.attributeProto=[];for(var s=0;s<n.attributeProto.length;++s){if(typeof n.attributeProto[s]!="object")throw TypeError(".onnx.FunctionProto.attributeProto: object expected");i.attributeProto[s]=p.onnx.AttributeProto.fromObject(n.attributeProto[s])}}if(n.node){if(!Array.isArray(n.node))throw TypeError(".onnx.FunctionProto.node: array expected");i.node=[];for(var s=0;s<n.node.length;++s){if(typeof n.node[s]!="object")throw TypeError(".onnx.FunctionProto.node: object expected");i.node[s]=p.onnx.NodeProto.fromObject(n.node[s])}}if(n.docString!=null&&(i.docString=String(n.docString)),n.opsetImport){if(!Array.isArray(n.opsetImport))throw TypeError(".onnx.FunctionProto.opsetImport: array expected");i.opsetImport=[];for(var s=0;s<n.opsetImport.length;++s){if(typeof n.opsetImport[s]!="object")throw TypeError(".onnx.FunctionProto.opsetImport: object expected");i.opsetImport[s]=p.onnx.OperatorSetIdProto.fromObject(n.opsetImport[s])}}return n.domain!=null&&(i.domain=String(n.domain)),i},o.toObject=function(n,i){i||(i={});var s={};if((i.arrays||i.defaults)&&(s.input=[],s.output=[],s.attribute=[],s.node=[],s.opsetImport=[],s.attributeProto=[]),i.defaults&&(s.name="",s.docString="",s.domain=""),n.name!=null&&n.hasOwnProperty("name")&&(s.name=n.name),n.input&&n.input.length){s.input=[];for(var c=0;c<n.input.length;++c)s.input[c]=n.input[c]}if(n.output&&n.output.length){s.output=[];for(var c=0;c<n.output.length;++c)s.output[c]=n.output[c]}if(n.attribute&&n.attribute.length){s.attribute=[];for(var c=0;c<n.attribute.length;++c)s.attribute[c]=n.attribute[c]}if(n.node&&n.node.length){s.node=[];for(var c=0;c<n.node.length;++c)s.node[c]=p.onnx.NodeProto.toObject(n.node[c],i)}if(n.docString!=null&&n.hasOwnProperty("docString")&&(s.docString=n.docString),n.opsetImport&&n.opsetImport.length){s.opsetImport=[];for(var c=0;c<n.opsetImport.length;++c)s.opsetImport[c]=p.onnx.OperatorSetIdProto.toObject(n.opsetImport[c],i)}if(n.domain!=null&&n.hasOwnProperty("domain")&&(s.domain=n.domain),n.attributeProto&&n.attributeProto.length){s.attributeProto=[];for(var c=0;c<n.attributeProto.length;++c)s.attributeProto[c]=p.onnx.AttributeProto.toObject(n.attributeProto[c],i)}return s},o.prototype.toJSON=function(){return this.constructor.toObject(this,r.util.toJSONOptions)},o.getTypeUrl=function(n){return n===void 0&&(n="type.googleapis.com"),n+"/onnx.FunctionProto"},o})(),d})(),t.exports=p});function Ig(e,t){if(!e)throw new Error(typeof t=="string"?t:t())}function Os(e){return new TextDecoder().decode(e)}var ye,sr,pu,bt,Sg,Ge,mt,ne,Es,ri,vr,xr,ge=I(()=>{"use strict";Cf(),ye=ee(Er()),Bn(),sr=class{static arraysEqual(e,t){if(e.length!==t.length)return!1;for(let r=0;r<e.length;r++)if(e[r]!==t[r])return!1;return!0}},pu=class{static preprocessInputShapes(e,t){let r=e.length===1?[1,e[0]]:e,a=t.length===1?[t[0],1]:t;return[r,a]}static postprocessOutputShape(e,t,r){t===1&&e.splice(e.length-2,1),r===1&&e.pop()}static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},bt=class ar{static calcShape(t,r,a=!1){let l=t.length,u=r.length;if(l===0)return r;if(u===0)return t;let p=Math.max(t.length,r.length),d=new Array(p);if(a){if(l<2||u<2)return;let o=pu.calcMatMulShape([t[l-2],t[l-1]],[r[u-2],r[u-1]]);if(o===void 0)return;[d[p-2],d[p-1]]=o}for(let o=a?3:1;o<=p;o++){let n=l-o<0?1:t[l-o],i=u-o<0?1:r[u-o];if(n!==i&&n>1&&i>1)return;d[p-o]=Math.max(n,i)}return d}static index(t,r){let a=new Array(r.length);return ar.fillIndex(t,r,a),a}static fillIndex(t,r,a){let l=t.length-r.length;for(let u=0;u<r.length;u++)a[u]=t[l+u]%r[u]}static calc(t,r,a,l,u){let p=ar.calcShape(t.dims,r.dims);if(p){if(l&&!ne.areEqual(p,t.dims))return;let d=ne.size(p),o=l?t:new We(p,u||t.type);if(p.length===0)o.set([],a(t.get([]),r.get([])));else{let n=new Array(p.length),i=new Array(t.dims.length),s=new Array(r.dims.length),c=0,h=0,f=!1,g=!1;t.dims.length===0&&(c=t.get([]),f=!0),r.dims.length===0&&(h=r.get([]),g=!0);let y;for(let b=0;b<d;b++){y=b;for(let m=p.length-1;m>=0;m--)n[m]=y%p[m],y=Math.floor(y/p[m]);f||(ar.fillIndex(n,t.dims,i),c=t.get(i)),g||(ar.fillIndex(n,r.dims,s),h=r.get(s)),o.set(n,a(c,h))}}return o}}static isValidBroadcast(t,r){let a=t.length,l=r.length;if(a>l)return!1;for(let u=1;u<=a;u++)if(t[a-u]!==1&&t[a-u]!==r[l-u])return!1;return!0}static getBroadcastDims(t,r){let a=t.length,l=[];for(let u=0;u<a;u++){let p=a-1-u,d=t[p]||1;(r[r.length-1-u]||1)>1&&d===1&&l.unshift(p)}return l}},Sg=class{static getShapeOfGemmResult(e,t,r,a,l){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let u,p,d;t?(u=e[1],p=e[0]):(u=e[0],p=e[1]);let o=-1;if(a?(d=r[0],o=1):(d=r[1],o=0),r[o]!==p)throw new Error("dimension mismatch");if(u<=0||d<=0||p<=0)throw new Error("invalid shape specified");if(l&&!bt.isValidBroadcast(l,[u,d]))throw new Error("gemm: invalid bias shape for broadcast");return[u,d,p]}},Ge=class Ps{static tensorDataTypeFromProto(t){switch(t){case ye.onnx.TensorProto.DataType.INT8:return"int8";case ye.onnx.TensorProto.DataType.UINT8:return"uint8";case ye.onnx.TensorProto.DataType.BOOL:return"bool";case ye.onnx.TensorProto.DataType.INT16:return"int16";case ye.onnx.TensorProto.DataType.UINT16:return"uint16";case ye.onnx.TensorProto.DataType.INT32:return"int32";case ye.onnx.TensorProto.DataType.UINT32:return"uint32";case ye.onnx.TensorProto.DataType.FLOAT:return"float32";case ye.onnx.TensorProto.DataType.DOUBLE:return"float64";case ye.onnx.TensorProto.DataType.STRING:return"string";case ye.onnx.TensorProto.DataType.INT64:return"int32";case ye.onnx.TensorProto.DataType.UINT64:return"uint32";default:throw new Error(`unsupported data type: ${ye.onnx.TensorProto.DataType[t]}`)}}static tensorDataTypeStringToEnum(t){switch(t){case"int8":return ye.onnx.TensorProto.DataType.INT8;case"uint8":return ye.onnx.TensorProto.DataType.UINT8;case"bool":return ye.onnx.TensorProto.DataType.BOOL;case"int16":return ye.onnx.TensorProto.DataType.INT16;case"uint16":return ye.onnx.TensorProto.DataType.UINT16;case"int32":return ye.onnx.TensorProto.DataType.INT32;case"uint32":return ye.onnx.TensorProto.DataType.UINT32;case"float32":return ye.onnx.TensorProto.DataType.FLOAT;case"float64":return ye.onnx.TensorProto.DataType.DOUBLE;case"string":return ye.onnx.TensorProto.DataType.STRING;case"int64":return ye.onnx.TensorProto.DataType.INT64;case"uint64":return ye.onnx.TensorProto.DataType.UINT64;default:throw new Error(`unsupported data type: ${t}`)}}static tensorDimsFromProto(t){return t.map(r=>bn.isLong(r)?r.toNumber():r)}static tensorValueTypeFromProto(t){return{tensorType:Ps.tensorDataTypeFromProto(t.elemType),shape:{dims:Ps.tensorDimsFromProto(t.shape.dim.map(r=>r.dimValue))}}}static tensorDimsFromORTFormat(t){let r=[];for(let a=0;a<t.dimsLength();a++)r.push(mt.longToNumber(t.dims(a)));return r}static tensorAttributesFromORTFormat(t){let r=[];for(let a=0;a<t.attributesLength();a++)r.push(t.attributes(a));return r}},mt=class{static longToNumber(e){return bn.isLong(e)?e.toNumber():typeof e=="bigint"?Number(e):e}static isLong(e){return bn.isLong(e)||typeof e=="bigint"}},ne=class Nt{static size(t){return Nt.getSizeFromDimensionRange(t,0,t.length)}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Nt.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Nt.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let l=1;for(let u=r;u<a;u++){if(t[u]<=0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains 0 or negative values in them.");l*=t[u]}return l}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let l=r-3;l>=0;--l)a[l]=a[l+1]*t[l+1];return a}static transpose(t){return t.slice().reverse()}static indicesToOffset(t,r,a){a===void 0&&(a=t.length);let l=0;for(let u=0;u<a;++u)l+=r[u]*t[u];return l}static offsetToIndices(t,r){let a=r.length;if(a===0)return[];if(a===1)return[t*r[0]];let l=new Array(r.length);for(let u=0;u<l.length-1;++u)l[u]=Math.floor(t/r[u]),t-=l[u]*r[u];return l[l.length-1]=t,l}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r))}static incrementIndex(t,r,a){if(r.length===0||t.length===0)throw new Error("Index incrementing unsupported for scalar Tensor");if(a===void 0)a=r.length;else if(a<=0||a>r.length)throw new Error("Incorrect axis to increment on");for(let l=a-1;l>=0&&(t[l]++,!(t[l]<r[l]));--l)t[l]=0}static calculateReshapedDims(t,r){if(r.length===0){if(t.length===0||Nt.size(t)===1)return[];throw new Error("cannot reshape to a scalar Tensor")}let a=r.length,l=new Array(a),u=-1,p=1;for(let o=0;o<a;o++){if(r[o]<-1)throw new Error("a dimension in shape hints cannot be less than -1");if(r[o]===-1){if(u!==-1)throw new Error("at most one dimension in shape hints can be -1");u=o}else{if(r[o]===0){if(o>=t.length)throw new Error("the dimension with value zero exceeds the dimension size of the input tensor");l[o]=t[o]}else l[o]=r[o];p*=l[o]}}let d=Nt.size(t);if(u!==-1){if(d%p!==0)throw new Error(`the input tensor cannot be reshaped to the requested shape. Input shape: [${t}] Output shape: [${r}]`);l[u]=d/p}else if(p!==d)throw new Error("reshapedDims and originalDims don't have matching sizes");return l}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((l,u)=>l+r[u]+r[u+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,l)=>a===r[l])}static validateDimsAndCalcSize(t){if(t.length>6)throw new TypeError("Only rank 0 to 6 is supported for tensor shape.");let r=1;for(let a of t){if(!Number.isInteger(a))throw new TypeError(`Invalid shape: ${a} is not an integer`);if(a<0||a>2147483647)throw new TypeError(`Invalid shape: length ${a} is not allowed`);r*=a}return r}static flattenShape(t,r){r<0&&(r+=t.length);let a=t.reduce((u,p)=>u*p,1),l=t.slice(r).reduce((u,p)=>u*p,1);return[a/l,l]}static squeezeShape(t,r){let a=new Array;r=Nt.normalizeAxes(r,t.length);for(let l=0;l<t.length;l++){let u=r.indexOf(l)>=0;if(u&&t[l]!==1)throw new Error("squeeze an axis of size different than 1");(r.length===0&&t[l]>1||r.length>0&&!u)&&a.push(t[l])}return a}static unsqueezeShape(t,r){let a=new Array(t.length+r.length);a.fill(0);for(let u=0;u<r.length;u++){let p=Nt.normalizeAxis(r[u],a.length);if(p>=a.length)throw new Error("'axes' has an out of range axis");if(a[p]!==0)throw new Error("'axes' has a duplicate axis");a[p]=1}let l=0;for(let u=0;u<a.length;u++)a[u]===0&&(a[u]=t[l++]);if(l!==t.length)throw new Error("the unsqueezed dimension could not be established");return a}},Es=class Og{static splitShape(t,r,a,l){if(a.length===0){if(!l)throw new Error("need to know number of outputs when the 'split' attribute is not specified");Og.determineSplit(t[r],l,a)}let u=[],p=[0];for(let d=0;d<a.length;++d){d!==0&&p.push(p[d-1]+a[d-1]);let o=t.slice();o[r]=a[d],u.push(o)}return[u,p]}static determineSplit(t,r,a){if(t%r!==0)throw new Error("cannot split tensor to equal sized parts");for(let l=0;l<r;++l)a.push(t/r)}},ri=class Ct{static adjustPoolAttributes(t,r,a,l,u,p){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let d=0;d<r.length-2;d++)d>=a.length?a.push(r[d+2]):a[d]=r[d+2];for(let d=0;d<a.length;d++)if(d<l.length){if(l[d]<0)throw new Error("strides should be greater than or equal to 1")}else l.push(1);for(let d=0;d<a.length;d++)if(d<u.length){if(u[d]<0)throw new Error("dilations should be greater than or equal to 1")}else u.push(1);for(let d=0;d<a.length*2;d++)if(d<p.length){if(p[d]<0)throw new Error("pad should be greater than or equal to 1")}else p.push(0);for(let d=0;d<a.length;d++){if(a[d]<=0)throw new Error("kernel shapes need to be greater than 0");if(p[d]>=a[d]||p[d+a.length]>=a[d])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,l,u,p){if(p){if(u.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(l.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)Ct.adjustPadAndReturnShape(t[d+2],r[d],a[d],l[d],u,d,d+t.length-2,p)}}static computePoolOutputShape(t,r,a,l,u,p,d,o=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let n=[r[0],r[1]];return Ct.computeShapeHelper(t,r,n,a,l,u,p,d,o),n}static computeConvOutputShape(t,r,a,l,u,p,d){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],r[0]];return Ct.computeShapeHelper(!1,t,o,a,l,u,p,d),o}static computeShapeHelper(t,r,a,l,u,p,d,o,n=0){if(t)for(let i=0;i<r.length-2;i++)a.push(1);else for(let i=0;i<r.length-2;i++)a.push(Ct.adjustPadAndReturnShape(r[i+2],l[i],u[i],p[i],d,i,i+r.length-2,o,n))}static computeOutputSize(t,r,a,l,u){let p=Math.floor(t/r)+1;return u===1&&(p=Math.ceil(t/r)+1,(p-1)*r>=a+l&&(p-=1)),p}static adjustPadAndReturnShape(t,r,a,l,u,p,d,o,n=0){let i=a*(l-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return u[p]=0,u[d]=0,Ct.computeOutputSize(t-i,r,t,0,n);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+r-1)/r)-1)*r+l-t;return u[p]=Math.floor(o==="SAME_LOWER"?(s+1)/2:s/2),u[d]=s-u[p],Ct.computeOutputSize(t+u[p]+u[d]-i,r,t,u[p],n)}default:throw new Error("Unsupported AutoPad type")}else return Ct.computeOutputSize(t+u[p]+u[d]-i,r,t,u[p],n)}},vr=-34028234663852886e22,xr=34028234663852886e22});function g1(e){switch(e){case"bool":case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;case"float64":return 8;default:throw new Error(`cannot calculate sizeof() on type ${e}`)}}function cu(e){switch(e){case ie.onnx.TensorProto.DataType.UINT8:case ie.onnx.TensorProto.DataType.INT8:case ie.onnx.TensorProto.DataType.BOOL:return 1;case ie.onnx.TensorProto.DataType.UINT16:case ie.onnx.TensorProto.DataType.INT16:return 2;case ie.onnx.TensorProto.DataType.FLOAT:case ie.onnx.TensorProto.DataType.INT32:case ie.onnx.TensorProto.DataType.UINT32:return 4;case ie.onnx.TensorProto.DataType.INT64:case ie.onnx.TensorProto.DataType.DOUBLE:case ie.onnx.TensorProto.DataType.UINT64:return 8;default:throw new Error(`cannot calculate sizeof() on type ${ie.onnx.TensorProto.DataType[e]}`)}}function m1(e,t){return new(Eg(t))(e)}function Eg(e){switch(e){case"bool":case"uint8":return Uint8Array;case"int8":return Int8Array;case"int16":return Int16Array;case"uint16":return Uint16Array;case"int32":return Int32Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"float32":return Float32Array;case"float64":return Float64Array;default:throw new Error("unspecified error")}}function ks(e,t){if(t===ie.onnx.TensorProto.DataType.INT64||t===Jr.TensorDataType.INT64){if(e.greaterThanOrEqual(2147483648)||e.lessThan(-2147483648))throw new TypeError("int64 is not supported")}else if(t===ie.onnx.TensorProto.DataType.UINT32||t===Jr.TensorDataType.UINT32||t===ie.onnx.TensorProto.DataType.UINT64||t===Jr.TensorDataType.UINT64){if(e.greaterThanOrEqual(4294967296)||e.lessThan(0))throw new TypeError("uint64 is not supported")}else throw new TypeError(`not a LONG type: ${ie.onnx.TensorProto.DataType[t]}`);return e.toNumber()}function hu(e,t,r){switch(t){case ie.onnx.TensorProto.DataType.BOOL:case ie.onnx.TensorProto.DataType.UINT8:return e.getUint8(r);case ie.onnx.TensorProto.DataType.INT8:return e.getInt8(r);case ie.onnx.TensorProto.DataType.UINT16:return e.getUint16(r,!0);case ie.onnx.TensorProto.DataType.INT16:return e.getInt16(r,!0);case ie.onnx.TensorProto.DataType.FLOAT:return e.getFloat32(r,!0);case ie.onnx.TensorProto.DataType.INT32:return e.getInt32(r,!0);case ie.onnx.TensorProto.DataType.UINT32:return e.getUint32(r,!0);case ie.onnx.TensorProto.DataType.INT64:return ks(bn.fromBits(e.getUint32(r,!0),e.getUint32(r+4,!0),!1),t);case ie.onnx.TensorProto.DataType.DOUBLE:return e.getFloat64(r,!0);case ie.onnx.TensorProto.DataType.UINT64:return ks(bn.fromBits(e.getUint32(r,!0),e.getUint32(r+4,!0),!0),t);default:throw new Error(`cannot read from DataView for type ${ie.onnx.TensorProto.DataType[t]}`)}}var fu,ie,We,Bn=I(()=>{"use strict";fu=ee(_v()),Cf(),yi(),ie=ee(Er()),ge(),We=class Qr{constructor(t,r,a,l,u,p=fu.Guid.create()){this.dims=t,this.type=r,this.dataProvider=a,this.asyncDataProvider=l,this.cache=u,this.dataId=p,this.size=ne.validateDimsAndCalcSize(t);let d=this.size,o=a===void 0&&l===void 0&&u===void 0;if(u!==void 0&&u.length!==d)throw new RangeError("Input dims doesn't match data length.");if(r==="string"){if(u!==void 0&&(!Array.isArray(u)||!u.every(n=>typeof n=="string")))throw new TypeError("cache should be a string array");o&&(this.cache=new Array(d))}else{if(u!==void 0){let n=Eg(r);if(!(u instanceof n))throw new TypeError(`cache should be type ${n.name}`)}if(o){let n=new ArrayBuffer(d*g1(r));this.cache=m1(n,r)}}}get data(){if(this.cache===void 0){let t=this.dataProvider(this.dataId);if(t.length!==this.size)throw new Error("Length of data provided by the Data Provider is inconsistent with the dims of this Tensor.");this.cache=t}return this.cache}get stringData(){if(this.type!=="string")throw new TypeError("data type is not string");return this.data}get integerData(){switch(this.type){case"uint8":case"int8":case"uint16":case"int16":case"int32":case"uint32":case"bool":return this.data;default:throw new TypeError("data type is not integer (uint8, int8, uint16, int16, int32, uint32, bool)")}}get floatData(){switch(this.type){case"float32":case"float64":return this.data;default:throw new TypeError("data type is not float (float32, float64)")}}get numberData(){if(this.type!=="string")return this.data;throw new TypeError("type cannot be non-number (string)")}get(t){return this.data[ne.indicesToOffset(t,this.strides)]}set(t,r){this.data[ne.indicesToOffset(t,this.strides)]=r}async getData(){return this.cache===void 0&&(this.cache=await this.asyncDataProvider(this.dataId)),this.cache}get strides(){return this._strides||(this._strides=ne.computeStrides(this.dims)),this._strides}static fromProto(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let r=Ge.tensorDataTypeFromProto(t.dataType),a=Ge.tensorDimsFromProto(t.dims),l=new Qr(a,r);if(r==="string")t.stringData.forEach((u,p)=>{l.data[p]=Os(u)});else if(t.rawData&&typeof t.rawData.byteLength=="number"&&t.rawData.byteLength>0){let u=l.data,p=new DataView(t.rawData.buffer,t.rawData.byteOffset,t.rawData.byteLength),d=cu(t.dataType),o=t.rawData.byteLength/d;if(t.rawData.byteLength%d!==0)throw new Error("invalid buffer length");if(u.length!==o)throw new Error("buffer length mismatch");for(let n=0;n<o;n++){let i=hu(p,t.dataType,n*d);u[n]=i}}else{let u;switch(t.dataType){case ie.onnx.TensorProto.DataType.FLOAT:u=t.floatData;break;case ie.onnx.TensorProto.DataType.INT32:case ie.onnx.TensorProto.DataType.INT16:case ie.onnx.TensorProto.DataType.UINT16:case ie.onnx.TensorProto.DataType.INT8:case ie.onnx.TensorProto.DataType.UINT8:case ie.onnx.TensorProto.DataType.BOOL:u=t.int32Data;break;case ie.onnx.TensorProto.DataType.INT64:u=t.int64Data;break;case ie.onnx.TensorProto.DataType.DOUBLE:u=t.doubleData;break;case ie.onnx.TensorProto.DataType.UINT32:case ie.onnx.TensorProto.DataType.UINT64:u=t.uint64Data;break;default:throw new Error("unspecific error")}if(u==null)throw new Error("failed to populate data from a tensorproto value");let p=l.data;if(p.length!==u.length)throw new Error("array length mismatch");for(let d=0;d<u.length;d++){let o=u[d];bn.isLong(o)?p[d]=ks(o,t.dataType):p[d]=o}}return l}static fromData(t,r,a){return new Qr(r,a,void 0,void 0,t)}static fromOrtTensor(t){if(!t)throw new Error("cannot construct Value from an empty tensor");let r=Ge.tensorDimsFromORTFormat(t),a=Ge.tensorDataTypeFromProto(t.dataType()),l=new Qr(r,a);if(a==="string")for(let u=0;u<t.stringDataLength();u++)l.data[u]=t.stringData(u);else if(t.rawDataArray()&&typeof t.rawDataLength()=="number"&&t.rawDataLength()>0){let u=l.data,p=new DataView(t.rawDataArray().buffer,t.rawDataArray().byteOffset,t.rawDataLength()),d=cu(t.dataType()),o=t.rawDataLength()/d;if(t.rawDataLength()%d!==0)throw new Error("invalid buffer length");if(u.length!==o)throw new Error("buffer length mismatch");for(let n=0;n<o;n++){let i=hu(p,t.dataType(),n*d);u[n]=i}}return l}}});function de(e){return e===1?Pg:kg}function b1(e){let t=de(e);return`${t.version}
      precision highp float;
      ${t.attribute} vec3 position;
      ${t.attribute} vec2 textureCoord;

      ${t.varyingVertex} vec2 TexCoords;

      void main()
      {
          gl_Position = vec4(position, 1.0);
          TexCoords = textureCoord;
      }`}function y1(e){let t=de(e);return`${t.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${t.varyingFrag} vec2 TexCoords;
    ${t.outputDeclaration}
    const vec2 halfCR = vec2(0.5, 0.5);

    // Custom vector types to handle higher dimenalities.
    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    `}function _1(e,t){let r=de(e);return`
  void main() {
    int indices[${t}];
    toVec(TexCoords, indices);
    vec4 result = vec4(process(indices));
    ${r.output} = result;
  }
  `}var Pg,kg,xe=I(()=>{"use strict";Pg={version:"",attribute:"attribute",varyingVertex:"varying",varyingFrag:"varying",texture2D:"texture2D",output:"gl_FragColor",outputDeclaration:""},kg={version:"#version 300 es",attribute:"in",varyingVertex:"out",varyingFrag:"in",texture2D:"texture",output:"outputColor",outputDeclaration:"out vec4 outputColor;"}}),ce=I(()=>{"use strict"});async function gu(e,t=a=>0,r){return new Promise((a,l)=>{let u=0,p=()=>{if(e()){a();return}u++;let d=t(u);setTimeout(p,d)};p()})}function Ri(e){return Ig(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)}function w1(e){return Ig(typeof e<"u"&&e.length!==0,()=>"empty string found for sampler name"),"get"+e.charAt(0).toUpperCase()+e.slice(1)+"AtOutCoords"}function Un(e,t){let r=JSON.parse(JSON.stringify(e));return r=t,r}function qn(e,t){return t.map(r=>e[r]).join(", ")}function Ft(e){if(e<=1)return"int";if(e===2)return"ivec2";if(e===3)return"ivec3";if(e===4)return"ivec4";if(e===5)return"ivec5";if(e===6)return"ivec6";throw Error(`GPU for rank ${e} is not yet supported`)}function zn(e=6){return["x","y","z","w","u","v"].slice(0,e)}var Tt=I(()=>{"use strict";ge()});function v1(e,t){return zn(t).map(r=>`${e}.${r}`)}function xa(e,t){return t===1?[e]:v1(e,t)}function Pr(){return`
    float getChannel(vec4 frag, int dim) {
      int modCoord = imod(dim, 2);
      return modCoord == 0 ? frag.r : frag.g;
    }

    float getChannel(vec4 frag, vec2 innerDims) {
      vec2 modCoord = mod(innerDims, 2.);
      return modCoord.x == 0. ?
        (modCoord.y == 0. ? frag.r : frag.g) :
        (modCoord.y == 0. ? frag.b : frag.a);
    }
  `}var Mn=I(()=>{"use strict";Tt()});function x1(e,t,r){if(e===0)return"false";if(e===1)return`rc > ${t[0]}`;let a="";for(let l=e-2;l<e;l++)a+=`${r[l]} >= ${t[l-e+2]}`,l<e-1&&(a+="||");return a}function $1(e,t){let r=e.length;if(r===0)return"getA(), 0, 0, 0";if(r===1)return`getA(rc),
            rc + 1 >= ${e[0]} ? 0. : getA(rc + 1),
            0, 0`;let a="r, c",l="r, cp1",u="rp1, c",p="rp1, cp1",d="";if(r>2)for(let o=0;o<r-2;++o)d=d+`${t[o]},`;return`getA(${d}${a}),
          rEdge ? 0. : getA(${d}${u}),
          cEdge ? 0. : getA(${d}${l}),
          rEdge || cEdge ? 0. : getA(${d}${p})`}function T1(e,t,r,a){return e===0||e===1?"":`
    int r = ${t[e-2]};
    int c = ${t[e-1]};
    int rp1 = ${t[e-2]} + 1;
    int cp1 = ${t[e-1]} + 1;
    bool rEdge = rp1 >= ${a};
    bool cEdge = cp1 >= ${r};
    `}var Bi,mu,Ag,I1=I(()=>{"use strict";xe(),ce(),Tt(),Mn(),Bi={name:"pack",inputNames:["A"],inputTypes:[1]},mu=(e,t)=>{let r=de(e.session.backend.glContext.version),a=t.dims,l=a.length,u=t.dims.length,p=Ft(u),d=xa("rc",u),o=T1(u,d,a[a.length-2],a[a.length-1]),n;l===0?n=[1,1]:l===1?n=[a[0],1]:n=[a[u-1],a[u-2]];let i=x1(u,n,d),s=$1(a,d),c=`
        void main() {
          ${p} rc = getOutputCoords();

          if(${i}) {
            ${r.output} = vec4(0);
          } else {
            ${o}

            ${r.output} = vec4(${s});
          }
        }
      `;return{...Bi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:2},shaderSource:c}},Ag=(e,t)=>({...Bi,get:()=>mu(e,t)})});function bu(e){if(e.length===0)return[1,1,1];let t=1;for(let r=0;r<e.length-2;++r)t*=e[r];return[t,e.length>1?e[e.length-2]:1,e[e.length-1]]}function S1(e,t){let r=!1;return e.length===0||t.length===0?r=!0:e.length<2||t.length<2?r=e[e.length-1]===t[t.length-1]:r=e[e.length-1]===t[t.length-1]&&e[e.length-2]===t[t.length-2],r}function O1(e){let t=ne.computeStrides(e),r=["b","r","c"],a="index";return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t.map((l,u)=>{let p=`int ${r[u]} = ${a} / ${l}`,d=u===t.length-1?`int ${r[u+1]} = ${a} - ${r[u]} * ${l}`:`index -= ${r[u]} * ${l}`;return`${p}; ${d};`}).join("")}
      return ivec3(b, r, c);
    }
  `}function E1(e){let t=ne.computeStrides(e);return`
  int getFlattenedIndex(ivec3 coords) {
    // reverse y, z order
    return coords.x * ${t[0]} + coords.z * ${t[1]} + coords.y;
  }
`}var yu,_u,Dg,P1=I(()=>{"use strict";ge(),xe(),ce(),Mn(),yu=e=>({name:"Reshape (packed)",inputTypes:[2],inputNames:["A"],cacheHint:`${e}`}),_u=(e,t,r,a)=>{let l=t.dims,u=a,p="";for(let n=0;n<4;n++){let i="";switch(n){case 0:i="outputCoords = rc;";break;case 1:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z);";break;case 2:i="outputCoords = ivec3(rc.x, rc.y, rc.z+1);";break;case 3:i="outputCoords = ivec3(rc.x, rc.y+1, rc.z+1);";break;default:throw new Error}p+=`
        ${i}
        ${n>0?"if(outputCoords.y < rows && outputCoords.z < cols){":""}
          int flattenedIndex = getFlattenedIndex(outputCoords);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flattenedIndex);
          vec2 innerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] = getChannel(getA(inputRC.x, inputRC.y, inputRC.z), innerDims);

        ${n>0?"}":""}
      `}let d=de(e.session.backend.glContext.version),o=`
      ${O1(l)}
      ${E1(u)}
      ${Pr()}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.0);

        ivec3 outputCoords;
        int rows = ${u[2]};
        int cols = ${u[1]};

        ${p}
        ${d.output} = result;
      }
    `;return{...r,output:{dims:u,type:t.type,textureType:2},shaderSource:o,hasMain:!0}},Dg=(e,t,r)=>{let a=yu(r);return{...a,get:()=>_u(e,t,a,r)}}}),As,k1=I(()=>{"use strict";xe(),ce(),As=(e,t)=>{let r=t.shape,a=de(e.session.backend.glContext.version),l=`
    const float FLOAT_MAX = 1.70141184e38;
    const float FLOAT_MIN = 1.17549435e-38;

    bool isNaN(float val) {
      return (val < 1.0 || 0.0 < val || val == 0.0) ? false : true;
    }

    highp vec4 encodeAsUint8(highp float v) {
      if (isNaN(v)) {
        return vec4(255, 255, 255, 255);
      }

      highp float av = abs(v);

      if(av < FLOAT_MIN) {
        return vec4(0.0, 0.0, 0.0, 0.0);
      } else if(v > FLOAT_MAX) {
        return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
      } else if(v < -FLOAT_MAX) {
        return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
      }

      highp vec4 c = vec4(0,0,0,0);

      highp float e = floor(log2(av));
      highp float m = exp2(fract(log2(av))) - 1.0;

      c[2] = floor(128.0 * m);
      m -= c[2] / 128.0;
      c[1] = floor(32768.0 * m);
      m -= c[1] / 32768.0;
      c[0] = floor(8388608.0 * m);

      highp float ebias = e + 127.0;
      c[3] = floor(ebias / 2.0);
      ebias -= c[3] * 2.0;
      c[2] += floor(ebias) * 128.0;

      c[3] += 128.0 * step(0.0, -v);

      return c / 255.0;
    }

    void main() {
      float value = ${a.texture2D}(X,TexCoords).r;
      ${a.output} = encodeAsUint8(value);
    }`,u={name:"Uint8Encode",inputTypes:[0],inputNames:["X"],output:{dims:r,type:t.tensor.type,textureType:3},shaderSource:l,hasMain:!0};return e.executeProgram(u,[t.tensor])}});function A1(e,t){if(e===1)return"rc";let r="";for(let a=0;a<e;a++)r+=t[a],a<e-1&&(r+=",");return r}var Mi,wu,zg,D1=I(()=>{"use strict";xe(),ce(),Tt(),Mn(),Mi={name:"unpack",inputNames:["A"],inputTypes:[2]},wu=(e,t)=>{let r=t.dims.length,a=xa("rc",r),l=a.slice(-2),u=Ft(r),p=Pr(),d=t.dims.length===0?"":A1(r,a),o=r<=1?"rc":`vec2(${l.join(",")})`,n=de(e.session.backend.glContext.version),i=`
    ${p}
    void main() {
      ${u} rc = getOutputCoords();

       // Sample the texture with the coords to get the rgba channel value.
       vec4 packedInput = getA(${d});

       ${n.output} = vec4(getChannel(packedInput, ${o}), 0, 0, 0);
     }
   `;return{...Mi,hasMain:!0,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:i}},zg=(e,t)=>({...Mi,get:()=>wu(e,t)})}),Ng,Ds,Cg,ii=I(()=>{"use strict";pt(),Ng=class{constructor(e,t=1){if(t===1)this.internalFormat=e.R32F,this.format=e.RED,this.textureType=e.FLOAT,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA32F,this.format=e.RGBA,this.textureType=e.FLOAT,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){let r,a;return e.constructor!==Float32Array&&(Te.warning("Encoder","data was not of type Float32; creating new Float32Array"),a=new Float32Array(e)),t*this.channelSize>e.length?(Te.warning("Encoder","Source data too small. Allocating larger array"),a=e,r=this.allocate(t*this.channelSize),a.forEach((l,u)=>r[u]=l)):(a=e,r=a),r}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((r,a)=>a%4===0).subarray(0,t):e.subarray(0,t)}},Ds=class{constructor(e,t=1,r){if(t!==1&&t!==4)throw new Error(`Invalid number of channels: ${t}`);this.internalFormat=e.RGBA,this.format=e.RGBA,this.channelSize=t,this.textureType=r||e.FLOAT}encode(e,t){let r=e;return this.channelSize===1&&(Te.verbose("Encoder","Exploding into a larger array"),r=this.allocate(t),e.forEach((a,l)=>r[l*4]=a)),r}allocate(e){return new Float32Array(e*4)}decode(e,t){return this.channelSize===1?e.filter((r,a)=>a%4===0).subarray(0,t):e.subarray(0,t)}},Cg=class{constructor(e,t=1){if(this.channelSize=4,t===1)this.internalFormat=e.ALPHA,this.format=e.ALPHA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else if(t===4)this.internalFormat=e.RGBA,this.format=e.RGBA,this.textureType=e.UNSIGNED_BYTE,this.channelSize=t;else throw new Error(`Invalid number of channels: ${t}`)}encode(e,t){return new Uint8Array(e.buffer,e.byteOffset,e.byteLength)}allocate(e){return new Uint8Array(e*this.channelSize)}decode(e,t){if(e instanceof Uint8Array)return e.subarray(0,t);throw new Error(`Invalid array type: ${e.constructor}`)}}}),gr,Rg,zs,z1=I(()=>{"use strict";ge(),ce(),gr=(e,t,r)=>{let a=r===0||r===1?1:4,l=r===2,u=r===1||r===2,p=r===4?t.length-1:void 0,d=r===4?t.map((o,n)=>n===t.length-1?o*4:o):void 0;return zs(e,t,a,d,{isPacked:l,reverseWH:u,breakAxis:p})},Rg=(e,t,r)=>{let a=gr(e,t,r);return[a.width,a.height]},zs=(e,t,r=1,a,l)=>{let u=!!(l&&l.isPacked),[p,d]=e.computeTextureWH(u&&a||t,l),o=t.length,n=t.slice(0);if(o===0&&(n=[1]),r===1)a=t;else if(u){if(r!==4)throw new Error("a packed texture must be 4-channel");a=t,o>0&&(n[o-1]=Math.ceil(n[o-1]/2)),o>1&&(n[o-2]=Math.ceil(n[o-2]/2))}else if(!a)throw new Error("Unpacked shape is needed when using channels > 1");return{width:p,height:d,channels:r,isPacked:u,shape:n,strides:ne.computeStrides(n),unpackedShape:a,reversedWH:l&&l.reverseWH}}}),vu,Bg,N1=I(()=>{"use strict";pt(),Bn(),ge(),I1(),P1(),k1(),D1(),ii(),z1(),ce(),vu=(e,t)=>{let r=t.map(l=>`${l.unpackedShape.join(",")};${l.width}x${l.height}`).join("_"),a=e.name;return e.cacheHint&&(a+="["+e.cacheHint+"]"),a+=":"+r,a},Bg=class{constructor(e){this.session=e,this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map}calculateTextureWidthAndHeight(e,t){return Rg(this.session.layoutStrategy,e,t)}executeProgram(e,t){if(t.length<e.inputNames.length)throw new Error(`Input size mustn't be less than ${e.inputNames.length}.`);if(e.inputNames.length!==e.inputTypes.length)throw new Error("input names size does not match input types");let r=[];for(let o=0;o<e.inputNames.length;++o)r[o]=this.getOrCreateTextureData(t[o],e.inputTypes[o]);let a=vu(e,r),l=this.session.programManager.getArtifact(a),u=l?l.programInfo:typeof e.get=="function"?e.get():e,p=gr(this.session.layoutStrategy,u.output.dims,u.output.textureType),d=this.createTextureData(p,u.output.type);return l||(l=this.session.programManager.build(u,r,d),this.session.programManager.setArtifact(a,l)),this.runProgram(l,r,d),d}run(e,t){return this.executeProgram(e,t).tensor}runProgram(e,t,r){for(let a=0;a<t.length;++a)if(!!t[a].isPacked!=(e.programInfo.inputTypes[a]===2))throw new Error(`input[${a}] property packed inconsistent`);if(!!r.isPacked!=(e.programInfo.output.textureType===2))throw new Error("output property packed inconsistent");this.session.programManager.run(e,t,r)}getOrCreateTextureData(e,t){let r=this.getTextureData(e.dataId,t===2);if(!r&&(r=this.getTextureData(e.dataId,t!==2),r))return t===2?this.pack(r):this.unpack(r);if(!r){let a=gr(this.session.layoutStrategy,e.dims,t);if(t===4){let l=e.dims;if(l.length===4){let u=[l[0],Math.ceil(l[1]*l[2]*l[3]/4)],p=gr(this.session.layoutStrategy,u,t),d=e.numberData;if(l[1]*l[2]*l[3]%4!==0){let o=l[0],n=l[1]*l[2]*l[3],i=Math.ceil(n*1/4)*4,s=o*i;d=new Float32Array(s);for(let c=0;c<o;++c){let h=c*n,f=c*i+c%1*n;d.set(e.numberData.subarray(h,h+n),f)}}return this.createTextureData(p,e.type,d,e,1)}}if(t===2){let l=zs(this.session.layoutStrategy,e.dims,1,[],{reverseWH:!0}),u=this.createTextureData(l,e.type,e.numberData,e,1);r=this.pack(u)}else r=this.createTextureData(a,e.type,e.numberData,e,1)}return r}createTextureDataFromLayoutBindTensor(e,t,r,a){return this.createTextureData(e,t,r,a,1)}createTextureData(e,t,r,a,l){Te.verbose("InferenceHandler",`Creating TextureData: layout:[${JSON.stringify(e)}]`);let u=this.session.textureManager.createTextureFromLayout(t,e,r,l);return this.createTextureDataFromTexture(e,t,u,a)}reshapeUnpacked(e,t){let r=this.getOrCreateTextureData(e,0),a={channels:r.channels,height:r.height,width:r.width,shape:t.length!==0?t:[1],strides:ne.computeStrides(t),unpackedShape:t};return this.createTextureDataFromTexture(a,e.type,r.texture).tensor}reshapePacked(e,t){let r=this.getOrCreateTextureData(e,2);if(S1(e.dims,t)){let d={channels:r.channels,height:r.height,width:r.width,shape:t.length!==0?t:[1],strides:ne.computeStrides(t),unpackedShape:t,isPacked:!0};return this.createTextureDataFromTexture(d,e.type,r.texture).tensor}let a=bu(e.dims),l=bu(t),u=this.reshapePacked(e,a),p=this.run(Dg(this,u,l),[u]);return this.reshapePacked(p,t)}cast(e,t){let r=this.getOrCreateTextureData(e,0);return this.createTextureDataFromTexture(r,t,r.texture).tensor}createTextureDataFromTexture(e,t,r,a,l){let u={...e,tensor:a||new We(e.unpackedShape,t,p=>this.readTexture(u),async p=>this.readTextureAsync(u),void 0,l),texture:r};return this.setTextureData(u.tensor.dataId,u,e.isPacked),u}getTextureData(e,t=!1){return this.session.isInitializer(e)?this.session.getTextureData(e,t):t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,r=!1){this.session.isInitializer(e)?this.session.setTextureData(e,t,r):(r?this.packedTextureDataCache:this.unpackedTextureDataCache).set(e,t)}isTextureLayoutCached(e,t=!1){return!!this.getTextureData(e.dataId,t)}dispose(){this.session.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.session.textureManager.releaseTexture(e)),this.unpackedTextureDataCache=new Map}readTexture(e){return e.isPacked?this.readTexture(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTexture(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(As(this,e))}async readTextureAsync(e){return e.isPacked?this.readTextureAsync(this.unpack(e)):this.session.backend.glContext.isFloat32DownloadSupported?this.session.textureManager.readTextureAsync(e,e.tensor.type,e.channels):this.session.textureManager.readUint8TextureAsFloat(As(this,e))}pack(e){return this.executeProgram(Ag(this,e.tensor),[e.tensor])}unpack(e){return this.executeProgram(zg(this,e.tensor),[e.tensor])}}}),xu,_e,Ce=I(()=>{"use strict";xu=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},_e=e=>new xu(e)}),Fi,Mg,Fg,$u,Tu,C1=I(()=>{"use strict";Ce(),xe(),ce(),Fi={name:"BatchNormalization",inputNames:["A","Scale","B","Mean","Variance"],inputTypes:[0,0,0,0,0]},Mg=(e,t,r)=>(Tu(t),[e.run({...Fi,cacheHint:r.cacheKey,get:()=>$u(e,t,r)},t)]),Fg=e=>{let t=e.attributes.getFloat("epsilon",1e-5),r=e.attributes.getFloat("momentum",.9),a=e.attributes.getInt("spatial",1);return _e({epsilon:t,momentum:r,spatial:a})},$u=(e,t,r)=>{let a=de(e.session.backend.glContext.version),l=t[0].dims.length,[u,p]=e.calculateTextureWidthAndHeight(t[1].dims,0),d=`
  float process(int[${l}] indices) {
    vec2 position = offsetToCoords(indices[1], ${u}, ${p});
    float scale = getColorAsFloat(${a.texture2D}(Scale, position));
    float mean = getColorAsFloat(${a.texture2D}(Mean, position));
    float variance = getColorAsFloat(${a.texture2D}(Variance, position));
    float b = getColorAsFloat(${a.texture2D}(B, position));

    return scale * ( (_A(indices) - mean) / sqrt(variance + float(${r.epsilon})) ) + b;
  }`;return{...Fi,output:{dims:t[0].dims,type:t[0].type,textureType:0},shaderSource:d}},Tu=e=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs.");let t=e[0],r=e[1],a=e[2],l=e[3],u=e[4];if(t.dims.length<3||r.dims.length!==1||a.dims.length!==1||l.dims.length!==1||u.dims.length!==1)throw new Error("invalid input shape.");if(r.dims[0]!==t.dims[1]||a.dims[0]!==t.dims[1]||l.dims[0]!==t.dims[1]||u.dims[0]!==t.dims[1])throw new Error("invalid input shape.");if(t.type!=="float32"&&t.type!=="float64"||r.type!=="float32"&&r.type!=="float64"||a.type!=="float32"&&a.type!=="float64"||l.type!=="float32"&&l.type!=="float64"||u.type!=="float32"&&u.type!=="float64")throw new Error("invalid input tensor types.")}}),jg,Fn,L,Ns,Lg,Lt=I(()=>{"use strict";jg=class{constructor(e,t,r,a){this.glContext=e,this.programInfo=t,this.inputTextureLayouts=r,this.outputTextureLayout=a}},Fn=class{constructor(e){this.context=e}},L=class{constructor(e,t){this.routineBody=e,this.dependencies=t}},Ns=class{constructor(e,t,r){this.name=e,r?this.dependencies=r:this.dependencies=[],t&&(this.routineBody=t)}addDependency(e){e&&this.dependencies.push(e)}},Lg=class{static returnOrderedNodes(e){if(!e||e.length===0)return[];if(e.length===1)return e;let t=new Set,r=new Set,a=new Array;return this.createOrderedNodes(e,t,r,a),a}static createOrderedNodes(e,t,r,a){for(let l=0;l<e.length;++l)this.dfsTraverse(e[l],t,r,a)}static dfsTraverse(e,t,r,a){if(!e||r.has(e.name))return;if(t.has(e.name))throw new Error("Cyclic dependency detected. Can't topologically sort routines needed for shader.");t.add(e.name);let l=e.dependencies;if(l&&l.length>0)for(let u=0;u<l.length;++u)this.dfsTraverse(l[u],t,r,a);a.push(e),r.add(e.name),t.delete(e.name)}}});function R1(){let e="add_";return{body:`
  float ${e}(float a, float b) {
    return a + b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 + v2;
  }
  `,name:e,type:0}}function B1(){let e="div_";return{body:`
  float ${e}(float a, float b) {
    return a / b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 / v2;
  }
  `,name:e,type:0}}function M1(){let e="mul_";return{body:`
  float ${e}(float a, float b) {
    return a * b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 * v2;
  }
  `,name:e,type:0}}function F1(){let e="sub_";return{body:`
  float ${e}(float a, float b) {
    return a - b;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return v1 - v2;
  }
  `,name:e,type:0}}function j1(){let e="equal_";return{body:`
  float ${e}(float a, float b) {
    return float(a == b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(equal(v1, v2));
  }
  `,name:e,type:0}}function L1(){let e="greater_";return{body:`
  float ${e}(float a, float b) {
    return float(a > b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r > v2.r ,
      v1.g > v2.g,
      v1.b > v2.b,
      v1.a > v2.a );
  }
  `,name:e,type:0}}function V1(){let e="less_";return{body:`
  float ${e}(float a, float b) {
    return float(a < b);
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4( v1.r < v2.r ,
                v1.g < v2.g,
                v1.b < v2.b,
                v1.a < v2.a );
  }
  `,name:e,type:0}}function U1(){let e="and_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) && bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r && b2.r ,
                b1.g && b2.g,
                b1.b && b2.b,
                b1.a && b2.a );
  }
  `,name:e,type:0}}function q1(){return{body:`
  float or_(float a, float b) {
    return float( bool(a) || bool(b) );
  }
  vec4 or_(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r || b2.r ,
                b1.g || b2.g,
                b1.b || b2.b,
                b1.a || b2.a );
  }
  `,name:"or_",type:0}}function G1(){let e="xor_";return{body:`
  float ${e}(float a, float b) {
    return float( bool(a) ^^ bool(b) );
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    bvec4 b1 = bvec4(v1);
    bvec4 b2 = bvec4(v2);
    return vec4( b1.r ^^ b2.r ,
                b1.g ^^ b2.g,
                b1.b ^^ b2.b,
                b1.a ^^ b2.a );
  }
  `,name:e,type:0}}function H1(){return K1("pow")}function W1(){let e="prelu_";return{body:`
  float ${e}(float a, float b) {
    return a < 0.0 ? a * b: a;
  }
  vec4 ${e}(vec4 v1, vec4 v2) {
    return vec4(
      v1.r < 0.0 ? v1.r * v2.r: v1.r,
      v1.g < 0.0 ? v1.g * v2.g: v1.g,
      v1.b < 0.0 ? v1.b * v2.b: v1.b,
      v1.a < 0.0 ? v1.a * v2.a: v1.a
      );
  }
  `,name:e,type:0}}function K1(e){let t=`${e}_`;return{body:`
  float ${t}(float a, float b) {
    return ${e}(a, b);
  }
  vec4 ${t}(vec4 v1, vec4 v2) {
    return ${e}(v1, v2);
  }
  `,name:t,type:0}}var Ve,Iu,Vg,Ug,qg,Gg,Hg,Wg,Kg,Xg,Zg,Jg,Qg,Yg,X1=I(()=>{"use strict";ge(),Lt(),xe(),ce(),Ve=(e,t,r,a=t[0].type,l)=>{let u=e.session.pack?2:0;return{name:r.name,inputNames:["A","B"],inputTypes:[u,u],cacheHint:l,get:()=>Iu(e,t,r,a)}},Iu=(e,t,r,a=t[0].type)=>{let l=e.session.pack?2:0,u=!ne.areEqual(t[0].dims,t[1].dims),p=t[0].dims,d=e.session.pack;if(u){let i=bt.calcShape(t[0].dims,t[1].dims,!1);if(!i)throw new Error("Can't perform binary op on the given tensors");p=i;let s=p.length,c=t[0].dims.length!==0?t[0].dims.length:1,h=t[1].dims.length!==0?t[1].dims.length:1,f=t[0].dims.length!==0?"bcastIndices_A(indices, aindices);":"aindices[0] = 0;",g=t[1].dims.length!==0?"bcastIndices_B(indices, bindices);":"bindices[0] = 0;",y=de(e.session.backend.glContext.version),b=d?`
      ${r.body}
      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();
        vec4 result = ${r.name}(a, b);
        ${y.output} = result;
      }`:`
      ${r.body}
      float process(int indices[${s}]) {
        int aindices[${c}];
        int bindices[${h}];
        ${f}
        ${g}
        return ${r.name}(_A(aindices), _B(bindices));
      }`;return{name:r.name,inputNames:["A","B"],inputTypes:[l,l],output:{dims:p,type:a,textureType:l},shaderSource:b,hasMain:d}}let o=de(e.session.backend.glContext.version),n=`
    ${r.body}
    void main() {
      vec4 v1 = ${o.texture2D}(A, TexCoords);
      vec4 v2 = ${o.texture2D}(B, TexCoords);
      vec4 result = ${r.name}(v1, v2);
      ${o.output} = result;
    }
    `;return{name:r.name,inputNames:["A","B"],inputTypes:[l,l],output:{dims:t[0].dims,type:a,textureType:l},shaderSource:n,hasMain:!0}},Vg=(e,t)=>[e.run(Ve(e,t,R1()),t)],Ug=(e,t)=>[e.run(Ve(e,t,U1(),"bool"),t)],qg=(e,t)=>[e.run(Ve(e,t,B1()),t)],Gg=(e,t)=>[e.run(Ve(e,t,j1(),"bool"),t)],Hg=(e,t)=>[e.run(Ve(e,t,L1(),"bool"),t)],Wg=(e,t)=>[e.run(Ve(e,t,V1(),"bool"),t)],Kg=(e,t)=>[e.run(Ve(e,t,M1()),t)],Xg=(e,t)=>[e.run(Ve(e,t,q1(),"bool"),t)],Zg=(e,t)=>[e.run(Ve(e,t,H1()),t)],Jg=(e,t)=>[e.run(Ve(e,t,W1()),t)],Qg=(e,t)=>[e.run(Ve(e,t,F1()),t)],Yg=(e,t)=>[e.run(Ve(e,t,G1(),"bool"),t)]}),em,tm,Su,Z1=I(()=>{"use strict";ge(),em=(e,t,r)=>(Su(t),[e.cast(t[0],r)]),tm=e=>Ge.tensorDataTypeFromProto(e.attributes.getInt("to")),Su=e=>{if(!e||e.length!==1)throw new Error("Cast requires 1 input.");if(e[0].type==="string")throw new Error("Invalid input type.")}}),Ou,Eu,nm,Gn,J1=I(()=>{"use strict";xe(),ce(),Tt(),Mn(),Ou=(e,t)=>({name:"Concat (packed)",inputNames:Array.from({length:e},(r,a)=>`X${a}`),inputTypes:Array(e).fill(2),cacheHint:t}),Eu=(e,t,r,a)=>{let l=r[0].dims.slice();if(a>=l.length||a<-1*l.length)throw new Error("axis specified for concat doesn't match input dimensionality");a<0&&(a=l.length+a);let u=l.slice(0);for(let x=1;x<r.length;x++){let $=r[x].dims.slice();for(let T=0;T<l.length;T++)if(T===a)u[a]+=$[T];else if(l[T]!==$[T])throw new Error("non concat dimensions must match")}let p=u.length,d=xa("coords",p),o=Ft(p),n=Pr(),i=r.map(x=>x.dims),s=zn(p),c=new Array(i.length-1);c[0]=i[0][a];for(let x=1;x<c.length;x++)c[x]=c[x-1]+i[x][a];let h=s[a],f=s.slice(-2),g=s.join(),y=`if (${h} < ${c[0]}) {
        return getChannel(
            getX0(${g}), vec2(${f.join()}));
        }`;for(let x=1;x<c.length;x++){let $=c[x-1];y+=`
            if (${h} < ${c[x]}  && ${h} >= ${c[x-1]}) {
              return getChannel(
                getX${x}(${Gn(s,h,$)}),
                vec2(${Gn(f,h,$)}));
            }`}let b=c.length,m=c[c.length-1];y+=`
            return getChannel(
              getX${b}(${Gn(s,h,m)}),
              vec2(${Gn(f,h,m)}));`;let _=de(e.session.backend.glContext.version),v=`
          ${n}
          float getValue(${s.map(x=>"int "+x)}) {
            ${y}
          }

          void main() {
            ${o} coords = getOutputCoords();
            int lastDim = coords.${s[p-1]};
            coords.${s[p-1]} = coords.${s[p-2]};
            coords.${s[p-2]} = lastDim;

            vec4 result = vec4(getValue(${d}), 0., 0., 0.);

            ${d[p-1]} = ${d[p-1]} + 1;
            if (${d[p-1]} < ${u[p-1]}) {
              result.g = getValue(${d});
            }

            ${d[p-2]} = ${d[p-2]} + 1;
            if (${d[p-2]} < ${u[p-2]}) {
              result.a = getValue(${d});
            }

            ${d[p-1]} = ${d[p-1]} - 1;
            if (${d[p-2]} < ${u[p-2]} &&
                ${d[p-1]} < ${u[p-1]}) {
              result.b = getValue(${d});
            }
            ${_.output} = result;
          }
        `;return{...t,output:{dims:u,type:r[0].type,textureType:2},shaderSource:v,hasMain:!0}},nm=(e,t,r)=>{let a=Ou(t.length,r.cacheKey);return{...a,get:()=>Eu(e,a,t,r.axis)}},Gn=(e,t,r)=>{let a=e.indexOf(t);return e.map((l,u)=>u===a?`${l} - ${r}`:l).join()}}),rm,Pu,ku,Au,ji,Du,zu,Nu,im,Cu,Q1=I(()=>{"use strict";Ce(),ce(),J1(),rm=(e,t,r)=>(Cu(t),e.session.pack&&t[0].dims.length>1?[e.run(nm(e,t,r),t)]:[e.run(Au(e,t,r),t)]),Pu=(e,t)=>({name:"Concat",inputNames:Array.from({length:e},(r,a)=>`X${a}`),inputTypes:Array(e).fill(0),cacheHint:t}),ku=(e,t,r,a)=>{let l=r[0].dims.slice();if(a>=l.length||a<-1*l.length)throw new Error("axis specified for concat doesn't match input dimensionality");a<0&&(a=l.length+a);let u=l.slice(0);for(let h=1;h<r.length;h++){let f=r[h].dims.slice();for(let g=0;g<l.length;g++)if(g===a)u[a]+=f[g];else if(l[g]!==f[g])throw new Error("non concat dimensions must match")}let p=u.length,d=new Array(r.length),o=0;for(let h=0;h<d.length;++h)o+=r[h].dims[a],d[h]=o;let n="";r.length<5?n=ji(d):n=Du(d);let i=zu(r.length,p),s=Nu(d),c=`
        ${i}
        ${s}
        ${n}
        float process(int indices[${p}]) {
          int textureIndex = getTextureWhereDataResides (indices[${a}]);

          if(textureIndex != 0) {
            indices[${a}] = indices[${a}] - int(getSizeInConcatAxisValueFromIndex(textureIndex-int(1)));
          }

          return fetchDataFromCorrectTexture(textureIndex, indices);
        }`;return{...t,output:{dims:u,type:r[0].type,textureType:0},shaderSource:c}},Au=(e,t,r)=>{let a=Pu(t.length,r.cacheKey);return{...a,get:()=>ku(e,a,t,r.axis)}},ji=e=>`int getTextureWhereDataResides(int index) {
      ${e.map((t,r)=>`if(index<${t}) {return ${r};}
`).join("")}
    }`,Du=e=>ji(e),zu=(e,t)=>{let r=[`float fetchDataFromCorrectTexture(int textureIndex, int indices[${t}]) {`];for(let a=0;a<e;++a)a===0?r.push(`	if (textureIndex == ${a}) { return _X${a}(indices); }`):a===e-1?r.push(`	else { return _X${a}(indices); }`):r.push(`	else if (textureIndex == ${a}) { return _X${a}(indices); }`);return r.push("	}"),r.join(`
`)},Nu=e=>{let t=["int getSizeInConcatAxisValueFromIndex(int index) {"];for(let r=0;r<e.length;++r)r===0?t.push(`	if (index == ${r}) { return ${e[r]}; }`):r===e.length-1?t.push(`	else { return ${e[r]}; }`):t.push(`	else if (index == ${r}) { return ${e[r]}; }`);return t.push("	}"),t.join(`
`)},im=e=>_e({axis:e.attributes.getInt("axis")}),Cu=e=>{if(!e||e.length<1)throw new Error("too few inputs");let t=e[0].type,r=e[0].dims.length;if(t==="string")throw new Error("string tensor is not supported yet");for(let a of e){if(a.type!==t)throw new Error("input tensors should be one type");if(a.dims.length!==r)throw new Error("input tensors should have the same shape")}}});function Y1(){return rt("abs")}function ex(){return rt("acos")}function tx(){return rt("asin")}function nx(){return rt("atan")}function rx(){return rt("ceil")}function ix(){return rt("cos")}function ox(e){return{body:`
  const float alpha = float(${e});

  float elu_(float a) {
    return a >= 0.0 ? a: (exp(a) - 1.0) * alpha;
  }
  vec4 elu_(vec4 v) {
    return vec4(elu_(v.x), elu_(v.y), elu_(v.z), elu_(v.w));
  }
  `,name:"elu",type:0}}function sx(){return rt("exp")}function ax(){return rt("floor")}function om(e,t){let r="clip";return{body:`
  const float min = float(${e});
  const float max = float(${t});

  float ${r}_(float a) {
    return clamp(a, min, max);
  }
  vec4 ${r}_(vec4 v) {
    return clamp(v, min, max);
  }
  `,name:r,type:0}}function ux(){let e="indentity";return{body:`
  float ${e}_(float a) {
    return a;
  }
  vec4 ${e}_(vec4 v) {
    return v;
  }
  `,name:e,type:0}}function lx(e){let t="leakyRelu";return{body:`
  const float alpha = float(${e});

  float ${t}_(float a) {
    return a < 0.0 ? a * alpha : a;
  }
  vec4 ${t}_(vec4 v) {
    return vec4(${t}_(v.x), ${t}_(v.y), ${t}_(v.z), ${t}_(v.w));
  }
  `,name:t,type:0}}function dx(){return rt("log")}function px(){return{body:`
  float neg_(float a) {
    return -a;
  }
  vec4 neg_(vec4 v) {
    return -v;
  }
  `,name:"neg",type:0}}function cx(){return{body:`
  float not_(float a) {
    return float( ! bool(a) );
  }
  bool not_(bool a) {
    return !a;
  }
  vec4 not_(vec4 v) {
    return vec4(!bool(v.x), !bool(v.y), !bool(v.z), !bool(v.w));
  }
  bvec4 not_(bvec4 v) {
    return bvec4(!v.x, !v.y, !v.z, !v.w);
  }
  `,name:"not",type:0}}function hx(){return rt("sin")}function sm(){let e="relu";return{body:`
  float ${e}_(float a) {
    return max( a, 0.0 );
  }
  vec4 ${e}_(vec4 v) {
    return max( v, 0.0 );
  }
  `,name:e,type:0}}function am(){let e="sigmoid";return{body:`
  float ${e}_(float a) {
    return 1.0 / (1.0 + exp(-a));
  }
  vec4 ${e}_(vec4 v) {
    return 1.0 / (1.0 + exp(-v));
  }
  `,name:e,type:0}}function fx(){return rt("sqrt")}function gx(){return rt("tan")}function mx(){let e="tanh";return{body:`
  float ${e}_(float a) {
    a = clamp(a, -10., 10.);
    a = exp(2.*a);
    return (a - 1.) / (a + 1.);
  }
  vec4 ${e}_(vec4 v) {
    v = clamp(v, -10., 10.);
    v = exp(2.*v);
    return (v - 1.) / (v + 1.);
  }
  `,name:e,type:0}}function rt(e){return{body:`
  float ${e}_(float a) {
    return ${e}(a);
  }
  vec4 ${e}_(vec4 v) {
    return ${e}(v);
  }
  `,name:e,type:0}}var Ru,$e,um,lm,dm,pm,Cs,cm,hm,Bu,fm,gm,mm,bm,ym,_m,Rs,wm,vm,xm,$m,Tm,Im,Sm,Om,Em,Pm,km,Am=I(()=>{"use strict";Ce(),ge(),Lt(),xe(),ce(),Ru=(e,t,r,a)=>{let l=e.session.pack?2:0,u=de(e.session.backend.glContext.version);return{...t,output:{dims:r.dims,type:r.type,textureType:l},shaderSource:`
     ${a.body}
     void main() {
       vec4 v = ${u.texture2D}(A, TexCoords);
       v = ${a.name}_(v);
       ${u.output} = v;
     }
     `,hasMain:!0}},$e=(e,t,r,a)=>{let l=e.session.pack?2:0,u={name:r.name,inputTypes:[l],inputNames:["A"],cacheHint:a};return{...u,get:()=>Ru(e,u,t,r)}},um=(e,t)=>[e.run($e(e,t[0],Y1()),t)],lm=(e,t)=>[e.run($e(e,t[0],ex()),t)],dm=(e,t)=>[e.run($e(e,t[0],tx()),t)],pm=(e,t)=>[e.run($e(e,t[0],nx()),t)],Cs=(e,t,r)=>[e.run($e(e,t[0],om(r.min,r.max),r.cacheKey),t)],cm=e=>_e({min:e.attributes.getFloat("min",vr),max:e.attributes.getFloat("max",xr)}),hm=(e,t)=>{let r=Bu(e,t);return Cs(e,[t[0]],r)},Bu=(e,t)=>{if(t.length>=3&&(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)))throw new Error("dynamic clip attributes are not allowed");let r=t.length>=3?t[1].numberData[0]:vr,a=t.length>=3?t[2].numberData[0]:xr;return _e({min:r,max:a})},fm=(e,t)=>[e.run($e(e,t[0],rx()),t)],gm=(e,t)=>[e.run($e(e,t[0],ix()),t)],mm=(e,t,r)=>[e.run($e(e,t[0],ox(r.alpha),r.cacheKey),t)],bm=e=>_e({alpha:e.attributes.getFloat("alpha",1)}),ym=(e,t)=>[e.run($e(e,t[0],sx()),t)],_m=(e,t)=>[e.run($e(e,t[0],ax()),t)],Rs=(e,t)=>[e.run($e(e,t[0],ux()),t)],wm=(e,t,r)=>[e.run($e(e,t[0],lx(r.alpha),r.cacheKey),t)],vm=e=>_e({alpha:e.attributes.getFloat("alpha",.01)}),xm=(e,t)=>[e.run($e(e,t[0],dx()),t)],$m=(e,t)=>[e.run($e(e,t[0],px()),t)],Tm=(e,t)=>[e.run($e(e,t[0],cx()),t)],Im=(e,t)=>[e.run($e(e,t[0],sm()),t)],Sm=(e,t)=>[e.run($e(e,t[0],am()),t)],Om=(e,t)=>[e.run($e(e,t[0],hx()),t)],Em=(e,t)=>[e.run($e(e,t[0],fx()),t)],Pm=(e,t)=>[e.run($e(e,t[0],gx()),t)],km=(e,t)=>[e.run($e(e,t[0],mx()),t)]});function kr(e){let t;switch(e.activation){case"Relu":t=sm();break;case"Sigmoid":t=am();break;case"Clip":t=om(e.clipMin,e.clipMax);break;default:return{activationFunction:"",applyActivation:""}}let r=t.name,a=t.body,l=`value = ${r}_(value);`;return{activationFunction:a,applyActivation:l}}var _i,jn=I(()=>{"use strict";ge(),Am(),_i=e=>{let t=e.getString("activation","");if(t==="Clip"){let[r,a]=e.getFloats("activation_params",[vr,xr]);return{activation:t,clipMax:a,clipMin:r,activationCacheKey:`${t}:${r},${a}`}}return{activation:t,activationCacheKey:t}}}),Mu,Fu,Dm,bx=I(()=>{"use strict";pt(),xe(),ce(),Ia(),jn(),Mu=(e,t)=>({name:"GroupedConv",inputNames:e?["X","W","Bias"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Fu=(e,t,r,a)=>{let l=t.length>2?"value += getBias(output_channel);":"",u=t[0].dims.slice(),p=t[1].dims.slice(),d=p[0]/a.group;Te.verbose("GroupedConv",`autpPad:${a.autoPad}, dilations:${a.dilations}, group:${a.group}, kernelShape:${a.kernelShape}, pads:${a.pads}, strides:${a.strides}`);let o=mr(u,p,a.dilations,a.pads,a.strides),n=de(e.session.backend.glContext.version),{activationFunction:i,applyActivation:s}=kr(a),c=`
  const ivec2 strides = ivec2(${a.strides[0]}, ${a.strides[1]});
  const ivec2 pads = ivec2(${a.pads[0]}, ${a.pads[1]});
  ${i}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;
    ivec2 xRCCorner = coords.zw * strides - pads;
    int group_id = output_channel / ${d};

    float value = 0.0;
    for (int wInChannel = 0; wInChannel < ${p[1]}; wInChannel++) {
      int input_channel = group_id * ${p[1]} + wInChannel;
      for (int wHeight = 0; wHeight < ${p[2]}; wHeight++) {
        int xHeight = xRCCorner.x + wHeight * ${a.dilations[0]};

        if (xHeight < 0 || xHeight >= ${u[2]}) {
          continue;
        }

        for (int wWidth = 0; wWidth < ${p[3]}; wWidth++) {
          int xWidth = xRCCorner.y + wWidth * ${a.dilations[1]};
          if (xWidth < 0 || xWidth >= ${u[3]}) {
            continue;
          }

          float xVal = getX(batch, input_channel, xWidth, xHeight);
          float wVal = getW(output_channel, wInChannel, wWidth, wHeight);
          value += xVal*wVal;
        }
      }
    }
    ${l}
    ${s}
    ${n.output} = vec4(value, .0, .0, .0);
  }
`;return{...r,output:{dims:o,type:t[0].type,textureType:0},shaderSource:c,hasMain:!0}},Dm=(e,t,r)=>{let a=Mu(t.length>2,r.cacheKey);return{...a,get:()=>Fu(e,t,a,r)}}}),ju,Lu,zm,yx=I(()=>{"use strict";xe(),ce(),Mn(),ju=e=>({name:"Im2Col (packed)",inputNames:["A"],inputTypes:[2],cacheHint:e}),Lu=(e,t,r,a,l,u)=>{let p=r.dims,d=a.dims,o=2,n=3,i=l.length,s=[d[1]*d[2]*d[3],l[2]*l[3]],c=d[2]*d[3],h=Pr(),f=de(e.session.backend.glContext.version),g="";for(let b=0;b<=1;b++)for(let m=0;m<=1;m++)g+=`
            blockIndex = rc.x + ${m};
            pos = rc.y + ${b};

            if(blockIndex < ${s[1]} && pos < ${s[0]}) {
              offsetY = int(blockIndex / (${l[i-1]})) * ${u.strides[0]} -
                ${u.pads[0]};
              d0 = offsetY + ${u.dilations[0]} * (imod(pos, ${c}) / ${d[2]});

              if(d0 < ${p[o]} && d0 >= 0) {
                offsetX = imod(blockIndex, ${l[i-1]}) * ${u.strides[1]} -
                  ${u.pads[1]};
                d1 = offsetX + ${u.dilations[1]} * imod(imod(pos, ${c}), ${d[2]});

                if(d1 < ${p[n]} && d1 >= 0) {

                  ch = int(float(pos)/ ${c}.);
                    innerDims = vec2(d0, d1);
                    result[${b*2+m}] = getChannel(
                      getA(0, ch, int(innerDims.x),
                      int(innerDims.y)), innerDims);
                }
              }
            }

          `;let y=`
      ${h}

      void main() {
        ivec2 rc = getOutputCoords();
          vec4 result = vec4(0.0);
          int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
          vec2 innerDims;
          ${g}
          ${f.output} = result;
      }
            `;return{...t,output:{dims:s,type:r.type,textureType:2},shaderSource:y,hasMain:!0}},zm=(e,t,r,a,l)=>{let u=ju(l.cacheKey);return{...u,get:()=>Lu(e,u,t,r,a,l)}}});function _x(e,t,r){let a=t[0].dims,l=t[1].dims,u=bt.calcShape(a,l,!0);if(!u)throw new Error("Can't use matmul on the given tensors");let p=Ft(u.length),d=zn(),{activationFunction:o,applyActivation:n}=kr(r),i=t.length>2,s=i?"value += getBiasForMatmul();":"",c=i?`${Cm(p,d,t[2].dims,u,!1)}`:"",h=u.length,f=a.length,g=l.length,y=a[a.length-1],b=`
    ${o}
    ${c}
    float process(int indices[${h}]) {
        int a[${f}];
        int b[${g}];
        bcastMatmulIndices_A(indices, a);
        bcastMatmulIndices_B(indices, b);

        float value;
        for (int k=0; k<${y}; ++k) {
            a[${f-1}] = k;
            b[${g-2}] = k;
            value += _A(a) * _B(b);
        }
        ${s}
        ${n}
        return value;
    }`;return{...e,output:{dims:u,type:t[0].type,textureType:0},shaderSource:b}}function Nm(e,t){let r=Mm(e.length>2,t.activationCacheKey);return{...r,get:()=>_x(r,e,t)}}function Cm(e,t,r,a,l){let u="",p=r.length,d=a.length,o=d-p;d<2&&p>0?u="coords":u=r.map((c,h)=>`coords.${t[h+o]}`).join(", ");let n=bt.getBroadcastDims(r,a).map(c=>`coords.${t[c+o]} = 0;`).join(`
`),i=ne.size(r)===1,s="vec4(outputValue.xx, outputValue.yy)";return i&&(s="vec4(outputValue.x)"),l?`
vec4 getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${n}
  vec4 outputValue = getBias(${u});
  return ${s};
}`:`
float getBiasForMatmul() {
  ${e} coords = getOutputCoords();
  ${n}
  return getBias(coords.x);
}`}var Rm,Bm,Mm,Vu,$a=I(()=>{"use strict";ge(),ce(),Tt(),jn(),Fm(),Rm=(e,t,r)=>(Vu(t),e.session.pack?[e.run(Ta(e,t,r),t)]:[e.run(Nm(t,r),t)]),Bm=e=>_i(e.attributes),Mm=(e,t)=>({name:"MatMul",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),Vu=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64")throw new Error("inputs should be float type");if(e[0].type!==e[1].type)throw new Error("inputs types should match")}});function wx(e,t,r,a){let l=[],u=[],p=r[0].dims,d=r[1].dims,o=p.length,n=d.length,i=a.length,s=i-o,c=i-n;l=p.map((m,_)=>`coords.${t[_+s]}`),l[o-1]="i*2",l.join(", "),u=d.map((m,_)=>`coords.${t[_+c]}`),u[n-2]="i*2",u.join(", ");let h=bt.getBroadcastDims(p,a),f=bt.getBroadcastDims(d,a),g=h.map(m=>`coords.${t[m+s]} = 0;`).join(`
`),y=f.map(m=>`coords.${t[m+c]} = 0;`).join(`
`),b=`int lastDim = coords.${t[i-1]};
  coords.${t[i-1]} = coords.${t[i-2]};
  coords.${t[i-2]} = lastDim;`;return`
vec4 getAAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${b}
  ${g}
  vec4 outputValue = getA(${l});
  return outputValue;
}

vec4 getBAtOutCoordsMatmul(int i) {
  ${e} coords = getOutputCoords();
  ${b}
  ${y}
  vec4 outputValue = getB(${u});
  return outputValue;
}`}function vx(e,t){let r="";for(let a=0;a<t-2;a++)r+=`rc.${e[a]}, `;return r+=`rc.${e[t-2]}, i*2`,r}function xx(e,t){let r="";for(let a=0;a<t-2;a++)r+=`rc.${e[a]}, `;return r+=`i*2, rc.${e[t-1]}`,r}var Uu,qu,Ta,Fm=I(()=>{"use strict";ge(),xe(),ce(),Tt(),jn(),$a(),Uu=(e,t)=>({name:"MatMul (packed)",inputNames:e?["A","B","Bias"]:["A","B"],inputTypes:e?[2,2,2]:[2,2],cacheHint:t}),qu=(e,t,r,a)=>{let l=r.length>2,u=l?"value += getBiasForMatmul();":"",p=r[0].dims,d=r[1].dims,o=bt.calcShape(p,d,!0),n=!ne.areEqual(r[0].dims,r[1].dims);if(!o)throw new Error("Can't use matmul on the given tensors");let i=p[p.length-1],s=Math.ceil(i/2),c=p.length,h=d.length,f=de(e.session.backend.glContext.version),g=Ft(o.length),y=o.length,b=zn(),{activationFunction:m,applyActivation:_}=kr(a),v=l?`${Cm(g,b,r[2].dims,o,!0)}`:"",x=n?`${wx(g,b,r,o)}`:"",$=n?"getAAtOutCoordsMatmul(i)":`getA(${vx(b,c)})`,T=n?"getBAtOutCoordsMatmul(i)":`getB(${xx(b,h)})`,E=n?"":`${g} rc =
          getOutputCoords(); int lastDim = rc.${b[y-1]}; rc.${b[y-1]} =
          rc.${b[y-2]}; rc.${b[y-2]} = lastDim;
      `,D=`
            ${x}
            ${v}
            ${m}
            void main() {
              ${E}

              vec4 value = vec4(0);
              for (int i = 0; i < ${s}; i++) {
                vec4 a = ${$};
                vec4 b = ${T};

                value += (a.rrbb * b.rgrg);
                value += (a.ggaa * b.baba);
              }
              ${u}
              ${_}
              ${f.output} = value;
            }`;return{...t,output:{dims:o,type:r[0].type,textureType:2},shaderSource:D,hasMain:!0}},Ta=(e,t,r)=>{let a=Uu(t.length>2,r.activationCacheKey);return{...a,get:()=>qu(e,a,t,r)}}}),jm,$x=I(()=>{"use strict";Ia(),yx(),Fm(),jm=(e,t,r)=>{let a=t[0].dims,l=t[1].dims,u=mr(a,l,r.dilations,r.pads,r.strides),p=e.run(zm(e,t[0],t[1],u,r),[t[0]]),d=e.reshapePacked(t[1],[l[0],l[1]*l[2]*l[3]]),o=t.length===3?[d,p,t[2]]:[d,p],n=e.run(Ta(e,o,r),o);return e.reshapePacked(n,u)}}),Gu,Hu,Lm,Bs,Vm=I(()=>{"use strict";ce(),Gu=e=>({name:"Im2Col",inputNames:["X"],inputTypes:[0],cacheHint:e}),Hu=(e,t,r,a,l,u)=>{let p=r.dims,d=a.dims,o=l.length,n=Bs(p,d,l,4),i=`
        const int XC = ${p[1]};
        const int XH = ${p[2]};
        const int XW = ${p[3]};
        const int KH = ${u.kernelShape[0]};
        const int KW = ${u.kernelShape[1]};
        const int dilationH = ${u.dilations[0]};
        const int dilationW = ${u.dilations[1]};
        const int strideH = ${u.strides[0]};
        const int strideW = ${u.strides[1]};
        const int padH = ${u.pads[0]};
        const int padW = ${u.pads[1]};
        const int KHKW = KH*KW;
        const int XCKHKW = XC * KHKW;
        const int outputChannels = 4;
        vec4 process(int indices[${o}]) {
          int b  = indices[0]; // batch size
          int oh = indices[1] * strideH - padH; //output height
          int ow = indices[2] * strideW - padW; //output width
          int p = indices[3] * outputChannels; //patch
          vec4 value = vec4(0.0);
          for(int i=0; i < outputChannels; ++i) {
            if(p < XCKHKW) {
              int patchC = p / KHKW;
              int patchH = (p - patchC*KHKW) / KW;
              int patchW = (p - patchC*KHKW) - patchH * KW;
              int xh2 = oh + patchH * dilationH;
              int xw2 = ow + patchW * dilationW;
              int x[${p.length}];
              x[0] = b;
              x[1] = patchC;
              x[2] = xh2;
              x[3] = xw2;
              if(xh2 >= 0 &&
                  xh2 < XH &&
                  xw2 >= 0 &&
                  xw2 < XW) {
                value[i] = _X(x);
              }
            }
            ++p;
          }
          return value;
        }
        `;return{...t,output:{dims:n,type:r.type,textureType:4},shaderSource:i}},Lm=(e,t,r,a,l)=>{let u=Gu(l.cacheKey);return{...u,get:()=>Hu(e,u,t,r,a,l)}},Bs=(e,t,r,a=4)=>[r[0],r[2],r[3],Math.ceil(e[1]*t[2]*t[3]/a)]}),Wu,Ku,Um,Tx=I(()=>{"use strict";ge(),xe(),ce(),jn(),Vm(),Wu=(e,t)=>({name:"ConvDotProduct",inputNames:e?["Im2Col","K","B"]:["Im2Col","K"],inputTypes:e?[0,4,0]:[0,4],cacheKey:t.activationCacheKey}),Ku=(e,t,r,a,l)=>{let u=r[0].dims,p=r[1].dims,d=[p[0],Math.ceil(u[1]*p[2]*p[3]/4)],o=Bs(u,p,a),[n,i]=e.calculateTextureWidthAndHeight(d,4),s=ne.computeStrides(o),[c,h]=e.calculateTextureWidthAndHeight(o,4),f=a.length,g=r.length<3?"0.0":"_B(b)",y=Math.ceil(u[1]*p[2]*p[3]/4),{activationFunction:b,applyActivation:m}=kr(l),_=de(e.session.backend.glContext.version),v=`
${b}
float process(int indices[${f}]) {
  int b[1];
  b[0] = indices[1];
  int im2col[4];
  im2col[0] = indices[0];
  im2col[1] = indices[2];
  im2col[2] = indices[3];
  int im2colOffset = im2col[0] * ${s[0]} + im2col[1] * ${s[1]} + im2col[2] * ${s[2]};
  int kernelOffset = indices[1] * ${d[1]};
  float value = ${g};
  for (int i = 0; i < ${y}; ++i) {
    vec2 im2colCoords = offsetToCoords(im2colOffset, ${c}, ${h});
    vec2 kernelCoords = offsetToCoords(kernelOffset, ${n}, ${i});
    value += dot(${_.texture2D}(Im2Col, im2colCoords), ${_.texture2D}(K, kernelCoords));
    ++im2colOffset;
    ++kernelOffset;
  }
  ${m}
  return value;
}`;return{...t,output:{dims:a,type:r[0].type,textureType:0},shaderSource:v}},Um=(e,t,r,a)=>{let l=Wu(t.length>2,a);return{...l,get:()=>Ku(e,l,t,r,a)}}}),mr,Ms,Xu,Zu,Ju,Qu,Fs,Yu,Ia=I(()=>{"use strict";Ce(),ge(),bx(),$x(),Tx(),jn(),Vm(),$a(),mr=(e,t,r,a,l)=>{let u=e[0],p=e.slice(2),d=p.length,o=t[0],n=t.slice(2).map((s,c)=>s+(s-1)*(r[c]-1)),i=p.map((s,c)=>s+a[c]+a[c+d]).map((s,c)=>Math.floor((s-n[c]+l[c])/l[c]));return[u,o].concat(...i)},Ms=(e,t,r)=>(Yu(t,r),Xu(e,t,r)),Xu=(e,t,r)=>{let a=Qu(r,t),l=e.session.pack,u=a.kernelShape[0]===1&&a.kernelShape[1]===1;return a.group>1?[e.run(Dm(e,t,a),t)]:u&&l?[Zu(e,t,a)]:l&&t[0].dims.length===4&&t[0].dims[0]===1&&!u?[jm(e,t,a)]:[Ju(e,t,a)]},Zu=(e,t,r)=>{let a=t[0].dims,l=t[1].dims,u=mr(a,l,r.dilations,r.pads,r.strides),p=e.reshapeUnpacked(t[0],[a[1],a[2]*a[3]]),d=e.reshapeUnpacked(t[1],[l[0],l[1]]),o=t.length>2?[d,p,t[2]]:[d,p],n=e.run(Nm(o,r),o);return e.reshapeUnpacked(n,u)},Ju=(e,t,r)=>{let a=t[0].dims,l=t[1].dims,u=mr(a,l,r.dilations,r.pads,r.strides),p=e.run(Lm(e,t[0],t[1],u,r),[t[0]]),d=t.length===3?[p,t[1],t[2]]:[p,t[1]];return e.run(Um(e,t,u,r),d)},Qu=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0)for(let u=2;u<t[1].dims.length;++u)r.push(t[1].dims[u]);let a=e.pads.slice();ri.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.autoPad);let l=Object.assign({},e);return Object.assign(l,{kernelShape:r,pads:a,cacheKey:e.cacheKey}),l},Fs=e=>{let t=e.attributes,r=_i(t),a=t.getString("auto_pad","NOTSET"),l=t.getInts("dilations",[1,1]),u=t.getInt("group",1),p=t.getInts("kernel_shape",[]),d=t.getInts("pads",[0,0,0,0]),o=t.getInts("strides",[1,1]);return _e({autoPad:a,dilations:l,group:u,kernelShape:p,pads:d,strides:o,...r})},Yu=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let r=e[0].dims[1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("Conv input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("Conv input(bias) should be float tensor")}}),el,tl,nl,qm,rl,il,ol,sl,al,ul,Gm,ll,Ix=I(()=>{"use strict";Ce(),xe(),ce(),jn(),el=(e,t,r,a,l,u)=>(e-1)*t+r+(a-1)*l+1-u,tl=(e,t,r,a,l)=>{let u=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=u,r[l]=e-u):t==="SAME_LOWER"&&(r[a]=e-u,r[l]=u)},nl=(e,t,r,a,l,u,p,d)=>{let o=e.length-2,n=d.length===0;for(let i=0;i<o;++i){let s=n?e[i+2]*u[i]:d[i],c=el(e[i+2],u[i],l[i],t[i],r[i],s);tl(c,a,l,i,i+o),n&&d.push(u[i]*(e[i+2]-1)+p[i]+(t[i]-1)*r[i]+1-l[i]-l[i+o])}},qm=(e,t,r)=>(ll(t,r),rl(e,t,r)),rl=(e,t,r)=>{let a=ul(r,t);return[al(e,t,a)]},il=(e,t)=>({name:"ConvTranspose",inputNames:e?["X","W","B"]:["X","W"],inputTypes:e?[0,0,0]:[0,0],cacheHint:t}),ol=(e,t,r,a)=>{let l=t.length>2?"getB(output_channel)":"0.0",u=t[0].dims,p=t[1].dims,d=p[1],o=p[0]/a.group,n=[t[0].dims[0],t[1].dims[1]*a.group,...a.outputShape],i=de(e.session.backend.glContext.version),{activationFunction:s,applyActivation:c}=kr(a),h=`
  const ivec2 strides = ivec2(${a.strides[0]}, ${a.strides[1]});
  const ivec2 pads = ivec2(${a.pads[0]}, ${a.pads[1]});
  ${s}
  void main() {
    ivec4 coords = getOutputCoords();
    int batch = coords.x;
    int output_channel = coords.y;

    ivec2 loc = coords.zw + pads;

    int group_id = output_channel / ${d};
    int wOutChannel = output_channel - group_id * ${d};

    float value = ${l};
    for (int inChannelOffset = 0; inChannelOffset < ${o}; inChannelOffset++) {
      int input_channel = group_id * ${o} + inChannelOffset;
      for (int wWOff = 0; wWOff < ${p[2]}; wWOff++) {
        for (int wHOff = 0; wHOff < ${p[3]}; wHOff++) {
          ivec2 wOff = ivec2(wWOff * ${a.dilations[0]}, wHOff * ${a.dilations[1]});
          ivec2 wLoc = loc - wOff;
          ivec2 wLocIn = wLoc / strides;
          if (
            wLocIn * strides == wLoc &&
            wLocIn.x >= 0 && wLocIn.x < ${u[2]} &&
            wLocIn.y >= 0 && wLocIn.y < ${u[3]}
          ) {
            float xVal = getX(batch, input_channel, wLocIn.y, wLocIn.x);
            float wVal = getW(input_channel, wOutChannel, wHOff, wWOff);
            value += xVal * wVal;
          }
        }
      }
    }
    ${c}
    ${i.output} = vec4(value, .0, .0, .0);
  }
`;return{...r,output:{dims:n,type:t[0].type,textureType:0},shaderSource:h,hasMain:!0}},sl=(e,t,r)=>{let a=il(t.length>2,r.cacheKey);return{...a,get:()=>ol(e,t,a,r)}},al=(e,t,r)=>e.run(sl(e,t,r),t),ul=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0)for(let d=2;d<t[1].dims.length;++d)r.push(t[1].dims[d]);let a=e.pads.slice(),l=e.outputShape.slice(),u=t[0].dims;nl(u,r,e.dilations,e.autoPad,a,e.strides,e.outputPadding,l);let p=Object.assign({},e);return Object.assign(p,{kernelShape:r,pads:a,outputShape:l,cacheKey:e.cacheKey}),p},Gm=e=>{let t=e.attributes,r=_i(t),a=t.getString("auto_pad","NOTSET"),l=t.getInts("dilations",[1,1]),u=t.getInt("group",1),p=t.getInts("kernel_shape",[]),d=t.getInts("output_padding",[0,0]),o=t.getInts("output_shape",[]),n=t.getInts("pads",[0,0,0,0]),i=t.getInts("strides",[1,1]);return _e({autoPad:a,dilations:l,group:u,kernelShape:p,outputPadding:d,outputShape:o,pads:n,strides:i,...r})},ll=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4||e[1].dims.length!==4)throw new Error("currently only support 2-dimensional conv");let r=e[0].dims[1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let l=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==l))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.outputPadding.length!==u)throw new Error(`output_padding should be ${u}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape");if(e[0].type!=="float32"||e[1].type!=="float32")throw new Error("ConvTranspose input(X,W) should be float tensor");if(e.length===3&&e[2].type!=="float32")throw new Error("ConvTranspose input(bias) should be float tensor")}}),Li,$r,Hm,dl,Vi,pl,cl,hl,Sa=I(()=>{"use strict";Ce(),ge(),ce(),Li={name:"Transpose",inputNames:["A"],inputTypes:[0]},$r=(e,t,r)=>(hl(t),[e.run({...Li,cacheHint:r.cacheKey,get:()=>dl(e,t[0],r.perm)},t)]),Hm=e=>_e({perm:e.attributes.getInts("perm",[])}),dl=(e,t,r)=>{let a=t.dims;r=Vi(a,r);let l=pl(a,r),u=a.length,p=`
      ${cl("perm",r,u)}
      float process(int indices[${u}]) {
        int a[${u}];
        perm(a, indices);
        return _A(a);
      }`;return{...Li,output:{dims:l,type:t.type,textureType:0},shaderSource:p}},Vi=(e,t)=>(t&&t.length!==e.length&&(t=[...e.keys()].reverse()),t),pl=(e,t)=>(t=Vi(e,t),ne.sortBasedOnPerm(e,t)),cl=(e,t,r)=>{let a=[];a.push(`void ${e}(out int a[${r}], int src[${r}]) {`);for(let l=0;l<r;++l)a.push(`	a[${t[l]}]=src[${l}];`);return a.push("	}"),a.join(`
`)},hl=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("input should be float tensor")}}),Wm,Km,fl,Sx=I(()=>{"use strict";Sa(),Wm=(e,t,r)=>{fl(t);let a=r.blocksize,l=a*a,u=r.mode==="DCR"?[0,3,4,1,5,2]:[0,1,4,2,5,3],p=r.mode==="DCR"?[t[0].dims[0],a,a,t[0].dims[1]/l,t[0].dims[2],t[0].dims[3]]:[t[0].dims[0],t[0].dims[1]/l,a,a,t[0].dims[2],t[0].dims[3]],d=e.reshapeUnpacked(t[0],p),o={perm:u,cacheKey:`${u}`},[n]=$r(e,[d],o),i=[t[0].dims[0],t[0].dims[1]/l,t[0].dims[2]*a,t[0].dims[3]*a];return[e.reshapeUnpacked(n,i)]},Km=e=>{let t=e.attributes.getInt("blocksize");if(t<1)throw new Error(`blocksize must be >= 1, but got : ${t} for DepthToSpace`);let r=e.attributes.getString("mode","DCR");if(r!=="DCR"&&r!=="CRD")throw new Error(`unrecognized mode: ${r} for DepthToSpace`);return{mode:r,blocksize:t}},fl=e=>{if(e.length!==1)throw new Error(`DepthToSpace expect 1 inputs, but got ${e.length}`);if(e[0].type==="string"||e[0].dims.length!==4)throw new TypeError("DepthToSpace input should be a 4-D numeric tensor")}}),Xm,Zm,gl,Ox=I(()=>{"use strict";ge(),Xm=(e,t,r)=>{gl(t,r);let a=ne.flattenShape(t[0].dims,r);return[e.reshapeUnpacked(t[0],a)]},Zm=e=>e.attributes.getInt("axis",1),gl=(e,t)=>{if(!e||e.length!==1)throw new Error("Flatten requires 1 input.");let r=e[0].dims.length;if(r===0)throw new Error("scalar tensor is not supported.");if(t<-r||t>r)throw new Error("Invalid axis");if(e[0].type==="string")throw new Error("string tensor is not supported.")}}),Ar,wi=I(()=>{"use strict";Ar=["float32","float64","int32","int16","int8","uint16","uint32","uint8"]}),Jm,Qm,ml,bl,yl,_l,Ex=I(()=>{"use strict";Ce(),wi(),ge(),ce(),Jm=(e,t,r)=>(_l(t,r.axis),[e.run(yl(e,t,r),t)]),Qm=e=>_e({axis:e.attributes.getInt("axis",0)}),ml={name:"Gather",inputNames:["A","B"],inputTypes:[0,0]},bl=(e,t,r,a)=>{let l=r[0].dims.slice(),u=r[1].dims.slice(),p=new Array(l.length+u.length-1);a=ne.normalizeAxis(a,l.length);let d=[];for(let c=0;c<p.length;c++)c<a?(p[c]=l[c],d.push(`inputIdx[${c}] = outputIdx[${c}];`)):c<a+u.length?(p[c]=u[c-a],d.push(`indexDataIdx[${c-a}] = outputIdx[${c}];`)):(p[c]=l[c-u.length+1],d.push(`inputIdx[${c-u.length+1}] = outputIdx[${c}];`));let o=p.length||1,n=l.length,i=u.length||1,s=`
      float process(int outputIdx[${o}]) {
        int inputIdx[${n}];
        int indexDataIdx[${i}];
        indexDataIdx[0] = 0;
        ${d.join(`
        `)}
        int idx = int(_B(indexDataIdx));
        inputIdx[${a}] = idx < 0 ? idx + ${l[a]} : idx;
        return _A(inputIdx);
      }`;return{...t,output:{dims:p,type:r[0].type,textureType:0},shaderSource:s}},yl=(e,t,r)=>{let a={...ml,cacheHint:r.cacheKey};return{...a,get:()=>bl(e,a,t,r.axis)}},_l=(e,t)=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.");let r=e[0].dims.length;if(r<1)throw new Error("Invalid input shape.");if(t<-r||t>r-1)throw new Error("Invalid axis.");if(Ar.indexOf(e[0].type)===-1)throw new Error("Invaid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invaid input type.")}}),js,Ui,Ym,eb,wl,vl,xl,Px=I(()=>{"use strict";Ce(),ge(),ce(),js=(e,t,r)=>(xl(t,r),[e.run(wl(t,r),t)]),Ui=(e,t)=>{let r=e.attributes.getInt("transA",0)!==0,a=e.attributes.getInt("transB",0)!==0,l=e.attributes.getFloat("alpha",1),u=e.attributes.getFloat("beta",1);return _e({transA:r,transB:a,alpha:l,beta:u,isOptionalC:t})},Ym=e=>Ui(e,!1),eb=e=>Ui(e,!0),wl=(e,t)=>{let r={name:"Gemm",inputNames:e.length===3?["A","B","C"]:["A","B"],inputTypes:e.length===3?[0,0,0]:[0,0],key:t.cacheKey};return{...r,get:()=>vl(r,e,t)}},vl=(e,t,r)=>{let a=t[0].dims.slice(),l=t[1].dims.slice(),[u,p]=Sg.getShapeOfGemmResult(a,r.transA,l,r.transB,t.length===3?t[2].dims:void 0),d=[u,p];if(!d)throw new Error("Can't use gemm on the given tensors");let o=a[a.length-1],n="";r.transA&&(o=a[0]),r.transA&&r.transB?n="value += _A_T(a) * _B_T(b);":r.transA&&!r.transB?n="value += _A_T(a) * _B(b);":!r.transA&&r.transB?n="value += _A(a) * _B_T(b);":!r.transA&&!r.transB&&(n="value += _A(a) * _B(b);");let i=d.length,s=t.length===3?`int c[${t[2].dims.length}];`:"",c=t.length===3?"bcastIndices_C(indices, c);":"",h=t.length===3?"value += beta * _C(c);":"",f=`
      float process(int indices[${i}]) {
          int a[${i}];
          int b[${i}];
          ${s}

          copyVec(indices, a);
          copyVec(indices, b);
          ${c}

          float value = 0.0;
          for (int k=0; k<${o}; ++k) {
              a[${i-1}] = k;
              b[${i-2}] = k;
              ${n}
          }

          value = value * alpha;
          ${h}
          return value;
      }`;return{...e,output:{dims:d,type:t[0].type,textureType:0},variables:[{name:"alpha",type:"float",data:r.alpha},{name:"beta",type:"float",data:r.beta}],shaderSource:f}},xl=(e,t)=>{if(!e)throw new Error("Input is missing");if(t.isOptionalC&&(e.length<2||e.length>3))throw new Error("Invaid input shape.");if(!t.isOptionalC&&e.length!==3)throw new Error("Gemm requires 3 inputs");if(e.length===3&&e[2].dims.length!==1&&e[2].dims.length!==2)throw new Error("Invalid input shape of C");if(e[0].type!=="float32"&&e[0].type!=="float64"||e[1].type!=="float32"&&e[1].type!=="float64"||e.length===3&&e[2].type!=="float32"&&e[2].type!=="float64")throw new Error("Invalid input type.");if(e[0].type!==e[1].type||e.length===3&&e[0].type!==e[2].type)throw new Error("Input types are mismatched")}}),tb,nb,$l,Tl,Il,Sl,Ol,kx=I(()=>{"use strict";Ce(),ce(),tb=(e,t,r)=>(Ol(t),[e.run(Il(e,t,r),t)]),nb=e=>{let t=e.attributes.getFloat("scale"),r=e.attributes.getFloats("bias");return _e({scale:t,bias:r})},$l={name:"ImageScaler",inputNames:["X"],inputTypes:[0]},Tl=(e,t,r,a)=>{let l=r[0].dims.slice(),u=l.length,p=`
      ${Sl(a.bias.length)}
      float process(int indices[${u}]) {
        return _X(indices) * scale + getBias(bias, indices[1]);
      }`;return{...t,output:{dims:l,type:r[0].type,textureType:0},variables:[{name:"bias",type:"float",arrayLength:a.bias.length,data:a.bias},{name:"scale",type:"float",data:a.scale}],shaderSource:p}},Il=(e,t,r)=>{let a={...$l,cacheHint:r.cacheKey};return{...a,get:()=>Tl(e,a,t,r)}},Sl=e=>{let t=[`float getBias(float bias[${e}], int channel) {`];for(let r=0;r<e;++r)r===0?t.push(`	if (channel == ${r}) { return bias[${r}]; }`):r===e-1?t.push(`	else { return bias[${r}]; }`):t.push(`	else if (channel == ${r}) { return bias[${r}]; }`);return t.push("	}"),t.join(`
`)},Ol=e=>{if(!e||e.length!==1)throw new Error("ImageScaler requires 1 input.");if(e[0].dims.length!==4)throw new Error("Invalid input shape.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")}}),rb,ib,qi,El,Pl,kl,Al,Dl,zl,Ax=I(()=>{"use strict";xe(),ce(),rb=(e,t,r)=>{zl(t);let a=e.run(Pl(t[0]),t);return[e.run(Dl(e,t[0],r,a.dims),[t[0],a,t[1],t[2]])]},ib=e=>e.attributes.getFloat("epsilon",1e-5),qi={name:"InstanceNormalization_MeanAndVariance",inputNames:["X"],inputTypes:[0]},El=(e,t)=>{let r=t.dims.slice(),a=r[1],l=r[2]*r[3],u=[r[0],a],p=`
      vec4 process(int[2] indices) {
        vec4 v = vec4(0.0);
        int a[4];
        a[0] = indices[0];
        a[1] = indices[1];
        float temp = 0.0;
        for(int a2=0; a2<${r[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${r[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += x;
          }
        }
        float mean = temp / float(${l});
        temp = 0.0;
        for(int a2=0; a2<${r[2]}; a2++) {
          a[2] = a2;
          for(int a3=0; a3<${r[3]}; a3++) {
            a[3] = a3;
            float x = _X(a);
            temp += (x - mean) * (x - mean);
          }
        }
        v.r = mean;
        v.g = temp / float(${l});

        return v;
      }`;return{...e,output:{dims:u,type:t.type,textureType:4},shaderSource:p}},Pl=e=>({...qi,get:()=>El(qi,e)}),kl={name:"InstanceNormalization_ComputeOutput",inputNames:["X","MeanAndVariance","Scale","B"],inputTypes:[0,4,0,0]},Al=(e,t,r,a,l)=>{let u=de(e.session.backend.glContext.version),[p,d]=e.calculateTextureWidthAndHeight(l,4),[o,n]=[p/4,d],i=`
      vec4 get_MeanAndVariance(int[2] mv) {
        int offset = indicesToOffset_MeanAndVariance(mv);
        vec2 coords = offsetToCoords(offset, ${o}, ${n});
        return ${u.texture2D}(MeanAndVariance, coords);
      }

      float process(int[4] indices) {
        int mv[2];
        mv[0] = indices[0];
        mv[1] = indices[1];
        vec4 mean_and_variance = get_MeanAndVariance(mv);
        float mean = mean_and_variance.r;
        float variance = mean_and_variance.g;

        int sb[1];
        sb[0] = indices[1];
        float scale = _Scale(sb);
        float b = _B(sb);

        return scale * (_X(indices) - mean) / sqrt(variance + epsilon) + b;
      }`;return{...t,output:{dims:r.dims,type:r.type,textureType:0},variables:[{name:"epsilon",type:"float",data:a}],shaderSource:i}},Dl=(e,t,r,a)=>{let l={...kl,cacheHint:`${r}`};return{...l,get:()=>Al(e,l,t,r,a)}},zl=e=>{if(!e||e.length!==3)throw new Error("InstanceNormalization requires 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dims.length<3||r.dims.length!==1||a.dims.length!==1)throw new Error("Invalid input shape.");if(r.dims[0]!==t.dims[1]||a.dims[0]!==t.dims[1])throw new Error("Input shapes are mismatched.");if(t.type!=="float32"&&t.type!=="float64"||r.type!=="float32"&&r.type!=="float64"||a.type!=="float32"&&a.type!=="float64")throw new Error("Invalid input type.");if(e[0].dims.length!==4)throw new Error("Only support 4-D input shape.")}});function Dx(e,t){let r=e[0].dims[1],a=e[0].dims.length,l=-Math.floor((t.size-1)/2),u=Math.ceil((t.size-1)/2),p=`float(${t.alpha}) / float(${t.size})`,d=`float(${t.bias})`,o=`float(${t.beta})`,n=`
    float process(int indices[${a}]) {
        int c = indices[1];
        float x = _X(indices);
        float square_sum = 0.0;

        for (int i = ${l}; i <= ${u}; i++) {
          int idx = c + i;
          if (c >= 0 && c < ${r}) {
            indices[1] = idx;
            float j = _X(indices);
            square_sum += j * j;
          }
        }
        return x / pow(${d} + ${p} * square_sum, ${o});
    }`;return{...Oa,cacheHint:t.cacheKey,output:{dims:e[0].dims,type:e[0].type,textureType:0},shaderSource:n}}function zx(e,t){return{...Oa,cacheHint:t.cacheKey,get:()=>Dx(e,t)}}var ob,sb,Oa,Nl,Nx=I(()=>{"use strict";Ce(),ce(),ob=(e,t,r)=>(Nl(t),[e.run(zx(t,r),t)]),sb=e=>{let t=e.attributes.getFloat("alpha",1e-4),r=e.attributes.getFloat("beta",.75),a=e.attributes.getFloat("bias",1),l=e.attributes.getInt("size");return _e({alpha:t,beta:r,bias:a,size:l})},Oa={name:"LRN",inputNames:["X"],inputTypes:[0]},Nl=e=>{if(!e||e.length!==1)throw new Error("LRN requires 1 input.");if(e[0].dims.length!==4)throw new Error('currently only support LRN for input with "NCHW" format');if(e[0].type!=="float32")throw new Error("input should be float type")}}),Cl,Ls,ab,ub,lb,Rl,Bl,Ml,Fl,jl,Ll,Vl,Ul,Cx=I(()=>{"use strict";Ce(),ge(),xe(),ce(),Cl={name:"Pad",inputNames:["A"],inputTypes:[0]},Ls=(e,t,r)=>(Ml(t),[e.run({...Cl,cacheHint:r.cacheKey,get:()=>Bl(e,t[0],r)},t)]),ab=e=>{let t=e.attributes.getString("mode","constant"),r=e.attributes.getFloat("value",0),a=e.attributes.getInts("pads");return _e({mode:t,value:r,pads:a})},ub=(e,t,r)=>{Fl(t);let a=Rl(e,t,r);return Ls(e,[t[0]],a)},lb=e=>e.attributes.getString("mode","constant"),Rl=(e,t,r)=>{if(!e.session.isInitializer(t[1].dataId)||t.length>=3&&!e.session.isInitializer(t[2].dataId))throw new Error("dynamic pad attributes are not allowed");let a=Array.from(t[1].integerData),l=t.length>=3?t[2].floatData[0]:0;return _e({mode:r,pads:a,value:l})},Bl=(e,t,r)=>{let a=ne.padShape(t.dims.slice(),r.pads),l=a.length,u=`
      ${jl(e,t,r)}
      float process(int[${l}] indices) {
          return padA(indices);
      }`;return{name:"Pad",inputNames:["A"],inputTypes:[0],output:{dims:a,type:t.type,textureType:0},shaderSource:u}},Ml=e=>{if(!e||e.length!==1)throw new Error("Pad requires 1 input");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Fl=e=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Pad requires 2 or 3 inputs");if(e[1].type!=="int32")throw new Error("Invalid input type.");if(e.length>=3&&e[2].type==="string")throw new Error("Invalid input type.")},jl=(e,t,r)=>{let a=de(e.session.backend.glContext.version),[l,u]=e.calculateTextureWidthAndHeight(t.dims,0),p=ne.computeStrides(t.dims);switch(r.mode){case"constant":return Ll(a,t.dims,p,l,u,r.pads,r.value);case"reflect":return Vl(a,t.dims,p,l,u,r.pads);case"edge":return Ul(a,t.dims,p,l,u,r.pads);default:throw new Error("Invalid mode")}},Ll=(e,t,r,a,l,u,p)=>{let d=t.length,o="";for(let n=d-1;n>=0;--n)o+=`
        k = m[${n}] - ${u[n]};
        if (k < 0)  return constant;
        if (k >= ${t[n]}) return constant;
        offset += k * ${r[n]};
        `;return`
      float padA(int m[${d}]) {
        const float constant = float(${p});
        int offset = 0;
        int k = 0;
        ${o}
        vec2 coords = offsetToCoords(offset, ${a}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Vl=(e,t,r,a,l,u)=>{let p=t.length,d="";for(let o=p-1;o>=0;--o)d+=`
        k = m[${o}] - ${u[o]};
        if (k < 0) { k = -k; }
        {
          const int _2n_1 = ${2*(t[o]-1)};
          k = int( mod( float(k), float(_2n_1) ) ) ;
          if(k >= ${t[o]}) { k = _2n_1 - k; }
        }
        offset += k * ${r[o]};
        `;return`
      float padA(int m[${p}]) {
        int offset = 0;
        int k = 0;
        ${d}
        vec2 coords = offsetToCoords(offset, ${a}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `},Ul=(e,t,r,a,l,u)=>{let p=t.length,d="";for(let o=p-1;o>=0;--o)d+=`
        k = m[${o}] - ${u[o]};
        if (k < 0)  k = 0;
        if (k >= ${t[o]}) k = ${t[o]-1};
        offset += k * ${r[o]};
      `;return`
      float padA(int m[${p}]) {
        int offset = 0;
        int k = 0;
        ${d}
        vec2 coords = offsetToCoords(offset, ${a}, ${l});
        float value = getColorAsFloat(${e.texture2D}(A, coords));
        return value;
      }
      `}}),db,pb,Gi,cb,hb,fb,gb,Hi,Wi,ql,Ki,mb,Hn,Xi,Wn,Gl,Rx=I(()=>{"use strict";Ce(),ge(),ce(),db=(e,t,r)=>{Hn(t);let a={name:"AveragePool",inputNames:["X"],inputTypes:[0],cacheHint:r.cacheKey};return[e.run({...a,get:()=>Gi(t,a,!1,r)},t)]},pb=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),r=e.attributes.getInt("ceil_mode",0),a=e.attributes.getInt("count_include_pad",0)!==0,l=e.attributes.getInts("kernel_shape"),u=e.attributes.getInts("strides",[]),p=e.attributes.getInts("pads",[]);if(r!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");return _e({autoPad:t,ceilMode:r,countIncludePad:a,kernelShape:l,strides:u,pads:p})},Gi=(e,t,r,a)=>{let[l,u]=Wi(e,a,r),p=ne.size(l.kernelShape),d="value += _X(x);",o="";l.countIncludePad?o+=`value /= float(${p});`:o+=`value /= float(${p} - pad);`;let n=`
        ${Xi(e[0].dims,l,d,o,"0.0")}
      `;return{...t,output:{dims:u,type:e[0].type,textureType:0},shaderSource:n}},cb=(e,t,r)=>{Hn(t);let a={name:"GlobalAveragePool",inputNames:["X"],inputTypes:[0],cacheHint:`${r.countIncludePad}`};return[e.run({...a,get:()=>Gi(t,a,!0,r)},t)]},hb=e=>{let t=e.attributes.getInt("count_include_pad",0)!==0;return _e({autoPad:"",ceilMode:0,countIncludePad:t,kernelShape:[],strides:[],pads:[]})},fb=(e,t,r)=>{Hn(t);let a={name:"MaxPool",inputNames:["X"],inputTypes:[0],cacheHint:r.cacheKey};return[e.run({...a,get:()=>Hi(t,a,!1,r)},t)]},gb=e=>{let t=e.attributes.getString("auto_pad","NOTSET"),r=e.attributes.getInt("ceil_mode",0),a=e.attributes.getInts("kernel_shape"),l=e.attributes.getInts("strides",[]),u=e.attributes.getInts("pads",[]),p=e.attributes.getInt("storage_order",0),d=e.attributes.getInts("dilations",[]);if(p!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(r!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");return _e({autoPad:t,ceilMode:r,countIncludePad:!1,kernelShape:a,strides:l,pads:u,storageOrder:p,dilations:d})},Hi=(e,t,r,a)=>{let[l,u]=Wi(e,a,r),p=`
      ${Xi(e[0].dims,l,`
      value = max(_X(x), value);
    `,"","-1e5")}
    `;return{...t,output:{dims:u,type:e[0].type,textureType:0},shaderSource:p}},Wi=(e,t,r)=>{let a=e[0].dims.slice(),l=Object.hasOwnProperty.call(t,"dilations"),u=t.kernelShape.slice(),p=t.strides.slice(),d=l?t.dilations.slice():[],o=t.pads.slice();ri.adjustPoolAttributes(r,a,u,p,d,o);let n=ri.computePoolOutputShape(r,a,p,d,u,o,t.autoPad),i=Object.assign({},t);return l?Object.assign(i,{kernelShape:u,strides:p,pads:o,dilations:d,cacheKey:t.cacheKey}):Object.assign(i,{kernelShape:u,strides:p,pads:o,cacheKey:t.cacheKey}),[i,n]},ql={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[],cacheKey:""},Ki={name:"GlobalMaxPool",inputNames:["X"],inputTypes:[0]},mb=(e,t)=>(Hn(t),[e.run({...Ki,get:()=>Hi(t,Ki,!0,ql)},t)]),Hn=e=>{if(!e||e.length!==1)throw new Error("Pool ops requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.")},Xi=(e,t,r,a,l)=>{let u=e.length;if(t.kernelShape.length<=2){let p=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],o=t.pads[t.pads.length/2-1],n=t.pads[t.pads.length-1],i=e[u-1],s="",c="",h="";if(o+n!==0?s=`
          for (int i = 0; i < ${p}; i++) {
            x[${u} - 1] = indices[${u} - 1] * ${d} - ${o} + i;
            if (x[${u} - 1] < 0 || x[${u} - 1] >= ${i}) {
              pad++;
              continue;
            }
            ${r}
          }`:s=`
          for (int i = 0; i < ${p}; i++) {
            x[${u} - 1] = indices[${u} - 1] * ${d} - ${o} + i;
            ${r}
          }`,t.kernelShape.length===2){let f=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],y=t.pads[t.pads.length/2-2],b=t.pads[t.pads.length-2],m=e[u-2];y+b!==0?c=`
            for (int j = 0; j < ${f}; j++) {
              x[${u} - 2] = indices[${u} - 2] * ${g} - ${y} + j;
              if (x[${u} - 2] < 0 || x[${u} - 2] >= ${m}) {
                pad+= ${p};
                continue;
              }
          `:c=`
            for (int j = 0; j < ${f}; j++) {
              x[${u} - 2] = indices[${u} - 2] * ${g} - ${y} + j;
            `,h=`
          }
        `}return`
        float process(int indices[${u}]) {
          int x[${u}];
          copyVec(indices, x);

          float value = ${l};
          int pad = 0;
          ${c}
          ${s}
          ${h}
          ${a}
          return value;
        }
      `}else{let p=ne.size(t.kernelShape),d=ne.computeStrides(t.kernelShape),o=d.length,n=t.pads.length,i=Gl(o),s=Wn(e,"inputDims"),c=Wn(t.pads,"pads"),h=Wn(d,"kernelStrides"),f=Wn(t.strides,"strides"),g=t.pads.reduce((b,m)=>b+m),y="";return g?y=`
            if (x[j] >= inputDims[j] || x[j] < 0) {
              pad++;
              isPad = true;
              break;
            }
          }
          if (!isPad) {
            ${r}
          }`:y=`
          }
          ${r}
        `,`
        ${i}
        float process(int indices[${u}]) {
          int x[${u}];
          copyVec(indices, x);
          int offset[${o}];
          int pads[${n}];
          int inputDims[${u}];
          int kernelStrides[${o}];
          int strides[${o}];
          ${c}
          ${s}
          ${f}
          ${h}

          float value = ${l};
          int pad = 0;
          bool isPad = false;
          for (int i = 0; i < ${p}; i++) {
            offsetToIndices(i, kernelStrides, offset);
            isPad = false;
            for (int j = ${u} - ${o}; j < ${u}; j++) {
              x[j] = indices[j] * strides[j - ${u} + ${o}]
                + offset[j - ${u} + ${o}] - pads[j - 2];
              ${y}
          }
          ${a}

          return value;
        }
      `}},Wn=(e,t)=>{let r="";for(let a=0;a<e.length;a++)r+=`
      ${t}[${a}] = ${e[a]};
    `;return r},Gl=e=>`
  void offsetToIndices(int offset, int[${e}] strides, out int[${e}] indices) {
    if (${e} == 0) {
      return;
    }
    for (int i = 0; i < ${e} - 1; ++i) {
      indices[i] = offset / strides[i];
      offset -= indices[i] * strides[i];
    }
    indices[${e} - 1] = offset;
  }`}),Et,Rt,Hl,Wl,bb,yb,_b,wb,vb,xb,$b,Bx=I(()=>{"use strict";Ce(),wi(),ge(),ce(),Et=(e,t,r,a,l)=>{Wl(t);let u={name:a,inputNames:["A"],inputTypes:[0]};return[e.run({...u,cacheHint:r.cacheKey,get:()=>Hl(e,t,r,a,l,u)},t)]},Rt=e=>{let t=e.attributes.getInts("axes",[]),r=e.attributes.getInt("keepdims",1)===1;return _e({axes:t,keepDims:r})},Hl=(e,t,r,a,l,u)=>{let p=[],d=t[0].dims.length||1,o=[],n=ne.normalizeAxes(r.axes,t[0].dims.length),i=l(t,n),s=i[1];for(let h=0;h<t[0].dims.length;h++)n.indexOf(h)>=0||n.length===0?(r.keepDims&&p.push(1),s=`
          for(int j${h} = 0; j${h} < ${t[0].dims[h]}; j${h}++) {
            inputIdx[${h}] = j${h};
            ${s}
          }`):(o.push(`inputIdx[${h}] = outputIdx[${p.length}];`),p.push(t[0].dims[h]));let c=`
      float process(int outputIdx[${p.length||1}]) {
        float value;                 // final result
        int inputIdx[${d}];      // addressing input data
        ${o.join(`
`)}
        ${i[0]}       // init ops for reduce max/min
        ${s}
        ${i[2]}       // final computation for reduce mean
        return value;
      }`;return{...u,output:{dims:p,type:t[0].type,textureType:0},shaderSource:c}},Wl=e=>{if(!e||e.length!==1)throw new Error("Reduce op requires 1 input.");if(Ar.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},bb=(e,t,r)=>Et(e,t,r,"ReduceSum",()=>["value = 0.0;","value += _A(inputIdx);",""]),yb=(e,t,r)=>Et(e,t,r,"ReduceMean",(a,l)=>{let u=1;for(let p=0;p<a[0].dims.length;p++)(l.indexOf(p)>=0||l.length===0)&&(u*=a[0].dims[p]);return["value = 0.0;","value += _A(inputIdx);",`value /= ${u}.;`]}),_b=(e,t,r)=>Et(e,t,r,"ReduceMax",(a,l)=>{let u=[];for(let p=0;p<a[0].dims.length;p++)(l.indexOf(p)>=0||l.length===0)&&u.push(`inputIdx[${p}] = 0;`);return[`${u.join(`
`)}
value = _A(inputIdx);`,"value = max(value, _A(inputIdx));",""]}),wb=(e,t,r)=>Et(e,t,r,"ReduceMin",(a,l)=>{let u=[];for(let p=0;p<a[0].dims.length;p++)(l.indexOf(p)>=0||l.length===0)&&u.push(`inputIdx[${p}] = 0;`);return[`${u.join(`
`)}
value = _A(inputIdx);`,"value = min(value, _A(inputIdx));",""]}),vb=(e,t,r)=>Et(e,t,r,"ReduceProd",()=>["value = 1.0;","value *= _A(inputIdx);",""]),xb=(e,t,r)=>Et(e,t,r,"ReduceLogSum",()=>["value = 0.0;","value += _A(inputIdx);","value = log(value);"]),$b=(e,t,r)=>Et(e,t,r,"ReduceLogSumSquare",()=>["float t; value = 0.0;","t = _A(inputIdx); value += t * t;",""])}),Tb,Mx=I(()=>{"use strict";ge(),Tb=(e,t)=>{let r=ne.calculateReshapedDims(t[0].dims,t[1].integerData);return e.session.pack?[e.reshapePacked(t[0],r)]:[e.reshapeUnpacked(t[0],r)]}}),Zi,Vs,Ib,Sb,br,Kl,Us,oi,Ob=I(()=>{"use strict";Ce(),xe(),ce(),Zi={name:"Upsample",inputNames:["X"],inputTypes:[0]},Vs=(e,t,r)=>(Us(t,r),[e.run({...Zi,cacheHint:r.cacheKey,get:()=>Kl(e,t,r)},t)]),Ib=e=>br(e,7),Sb=e=>br(e,9),br=(e,t)=>{let r=t>=10,a=e.attributes.getString("mode","nearest");if(a!=="nearest"&&a!=="linear"&&(t<11||a!=="cubic"))throw new Error(`unrecognized mode: ${a}`);let l=[];t<9&&(l=e.attributes.getFloats("scales"),oi(l,a,r));let u=e.attributes.getFloat("extrapolation_value",0),p=t>10?e.attributes.getString("coordinate_transformation_mode","half_pixel"):"asymmetric";if(["asymmetric","pytorch_half_pixel","tf_half_pixel_for_nn","align_corners","tf_crop_and_resize","half_pixel"].indexOf(p)===-1)throw new Error(`coordinate_transform_mode '${p}' is not supported`);let d=p==="tf_crop_and_resize",o=d,n=a==="nearest"&&t>=11?e.attributes.getString("nearest_mode","round_prefer_floor"):"";if(["round_prefer_floor","round_prefer_ceil","floor","ceil",""].indexOf(n)===-1)throw new Error(`nearest_mode '${n}' is not supported`);let i=e.attributes.getFloat("cubic_coeff_a",-.75),s=e.attributes.getInt("exclude_outside",0)!==0;if(s&&a!=="cubic")throw new Error("exclude_outside can be set to 1 only when mode is CUBIC.");let c=t<11?!0:a==="nearest"&&p==="asymmetric"&&n==="floor",h=0,f=0,g=0;return t>10?e.inputs.length>2?(h=1,f=2,g=3):(f=1,g=2):t===9&&(f=1),_e({opset:t,isResize:r,mode:a,scales:l,extrapolationValue:u,coordinateTransformMode:p,useExtrapolation:o,needRoiInput:d,nearestMode:n,cubicCoefficientA:i,excludeOutside:s,useNearest2xOptimization:c,roiInputIdx:h,scalesInputIdx:f,sizesInputIdx:g})},Kl=(e,t,r)=>{let a=de(e.session.backend.glContext.version),[l,u]=e.calculateTextureWidthAndHeight(t[0].dims,0),p=t[0].dims.map((g,y)=>Math.floor(g*r.scales[y])),[d,o]=e.calculateTextureWidthAndHeight(p,0),n=p.length,i=new Array(n),s=new Array(n),c=`
      int output_pitches[${n}];
      int input_pitches[${n}];
      `;for(let g=n-1;g>=0;g--)i[g]=g===n-1?1:i[g+1]*p[g+1],s[g]=g===n-1?1:s[g+1]*t[0].dims[g+1],c+=`
        output_pitches[${g}] = ${i[g]};
        input_pitches[${g}] = ${s[g]};
        `;let h=`
      float getInputFloat(int index) {
        vec2 coords = offsetToCoords(index, ${l}, ${u});
        float value = getColorAsFloat(${a.texture2D}(X, coords));
        return value;
      }
      `,f=r.mode==="nearest"?`
    ${h}
    float process(int indices[${n}]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int d, m;
      for (int dim = 0; dim < ${n}; ++dim) {
        d = output_index / output_pitches[dim];
        m = output_index - d * output_pitches[dim];
        output_index = m;

        if (scales[dim] != 1 && d > 0) {
          int d2 = d / scales[dim];
          m = d - d2 * scales[dim];
          d = d2;
        }
        input_index += input_pitches[dim] * d;
      }

      return getInputFloat(input_index);
    }`:n===4?`
    ${h}
    float process(int indices[4]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1, index_of_dim2, index_of_dim3;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m / output_pitches[1];
      m = m - index_of_dim1 * output_pitches[1];
      index_of_dim2 = m / output_pitches[2];
      m = m - index_of_dim2 * output_pitches[2];
      index_of_dim3 = m;

      int index_of_input_dim2, index_of_input_dim3, x_offset, y_offset;
      index_of_input_dim2 = index_of_dim2 / scales[2];
      y_offset = index_of_dim2 - index_of_input_dim2 * scales[2];
      index_of_input_dim3 = index_of_dim3 / scales[3];
      x_offset = index_of_dim3 - index_of_input_dim3 * scales[3];

      input_index = index_of_dim0 * input_pitches[0] +
            index_of_dim1 * input_pitches[1] +
            index_of_input_dim2 * input_pitches[2] +
            index_of_input_dim3;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim2 = false;
      if (index_of_input_dim2 == (${t[0].dims[2]} - 1)) {
        // It's the end in dimension 2
        x01 = x00;
        end_of_dim2 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[2]);
      }

      if (index_of_input_dim3 == (input_pitches[2] - 1)) {
        // It's the end in dimension 3
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim2 ? x10 : getInputFloat(input_index + input_pitches[2] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[2]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[2]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[3]);
    }`:`
    ${h}
    float process(int indices[2]) {
      int input_index = 0;
      int output_index = coordsToOffset(TexCoords, ${d}, ${o});

      ${c}

      int m;
      int index_of_dim0, index_of_dim1;
      index_of_dim0 = output_index / output_pitches[0];
      m = output_index - index_of_dim0 * output_pitches[0];
      index_of_dim1 = m;

      int index_of_input_dim0, index_of_input_dim1, x_offset, y_offset;
      index_of_input_dim0 = index_of_dim0 / scales[0];
      y_offset = index_of_dim0 - index_of_input_dim0 * scales[0];
      index_of_input_dim1 = index_of_dim1 / scales[1];
      x_offset = index_of_dim1 - index_of_input_dim1 * scales[1];

      input_index = index_of_input_dim0 * input_pitches[0] + index_of_input_dim1;

      float x00 = getInputFloat(input_index);
      float x10, x01, x11;

      bool end_of_dim0 = false;
      if (index_of_input_dim0 == (${t[0].dims[0]} - 1)) {
        // It's the end in dimension 0
        x01 = x00;
        end_of_dim0 = true;
      } else {
        x01 = getInputFloat(input_index + input_pitches[0]);
      }

      if (index_of_input_dim1 == (input_pitches[0] - 1)) {
        // It's the end in dimension 1
        x10 = x00;
        x11 = x01;
      }
      else {
        x10 = getInputFloat(input_index + 1);
        x11 = end_of_dim0 ? x10 : getInputFloat(input_index + input_pitches[0] + 1);
      }

      float y0 = x00 + float(y_offset) * (x01 - x00) / float(scales[0]);
      float y1 = x10 + float(y_offset) * (x11 - x10) / float(scales[0]);
      return y0 + float(x_offset) * (y1 - y0) / float(scales[1]);
    }`;return{...Zi,output:{dims:p,type:t[0].type,textureType:0},shaderSource:f,variables:[{name:"scales",type:"int",arrayLength:r.scales.length,data:r.scales.map(g=>Math.ceil(g))}]}},Us=(e,t)=>{if(!e||t.opset<9&&e.length!==1||t.opset>=9&&t.opset<11&&e.length!==2||t.opset>=11&&e.length<2)throw new Error("invalid inputs.");if(t.scales.length>0&&e[0].dims.length!==t.scales.length)throw new Error("Invalid input shape.");if(e[0].type==="string")throw new Error("Invalid input tensor types.")},oi=(e,t,r)=>{if(r){for(let a of e)if(a<=0)throw new Error("Scale value should be greater than 0.")}else for(let a of e)if(a<1)throw new Error("Scale value should be greater than or equal to 1.");if((t==="linear"||t==="cubic")&&e.length!==2&&(e.length!==4||e[0]!==1||e[1]!==1))throw new Error(`'Linear' mode and 'Cubic' mode only support 2-D inputs ('Bilinear', 'Bicubic')         or 4-D inputs with the corresponding outermost 2 scale values being 1         in the ${r?"Resize":"Upsample"} opeartor.`)}}),Cr,qs,Eb,Pb,Xl,Zl,Jl,Ql,Fx=I(()=>{"use strict";xe(),ce(),Tt(),Mn(),Ob(),Cr={name:"Resize",inputNames:["A"],inputTypes:[2]},qs=(e,t,r)=>(Us(t,r),[e.run({...Cr,cacheHint:r.cacheKey,get:()=>Xl(e,t,r)},t)]),Eb=e=>br(e,10),Pb=e=>br(e,11),Xl=(e,t,r)=>{let a=de(e.session.backend.glContext.version),[l,u]=Zl(t,r);if(l.every(m=>m===1)&&r.coordinateTransformMode!=="tf_crop_and_resize")return{...Cr,output:{dims:u,type:t[0].type,textureType:2},hasMain:!0,shaderSource:`void main() {
                    vec4 v = ${a.texture2D}(X, TexCoords);
                    ${a.output} = v;
                }`};let p=u.length;if(p<2)throw new Error(`output dimension should be at least 2, but got ${p}`);let d=u[p-2],o=u[p-1],n=t[0].dims;if(p!==n.length)throw new Error(`output dimension should match input ${n.length}, but got ${p}`);let i=n[p-2],s=n[p-1],c=l[p-2],h=l[p-1],f="";if(r.mode!=="linear")throw new Error(`resize (packed) does not support mode: '${r.mode}'`);switch(r.coordinateTransformMode){case"asymmetric":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return vec4(coords) / scaleWHWH;
                    }
                `;break;case"half_pixel":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        return (vec4(coords) + 0.5) / scaleWHWH - 0.5;
                    }
                `;break;case"pytorch_half_pixel":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 fcoords = vec4(coords);
                        return vec4(
                            ${o}.0 > 1.0 ? (fcoords.x + 0.5) / scaleWHWH.x - 0.5 : 0.0,
                            ${d}.0 > 1.0 ? (fcoords.y + 0.5) / scaleWHWH.y - 0.5 : 0.0,
                            ${o}.0 > 1.0 ? (fcoords.z + 0.5) / scaleWHWH.z - 0.5 : 0.0,
                            ${d}.0 > 1.0 ? (fcoords.w + 0.5) / scaleWHWH.w - 0.5 : 0.0
                          );
                    }
                `;break;case"align_corners":f=`
                    vec4 getSourceFracIndex(ivec4 coords) {
                        vec4 resized = vec4(${o}.0 - 1.0, ${d}.0 - 1.0, ${o}.0 - 1.0,
                            ${d}.0 - 1.0);
                        vec4 original = vec4(${s}.0 - 1.0, ${i}.0 - 1.0, ${s}.0 - 1.0,
                            ${i}.0 - 1.0);
                        vec4 new_scale = original / resized;
                        return vec4(coords) * new_scale;
                    }
                `;break;default:throw new Error(`resize (packed) does not support coordinateTransformMode:                                 '${r.coordinateTransformMode}'`)}let g=Ft(p),y=Pr(),b=`
            const vec2 inputWH = vec2(${i}.0, ${s}.0);
            const vec4 scaleWHWH = vec4(float(${c}), float(${h}), float(${c}), float(${h}));
            ${y}
            ${f}
            float getAValue(int x10, int r, int c, int d) {
                return getChannel(getA(x10, r, c, d), vec2(c, d));
            }
            void main() {
                ${g} rc = getOutputCoords();

                int batch = rc[0];
                int depth = rc[1];

                // retrieve the 4 coordinates that is used in the 4 packed output values.
                ivec4 coords = ivec4(rc.wz, rc.w + 1, rc.z + 1);

                // calculate the source index in fraction
                vec4 sourceFrac = getSourceFracIndex(coords);

                // get the lower and upper bound of the 4 values that will be packed into one texel.
                ivec4 x00 = ivec4(max(sourceFrac.xy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xy)));
                ivec4 x01 = ivec4(max(sourceFrac.xw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.xw)));
                ivec4 x10 = ivec4(max(sourceFrac.zy, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zy)));
                ivec4 x11 = ivec4(max(sourceFrac.zw, vec2(0.0)), min(inputWH - 1.0, ceil(sourceFrac.zw)));

                bool hasNextRow = rc.w < ${d-1};
                bool hasNextCol = rc.z < ${o-1};

                // pack x00, x01, x10, x11's top-left corner into one vec4 structure
                vec4 topLeft = vec4(
                    getAValue(batch, depth, x00.x, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.y) : 0.0);

                // pack x00, x01, x10, x11's top-right corner into one vec4 structure
                vec4 topRight = vec4(
                    getAValue(batch, depth, x00.x, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.x, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.x, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.x, x11.w) : 0.0);

                // pack x00, x01, x10, x11's bottom-left corner into one vec4 structure
                vec4 bottomLeft = vec4(
                    getAValue(batch, depth, x00.z, x00.y),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.y) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.y) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.y) : 0.0);

                // pack x00, x01, x10, x11's bottom-right corner into one vec4 structure
                vec4 bottomRight = vec4(
                    getAValue(batch, depth, x00.z, x00.w),
                    hasNextCol ? getAValue(batch, depth, x01.z, x01.w) : 0.0,
                    hasNextRow ? getAValue(batch, depth, x10.z, x10.w) : 0.0,
                    (hasNextRow && hasNextCol) ? getAValue(batch, depth, x11.z, x11.w) : 0.0);

                // calculate the interpolation fraction on u and v direction
                vec4 frac = vec4(sourceFrac) - floor(sourceFrac);
                vec4 clampFrac = clamp(frac, vec4(0.0), vec4(1.0));

                vec4 top = mix(topLeft, topRight, clampFrac.ywyw);
                vec4 bottom = mix(bottomLeft, bottomRight, clampFrac.ywyw);
                vec4 newValue = mix(top, bottom, clampFrac.xxzz);

                ${a.output} = vec4(newValue);
            }
        `;return{...Cr,output:{dims:u,type:t[0].type,textureType:2},hasMain:!0,shaderSource:b}},Zl=(e,t)=>{let r=e[0].dims,a=t.scales,l;if(a.length===0){let p=e[t.scalesInputIdx];if(p&&p.size!==0){if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");a=Jl(p,t.mode,t.isResize)}else{let d=e[t.sizesInputIdx];if(!d||d.size===0)throw new Error("Either scales or sizes MUST be provided as input.");l=Array.from(d.integerData),a=Ql(l,r,t.mode,t.isResize)}}else if(e[t.sizesInputIdx])throw new Error("Only one of scales or sizes must be provided as input.");let u=l||r.map((p,d)=>Math.floor(p*a[d]));return[a,u]},Jl=(e,t,r)=>{let a=Array.from(e.floatData);return oi(a,t,r),a},Ql=(e,t,r,a)=>{let l=t.length,u=new Array(l);for(let p=0,d=l;p<d;p++)if(t[p]===0){if(e[p]!==0)throw new Error("Input dim is zero but required output dim is non-zero.");u[p]=1}else u[p]=e[p]/t[p];return oi(u,r,a),u}}),kb,Yl,jx=I(()=>{"use strict";Bn(),kb=(e,t)=>(Yl(t),[new We([t[0].dims.length],"int32",void 0,void 0,new Int32Array(t[0].dims))]),Yl=e=>{if(!e||e.length!==1)throw new Error("Shape requires 1 input.")}}),Rr,Ab,Db,Ji,ed,zb,td,nd,Lx=I(()=>{"use strict";Ce(),wi(),ge(),ce(),Rr={name:"Slice",inputNames:["A"],inputTypes:[0]},Ab=(e,t,r)=>(ed(t),[e.run({...Rr,cacheHint:r.cacheKey,get:()=>Ji(e,t[0],r)},t)]),Db=e=>{let t=e.attributes.getInts("starts"),r=e.attributes.getInts("ends"),a=e.attributes.getInts("axes",[]);return _e({starts:t,ends:r,axes:a})},Ji=(e,t,r)=>{let a=r.axes.length===0?t.dims.slice(0).map((i,s)=>s):r.axes,l=ne.normalizeAxes(a,t.dims.length),u=r.starts.map((i,s)=>i>t.dims[l[s]]-1?t.dims[l[s]]:ne.normalizeAxis(i,t.dims[l[s]])),p=r.ends.map((i,s)=>i>t.dims[l[s]]-1?t.dims[l[s]]:ne.normalizeAxis(i,t.dims[l[s]])),d=t.dims.slice(),o=[];for(let i=0;i<l.length;i++)d[l[i]]=p[i]-u[i],u[i]>0&&o.push(`outputIdx[${l[i]}] += ${u[i]};`);let n=`
      float process(int outputIdx[${d.length}]) {
        ${o.join(`
      `)}
        return _A(outputIdx);
      }`;return{...Rr,output:{dims:d,type:t.type,textureType:0},shaderSource:n}},ed=e=>{if(!e||e.length!==1)throw new Error("Slice requires 1 input.");if(Ar.indexOf(e[0].type)===-1)throw new Error("Invalid input type.")},zb=(e,t)=>{nd(t);let r=td(e,t);return[e.run({...Rr,cacheHint:r.cacheKey,get:()=>Ji(e,t[0],r)},[t[0]])]},td=(e,t)=>{if(!e.session.isInitializer(t[1].dataId)||!e.session.isInitializer(t[2].dataId)||t.length>=4&&!e.session.isInitializer(t[3].dataId)||t.length>=5&&!e.session.isInitializer(t[4].dataId))throw new Error("dynamic slice attributes are not allowed");if(t.length>=5&&t[4].integerData.some(p=>p!==1))throw new Error("currently non-1 steps is not supported for Slice");let r=Array.from(t[1].integerData),a=Array.from(t[2].integerData),l=t.length>=4?Array.from(t[3].integerData):[],u=`${l};${r};${a}`;return{starts:r,ends:a,axes:l,cacheKey:u}},nd=e=>{if(!e||e.length<3||e.length>5)throw new Error("Invalid input number.");if(e[1].type!=="int32"||e[1].dims.length!==1)throw new Error("Invalid input type.");if(e[2].type!=="int32"||e[2].dims.length!==1)throw new Error("Invalid input type.");if(e.length>=4&&(e[3].type!=="int32"||e[3].dims.length!==1))throw new Error("Invalid input type.");if(e.length>=5&&(e[4].type!=="int32"||e[4].dims.length!==1))throw new Error("Invalid input type.")}}),Qi,Yi,eo,Nb,Cb,Rb,Bb,to,rd,id,od,no,Vx=I(()=>{"use strict";Ce(),ge(),xe(),ce(),Sa(),Qi={name:"SoftmaxComputeMax",inputNames:["A"],inputTypes:[0]},Yi={name:"SoftmaxComputeScale",inputNames:["A","Max"],inputTypes:[0,0]},eo={name:"SoftMax",inputNames:["A","Max","Norm"],inputTypes:[0,0,0]},Nb=(e,t,r)=>{no(t);let a=t[0].dims.slice(),l=ne.normalizeAxis(r.axis,a.length),u=ne.sizeToDimension(a,l),p=ne.sizeFromDimension(a,l);return to(e,t,r,u,p)},Cb=e=>_e({axis:e.attributes.getInt("axis",1)}),Rb=e=>_e({axis:e.attributes.getInt("axis",-1)}),Bb=(e,t,r)=>{no(t);let a=t[0].dims.slice(),l=ne.normalizeAxis(r.axis,a.length),u=a.length,p=l!==u-1,d=[],o=[],n=[],i;p&&(o=Array.from({length:u}).map((f,g)=>g),o[l]=u-1,o[u-1]=l,o.map(f=>d.push(a[f])),i=_e({perm:o}),n=$r(e,t,i));let s=p?ne.sizeToDimension(d,u-1):ne.sizeToDimension(a,u-1),c=p?ne.sizeFromDimension(d,u-1):ne.sizeFromDimension(a,u-1),h=to(e,p?n:t,r,s,c);return p?$r(e,h,i):h},to=(e,t,r,a,l)=>{let u=rd(e,t[0],a,l,[a]),p=e.run({...Qi,cacheHint:r.cacheKey,get:()=>u},t),d=id(e,t[0],a,l,u.output.dims,[a]),o=e.run({...Yi,cacheHint:r.cacheKey,get:()=>d},[t[0],p]),n=od(e,t[0],a,l,u.output.dims,d.output.dims);return[e.run({...eo,cacheHint:r.cacheKey,get:()=>n},[t[0],p,o])]},rd=(e,t,r,a,l)=>{let[u,p]=e.calculateTextureWidthAndHeight(t.dims,0),d=l.length;if(r<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1)throw new Error("Dimensionality of the output should be 1");if(l[0]!==r)throw new Error("Shape of the output should be equal to logical row count");let o=de(e.session.backend.glContext.version),n=`
      float process(int[${d}] indices) {
        int logical_row_start_offset = indices[0] * ${a};

        float max = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset, ${u},
        ${p} )));
        for(int i=1; i<${a}; ++i)
        {
          float current = getColorAsFloat(${o.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${u}, ${p})));
          if(current > max)
          max = current;
        }

        return max;
      }`;return{...Qi,output:{dims:l,type:t.type,textureType:0},shaderSource:n}},id=(e,t,r,a,l,u)=>{let[p,d]=e.calculateTextureWidthAndHeight(t.dims,0),o=u.length;if(r<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(u.length!==1)throw new Error("Dimensionality of the output should be 1");if(u[0]!==r)throw new Error("Shape of the output should be equal to logical row count");if(l.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(l[0]!==r)throw new Error("Shape of the intermediate results should be equal to logical row count");let n=de(e.session.backend.glContext.version),i=`
      float process(int[${o}] indices) {
        int logical_row_start_offset = indices[0] * ${a};

        float norm_factor = 0.0;
        float max = _Max(indices);
        for(int i=0; i<${a}; ++i)
        {
          norm_factor += exp(getColorAsFloat(${n.texture2D}(A, offsetToCoords(logical_row_start_offset + i,
            ${p}, ${d}))) - max);
        }

        return norm_factor;
      }`;return{...Yi,output:{dims:u,type:t.type,textureType:0},shaderSource:i}},od=(e,t,r,a,l,u)=>{let[p,d]=e.calculateTextureWidthAndHeight(t.dims,0),o=t.dims.length;if(r<1||a<1)throw new Error("Logical row count N and feature count D must be greater than or equal to 1");if(l.length!==1||u.length!==1)throw new Error("Dimensionality of the intermediate results should be 1");if(l[0]!==r||u[0]!==r)throw new Error("Shape of the intermediate results should be equal to logical row count");let n=`
      float process(int[${o}] indices) {

      // get offset of current logical tensor index from the 2-D texture coordinates (TexCoords)
      int offset = coordsToOffset(TexCoords, ${p}, ${d});

      //determine the logical row for this index
      int logical_row_index[1];
      logical_row_index[0] = offset / ${a};

      float norm_factor = _Norm(logical_row_index);

      // avoid possible division by 0
      // if norm_facor is 0, all elements are zero
      // if so, return 0
      if(norm_factor == 0.0)
        return 0.0;

      return exp(_A(indices) - _Max(logical_row_index)) / norm_factor;
    }`;return{...eo,output:{dims:t.dims,type:t.type,textureType:0},shaderSource:n}},no=e=>{if(!e||e.length!==1)throw new Error("Softmax requires 1 input.");if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type")}}),ro,Mb,Fb,sd,ad,ud,Ux=I(()=>{"use strict";Ce(),ge(),ce(),ro={name:"Split",inputNames:["A"],inputTypes:[0]},Mb=(e,t,r)=>{ud(t);let a=ne.normalizeAxis(r.axis,t[0].dims.length),l=sd(e,t,a,r),u=[];for(let p=0;p<l;++p)u.push(e.run({...ro,cacheHint:`${r.cacheKey};${p}`,get:()=>ad(e,t[0],r,a,p)},t));return u},Fb=e=>{let t=e.attributes.getInt("axis",0),r=e.attributes.getInts("split",[]),a=e.outputs.length;return _e({axis:t,split:r,numOutputs:a})},sd=(e,t,r,a)=>{let[,l]=Es.splitShape(t[0].dims,r,a.split,a.numOutputs);return l.length},ad=(e,t,r,a,l)=>{let[u,p]=Es.splitShape(t.dims,a,r.split,r.numOutputs),d=p[l],o=u[l],n=`
      float process(int indices[${o.length}]) {
        indices[${a}] += ${d};
        return _A(indices);
      }
    `;return{...ro,cacheHint:`${r.cacheKey}:${l}`,output:{dims:o,type:t.type,textureType:0},shaderSource:n}},ud=e=>{if(!e||e.length!==1)throw new Error("Split requires one input.");if(e[0].type!=="int8"&&e[0].type!=="uint8"&&e[0].type!=="int16"&&e[0].type!=="uint16"&&e[0].type!=="int32"&&e[0].type!=="uint32"&&e[0].type!=="float32"&&e[0].type!=="float64"&&e[0].type!=="bool")throw new Error("Invalid input type.")}}),Gs,jb,Lb,ld,dd,qx=I(()=>{"use strict";ge(),Gs=(e,t,r)=>{ld(t);let a=ne.squeezeShape(t[0].dims,r);return[e.reshapeUnpacked(t[0],a)]},jb=(e,t)=>(dd(t),Gs(e,[t[0]],Array.from(t[1].integerData))),Lb=e=>e.attributes.getInts("axes"),ld=e=>{if(!e||e.length!==1)throw new Error("Squeeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},dd=e=>{if(!e||e.length!==2)throw new Error("Squeeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),Vb,pd,cd,Gx=I(()=>{"use strict";xe(),ce(),Vb=(e,t)=>{cd(t);let r={name:"Sum",inputNames:t.map((a,l)=>`X${l}`),inputTypes:new Array(t.length).fill(0)};return[e.run({...r,get:()=>pd(e,t,r)},t)]},pd=(e,t,r)=>{let a=de(e.session.backend.glContext.version),l=t[0].dims.slice(),u=`
      void main() {
        vec4 result = ${t.map((p,d)=>`${a.texture2D}(X${d},TexCoords)`).join(" + ")};
        ${a.output} = result;
      }
    `;return{...r,output:{dims:l,type:t[0].type,textureType:0},hasMain:!0,shaderSource:u}},cd=e=>{if(!e||e.length===0)throw new Error("Sum requires inputs.");let t=e[0].dims.length;for(let r=1;r<e.length;r++){if(t!==e[r].dims.length)throw new Error("Input shapes are mismatched.");for(let a=0;a<t;a++)if(e[0].dims[a]!==e[r].dims[a])throw new Error("Input shapes are not matched.")}if(e[0].type!=="float32"&&e[0].type!=="float64")throw new Error("Invalid input type.");for(let r=1;r<e.length;r++)if(e[0].type!==e[r].type)throw new Error("Input types are not matched.")}}),Ub,hd,fd,Hx=I(()=>{"use strict";wi(),ce(),Ub=(e,t)=>{fd(t);let r={name:"Tile",inputNames:["A"],inputTypes:[0]};return[e.run({...r,get:()=>hd(e,t,r)},t)]},hd=(e,t,r)=>{let a=t[0].dims.slice(),l=new Array(a.length),u=[];for(let o=0;o<a.length;o++)l[o]=a[o]*t[1].numberData[o],u.push(`inputIdx[${o}] = int(mod(float(outputIdx[${o}]), ${a[o]}.));`);let p=l.length,d=`
      float process(int outputIdx[${p}]) {
        int inputIdx[${p}];
        ${u.join(`
`)}
        return _A(inputIdx);
      }
    `;return{...r,output:{dims:l,type:t[0].type,textureType:0},shaderSource:d}},fd=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 input.");if(e[1].dims.length!==1)throw new Error("The second input shape must 1 dimension.");if(e[1].dims[0]!==e[0].dims.length)throw new Error("Invalid input shape.");if(Ar.indexOf(e[0].type)===-1)throw new Error("Invalid input type.");if(e[1].type!=="int32"&&e[1].type!=="int16")throw new Error("Invalid repeat type.")}}),Hs,qb,Gb,gd,md,Wx=I(()=>{"use strict";ge(),Hs=(e,t,r)=>{gd(t);let a=ne.unsqueezeShape(t[0].dims,r);return[e.reshapeUnpacked(t[0],a)]},qb=(e,t)=>(md(t),Hs(e,[t[0]],Array.from(t[1].integerData))),Gb=e=>e.attributes.getInts("axes"),gd=e=>{if(!e||e.length!==1)throw new Error("Unsqueeze requires 1 input.");if(e[0].type==="string")throw new Error("invalid input tensor types.")},md=e=>{if(!e||e.length!==2)throw new Error("Unsqueeze requires 2 inputs.");if(e[1].type!=="int32")throw new Error("Invalid input type.")}}),Hb,Kx=I(()=>{"use strict";C1(),X1(),Z1(),Q1(),Ia(),Ix(),Sx(),Ox(),Ex(),Px(),kx(),Ax(),Nx(),$a(),Cx(),Rx(),Bx(),Mx(),Fx(),jx(),Lx(),Vx(),Ux(),qx(),Gx(),Hx(),Sa(),Am(),Wx(),Ob(),Hb=[["Abs","","6+",um],["Acos","","7+",lm],["Add","","7+",Vg],["And","","7+",Ug],["Asin","","7+",dm],["Atan","","7+",pm],["AveragePool","","7+",db,pb],["BatchNormalization","","7+",Mg,Fg],["Cast","","6+",em,tm],["Ceil","","6+",fm],["Clip","","6-10",Cs,cm],["Clip","","11+",hm],["Concat","","4+",rm,im],["Conv","","1+",Ms,Fs],["ConvTranspose","","1+",qm,Gm],["Cos","","7+",gm],["Div","","7+",qg],["Dropout","","7+",Rs],["DepthToSpace","","1+",Wm,Km],["Equal","","7+",Gg],["Elu","","6+",mm,bm],["Exp","","6+",ym],["Flatten","","1+",Xm,Zm],["Floor","","6+",_m],["FusedConv","com.microsoft","1+",Ms,Fs],["Gather","","1+",Jm,Qm],["Gemm","","7-10",js,Ym],["Gemm","","11+",js,eb],["GlobalAveragePool","","1+",cb,hb],["GlobalMaxPool","","1+",mb],["Greater","","7+",Hg],["Identity","","1+",Rs],["ImageScaler","","1+",tb,nb],["InstanceNormalization","","6+",rb,ib],["LeakyRelu","","6+",wm,vm],["Less","","7+",Wg],["LRN","","1+",ob,sb],["Log","","6+",xm],["MatMul","","1+",Rm,Bm],["MaxPool","","1+",fb,gb],["Mul","","7+",Kg],["Neg","","6+",$m],["Not","","1+",Tm],["Or","","7+",Xg],["Pad","","2-10",Ls,ab],["Pad","","11+",ub,lb],["Pow","","7+",Zg],["PRelu","","7+",Jg],["ReduceLogSum","","1+",xb,Rt],["ReduceMax","","1+",_b,Rt],["ReduceMean","","1+",yb,Rt],["ReduceMin","","1+",wb,Rt],["ReduceProd","","1+",vb,Rt],["ReduceSum","","1-12",bb,Rt],["ReduceSumSquare","","1+",$b,Rt],["Relu","","6+",Im],["Reshape","","5+",Tb],["Resize","","10",qs,Eb],["Resize","","11+",qs,Pb],["Shape","","1+",kb],["Sigmoid","","6+",Sm],["Sin","","7+",Om],["Slice","","10+",zb],["Slice","","1-9",Ab,Db],["Softmax","","1-12",Nb,Cb],["Softmax","","13+",Bb,Rb],["Split","","2-12",Mb,Fb],["Sqrt","","6+",Em],["Squeeze","","1-12",Gs,Lb],["Squeeze","","13+",jb],["Sub","","7+",Qg],["Sum","","6+",Vb],["Tan","","7+",Pm],["Tanh","","6+",km],["Tile","","6+",Ub],["Transpose","","1+",$r,Hm],["Upsample","","7-8",Vs,Ib],["Upsample","","9",Vs,Sb],["Unsqueeze","","1-12",Hs,Gb],["Unsqueeze","","13+",qb],["Xor","","7+",Yg]]});function Xx(e){let t={},r;for(;(r=Ws.exec(e))!==null;){let a=r[3].split(",").map(l=>{let u=l.trim().split(" ");return u&&u.length===2?{type:u[0],name:u[1]}:null}).filter(l=>l!==null);t[r[2]]={params:a,body:r[4]}}for(let a in t){let l=Wb.replace("__FUNC__",a),u=new RegExp(l,"gm");for(;(r=u.exec(e))!==null;){let p=r[1],d=r[2],o=r[3].split(","),n=p?`${p} ${d};`:"",i=t[a].body,s="";t[a].params.forEach((h,f)=>{h&&(s+=`${h.type} ${h.name} = ${o[f]};
`)}),i=`${s}
 ${i}`,i=i.replace("return",`${d} = `);let c=`
      ${n}
      {
        ${i}
      }
      `;e=e.replace(r[0],c)}}return e=e.replace(Ws,""),e}var Ws,Wb,Zx=I(()=>{"use strict";Ws=/@inline[\s\n\r]+(\w+)[\s\n\r]+([0-9a-zA-Z_]+)\s*\(([^)]*)\)\s*{(([^}]|[\n\r])*)}/gm,Wb="(\\w+)?\\s+([_0-9a-zA-Z]+)\\s+=\\s+__FUNC__\\((.*)\\)\\s*;"});function ur(e,t){let r=[],a=[];for(let l=0;l<e.length;++l)e[l]!==1&&(r.push(e[l]),a.push(l));return{newShape:r,keptDims:a}}function Jx(e){if(e.length===0)return 1;let t=e[0];for(let r=1;r<e.length;r++)t*=e[r];return t}function bd(e){let t=Math.ceil(Math.sqrt(e));return[t,Math.ceil(e/t)]}var Kb,Xb=I(()=>{"use strict";pt(),ge(),Kb=class{constructor(e){this.maxTextureSize=e}computeTextureWH(e,t){let r=this.computeTexture(e,t);return t&&t.isPacked&&(r[0]/=2,r[1]/=2),t&&t.reverseWH?[r[1],r[0]]:r}computeTexture(e,t){let r=t&&t.isPacked;if(e.length===0)return r?[2,2]:[1,1];let a=this.maxTextureSize;if(t&&t.breakAxis!==void 0){let p=t.breakAxis>=e.length?1:e.slice(t.breakAxis).reduce((o,n)=>o*n),d=t.breakAxis<=0?1:e.slice(0,t.breakAxis).reduce((o,n)=>o*n);if(p>a||d>a)Te.verbose("TextureLayout",`Given width/height preferences were unattainable: shape:${e}, breakAxis:${t.breakAxis}`);else return[p,d]}let l=e.slice(0);r&&(a=a*2,l=l.map((p,d)=>d>=l.length-2?l[d]%2===0?l[d]:l[d]+1:l[d]),l.length===1&&(l=[2,l[0]])),l.length!==2&&(l=ur(l).newShape);let u=Jx(l);return l.length<=1&&u<=a?[1,u]:l.length===2&&l[0]<=a&&l[1]<=a?l:l.length===3&&l[0]*l[1]<=a&&l[2]<=a?[l[0]*l[1],l[2]]:l.length===3&&l[0]<=a&&l[1]*l[2]<=a?[l[0],l[1]*l[2]]:l.length===4&&l[0]*l[1]*l[2]<=a&&l[3]<=a?[l[0]*l[1]*l[2],l[3]]:l.length===4&&l[0]<=a&&l[1]*l[2]*l[3]<=a?[l[0],l[1]*l[2]*l[3]]:r?bd(u/4).map(p=>p*2):bd(u)}}}),Zb,Qx=I(()=>{"use strict";ge(),Lt(),xe(),Xb(),Tt(),Zb=class extends Fn{constructor(e){super(e)}getFunctions(){return{...this.offsetToCoords(),...this.coordsToOffset(),...this.toVec(),...this.valueFrom(),...this.getCommonUtilFuncs(),...this.getInputsSamplingSnippets(),...this.getOutputSamplingSnippet()}}getCustomTypes(){return{}}offsetToCoords(){let e="offsetToCoords";return{offsetToCoords:new L(`
      vec2 ${e}(int offset, int width, int height) {
        int t = offset / width;
        int s = offset - t*width;
        vec2 coords = (vec2(s,t) + vec2(0.5,0.5)) / vec2(width, height);
        return coords;
      }
      `)}}coordsToOffset(){let e="coordsToOffset";return{coordsToOffset:new L(`
      int ${e}(vec2 coords, int width, int height) {
        float s = coords.s * float(width);
        float t = coords.t * float(height);
        int offset = int(t) * width + int(s);
        return offset;
      }
      `)}}getOutputSamplingSnippet(){let e=this.context.outputTextureLayout;return e.isPacked?this.getPackedOutputSamplingSnippet(e):this.getUnpackedOutputSamplingSnippet(e)}getPackedOutputSamplingSnippet(e){let t=e.unpackedShape,r=[e.width,e.height],a={},l="getOutputCoords";switch(t.length){case 0:a[l]=this.getOutputScalarCoords();break;case 1:a[l]=this.getOutputPacked1DCoords(t,r);break;case 2:a[l]=this.getOutputPacked2DCoords(t,r);break;case 3:a[l]=this.getOutputPacked3DCoords(t,r);break;default:a[l]=this.getOutputPackedNDCoords(t,r)}let u=`
      void setOutput(vec4 val) {
        ${de(this.context.glContext.version).output} = val;
      }
    `,p="floatTextureSetRGBA";return a[p]=new L(u),a}getUnpackedOutputSamplingSnippet(e){let t=e.unpackedShape,r=[e.width,e.height],a={},l="getOutputCoords";switch(t.length){case 0:a[l]=this.getOutputScalarCoords();break;case 1:a[l]=this.getOutputUnpacked1DCoords(t,r);break;case 2:a[l]=this.getOutputUnpacked2DCoords(t,r);break;case 3:a[l]=this.getOutputUnpacked3DCoords(t,r);break;case 4:a[l]=this.getOutputUnpacked4DCoords(t,r);break;case 5:a[l]=this.getOutputUnpacked5DCoords(t,r);break;case 6:a[l]=this.getOutputUnpacked6DCoords(t,r);break;default:throw new Error(`Unsupported output dimensionality: ${t.length}`)}let u=`
        void setOutput(float val) {
          ${de(this.context.glContext.version).output} = vec4(val, 0, 0, 0);
        }
    `,p="floatTextureSetR";return a[p]=new L(u),a}getOutputScalarCoords(){return new L(`
      int getOutputCoords() {
        return 0;
      }
    `)}getOutputPacked1DCoords(e,t){let r=t,a="";return r[0]===1?(a=`
          int getOutputCoords() {
            return 2 * int(TexCoords.y * ${r[1]}.0);
          }
        `,new L(a)):r[1]===1?(a=`
          int getOutputCoords() {
            return 2 * int(TexCoords.x * ${r[0]}.0);
          }
        `,new L(a)):(a=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                 vec2(${r[0]}, ${r[1]}));
          return 2 * (resTexRC.y * ${r[0]} + resTexRC.x);
        }
      `,new L(a))}getOutputPacked2DCoords(e,t){let r="";if(sr.arraysEqual(e,t))return r=`
        ivec2 getOutputCoords() {
          return 2 * ivec2(TexCoords.xy * vec2(${t[0]}, ${t[1]}));
        }
      `,new L(r);let a=t,l=Math.ceil(e[1]/2);return r=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${a[0]}, ${a[1]}));

          int index = resTexRC.y * ${a[0]} + resTexRC.x;

          // reverse r and c order for packed texture
          int r = imod(index, ${l}) * 2;
          int c = 2 * (index / ${l});

          return ivec2(r, c);
        }
      `,new L(r)}getOutputPacked3DCoords(e,t){let r=[t[0],t[1]],a=Math.ceil(e[2]/2),l=a*Math.ceil(e[1]/2),u=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${r[0]}, ${r[1]}));
          int index = resTexRC.y * ${r[0]} + resTexRC.x;

          int b = index / ${l};
          index -= b * ${l};

          // reverse r and c order for packed texture
          int r = imod(index, ${a}) * 2;
          int c = 2 * (index / ${a});

          return ivec3(b, r, c);
        }
      `;return new L(u)}getOutputPackedNDCoords(e,t){let r=[t[0],t[1]],a=Math.ceil(e[e.length-1]/2),l=a*Math.ceil(e[e.length-2]/2),u=l,p="",d="b, r, c";for(let n=2;n<e.length-1;n++)u*=e[e.length-n-1],p=`
      int b${n} = index / ${u};
      index -= b${n} * ${u};
    `+p,d=`b${n}, `+d;let o=`
      ivec${e.length} getOutputCoords() {
        ivec2 resTexRC = ivec2(TexCoords.xy *
                              vec2(${r[0]}, ${r[1]}));
        int index = resTexRC.y * ${r[0]} + resTexRC.x;

        ${p}

        int b = index / ${l};
        index -= b * ${l};

        // reverse r and c order for packed texture
        int r = imod(index, ${a}) * 2;
        int c = 2 * (index / ${a});

        return ivec${e.length}(${d});
      }
    `;return new L(o)}getOutputUnpacked1DCoords(e,t){let r=`
        int getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          return resTexRC.y * ${t[0]} + resTexRC.x;
        }
      `;return new L(r)}getOutputUnpacked2DCoords(e,t){let r=`
        ivec2 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          int r = index / ${e[1]};
          int c = index - r * ${e[1]};
          return ivec2(r, c);
        }
      `;return new L(r)}getOutputUnpacked3DCoords(e,t){let r="",a=e.length,l=null;a<2&&(l=[]),l=new Array(a-1),l[a-2]=e[a-1];for(let d=a-3;d>=0;--d)l[d]=l[d+1]*e[d+1];let u=["r","c","d"],p=l.map((d,o)=>{let n=`int ${u[o]} = index / ${d}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${d}`:`index -= ${u[o]} * ${d}`;return`${n}; ${i};`}).join("");return r=`
        ivec3 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${p}
          return ivec3(r, c, d);
        }
      `,new L(r)}getOutputUnpacked4DCoords(e,t){let r="",a=e.length,l=null;a<2&&(l=[]),l=new Array(a-1),l[a-2]=e[a-1];for(let d=a-3;d>=0;--d)l[d]=l[d+1]*e[d+1];let u=["r","c","d","d2"],p=l.map((d,o)=>{let n=`int ${u[o]} = index / ${d}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${d}`:`index -= ${u[o]} * ${d}`;return`${n}; ${i};`}).join("");return r=`
      ivec4 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${p}
          return ivec4(r, c, d, d2);
        }
      `,new L(r)}getOutputUnpacked5DCoords(e,t){let r="",a=e.length,l=null;a<2&&(l=[]),l=new Array(a-1),l[a-2]=e[a-1];for(let d=a-3;d>=0;--d)l[d]=l[d+1]*e[d+1];let u=["r","c","d","d2","d3"],p=l.map((d,o)=>{let n=`int ${u[o]} = index / ${d}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${d}`:`index -= ${u[o]} * ${d}`;return`${n}; ${i};`}).join("");return r=`
      ivec5 getOutputCoords() {
          ivec2 resTexRC = ivec2(TexCoords.xy *
                                vec2(${t[0]}, ${t[1]}));
          int index = resTexRC.y * ${t[0]} + resTexRC.x;
          ${p}
          return ivec5(r, c, d, d2, d3);
        }
      `,new L(r)}getOutputUnpacked6DCoords(e,t){let r="",a=e.length,l=null;a<2&&(l=[]),l=new Array(a-1),l[a-2]=e[a-1];for(let d=a-3;d>=0;--d)l[d]=l[d+1]*e[d+1];let u=["r","c","d","d2","d3","d4"],p=l.map((d,o)=>{let n=`int ${u[o]} = index / ${d}`,i=o===l.length-1?`int ${u[o+1]} = index - ${u[o]} * ${d}`:`index -= ${u[o]} * ${d}`;return`${n}; ${i};`}).join("");return r=`
     ivec6 getOutputCoords() {
         ivec2 resTexRC = ivec2(TexCoords.xy *
                               vec2(${t[0]}, ${t[1]}));
         int index = resTexRC.y * ${t[0]} + resTexRC.x;
         ${p}
         return ivec6(r, c, d, d2, d3, d4);
       }
     `,new L(r)}getCommonUtilFuncs(){let e={},t="uvFromFlat";e[t]=new L(`
    vec2 uvFromFlat(int texNumR, int texNumC, int index) {
      int texC = index / texNumR;
      int texR = index - texC * texNumR;
      // TODO: swap texR, texC order in following function so row is corresponding to u and column is corresponding to
      //       v.
      return (vec2(texR, texC) + halfCR) / vec2(texNumR, texNumC);
    }
    `),t="packedUVfrom1D",e[t]=new L(`
      vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
        int texelIndex = index / 2;
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom2D",e[t]=new L(`
      vec2 packedUVfrom2D(int texNumR, int texNumC, int texelsInLogicalRow, int row, int col) {
        int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = texelIndex / texNumC;
        int texC = texelIndex - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="packedUVfrom3D",e[t]=new L(`
      vec2 packedUVfrom3D(int texNumR, int texNumC,
          int texelsInBatch, int texelsInLogicalRow, int b,
          int row, int col) {
        int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
        int texR = index / texNumC;
        int texC = index - texR * texNumC;
        return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
      }
      `),t="sampleTexture";let r=de(this.context.glContext.version);return e[t]=new L(`
        float sampleTexture(sampler2D textureSampler, vec2 uv) {
            return ${r.texture2D}(textureSampler, uv).r;
        }`),e}getInputsSamplingSnippets(){let e={},t=this.context.outputTextureLayout;return this.context.programInfo.inputNames.forEach((r,a)=>{let l=this.context.inputTextureLayouts[a],u=Ri(r);l.isPacked?e[u]=this.getPackedSamplerFromInput(u,r,l):e[u]=this.getUnpackedSamplerFromInput(u,r,l);let p=w1(r);l.unpackedShape.length<=t.unpackedShape.length&&(l.isPacked?e[p]=this.getPackedSamplerAtOutputCoords(p,l,t,r):e[p]=this.getUnpackedSamplerAtOutputCoords(p,l,t,r))}),e}getPackedSamplerAtOutputCoords(e,t,r,a){let l=t.unpackedShape,u=r.unpackedShape,p=Ri(a),d=l.length,o=u.length,n=bt.getBroadcastDims(l,u),i=Ft(o),s=o-d,c,h=zn();d===0?c="":o<2&&n.length>=1?c="coords = 0;":c=n.map(v=>`coords.${h[v+s]} = 0;`).join(`
`);let f="";o<2&&d>0?f="coords":f=l.map((v,x)=>`coords.${h[x+s]}`).join(", ");let g="return outputValue;",y=ne.size(l)===1,b=ne.size(u)===1;if(d===1&&!y&&!b)g=`
        return vec4(outputValue.xy, outputValue.xy);
      `;else if(y&&!b)o===1?g=`
          return vec4(outputValue.x, outputValue.x, 0., 0.);
        `:g=`
          return vec4(outputValue.x);
        `;else if(n.length){let v=d-2,x=d-1;n.indexOf(v)>-1&&n.indexOf(x)>-1?g="return vec4(outputValue.x);":n.indexOf(v)>-1?g="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":n.indexOf(x)>-1&&(g="return vec4(outputValue.xx, outputValue.zz);")}let m=`
        int lastDim = coords.${h[o-1]};
        coords.${h[o-1]} = coords.${h[o-2]};
        coords.${h[o-2]} = lastDim;
      `,_=`
      vec4 ${e}() {
        ${i} coords = getOutputCoords();
        ${m}
        ${c}
        vec4 outputValue = ${p}(${f});
        ${g}
      }
    `;return new L(_,["coordinates.getOutputCoords"])}getUnpackedSamplerAtOutputCoords(e,t,r,a){let l=[r.width,r.height],u=[t.width,t.height],p=t.unpackedShape.length,d=r.unpackedShape.length,o=t.unpackedShape,n=r.unpackedShape,i=Ri(a);if(p===d&&sr.arraysEqual(u,l)){let m=`
          float ${e}() {
            return sampleTexture(${a}, TexCoords);
          }
        `;return new L(m,["coordinates.sampleTexture"])}let s=Ft(d),c=bt.getBroadcastDims(o,n),h=d-p,f,g=zn();p===0?f="":d<2&&c.length>=1?f="coords = 0;":f=c.map(m=>`coords.${g[m+h]} = 0;`).join(`
`);let y="";d<2&&p>0?y="coords":y=t.unpackedShape.map((m,_)=>`coords.${g[_+h]}`).join(", ");let b=`
        float ${e}() {
          ${s} coords = getOutputCoords();
          ${f}
          return ${i}(${y});
        }
      `;return new L(b,["coordinates.getOutputCoords"])}getPackedSamplerFromInput(e,t,r){switch(r.unpackedShape.length){case 0:return this.getPackedSamplerScalar(e,t);case 1:return this.getPackedSampler1D(e,t,r);case 2:return this.getPackedSampler2D(e,t,r);case 3:return this.getPackedSampler3D(e,t,r);default:return this.getPackedSamplerND(e,t,r)}}getUnpackedSamplerFromInput(e,t,r){let a=r.unpackedShape;switch(a.length){case 0:return this.getUnpackedSamplerScalar(e,t,r);case 1:return this.getUnpackedSampler1D(e,t,r);case 2:return this.getUnpackedSampler2D(e,t,r);case 3:return this.getUnpackedSampler3D(e,t,r);case 4:return this.getUnpackedSampler4D(e,t,r);case 5:return this.getUnpackedSampler5D(e,t,r);case 6:return this.getUnpackedSampler6D(e,t,r);default:throw new Error(`Unsupported dimension ${a.length}-D`)}}getPackedSamplerScalar(e,t){let r=de(this.context.glContext.version),a=`
          vec4 ${e}() {
            return ${r.texture2D}(${t}, halfCR);
          }
        `;return new L(a)}getPackedSampler1D(e,t,r){let a=[r.width,r.height],l=[a[1],a[0]],u=de(this.context.glContext.version),p=`vec4 ${e}(int index) {
      vec2 uv = packedUVfrom1D(
      ${l[0]}, ${l[1]}, index);
      return ${u.texture2D}(${t}, uv);
    }`;return new L(p,["coordinates.packedUVfrom1D"])}getPackedSampler2D(e,t,r){let a=r.unpackedShape,l=[r.width,r.height],u=de(this.context.glContext.version),p=l[0],d=l[1];if(l!=null&&sr.arraysEqual(a,l)){let s=`vec4 ${e}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${d}.0, ${p}.0);
        return ${u.texture2D}(${t}, uv);
      }`;return new L(s)}let o=l,n=Math.ceil(a[1]/2),i=`vec4 ${e}(int row, int col) {
      vec2 uv = packedUVfrom2D(${o[1]}, ${o[0]}, ${n}, row, col);
      return ${u.texture2D}(${t}, uv);
    }`;return new L(i,["coordinates.packedUVfrom2D"])}getPackedSampler3D(e,t,r){let a=r.unpackedShape,l=[r.width,r.height],u=[l[0],l[1]],p=de(this.context.glContext.version);if(a[0]===1){let c=a.slice(1),h=[1,2],f=Un(a,c),g=["b","row","col"],y=JSON.parse(JSON.stringify(r));y.unpackedShape=f;let b=this.getPackedSamplerFromInput(e,t,y),m=`${b.routineBody}
      vec4 ${e}(int b, int row, int col) {
        return ${e}(${qn(g,h)});
      } `;return new L(m,b.dependencies)}let d=u[0],o=u[1],n=Math.ceil(a[2]/2),i=n*Math.ceil(a[1]/2),s=`vec4 ${e}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${o}, ${d}, ${i}, ${n}, b, row, col);
      return ${p.texture2D}(${t}, uv);}`;return new L(s,["coordinates.packedUVfrom3D"])}getPackedSamplerND(e,t,r){let a=r.unpackedShape,l=a.length,u=[r.width,r.height],p=de(this.context.glContext.version),d=[u[0],u[1]],o=d[1],n=d[0],i=Math.ceil(a[l-1]/2),s=i*Math.ceil(a[l-2]/2),c="int b, int row, int col",h=`b * ${s} + (row / 2) * ${i} + (col / 2)`;for(let g=2;g<l-1;g++)c=`int b${g}, `+c,s*=a[l-g-1],h=`b${g} * ${s} + `+h;let f=`vec4 ${e}(${c}) {
      int index = ${h};
      int texR = index / ${n};
      int texC = index - texR * ${n};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}, ${o});
      return ${p.texture2D}(${t}, uv);
    }`;return new L(f)}getUnpackedSamplerScalar(e,t,r){let[a,l]=[r.width,r.height];if(a===1&&l===1){let p=`
          float ${e}() {
            return sampleTexture(${t}, halfCR);
          }
        `;return new L(p,["coordinates.sampleTexture"])}let u=`
        float ${e}() {
          int offset_${t} = coordsToOffset(TexCoords, ${a}, ${l});
          vec2 uv = uvFromFlat(${a}, ${l}, offset_${t});
          return sampleTexture(${t}, uv);
        }
      `;return new L(u,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler1D(e,t,r){let a=r.width,l=r.height;if(l===1&&a===1){let p=`
        float ${e}(int index) {
          return sampleTexture(${t}, halfCR);
        }
      `;return new L(p,["coordinates.sampleTexture"])}if(l===1){let p=`
          float ${e}(int index) {
            vec2 uv = vec2((float(index) + 0.5) / ${a}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new L(p,["coordinates.sampleTexture"])}if(a===1){let p=`
          float ${e}(int index) {
            vec2 uv = vec2(0.5, (float(index) + 0.5) / ${l}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new L(p,["coordinates.sampleTexture"])}let u=`
        float ${e}(int index) {
          vec2 uv = uvFromFlat(${a}, ${l}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new L(u,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler2D(e,t,r){let a=r.unpackedShape,l=[r.height,r.width];if(l!=null&&sr.arraysEqual(a,l)){let s=l[1],c=l[0],h=`
          float ${e}(int row, int col) {
            vec2 uv = (vec2(row, col) + halfCR) / vec2(${s}.0, ${c}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new L(h,["coordinates.sampleTexture"])}let{newShape:u,keptDims:p}=ur(a),d=u;if(d.length<a.length){let s=Un(a,d),c=JSON.parse(JSON.stringify(r));c.unpackedShape=s;let h=["col","row"],f=`
          ${this.getUnpackedSamplerFromInput(e,t,c).routineBody}
          float ${e}(int row, int col) {
            return ${e}(${qn(h,p)});
          }
        `;return new L(f,["coordinates.sampleTexture"])}let o=l[1],n=l[0];if(n===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${n});
            float index = dot(vec3(row, col, offset_${t}), vec3(${a[1]}, 1, 1));
            vec2 uv = vec2(0.5, (index + 0.5) / ${o}.0);
            return sampleTexture(${t}, uv);
          }
        `;return new L(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}if(o===1){let s=`
          float ${e}(int row, int col) {
            int offset_${t} = coordsToOffset(TexCoords, ${o}, ${n});
            float index = dot(vec3(row, col, offset_${t}), vec3(${a[1]}, 1, 1));
            vec2 uv = vec2((index + 0.5) / ${n}.0, 0.5);
            return sampleTexture(${t}, uv);
          }
        `;return new L(s,["coordinates.sampleTexture","coordinates.coordsToOffset"])}let i=`
        float ${e}(int row, int col) {
          int index = col * ${a[1]} + row;
          vec2 uv = uvFromFlat(${o}, ${n}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new L(i,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler3D(e,t,r){let a=r.unpackedShape,l=a[1]*a[2],u=a[2],{newShape:p,keptDims:d}=ur(a),o=p;if(o.length<a.length){let c=Un(a,o),h=["batch","col","row"],f=JSON.parse(JSON.stringify(r));f.unpackedShape=c;let g=this.getUnpackedSamplerFromInput(e,t,f),y=d.reverse(),b=`
          ${g.routineBody}
          float ${e}(int batch, int row, int col) {
            return ${e}(${qn(h,y)});
          }
        `;return new L(b,g.dependencies)}let n=r.width,i=r.height,s=`
          float ${e}(int depth, int row, int col) {
            // Explicitly use integer operations as dot() only works on floats.
            int index = depth * ${l} + col * ${u} + row;
            vec2 uv = uvFromFlat(${n}, ${i}, index);
            return sampleTexture(${t}, uv);
          }
      `;return new L(s,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}getUnpackedSampler4D(e,t,r){let a=r.unpackedShape,l=a[3],u=a[2]*l,p=a[1]*u,d=r.width,o=r.height,n=`
        float ${e}(int row, int col, int depth, int depth2) {
          int index = row * ${p} + col * ${u} +
              depth2 * ${l} + depth;
          vec2 uv = uvFromFlat(${d}, ${o}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new L(n,["coordinates.uvFromFlat","coordinates.sampleTexture"])}getUnpackedSampler5D(e,t,r){let a=r.unpackedShape,l=a[4],u=a[3]*l,p=a[2]*u,d=a[1]*p,{newShape:o,keptDims:n}=ur(a);if(o.length<a.length){let h=Un(a,o),f=["row","col","depth","depth2","depth3"],g=JSON.parse(JSON.stringify(r));g.unpackedShape=h;let y=`
          ${this.getUnpackedSamplerFromInput(e,t,g).routineBody}
          float ${e}(int row, int col, int depth, int depth2, int depth3) {
            return ${e}(${qn(f,n)});
          }
        `;return new L(y,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let i=r.width,s=r.height,c=`
        float ${e}(int row, int col, int depth, int depth2, int depth3) {
          int index = row * ${d} + col * ${p} + depth * ${u} +
          depth3 * ${l} + depth2;
          vec2 uv = uvFromFlat(${i}, ${s}, index);
          return sampleTexture(${t}, uv);
        }
      `;return new L(c,["coordinates.sampleTexture","coordinates.uvFromFlat"])}getUnpackedSampler6D(e,t,r){let a=r.unpackedShape,l=a[5],u=a[4]*l,p=a[3]*u,d=a[2]*p,o=a[1]*d,{newShape:n,keptDims:i}=ur(a);if(n.length<a.length){let f=Un(a,n),g=["row","col","depth","depth2","depth3","depth4"],y=JSON.parse(JSON.stringify(r));y.unpackedShape=f;let b=`
            ${this.getUnpackedSamplerFromInput(e,t,y).routineBody}
            float ${e}(int row, int col, int depth,
              int depth2, int depth3, int depth4) {
              return ${e}(${qn(g,i)});
            }
          `;return new L(b,["coordinates.sampleTexture","coordinates.uvFromFlat"])}let s=r.width,c=r.height,h=`
          float ${e}(int row, int col, int depth,
            int depth2, int depth3, int depth4) {
            int index = row * ${o} + col * ${d} + depth * ${p} +
            depth2 * ${u} + depth3 * ${l} + depth4;
            vec2 uv = uvFromFlat(${s}, ${c}, index);
            return sampleTexture(${t}, uv);
          }
        `;return new L(h,["coordinates.uvFromFlat","coordinates.sampleTexture","coordinates.coordsToOffset"])}toVec(){let e=this.context.outputTextureLayout,t=e.shape.length,r=e.strides,a=e.width,l=e.height,u=[];for(let d=0;d<t-1;++d)u.push(`
        c[${d}] = offset / ${r[d]};`),u.push(`
        offset -= c[${d}] * ${r[d]};`);u.push(`
        c[${t-1}] = offset;`);let p=`
      void toVec(vec2 texCoords, out int c[${t}]) {
        int offset = coordsToOffset(texCoords, ${a}, ${l});
        ${u.join("")}
      }
      void toVec(int offset, out int c[${t}]) {
        ${u.join("")}
      }
    `;return{toVec:new L(p,["coordinates.coordsToOffset"])}}valueFrom(){let e={};return this.context.programInfo.inputNames.forEach((t,r)=>{let a=this.context.inputTextureLayouts[r],l=(a.unpackedShape.length>0?a.unpackedShape:a.shape).length,u=`_${t}`;e[u]=new L(this.getValueFromSingle(t,l,a.width,a.height,!1),[`shapeUtils.indicesToOffset${u}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"]),u=u+"_T",e[u]=new L(this.getValueFromSingle(t,l,a.width,a.height,!0),[`shapeUtils.indicesToOffset${u}`,"coordinates.offsetToCoords","fragcolor.getColorAsFloat"])}),e}getValueFromSingle(e,t,r,a,l){let u=`_${e}`;l&&(u=u+"_T");let p=de(this.context.glContext.version);return`
        float ${u}(int m[${t}]) {
          int offset = indicesToOffset${u}(m);
          vec2 coords = offsetToCoords(offset, ${r}, ${a});
          float value = getColorAsFloat(${p.texture2D}(${e}, coords));
          return value;
        }
        `}getPackedValueFrom(e,t,r,a,l){let u=`_${e}_Pack`;l&&(u=u+"_T");let p=de(this.context.glContext.version);return`
        vec4 ${u}(int m[${t}]) {
          int offset = indicesToOffset_${e}(m);
          vec2 coords = offsetToCoords(offset, ${r}, ${a});
          return ${p.texture2D}(${e}, coords);
        }
        `}}}),Jb,Yx=I(()=>{"use strict";Lt(),Jb=class Ks extends Fn{constructor(t){super(t)}getFunctions(){return{...this.encodeFloat32(),...this.decodeFloat32()}}getCustomTypes(){return{}}encodeFloat32(){return{encode:new L(`highp vec4 encode(highp float f) {
        return vec4(f, 0.0, 0.0, 0.0);
      }
        `)}}decodeFloat32(){return{decode:new L(`highp float decode(highp vec4 rgba) {
        return rgba.r;
      }
        `)}}encodeUint8(){let t=Ks.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{encode:new L(`
      highp vec4 encode(highp float f) {
        highp float F = abs(f);
        highp float Sign = step(0.0,-f);
        highp float Exponent = floor(log2(F));
        highp float Mantissa = (exp2(- Exponent) * F);
        Exponent = floor(log2(F) + 127.0) + floor(log2(Mantissa));
        highp vec4 rgba;
        rgba[0] = 128.0 * Sign  + floor(Exponent*exp2(-1.0));
        rgba[1] = 128.0 * mod(Exponent,2.0) + mod(floor(Mantissa*128.0),128.0);
        rgba[2] = floor(mod(floor(Mantissa*exp2(23.0 -8.0)),exp2(8.0)));
        rgba[3] = floor(exp2(23.0)*mod(Mantissa,exp2(-15.0)));
        ${t}
        rgba = rgba / 255.0; // values need to be normalized to [0,1]
        return rgba;
    }
        `)}}decodeUint8(){let t=Ks.isLittleEndian()?"rgba.rgba=rgba.abgr;":"";return{decode:new L(`
        highp float decode(highp vec4 rgba) {
          rgba = rgba * 255.0; // values need to be de-normalized from [0,1] to [0,255]
          ${t}
          highp float Sign = 1.0 - step(128.0,rgba[0])*2.0;
          highp float Exponent = 2.0 * mod(rgba[0],128.0) + step(128.0,rgba[1]) - 127.0;
          highp float Mantissa = mod(rgba[1],128.0)*65536.0 + rgba[2]*256.0 +rgba[3] + float(0x800000);
          highp float Result =  Sign * exp2(Exponent) * (Mantissa * exp2(-23.0 ));
          return Result;
      }
        `)}}static isLittleEndian(){let t=new ArrayBuffer(4),r=new Uint32Array(t),a=new Uint8Array(t);if(r[0]=3735928559,a[0]===239)return!0;if(a[0]===222)return!1;throw new Error("unknown endianness")}}}),Qb,e2=I(()=>{"use strict";Lt(),xe(),Qb=class extends Fn{constructor(e){super(e)}getFunctions(){return{...this.setFragColor(),...this.getColorAsFloat()}}getCustomTypes(){return{}}setFragColor(){let e=de(this.context.glContext.version);return{setFragColor:new L(`
        void setFragColor(float value) {
            ${e.output} = encode(value);
        }
        `,["encoding.encode"])}}getColorAsFloat(){return{getColorAsFloat:new L(`
        float getColorAsFloat(vec4 color) {
            return decode(color);
        }
        `,["encoding.decode"])}}}}),Yb,t2=I(()=>{"use strict";Lt(),Yb=class lr extends Fn{constructor(t){super(t)}getFunctions(){return{...this.bcastIndex(),...this.bcastMatmulIndex(),...this.offsetToIndices(),...this.indicesToOffset(),...this.incrementIndices()}}getCustomTypes(){return{}}bcastIndex(){let t=this.context.outputTextureLayout.shape.length,r={};return this.context.programInfo.inputNames.forEach((a,l)=>{let u=this.context.inputTextureLayouts[l].unpackedShape;if(u.length<=t){let p=u.length,d=t-p,o=`bcastIndices_${a}`,n="";for(let s=0;s<p;++s)n+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${d+s}]), ${u[s]}.0) );
          `;let i=`
        void ${o} (int bcastedIndices[${t}], out int realIndices[${p}]) {
          ${n}
        }
        `;r[o]=new L(i)}}),r}bcastMatmulIndex(){let t=this.context.outputTextureLayout.shape.length,r={};return this.context.programInfo.inputNames.forEach((a,l)=>{let u=this.context.inputTextureLayouts[l].shape;if(!(u.length<2||u.length>t)){let p=u.length,d=t-p,o=`bcastMatmulIndices_${a}`,n="";for(let s=0;s<p-2;++s)n+=`
          realIndices[${s}] = int( mod(float(bcastedIndices[${d+s}]), ${u[s]}.0) );
          `;let i=`
        void ${o}(int bcastedIndices[${t}], out int realIndices[${p}]) {
          ${n}
          realIndices[${p-1}] = bcastedIndices[${t-1}];
          realIndices[${p-2}] = bcastedIndices[${t-2}];
        }
        `;r[o]=new L(i)}}),r}indicesToOffset(){let t={};return this.context.programInfo.inputNames.forEach((r,a)=>{let l=this.context.inputTextureLayouts[a].shape,u=this.context.inputTextureLayouts[a].strides,p=l.length,d=`indicesToOffset_${r}`;t[d]=new L(lr.indexToOffsetSingle(d,p,u)),d=`indicesToOffset_${r}_T`,t[d]=new L(lr.indexToOffsetSingle(d,p,u.slice().reverse()))}),t}static indexToOffsetSingle(t,r,a){let l="";for(let u=r-1;u>=0;--u)l+=`
        offset += indices[${u}] * ${a[u]};
        `;return`
      int ${t}(int indices[${r}]) {
        int offset = 0;
        ${l}
        return offset;
      }
      `}offsetToIndices(){let t={};return this.context.programInfo.inputNames.forEach((r,a)=>{let l=this.context.inputTextureLayouts[a].shape,u=this.context.inputTextureLayouts[a].strides,p=l.length,d=`offsetToIndices_${r}`;t[d]=new L(lr.offsetToIndicesSingle(d,p,u)),d=`offsetToIndices_${r}_T`,t[d]=new L(lr.offsetToIndicesSingle(d,p,u.slice().reverse()))}),t}static offsetToIndicesSingle(t,r,a){let l=[];for(let u=0;u<r-1;++u)l.push(`
      indices[${u}] = offset / ${a[u]};`),l.push(`
        offset -= indices[${u}] * ${a[u]};`);return l.push(`
      indices[${r-1}] = offset;`),`
      void ${t}(int offset, out int indices[${r}]) {
        ${l.join("")}
      }
      `}incrementIndices(){let t={};return this.context.programInfo.inputNames.forEach((r,a)=>{let l=this.context.inputTextureLayouts[a].shape,u=l.length,p=`incrementIndices_${r}`,d="";for(let n=0;n<u;++n)d+=`
        shape[${n}] = ${l[n]};`;let o=`
        void ${p}(int axis, out int indices[${u}]) {
          int shape[${u}];
          ${d};
          for(int i = ${u} -1 ; i >= 0; --i) {
            if(i > axis) continue;
            indices[i] += 1;
            if(indices[i] < shape[i]) {
              break;
            }
            indices[i] = 0;
          }
        }
        `;t[p]=new L(o)}),t}}}),ey,n2=I(()=>{"use strict";Lt(),ey=class extends Fn{constructor(e){super(e)}getCustomTypes(){return{}}getFunctions(){return{...this.binaryVecFunctions(),...this.copyVec(),...this.setVecItem(),...this.getVecItem()}}binaryVecFunctions(){let e=this.context.outputTextureLayout.shape.length,t={add:"+=",sub:"-=",mul:"*=",div:"/="},r={};for(let a in t){let l=`${a}Vec`,u="";for(let d=0;d<e;++d)u+=`
          dest[${d}] ${t[a]} src[${d}];
          `;let p=`
        void ${l}(int src[${e}], out int dest[${e}]) {
          ${u}
        }
        `;r[l]=new L(p)}return r}copyVec(){let e=this.context.outputTextureLayout.shape.length,t="";for(let a=0;a<e;++a)t+=`
        dest[${a}] = src[${a}];
        `;let r=`
      void copyVec(int src[${e}], out int dest[${e}]) {
        ${t}
      }
      `;return{copyVec:new L(r)}}setVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index =${e} + index;
        if (index == 0)
            m[0] = value;
        `;for(let a=1;a<e-1;++a)t+=`
        else if (index == ${a})
            m[${a}] = value;
            `;t+=`
        else
            m[${e-1}] = value;
        `;let r=`
      void setVecItem(out int m[${e}], int index, int value) {
        ${t}
      }
        `;return{setVecItem:new L(r)}}getVecItem(){let e=this.context.outputTextureLayout.shape.length,t=`
        if(index < 0)
            index = ${e} + index;
        if (index == 0)
            return m[0];
      `;for(let a=1;a<e-1;++a)t+=`
        else if (index == ${a})
            return m[${a}];
      `;t+=`
        else
            return m[${e-1}];
        `;let r=`
      int getVecItem(int m[${e}], int index) {
        ${t}
      }
    `;return{getVecItem:new L(r)}}}}),Xs,r2=I(()=>{"use strict";Qx(),Yx(),e2(),t2(),n2(),Xs={encoding:Jb,fragcolor:Qb,vec:ey,shapeUtils:Yb,coordinates:Zb}}),ty,i2=I(()=>{"use strict";Lt(),Zx(),r2(),xe(),ty=class{constructor(e,t,r,a){this.libs={},this.glslLibRoutineDependencyGraph={},this.context=new jg(e,t,r,a),Object.keys(Xs).forEach(u=>{let p=new Xs[u](this.context);this.libs[u]=p});let l=this.glslLibRoutineDependencyGraph;for(let u in this.libs){let p=this.libs[u].getFunctions();for(let d in p){let o=u+"."+d,n;l[o]?(n=l[o],n.routineBody=p[d].routineBody):(n=new Ns(o,p[d].routineBody),l[o]=n);let i=p[d].dependencies;if(i)for(let s=0;s<i.length;++s)if(l[i[s]])n.addDependency(l[i[s]]);else{let c=new Ns(i[s]);l[i[s]]=c,n.addDependency(c)}}}}preprocess(){let e=this.context.programInfo,t=e.shaderSource;return this.context.programInfo.hasMain||(t=`${t}
      ${_1(this.context.glContext.version,this.context.outputTextureLayout.shape.length)}`),t=Xx(t),`${y1(this.context.glContext.version)}
    ${this.getUniforms(e.inputNames,e.variables)}
    ${this.getImports(t)}
    ${t}`}getImports(e){let t=this.selectGlslLibRoutinesToBeIncluded(e);if(t.length===0)return"";let r="";for(let a=0;a<t.length;++a)if(t[a].routineBody)r+=t[a].routineBody+`
`;else throw new Error(`Missing body for the Glsl Library routine: ${t[a].name}`);return r}selectGlslLibRoutinesToBeIncluded(e){let t=[];return Object.keys(this.glslLibRoutineDependencyGraph).forEach(r=>{let a=r.split(".")[1];e.indexOf(a)!==-1&&t.push(this.glslLibRoutineDependencyGraph[r])}),Lg.returnOrderedNodes(t)}getUniforms(e,t){let r=[];if(e)for(let a of e)r.push(`uniform sampler2D ${a};`);if(t)for(let a of t)r.push(`uniform ${a.type} ${a.name}${a.arrayLength?`[${a.arrayLength}]`:""};`);return r.join(`
`)}}}),ny,o2=I(()=>{"use strict";Ne(),pt(),i2(),xe(),ny=class{constructor(e,t,r){this.profiler=e,this.glContext=t,this.textureLayoutStrategy=r,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r){this.profiler.event("op",`ProgramManager.run ${e.programInfo.name??"unknown kernel"}`,()=>{let a=this.glContext.gl,l=e.program;a.useProgram(l);try{this.bindOutput(r),this.attributesBound||this.bindAttributes(e.attribLocations),this.bindUniforms(e.uniformLocations,e.programInfo.variables??[],t)}catch(u){throw Te.error("ProgramManager",e.programInfo.shaderSource),u}this.profiler.event("backend","GlContext.draw()",()=>{this.glContext.draw()})},this.glContext)}dispose(){this.vertexShader&&this.glContext.deleteShader(this.vertexShader),this.repo.forEach(e=>this.glContext.deleteProgram(e.program))}build(e,t,r){return this.profiler.event("backend","ProgramManager.build",()=>{let a=new ty(this.glContext,e,t,r),l=a.preprocess(),u=this.compile(l);return{programInfo:e,program:u,uniformLocations:this.getUniformLocations(u,a.context.programInfo.inputNames,a.context.programInfo.variables),attribLocations:this.getAttribLocations(u)}})}compile(e){if(!this.vertexShader){Te.verbose("ProrgramManager","Compiling and caching Vertex shader for the first time");let a=b1(this.glContext.version);this.vertexShader=this.glContext.compileShader(a,this.glContext.gl.VERTEX_SHADER)}Z.debug&&Te.verbose("ProrgramManager",`FragShader:
${e}
`);let t=this.glContext.compileShader(e,this.glContext.gl.FRAGMENT_SHADER),r=this.glContext.createProgram(this.vertexShader,t);return this.glContext.deleteShader(t),r}bindOutput(e){let t=e.width,r=e.height;Te.verbose("ProrgramManager",`Binding output texture to Framebuffer: w/h=${t}/${r}, shape=${e.shape}, type=${e.tensor.type}`),this.glContext.attachFramebuffer(e.texture,t,r)}bindAttributes(e){let t=e.position,r=e.textureCoord;this.glContext.setVertexAttributes(t,r),this.attributesBound=!0}bindUniforms(e,t,r){var u;let a=this.glContext.gl,l=0;for(let{name:p,type:d,location:o,arrayLength:n}of e){let i=(u=t.find(s=>s.name===p))==null?void 0:u.data;if(d!=="sampler2D"&&!i)throw new Error(`variable '${p}' does not have data defined in program info`);switch(d){case"sampler2D":this.bindTexture(r[l],o,l),l++;break;case"float":n?a.uniform1fv(o,i):a.uniform1f(o,i);break;case"int":n?a.uniform1iv(o,i):a.uniform1i(o,i);break;default:throw new Error(`Uniform not implemented: ${d}`)}}}bindTexture(e,t,r){this.glContext.bindTextureToUniform(e.texture,r,t)}getAttribLocations(e){return{position:this.getAttribLocation(e,"position"),textureCoord:this.getAttribLocation(e,"textureCoord")}}getUniformLocations(e,t,r){let a=[];if(t)for(let l of t)a.push({name:l,type:"sampler2D",location:this.getUniformLocation(e,l)});if(r)for(let l of r)a.push({...l,location:this.getUniformLocation(e,l.name)});return a}getUniformLocation(e,t){let r=this.glContext.gl.getUniformLocation(e,t);if(r===null)throw new Error(`Uniform ${t} not found.`);return r}getAttribLocation(e,t){return this.glContext.gl.getAttribLocation(e,t)}}}),ry,s2=I(()=>{"use strict";pt(),ii(),ry=class{constructor(e,t,r,a){this.glContext=e,this.layoutStrategy=t,this.profiler=r,this.config=a,this.pendingRead=new Map,a.reuseTextures&&(this.inUseTextures=new Map,this.idleTextures=new Map,this.textureLookup=new Map)}createTextureFromLayout(e,t,r,a){let l=this.toEncoderType(e),u=this.glContext.getEncoder(l,t.channels||1,a);if(t.isPacked&&a===1)throw new Error("not implemented");let p=t.width,d=t.height,o,n;if(this.config.reuseTextures){o=`${p}x${d}_${u.format}_${u.internalFormat}_${u.textureType}`,n=this.inUseTextures.get(o),n||(n=[],this.inUseTextures.set(o,n));let s=this.idleTextures.get(o);if(s&&s.length>0){let c=s.pop();return n.push(c),a===1&&this.glContext.updateTexture(c,p,d,u,this.toTextureData(e,r)),c}}Te.verbose("TextureManager",`Creating new texture of size ${t.width}x${t.height}`);let i=this.glContext.allocateTexture(p,d,u,this.toTextureData(e,r));return this.config.reuseTextures&&(n.push(i),this.textureLookup.set(i,o)),i}readTexture(e,t,r){return r||(r=1),this.profiler.event("backend","TextureManager.readTexture",()=>{let a=e.shape.reduce((u,p)=>u*p)*r,l=this.glContext.readTexture(e.texture,e.width,e.height,a,this.toEncoderType(t),r);return this.toTensorData(t,l)})}async readTextureAsync(e,t,r){let a=e.tensor.dataId;if(r||(r=1),this.pendingRead.has(a)){let l=this.pendingRead.get(a);return new Promise(u=>l==null?void 0:l.push(u))}return this.profiler.event("backend","TextureManager.readTextureAsync",async()=>{this.pendingRead.set(a,[]);let l=e.shape.reduce((o,n)=>o*n)*r;await this.glContext.createAndWaitForFence();let u=this.glContext.readTexture(e.texture,e.width,e.height,l,this.toEncoderType(t),r),p=this.toTensorData(t,u),d=this.pendingRead.get(a);return this.pendingRead.delete(a),d==null||d.forEach(o=>o(p)),p})}readUint8TextureAsFloat(e){return this.profiler.event("backend","TextureManager.readUint8TextureAsFloat",()=>{let t=e.shape.reduce((a,l)=>a*l),r=this.glContext.readTexture(e.texture,e.width,e.height,t*4,"byte",4);return new Float32Array(r.buffer,r.byteOffset,t)})}releaseTexture(e,t){let r;if(this.config.reuseTextures&&(r=this.textureLookup.get(e.texture),r)){t&&this.textureLookup.delete(r);let a=this.inUseTextures.get(r);if(a){let l=a.indexOf(e.texture);if(l!==-1){a.splice(l,1);let u=this.idleTextures.get(r);u||(u=[],this.idleTextures.set(r,u)),u.push(e.texture)}}}(!r||t)&&(Te.verbose("TextureManager",`Deleting texture of size ${e.width}x${e.height}`),this.glContext.deleteTexture(e.texture))}toTensorData(e,t){switch(e){case"int16":return t instanceof Int16Array?t:Int16Array.from(t);case"int32":return t instanceof Int32Array?t:Int32Array.from(t);case"int8":return t instanceof Int8Array?t:Int8Array.from(t);case"uint16":return t instanceof Uint16Array?t:Uint16Array.from(t);case"uint32":return t instanceof Uint32Array?t:Uint32Array.from(t);case"uint8":case"bool":return t instanceof Uint8Array?t:Uint8Array.from(t);case"float32":return t instanceof Float32Array?t:Float32Array.from(t);case"float64":return t instanceof Float64Array?t:Float64Array.from(t);default:throw new Error(`TensorData type ${e} is not supported`)}}toTextureData(e,t){if(t)return t instanceof Float32Array?t:new Float32Array(t)}toEncoderType(e){return"float"}clearActiveTextures(){this.glContext.clearActiveTextures()}}}),iy,a2=I(()=>{"use strict";pt(),yv(),N1(),Kx(),o2(),Xb(),s2(),iy=class{constructor(e,t){this.backend=e,this.context=t,this.layoutStrategy=new Kb(e.glContext.maxTextureSize),this.programManager=new ny(this.context.profiler,e.glContext,this.layoutStrategy),this.textureManager=new ry(e.glContext,this.layoutStrategy,this.context.profiler,{reuseTextures:e.textureCacheMode==="full"}),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache=new Map,this.pack=e.pack,this.pack2unpackMap=new Map,this.unpack2packMap=new Map}createInferenceHandler(){return new Bg(this)}onGraphInitialized(e){let t=e.getValues().filter(r=>r.from===-1&&r.tensor).map(r=>r.tensor.dataId);this.initializers=new Set(t)}isInitializer(e){return this.initializers?this.initializers.has(e):!1}addInitializer(e){this.initializers.add(e)}getTextureData(e,t){return t?this.packedTextureDataCache.get(e):this.unpackedTextureDataCache.get(e)}setTextureData(e,t,r=!1){Te.verbose("WebGLSessionHandler","Storing Texture data in cache"),r?this.packedTextureDataCache.set(e,t):this.unpackedTextureDataCache.set(e,t)}dispose(){this.programManager.dispose(),this.textureManager.clearActiveTextures(),this.packedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.packedTextureDataCache=new Map,this.unpackedTextureDataCache.forEach(e=>this.textureManager.releaseTexture(e,!0)),this.unpackedTextureDataCache=new Map}resolve(e,t,r){let a=mv(e,t,Hb);return{impl:a.opImpl,context:a.opInit?a.opInit(e,r):e}}}});function u2(e){let t=0;for(;t<e.length&&e[t]();++t);return t-1}var Zs,l2=I(()=>{"use strict";Ne(),ii(),ii(),Tt(),Zs=class{constructor(e,t){this.frameBufferBound=!1,this.itemsToPoll=[],this.gl=e,this.version=t,this.getExtensions(),this.vertexbuffer=this.createVertexbuffer(),this.framebuffer=this.createFramebuffer(),this.queryVitalParameters()}allocateTexture(e,t,r,a){let l=this.gl,u=l.createTexture();l.bindTexture(l.TEXTURE_2D,u),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MAG_FILTER,l.NEAREST),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE);let p=a?r.encode(a,e*t):null;return l.texImage2D(l.TEXTURE_2D,0,r.internalFormat,e,t,0,r.format,r.textureType,p),this.checkError(),u}updateTexture(e,t,r,a,l){let u=this.gl;u.bindTexture(u.TEXTURE_2D,e);let p=a.encode(l,t*r);u.texSubImage2D(u.TEXTURE_2D,0,0,0,t,r,a.format,a.textureType,p),this.checkError()}attachFramebuffer(e,t,r){let a=this.gl;a.bindTexture(a.TEXTURE_2D,e),a.bindFramebuffer(a.FRAMEBUFFER,this.framebuffer),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,e,0),this.checkError(),a.viewport(0,0,t,r),a.scissor(0,0,t,r)}readTexture(e,t,r,a,l,u){let p=this.gl;u||(u=1),this.frameBufferBound||this.attachFramebuffer(e,t,r);let d=this.getEncoder(l,u),o=d.allocate(t*r);return p.bindTexture(p.TEXTURE_2D,e),p.framebufferTexture2D(p.FRAMEBUFFER,p.COLOR_ATTACHMENT0,p.TEXTURE_2D,e,0),p.readPixels(0,0,t,r,p.RGBA,d.textureType,o),this.checkError(),d.decode(o,a)}isFramebufferReady(){return!0}getActiveTexture(){let e=this.gl;return`TEXTURE${e.getParameter(this.gl.ACTIVE_TEXTURE)-e.TEXTURE0}`}getTextureBinding(){return this.gl.getParameter(this.gl.TEXTURE_BINDING_2D)}getFramebufferBinding(){return this.gl.getParameter(this.gl.FRAMEBUFFER_BINDING)}setVertexAttributes(e,t){let r=this.gl;r.vertexAttribPointer(e,3,r.FLOAT,!1,20,0),r.enableVertexAttribArray(e),t!==-1&&(r.vertexAttribPointer(t,2,r.FLOAT,!1,20,12),r.enableVertexAttribArray(t)),this.checkError()}createProgram(e,t){let r=this.gl,a=r.createProgram();return r.attachShader(a,e),r.attachShader(a,t),r.linkProgram(a),a}compileShader(e,t){let r=this.gl,a=r.createShader(t);if(!a)throw new Error(`createShader() returned null with type ${t}`);if(r.shaderSource(a,e),r.compileShader(a),r.getShaderParameter(a,r.COMPILE_STATUS)===!1)throw new Error(`Failed to compile shader: ${r.getShaderInfoLog(a)}
Shader source:
${e}`);return a}deleteShader(e){this.gl.deleteShader(e)}bindTextureToUniform(e,t,r){let a=this.gl;a.activeTexture(a.TEXTURE0+t),this.checkError(),a.bindTexture(a.TEXTURE_2D,e),this.checkError(),a.uniform1i(r,t),this.checkError()}draw(){this.gl.drawArrays(this.gl.TRIANGLE_STRIP,0,4),this.checkError()}checkError(){if(Z.debug){let e=this.gl,t=e.getError(),r="";switch(t){case e.NO_ERROR:return;case e.INVALID_ENUM:r="INVALID_ENUM";break;case e.INVALID_VALUE:r="INVALID_VALUE";break;case e.INVALID_OPERATION:r="INVALID_OPERATION";break;case e.INVALID_FRAMEBUFFER_OPERATION:r="INVALID_FRAMEBUFFER_OPERATION";break;case e.OUT_OF_MEMORY:r="OUT_OF_MEMORY";break;case e.CONTEXT_LOST_WEBGL:r="CONTEXT_LOST_WEBGL";break;default:r=`Unknown WebGL Error: ${t.toString(16)}`}throw new Error(r)}}deleteTexture(e){this.gl.deleteTexture(e)}deleteProgram(e){this.gl.deleteProgram(e)}getEncoder(e,t,r=0){if(this.version===2)return new Ng(this.gl,t);switch(e){case"float":return r===1||this.isRenderFloat32Supported?new Ds(this.gl,t):new Ds(this.gl,t,this.textureHalfFloatExtension.HALF_FLOAT_OES);case"int":throw new Error("not implemented");case"byte":return new Cg(this.gl,t);default:throw new Error(`Invalid dataType: ${e}`)}}clearActiveTextures(){let e=this.gl;for(let t=0;t<this.maxTextureImageUnits;++t)e.activeTexture(e.TEXTURE0+t),e.bindTexture(e.TEXTURE_2D,null)}dispose(){if(this.disposed)return;let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(this.framebuffer),e.bindBuffer(e.ARRAY_BUFFER,null),e.deleteBuffer(this.vertexbuffer),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null),e.finish(),this.disposed=!0}createDefaultGeometry(){return new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0])}createVertexbuffer(){let e=this.gl,t=e.createBuffer();if(!t)throw new Error("createBuffer() returned null");let r=this.createDefaultGeometry();return e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW),this.checkError(),t}createFramebuffer(){let e=this.gl.createFramebuffer();if(!e)throw new Error("createFramebuffer returned null");return e}queryVitalParameters(){let e=this.gl;if(this.isFloatTextureAttachableToFrameBuffer=this.checkFloatTextureAttachableToFrameBuffer(),this.isRenderFloat32Supported=this.checkRenderFloat32(),this.isFloat32DownloadSupported=this.checkFloat32Download(),this.version===1&&!this.textureHalfFloatExtension&&!this.isRenderFloat32Supported)throw new Error("both float32 and float16 TextureType are not supported");this.isBlendSupported=!this.isRenderFloat32Supported||this.checkFloat32Blend(),this.maxTextureSize=e.getParameter(e.MAX_TEXTURE_SIZE),this.maxTextureImageUnits=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),this.version}getExtensions(){this.version===2?(this.colorBufferFloatExtension=this.gl.getExtension("EXT_color_buffer_float"),this.disjointTimerQueryWebgl2Extension=this.gl.getExtension("EXT_disjoint_timer_query_webgl2")):(this.textureFloatExtension=this.gl.getExtension("OES_texture_float"),this.textureHalfFloatExtension=this.gl.getExtension("OES_texture_half_float"))}checkFloatTextureAttachableToFrameBuffer(){let e=this.gl,t=e.createTexture();e.bindTexture(e.TEXTURE_2D,t);let r=this.version===2?e.RGBA32F:e.RGBA;e.texImage2D(e.TEXTURE_2D,0,r,1,1,0,e.RGBA,e.FLOAT,null);let a=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,a),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0);let l=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;return e.bindTexture(e.TEXTURE_2D,null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteTexture(t),e.deleteFramebuffer(a),l}checkRenderFloat32(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension)return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Download(){if(this.version===2){if(!this.colorBufferFloatExtension)return!1}else if(!this.textureFloatExtension||!this.gl.getExtension("WEBGL_color_buffer_float"))return!1;return this.isFloatTextureAttachableToFrameBuffer}checkFloat32Blend(){let e=this.gl,t,r,a,l,u;try{t=e.createTexture(),r=e.createFramebuffer(),e.bindTexture(e.TEXTURE_2D,t);let p=this.version===2?e.RGBA32F:e.RGBA;return e.texImage2D(e.TEXTURE_2D,0,p,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0),e.enable(e.BLEND),a=e.createShader(e.VERTEX_SHADER),!a||(e.shaderSource(a,"void main(){}"),e.compileShader(a),l=e.createShader(e.FRAGMENT_SHADER),!l)||(e.shaderSource(l,"precision highp float;void main(){gl_FragColor=vec4(0.5);}"),e.compileShader(l),u=e.createProgram(),!u)?!1:(e.attachShader(u,a),e.attachShader(u,l),e.linkProgram(u),e.useProgram(u),e.drawArrays(e.POINTS,0,1),e.getError()===e.NO_ERROR)}finally{e.disable(e.BLEND),u&&e.deleteProgram(u),a&&e.deleteShader(a),l&&e.deleteShader(l),r&&(e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(r)),t&&(e.bindTexture(e.TEXTURE_2D,null),e.deleteTexture(t))}}beginTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension,r=e.createQuery();return e.beginQuery(t.TIME_ELAPSED_EXT,r),r}else throw new Error("WebGL1 profiling currently not supported.")}endTimer(){if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let e=this.gl,t=this.disjointTimerQueryWebgl2Extension;e.endQuery(t.TIME_ELAPSED_EXT);return}else throw new Error("WebGL1 profiling currently not supported")}isTimerResultAvailable(e){let t=!1,r=!1;if(this.version===2&&this.disjointTimerQueryWebgl2Extension){let a=this.gl,l=this.disjointTimerQueryWebgl2Extension;t=a.getQueryParameter(e,a.QUERY_RESULT_AVAILABLE),r=a.getParameter(l.GPU_DISJOINT_EXT)}else throw new Error("WebGL1 profiling currently not supported");return t&&!r}getTimerResult(e){let t=0;if(this.version===2){let r=this.gl;t=r.getQueryParameter(e,r.QUERY_RESULT),r.deleteQuery(e)}else throw new Error("WebGL1 profiling currently not supported");return t/1e6}async waitForQueryAndGetTime(e){return await gu(()=>this.isTimerResultAvailable(e)),this.getTimerResult(e)}async createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,r=e,a=r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE,0);return e.flush(),a===null?t=()=>!0:t=()=>{let l=r.clientWaitSync(a,0,0);return l===r.ALREADY_SIGNALED||l===r.CONDITION_SATISFIED},{query:a,isFencePassed:t}}async pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=u2(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:r}=this.itemsToPoll[t];r()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}async addItemToPoll(e,t){this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),!(this.itemsToPoll.length>1)&&await gu(()=>(this.pollItems(),this.itemsToPoll.length===0))}}});function oy(e){let t;if((!e||e==="webgl2")&&"webgl2"in un?t=un.webgl2:(!e||e==="webgl")&&"webgl"in un&&(t=un.webgl),!t)try{let a=p2();t=yd(a,e)}catch{let a=d2();t=yd(a,e)}e=e||t.version===1?"webgl":"webgl2";let r=t.gl;return un[e]=t,r.isContextLost()?(delete un[e],oy(e)):(r.disable(r.DEPTH_TEST),r.disable(r.STENCIL_TEST),r.disable(r.BLEND),r.disable(r.DITHER),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SAMPLE_COVERAGE),r.enable(r.SCISSOR_TEST),r.enable(r.CULL_FACE),r.cullFace(r.BACK),t)}function yd(e,t){let r={alpha:!1,depth:!1,antialias:!1,stencil:!1,preserveDrawingBuffer:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:!1},a,l=r;if((!t||t==="webgl2")&&(a=e.getContext("webgl2",l),a))try{return new Zs(a,2)}catch(u){Te.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl2'. Error: ${u}`)}if((!t||t==="webgl")&&(a=e.getContext("webgl",l)||e.getContext("experimental-webgl",l),a))try{return new Zs(a,1)}catch(u){Te.warning("GlContextFactory",`failed to create WebGLContext using contextId 'webgl' or 'experimental-webgl'. Error: ${u}`)}throw new Error("WebGL is not supported")}function d2(){if(typeof document>"u")throw new TypeError("failed to create canvas: document is not supported");let e=document.createElement("canvas");return e.width=1,e.height=1,e}function p2(){if(typeof OffscreenCanvas>"u")throw new TypeError("failed to create offscreen canvas: OffscreenCanvas is not supported");return new OffscreenCanvas(1,1)}var un,c2=I(()=>{"use strict";pt(),l2(),un={}}),sy,h2=I(()=>{"use strict";Ne(),pt(),a2(),c2(),sy=class{get contextId(){return Z.webgl.contextId}set contextId(e){Z.webgl.contextId=e}get matmulMaxBatchSize(){return Z.webgl.matmulMaxBatchSize}set matmulMaxBatchSize(e){Z.webgl.matmulMaxBatchSize=e}get textureCacheMode(){return Z.webgl.textureCacheMode}set textureCacheMode(e){Z.webgl.textureCacheMode=e}get pack(){return Z.webgl.pack}set pack(e){Z.webgl.pack=e}get async(){return Z.webgl.async}set async(e){Z.webgl.async=e}initialize(){try{return this.glContext=oy(this.contextId),typeof this.matmulMaxBatchSize!="number"&&(this.matmulMaxBatchSize=16),typeof this.textureCacheMode!="string"&&(this.textureCacheMode="full"),typeof this.pack!="boolean"&&(this.pack=!1),typeof this.async!="boolean"&&(this.async=!1),Te.setWithEnv(Z),Z.webgl.context||Object.defineProperty(Z.webgl,"context",{value:this.glContext.gl}),Te.verbose("WebGLBackend",`Created WebGLContext: ${typeof this.glContext} with matmulMaxBatchSize: ${this.matmulMaxBatchSize}; textureCacheMode: ${this.textureCacheMode}; pack: ${this.pack}; async: ${this.async}.`),!0}catch(e){return Te.warning("WebGLBackend",`Unable to initialize WebGLBackend. ${e}`),!1}}createSessionHandler(e){return new iy(this,e)}dispose(){this.glContext.dispose()}}});async function ay(e){if(e){let t=typeof e=="string"?[e]:e;for(let r of t){let a=Ea.get(r);if(a)return a;let l=await f2(r);if(l)return l}}else return ay(["webgl"]);throw new Error("no available backend to use")}async function f2(e){let t=uy;if(typeof t[e]<"u"&&g2(t[e])){let r=t[e],a=r.initialize();if(typeof a=="object"&&"then"in a&&(a=await a),a)return Ea.set(e,r),r}}function g2(e){let t=e;return"initialize"in t&&typeof t.initialize=="function"&&"createSessionHandler"in t&&typeof t.createSessionHandler=="function"&&"dispose"in t&&typeof t.dispose=="function"}var Ea,uy,m2=I(()=>{"use strict";h2(),Ea=new Map,uy={webgl:new sy}}),_d,ly,b2=I(()=>{"use strict";pt(),_d=class{constructor(e,t){this.op=e,this.node=t}},ly=class{constructor(e,t,r){this.graph=e,this.profiler=r,this.initialize(t)}initialize(e){this.profiler.event("session","ExecutionPlan.initialize",()=>{let t=this.graph.getNodes();if(t.length!==e.length)throw new Error("The size of nodes and OPs do not match.");this._ops=e.map((r,a)=>new _d(r,t[a])),this.reset(),this._starter=[],this._ops.forEach((r,a)=>{let l=!0;for(let u of r.node.inputs)if(!this._values[u]&&this.graph.getInputIndices().indexOf(u)===-1){l=!1;break}l&&this._starter.push(a)})})}reset(){this._values=this.graph.getValues().map(e=>e.tensor)}async execute(e,t){return this.profiler.event("session","ExecutionPlan.execute",async()=>{this.reset();let r=e.createInferenceHandler(),a=this.graph.getInputIndices();if(t.length!==a.length)throw new Error(`number of input tensors don't match the number of inputs to the model: actual: ${t.length} expected: ${a.length}`);t.forEach((n,i)=>{let s=a[i];this._values[s]=n});let l=this._starter.slice(0),u=this.graph.getValues(),p=this.graph.getNodes(),d=0;for(;d<l.length;){let n=l[d++],i=this._ops[n],s=i.node.inputs.map(g=>this._values[g]);if(s.indexOf(void 0)!==-1)throw new Error(`unresolved input detected: op: ${i.node}`);let c=s;Te.verbose("ExecPlan",`Running op:${i.node.name} (${c.map((g,y)=>`'${i.node.inputs[y]}': ${g.type}[${g.dims.join(",")}]`).join(", ")})`);let h=await this.profiler.event("node",i.node.name,async()=>i.op.impl(r,c,i.op.context));if(h.length!==i.node.outputs.length)throw new Error("the size of output does not match model definition.");h.forEach((g,y)=>{let b=i.node.outputs[y];if(this._values[b])throw new Error(`output [${b}] already has value: op:${i.node.name}`);this._values[b]=g});let f=new Set;h.forEach((g,y)=>{let b=i.node.outputs[y];for(let m of u[b].to){let _=p[m],v=!0;for(let x of _.inputs)if(!this._values[x]){v=!1;break}v&&f.add(m)}}),l.push(...f)}let o=[];for(let n=0;n<this.graph.getOutputIndices().length;n++){let i=this.graph.getOutputIndices()[n],s=this._values[i];if(s===void 0)throw new Error(`required output [${i}] does not have value`);i===0?await s.getData():s.data,o.push(s)}return Te.verbose("ExecPlan","disposing of inferenceHandler"),r.dispose(),o})}}}),se,Js,y2=I(()=>{"use strict";yi(),se=ee(Er()),Bn(),ge(),Js=class dr{constructor(t){if(this._attributes=new Map,t!=null){for(let r of t)r instanceof se.onnx.AttributeProto?this._attributes.set(r.name,[dr.getValue(r),dr.getType(r)]):r instanceof Ss.Attribute&&this._attributes.set(r.name(),[dr.getValue(r),dr.getType(r)]);if(this._attributes.size<t.length)throw new Error("duplicated attribute names")}}set(t,r,a){this._attributes.set(t,[a,r])}delete(t){this._attributes.delete(t)}getFloat(t,r){return this.get(t,"float",r)}getInt(t,r){return this.get(t,"int",r)}getString(t,r){return this.get(t,"string",r)}getTensor(t,r){return this.get(t,"tensor",r)}getFloats(t,r){return this.get(t,"floats",r)}getInts(t,r){return this.get(t,"ints",r)}getStrings(t,r){return this.get(t,"strings",r)}getTensors(t,r){return this.get(t,"tensors",r)}get(t,r,a){let l=this._attributes.get(t);if(l===void 0){if(a!==void 0)return a;throw new Error(`required attribute not found: ${t}`)}if(l[1]!==r)throw new Error(`type mismatch: expected ${r} but got ${l[1]}`);return l[0]}static getType(t){let r=t instanceof se.onnx.AttributeProto?t.type:t.type();switch(r){case se.onnx.AttributeProto.AttributeType.FLOAT:return"float";case se.onnx.AttributeProto.AttributeType.INT:return"int";case se.onnx.AttributeProto.AttributeType.STRING:return"string";case se.onnx.AttributeProto.AttributeType.TENSOR:return"tensor";case se.onnx.AttributeProto.AttributeType.FLOATS:return"floats";case se.onnx.AttributeProto.AttributeType.INTS:return"ints";case se.onnx.AttributeProto.AttributeType.STRINGS:return"strings";case se.onnx.AttributeProto.AttributeType.TENSORS:return"tensors";default:throw new Error(`attribute type is not supported yet: ${se.onnx.AttributeProto.AttributeType[r]}`)}}static getValue(t){let r=t instanceof se.onnx.AttributeProto?t.type:t.type();if(r===se.onnx.AttributeProto.AttributeType.GRAPH||r===se.onnx.AttributeProto.AttributeType.GRAPHS)throw new Error("graph attribute is not supported yet");let a=this.getValueNoCheck(t);if(r===se.onnx.AttributeProto.AttributeType.INT&&mt.isLong(a))return mt.longToNumber(a);if(r===se.onnx.AttributeProto.AttributeType.INTS){let l=a,u=new Array(l.length);for(let p=0;p<l.length;p++){let d=l[p];u[p]=mt.longToNumber(d)}return u}if(r===se.onnx.AttributeProto.AttributeType.TENSOR)return t instanceof se.onnx.AttributeProto?We.fromProto(a):We.fromOrtTensor(a);if(r===se.onnx.AttributeProto.AttributeType.TENSORS){if(t instanceof se.onnx.AttributeProto)return a.map(l=>We.fromProto(l));if(t instanceof Ss.Attribute)return a.map(l=>We.fromOrtTensor(l))}return r===se.onnx.AttributeProto.AttributeType.STRING&&t instanceof se.onnx.AttributeProto?Os(a):r===se.onnx.AttributeProto.AttributeType.STRINGS&&t instanceof se.onnx.AttributeProto?a.map(Os):a}static getValueNoCheck(t){return t instanceof se.onnx.AttributeProto?this.getValueNoCheckFromOnnxFormat(t):this.getValueNoCheckFromOrtFormat(t)}static getValueNoCheckFromOnnxFormat(t){switch(t.type){case se.onnx.AttributeProto.AttributeType.FLOAT:return t.f;case se.onnx.AttributeProto.AttributeType.INT:return t.i;case se.onnx.AttributeProto.AttributeType.STRING:return t.s;case se.onnx.AttributeProto.AttributeType.TENSOR:return t.t;case se.onnx.AttributeProto.AttributeType.GRAPH:return t.g;case se.onnx.AttributeProto.AttributeType.FLOATS:return t.floats;case se.onnx.AttributeProto.AttributeType.INTS:return t.ints;case se.onnx.AttributeProto.AttributeType.STRINGS:return t.strings;case se.onnx.AttributeProto.AttributeType.TENSORS:return t.tensors;case se.onnx.AttributeProto.AttributeType.GRAPHS:return t.graphs;default:throw new Error(`unsupported attribute type: ${se.onnx.AttributeProto.AttributeType[t.type]}`)}}static getValueNoCheckFromOrtFormat(t){switch(t.type()){case lt.AttributeType.FLOAT:return t.f();case lt.AttributeType.INT:return t.i();case lt.AttributeType.STRING:return t.s();case lt.AttributeType.TENSOR:return t.t();case lt.AttributeType.GRAPH:return t.g();case lt.AttributeType.FLOATS:return t.floatsArray();case lt.AttributeType.INTS:{let r=[];for(let a=0;a<t.intsLength();a++)r.push(t.ints(a));return r}case lt.AttributeType.STRINGS:{let r=[];for(let a=0;a<t.stringsLength();a++)r.push(t.strings(a));return r}case lt.AttributeType.TENSORS:{let r=[];for(let a=0;a<t.tensorsLength();a++)r.push(t.tensors(a));return r}default:throw new Error(`unsupported attribute type: ${lt.AttributeType[t.type()]}`)}}}}),io,Qs,wt,oo,wd,_2=I(()=>{"use strict";y2(),yi(),io=ee(Er()),Bn(),ge(),Qs={from:(e,t)=>new wd(e,t)},wt=class{constructor(e){this._from=void 0,this._to=[],this.tensor=void 0,this.type=void 0,e&&(this.type=Ge.tensorValueTypeFromProto(e.type.tensorType))}get from(){return this._from}get to(){return this._to}},oo=class{constructor(e,t){e instanceof io.onnx.NodeProto?(this.name=e.name,this.opType=e.opType,this.attributes=new Js(e.attribute)):e instanceof wg.Node&&(this.name=t??e.name(),this.opType=e.opType(),this.attributes=new Js(Ge.tensorAttributesFromORTFormat(e))),this.inputs=[],this.outputs=[],this.executeNode=!0}},wd=class{constructor(e,t){if(!e)throw new TypeError("graph is empty");this.buildGraph(e),this.transformGraph(t),this.checkIsAcyclic()}getInputIndices(){return this._allInputIndices}getInputNames(){return this._allInputNames}getOutputIndices(){return this._allOutputIndices}getOutputNames(){return this._allOutputNames}getValues(){return this._allData}getNodes(){return this._nodes}buildGraph(e){if(e instanceof io.onnx.GraphProto)this.buildGraphFromOnnxFormat(e);else if(e instanceof yg.Graph)this.buildGraphFromOrtFormat(e);else throw new TypeError("Graph type is not supported.")}buildGraphFromOnnxFormat(e){let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let r=new Map;if(!e.input)throw new Error("missing information in graph: input");let a=[];for(let l of e.input){if(t.has(l.name))throw new Error(`duplicated input name: ${l.name}`);let u=this._allData.push(new wt(l))-1;t.set(l.name,u),a.push(l.name)}if(!e.initializer)throw new Error("missing information in graph: initializer");for(let l of e.initializer){let u=t.get(l.name);if(u===void 0){let p=new wt;p.type={shape:{dims:Ge.tensorDimsFromProto(l.dims)},tensorType:Ge.tensorDataTypeFromProto(l.dataType)},u=this._allData.push(p)-1,t.set(l.name,u)}this._allData[u]._from=-1,this._allData[u].tensor=We.fromProto(l)}for(let l=0;l<this._allData.length;l++)this._allData[l].tensor||(this._allInputIndices.push(l),this._allInputNames.push(a[l]));if(!e.output)throw new Error("missing information in graph: output");for(let l of e.output){if(t.has(l.name))throw new Error(`duplicated output name: ${l.name}`);let u=this._allData.push(new wt(l))-1;t.set(l.name,u),this._allOutputIndices.push(u),this._allOutputNames.push(l.name)}if(!e.node)throw new Error("missing information in graph: node");for(let l of e.node){if(!l.name)for(let p=0;;p++){let d=`unnamed_${l.opType}_${p}`;if(!r.has(d)){l.name=d;break}}if(r.has(l.name))throw new Error(`duplicated node name: ${l.name}`);let u=this._nodes.push(new oo(l))-1;r.set(l.name,u)}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],p=e.node[l];if(!p.output)throw new Error(`missing output for node: ${p.name}`);for(let d of p.output){let o=t.get(d);if(typeof o>"u"&&(o=this._allData.push(new wt)-1,t.set(d,o)),u.outputs.push(o),this._allData[o]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${o}`);if(this._allData[o]._from=l,p.opType==="Constant"){if(!p.attribute||p.attribute.length!==1||!p.attribute[0].t)throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(!p.output||p.output.length!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");u.outputs.pop(),u.executeNode=!1,this._allData[o]._from=-1,this._allData[o].tensor=We.fromProto(p.attribute[0].t)}}}for(let l=0;l<this._nodes.length;l++){let u=this._nodes[l],p=e.node[l];if(!p.input)throw new Error(`missing input for node: ${p.name}`);for(let d of p.input){let o=t.get(d);if(typeof o>"u"){if(d===""&&(p.input.length===3||p.input.length===4)&&p.opType==="Resize")continue;throw new Error(`unrecognized input '${d}' for node: ${p.name}`)}u.inputs.push(o),this._allData[o]._to.push(l)}}return!0}buildGraphFromOrtFormat(e){var l,u,p;let t=new Map;this._allData=[],this._allInputIndices=[],this._allInputNames=[],this._allOutputIndices=[],this._allOutputNames=[],this._nodes=[];let r=new Map,a=[];for(let d=0;d<e.inputsLength();d++){let o=e.inputs(d);if(t.has(o))throw new Error(`duplicated input name: ${o}`);for(let n=0;n<e.nodeArgsLength();n++)if(((l=e.nodeArgs(n))==null?void 0:l.name())===o){let i=new wt;if(((p=(u=e.nodeArgs(n))==null?void 0:u.type())==null?void 0:p.valueType())!==xg.TypeInfoValue.tensor_type)throw new Error("Unexpected value type for the nodeArg.");let s=e.nodeArgs(n).type().value(new vg.TensorTypeAndShape),c=Ge.tensorDataTypeFromProto(s.elemType()),h=s.shape(),f=[];for(let y=0;y<h.dimLength();y++)f.push(mt.longToNumber(h.dim(y).value().dimValue()));i.type={shape:{dims:f},tensorType:c};let g=this._allData.push(i)-1;t.set(o,g),a.push(o)}}for(let d=0;d<e.initializersLength();d++){let o=e.initializers(d),n=t.get(o.name());if(n===void 0){let i=new wt,s=Ge.tensorDimsFromORTFormat(o),c=Ge.tensorDataTypeFromProto(o.dataType());i.type={shape:{dims:s},tensorType:c},n=this._allData.push(i)-1,t.set(o.name(),n)}this._allData[n]._from=-1,this._allData[n].tensor=We.fromOrtTensor(o)}for(let d=0;d<this._allData.length;d++)this._allData[d].tensor||(this._allInputIndices.push(d),this._allInputNames.push(a[d]));for(let d=0;d<e.outputsLength();d++){let o=e.outputs(d);if(t.has(o))throw new Error(`duplicated output name: ${o}`);let n=this._allData.push(new wt)-1;t.set(o,n),this._allOutputIndices.push(n),this._allOutputNames.push(o)}if(!e.nodes)throw new Error("missing information in graph: node");for(let d=0;d<e.nodesLength();d++){let o=e.nodes(d),n=o.name();if(!n)for(let s=0;n=`unnamed_${o.opType()}_${s}`,!!r.has(n);s++);if(r.has(n))throw new Error(`duplicated node name: ${n}`);let i=this._nodes.push(new oo(o,n))-1;r.set(n,i)}for(let d=0;d<this._nodes.length;d++){let o=this._nodes[d],n=e.nodes(d);if(n==null)throw new Error(`No node exists at index ${d}`);if((n==null?void 0:n.outputsLength())===0)throw new Error(`missing output for node: ${n.name}`);for(let i=0;i<(n==null?void 0:n.outputsLength());i++){let s=n==null?void 0:n.outputs(i),c=t.get(s);if(typeof c>"u"&&(c=this._allData.push(new wt)-1,t.set(s,c)),o.outputs.push(c),this._allData[c]._from!==void 0)throw new Error(`multiple nodes output to one data value: ${c}`);if(this._allData[c]._from=d,n.opType()==="Constant"){if(n.attributesLength()!==1||!n.attributes(0).t())throw new Error("missing attributes or missing tensor value in attributes for this Constant operator");if(n.outputsLength()!==1)throw new Error("missing output or incorrect number of outputs for this Constant operator");o.outputs.pop(),o.executeNode=!1,this._allData[c]._from=-1,this._allData[c].tensor=We.fromOrtTensor(n.attributes(0).t())}}}for(let d=0;d<this._nodes.length;d++){let o=this._nodes[d],n=e.nodes(d);if(n.inputsLength()===0)throw new Error(`missing input for node: ${n.name}`);for(let i=0;i<n.inputsLength();i++){let s=n.inputs(i),c=t.get(s);if(typeof c>"u")throw new Error(`unrecognized input '${s}' for node: ${n.name()}`);o.inputs.push(c),this._allData[c]._to.push(d)}}}checkIsAcyclic(){let e=new Set;this._allInputIndices.forEach(a=>{this._allData[a]._to.forEach(l=>{e.add(l)})});let t=Array.from(e),r=new Array(this._nodes.length).fill("white");for(;t.length>0;){let a=t.pop();r[a]==="gray"?r[a]="black":(t.push(a),r[a]="gray",this._nodes[a].outputs.forEach(l=>{let u=this._allData[l];if(typeof u.tensor<"u")throw new Error("node outputs should not be initialized");if(u._from!==a)throw new Error("from property of the Value object doesn't match index of Node being processed");u._to.forEach(p=>{if(r[p]==="gray")throw new Error("model graph is cyclic");r[p]==="white"&&t.push(p)})}))}}transformGraph(e){this.removeAllIdentityNodes(),this.removeAllDropoutNodes(),this.fuseConvActivationNodes(),e&&e.transformGraph(this),this.finalizeGraph()}finalizeGraph(){let e=0,t=new Array(this._nodes.length,0),r=0;for(let a=0;a<this._nodes.length;a++)t[a]=r,this._nodes[a].executeNode?(r!==a&&(this._nodes[r]=this._nodes[a]),r++):this._nodes[a].outputs.forEach(l=>{this._allData[l]._from=-2});this._nodes.splice(r,this._nodes.length-r);for(let a=0;a<this._allData.length;a++){let l=this._allData[a];l._from!==void 0&&l._from!==-1&&l._from!==-2&&(l._from=t[l._from]);for(let u=0;u<l._to.length;u++)if(l._to[u]>=0)l._to[u]=t[l._to[u]];else throw new Error("Trying to update a removed node")}e=0;for(let a=0;a<this._allData.length;a++){if(this._allData[a].from===-2&&this._allOutputIndices.indexOf(a+e)===-1){e++,this._allData.splice(a,1),a--;continue}if(e>0){let l=-1;this._allData[a].from!==void 0&&this._allData[a].from!==-1?(l=this._nodes[this._allData[a].from].outputs.indexOf(a+e),l!==-1&&(this._nodes[this._allData[a].from].outputs[l]=a)):(l=this._allInputIndices.indexOf(a+e),l!==-1&&(this._allInputIndices[l]=a)),this._allData[a].to.forEach(u=>{l=this._nodes[u].inputs.indexOf(a+e),l!==-1&&(this._nodes[u].inputs[l]=a)}),this._allData[a].to.length===0&&(l=this._allOutputIndices.indexOf(a+e),l!==-1&&(this._allOutputIndices[l]=a))}}}deleteNode(e){let t=this._nodes[e];if(t.outputs.length>1){for(let p=1;p<t.outputs.length;p++)if(this._allData[t.outputs[p]].to.length>0)throw new Error("Node deletion with more than one output connected to other nodes is not supported. ")}t.executeNode=!1;let r=t.inputs[0],a=t.outputs[0],l=this._allData[a].to;for(let p=0;p<t.inputs.length;p++){let d=this._allData[t.inputs[p]].to.indexOf(e);if(d===-1)throw new Error("The Value object doesn't have the current Node in it's 'to' property ");this._allData[t.inputs[p]].to.splice(d,1)}this._allData[a]._to=[];let u=this._allOutputIndices.indexOf(a);if(u!==-1&&(this._allOutputIndices[u]=r),l&&l.length>0)for(let p of l){let d=this._nodes[p].inputs.indexOf(a);if(d===-1)throw new Error("The Node object doesn't have the output Value in it's 'inputs' property ");this._nodes[p].inputs[d]=r,this._allData[r].to.push(p)}}removeAllDropoutNodes(){let e=0;for(let t of this._nodes){if(t.opType==="Dropout"){if(t.inputs.length!==1)throw new Error("Dropout nodes should only contain one input. ");if(t.outputs.length!==1&&t.outputs.length!==2)throw new Error("Dropout nodes should contain either 1 or 2 output(s)");if(t.outputs.length===2&&this._allData[t.outputs[1]]._to.length!==0)throw new Error("Dropout nodes's second output should not be referenced by other nodes");this.deleteNode(e)}e++}}removeAllIdentityNodes(){let e=0;for(let t of this._nodes)t.opType==="Identity"&&this.deleteNode(e),e++}isActivation(e){switch(e.opType){case"Relu":case"Sigmoid":case"Clip":return!0;default:return!1}}fuseConvActivationNodes(){for(let e of this._nodes)if(e.opType==="Conv"){let t=this._allData[e.outputs[0]]._to;if(t.length===1&&this.isActivation(this._nodes[t[0]])){let r=this._nodes[t[0]];if(r.opType==="Clip")if(r.inputs.length===1)try{e.attributes.set("activation_params","floats",[r.attributes.getFloat("min"),r.attributes.getFloat("max")])}catch{e.attributes.set("activation_params","floats",[vr,xr])}else if(r.inputs.length>=3&&this._allData[r.inputs[1]].tensor!==void 0&&this._allData[r.inputs[2]].tensor!==void 0)e.attributes.set("activation_params","floats",[this._allData[r.inputs[1]].tensor.floatData[0],this._allData[r.inputs[2]].tensor.floatData[0]]);else continue;e.attributes.set("activation","string",r.opType),this.deleteNode(t[0])}}}}}),vd,xd,dy,w2=I(()=>{"use strict";vd=ee(fe()),_2(),yi(),xd=ee(Er()),ge(),dy=class{constructor(){}load(e,t,r){let a;if(!r)try{this.loadFromOnnxFormat(e,t);return}catch(l){if(r!==void 0)throw l;a=l}try{this.loadFromOrtFormat(e,t)}catch(l){throw r!==void 0?l:new Error(`Failed to load model as ONNX format: ${a}
as ORT format: ${l}`)}}loadFromOnnxFormat(e,t){let r=xd.onnx.ModelProto.decode(e);if(mt.longToNumber(r.irVersion)<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=r.opsetImport.map(a=>({domain:a.domain,version:mt.longToNumber(a.version)})),this._graph=Qs.from(r.graph,t)}loadFromOrtFormat(e,t){let r=new vd.ByteBuffer(e),a=_g.InferenceSession.getRootAsInferenceSession(r).model();if(mt.longToNumber(a.irVersion())<3)throw new Error("only support ONNX model with IR_VERSION>=3");this._opsets=[];for(let l=0;l<a.opsetImportLength();l++){let u=a.opsetImport(l);this._opsets.push({domain:u==null?void 0:u.domain(),version:mt.longToNumber(u.version())})}this._graph=Qs.from(a.graph(),t)}get graph(){return this._graph}get opsets(){return this._opsets}}}),py,v2=I(()=>{"use strict";m2(),b2(),pt(),w2(),py=class{constructor(e={}){this._initialized=!1,this.backendHint=e.backendHint,this.profiler=Nf.create(e.profiler),this.context={profiler:this.profiler,graphInputTypes:[],graphInputDims:[]}}get inputNames(){return this._model.graph.getInputNames()}get outputNames(){return this._model.graph.getOutputNames()}startProfiling(){this.profiler.start()}endProfiling(){this.profiler.stop()}async loadModel(e,t,r){await this.profiler.event("session","Session.loadModel",async()=>{let a=await ay(this.backendHint);if(this.sessionHandler=a.createSessionHandler(this.context),this._model=new dy,typeof e=="string"){let l=e.endsWith(".ort");{let u=await(await fetch(e)).arrayBuffer();this.initialize(new Uint8Array(u),l)}}else if(ArrayBuffer.isView(e))this.initialize(e);else{let l=new Uint8Array(e,t||0,r||e.byteLength);this.initialize(l)}})}initialize(e,t){if(this._initialized)throw new Error("already initialized");this.profiler.event("session","Session.initialize",()=>{let r=this.sessionHandler.transformGraph?this.sessionHandler:void 0;this._model.load(e,r,t),this.sessionHandler.onGraphInitialized&&this.sessionHandler.onGraphInitialized(this._model.graph),this.initializeOps(this._model.graph),this._executionPlan=new ly(this._model.graph,this._ops,this.profiler)}),this._initialized=!0}async run(e){if(!this._initialized)throw new Error("session not initialized yet");return this.profiler.event("session","Session.run",async()=>{let t=this.normalizeAndValidateInputs(e),r=await this._executionPlan.execute(this.sessionHandler,t);return this.createOutput(r)})}normalizeAndValidateInputs(e){let t=this._model.graph.getInputNames();if(Array.isArray(e)){if(e.length!==t.length)throw new Error(`incorrect input array length: expected ${t.length} but got ${e.length}`)}else{if(e.size!==t.length)throw new Error(`incorrect input map size: expected ${t.length} but got ${e.size}`);let r=new Array(e.size),a=0;for(let l=0;l<t.length;++l){let u=e.get(t[l]);if(!u)throw new Error(`missing input tensor for: '${name}'`);r[a++]=u}e=r}if(!this.context.graphInputTypes||this.context.graphInputTypes.length===0||!this.context.graphInputDims||this.context.graphInputDims.length===0){let r=this._model.graph.getInputIndices(),a=this._model.graph.getValues(),l=new Array(r.length);for(let u=0;u<r.length;++u){let p=a[r[u]];l[u]=p.type.shape.dims,this.context.graphInputTypes.push(p.type.tensorType),this.context.graphInputDims.push(e[u].dims)}this.validateInputTensorDims(l,e,!0)}else this.validateInputTensorDims(this.context.graphInputDims,e,!1);return this.validateInputTensorTypes(this.context.graphInputTypes,e),e}validateInputTensorTypes(e,t){for(let r=0;r<t.length;r++){let a=e[r],l=t[r].type;if(a!==l)throw new Error(`input tensor[${r}] check failed: expected type '${a}' but got ${l}`)}}validateInputTensorDims(e,t,r){for(let a=0;a<t.length;a++){let l=e[a],u=t[a].dims;if(!this.compareTensorDims(l,u,r))throw new Error(`input tensor[${a}] check failed: expected shape '[${l.join(",")}]' but got [${u.join(",")}]`)}}compareTensorDims(e,t,r){if(e.length!==t.length)return!1;for(let a=0;a<e.length;++a)if(e[a]!==t[a]&&(!r||e[a]!==0))return!1;return!0}createOutput(e){let t=this._model.graph.getOutputNames();if(e.length!==t.length)throw new Error("expected number of outputs do not match number of generated outputs");let r=new Map;for(let a=0;a<t.length;++a)r.set(t[a],e[a]);return r}initializeOps(e){let t=e.getNodes();this._ops=new Array(t.length);for(let r=0;r<t.length;r++)this._ops[r]=this.sessionHandler.resolve(t[r],this._model.opsets,e)}}}),cy,x2=I(()=>{"use strict";Ne(),Bn(),cy=class{constructor(e){this.session=e,this.inputNames=this.session.inputNames,this.outputNames=this.session.outputNames}get inputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}get outputMetadata(){throw new Error("Getting model metadata is not supported in webgl backend.")}async dispose(){}async run(e,t,r){let a=new Map;for(let p in e)if(Object.hasOwnProperty.call(e,p)){let d=e[p];a.set(p,new We(d.dims,d.type,void 0,void 0,d.data))}let l=await this.session.run(a),u={};return l.forEach((p,d)=>{u[d]=new tt(p.type,p.data,p.dims)}),u}startProfiling(){this.session.startProfiling()}endProfiling(){this.session.endProfiling()}}}),Pa,hy=I(()=>{"use strict";Pa=e=>{if(e!=null&&e.epContextDataRead)throw new Error('session option "epContextDataRead" is not supported by ONNX Runtime Web')}}),fy={};Rn(fy,{onnxjsBackend:()=>gy});var $d,gy,$2=I(()=>{"use strict";v2(),x2(),hy(),$d=class{async init(){}async createInferenceSessionHandler(e,t){Pa(t);let r=new py(t);return typeof e=="string"?await r.loadModel(e):await r.loadModel(e),new cy(r)}},gy=new $d}),ka=I(()=>{"use strict"}),my={};Rn(my,{default:()=>by});var so,ao,by,T2=I(()=>{"use strict";var e;$w(),xn(),Da(),so="ort-wasm-proxy-worker",ao=((e=globalThis.self)==null?void 0:e.name)===so,ao&&(self.onmessage=t=>{let{type:r,in:a}=t.data;try{switch(r){case"init-wasm":za(a.wasm).then(()=>{Za(a).then(()=>{postMessage({type:r})},l=>{postMessage({type:r,err:l})})},l=>{postMessage({type:r,err:l})});break;case"init-ep":{let{epName:l,env:u}=a;Ja(u,l).then(()=>{postMessage({type:r})},p=>{postMessage({type:r,err:p})});break}case"copy-from":{let{buffer:l}=a,u=ci(l);postMessage({type:r,out:u});break}case"create":{let{model:l,options:u}=a;Qa(l,u).then(p=>{postMessage({type:r,out:p})},p=>{postMessage({type:r,err:p})});break}case"release":Ya(a),postMessage({type:r});break;case"run":{let{sessionId:l,inputIndices:u,inputs:p,outputIndices:d,options:o}=a;eu(l,u,p,d,new Array(d.length).fill(null),o).then(n=>{n.some(i=>i[3]!=="cpu")?postMessage({type:r,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:r,out:n},nu([...p,...n]))},n=>{postMessage({type:r,err:n})});break}case"end-profiling":tu(a),postMessage({type:r});break;default:}}catch(l){postMessage({type:r,err:l})}}),by=ao?null:t=>new Worker(t??Ue,{type:"module",name:so})}),uo,Td,Id,Ue,Aa,Br,Sd,Od,lo,Ed,po,yy,co,_y,Da=I(()=>{"use strict";ka(),uo=typeof location>"u"?void 0:location.origin,Td=import.meta.url>"file:"&&import.meta.url<"file;",Id=()=>{if(Td){let e=URL;return new URL(new e("ort.all.min.mjs",import.meta.url).href,uo).href}return import.meta.url},Ue=Id(),Aa=()=>{if(Ue&&!Ue.startsWith("blob:"))return Ue.substring(0,Ue.lastIndexOf("/")+1)},Br=(e,t)=>{try{let r=t??Ue;return(r?new URL(e,r):new URL(e)).origin===uo}catch{return!1}},Sd=(e,t)=>{let r=t??Ue;try{return(r?new URL(e,r):new URL(e)).href}catch{return}},Od=(e,t)=>`${t??"./"}${e}`,lo=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},Ed=async e=>(await import(e)).default,po=(T2(),Or(my)).default,yy=async()=>{if(!Ue)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(Br(Ue))return[void 0,po()];let e=await lo(Ue);return[e,po(e)]},co=void 0,_y=async(e,t,r,a)=>{let l=co&&!(e||t);if(l)if(Ue)l=Br(Ue)||a&&!r;else if(a&&!r)l=!0;else throw new Error("cannot determine the script source URL.");if(l)return[void 0,co];{let u="ort-wasm-simd-threaded.jsep.mjs",p=e??Sd(u,t),d=r&&p&&!Br(p,t),o=d?await lo(p):p??Od(u,t);return[d?o:void 0,await Ed(o)]}}}),ho,Mr,Kn,fo,Pd,kd,Ad,za,me,xn=I(()=>{"use strict";Da(),Mr=!1,Kn=!1,fo=!1,Pd=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},kd=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ad=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,19,1,17,0,65,1,253,15,65,2,253,15,65,3,253,15,253,147,2,11]))}catch{return!1}},za=async e=>{if(Mr)return Promise.resolve();if(Kn)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(fo)throw new Error("previous call to 'initializeWebAssembly()' failed.");Kn=!0;let t=e.initTimeout,r=e.numThreads;if(e.simd!==!1){if(e.simd==="relaxed"){if(!Ad())throw new Error("Relaxed WebAssembly SIMD is not supported in the current environment.")}else if(!kd())throw new Error("WebAssembly SIMD is not supported in the current environment.")}let a=Pd();r>1&&!a&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let l=e.wasmPaths,u=typeof l=="string"?l:void 0,p=l==null?void 0:l.mjs,d=(p==null?void 0:p.href)??p,o=l==null?void 0:l.wasm,n=(o==null?void 0:o.href)??o,i=e.wasmBinary,[s,c]=await _y(d,u,r>1,!!i||!!n),h=!1,f=[];if(t>0&&f.push(new Promise(g=>{setTimeout(()=>{h=!0,g()},t)})),f.push(new Promise((g,y)=>{let b={numThreads:r};if(i)b.wasmBinary=i,b.locateFile=m=>m;else if(n||u)b.locateFile=m=>n??u+m;else if(d&&d.indexOf("blob:")!==0)b.locateFile=m=>new URL(m,d).href;else if(s){let m=Aa();m&&(b.locateFile=_=>m+_)}c(b).then(m=>{Kn=!1,Mr=!0,ho=m,g(),s&&URL.revokeObjectURL(s)},m=>{Kn=!1,fo=!0,y(m)})})),await Promise.race(f),h)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},me=()=>{if(Mr&&ho)return ho;throw new Error("WebAssembly is not initialized yet.")}}),dt,si,le,Na=I(()=>{"use strict";xn(),dt=(e,t)=>{let r=me(),a=r.lengthBytesUTF8(e)+1,l=r._malloc(a);return r.stringToUTF8(e,l,a),t.push(l),l},si=(e,t,r,a)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([l,u])=>{let p=t?t+l:l;if(typeof u=="object")si(u,p+".",r,a);else if(typeof u=="string"||typeof u=="number")a(p,u.toString());else if(typeof u=="boolean")a(p,u?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof u}`)})},le=e=>{let t=me(),r=t.stackSave();try{let a=t.PTR_SIZE,l=t.stackAlloc(2*a);t._OrtGetLastError(l,l+a);let u=Number(t.getValue(l,a===4?"i32":"i64")),p=t.getValue(l+a,"*"),d=p?t.UTF8ToString(p):"";throw new Error(`${e} ERROR_CODE: ${u}, ERROR_MESSAGE: ${d}`)}finally{t.stackRestore(r)}}}),wy,I2=I(()=>{"use strict";xn(),Na(),wy=(e,t)=>{let r=me(),a=0,l=[],u=e||{};try{if((e==null?void 0:e.logSeverityLevel)===void 0)u.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log severity level is not valid: ${e.logSeverityLevel}`);if((e==null?void 0:e.logVerbosityLevel)===void 0)u.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);(e==null?void 0:e.terminate)===void 0&&(u.terminate=!1);let p=0;(e==null?void 0:e.tag)!==void 0&&(p=dt(e.tag,l)),a=r._OrtCreateRunOptions(u.logSeverityLevel,u.logVerbosityLevel,!!u.terminate,p),a===0&&le("Can't create run options."),(e==null?void 0:e.extra)!==void 0&&si(e.extra,"",new WeakSet,(d,o)=>{let n=dt(d,l),i=dt(o,l);r._OrtAddRunConfigEntry(a,n,i)!==0&&le(`Can't set a run config entry: ${d} - ${o}.`)});for(let d of t)r._OrtRunOptionsAddActiveLoraAdapter(a,d)!==0&&le("Can't add an active LoRA adapter.");return[a,l]}catch(p){throw a!==0&&r._OrtReleaseRunOptions(a),l.forEach(d=>r._free(d)),p}}}),Dd,zd,Nd,Gt,Cd,vy,S2=I(()=>{"use strict";xn(),Na(),Dd=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"layout":return 3;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},zd=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Nd=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Gt=(e,t,r,a)=>{let l=dt(t,a),u=dt(r,a);me()._OrtAddSessionConfigEntry(e,l,u)!==0&&le(`Can't set a session config entry: ${t} - ${r}.`)},Cd=async(e,t,r)=>{let a=t.executionProviders;for(let l of a){let u=typeof l=="string"?l:l.name,p=[],d;switch(u){case"webnn":if(u="WEBNN",Gt(e,"session.disable_quant_qdq","1",r),Gt(e,"session.disable_qdq_constant_folding","1",r),typeof l!="string"){let c=l==null?void 0:l.deviceType;c&&Gt(e,"deviceType",c,r)}break;case"webgpu":if(u="JS",typeof l!="string"){let c=l;if(c!=null&&c.preferredLayout){if(c.preferredLayout!=="NCHW"&&c.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${c.preferredLayout}`);Gt(e,"preferredLayout",c.preferredLayout,r)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${u}`)}let o=p.length,n=0,i=0;if(o>0){n=me()._malloc(o*me().PTR_SIZE),r.push(n),i=me()._malloc(o*me().PTR_SIZE),r.push(i);for(let c=0;c<o;c++)me().setValue(n+c*me().PTR_SIZE,p[c][0],"*"),me().setValue(i+c*me().PTR_SIZE,p[c][1],"*")}let s;if(d===void 0){let c=dt(u,r);s=await me()._OrtAppendExecutionProvider(e,c,n,i,o)}s!==0&&le(`Can't append execution provider: ${u}.`)}},vy=async e=>{let t=me(),r=0,a=[],l=e||{};Nd(l);try{let u=Dd(l.graphOptimizationLevel??"all"),p=zd(l.executionMode??"sequential"),d=typeof l.logId=="string"?dt(l.logId,a):0,o=l.logSeverityLevel??2;if(!Number.isInteger(o)||o<0||o>4)throw new Error(`log severity level is not valid: ${o}`);let n=l.logVerbosityLevel??0;if(!Number.isInteger(n)||n<0||n>4)throw new Error(`log verbosity level is not valid: ${n}`);let i=typeof l.optimizedModelFilePath=="string"?dt(l.optimizedModelFilePath,a):0;if(r=t._OrtCreateSessionOptions(u,!!l.enableCpuMemArena,!!l.enableMemPattern,p,!!l.enableProfiling,0,d,o,n,i),r===0&&le("Can't create session options."),l.executionProviders&&await Cd(r,l,a),l.enableGraphCapture!==void 0){if(typeof l.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${l.enableGraphCapture}`);Gt(r,"enableGraphCapture",l.enableGraphCapture.toString(),a)}if(l.freeDimensionOverrides)for(let[s,c]of Object.entries(l.freeDimensionOverrides)){if(typeof s!="string")throw new Error(`free dimension override name must be a string: ${s}`);if(typeof c!="number"||!Number.isInteger(c)||c<0)throw new Error(`free dimension override value must be a non-negative integer: ${c}`);let h=dt(s,a);t._OrtAddFreeDimensionOverride(r,h,c)!==0&&le(`Can't set a free dimension override: ${s} - ${c}.`)}return l.extra!==void 0&&si(l.extra,"",new WeakSet,(s,c)=>{Gt(r,s,c,a)}),[r,a]}catch(u){throw r!==0&&t._OrtReleaseSessionOptions(r)!==0&&le("Can't release session options."),a.forEach(p=>t._free(p)),u}}}),cn,$t,hn,vi,ai,Ca,Ra,Ys,K=I(()=>{"use strict";cn=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},$t=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},hn=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],a=typeof t=="number"?t:t.reduce((l,u)=>l*u,1);return r>0?Math.ceil(a*r):void 0},vi=e=>{switch(e){case"float16":return typeof Float16Array<"u"?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},ai=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Ca=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ra=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",Ys=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),xi,Ba=I(()=>{"use strict";ka(),xi=async e=>{if(typeof e=="string"){let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),a=r?parseInt(r,10):0;if(a<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let l=t.body.getReader(),u;try{u=new ArrayBuffer(a)}catch(d){if(d instanceof RangeError){let o=Math.ceil(a/65536);u=new WebAssembly.Memory({initial:o,maximum:o}).buffer}else throw d}let p=0;for(;;){let{done:d,value:o}=await l.read();if(d)break;let n=o.byteLength;new Uint8Array(u,p,n).set(o),p+=n}return new Uint8Array(u,0,a)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),Rd,Bd,Md,Fd,Ma,jd,ae,It=I(()=>{"use strict";K(),Rd=["V","I","W","E","F"],Bd=(e,t)=>{console.log(`[${Rd[e]},${new Date().toISOString()}]${t}`)},Ma=(e,t)=>{Md=e,Fd=t},jd=(e,t)=>{let r=ai(e),a=ai(Md);r>=a&&Bd(r,typeof t=="function"?t():t)},ae=(...e)=>{Fd&&jd(...e)}}),Ld,Nn,P,ui,xy,$y,Ty,J=I(()=>{"use strict";Ld=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Nn=class{static calcShape(e,t,r=!1){let a=e.length,l=t.length;if(a===0)return t;if(l===0)return e;let u=Math.max(e.length,t.length),p=new Array(u);if(r){if(a<2||l<2)return;let d=Ld.calcMatMulShape([e[a-2],e[a-1]],[t[l-2],t[l-1]]);if(d===void 0)return;[p[u-2],p[u-1]]=d}for(let d=r?3:1;d<=u;d++){let o=a-d<0?1:e[a-d],n=l-d<0?1:t[l-d];if(o!==n&&o>1&&n>1)return;let i=Math.max(o,n);if(o&&n)p[u-d]=Math.max(o,n);else{if(i>1)return;p[u-d]=0}}return p}static isValidBroadcast(e,t){let r=e.length,a=t.length;if(r>a)return!1;for(let l=1;l<=r;l++)if(e[r-l]!==1&&e[r-l]!==t[a-l])return!1;return!0}},P=class Yr{static size(t){return Yr.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let a=t.length;if(a===0)return[];let l=new Array(a),u=a-1;for(;u>=0;){if(t[u]%r===0){l[u]=t[u]/r;break}if(r%t[u]!==0)throw new Error("cannot convert shape");l[u]=1,r/=t[u],u--}for(u--;u>=0;u--)l[u]=t[u];return l}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Yr.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Yr.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,a){let l=1;for(let u=r;u<a;u++){if(t[u]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");l*=Number(t[u])}return l}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let a=new Array(r);a[r-1]=1,a[r-2]=t[r-1];for(let l=r-3;l>=0;--l)a[l]=a[l+1]*t[l+1];return a}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(a=>this.normalizeAxis(a,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(a=>t[a]):t.slice().reverse()}static padShape(t,r){let a=t.length;return t.map((l,u)=>l+r[u]+r[u+a])}static areEqual(t,r){return t.length!==r.length?!1:t.every((a,l)=>a===r[l])}},ui=class Bt{static adjustPoolAttributes(t,r,a,l,u,p){if(!t&&a.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let d=0;d<r.length-2;d++)d>=a.length?a.push(r[d+2]):a[d]=r[d+2];for(let d=0;d<a.length;d++)if(d<l.length){if(l[d]<0)throw new Error("strides should be greater than or equal to 1")}else l.push(1);for(let d=0;d<a.length;d++)if(d<u.length){if(u[d]<0)throw new Error("dilations should be greater than or equal to 1")}else u.push(1);for(let d=0;d<a.length*2;d++)if(d<p.length){if(p[d]<0)throw new Error("pad should be greater than or equal to 1")}else p.push(0);for(let d=0;d<a.length;d++){if(a[d]<=0)throw new Error("kernel shapes need to be greater than 0");if(p[d]>=a[d]||p[d+a.length]>=a[d])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,a,l,u,p,d){if(d){if(u.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(l.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let o=0;o<t.length-2;o++)Bt.adjustPadAndReturnShape(t[o+(p?1:2)],r[o],a[o],l[o],u,o,o+t.length-2,d)}}static computePoolOutputShape(t,r,a,l,u,p,d,o=0){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let n=[r[0],r[1]];return Bt.computeShapeHelper(t,r,n,a,l,u,p,d,o),n}static computeConvOutputShape(t,r,a,l,u,p,d){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let o=[t[0],r[0]];return Bt.computeShapeHelper(!1,t,o,a,l,u,p,d),o}static computeShapeHelper(t,r,a,l,u,p,d,o,n=0){if(t)for(let i=0;i<r.length-2;i++)a.push(1);else for(let i=0;i<r.length-2;i++)a.push(Bt.adjustPadAndReturnShape(r[i+2],l[i],u[i],p[i],d,i,i+r.length-2,o,n))}static computeOutputSize(t,r,a,l,u){let p=Math.floor(t/r)+1;return u===1&&(p=Math.ceil(t/r)+1,(p-1)*r>=a+l&&(p-=1)),p}static adjustPadAndReturnShape(t,r,a,l,u,p,d,o,n=0){let i=a*(l-1)+1;if(o&&o!=="NOTSET")switch(o){case"VALID":return u[p]=0,u[d]=0,Bt.computeOutputSize(t-i,r,t,0,n);case"SAME_LOWER":case"SAME_UPPER":if(a!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let s=(Math.floor((t+r-1)/r)-1)*r+l-t;return u[p]=Math.floor(o==="SAME_LOWER"?(s+1)/2:s/2),u[d]=s-u[p],Bt.computeOutputSize(t+u[p]+u[d]-i,r,t,u[p],n)}default:throw new Error("Unsupported AutoPad type")}else return Bt.computeOutputSize(t+u[p]+u[d]-i,r,t,u[p],n)}},xy=class{static getShapeOfGemmResult(e,t,r,a,l){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let u,p,d;t?(u=e[1],p=e[0]):(u=e[0],p=e[1]);let o=-1;if(a?(d=r[0],o=1):(d=r[1],o=0),r[o]!==p)throw new Error("dimension mismatch");if(u<=0||d<=0||p<=0)throw new Error("invalid shape specified");if(l&&!Nn.isValidBroadcast(l,[u,d]))throw new Error("gemm: invalid bias shape for broadcast");return[u,d,p]}},$y=-34028234663852886e22,Ty=34028234663852886e22}),Fa,Iy=I(()=>{"use strict";K(),Fa=(e,t)=>new(vi(t))(e)}),go,Vd,mo,Ud,bo,qd,yo,_o,wo,Gd,Sy,O2=I(()=>{"use strict";K(),It(),go=new Map([["float32",32],["float16",16],["int32",32],["uint32",32],["int64",64],["uint64",64],["int8",8],["uint8",8],["int4",4],["uint4",4]]),Vd=(e,t)=>{if(t==="int32")return e;let r=go.get(t);if(!r)throw new Error(`WebNN backend does not support data type: ${t}`);let a=r/8;if(e.byteLength%a!==0)throw new Error(`Invalid Uint8Array length - must be a multiple of ${a}.`);let l=e.byteLength/a,u=new(vi(t))(e.buffer,e.byteOffset,l);switch(t){case"int64":case"uint64":{let p=new Int32Array(l);for(let d=0;d<l;d++){let o=u[d];if(o>2147483647n||o<-2147483648n)throw new Error("Can not convert int64 data to int32 - value out of range.");p[d]=Number(o)}return new Uint8Array(p.buffer)}case"int8":case"uint8":case"uint32":{if(t==="uint32"&&u.some(d=>d>2147483647))throw new Error("Can not convert uint32 data to int32 - value out of range.");let p=Int32Array.from(u,Number);return new Uint8Array(p.buffer)}default:throw new Error(`Unsupported data conversion from ${t} to 'int32'`)}},mo=(e,t)=>{if(t==="int32")return e;if(e.byteLength%4!==0)throw new Error("Invalid Uint8Array length - must be a multiple of 4 (int32).");let r=e.byteLength/4,a=new Int32Array(e.buffer,e.byteOffset,r);switch(t){case"int64":{let l=BigInt64Array.from(a,BigInt);return new Uint8Array(l.buffer)}case"uint64":{if(a.some(u=>u<0))throw new Error("Can not convert int32 data to uin64 - negative value found.");let l=BigUint64Array.from(a,BigInt);return new Uint8Array(l.buffer)}case"int8":{if(a.some(u=>u<-128||u>127))throw new Error("Can not convert int32 data to int8 - value out of range.");let l=Int8Array.from(a,Number);return new Uint8Array(l.buffer)}case"uint8":{if(a.some(l=>l<0||l>255))throw new Error("Can not convert int32 data to uint8 - value out of range.");return Uint8Array.from(a,Number)}case"uint32":{if(a.some(u=>u<0))throw new Error("Can not convert int32 data to uint32 - negative value found.");let l=Uint32Array.from(a,Number);return new Uint8Array(l.buffer)}default:throw new Error(`Unsupported data conversion from 'int32' to ${t}`)}},Ud=1,bo=()=>Ud++,qd=new Map([["int8","int32"],["uint8","int32"],["uint32","int32"],["int64","int32"]]),yo=(e,t)=>{let r=go.get(e);if(!r)throw new Error(`WebNN backend does not support data type: ${e}`);return t.length>0?Math.ceil(t.reduce((a,l)=>a*l)*r/8):0},_o=class{constructor(e){this.isDataConverted=!1;let{sessionId:t,context:r,tensor:a,dataType:l,shape:u,fallbackDataType:p}=e;this.sessionId=t,this.mlContext=r,this.mlTensor=a,this.dataType=l,this.tensorShape=u,this.fallbackDataType=p}get tensor(){return this.mlTensor}get type(){return this.dataType}get fallbackType(){return this.fallbackDataType}get shape(){return this.tensorShape}get byteLength(){return yo(this.dataType,this.tensorShape)}destroy(){ae("verbose",()=>"[WebNN] TensorWrapper.destroy"),this.mlTensor.destroy()}write(e){this.mlContext.writeTensor(this.mlTensor,e)}async read(e){if(this.fallbackDataType){let t=await this.mlContext.readTensor(this.mlTensor),r=mo(new Uint8Array(t),this.dataType);if(e){(e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength)).set(r);return}else return new Uint8Array(r).buffer}else return e?this.mlContext.readTensor(this.mlTensor,e):this.mlContext.readTensor(this.mlTensor)}canReuseTensor(e,t,r){return this.mlContext===e&&this.dataType===t&&this.tensorShape.length===r.length&&this.tensorShape.every((a,l)=>a===r[l])}setIsDataConverted(e){this.isDataConverted=e}},wo=class{constructor(e,t){this.tensorManager=e,this.wrapper=t}get tensorWrapper(){return this.wrapper}releaseTensor(){this.tensorWrapper&&(this.tensorManager.releaseTensor(this.tensorWrapper),this.wrapper=void 0)}async ensureTensor(e,t,r,a){let l=this.tensorManager.getMLContext(e),u=this.tensorManager.getMLOpSupportLimits(e),p;if(!(u!=null&&u.input.dataTypes.includes(t))){if(p=qd.get(t),!p||!(u!=null&&u.input.dataTypes.includes(p)))throw new Error(`WebNN backend does not support data type: ${t}`);ae("verbose",()=>`[WebNN] TensorIdTracker.ensureTensor: fallback dataType from ${t} to ${p}`)}if(this.wrapper){if(this.wrapper.canReuseTensor(l,t,r))return this.wrapper.tensor;if(a){if(this.wrapper.byteLength!==yo(t,r))throw new Error("Unable to copy data to tensor with different size.");this.activeUpload=new Uint8Array(await this.wrapper.read())}this.tensorManager.releaseTensor(this.wrapper)}let d=typeof MLTensorUsage>"u"?void 0:MLTensorUsage.READ|MLTensorUsage.WRITE;return this.wrapper=await this.tensorManager.getCachedTensor(e,t,r,d,!0,!0,p),a&&this.activeUpload&&(this.wrapper.write(this.activeUpload),this.activeUpload=void 0),this.wrapper.tensor}upload(e){let t=e;if(this.wrapper){if(this.wrapper.fallbackType)if(this.wrapper.fallbackType==="int32")t=Vd(e,this.wrapper.type),this.wrapper.setIsDataConverted(!0);else throw new Error(`Unsupported fallback data type: ${this.wrapper.fallbackType}`);if(e.byteLength===this.wrapper.byteLength){this.wrapper.write(t);return}else ae("verbose",()=>"Data size does not match tensor size. Releasing tensor."),this.releaseTensor()}this.activeUpload?this.activeUpload.set(t):this.activeUpload=new Uint8Array(t)}async download(e){var t,r;if(this.activeUpload){let a=(t=this.wrapper)!=null&&t.isDataConverted?mo(this.activeUpload,(r=this.wrapper)==null?void 0:r.type):this.activeUpload;if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(a):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(a);return}else return a.buffer}if(!this.wrapper)throw new Error("Tensor has not been created.");return e?this.wrapper.read(e):this.wrapper.read()}},Gd=class{constructor(e){this.backend=e,this.tensorTrackersById=new Map,this.freeTensors=[],this.externalTensors=new Set}getMLContext(e){let t=this.backend.getMLContext(e);if(!t)throw new Error("MLContext not found for session.");return t}getMLOpSupportLimits(e){return this.backend.getMLOpSupportLimits(e)}reserveTensorId(){let e=bo();return this.tensorTrackersById.set(e,new wo(this)),e}releaseTensorId(e){let t=this.tensorTrackersById.get(e);t&&(this.tensorTrackersById.delete(e),t.tensorWrapper&&this.releaseTensor(t.tensorWrapper))}async ensureTensor(e,t,r,a,l){ae("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${t}, dataType: ${r}, shape: ${a}, copyOld: ${l}}`);let u=this.tensorTrackersById.get(t);if(!u)throw new Error("Tensor not found.");return u.ensureTensor(e,r,a,l)}upload(e,t){let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");r.upload(t)}async download(e,t){ae("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t==null?void 0:t.byteLength}}`);let r=this.tensorTrackersById.get(e);if(!r)throw new Error("Tensor not found.");return r.download(t)}releaseTensorsForSession(e){for(let t of this.freeTensors)t.sessionId===e&&t.destroy();this.freeTensors=this.freeTensors.filter(t=>t.sessionId!==e)}registerTensor(e,t,r,a){let l=this.getMLContext(e),u=bo(),p=new _o({sessionId:e,context:l,tensor:t,dataType:r,shape:a});return this.tensorTrackersById.set(u,new wo(this,p)),this.externalTensors.add(p),u}async getCachedTensor(e,t,r,a,l,u,p){let d=this.getMLContext(e);for(let[n,i]of this.freeTensors.entries())if(i.canReuseTensor(d,t,r)){ae("verbose",()=>`[WebNN] Reusing tensor {dataType: ${t}, ${p?`fallbackDataType: ${p},`:""} shape: ${r}`);let s=this.freeTensors.splice(n,1)[0];return s.sessionId=e,s}ae("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${t}, ${p?`fallbackDataType: ${p},`:""} shape: ${r}}`);let o=await d.createTensor({dataType:p??t,shape:r,dimensions:r,usage:a,writable:l,readable:u});return new _o({sessionId:e,context:d,tensor:o,dataType:t,shape:r,fallbackDataType:p})}releaseTensor(e){this.externalTensors.has(e)&&this.externalTensors.delete(e),this.freeTensors.push(e)}},Sy=(...e)=>new Gd(...e)}),Xn,Hd,Oy,E2=I(()=>{"use strict";K(),xn(),Iy(),O2(),It(),Xn=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[22,"int4"],[21,"uint4"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Hd=(e,t)=>{if(e===t)return!0;if(e===void 0||t===void 0)return!1;let r=Object.keys(e).sort(),a=Object.keys(t).sort();return r.length===a.length&&r.every((l,u)=>l===a[u]&&e[l]===t[l])},Oy=class{constructor(e){this.tensorManager=Sy(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,this.mlContextCache=[],this.sessionGraphInputs=new Map,this.sessionGraphOutputs=new Map,this.temporaryGraphInputs=[],this.temporaryGraphOutputs=[],this.temporarySessionTensorIds=new Map,this.mlOpSupportLimitsBySessionId=new Map,Ma(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){ae("verbose",()=>`[WebNN] onRunStart {sessionId: ${e}}`),this.activeSessionId=e}onRunEnd(e){ae("verbose",()=>`[WebNN] onRunEnd {sessionId: ${e}}`);let t=this.temporarySessionTensorIds.get(e);if(t){for(let r of t)ae("verbose",()=>`[WebNN] releasing temporary tensor {tensorId: ${r}}`),this.tensorManager.releaseTensorId(r);this.temporarySessionTensorIds.delete(e),this.activeSessionId=void 0}}async createMLContext(e){if(e instanceof GPUDevice){let r=this.mlContextCache.findIndex(a=>a.gpuDevice===e);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext(e);return this.mlContextCache.push({gpuDevice:e,mlContext:a}),a}}else if(e===void 0){let r=this.mlContextCache.findIndex(a=>a.options===void 0&&a.gpuDevice===void 0);if(r!==-1)return this.mlContextCache[r].mlContext;{let a=await navigator.ml.createContext();return this.mlContextCache.push({mlContext:a}),a}}let t=this.mlContextCache.findIndex(r=>Hd(r.options,e));if(t!==-1)return this.mlContextCache[t].mlContext;{let r=await navigator.ml.createContext(e);return this.mlContextCache.push({options:e,mlContext:r}),r}}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e),this.mlOpSupportLimitsBySessionId.has(e)||this.mlOpSupportLimitsBySessionId.set(e,t.opSupportLimits()),this.temporaryGraphInputs.length>0&&(this.sessionGraphInputs.set(e,this.temporaryGraphInputs),this.temporaryGraphInputs=[]),this.temporaryGraphOutputs.length>0&&(this.sessionGraphOutputs.set(e,this.temporaryGraphOutputs),this.temporaryGraphOutputs=[])}onReleaseSession(e){this.sessionGraphInputs.delete(e),this.sessionGraphOutputs.delete(e);let t=this.mlContextBySessionId.get(e);if(!t)return;this.tensorManager.releaseTensorsForSession(e),this.mlContextBySessionId.delete(e),this.mlOpSupportLimitsBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);if(r.delete(e),r.size===0){this.sessionIdsByMLContext.delete(t);let a=this.mlContextCache.findIndex(l=>l.mlContext===t);a!==-1&&this.mlContextCache.splice(a,1)}}getMLContext(e){return this.mlContextBySessionId.get(e)}getMLOpSupportLimits(e){return this.mlOpSupportLimitsBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ae("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,a,l){let u=Xn.get(r);if(!u)throw new Error(`Unsupported ONNX data type: ${r}`);return this.tensorManager.ensureTensor(e??this.currentSessionId,t,u,a,l)}async createTemporaryTensor(e,t,r){ae("verbose",()=>`[WebNN] createTemporaryTensor {onnxDataType: ${t}, shape: ${r}}`);let a=Xn.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);let l=this.tensorManager.reserveTensorId();await this.tensorManager.ensureTensor(e,l,a,r,!1);let u=this.temporarySessionTensorIds.get(e);return u?u.push(l):this.temporarySessionTensorIds.set(e,[l]),l}uploadTensor(e,t){if(!me().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ae("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Fa(r,t)}}registerMLTensor(e,t,r,a){let l=Xn.get(r);if(!l)throw new Error(`Unsupported ONNX data type: ${r}`);let u=this.tensorManager.registerTensor(e,t,l,a);return ae("verbose",()=>`[WebNN] registerMLTensor {tensor: ${t}, dataType: ${l}, dimensions: ${a}} -> {tensorId: ${u}}`),u}registerGraphInput(e){this.temporaryGraphInputs.push(e)}registerGraphOutput(e){this.temporaryGraphOutputs.push(e)}isGraphInput(e,t){let r=this.sessionGraphInputs.get(e);return r?r.includes(t):!1}isGraphOutput(e,t){let r=this.sessionGraphOutputs.get(e);return r?r.includes(t):!1}isGraphInputOutputTypeSupported(e,t,r=!0){let a=Xn.get(cn(t)),l=this.mlOpSupportLimitsBySessionId.get(e);return typeof a>"u"?!1:r?!!(l!=null&&l.input.dataTypes.includes(a)):!!(l!=null&&l.output.dataTypes.includes(a))}flush(){}}}),ja=I(()=>{"use strict"}),vo,Fr,jr,Wd,Kd,xo,ea,Xd,Ey,P2=I(()=>{"use strict";It(),ja(),vo=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),Fr=[],jr=e=>Math.ceil(Number(e)/16)*16,Wd=e=>{for(let t=0;t<Fr.length;t++){let r=Fr[t];if(e<=r)return r}return Math.ceil(e/16)*16},Kd=1,xo=()=>Kd++,ea=async(e,t,r,a)=>{let l=jr(r),u=e.device.createBuffer({size:l,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let p=e.getCommandEncoder();e.endComputePass(),p.copyBufferToBuffer(t,0,u,0,l),e.flush(),await u.mapAsync(GPUMapMode.READ);let d=u.getMappedRange();if(a){let o=a();return o.set(new Uint8Array(d,0,r)),o}else return new Uint8Array(d.slice(0,r))}finally{u.destroy()}},Xd=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of vo)Fr.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[]);this.sessionCount=0}upload(e,t){let r=t.buffer,a=t.byteOffset,l=t.byteLength,u=jr(l),p=this.storageCache.get(e);if(!p)throw new Error("gpu data for uploading does not exist");if(Number(p.originalSize)!==l)throw new Error(`inconsistent data size. gpu data size=${p.originalSize}, data size=${l}`);if(u===l&&a%4===0)this.backend.device.queue.writeBuffer(p.gpuData.buffer,0,r,a,l);else{let d=new Uint8Array(u);d.set(t),this.backend.device.queue.writeBuffer(p.gpuData.buffer,0,d,0,u)}ae("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let a=this.storageCache.get(t);if(!a)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==a.originalSize)throw new Error("inconsistent source and destination gpu data size");let l=jr(r.originalSize),u=this.backend.getCommandEncoder();this.backend.endComputePass(),u.copyBufferToBuffer(r.gpuData.buffer,0,a.gpuData.buffer,0,l)}registerExternalBuffer(e,t,r){let a;if(r){if(a=r[0],e===r[1])return ae("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, buffer is the same, skip.`),a;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else a=xo();return this.storageCache.set(a,{gpuData:{id:a,type:0,buffer:e},originalSize:t}),ae("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${a}, registered.`),a}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ae("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Wd(e),a,l=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,u=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(l||u){let d=(l?this.freeBuffers:this.freeUniformBuffers).get(r);d?d.length>0?a=d.pop():a=this.backend.device.createBuffer({size:r,usage:t}):a=this.backend.device.createBuffer({size:r,usage:t})}else a=this.backend.device.createBuffer({size:r,usage:t});let p={id:xo(),type:0,buffer:a};return this.storageCache.set(p.id,{gpuData:p,originalSize:Number(e)}),ae("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${p.id}`),p}get(e){var t;return(t=this.storageCache.get(e))==null?void 0:t.gpuData}release(e){let t=typeof e=="bigint"?Number(e):e,r=this.storageCache.get(t);if(!r){if(this.storageCache.size===0)return 0;throw new Error("releasing data does not exist")}return ae("verbose",()=>`[WebGPU] GpuDataManager.release(id=${t}), gpuDataId=${r.gpuData.id}`),this.storageCache.delete(t),this.buffersPending.push(r.gpuData.buffer),r.originalSize}async download(e,t){let r=this.storageCache.get(Number(e));if(!r)throw new Error("data does not exist");await ea(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){if(this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=vo.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onCreateSession(){this.sessionCount+=1}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e)),this.sessionCount-=1,this.sessionCount===0&&(ae("warning",()=>"[WebGPU] Clearing webgpu buffer cache"),this.storageCache.forEach(r=>{r.gpuData.buffer.destroy()}),this.storageCache=new Map)}},Ey=(...e)=>new Xd(...e)}),Zd,pe,ve=I(()=>{"use strict";Zd=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},pe=e=>new Zd(e)}),Cn,Lr,Oe,Se,W,we,ta,Dn,jt,q,Zn,A,U,Py,La,Jd,ky,Q=I(()=>{"use strict";K(),J(),Cn=64,Lr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(Number(e)){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},Oe=(e,t=1)=>{let r=Lr(e,t);return typeof r=="string"?r:r[0]},Se=(e,t=1)=>{let r=Lr(e,t);return typeof r=="string"?r:r[1]},W=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:P.computeStrides(r)})}),t},we=e=>e%4===0?4:e%2===0?2:1,ta=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Dn=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,jt=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,q=(e,t,r,a)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?a==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:a==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,Zn=(e,t,r,a,l)=>{let u=typeof r=="number",p=u?r:r.length,d=[...new Array(p).keys()],o=p<2?"u32":p<=4?`vec${p}<u32>`:`array<u32, ${p}>`,n=Lr(t,l),i=typeof n=="string"?n:n[1],s=typeof n=="string"?n:n[0],c={indices:o,value:i,storage:s,tensor:t},h=O=>typeof O=="string"?O:`${O}u`,f={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},g=u?"uniforms.":"",y=`${g}${e}_shape`,b=`${g}${e}_strides`,m="";for(let O=0;O<p-1;O++)m+=`
    let dim${O} = current / ${q(b,O,p)};
    let rest${O} = current % ${q(b,O,p)};
    indices[${O}] = dim${O};
    current = rest${O};
    `;m+=`indices[${p-1}] = current;`;let _=p<2?"":`
  fn o2i_${e}(offset: u32) -> ${c.indices} {
    var indices: ${c.indices};
    var current = offset;
    ${m}
    return indices;
  }`,v=O=>(f.offsetToIndices=!0,p<2?O:`o2i_${e}(${O})`),x=[];if(p>=2)for(let O=p-1;O>=0;O--)x.push(`${q(b,O,p)} * (indices[${O}])`);let $=p<2?"":`
  fn i2o_${e}(indices: ${c.indices}) -> u32 {
    return ${x.join("+")};
  }`,T=O=>(f.indicesToOffset=!0,p<2?O:`i2o_${e}(${O})`),E=(...O)=>p===0?"0u":`${c.indices}(${O.map(h).join(",")})`,D=(O,M)=>p<2?`${O}`:`${q(O,M,p)}`,R=(O,M,j)=>p<2?`${O}=${j};`:`${q(O,M,p)}=${j};`,G={},B=(O,M)=>{f.broadcastedIndicesToOffset=!0;let j=`${M.name}broadcastedIndicesTo${e}Offset`;if(j in G)return`${j}(${O})`;let z=[];for(let oe=p-1;oe>=0;oe--){let te=M.indicesGet("outputIndices",oe+M.rank-p);z.push(`${D(b,oe)} * (${te} % ${D(y,oe)})`)}return G[j]=`fn ${j}(outputIndices: ${M.type.indices}) -> u32 {
             return ${z.length>0?z.join("+"):"0u"};
           }`,`${j}(${O})`},S=(O,M)=>(()=>{if(c.storage===c.value)return`${e}[${O}]=${M};`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`${e}[${O}]=vec2<u32>(u32(${M}), select(0u, 0xFFFFFFFFu, ${M} < 0));`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`${e}[${O}]=vec2<u32>(u32(${M}), 0u);`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`${e}[${O}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${M}));`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),Y=O=>(()=>{if(c.storage===c.value)return`${e}[${O}]`;if(c.storage==="vec2<u32>"&&c.value==="i32")return`i32(${e}[${O}].x)`;if(c.storage==="vec2<u32>"&&c.value==="u32")return`u32(${e}[${O}].x)`;if(c.storage==="u32"&&c.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${O}] & 0xFFu), bool(${e}[${O}] & 0xFF00u), bool(${e}[${O}] & 0xFF0000u), bool(${e}[${O}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${c.storage} and value type ${c.value} yet`)})(),w=p<2?"":`
  fn get_${e}ByIndices(indices: ${c.indices}) -> ${i} {
    return ${Y(`i2o_${e}(indices)`)};
  }`,k=p<2?"":(()=>{let O=d.map(j=>`d${j}: u32`).join(", "),M=d.map(j=>`d${j}`).join(", ");return`
  fn get_${e}(${O}) -> ${i} {
    return get_${e}ByIndices(${E(M)});
  }`})(),N=(...O)=>{if(O.length!==p)throw new Error(`indices length must be ${p}`);let M=O.map(h).join(",");return p===0?Y("0u"):p===1?Y(M[0]):(f.get=!0,f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}(${M})`)},V=O=>p<2?Y(O):(f.getByIndices=!0,f.indicesToOffset=!0,`get_${e}ByIndices(${O})`),F=p<2?"":`
  fn set_${e}ByIndices(indices: ${c.indices}, value: ${i}) {
    ${S(`i2o_${e}(indices)`,"value")}
  }`,X=p<2?"":(()=>{let O=d.map(j=>`d${j}: u32`).join(", "),M=d.map(j=>`d${j}`).join(", ");return`
  fn set_${e}(${O}, value: ${i}) {
    set_${e}ByIndices(${E(M)}, value);
  }`})();return{impl:()=>{let O=[],M=!1;return f.offsetToIndices&&(O.push(_),M=!0),f.indicesToOffset&&(O.push($),M=!0),f.broadcastedIndicesToOffset&&(Object.values(G).forEach(j=>O.push(j)),M=!0),f.set&&(O.push(X),M=!0),f.setByIndices&&(O.push(F),M=!0),f.get&&(O.push(k),M=!0),f.getByIndices&&(O.push(w),M=!0),!u&&M&&O.unshift(`const ${y} = ${c.indices}(${r.join(",")});`,`const ${b} = ${c.indices}(${P.computeStrides(r).join(",")});`),O.join(`
`)},type:c,offsetToIndices:v,indicesToOffset:T,broadcastedIndicesToOffset:B,indices:E,indicesGet:D,indicesSet:R,set:(...O)=>{if(O.length!==p+1)throw new Error(`indices length must be ${p}`);let M=O[p];if(typeof M!="string")throw new Error("value must be string");let j=O.slice(0,p).map(h).join(",");return p===0?S("0u",M):p===1?S(j[0],M):(f.set=!0,f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}(${j}, ${M})`)},setByOffset:S,setByIndices:(O,M)=>p<2?S(O,M):(f.setByIndices=!0,f.indicesToOffset=!0,`set_${e}ByIndices(${O}, ${M});`),get:N,getByOffset:Y,getByIndices:V,usage:a,name:e,strides:b,shape:y,rank:p}},A=(e,t,r,a=1)=>Zn(e,t,r,"input",a),U=(e,t,r,a=1)=>Zn(e,t,r,"output",a),Py=(e,t,r)=>Zn(e,t,r,"atomicOutput",1),La=(e,t,r,a=1)=>Zn(e,t,r,"internal",a),Jd=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=Cn){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],a=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||a>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*a>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${a}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let l=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,u=l?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,p=l?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*a}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${a})
  fn main(${u}) {
    ${p}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",a=e.usage==="atomicOutput"?"atomic<i32>":e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${a}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:a}of this.uniforms)if(a&&a>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(a/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(a/4)}>`);else{let l=a==null||a===1?r:`vec${a}<${r}>`;e.push(`${t}:${l}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},ky=(e,t)=>new Jd(e,t)}),Qd,$o,Yd,ep,tp,np,Xe,Ay,Dy,Vt=I(()=>{"use strict";K(),J(),ve(),Q(),Qd=(e,t)=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.");if(t.length!==0&&t.length!==e[0].dims.length)throw new Error(`perm size ${t.length} does not match input rank ${e[0].dims.length}`)},$o=(e,t)=>t.length!==0?t:[...new Array(e).keys()].reverse(),Yd=(e,t)=>P.sortBasedOnPerm(e,$o(e.length,t)),ep=(e,t,r,a)=>{let l=`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let u=0;u<t;++u)l+=`a[${e[u]}]=i[${u}];`;return l+="return a;}"},tp=(e,t)=>{let r=[],a=[];for(let l=0;l<e.length;++l)e[l]!==1&&r.push(e[l]),e[t[l]]!==1&&a.push(t[l]);return{newShape:r,newPerm:a}},np=(e,t)=>{let r=0;for(let a=0;a<e.length;++a)if(t[e[a]]!==1){if(e[a]<r)return!1;r=e[a]}return!0},Xe=(e,t)=>{let r=e.dataType,a=e.dims.length,l=$o(a,t),u=Yd(e.dims,l),p=e.dims,d=u,o=a<2||np(l,e.dims),n;if(o)return n=f=>{let g=A("input",r,p,4),y=U("output",r,d,4);return`
  ${f.registerUniform("output_size","u32").declareVariables(g,y)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    output[global_idx] = input[global_idx];
  }`},{name:"TransposeCopy",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let f=P.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64/4)},programUniforms:[{type:12,data:Math.ceil(f/4)}]}},getShaderSource:n};let{newShape:i,newPerm:s}=tp(e.dims,l),c=P.areEqual(s,[2,3,1]),h=P.areEqual(s,[3,1,2]);if(i.length===2||c||h){p=c?[i[0],i[1]*i[2]]:h?[i[0]*i[1],i[2]]:i,d=[p[1],p[0]];let f=16;return n=g=>{let y=A("a",r,p.length),b=U("output",r,d.length);return`
  ${g.registerUniform("output_size","u32").declareVariables(y,b)}
  var<workgroup> tile : array<array<${b.type.value}, ${f+1}>, ${f}>;
  ${g.mainStart([f,f,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${f} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${f}u + local_id.x;
    let input_row = workgroup_id_x * ${f}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${y.getByIndices(`${y.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${f}u + local_id.x;
    let output_row = workgroup_id_y * ${f}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${b.setByIndices(`${b.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`},{name:"TransposeShared",shaderCache:{inputDependencies:["type"]},getRunData:()=>{let g=P.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(d[1]/f),y:Math.ceil(d[0]/f)},programUniforms:[{type:12,data:g},...W(p,d)]}},getShaderSource:n}}return n=f=>{let g=A("a",r,p.length),y=U("output",r,d.length);return`
  ${f.registerUniform("output_size","u32").declareVariables(g,y)}

  ${ep(l,a,g,y)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${y.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${y.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`},{name:"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let f=P.size(u);return{outputs:[{dims:u,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...W(p,d)]}},getShaderSource:n}},Ay=(e,t)=>{Qd(e.inputs,t.perm),e.compute(Xe(e.inputs[0],t.perm))},Dy=e=>pe({perm:e.perm})}),rp,ip,op,sp,ap,up,lp,dp,pp,cp,it,zy,Ny,Cy,Ry,By,My,Fy,jy,Ly,Vy,k2=I(()=>{"use strict";K(),J(),Q(),Va(),Vt(),rp={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},ip={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},op={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},sp={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},ap=(e,t)=>{let r=[];for(let a=t-e;a<t;++a)r.push(a);return r},up=(e,t)=>{let r=[],a=e.length;for(let u=0;u<a;u++)t.indexOf(u)===-1&&r.push(e[u]);let l=t.map(u=>e[u]);return[r,l]},lp=(e,t)=>{let r=e.length+t.length,a=[],l=0;for(let u=0;u<r;u++)t.indexOf(u)===-1?a.push(e[l++]):a.push(1);return a},dp=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},pp=(e,t)=>{let r=[];if(!dp(e,t)){for(let a=0;a<t;++a)e.indexOf(a)===-1&&r.push(a);e.forEach(a=>r.push(a))}return r},cp=(e,t,r,a,l,u,p)=>{let d=r[0].dims,o=P.size(u),n=P.size(p),i=A("_A",r[0].dataType,d),s=U("output",l,u),c=64;o===1&&(c=256);let h=`
          var<workgroup> aBestValues : array<f32, ${c}>;
       `,f=g=>`
        ${g.registerUniform("reduceSize","u32").declareVariables(i,s)}
        ${h}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${g.mainStart(c)}

          let outputIndex = global_idx / ${c};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${op[a]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${c}) {
           let candidate = f32(${i.getByOffset("offset + k")});
           bestValue = ${rp[a]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${c}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${ip[a]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${s.setByOffset("outputIndex",`${a==="mean"?`${s.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${s.type.storage}(${sp[a]})`}`)};
         }
        }`;return{name:e,shaderCache:{hint:`${t};${c}`,inputDependencies:["type"]},getShaderSource:f,getRunData:()=>({outputs:[{dims:u,dataType:l}],dispatchGroup:{x:o},programUniforms:[{type:12,data:n}]})}},it=(e,t,r,a)=>{let l=e.inputs.length===1?r:na(e.inputs,r),u=l.axes;u.length===0&&!l.noopWithEmptyAxes&&(u=e.inputs[0].dims.map((h,f)=>f));let p=P.normalizeAxes(u,e.inputs[0].dims.length),d=p,o=e.inputs[0],n=pp(d,e.inputs[0].dims.length);n.length>0&&(o=e.compute(Xe(e.inputs[0],n),{inputs:[0],outputs:[-1]})[0],d=ap(d.length,o.dims.length));let[i,s]=up(o.dims,d),c=i;l.keepDims&&(c=lp(i,p)),e.compute(cp(t,l.cacheKey,[o],a,e.inputs[0].dataType,c,s),{inputs:[o]})},zy=(e,t)=>{it(e,"ReduceMeanShared",t,"mean")},Ny=(e,t)=>{it(e,"ReduceL1Shared",t,"l1")},Cy=(e,t)=>{it(e,"ReduceL2Shared",t,"l2")},Ry=(e,t)=>{it(e,"ReduceLogSumExpShared",t,"logSumExp")},By=(e,t)=>{it(e,"ReduceMaxShared",t,"max")},My=(e,t)=>{it(e,"ReduceMinShared",t,"min")},Fy=(e,t)=>{it(e,"ReduceProdShared",t,"prod")},jy=(e,t)=>{it(e,"ReduceSumShared",t,"sum")},Ly=(e,t)=>{it(e,"ReduceSumSquareShared",t,"sumSquare")},Vy=(e,t)=>{it(e,"ReduceLogSumShared",t,"logSum")}}),ot,hp,li,na,st,fp,gp,mp,bp,yp,_p,wp,vp,xp,$p,at,Uy,qy,Gy,Hy,Wy,Ky,Xy,Zy,Jy,Qy,Va=I(()=>{"use strict";K(),J(),ve(),Q(),k2(),ot=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},hp=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],li=(e,t,r,a,l,u,p=!1,d=!1)=>{let o=[],n=r[0].dims,i=n.length,s=P.normalizeAxes(l,i),c=!d&&s.length===0;n.forEach((g,y)=>{c||s.indexOf(y)>=0?p&&o.push(1):o.push(g)});let h=o.length,f=P.size(o);return{name:e,shaderCache:t,getShaderSource:g=>{let y=[],b=A("_A",r[0].dataType,i),m=U("output",u,h),_=a(b,m,s),v=_[2];for(let x=0,$=0;x<i;x++)c||s.indexOf(x)>=0?(p&&$++,v=`for(var j${x}: u32 = 0; j${x} < ${n[x]}; j${x}++) {
                  ${_[2].includes("last_index")?`let last_index = j${x};`:""}
                  ${b.indicesSet("input_indices",x,`j${x}`)}
                  ${v}
                }`):(y.push(`${b.indicesSet("input_indices",x,m.indicesGet("output_indices",$))};`),$++);return`

        ${g.registerUniform("output_size","u32").declareVariables(b,m)}

        ${g.mainStart()}
          ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${m.offsetToIndices("global_idx")};

          ${y.join(`
`)}
          ${_[0]}       // init ops for reduce max/min
          ${_[1]}
          ${v}
          ${_[3]}
          ${_.length===4?m.setByOffset("global_idx","value"):_.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:o,dataType:u}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:[{type:12,data:f},...W(n,o)]})}},na=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),pe({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},st=(e,t,r,a)=>{let l=e.inputs,u=l.length===1?r:na(l,r);e.compute(li(t,{hint:u.cacheKey,inputDependencies:["rank"]},[l[0]],u.noopWithEmptyAxes&&u.axes.length===0?hp:a,u.axes,l[0].dataType,u.keepDims,u.noopWithEmptyAxes),{inputs:[0]})},fp=(e,t)=>{ot(e.inputs),st(e,"ReduceLogSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},gp=(e,t)=>{ot(e.inputs),st(e,"ReduceL1",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},mp=(e,t)=>{ot(e.inputs),st(e,"ReduceL2",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},bp=(e,t)=>{ot(e.inputs),st(e,"ReduceLogSumExp",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},yp=(e,t)=>{ot(e.inputs),st(e,"ReduceMax",t,(r,a,l)=>{let u=[];for(let p=0;p<r.rank;p++)(l.indexOf(p)>=0||l.length===0)&&u.push(r.indicesSet("input_indices",p,0));return[`${u.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},_p=(e,t)=>{ot(e.inputs),st(e,"ReduceMean",t,(r,a,l)=>{let u=1;for(let p=0;p<r.rank;p++)(l.indexOf(p)>=0||l.length===0)&&(u*=e.inputs[0].dims[p]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${a.type.value}(sum / ${u});`]})},wp=(e,t)=>{ot(e.inputs),st(e,"ReduceMin",t,(r,a,l)=>{let u=[];for(let p=0;p<r.rank;p++)(l.indexOf(p)>=0||l.length===0)&&u.push(`input_indices[${p}] = 0;`);return[`${u.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},vp=(e,t)=>{ot(e.inputs),st(e,"ReduceProd",t,(r,a)=>[`var value = ${a.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},xp=(e,t)=>{ot(e.inputs),st(e,"ReduceSum",t,(r,a)=>[`var value = ${a.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},$p=(e,t)=>{ot(e.inputs),st(e,"ReduceSumSquare",t,(r,a)=>[`var t = ${a.type.value}(0); var value = ${a.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},at=(e,t,r)=>{if(t.length===0)return r;let a=1,l=1;for(let u=0;u<t.length;u++)t.indexOf(u)===-1?a*=e[u]:l*=e[u];return l<32&&a>1024},Uy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?_p(e,t):zy(e,t)},qy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?gp(e,t):Ny(e,t)},Gy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?mp(e,t):Cy(e,t)},Hy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?bp(e,t):Ry(e,t)},Wy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?yp(e,t):By(e,t)},Ky=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?wp(e,t):My(e,t)},Xy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?vp(e,t):Fy(e,t)},Zy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?xp(e,t):jy(e,t)},Jy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?$p(e,t):Ly(e,t)},Qy=(e,t)=>{at(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?fp(e,t):Vy(e,t)}}),To,Yy,e0,ra,A2=I(()=>{"use strict";K(),ve(),Va(),To=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},Yy=(e,t)=>{To(e.inputs);let r=(a,l,u)=>{let p=[];for(let d=0;d<a.rank;d++)(u.indexOf(d)>=0||u.length===0)&&p.push(`input_indices[${d}] = 0;`);return[`${p.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",l.setByOffset("global_idx","best_index")]};e.compute(li("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},e0=(e,t)=>{To(e.inputs);let r=(a,l,u)=>{let p=[];for(let d=0;d<a.rank;d++)(u.indexOf(d)>=0||u.length===0)&&p.push(`input_indices[${d}] = 0;`);return[`${p.join(`
`)}`,`var value = ${a.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${a.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${a.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",l.setByOffset("global_idx","best_index")]};e.compute(li("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},ra=e=>pe(e)}),Tp,Vr,Ip,Sp,Op,Tr,Ep,t0,Ua=I(()=>{"use strict";K(),J(),ja(),Q(),Tp=(e,t)=>{let r=e[0],a=e[1],l=e[2],u=e[3],p=e[4],d=e[5];if(p&&d)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let o=r.dims[0],n=r.dims[1],i=r.dims[2];if(l.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(a.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(a.dims[0]!==i)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(l.dims[0]!==a.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let s=l.dims[0]/3,c=s,h=c;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let _ of t.qkvHiddenSizes)if(_%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");s=t.qkvHiddenSizes[0],c=t.qkvHiddenSizes[1],h=t.qkvHiddenSizes[2]}let f=n;if(s!==c)throw new Error("qkv_hidden_sizes first element should be same as the second");if(l.dims[0]!==s+c+h)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let g=0;if(p){if(c!==h)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(p.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(p.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(p.dims[1]!==o)throw new Error('Input "past" second dimension must be batch_size');if(p.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(p.dims[4]!==c/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(g=p.dims[3])}let y=f+g,b=-1,m=0;if(u)throw new Error("Mask not supported");if(p)throw new Error("past is not supported");if(d){if(d.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(d.dims[0]!==o||d.dims[1]!==t.numHeads||d.dims[2]!==n||d.dims[3]!==y)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:o,sequenceLength:n,pastSequenceLength:g,kvSequenceLength:f,totalSequenceLength:y,maxSequenceLength:b,inputHiddenSize:i,hiddenSize:s,vHiddenSize:h,headSize:Math.floor(s/t.numHeads),vHeadSize:Math.floor(h/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},Vr=(e,t,r)=>t&&e?`
      let total_sequence_length_input = u32(${t.getByOffset("0")});
      let present_sequence_length = max(total_sequence_length_input, uniforms.past_sequence_length);
      let is_subsequent_prompt: bool = sequence_length > 1 && sequence_length != total_sequence_length_input;
      let is_first_prompt: bool = is_subsequent_prompt == false && sequence_length == total_sequence_length_input;
      total_sequence_length = u32(${e==null?void 0:e.getByOffset("batchIdx")}) + 1;
      var past_sequence_length: u32 = 0;
      if (is_first_prompt == false) {
        past_sequence_length = total_sequence_length - sequence_length;
      }
       `:`
    ${r?"let past_sequence_length = uniforms.past_sequence_length":""};
    let present_sequence_length = total_sequence_length;
    `,Ip=(e,t,r,a,l,u,p,d)=>{let o=we(p?1:u),n=64,i=u/o;i<n&&(n=32);let s=Math.ceil(u/o/n),c=[{type:12,data:t},{type:12,data:r},{type:12,data:a},{type:12,data:l},{type:12,data:i},{type:12,data:s}],h=Oe(e.dataType,o),f=Se(1,o),g=["type"];p&&g.push("type"),d&&g.push("type");let y=b=>{let m=U("x",e.dataType,e.dims,o),_=[m],v=p?A("seq_lens",p.dataType,p.dims):void 0;v&&_.push(v);let x=d?A("total_sequence_length_input",d.dataType,d.dims):void 0;x&&_.push(x);let $=Se(e.dataType),T=[{name:"batch_size",type:"u32"},{name:"num_heads",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"sequence_length",type:"u32"},{name:"total_sequence_length",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${n}>;
  var<workgroup> thread_sum: array<f32, ${n}>;
  ${b.registerUniforms(T).declareVariables(..._)}
  ${b.mainStart([n,1,1])}
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let sequence_length = uniforms.sequence_length;
    var total_sequence_length = uniforms.total_sequence_length;
    ${Vr(v,x,!1)}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${n}) * uniforms.total_sequence_length + local_offset;
    let seq_causal_length = ${p?"u32(past_sequence_length + workgroup_id.y + 1)":"total_sequence_length"};
    var thread_max_vector = ${f}(-3.4028234663852886e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      thread_max_vector = max(${f}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(o){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.4028234663852886e+38f);
    for (var i = 0u; i < ${n}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${f}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
      sum_vector += exp(${f}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(o){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${o}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${n}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        x[offset + i] = ${m.type.value}(${$}(1.0) / ${$}(seq_causal_length));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < seq_causal_length; i++) {
        var f32input = ${f}(x[offset + i]);
        x[offset + i] = ${m.type.value}(exp(f32input - max_value) / sum);
      }
    }
      ${p?`
        for (var total_seq_id: u32 = seq_causal_length; total_seq_id + local_offset < uniforms.total_sequence_length; total_seq_id++) {
          x[offset + total_seq_id] = ${m.type.value}(${$}(0));
        }`:""};
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${n};${h};${o}`,inputDependencies:g},getShaderSource:y,getRunData:()=>({outputs:[],dispatchGroup:{x:1,y:l,z:t*r},programUniforms:c})}},Sp=(e,t,r,a,l,u,p,d,o)=>{let n=p+u.kvSequenceLength,i=[u.batchSize,u.numHeads,u.sequenceLength,n],s=e>1&&a,c=u.kvNumHeads?u.kvNumHeads:u.numHeads,h=s?[u.batchSize,c,n,u.headSize]:void 0,f=u.nReps?u.nReps:1,g=u.scale===0?1/Math.sqrt(u.headSize):u.scale,y=we(u.headSize),b=u.headSize/y,m=12,_={x:Math.ceil(n/m),y:Math.ceil(u.sequenceLength/m),z:u.batchSize*u.numHeads},v=[{type:12,data:u.sequenceLength},{type:12,data:b},{type:12,data:n},{type:12,data:u.numHeads},{type:12,data:u.headSize},{type:1,data:g},{type:12,data:p},{type:12,data:u.kvSequenceLength},{type:12,data:f}],x=s&&a&&P.size(a.dims)>0,$=["type","type"];x&&$.push("type"),l&&$.push("type"),d&&$.push("type"),o&&$.push("type");let T=[{dims:i,dataType:t.dataType,gpuDataType:0}];s&&T.push({dims:h,dataType:t.dataType,gpuDataType:0});let E=D=>{let R=A("q",t.dataType,t.dims,y),G=A("key",r.dataType,r.dims,y),B=[R,G];if(x){let F=A("past_key",a.dataType,a.dims,y);B.push(F)}l&&B.push(A("attention_bias",l.dataType,l.dims));let S=d?A("seq_lens",d.dataType,d.dims):void 0;S&&B.push(S);let Y=o?A("total_sequence_length_input",o.dataType,o.dims):void 0;Y&&B.push(Y);let w=U("output",t.dataType,i),k=[w];s&&k.push(U("present_key",t.dataType,h,y));let N=Se(1,y),V=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${m}u;

  var<workgroup> tileQ: array<${R.type.storage}, ${m*m}>;
  var<workgroup> tileK: array<${R.type.storage}, ${m*m}>;
  ${D.registerUniforms(V).declareVariables(...B,...k)}
  ${D.mainStart([m,m,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z % uniforms.num_heads;
    let kvHeadIdx = ${f===1?"headIdx":"headIdx / uniforms.n_reps"};
    let kv_num_heads = ${f===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
    let batchIdx = workgroup_id.z / uniforms.num_heads;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let sequence_length = uniforms.M;
    var total_sequence_length = uniforms.N;
    ${Vr(S,Y,!0)}
    let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx;
    let qOffset = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
    ${x&&s?"let pastKeyOffset = absKvHeadIdx * uniforms.past_sequence_length * uniforms.K;":""};
    let kOffset = absKvHeadIdx * uniforms.kv_sequence_length * uniforms.K;
    ${s?"let presentKeyOffset = absKvHeadIdx * uniforms.N * uniforms.K;":""}
    var value = ${N}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${x&&s?`
              if (n + local_id.y < past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else if (n + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
                tileK[idx] = key[kOffset + (n + local_id.y - past_sequence_length) * uniforms.K + w + local_id.x];
              }`:`
          if (n + local_id.y < uniforms.kv_sequence_length) {
            tileK[idx] = key[kOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
          }`}
      ${s?`if (n + local_id.y < present_sequence_length) {
        present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];
      }`:""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
          value += ${N}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    if (global_id.y < uniforms.M && global_id.x < total_sequence_length) {
      let headOffset = workgroup_id.z * uniforms.M * uniforms.N;
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch(y){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${y}`)}})()};
        output[outputIdx] = ${w.type.value} (sum * uniforms.alpha) + ${l?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${y};${l!==void 0};${a!==void 0};${e}`,inputDependencies:$},getRunData:()=>({outputs:T,dispatchGroup:_,programUniforms:v}),getShaderSource:E}},Op=(e,t,r,a,l,u,p=void 0,d=void 0)=>{let o=u+l.kvSequenceLength,n=l.nReps?l.nReps:1,i=l.vHiddenSize*n,s=e>1&&a,c=l.kvNumHeads?l.kvNumHeads:l.numHeads,h=s?[l.batchSize,c,o,l.headSize]:void 0,f=[l.batchSize,l.sequenceLength,i],g=12,y={x:Math.ceil(l.vHeadSize/g),y:Math.ceil(l.sequenceLength/g),z:l.batchSize*l.numHeads},b=[{type:12,data:l.sequenceLength},{type:12,data:o},{type:12,data:l.vHeadSize},{type:12,data:l.numHeads},{type:12,data:l.headSize},{type:12,data:i},{type:12,data:u},{type:12,data:l.kvSequenceLength},{type:12,data:n}],m=s&&a&&P.size(a.dims)>0,_=["type","type"];m&&_.push("type"),p&&_.push("type"),d&&_.push("type");let v=[{dims:f,dataType:t.dataType,gpuDataType:0}];s&&v.push({dims:h,dataType:t.dataType,gpuDataType:0});let x=$=>{let T=A("probs",t.dataType,t.dims),E=A("v",r.dataType,r.dims),D=[T,E];m&&D.push(A("past_value",a.dataType,a.dims));let R=p?A("seq_lens",p.dataType,p.dims):void 0;p&&D.push(R);let G=d?A("total_sequence_length_input",d.dataType,d.dims):void 0;d&&D.push(G);let B=[U("output",t.dataType,f)];s&&B.push(U("present_value",t.dataType,h));let S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"},{name:"n_reps",type:"u32"}];return`
  const TILE_SIZE = ${g}u;
  var<workgroup> tileQ: array<${T.type.value}, ${g*g}>;
  var<workgroup> tileV: array<${T.type.value}, ${g*g}>;
  ${$.registerUniforms(S).declareVariables(...D,...B)}
  ${$.mainStart([g,g,1])}
   let headIdx = workgroup_id.z % uniforms.num_heads;
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let kvHeadIdx = ${n===1?"headIdx":"headIdx / uniforms.n_reps"};
   let kv_num_heads = ${n===1?"uniforms.num_heads":"uniforms.num_heads / uniforms.n_reps"};
   let m = global_id.y;
   let n = global_id.x;
   let sequence_length = uniforms.M;
   var total_sequence_length = uniforms.K;
   ${Vr(R,G,!0)}
   let offsetA = workgroup_id.z * uniforms.M * uniforms.K + m * uniforms.K;
   let absKvHeadIdx = batchIdx * kv_num_heads + kvHeadIdx; // kvHeadIdx is relative to the batch
   ${m&&s?"let pastValueOffset = absKvHeadIdx * uniforms.N * uniforms.past_sequence_length + n;":""};
   let vOffset = absKvHeadIdx * uniforms.N * uniforms.kv_sequence_length + n;
   ${s?"let presentValueOffset = absKvHeadIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${T.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${m&&s?`
        if (w + local_id.y < past_sequence_length) {
          tileV[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else if (w + local_id.y - past_sequence_length < uniforms.kv_sequence_length) {
          tileV[idx] = v[vOffset + (w + local_id.y - past_sequence_length) * uniforms.N];
        }
      `:`
            if (w + local_id.y < uniforms.kv_sequence_length) {
              tileV[idx] = v[vOffset + (w + local_id.y) * uniforms.N];
            }`}
        ${s?`
            if (w + local_id.y < present_sequence_length) {
          present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileV[idx];
        }`:""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < total_sequence_length; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileV[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + headIdx * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${a!==void 0};${e}`,inputDependencies:_},getRunData:()=>({outputs:v,dispatchGroup:y,programUniforms:b}),getShaderSource:x}},Tr=(e,t,r,a,l,u,p,d,o,n,i=void 0,s=void 0)=>{let c=Math.min(e.outputCount,1+(p?1:0)+(d?1:0)),h=c>1?p:void 0,f=c>1?d:void 0,g=c>1?n.pastSequenceLength:0,y=g+n.kvSequenceLength,b=o&&P.size(o.dims)>0?o:void 0,m=[t,r];h&&P.size(h.dims)>0&&m.push(h),b&&m.push(b),i&&m.push(i),s&&m.push(s);let _=e.compute(Sp(c,t,r,h,b,n,g,i,s),{inputs:m,outputs:c>1?[-1,1]:[-1]})[0];e.compute(Ip(_,n.batchSize,n.numHeads,g,n.sequenceLength,y,i,s),{inputs:i&&s?[_,i,s]:[_],outputs:[]});let v=[_,a];f&&P.size(f.dims)>0&&v.push(f),i&&v.push(i),s&&v.push(s),e.compute(Op(c,_,a,f,n,g,i,s),{inputs:v,outputs:c>1?[0,2]:[0]})},Ep=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],a=t.sequenceLength,l=t.inputHiddenSize,u=t.headSize,p=12,d={x:Math.ceil(t.headSize/p),y:Math.ceil(t.sequenceLength/p),z:t.batchSize*t.numHeads},o=[e.inputs[0],e.inputs[1],e.inputs[2]],n=[{type:12,data:a},{type:12,data:l},{type:12,data:u},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],i=s=>{let c=U("output_q",o[0].dataType,r),h=U("output_k",o[0].dataType,r),f=U("output_v",o[0].dataType,r),g=A("input",o[0].dataType,o[0].dims),y=A("weight",o[1].dataType,o[1].dims),b=A("bias",o[2].dataType,o[2].dims),m=g.type.storage,_=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${p}u;
  var<workgroup> tileInput: array<${m}, ${p*p}>;
  var<workgroup> tileWeightQ: array<${m}, ${p*p}>;
  var<workgroup> tileWeightK: array<${m}, ${p*p}>;
  var<workgroup> tileWeightV: array<${m}, ${p*p}>;
  ${s.registerUniforms(_).declareVariables(g,y,b,c,h,f)}
  ${s.mainStart([p,p,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${m}(0);
    var valueK = ${m}(0);
    var valueV = ${m}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:d,programUniforms:n}),getShaderSource:i},{inputs:o,outputs:[-1,-1,-1]})},t0=(e,t)=>{let r=Tp(e.inputs,t),[a,l,u]=Ep(e,r);return Tr(e,a,l,u,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r)}}),Pp,kp,Ap,n0,D2=I(()=>{"use strict";Ne(),K(),J(),ve(),Q(),Pp=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(a,l,u)=>{let p=l.length;if(p!==a.length)throw new Error(`${u}: num dimensions != ${p}`);l.forEach((d,o)=>{if(d!==a[o])throw new Error(`${u}: dim[${o}] do not match`)})};if(e[0].dims.length>1){let a=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,a,"Invalid input scale"),r(e[2].dims,a,"Invalid input B"),r(e[3].dims,a,"Invalid input mean"),r(e[4].dims,a,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},kp=(e,t)=>{let{epsilon:r,spatial:a,format:l}=t,u=e[0].dims,p=a?we(u[u.length-1]):1,d=l==="NHWC"&&u.length>1?p:1,o=P.size(u)/p,n=a,i=n?u.length:u,s=A("x",e[0].dataType,e[0].dims,p),c=A("scale",e[1].dataType,e[1].dims,d),h=A("bias",e[2].dataType,e[2].dims,d),f=A("inputMean",e[3].dataType,e[3].dims,d),g=A("inputVar",e[4].dataType,e[4].dims,d),y=U("y",e[0].dataType,i,p),b=()=>{let _="";if(a)_=`let cOffset = ${u.length===1?"0u":l==="NHWC"?`outputIndices[${u.length-1}] / ${p}`:"outputIndices[1]"};`;else if(l==="NCHW")_=`
            ${y.indicesSet("outputIndices","0","0")}
            let cOffset = ${y.indicesToOffset("outputIndices")};`;else{_=`var cIndices = ${c.type.indices}(0);
                       cIndices[0] = outputIndices[${u.length-1}];`;for(let v=1;v<c.rank;v++)_+=`cIndices[${v}] = outputIndices[${v}];`;_+=`let cOffset = ${c.indicesToOffset("cIndices")};`}return _},m=_=>`
  const epsilon = ${r};
  ${_.registerUniform("outputSize","u32").declareVariables(s,c,h,f,g,y)}
  ${_.mainStart()}
  ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${y.offsetToIndices(`global_idx * ${p}`)};
    ${b()}
    let scale = ${c.getByOffset("cOffset")};
    let bias = ${h.getByOffset("cOffset")};
    let inputMean = ${f.getByOffset("cOffset")};
    let inputVar = ${g.getByOffset("cOffset")};
    let x = ${s.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${y.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${a}_${p}`,inputDependencies:n?["rank","type","type","type","type"]:void 0},getShaderSource:m,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:n?[{type:12,data:o},...W(u)]:[{type:12,data:o}]})}},Ap=e=>pe(e),n0=(e,t)=>{let{inputs:r,outputCount:a}=e,l=Ap({...t,outputCount:a});if(Z.webgpu.validateInputContent&&Pp(r,l),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute(kp(r,l))}}),Dp,zp,r0,z2=I(()=>{"use strict";J(),Q(),Dp=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},zp=e=>{let t=e[0].dims,r=e[0].dims[2],a=P.size(t)/4,l=e[0].dataType,u=A("input",l,t,4),p=A("bias",l,[r],4),d=A("residual",l,t,4),o=U("output",l,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(a/64)}}),getShaderSource:n=>`
  const channels = ${r}u / 4;
  ${n.declareVariables(u,p,d,o)}

  ${n.mainStart()}
    ${n.guardAgainstOutOfBoundsWorkgroupSizes(a)}
    let value = ${u.getByOffset("global_idx")}
      + ${p.getByOffset("global_idx % channels")} + ${d.getByOffset("global_idx")};
    ${o.setByOffset("global_idx","value")}
  }`}},r0=e=>{Dp(e.inputs),e.compute(zp(e.inputs))}}),Np,ue,i0,o0,s0,a0,u0,l0,d0,p0,c0,Cp,h0,f0,g0,m0,pr,b0,ei,y0,_0,w0,v0,x0,$0,T0,I0,S0,O0,E0,P0,k0,A0,D0,z0,N0,Io,C0,ia,oa,R0,B0,M0,Rp,Bp,F0,qa=I(()=>{"use strict";K(),J(),ve(),Q(),Np=(e,t,r,a,l,u,p)=>{let d=Math.ceil(t/4),o="";typeof l=="string"?o=`${l}(a)`:o=l("a");let n=A("inputData",r,[d],4),i=U("outputData",a,[d],4),s=[{name:"vec_size",type:"u32"}];return p&&s.push(...p),`
      ${e.registerUniforms(s).declareVariables(n,i)}

  ${u??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${n.getByOffset("global_idx")};
    ${i.setByOffset("global_idx",o)}
  }`},ue=(e,t,r,a,l,u=e.dataType,p,d)=>{let o=[{type:12,data:Math.ceil(P.size(e.dims)/4)}];return p&&o.push(...p),{name:t,shaderCache:{hint:l,inputDependencies:["type"]},getShaderSource:n=>Np(n,P.size(e.dims),e.dataType,u,r,a,d),getRunData:n=>({outputs:[{dims:e.dims,dataType:u}],dispatchGroup:{x:Math.ceil(P.size(n[0].dims)/64/4)},programUniforms:o})}},i0=e=>{e.compute(ue(e.inputs[0],"Abs","abs"))},o0=e=>{e.compute(ue(e.inputs[0],"Acos","acos"))},s0=e=>{e.compute(ue(e.inputs[0],"Acosh","acosh"))},a0=e=>{e.compute(ue(e.inputs[0],"Asin","asin"))},u0=e=>{e.compute(ue(e.inputs[0],"Asinh","asinh"))},l0=e=>{e.compute(ue(e.inputs[0],"Atan","atan"))},d0=e=>{e.compute(ue(e.inputs[0],"Atanh","atanh"))},p0=e=>pe(e),c0=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(ue(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},Cp=e=>{let t,r,a=e.length>=2&&e[1].data!==0,l=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=a?e[1].getFloat32Array()[0]:-34028234663852886e22,r=l?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=a?e[1].getUint16Array()[0]:64511,r=l?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return pe({min:t,max:r})},h0=(e,t)=>{let r=t||Cp(e.inputs),a=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"Clip",l=>`clamp(${l}, vec4<${a}>(uniforms.min), vec4<${a}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:a},{name:"max",type:a}]),{inputs:[0]})},f0=e=>{e.compute(ue(e.inputs[0],"Ceil","ceil"))},g0=e=>{e.compute(ue(e.inputs[0],"Cos","cos"))},m0=e=>{e.compute(ue(e.inputs[0],"Cosh","cosh"))},pr=e=>pe(e),b0=(e,t)=>{let r=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"Elu",a=>`elu_vf32(${a})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},ei=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,y0=e=>{let t=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,ei(t)))},_0=e=>{e.compute(ue(e.inputs[0],"Exp","exp"))},w0=e=>{e.compute(ue(e.inputs[0],"Floor","floor"))},v0=e=>{let t=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,ei(t)))},x0=(e,t)=>{let r=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"LeakyRelu",a=>`select(leaky_relu_alpha_ * ${a}, ${a}, ${a} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},$0=e=>{e.compute(ue(e.inputs[0],"Not",t=>`!${t}`))},T0=e=>{e.compute(ue(e.inputs[0],"Neg",t=>`-${t}`))},I0=e=>{e.compute(ue(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},S0=e=>{let t=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},O0=e=>{e.compute(ue(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},E0=e=>pe(e),P0=(e,t)=>{let r=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"HardSigmoid",a=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${a} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},k0=e=>{let t=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"HardSwish",r=>`${r} * max(vec4<${t}>(0.0), min(vec4<${t}>(1.0), vec4<${t}>(${t}(1.0 / 6.0)) * ${r} + vec4<${t}>(0.5)))`))},A0=e=>{e.compute(ue(e.inputs[0],"Sin","sin"))},D0=e=>{e.compute(ue(e.inputs[0],"Sinh","sinh"))},z0=e=>{e.compute(ue(e.inputs[0],"Sqrt","sqrt"))},N0=e=>{e.compute(ue(e.inputs[0],"Tan","tan"))},Io=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,C0=e=>{e.compute(ue(e.inputs[0],"Tanh",Io))},ia=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${Io("v")};
}
`,oa=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,R0=e=>{let t=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"FastGelu",oa,ia(t),void 0,e.inputs[0].dataType))},B0=(e,t)=>{let r=Se(e.inputs[0].dataType);return e.compute(ue(e.inputs[0],"ThresholdedRelu",a=>`select(vec4<${r}>(0.0), ${a}, ${a} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},M0=e=>{e.compute(ue(e.inputs[0],"Log","log"))},Rp=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Bp=e=>`quick_gelu_impl(${e})`,F0=(e,t)=>{let r=Se(e.inputs[0].dataType);e.compute(ue(e.inputs[0],"QuickGelu",Bp,Rp(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),Mp,Fp,j0,N2=I(()=>{"use strict";J(),Q(),qa(),Mp=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Fp=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=A("input",e[0].dataType,e[0].dims,4),a=A("bias",e[0].dataType,[e[0].dims[2]],4),l=U("output",e[0].dataType,t,4),u=P.size(t)/4,p=Oe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)}}),getShaderSource:d=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${d.declareVariables(r,a,l)}

  ${ei(p)}

  ${d.mainStart()}
    ${d.guardAgainstOutOfBoundsWorkgroupSizes(u)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${l.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},j0=e=>{Mp(e.inputs),e.compute(Fp(e.inputs))}}),jp,Lp,ut,L0,V0,U0,q0,G0,H0,W0,K0,X0,Z0,C2=I(()=>{"use strict";K(),J(),Q(),jp=(e,t,r,a,l,u,p,d,o,n,i,s)=>{let c,h;typeof d=="string"?c=h=(m,_)=>`${d}((${m}),(${_}))`:typeof d=="function"?c=h=d:(c=d.scalar,h=d.vector);let f=U("outputData",i,a.length,4),g=A("aData",o,t.length,4),y=A("bData",n,r.length,4),b;if(l)if(u){let m=P.size(t)===1,_=P.size(r)===1,v=t.length>0&&t[t.length-1]%4===0,x=r.length>0&&r[r.length-1]%4===0;m||_?b=f.setByOffset("global_idx",h(m?`${g.type.value}(${g.getByOffset("0")}.x)`:g.getByOffset("global_idx"),_?`${y.type.value}(${y.getByOffset("0")}.x)`:y.getByOffset("global_idx"))):b=`
            let outputIndices = ${f.offsetToIndices("global_idx * 4u")};
            let offsetA = ${g.broadcastedIndicesToOffset("outputIndices",f)};
            let offsetB = ${y.broadcastedIndicesToOffset("outputIndices",f)};
            ${f.setByOffset("global_idx",h(p||v?g.getByOffset("offsetA / 4u"):`${g.type.value}(${g.getByOffset("offsetA / 4u")}[offsetA % 4u])`,p||x?y.getByOffset("offsetB / 4u"):`${y.type.value}(${y.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=f.setByOffset("global_idx",h(g.getByOffset("global_idx"),y.getByOffset("global_idx")));else{if(!u)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let m=(_,v,x="")=>{let $=`aData[indexA${v}][componentA${v}]`,T=`bData[indexB${v}][componentB${v}]`;return`
            let outputIndices${v} = ${f.offsetToIndices(`global_idx * 4u + ${v}u`)};
            let offsetA${v} = ${g.broadcastedIndicesToOffset(`outputIndices${v}`,f)};
            let offsetB${v} = ${y.broadcastedIndicesToOffset(`outputIndices${v}`,f)};
            let indexA${v} = offsetA${v} / 4u;
            let indexB${v} = offsetB${v} / 4u;
            let componentA${v} = offsetA${v} % 4u;
            let componentB${v} = offsetB${v} % 4u;
            ${_}[${v}] = ${x}(${c($,T)});
          `};i===9?b=`
            var data = vec4<u32>(0);
            ${m("data",0,"u32")}
            ${m("data",1,"u32")}
            ${m("data",2,"u32")}
            ${m("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${m("outputData[global_idx]",0)}
            ${m("outputData[global_idx]",1)}
            ${m("outputData[global_idx]",2)}
            ${m("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(g,y,f)}

        ${s??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},Lp=(e,t,r,a,l,u,p=r.dataType)=>{let d=r.dims.map(Number),o=a.dims.map(Number),n=!P.areEqual(d,o),i=d,s=P.size(d),c=!1,h=!1,f=[n];if(n){let g=Nn.calcShape(d,o,!1);if(!g)throw new Error("Can't perform binary op on the given tensors");i=g.slice(),s=P.size(i);let y=P.size(d)===1,b=P.size(o)===1,m=d.length>0&&d[d.length-1]%4===0,_=o.length>0&&o[o.length-1]%4===0;f.push(y),f.push(b),f.push(m),f.push(_);let v=1;for(let x=1;x<i.length;x++){let $=d[d.length-x],T=o[o.length-x];if($===T)v*=$;else break}v%4===0?(h=!0,c=!0):(y||b||m||_)&&(c=!0)}else c=!0;return f.push(c),{name:e,shaderCache:{hint:t+f.map(g=>g.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:g=>jp(g,d,o,i,c,n,h,l,r.dataType,a.dataType,p,u),getRunData:()=>({outputs:[{dims:i,dataType:p}],dispatchGroup:{x:Math.ceil(s/64/4)},programUniforms:[{type:12,data:Math.ceil(P.size(i)/4)},...W(d,o,i)]})}},ut=(e,t,r,a,l,u)=>{e.compute(Lp(t,l??"",e.inputs[0],e.inputs[1],r,a,u))},L0=e=>{ut(e,"Add",(t,r)=>`${t}+${r}`)},V0=e=>{ut(e,"Div",(t,r)=>`${t}/${r}`)},U0=e=>{ut(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},q0=e=>{ut(e,"Mul",(t,r)=>`${t}*${r}`)},G0=e=>{let t=A("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;ut(e,"Pow",{scalar:(r,a)=>`pow_custom(${r},${a})`,vector:(r,a)=>`pow_vector_custom(${r},${a})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},H0=e=>{ut(e,"Sub",(t,r)=>`${t}-${r}`)},W0=e=>{ut(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},K0=e=>{ut(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},X0=e=>{ut(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Z0=e=>{ut(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Vp,Up,J0,Q0,R2=I(()=>{"use strict";K(),J(),ve(),Q(),Vp=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,a=e[r],l=a.dataType,u=a.dims.length;e.forEach((p,d)=>{if(d!==r){if(p.dataType!==l)throw new Error("input tensors should be one type");if(p.dims.length!==u)throw new Error("input tensors should have the same shape");p.dims.forEach((o,n)=>{if(n!==t&&o!==a.dims[n])throw new Error("non concat dimensions must match")})}})},Up=(e,t,r,a,l=0)=>{let u=e.reduce((b,m)=>b+P.size(m.dims),0),p=new Array(e.length),d=new Array(e.length),o=new Array(e.length),n=0,i=l,s=[],c=[],h=[{type:12,data:u}];for(let b=0;b<e.length;++b)p[b]=n,d[b]=i,n+=P.size(e[b].dims),i+=e[b].dims[t],c.push(e[b].dims.length),o[b]=A(`input${b}`,a,c[b]),s.push("rank"),h.push({type:12,data:p[b]}),h.push({type:12,data:d[b]});for(let b=0;b<e.length;++b)h.push(...W(e[b].dims));h.push(...W(r));let f=U("output",a,r.length),g=o.map((b,m)=>{let _=`
        let inputOffset = ${`global_idx - uniforms.inputOffset${m}`};
        var outputIndices = ${b.offsetToIndices("inputOffset")};
        ${f.indicesGet("outputIndices",t)} += uniforms.outputAxisOffset${m};
        ${f.setByIndices("outputIndices",b.getByOffset("inputOffset"))}`;return e.length===1?_:m===0?`if (inputIndex == 0u) {${_}}`:m===e.length-1?`else {${_}}`:`else if (inputIndex == ${m}u) {${_}}`}).join(`
`),y=b=>`

  ${(()=>{b.registerUniform("outputSize","u32");for(let m=0;m<e.length;m++)b.registerUniform(`inputOffset${m}`,"u32"),b.registerUniform(`outputAxisOffset${m}`,"u32");return b.declareVariables(...o,f)})()}

  fn calculateInputIndex(global_idx: u32) -> u32 {
    ${o.slice(1).map((m,_)=>`if (global_idx < uniforms.inputOffset${_+1}) {
      return ${_}u;
    }`).join(`
`)}
    return ${e.length-1}u;
  }

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    let inputIndex = calculateInputIndex(global_idx);
    ${g}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:r,dataType:a}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:h}),getShaderSource:y}},J0=(e,t)=>{let r=e.inputs,a=r[0].dims,l=P.normalizeAxis(t.axis,a.length);Vp(r,l);let u=a.slice();u[l]=r.reduce((n,i)=>n+(i.dims.length>l?i.dims[l]:0),0);let p=r.filter(n=>P.size(n.dims)>0);if(p.length===0){e.output(0,u);return}let d=e.deviceLimits.maxStorageBuffersPerShaderStage-1,o=0;for(let n=0;n<p.length;n+=d){let i=p.slice(n,n+d);e.compute(Up(i,l,u,r[0].dataType,o),{inputs:i,outputs:[0]}),o+=i.reduce((s,c)=>s+c.dims[l],0)}},Q0=e=>pe({axis:e.axis})}),yn,_n,wn,Ga,$n=I(()=>{"use strict";K(),J(),yn=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},_n=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},wn=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ga=e=>{let t=(e==null?void 0:e.activation)||"";if(t==="HardSigmoid"){let[r,a]=(e==null?void 0:e.activation_params)||[.2,.5];return{activation:t,alpha:r,beta:a}}else if(t==="Clip"){let[r,a]=(e==null?void 0:e.activation_params)||[$y,Ty];return{activation:t,clipMax:a,clipMin:r}}else if(t==="LeakyRelu"){let[r]=(e==null?void 0:e.activation_params)||[.01];return{activation:t,alpha:r}}return{activation:t}}}),De,Y0,Ha=I(()=>{"use strict";De=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Y0=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),e_,B2=I(()=>{"use strict";e_=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),yr,Wa,Ka=I(()=>{"use strict";K(),J(),Q(),$n(),yr=(e,t,r,a,l)=>{let u=a-r;return`
      ${Array.from({length:r}).map((p,d)=>`
      if (${q(t.shape,d,t.rank)} != 1) {
        ${t.indicesSet(e,d,q(l,d+u,a))}
      } else {
        ${t.indicesSet(e,d,0)}
      }`).join("")}
`},Wa=(e,t,r,a,l=!1,u)=>{let p=e[0].dims,d=e[1].dims,o=p[p.length-2],n=d[d.length-1],i=p[p.length-1],s=we(n),c=we(i),h=we(o),f=P.size(r)/s/h,g=e.length>2,y=a?a.slice(0,-2):r.slice(0,-2),b=[P.size(y),o,n],m=[{type:12,data:f},{type:12,data:o},{type:12,data:n},{type:12,data:i}];_n(t,m),m.push(...W(y,p,d)),g&&m.push(...W(e[2].dims)),m.push(...W(b));let _=v=>{let x=La("batch_dims",e[0].dataType,y.length),$=A("a",e[0].dataType,p.length,c),T=A("b",e[1].dataType,d.length,s),E=U("output",e[0].dataType,b.length,s),D=Oe(E.type.tensor),R=yn(t,E.type.value,D),G=[$,T],B="";if(g){let w=l?s:1;G.push(A("bias",e[2].dataType,e[2].dims.length,w)),B=`${l?`value += bias[col / ${w}];`:`value += ${E.type.value}(bias[row + i]);`}`}let S=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];wn(t,S);let Y=()=>{let w=`var a_data: ${$.type.value};`;for(let k=0;k<c;k++)w+=`
              let b_data${k} = b[(b_offset + (k + ${k}) * uniforms.N + col) / ${s}];`;for(let k=0;k<h;k++){w+=`a_data = a[(a_offset + (row + ${k}) * uniforms.K + k) / ${c}];`;for(let N=0;N<c;N++)w+=`
            values[${k}] = fma(${T.type.value}(a_data${c===1?"":`[${N}]`}), b_data${N}, values[${k}]);
`}return w};return`
  ${v.registerUniforms(S).registerInternalVariables(x).declareVariables(...G,E)}
  ${v.mainStart()}
    ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${s})) * ${s};
    var index1 = global_idx / (uniforms.N / ${s});
    let stride1 = uniforms.M / ${h};
    let row = (index1 % stride1) * ${h};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${x.offsetToIndices("batch")};`}

    var a_indices: ${$.type.indices};
    ${yr("a_indices",$,$.rank-2,x.rank,"batch_indices")}
    ${$.indicesSet("a_indices",$.rank-2,0)}
    ${$.indicesSet("a_indices",$.rank-1,0)}
    let a_offset = ${$.indicesToOffset("a_indices")};

    var b_indices: ${T.type.indices};
    ${yr("b_indices",T,T.rank-2,x.rank,"batch_indices")}
    ${T.indicesSet("b_indices",T.rank-2,0)}
    ${T.indicesSet("b_indices",T.rank-1,0)}
    let b_offset = ${T.indicesToOffset("b_indices")};
    var values: array<${E.type.value}, ${h}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${c}) {
      ${Y()}
    }
    for (var i = 0u; i < ${h}u; i++) {
      var value = values[i];
      ${B}
      ${R}
      let cur_indices = ${E.type.indices}(batch, row + i, col);
      let offset = ${E.indicesToOffset("cur_indices")};
      ${E.setByOffset(`offset / ${s}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${s};${c};${h};${l}`,inputDependencies:g?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(f/64)},programUniforms:m}),getShaderSource:_}}}),qp,Gp,sa,So,Hp,aa,Wp,di,Xa=I(()=>{"use strict";K(),J(),Q(),$n(),Ka(),Ha(),qp=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Gp=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,sa=(e,t,r="f32",a,l=!1,u=32,p=!1,d=32)=>{let o=t[1]*e[1],n=t[0]*e[0],i=l?o:u,s=l?u:o,c=i/t[0],h=u/t[1];if(!((l&&c===4&&e[1]===4||!l&&(c===3||c===4))&&i%t[0]===0&&u%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${l} is true, innerElementSize ${c} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${c} must be 3 or 4.
  tileAWidth ${i} must be divisible by workgroupSize[0]${t[0]}. tileInner ${u} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${c}<${r}>, ${i/c}>, ${s}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${n/e[0]}>, ${u}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${c};
const tileInner = ${u};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${p?"0":"i32(globalId.z)"};
  ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${o};

  let num_tiles = ${p?`${Math.ceil(d/u)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${p?`i32(globalId.z) * ${d}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${h};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${qp(l,a)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${a?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${c===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Gp(l,c)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},So=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Hp=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",aa=(e,t,r="f32",a,l=!1,u=32,p=!1,d=32,o=!1)=>{let n=e[1]*t[1],i=e[0]*t[0],s=l?n:u,c=l?u:n;if(!(c%t[1]===0&&s%t[0]===0&&u%t[1]===0))throw new Error(`tileAHight ${c} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${s} must be divisible by workgroupSize[0]${t[0]}, tileInner ${u} must be divisible by workgroupSize[1]${t[1]}`);let h=c/t[1],f=s/t[0],g=u/t[1],y=o?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${n};
    let globalColStart = i32(workgroupId.x) * ${i};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${c}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${s}; inputCol = inputCol + ${t[0]}) {
          ${So(l,a)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${u}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${i}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${a?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${l?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${n};

let tileRowA = i32(localId.y) * ${h};
let tileColA = i32(localId.x) * ${f};
let tileRowB = i32(localId.y) * ${g};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${h}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${f}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${So(l,a)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${g}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${a?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Hp(l)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${s}>, ${c}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${i}>, ${u}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${u};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${p?"0":"i32(globalId.z)"};
    ${a?`let batchIndices = ${a.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${p?`${Math.ceil(d/u)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${p?`i32(globalId.z) * ${d}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${y}
  }
`},Wp=(e,t,r,a,l=!1)=>{let[u,p,d,o]=a,n=Oe(a[0].type.tensor);return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${u.type.indices}) -> ${De(e,n)} {
      var value = ${De(e,n)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        var aIndices: ${p.type.indices};
        ${yr("aIndices",p,p.rank-2,u.rank,"batchIndices")}
        ${p.indicesSet("aIndices",p.rank-2,"u32(row)")}
        ${p.indicesSet("aIndices",p.rank-1,"u32(colIn)")}
        value = ${p.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${u.type.indices}) -> ${De(e,n)} {
      var value = ${De(e,n)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        var bIndices: ${d.type.indices};
        ${yr("bIndices",d,d.rank-2,u.rank,"batchIndices")}
        ${d.indicesSet("bIndices",d.rank-2,"u32(row)")}
        ${d.indicesSet("bIndices",d.rank-1,"u32(colIn)")}
        value = ${d.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${De(e,n)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${l?"bias[colIn]":`${De(e,n)}(bias[row])`};`:""}
        ${r}
        ${o.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},di=(e,t,r,a,l=!1,u)=>{let p=e[0].dims,d=e[1].dims,o=p.slice(0,-2),n=d.slice(0,-2),i=a?a.slice(0,-2):r.slice(0,-2),s=P.size(i),c=p[p.length-2],h=p[p.length-1],f=d[d.length-1],g=h%4===0&&f%4===0,y=c<=8?[4,1,1]:[4,4,1],b=[8,8,1],m=[Math.ceil(f/b[0]/y[0]),Math.ceil(c/b[1]/y[1]),Math.ceil(s/b[2]/y[2])],_=g?4:1,v=[...o,c,h/_],x=v.length,$=[...n,h,f/_],T=$.length,E=[s,c,f/_],D=[{type:6,data:c},{type:6,data:f},{type:6,data:h}];_n(t,D),D.push(...W(i,v,$));let R=["rank","rank"],G=e.length>2;G&&(D.push(...W(e[2].dims)),R.push("rank")),D.push(...W(E));let B=S=>{let Y=i.length,w=La("batchDims",e[0].dataType,Y,1),k=Oe(e[0].dataType),N=A("a",e[0].dataType,x,_),V=A("b",e[1].dataType,T,_),F=U("result",e[0].dataType,E.length,_),X=[N,V];if(G){let oe=l?_:1;X.push(A("bias",e[2].dataType,e[2].dims.length,oe))}let O=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];wn(t,O);let M=Oe(F.type.tensor),j=yn(t,F.type.value,M),z=Wp(_,G,j,[w,N,V,F],l);return`
  ${S.registerUniforms(O).registerInternalVariables(w).declareVariables(...X,F)}
  ${z}
  ${g?sa(y,b,k,w):aa(y,b,k,w)}
                   `};return{name:"MatMul",shaderCache:{hint:`${y};${t.activation};${g};${l}`,inputDependencies:R},getRunData:()=>({outputs:[{dims:u?u(r):r,dataType:e[0].dataType}],dispatchGroup:{x:m[0],y:m[1],z:m[2]},programUniforms:D}),getShaderSource:B}}}),Kp,t_,M2=I(()=>{"use strict";K(),It(),Q(),$n(),Ha(),B2(),Xa(),Kp=(e,t,r,a,l=!1,u,p=4,d=4,o=4,n="f32")=>{let i=D=>{switch(D){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${n}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},s=D=>{switch(D){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${D} is not supported.`)}},c=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,h=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,f=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",g=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",y=e?"row":"col",b=e?"col":"row",m=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${y} / outWidth;
    let outCol = ${y} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${De(p,n)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${f} && xCol >= 0 && xCol < ${g}) {
      ${c}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${i(p)}
    }
    return resData;`,_=e?t&&a?`
    let col = colIn * ${p};
    ${m}`:`
    let col = colIn * ${p};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${m}
    }
    return ${De(p,n)}(0.0);`:a&&r?`
    let col = colIn * ${p};
    ${m}`:`
    let col = colIn * ${p};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${m}
    }
    return ${De(p,n)}(0.0);`,v=e?a&&r?s(d):`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${s(d)}
    }
    return ${De(d,n)}(0.0);`:`
    let col = colIn * ${d};
    if (row < uniforms.dim_inner && col < uniforms.dim_a_outer) {
      ${s(d)}
    }
    return ${De(d,n)}(0.0);`,x=De(o,n),$=De(e?p:d,n),T=De(e?d:p,n),E=yn(u,x,n);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${$} {
      ${e?_:v}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${T} {
      ${e?v:_}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${x}) {
      let col = colIn * ${o};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${h}
      ${Y0(l)}
      ${E}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},t_=(e,t,r,a,l,u,p,d,o)=>{let n=t.format==="NHWC",i=n?e[0].dims[3]:e[0].dims[1],s=r[0],c=n?r[2]:r[3],h=n?r[1]:r[2],f=n?r[3]:r[1],g=n&&(i%4===0||i%3===0)&&f%4===0,y=n?f:c*h,b=n?c*h:f,m=[8,8,1],_=a<=8?[4,1,1]:[4,4,1],v=[Math.ceil(y/m[0]/_[0]),Math.ceil(b/m[1]/_[1]),Math.ceil(s/m[2]/_[2])];ae("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${v}`);let x=g?n&&i%4!==0?3:4:1,$=m[1]*_[1],T=m[0]*_[0],E=Math.max(m[0]*x,m[1]),D=a%$===0,R=l%T===0,G=u%E===0,B=g?[x,4,4]:[1,1,1],S=[{type:6,data:a},{type:6,data:l},{type:6,data:u},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];_n(t,S),S.push(...W(e[0].dims,e[1].dims));let Y=["rank","rank"];p&&(S.push(...W(e[2].dims)),Y.push("rank")),S.push(...W(r));let w=k=>{let N=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];wn(t,N);let V=g?4:1,F=Oe(e[0].dataType),X=`
      fn setOutputAtIndex(flatIndex : i32, value : ${g?`vec4<${F}>`:F}) {
        result[flatIndex] = ${g?`vec4<${F}>`:F}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${g?`vec4<${F}>`:F}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${g?"/ 4":""}, value);
      }`,O=A("x",e[0].dataType,e[0].dims.length,x===3?1:x),M=A("w",e[1].dataType,e[1].dims.length,V),j=[O,M],z=U("result",e[0].dataType,r.length,V);if(p){let oe=A("bias",e[2].dataType,e[2].dims.length,V);j.push(oe),X+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${g?`vec4<${F}>`:F} {
          return bias[coords.${n?"w":"y"}${g?"/ 4":""}];
        }`}return`
        ${e_("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${k.registerUniforms(N).declareVariables(...j,z)}
        ${X}
        ${Kp(n,D,R,G,p,t,B[0],B[1],B[2],F)}
        ${g?sa(_,m,F,void 0,!n,E):aa(_,m,F,void 0,!n,E,!1,void 0,d)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${x};${g};${D};${R};${G};${$};${T};${E}`,inputDependencies:Y},getRunData:()=>({outputs:[{dims:o?o(r):r,dataType:e[0].dataType}],dispatchGroup:{x:v[0],y:v[1],z:v[2]},programUniforms:S}),getShaderSource:w}}}),Xp,Oo,Jn,Zp,Eo,Jp,n_,r_,F2=I(()=>{"use strict";K(),It(),J(),Q(),$n(),Ha(),Xp=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Oo=e=>typeof e=="number"?[e,e,e]:e,Jn=(e,t)=>t<=1?e:e+(e-1)*(t-1),Zp=(e,t,r,a=1)=>{let l=Jn(t,a);return Math.floor((e[0]*(r-1)-r+l)/2)},Eo=(e,t,r,a,l)=>{l==null&&(l=Zp(e,t[0],a[0]));let u=[0,0,0,r];for(let p=0;p<3;p++)e[p]+2*l>=t[p]&&(u[p]=Math.trunc((e[p]-t[p]+2*l)/a[p]+1));return u},Jp=(e,t,r,a,l,u,p,d,o,n)=>{let i,s,c,h;if(e==="VALID"&&(e=0),typeof e=="number"){i={top:e,bottom:e,left:e,right:e,front:e,back:e};let f=Eo([t,r,a,1],[d,o,n],1,[l,u,p],e);s=f[0],c=f[1],h=f[2]}else if(Array.isArray(e)){if(!e.every((g,y,b)=>g===b[0]))throw Error(`Unsupported padding parameter: ${e}`);i={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let f=Eo([t,r,a,1],[d,o,n],1,[l,u,p],e[0]);s=f[0],c=f[1],h=f[2]}else if(e==="SAME_UPPER"){s=Math.ceil(t/l),c=Math.ceil(r/u),h=Math.ceil(a/p);let f=(s-1)*l+d-t,g=(c-1)*u+o-r,y=(h-1)*p+n-a,b=Math.floor(f/2),m=f-b,_=Math.floor(g/2),v=g-_,x=Math.floor(y/2),$=y-x;i={top:_,bottom:v,left:x,right:$,front:b,back:m}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:i,outDepth:s,outHeight:c,outWidth:h}},n_=(e,t,r,a,l,u=!1,p="channelsLast")=>{let d,o,n,i,s;if(p==="channelsLast")[d,o,n,i,s]=e;else if(p==="channelsFirst")[d,s,o,n,i]=e;else throw new Error(`Unknown dataFormat ${p}`);let[c,,h,f,g]=t,[y,b,m]=Oo(r),[_,v,x]=Oo(a),$=Jn(h,_),T=Jn(f,v),E=Jn(g,x),{padInfo:D,outDepth:R,outHeight:G,outWidth:B}=Jp(l,o,n,i,y,b,m,$,T,E),S=u?c*s:c,Y=[0,0,0,0,0];return p==="channelsFirst"?Y=[d,S,R,G,B]:p==="channelsLast"&&(Y=[d,R,G,B,S]),{batchSize:d,dataFormat:p,inDepth:o,inHeight:n,inWidth:i,inChannels:s,outDepth:R,outHeight:G,outWidth:B,outChannels:S,padInfo:D,strideDepth:y,strideHeight:b,strideWidth:m,filterDepth:h,filterHeight:f,filterWidth:g,effectiveFilterDepth:$,effectiveFilterHeight:T,effectiveFilterWidth:E,dilationDepth:_,dilationHeight:v,dilationWidth:x,inShape:e,outShape:Y,filterShape:t}},r_=(e,t,r,a,l,u)=>{let p=u==="channelsLast",d=p?e[0].dims[3]:e[0].dims[1],o=!1,n=[64,1,1],i={x:r.map((m,_)=>_)},s=[Math.ceil(Xp(i.x.map(m=>r[m]))/n[0]),1,1];ae("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${s}`);let c=o?p&&d%4!==0?3:4:1,h=P.size(r),f=[{type:12,data:h},{type:12,data:a},{type:12,data:l},{type:12,data:t.strides},{type:12,data:t.dilations}];_n(t,f),f.push(...W(e[0].dims,e[1].dims));let g=["rank","rank"],y=e.length===3;y&&(f.push(...W(e[2].dims)),g.push("rank")),f.push(...W(r));let b=m=>{let _=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:a.length},{name:"pads",type:"u32",length:l.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];wn(t,_);let v=o?4:1,x=Oe(e[0].dataType),$=A("x",e[0].dataType,e[0].dims.length,c===3?1:c),T=A("W",e[1].dataType,e[1].dims.length,v),E=[$,T],D=U("result",e[0].dataType,r.length,v),R="";if(y){let S=A("bias",e[2].dataType,e[2].dims.length,v);E.push(S),R+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${o?`vec4<${x}>`:x} {
          return bias[${p?q("coords",4,5):q("coords",1,5)}${o?"/ 4":""}];
        }`}let G=De(c,x),B=yn(t,G,x);return`
            ${R}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${x} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${$.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> ${x} {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${T.getByIndices("aIndices")};
            }
          ${m.registerUniforms(_).declareVariables(...E,D)}
          ${m.mainStart()}
          ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${D.offsetToIndices("global_idx")};
              let batch = ${q("coords",0,$.rank)};
              let d2 = ${p?q("coords",$.rank-1,$.rank):q("coords",1,$.rank)};
              let xFRCCorner = vec3<u32>(${p?q("coords",1,$.rank):q("coords",2,$.rank)},
              ${p?q("coords",2,$.rank):q("coords",3,$.rank)},
              ${p?q("coords",3,$.rank):q("coords",4,$.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${p?q("uniforms.x_shape",1,$.rank):q("uniforms.x_shape",2,$.rank)};
              let xShapeZ = ${p?q("uniforms.x_shape",2,$.rank):q("uniforms.x_shape",3,$.rank)};
              let xShapeW = ${p?q("uniforms.x_shape",3,$.rank):q("uniforms.x_shape",4,$.rank)};
              let xShapeU = ${p?q("uniforms.x_shape",4,$.rank):q("uniforms.x_shape",1,$.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = ${x}(0);
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${p?`let xValues = vec4<${x}>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<${x}>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<${x}>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${p?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${p?`let xValues = vec2<${x}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<${x}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<${x}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${p?`let xValues = vec3<${x}>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<${x}>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<${x}>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${y?"value = value + getBiasByOutputCoords(coords)":""};
              ${B}
              result[global_idx] = ${x}(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${p};${c};${y}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:s[0],y:s[1],z:s[2]},programUniforms:f}),getShaderSource:b}}}),i_,o_,j2=I(()=>{"use strict";K(),J(),Q(),$n(),i_=(e,t,r,a)=>{let l=e.length>2,u=l?"value += b[output_channel];":"",p=e[0].dims,d=e[1].dims,o=t.format==="NHWC",n=o?r[3]:r[1],i=n/t.group,s=o&&i>=4?we(n):1,c=P.size(r)/s,h=[{type:12,data:c},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:i}];_n(t,h),h.push(...W(p,[d[0],d[1],d[2],d[3]/s]));let f=l?["rank","rank","rank"]:["rank","rank"];h.push(...W([r[0],r[1],r[2],r[3]/s]));let g=y=>{let b=U("output",e[0].dataType,r.length,s),m=Oe(b.type.tensor),_=yn(t,b.type.value,m),v=A("x",e[0].dataType,p.length),x=A("w",e[1].dataType,d.length,s),$=[v,x];l&&$.push(A("b",e[2].dataType,e[2].dims,s));let T=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];wn(t,T);let E=o?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${v.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${x.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${v.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${x.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${y.registerUniforms(T).declareVariables(...$,b)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${o?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${o?1:2}], outputIndices[${o?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${s} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${o?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${E}
    ${u}
    ${_}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${s}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:g}},o_=(e,t,r,a)=>{let l=e.length>2,u=we(r[3]),p=we(r[2]),d=P.size(r)/u/p,o=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/u],n=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/u],i=[r[0],r[1],r[2],r[3]/u],s=[{type:12,data:d},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];_n(t,s),s.push(...W(o,n,i));let c=(p-1)*t.strides[1]+n[1],h=f=>{let g=U("output",e[0].dataType,i.length,u),y=Oe(g.type.tensor),b=yn(t,g.type.value,y),m=A("x",e[0].dataType,o.length,u),_=A("w",e[1].dataType,n.length,u),v=[m,_];l&&v.push(A("b",e[2].dataType,e[2].dims,u));let x=l?"value += b[output_channel];":"",$=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return wn(t,$),`
  ${f.registerUniforms($).declareVariables(...v,g)}
  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${p}u;
    let col = (index1 % width1) * ${p}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${m.type.value}, ${c}>;
    var values: array<${g.type.value}, ${p}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${n[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${c}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${m.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${m.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${n[1]}; w_width++) {
          let w_val = ${_.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${p}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${p}u; i++) {
      var value = values[i];
      ${x}
      ${b}
      ${g.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${u};${p};${c};${n[0]};${n[1]}`,inputDependencies:l?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:a?a(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:s}),getShaderSource:h}}}),Qp,Ur,Yp,qr,ua,Po,ec,tc,la,L2=I(()=>{"use strict";J(),M2(),F2(),Xa(),j2(),$n(),Ka(),Vt(),Qp=(e,t,r,a,l,u)=>{let p=e[0],d=e.slice(u?1:2,u?3:4),o=d.length,n=t[0],i=t.slice(2).map((c,h)=>c+(c-1)*(r[h]-1)),s=d.map((c,h)=>c+a[h]+a[h+o]).map((c,h)=>Math.floor((c-i[h]+l[h])/l[h]));return s.splice(0,0,p),s.splice(u?3:1,0,n),s},Ur=[2,3,1,0],Yp=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[1]*t.group;if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let l=e[0].dims.length-2;if(t.dilations.length!==l)throw new Error(`dilations should be ${l}D`);if(t.strides.length!==l)throw new Error(`strides should be ${l}D`);if(t.pads.length!==l*2)throw new Error(`pads should be ${l*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},qr=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let u=2;u<t[1].dims.length;++u)r[u-2]===0&&(r[u-2]=t[1].dims[u]);let a=e.pads.slice();ui.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,a,e.format==="NHWC",e.autoPad);let l=Object.assign({},e);return Object.assign(l,{kernelShape:r,pads:a}),l},ua=e=>{let t=Ga(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],l=e.dilations,u=e.group,p=e.kernel_shape,d=e.pads,o=e.strides,n=e.w_is_const();return{autoPad:a,format:r,dilations:l,group:u,kernelShape:p,pads:d,strides:o,wIsConst:n,...t,cacheKey:`${e.format};${t.activation};`}},Po=(e,t,r,a)=>{let l=r.format==="NHWC",u=Qp(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,l);if(r.group!==1){let $=[t[0]];if(l){let T=e.kernelCustomData.wT??e.compute(Xe(t[1],Ur),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=T),$.push(T)}else $.push(t[1]);t.length===3&&$.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&l&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(o_($,r,u,a),{inputs:$}):e.compute(i_($,r,u,a),{inputs:$});return}let p=t.length===3,d=t[0].dims[l?1:2],o=t[0].dims[l?2:3],n=t[0].dims[l?3:1],i=t[1].dims[2],s=t[1].dims[3],c=u[l?1:2],h=u[l?2:3],f=u[l?3:1],g=l&&i===d&&s===o&&r.pads[0]===0&&r.pads[1]===0;if(g||i===1&&s===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let $=u[0],T,E,D,R=[];if(l){let S=e.kernelCustomData.wT??e.compute(Xe(t[1],Ur),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=S),g){let Y=d*o*n;T=t[0].reshape([1,$,Y]),E=S.reshape([1,Y,f]),D=[1,$,f]}else T=t[0].reshape([$,d*o,n]),E=S.reshape([1,n,f]),D=[$,c*h,f];R.push(T),R.push(E)}else T=t[0].reshape([$,n,d*o]),E=t[1].reshape([1,f,n]),D=[$,f,c*h],R.push(E),R.push(T);p&&R.push(t[2]);let G=D[2],B=R[0].dims[R[0].dims.length-1];G<8&&B<8?e.compute(Wa(R,r,u,D,l,a),{inputs:R}):e.compute(di(R,r,u,D,l,a),{inputs:R});return}let y=!0,b=e.kernelCustomData.wT??e.compute(Xe(t[1],Ur),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let m=[t[0],b];p&&m.push(t[2]);let _=l?c*h:f,v=l?f:c*h,x=i*s*n;e.compute(t_(m,r,u,_,v,x,p,y,a),{inputs:m})},ec=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let l=[0,t.pads[0],0,t.pads[1]],u=[1].concat(t.strides),p=[1].concat(t.dilations),d=[1].concat(t.kernelShape),o=qr({...t,pads:l,strides:u,dilations:p,kernelShape:d},a);Po(e,a,o,n=>r?[n[0],n[2],n[3]]:[n[0],n[1],n[3]])},tc=(e,t,r)=>{let a=r.format==="NHWC"?"channelsLast":"channelsFirst",l=qr(r,t),u=r.autoPad==="NOTSET"?r.pads:r.autoPad,p=n_(t[0].dims,t[1].dims,r.strides,r.dilations,u,!1,a);e.compute(r_(t,l,p.outShape,[p.filterDepth,p.filterHeight,p.filterWidth],[p.padInfo.front,p.padInfo.top,p.padInfo.left],a))},la=(e,t)=>{if(Yp(e.inputs,t),e.inputs[0].dims.length===3)ec(e,t);else if(e.inputs[0].dims.length===5)tc(e,e.inputs,t);else{let r=qr(t,e.inputs);Po(e,e.inputs,r)}}}),s_,V2=I(()=>{"use strict";K(),It(),J(),Q(),s_=(e,t,r)=>{let a=e.length>2,l=t.outputShape,u=t.format==="NHWC",p=t.group,d=e[1].dims,o=d[2]/p,n=d[3],i=u?we(o):1,s=u&&n===1&&o>=4,c=s?Math.floor(o/4)*4:Math.floor(o/i)*i,h=o-c,f=u?we(n):1,g=u?n===1?i:f:1,y=P.size(l)/f,b=[Math.ceil(y/64),1,1];ae("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${b}`);let m=["rank","rank"],_=[t.strides[0],t.strides[1]],v=[t.kernelShape[u?1:2],t.kernelShape[u?2:3]],x=[t.dilations[0],t.dilations[1]],$=[v[0]+(t.dilations[0]<=1?0:(t.kernelShape[u?1:2]-1)*(t.dilations[0]-1)),v[1]+(t.dilations[1]<=1?0:(t.kernelShape[u?2:3]-1)*(t.dilations[1]-1))],T=[$[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),$[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],E=[{type:12,data:y},{type:12,data:_},{type:12,data:v},{type:12,data:x},{type:12,data:$},{type:6,data:T},{type:12,data:c},{type:12,data:o},{type:12,data:n},...W(e[0].dims,e[1].dims)];a&&(E.push(...W(e[2].dims)),m.push("rank")),E.push(...W(l));let D=R=>{let G=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:_.length},{name:"filter_dims",type:"u32",length:v.length},{name:"dilations",type:"u32",length:v.length},{name:"effective_filter_dims",type:"u32",length:$.length},{name:"pads",type:"i32",length:T.length},{name:"input_channels_per_group_int",type:"u32"},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],B=Oe(e[0].dataType),S=u?1:2,Y=u?2:3,w=u?3:1,k=A("W",e[1].dataType,e[1].dims.length,g),N=A("Dy",e[0].dataType,e[0].dims.length,i),V=[N,k];a&&V.push(A("bias",e[2].dataType,[l[w]].length,f));let F=U("result",e[0].dataType,l.length,f),X=()=>{let j="";if(s)i===4?j+=`
        let xValue = ${N.getByOffset("x_offset")};
        let wValue = ${k.getByOffset("w_offset")};
        dotProd = dotProd + dot(xValue, wValue);
        x_offset += 1u;
        w_offset += 1u;`:i===2?j+=`
          dotProd = dotProd + dot(vec4<${B}>(${N.getByOffset("x_offset")}, ${N.getByOffset("x_offset + 1u")}), vec4<${B}>(${k.getByOffset("w_offset")}, ${k.getByOffset("w_offset + 1u")}));
          x_offset += 2u;
          w_offset += 2u;`:i===1&&(j+=`
          dotProd = dotProd + dot(vec4<${B}>(${N.getByOffset("x_offset")}, ${N.getByOffset("x_offset + 1u")}, ${N.getByOffset("x_offset + 2u")}, ${N.getByOffset("x_offset + 3u")}), vec4<${B}>(${k.getByOffset("w_offset")}, ${k.getByOffset("w_offset + 1u")}, ${k.getByOffset("w_offset + 2u")}, ${k.getByOffset("w_offset + 3u")}));
          x_offset += 4u;
          w_offset += 4u;`);else if(j+=`
                  let xValue = ${u?N.getByOffset(`${N.indicesToOffset(`${N.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i}`):N.get("batch","inputChannel","idyR","idyC")};
        `,i===1)j+=`
          let w_offset = ${k.indicesToOffset(`${k.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel, wOutChannel)`)};
          let wValue = ${k.getByOffset(`w_offset / ${g}`)};
          dotProd = dotProd + xValue * wValue;`;else for(let z=0;z<i;z++)j+=`
            let wValue${z} = ${k.getByOffset(`${k.indicesToOffset(`${k.type.indices}(u32(wRPerm), u32(wCPerm), inputChannel + ${z}, wOutChannel)`)} / ${g}`)};
            dotProd = dotProd + xValue[${z}] * wValue${z};`;return j},O=()=>{if(h===0)return"";if(!s)throw new Error(`packInputAs4 ${s} is not true.`);let j="";if(i===1){j+="dotProd = dotProd";for(let z=0;z<h;z++)j+=`
            + ${N.getByOffset(`x_offset + ${z}`)} * ${k.getByOffset(`w_offset + ${z}`)}`;j+=";"}else if(i===2){if(h!==2)throw new Error(`Invalid inputChannelsRemainder ${h}.`);j+=`
          let xValue = ${N.getByOffset("x_offset")};
          let wValue = ${k.getByOffset("w_offset")};
          dotProd = dotProd + dot(xValue, wValue);`}return j},M=`
            let outputIndices = ${F.offsetToIndices(`global_idx * ${f}`)};
            let batch = ${F.indicesGet("outputIndices",0)};
            let d1 = ${F.indicesGet("outputIndices",w)};
            let r = ${F.indicesGet("outputIndices",S)};
            let c = ${F.indicesGet("outputIndices",Y)};
            let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
            let dyRCorner = dyCorner.x;
            let dyCCorner = dyCorner.y;
            let groupId = d1 / uniforms.output_channels_per_group;
            let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
            // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
            // ? = to be determined. : = across all values in that axis.
            var dotProd = ${F.type.value}(0.0);
            var wR: u32 = 0;
            if (uniforms.dilations.x == 1) {
              // Minimum wR >= 0 that satisfies (dyRCorner + wR) % (uniforms.strides.x) == 0
              wR = u32(((dyRCorner + i32(uniforms.strides.x) - 1) / i32(uniforms.strides.x)) * i32(uniforms.strides.x) - dyRCorner);
            }
            for (; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
              if (wR % uniforms.dilations.x != 0) {
                continue;
              }
              let dyR = (${B}(dyRCorner) + ${B}(wR)) / ${B}(uniforms.strides[0]);
              let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
              if (dyR < 0.0 || dyR >= ${B}(uniforms.Dy_shape[${S}]) || fract(dyR) > 0.0 ||
                  wRPerm < 0) {
                continue;
              }
              let idyR: u32 = u32(dyR);
              var wC: u32 = 0;
              if (uniforms.dilations.y == 1) {
                // Minimum wC >= 0 that satisfies (dyCCorner + wC) % (uniforms.strides.y) == 0
                wC = u32(((dyCCorner + i32(uniforms.strides.y) - 1) / i32(uniforms.strides.y)) * i32(uniforms.strides.y) - dyCCorner);
              }
              for (; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
                if (wC % uniforms.dilations.y != 0) {
                  continue;
                }
                let dyC = (${B}(dyCCorner) + ${B}(wC)) / ${B}(uniforms.strides.y);
                let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
                if (dyC < 0.0 || dyC >= ${B}(uniforms.Dy_shape[${Y}]) ||
                    fract(dyC) > 0.0 || wCPerm < 0) {
                  continue;
                }
                let idyC: u32 = u32(dyC);
                var inputChannel = groupId * uniforms.input_channels_per_group;
                ${s?`
                var x_offset = ${N.indicesToOffset(`${N.type.indices}(batch, idyR, idyC, inputChannel)`)} / ${i};
                var w_offset = ${k.indicesToOffset(`${k.type.indices}(wRPerm, wCPerm, inputChannel, wOutChannel)`)} / ${g};
                  `:""}
                for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group_int; d2 = d2 + ${s?4:i}) {
                  ${X()}
                  inputChannel = inputChannel + ${s?4:i};
                }
                ${O()}
                wC = wC + uniforms.strides.y - 1;
              }
              wR = wR + uniforms.strides[0] - 1;
            }
            let value = dotProd${a?` + bias[d1 / ${f}]`:""};
            ${F.setByOffset("global_idx","value")};
          `;return`
    ${R.registerUniforms(G).declareVariables(...V,F)}
      ${R.mainStart()}
      ${R.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
    ${M}}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};${i}${g}${f}${s}${h}`,inputDependencies:m},getRunData:()=>({dispatchGroup:{x:b[0],y:b[1],z:b[2]},outputs:[{dims:r?r(l):l,dataType:e[0].dataType}],programUniforms:E}),getShaderSource:D}}}),nc,rc,ic,ko,a_,oc,Ao,sc,u_,U2=I(()=>{"use strict";V2(),$n(),Vt(),nc=(e,t,r,a,l,u)=>(e-1)*t+r+(a-1)*l+1-u,rc=(e,t,r,a,l)=>{let u=Math.floor(e/2);t==="SAME_UPPER"?(r[a]=u,r[l]=e-u):t==="SAME_LOWER"&&(r[a]=e-u,r[l]=u)},ic=(e,t,r,a,l,u,p,d,o,n)=>{let i=e.length-2,s=n.length===0;o.length<i&&o.push(...Array(i-o.length).fill(0));let c=e[0],h=t[d?3:1]*l;for(let f=0,g=e.length-i-(d?1:0);f<i;++f,++g){let y=e[g],b=s?y*p[f]:n[f],m=nc(y,p[f],u[f],t[g],r[f],b);rc(m,a,u,f,f+i),s&&n.push(p[f]*(y-1)+o[f]+(t[g]-1)*r[f]+1-u[f]-u[f+i])}n.splice(0,0,c),n.splice(d?3:1,0,h)},ko=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((s,c)=>s*c,1)===0){r.length=0;for(let s=2;s<t[1].dims.length;++s)r.push(t[1].dims[s])}let a=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(a?3:1,0,t[1].dims[1]);let l=e.pads.slice(),u=e.outputShape.slice(),p=e.outputPadding.slice(),d=t[0].dims,o=e.dilations.slice();if(o.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;o=new Array(s).fill(1)}let n=e.strides.slice();if(n.reduce((s,c)=>s+c,0)===0){let s=t[0].dims.length-2;n=new Array(s).fill(1)}ic(d,r,o,e.autoPad,e.group,l,n,a,p,u);let i=Object.assign({},e);return Object.assign(i,{kernelShape:r,pads:l,outputPadding:p,outputShape:u,dilations:o,strides:n}),i},a_=e=>{let t=Ga(e),r=e.format,a=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],l=e.dilations,u=e.group??1,p=e.kernelShape,d=e.pads,o=e.strides,n=e.wIsConst(),i=e.outputPadding,s=e.outputShape;return{autoPad:a,format:r,dilations:l,group:u,kernelShape:p,outputPadding:i,outputShape:s,pads:d,strides:o,wIsConst:n,...t,cacheKey:`${e.format};${t.activation};`}},oc=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],a=e[1].dims[0];if(r!==a)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let l=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==l))throw new Error("invalid bias");let u=e[0].dims.length-2;if(t.dilations.reduce((p,d)=>p+d,0)>0&&t.dilations.length!==u)throw new Error(`dilations should be ${u}D`);if(t.strides.reduce((p,d)=>p+d,0)>0&&t.strides.length!==u)throw new Error(`strides should be ${u}D`);if(t.pads.reduce((p,d)=>p+d,0)>0&&t.pads.length!==u*2)throw new Error(`pads should be ${u*2}D`);if(t.outputPadding.length!==u&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${u}D`);if(t.kernelShape.reduce((p,d)=>p+d,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},Ao=(e,t,r,a)=>{let l=e.kernelCustomData.wT??e.compute(Xe(t[1],[2,3,0,1]),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=l);let u=[t[0],l];t.length===3&&u.push(t[2]),e.compute(s_(u,r,a),{inputs:u})},sc=(e,t)=>{let r=t.format==="NHWC",a=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&a.push(e.inputs[2]);let l=t.kernelShape;(l.length===0||l[0]===0)&&(l=[e.inputs[1].dims[2]]);let u=t.dilations;(u.length===0||u[0]===0)&&(u=[1]);let p=t.strides;(p.length===0||p[0]===0)&&(p=[1]);let d=t.pads;d.length===0&&(d=[0,0]),d=[0,d[0],0,d[1]],p=[1].concat(p),u=[1].concat(u),l=[1].concat(l);let o=t.outputPadding;o=[0].concat(o);let n=ko({...t,pads:d,strides:p,dilations:u,kernelShape:l,outputPadding:o},a);Ao(e,a,n,i=>r?[i[0],i[2],i[3]]:[i[0],i[1],i[3]])},u_=(e,t)=>{if(oc(e.inputs,t),e.inputs[0].dims.length===3)sc(e,t);else{let r=ko(t,e.inputs);Ao(e,e.inputs,r)}}}),ac,l_,d_,q2=I(()=>{"use strict";K(),J(),ve(),Q(),ac=(e,t,r,a)=>{let l=P.size(t),u=t.length,p=A("input",e,u),d=U("output",e,u),o=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),n=P.normalizeAxis(o,u),i=s=>{let c=` i32(${p.indicesGet("inputIndices","uniforms.axis")}) `,h=q("uniforms.input_shape","uniforms.axis",u),f=a.reverse?c+(a.exclusive?" + 1":""):"0",g=a.reverse?h:c+(a.exclusive?"":" + 1");return`
                ${s.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(p,d)}
                ${s.mainStart()}
                  ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${d.offsetToIndices("global_idx")};
                  var sum = ${d.type.value}(0);
                  let first : i32 = ${f};
                  let last : i32 = ${g};
                  for (var i : i32 = first; i < last; i++) {
                    ${p.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${p.getByIndices("inputIndices")};
                  }
                  ${d.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:a.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:[{type:12,data:l},{type:12,data:n},...W(t,t)]}),getShaderSource:i}},l_=(e,t)=>{let r=e.inputs[0].dims,a=e.inputs[0].dataType,l=e.inputs[1];e.compute(ac(a,r,l,t),{inputs:[0]})},d_=e=>{let t=e.exclusive===1,r=e.reverse===1;return pe({exclusive:t,reverse:r})}}),uc,lc,dc,p_,c_,G2=I(()=>{"use strict";K(),J(),ve(),Q(),uc=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},lc=(e,t,r,a)=>{let l=[];l.push(`fn perm(i: ${a.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let u=0;u<t;++u)l.push(r.indicesSet("a",e[u],`i[${u}]`));return l.push("return a;}"),l.join(`
`)},dc=(e,t)=>{let r,a,l,u,p,d,o=t.format==="NHWC",n=t.blocksize,i=t.mode==="DCR";o?([r,a,l,u]=e.dims,p=i?[r,a,l,n,n,u/n**2]:[r,a,l,u/n**2,n,n],d=i?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,a,l,u]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],p=i?[r,n,n,u/n**2,a,l]:[r,u/n**2,n,n,a,l],d=i?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let s=e.reshape(p),c=s.dims.length,h=e.dataType,f=A("a",h,c),g=U("output",h,c),y=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(f,g)}

  ${lc(d,c,f,g)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${g.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${g.setByOffset("global_idx",f.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let m=o?[r,a*n,l*n,u/n**2]:[r,u/n**2,a*n,l*n],_=P.size(m),v=s.dims,x=P.sortBasedOnPerm(v,d);return{outputs:[{dims:m,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(_/64)},programUniforms:[{type:12,data:_},...W(v,x)]}},getShaderSource:y}},p_=(e,t)=>{uc(e.inputs),e.compute(dc(e.inputs[0],t))},c_=e=>pe({blocksize:e.blocksize,mode:e.mode,format:e.format})}),vt,Qn,Gr,Do,Pt,pc,cc,hc,zo,No,Co,fc,gc,Ro,mc,h_,f_,H2=I(()=>{"use strict";K(),J(),ve(),Q(),vt=256,Qn=512,Gr=2*Math.PI,Do=e=>{let t=[],r=e;for(let a of[4,2,3,5])for(;r%a===0;)t.push(a),r/=a;return r===1?t:void 0},Pt=e=>{let t=e.toPrecision(9);return/[.eE]/.test(t)?t:`${t}.0`},pc=(e,t,r,a,l)=>{let u=r/e,p=Qn-a,d=n=>`smem[${p}u + base + ${n*t}u]`,o=`  for (var t = local_idx; t < ${u}u; t += ${vt}u) {
`;o+=`    let twiddleIndex = t % ${t}u;
    let angleUnit = f32(twiddleIndex);
`,o+=`    var leg: array<vec2<f32>, 5>;
`;for(let n=0;n<e;n++){let i=`${a}u + t + ${n*u}u`;if(n===0)o+=`    leg[0] = smem[${i}];
`;else{let s=l*Gr*n/(e*t);o+=`    { let a = ${Pt(s)} * angleUnit; leg[${n}] = cmul(smem[${i}], vec2<f32>(cos(a), sin(a))); }
`}}if(o+=`    let base = (t / ${t}u) * ${t*e}u + twiddleIndex;
`,e===2)o+=`    ${d(0)} = leg[0] + leg[1];
    ${d(1)} = leg[0] - leg[1];
`;else if(e===4){let n=l<0?"vec2<f32>(oddDiff.y, -oddDiff.x)":"vec2<f32>(-oddDiff.y, oddDiff.x)";o+=`    let evenSum = leg[0] + leg[2]; let evenDiff = leg[0] - leg[2];
`,o+=`    let oddSum = leg[1] + leg[3]; let oddDiff = leg[1] - leg[3];
`,o+=`    let oddRot = ${n};
`,o+=`    ${d(0)} = evenSum + oddSum;
    ${d(1)} = evenDiff + oddRot;
`,o+=`    ${d(2)} = evenSum - oddSum;
    ${d(3)} = evenDiff - oddRot;
`}else for(let n=0;n<e;n++){let i=["leg[0]"];for(let s=1;s<e;s++){let c=l*Gr*(s*n)/e,h=Pt(Math.cos(c)),f=Pt(Math.sin(c));i.push(`vec2<f32>(leg[${s}].x*${h} - leg[${s}].y*${f}, leg[${s}].x*${f} + leg[${s}].y*${h})`)}o+=`    ${d(n)} = ${i.join(" + ")};
`}return`${o}  }
  workgroupBarrier();
`},cc=(e,t,r)=>{let a="",l=1,u=0;for(let p of e)a+=pc(p,l,t,u,r),l*=p,u=Qn-u;return{code:a,resultOffset:u}},hc=(e,t,r,a,l)=>{let u=e.dims,p=u.length,d=u[p-1],o=u[t],n=r&&a?(o-1)*2:o;l!==void 0&&(n=l);let i=r&&a?1:2,s=a&&!r?Math.floor(n/2)+1:n,c=u.slice();c[t]=s,c[p-1]=i;let h=1;for(let g=t+1;g<p-1;g++)h*=u[g];let f=P.size(u)/d/o;return{dataType:e.dataType,outputDims:c,length:n,signalLength:o,inner:h,batch:f,inputComponents:d,outputComponents:i,outputLength:s,inverse:r,onesided:a}},zo=(e,t)=>[t,e.length,e.inputComponents,e.outputComponents,e.inverse,e.onesided].join(";"),No=e=>[{type:12,data:e.batch},{type:12,data:e.signalLength},{type:12,data:e.inner},{type:12,data:e.outputLength}],Co=(e,t,r)=>e.registerUniform("batch","u32").registerUniform("signalLength","u32").registerUniform("inner","u32").registerUniform("outputLength","u32").declareVariables(t,r),fc=e=>{let{dataType:t,length:r,inputComponents:a,outputComponents:l,inverse:u,onesided:p}=e,d=Se(t),o=u?1:-1,n=u?1/r:1,i=Do(r),s=c=>{let h=A("x",t,[1]),f=U("y",t,[1]),g=x=>{let $=`inBase + (${x}) * uniforms.inner * ${a}u`,T=`f32(${h.getByOffset($)})`,E=a===2?`f32(${h.getByOffset(`${$} + 1u`)})`:"0.0";return`vec2<f32>(${T}, ${E})`},y;if(u&&p){let x=Math.floor(r/2)+1,$=r%2===0?`select(provided, provided - 1u, provided == ${x}u)`:"provided";y=`
    let provided = min(uniforms.signalLength, ${x}u);
    for (var i = local_idx; i < ${r}u; i += ${vt}u) {
      if (i < provided) { smem[i] = ${g("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();
    for (var k = local_idx + 1u; k < ${$}; k += ${vt}u) {
      let h = smem[k];
      smem[${r}u - k] = vec2<f32>(h.x, -h.y);
    }
    workgroupBarrier();`}else y=`
    let loadCount = min(uniforms.signalLength, ${r}u);
    for (var i = local_idx; i < ${r}u; i += ${vt}u) {
      if (i < loadCount) { smem[i] = ${g("i")}; } else { smem[i] = vec2<f32>(0.0); }
    }
    workgroupBarrier();`;let{code:b,resultOffset:m}=cc(i,r,o),_=n===1?`smem[${m}u + i]`:`smem[${m}u + i] * ${Pt(n)}`,v=l===2?f.setByOffset("off + 1u",`${d}(v.y)`):"";return`
  ${Co(c,h,f)}
  var<workgroup> smem: array<vec2<f32>, ${2*Qn}>;
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${c.mainStart(vt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${a}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${l}u;
    ${y}
${b}    for (var i = local_idx; i < uniforms.outputLength; i += ${vt}u) {
      let v = ${_};
      let off = outBase + i * uniforms.inner * ${l}u;
      ${f.setByOffset("off",`${d}(v.x)`)}
      ${v}
    }
  }`};return{name:"DFT",shaderCache:{hint:zo(e,"fft"),inputDependencies:["type"]},getShaderSource:s,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:No(e),dispatchGroup:{x:e.batch}})}},gc=e=>{let{dataType:t,length:r,inputComponents:a,outputComponents:l,inverse:u,onesided:p}=e,d=Se(t),o=u?1:-1,n=u?1/r:1,i=s=>{let c=A("x",t,[1]),h=U("y",t,[1]),f=_=>{let v=`inBase + (${_}) * uniforms.inner * ${a}u`,x=`f32(${c.getByOffset(v)})`,$=a===2?`f32(${c.getByOffset(`${v} + 1u`)})`:"0.0";return`vec2<f32>(${x}, ${$})`},g=u&&p?`fn spectrum(inBase: u32, k: u32) -> vec2<f32> {
    let provided = min(uniforms.signalLength, ${Math.floor(r/2)+1}u);
    if (k < provided) { return ${f("k")}; }
    let m = ${r}u - k;
    if (m < provided) {
      let h = ${f("m")};
      return vec2<f32>(h.x, -h.y);
    }
    return vec2<f32>(0.0, 0.0);
  }`:`fn spectrum(inBase: u32, n: u32) -> vec2<f32> {
    if (n < uniforms.signalLength) { return ${f("n")}; }
    return vec2<f32>(0.0, 0.0);
  }`,y=`
      let angle = ${Pt(o*Gr)} * f32(knMod) / ${Pt(r)};
      acc += cmul(spectrum(inBase, n), vec2<f32>(cos(angle), sin(angle)));
      knMod += k;
      if (knMod >= ${r}u) { knMod -= ${r}u; }`,b=l===2?h.setByOffset("off + 1u",`${d}(v.y)`):"",m=n===1?"acc":`acc * ${Pt(n)}`;return`
  ${Co(s,c,h)}
  fn cmul(a: vec2<f32>, b: vec2<f32>) -> vec2<f32> {
    return vec2<f32>(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
  }
  ${g}
  ${s.mainStart(vt)}
    let row = workgroup_index;
    if (row >= uniforms.batch) { return; }
    let outer = row / uniforms.inner;
    let within = row % uniforms.inner;
    let inBase = (outer * uniforms.signalLength * uniforms.inner + within) * ${a}u;
    let outBase = (outer * uniforms.outputLength * uniforms.inner + within) * ${l}u;
    for (var k = local_idx; k < uniforms.outputLength; k += ${vt}u) {
      var acc = vec2<f32>(0.0, 0.0);
      var knMod = 0u;
      for (var n = 0u; n < ${r}u; n++) {${y}
      }
      let v = ${m};
      let off = outBase + k * uniforms.inner * ${l}u;
      ${h.setByOffset("off",`${d}(v.x)`)}
      ${b}
    }
  }`};return{name:"DFT",shaderCache:{hint:zo(e,"direct"),inputDependencies:["type"]},getShaderSource:i,getRunData:()=>({outputs:[{dims:e.outputDims,dataType:t}],programUniforms:No(e),dispatchGroup:{x:e.batch}})}},Ro=e=>{if(!e||e.dataType===0)return;if(P.size(e.dims)!==1)throw new Error("DFT optional scalar inputs must have exactly 1 element.");if(e.dataType===6)return e.getInt32Array()[0];let t=Number(e.getBigInt64Array()[0]);if(!Number.isSafeInteger(t))throw new Error("DFT optional scalar inputs are out of JavaScript safe integer range.");return t},mc=e=>{if(!e||e.length<1)throw new Error("DFT requires at least 1 input.");let t=e[0].dims;if(t.length<2)throw new Error("DFT input must have at least 2 dimensions.");let r=t[t.length-1];if(r!==1&&r!==2)throw new Error("DFT input's innermost dimension must be 1 (real) or 2 (complex).")},h_=(e,t)=>{mc(e.inputs);let r=e.inputs[0],a=r.dims.length,l=t.inverse!==0,u=t.onesided!==0,p=Ro(e.inputs[1]);if(p!==void 0&&p<=0)throw new Error("dft_length must be greater than zero.");let d=P.normalizeAxis(Ro(e.inputs[2])??t.axis,a);if(d===a-1)throw new Error("DFT axis must refer to a signal dimension, not the innermost (real/imaginary) dimension.");if(l&&u&&r.dims[a-1]!==2)throw new Error("Inverse one-sided DFT (IRFFT) requires complex-valued input (innermost dimension 2).");let o=hc(r,d,l,u,p);if(o.length<=0)throw new Error(`Invalid DFT length: ${o.length}`);let n=o.length<=Qn&&Do(o.length)!==void 0?fc(o):gc(o);e.compute(n,{inputs:[0]})},f_=e=>pe({axis:e.axis??1,inverse:e.inverse??0,onesided:e.onesided??0})}),Hr,Yn,Bo,bc,yc,_c,wc,Mo,vc,g_,m_,W2=I(()=>{"use strict";K(),J(),ve(),Q(),Hr="[a-zA-Z]|\\.\\.\\.",Yn="("+Hr+")+",Bo="^"+Yn+"$",bc="("+Yn+",)*"+Yn,yc="^"+bc+"$",_c=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},wc=class{constructor(e,t){var l;this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,a]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(yc)))throw new Error("Invalid LHS term");if(r.split(",").forEach((u,p)=>{let d=e[p].dims.slice();if(!u.match(RegExp(Bo)))throw new Error("Invalid LHS term");let o=this.processTerm(u,!0,d,p);this.lhs.push(o)}),a==="")a+=[...this.symbolToInfo.entries()].filter(([u,p])=>p.count===1||u==="...").map(([u])=>u).join("");else if(!a.match(RegExp(Yn)))throw new Error("Invalid RHS");(l=a.match(RegExp(Hr,"g")))==null||l.forEach(u=>{if(u==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let p=this.symbolToInfo.get(u);if(p===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(p.dimValue)}}),this.rhs=this.processTerm(a,!1,this.outputDims)}addSymbol(e,t,r){let a=this.symbolToInfo.get(e);if(a!==void 0){if(a.dimValue!==t&&a.count!==1)throw new Error("Dimension mismatch");a.count++,a.inputIndices.push(r)}else a={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,a)}processTerm(e,t,r,a=-1){let l=r.length,u=!1,p=[],d=0;if(!e.match(RegExp(Bo))&&!t&&e!=="")throw new Error("Invalid LHS term");let o=e.match(RegExp(Hr,"g")),n=new _c(a);return o==null||o.forEach((i,s)=>{if(i==="..."){if(u)throw new Error("Only one ellipsis is allowed per input term");u=!0;let c=l-o.length+1;if(c<0)throw new Error("Ellipsis out of bounds");if(p=r.slice(d,d+c),this.hasEllipsis){if(this.ellipsisDims.length!==p.length||this.ellipsisDims.toString()!==p.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=p;else throw new Error("Ellipsis must be specified in the LHS");for(let h=0;h<p.length;h++){let f=String.fromCharCode(48+h);n.addSymbol(f,s+h),this.addSymbol(f,r[d++],a)}}else n.addSymbol(i,s+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(i,r[d++],a)}),n}},Mo=e=>e+"_max",vc=(e,t,r,a)=>{let l=e.map(n=>n.length).map((n,i)=>A(`input${i}`,t,n)),u=P.size(a),p=U("output",t,a.length),d=[...r.symbolToInfo.keys()].filter(n=>!r.rhs.symbolToIndices.has(n)),o=n=>{let i=[],s="var prod = 1.0;",c="var sum = 0.0;",h="sum += prod;",f=[],g=[],y=[],b=[],m=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((v,x)=>{var $;if(r.rhs.symbolToIndices.has(x)){let T=($=r.rhs.symbolToIndices.get(x))==null?void 0:$[0];T!==void 0&&r.lhs.forEach((E,D)=>{if(v.inputIndices.includes(D)){let R=E.symbolToIndices.get(x);if(R===void 0)throw new Error("Invalid symbol error");R.forEach(G=>{i.push(`${l[D].indicesSet(`input${D}Indices`,G,p.indicesGet("outputIndices",T))}`)})}})}else r.lhs.forEach((T,E)=>{if(v.inputIndices.includes(E)){let D=T.symbolToIndices.get(x);if(D===void 0)throw new Error("Invalid symbol error");D.forEach(R=>{f.push(`${l[E].indicesSet(`input${E}Indices`,R,`${x}`)}`)}),b.push(`prod *= ${l[E].getByIndices(`input${E}Indices`)};`)}}),g.push(`for(var ${x}: u32 = 0; ${x} < uniforms.${Mo(x)}; ${x}++) {`),y.push("}")});let _=m?[...i,`let sum = ${l.map((v,x)=>v.getByIndices(`input${x}Indices`)).join(" * ")};`]:[...i,c,...g,...f,s,...b,h,...y];return`
            ${n.registerUniforms(d.map(v=>({name:`${Mo(v)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...l,p)}

            ${n.mainStart()}
            ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${p.offsetToIndices("global_idx")};
            ${l.map((v,x)=>`var input${x}Indices: ${l[x].type.indices};`).join(`
`)}
            ${_.join(`
`)};
            ${p.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let n=d.filter(s=>r.symbolToInfo.has(s)).map(s=>{var c;return{type:12,data:((c=r.symbolToInfo.get(s))==null?void 0:c.dimValue)||0}});n.push({type:12,data:u});let i=e.map((s,c)=>[...W(s)]).reduce((s,c)=>s.concat(c),n);return i.push(...W(a)),{outputs:[{dims:a,dataType:t}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:i}},getShaderSource:o}},g_=(e,t)=>{let r=new wc(e.inputs,t.equation),a=r.outputDims,l=e.inputs.map((u,p)=>u.dims);e.compute(vc(l,e.inputs[0].dataType,r,a))},m_=e=>{let t=e.equation.replace(/\s+/g,"");return pe({equation:t})}}),xc,Fo,$c,Tc,b_,K2=I(()=>{"use strict";K(),J(),Q(),xc=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=r.length<t.length?0:r.length-t.length,l=t.length<r.length?0:t.length-r.length;for(;a<r.length&&l<t.length;++a,++l)if(r[a]!==t[l]&&r[a]!==1&&t[l]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Fo=(e,t)=>{let r=e.length-t.length,a=[];for(let l=0;l<r;++l)a.push(e[l]);for(let l=0;l<t.length;++l)a.push(t[l]===1?e[l+r]:t[l]);return a},$c=(e,t)=>e.length>t.length?Fo(e,t):Fo(t,e),Tc=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),a=$c(t,r),l=e[0].dataType,u=l===9||P.size(t)===1,p=l===9||t.length>0&&t[t.length-1]%4===0?4:1,d=u||a.length>0&&a[a.length-1]%4===0?4:1,o=Math.ceil(P.size(a)/d),n=s=>{let c=A("input",l,t.length,p),h=U("output",l,a.length,d),f;if(l===9){let g=(y,b,m="")=>`
          let outputIndices${b} = ${h.offsetToIndices(`outputOffset + ${b}u`)};
          let offset${b} = ${c.broadcastedIndicesToOffset(`outputIndices${b}`,h)};
          let index${b} = offset${b} / 4u;
          let component${b} = offset${b} % 4u;
          ${y}[${b}] = ${m}(${c.getByOffset(`index${b}`)}[component${b}]);
        `;f=`
        let outputOffset = global_idx * ${d};
        var data = vec4<u32>(0);
        ${g("data",0,"u32")}
        ${g("data",1,"u32")}
        ${g("data",2,"u32")}
        ${g("data",3,"u32")}
        ${h.setByOffset("global_idx","data")}
      }`}else f=`
        let outputIndices = ${h.offsetToIndices(`global_idx * ${d}`)};
        let inputOffset = ${c.broadcastedIndicesToOffset("outputIndices",h)};
        let data = ${h.type.value}(${c.getByOffset(`inputOffset / ${p}`)});
        ${h.setByOffset("global_idx","data")}
      }`;return`
    ${s.registerUniform("vec_size","u32").declareVariables(c,h)}
    ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${f}`},i=[{type:12,data:o},...W(t,a)];return{name:"Expand",shaderCache:{hint:`${a.length};${p}${d}`,inputDependencies:["rank"]},getShaderSource:n,getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:i})}},b_=e=>{xc(e.inputs),e.compute(Tc(e.inputs),{inputs:[0]})}}),Ic,y_,X2=I(()=>{"use strict";K(),J(),Q(),qa(),Ic=e=>{let t=e[0].dataType,r=P.size(e[0].dims),a=P.size(e[1].dims),l=a%4===0,u=p=>{let d=A("x",t,[1],4),o=A("bias",t,[1],4),n=U("y",t,[1],4),i=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],s=h=>`
      let bias${h}_offset: u32 = (global_idx * 4 + ${h}) % uniforms.bias_size;
      let bias${h} = ${o.getByOffset(`bias${h}_offset / 4`)}[bias${h}_offset % 4];`,c=l?`
      let bias = ${o.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${s(0)}${s(1)}${s(2)}${s(3)}
      let bias = ${d.type.value}(bias0, bias1, bias2, bias3);`;return`${p.registerUniforms(i).declareVariables(d,o,n)}

    ${ia(Se(t))}

    ${p.mainStart(Cn)}
      ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${d.getByOffset("global_idx")};
      ${c}
      let x_in = x + bias;
      ${n.setByOffset("global_idx",oa("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${l}`,inputDependencies:["type","type"]},getShaderSource:u,getRunData:p=>({outputs:[{dims:p[0].dims,dataType:p[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:a}],dispatchGroup:{x:Math.ceil(r/Cn/4)}})}},y_=e=>{e.inputs.length<2||P.size(e.inputs[1].dims)===0?R0(e):e.compute(Ic(e.inputs))}}),Sc,Oc,__,w_,Z2=I(()=>{"use strict";K(),J(),ve(),Q(),Sc=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},Oc=(e,t)=>{let r=e[0].dims,a=e[1].dims,l=r.length,u=P.normalizeAxis(t.axis,l),p=r.slice(0);p.splice(u,1,...a);let d=r[u],o=e[0].dataType===9?4:1,n=Math.ceil(P.size(p)/o),i=[{type:12,data:n},{type:6,data:d},{type:12,data:u},...W(e[0].dims,e[1].dims,p)],s=c=>{let h=A("data",e[0].dataType,e[0].dims.length,o),f=A("inputIndices",e[1].dataType,e[1].dims.length),g=U("output",e[0].dataType,p.length,o),y=m=>{let _=a.length,v=`var indicesIndices${m}  = ${f.type.indices}(0);`;for(let x=0;x<_;x++)v+=`${_>1?`indicesIndices${m}[${x}]`:`indicesIndices${m}`} = ${p.length>1?`outputIndices${m}[uniforms.axis + ${x}]`:`outputIndices${m}`};`;v+=`
          var idx${m} = ${f.getByIndices(`indicesIndices${m}`)};
          if (idx${m} < 0) {
            idx${m} = idx${m} + uniforms.axisDimLimit;
          }
          var dataIndices${m} : ${h.type.indices};
        `;for(let x=0,$=0;x<l;x++)x===u?(v+=`${l>1?`dataIndices${m}[${x}]`:`dataIndices${m}`} = u32(idx${m});`,$+=_):(v+=`${l>1?`dataIndices${m}[${x}]`:`dataIndices${m}`} = ${p.length>1?`outputIndices${m}[${$}]`:`outputIndices${m}`};`,$++);return v},b;if(e[0].dataType===9){let m=(_,v,x="")=>`
          let outputIndices${v} = ${g.offsetToIndices(`outputOffset + ${v}u`)};
          ${y(v)};
          let offset${v} = ${h.indicesToOffset(`dataIndices${v}`)};
          let index${v} = offset${v} / 4u;
          let component${v} = offset${v} % 4u;
          ${_}[${v}] = ${x}(${h.getByOffset(`index${v}`)}[component${v}]);
        `;b=`
        let outputOffset = global_idx * ${o};
        var value = vec4<u32>(0);
        ${m("value",0,"u32")}
        ${m("value",1,"u32")}
        ${m("value",2,"u32")}
        ${m("value",3,"u32")}
        ${g.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${g.offsetToIndices("global_idx")};
      ${y("")};
      let value = ${h.getByIndices("dataIndices")};
      ${g.setByOffset("global_idx","value")};
      `;return`
      ${c.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(h,f,g)}
      ${c.mainStart()}
        ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:i}),getShaderSource:s}},__=e=>pe({axis:e.axis}),w_=(e,t)=>{let r=e.inputs;Sc(r),e.compute(Oc(e.inputs,t))}}),Ec,v_,x_,J2=I(()=>{"use strict";K(),J(),Q(),Ec=(e,t,r,a,l,u,p,d,o)=>{let n=[{type:12,data:u},{type:12,data:a},{type:12,data:l},{type:12,data:r},{type:12,data:p},{type:12,data:d},{type:12,data:o}],i=[u];n.push(...W(t.dims,i));let s=c=>{let h=A("indices_data",t.dataType,t.dims.length),f=U("input_slice_offsets_data",12,1,1),g=[h,f],y=[{name:"output_size",type:"u32"},{name:"batch_dims",type:"u32"},{name:"input_dims",type:"u32",length:l.length},{name:"sizes_from_slice_dims_data",type:"u32",length:r.length},{name:"num_slices_per_batch",type:"u32"},{name:"input_batch_stride",type:"u32"},{name:"num_slice_dims",type:"u32"}];return`
  ${c.registerUniforms(y).declareVariables(...g)}
  ${c.mainStart()}
    ${c.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let batch_idx = global_idx / uniforms.num_slices_per_batch;
    let base_offset = batch_idx * uniforms.input_batch_stride;

    let slice_indices_base_offset = global_idx * uniforms.num_slice_dims;
    var relative_slice_offset = 0;
    for (var dim_idx = 0u; dim_idx < uniforms.num_slice_dims; dim_idx ++) {
      var index = i32(indices_data[dim_idx + slice_indices_base_offset].x);
      let input_dim_idx = uniforms.batch_dims + dim_idx;
      if (index < 0) {
        ${l.length===1?"index += i32(uniforms.input_dims);":"index += i32(uniforms.input_dims[input_dim_idx]);"}
      }
      ${r.length===1?"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data);":"relative_slice_offset += index * i32(uniforms.sizes_from_slice_dims_data[dim_idx]);"}
    }

    input_slice_offsets_data[global_idx] =  base_offset + u32(relative_slice_offset);
  }`};return e.compute({name:"computeSliceOffsets",shaderCache:{hint:`${l.length}_${r.length}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:i,dataType:e.inputs[1].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:n}),getShaderSource:s},{inputs:[t],outputs:[-1]})[0]},v_=(e,t)=>{let r=e.inputs,a=r[0].dims,l=r[0].dataType,u=r[1].dims,p=u[u.length-1],d=P.sizeToDimension(u,u.length-1),o=P.sizeFromDimension(a,t.batchDims+p),n=P.sizeToDimension(a,t.batchDims),i=P.sizeFromDimension(a,t.batchDims),s=d/n,c=new Array(p),h=o;for(let v=0;v<p;++v)c[p-1-v]=h,h*=a[t.batchDims+p-1-v];let f=Ec(e,r[1],c,t.batchDims,a,d,s,i,p),g=t.batchDims+p;if(g>a.length)throw new Error("last dimension of indices must not be larger than rank of input tensor");let y=u.slice(0,-1).concat(a.slice(g)),b=P.size(y),m=[{type:12,data:b},{type:12,data:o},...W(r[0].dims,f.dims,y)],_=v=>{let x=A("data",r[0].dataType,r[0].dims.length),$=A("slice_offsets",12,f.dims.length),T=U("output",r[0].dataType,y.length);return`
          ${v.registerUniform("output_size","u32").registerUniform("slice_size","u32").declareVariables(x,$,T)}
            ${v.mainStart()}
            ${v.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let slice_offset = slice_offsets[global_idx / uniforms.slice_size];
          output[global_idx] = data[u32(slice_offset) + global_idx % uniforms.slice_size];
        }`};e.compute({name:"GatherND",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:y,dataType:l}],dispatchGroup:{x:Math.ceil(b/64)},programUniforms:m}),getShaderSource:_},{inputs:[r[0],f]})},x_=e=>({batchDims:e.batch_dims,cacheKey:""})}),Pc,kc,$_,T_,Q2=I(()=>{"use strict";K(),J(),ve(),Q(),Pc=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=P.normalizeAxis(t.quantizeAxis,e[0].dims.length),a=t.blockSize,l=e[0],u=e[2],p=e.length===4?e[3]:void 0;if(u.dims.length!==l.dims.length||!l.dims.map((d,o)=>o===r?Math.ceil(d/a)===u.dims[o]:d===u.dims[o]).reduce((d,o)=>d&&o,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(p){if(p.dataType!==l.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(p.dims.length!==u.dims.length||!p.dims.map((d,o)=>d===u.dims[o]).reduce((d,o)=>d&&o,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},kc=(e,t)=>{let r=e[0].dims,a=e[1].dims,l=r.length,u=P.normalizeAxis(t.gatherAxis,l),p=P.normalizeAxis(t.quantizeAxis,l),d=r.slice(0);d.splice(u,1,...a);let o=P.size(d),n=e[2].dataType,i=e[0].dataType===22,s=[{type:12,data:o},{type:12,data:p},{type:12,data:u},{type:12,data:t.blockSize},...W(...e.map((h,f)=>h.dims),d)],c=h=>{let f=A("data",e[0].dataType,e[0].dims.length),g=A("inputIndices",e[1].dataType,e[1].dims.length),y=A("scales",e[2].dataType,e[2].dims.length),b=e.length>3?A("zeroPoint",e[3].dataType,e[3].dims.length):void 0,m=U("output",n,d.length),_=[f,g,y];b&&_.push(b);let v=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${h.registerUniforms(v).declareVariables(..._,m)}
        ${h.mainStart()}
        let output_indices = ${m.offsetToIndices("global_idx")};
        var indices_indices = ${g.type.indices}(0);
        ${a.length>1?`
          for (var i: u32 = 0; i < ${a.length}; i++) {
            let index = ${m.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${g.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${m.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${f.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${m.indicesGet("output_indices","i")};
          ${f.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${g.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[u]};
        }
        ${f.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${d.length}; i++) {
          let index = ${m.indicesGet("output_indices",`i + ${a.length} - 1`)};
          ${f.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${f.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${f.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${y.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${y.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${y.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${i?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${Se(n)}(quantized_data - zero_point) * scale;
        ${m.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter((h,f)=>f!==1).map(h=>h.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},(h,f)=>"rank")},getRunData:()=>({outputs:[{dims:d,dataType:n}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:s}),getShaderSource:c}},$_=(e,t)=>{let r=e.inputs;Pc(r,t),e.compute(kc(e.inputs,t))},T_=e=>pe({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),Ac,Dc,I_,S_,Y2=I(()=>{"use strict";K(),J(),ve(),Q(),Ac=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},Dc=(e,t)=>{let r=e[0].dims,a=e[0].dataType,l=r.length,u=e[1].dims,p=e[1].dataType,d=P.normalizeAxis(t.axis,l),o=r[d],n=u.slice(0),i=P.size(n),s=A("input",a,l),c=A("indicesInput",p,u.length),h=U("output",a,n.length),f=[{type:12,data:i},{type:6,data:o},{type:12,data:d}];return f.push(...W(r,u,n)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:n,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:f}),getShaderSource:g=>`
      ${g.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(s,c,h)}
      ${g.mainStart()}
      ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${h.offsetToIndices("global_idx")};

      var idx = ${c.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${s.type.indices}(outputIndices);
      ${s.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${s.getByIndices("inputIndices")};

      ${h.setByOffset("global_idx","value")};
  }`}},I_=e=>pe({axis:e.axis}),S_=(e,t)=>{let r=e.inputs;Ac(r),e.compute(Dc(e.inputs,t))}}),zc,Nc,O_,E_,e$=I(()=>{"use strict";K(),J(),Q(),zc=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},Nc=(e,t)=>{let r=e[0].dims.slice(),a=e[1].dims.slice(),[l,u,p]=xy.getShapeOfGemmResult(r,t.transA,a,t.transB,e.length===3?e[2].dims:void 0),d=[l,u];if(!d)throw new Error("Can't use gemm on the given tensors");let o=16,n=Math.ceil(u/o),i=Math.ceil(l/o),s=!0,c=P.size(d),h=[{type:12,data:s?n:c},{type:12,data:l},{type:12,data:u},{type:12,data:p},{type:1,data:t.alpha},{type:1,data:t.beta}],f=["type","type"];e.length===3&&(h.push(...W(e[2].dims)),f.push("rank")),h.push(...W(d));let g=b=>{let m="";t.transA&&t.transB?m="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?m="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?m="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&(m="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let _=t.alpha===1?"":"value *= uniforms.alpha;",v=A("a",e[0].dataType,e[0].dims),x=A("b",e[1].dataType,e[1].dims),$=v.type.value,T=null,E=[v,x];e.length===3&&(T=A("c",e[2].dataType,e[2].dims.length),E.push(T));let D=U("output",e[0].dataType,d.length);E.push(D);let R=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${b.registerUniforms(R).declareVariables(...E)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${$}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${m}
    }

    ${_}
    ${T!=null?`let cOffset = ${T.broadcastedIndicesToOffset("vec2(m, n)",D)}; value += ${$}(uniforms.beta) * ${T.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`},y=b=>{let m=A("a",e[0].dataType,e[0].dims),_=A("b",e[1].dataType,e[1].dims),v=null,x=[m,_];e.length===3&&(v=A("c",e[2].dataType,e[2].dims.length),x.push(v));let $=U("output",e[0].dataType,d.length);x.push($);let T=[{name:"num_tile_n",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}],E="",D="";t.transA&&t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,E="value += tile_a[k][local_id.y] * tile_b[local_id.x][k];"):t.transA&&!t.transB?(D=`
      var col = tile_row_start + local_id.x;
      var row = k_start + local_id.y;
      if (col < uniforms.M && row < uniforms.K) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.M + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,E="value += tile_a[k][local_id.y] * tile_b[k][local_id.x];"):!t.transA&&t.transB?(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = k_start + local_id.x;
      row = tile_col_start + local_id.y;
      if (col < uniforms.K && row < uniforms.N) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.K + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,E="value += tile_a[local_id.y][k] * tile_b[local_id.x][k];"):!t.transA&&!t.transB&&(D=`
      var col = k_start + local_id.x;
      var row = tile_row_start + local_id.y;
      if (col < uniforms.K && row < uniforms.M) {
        tile_a[local_id.y][local_id.x] = a[row * uniforms.K + col];
      } else {
        tile_a[local_id.y][local_id.x] = ${m.type.value}(0);
      }

      col = tile_col_start + local_id.x;
      row = k_start + local_id.y;
      if (col < uniforms.N && row < uniforms.K) {
        tile_b[local_id.y][local_id.x] = b[row * uniforms.N + col];
      } else {
        tile_b[local_id.y][local_id.x] = ${_.type.value}(0);
      }
      `,E="value += tile_a[local_id.y][k] * tile_b[k][local_id.x];");let R=t.alpha===1?"":"value *= uniforms.alpha;";return`
  ${b.registerUniforms(T).declareVariables(...x)}
  var<workgroup> tile_a: array<array<${m.type.storage}, ${o}>, ${o}>;
  var<workgroup> tile_b: array<array<${_.type.storage}, ${o}>, ${o}>;
  ${b.mainStart([o,o,1])}
    let tile_col_start = (workgroup_index % uniforms.num_tile_n) * ${o};
    let tile_row_start = (workgroup_index / uniforms.num_tile_n) * ${o};
    let num_tiles = (uniforms.K - 1) / ${o} + 1;
    var k_start = 0u;
    var value = ${$.type.value}(0);
    for (var t: u32 = 0u; t < num_tiles; t++) {
      ${D}
      k_start = k_start + ${o};
      workgroupBarrier();

      for (var k: u32 = 0u; k < ${o}; k++) {
        ${E}
      }
      workgroupBarrier();
    }

    ${R}
    let m = tile_row_start + local_id.y;
    let n = tile_col_start + local_id.x;
    ${v!=null?`let cOffset = ${v.broadcastedIndicesToOffset("vec2(m, n)",$)}; value += ${$.type.value}(uniforms.beta) * ${v.getByOffset("cOffset")};`:""}
    if (m < uniforms.M && n < uniforms.N) {
      output[m * uniforms.N + n] = value;
    }
  }`};return s?{name:"GemmShared",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:n*i},programUniforms:h}),getShaderSource:y}:{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:d,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:h}),getShaderSource:g}},O_=e=>{let t=e.transA,r=e.transB,a=e.alpha,l=e.beta;return{transA:t,transB:r,alpha:a,beta:l,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},E_=(e,t)=>{zc(e.inputs),e.compute(Nc(e.inputs,t))}}),ct,xt,Ht,Wt,Cc,Rc,Bc,Mc,Fc,jc,Lc,Vc,P_,k_,t$=I(()=>{"use strict";K(),J(),ve(),Q(),[ct,xt,Ht,Wt]=[0,1,2,3],Cc=e=>{if(e[0].dims.length!==4)throw new Error("only 4-D tensor is supported.");if(e[0].dims.length!==e[1].dims.length)throw new Error("input dimensions must be equal to grid dimensions");if(e[0].dims.length-2!==e[1].dims[e[1].dims.length-1])throw new Error(`last dimension of grid must be equal to ${e[0].dims.length-2}`);if(e[0].dims[0]!==e[1].dims[0])throw new Error("grid batch size must match input batch size")},Rc=`
  fn gs_get_cubic_coeffs(x: f32) -> vec4<f32> {
    let cubic_alpha = -0.75f;
    let x_abs = abs(x);
    var coeffs: vec4<f32>;
    coeffs[0] = (((cubic_alpha * (x_abs + 1) - 5 * cubic_alpha) * (x_abs + 1) + 8 * cubic_alpha) * (x_abs + 1) - 4 * cubic_alpha);
    coeffs[1] = (((cubic_alpha + 2) * x_abs - (cubic_alpha + 3)) * x_abs * x_abs + 1);
    coeffs[2] = (((cubic_alpha + 2) * (1 - x_abs) - (cubic_alpha + 3)) * (1 - x_abs) * (1 - x_abs) + 1);
    coeffs[3] = (((cubic_alpha * (2 - x_abs) - 5 * cubic_alpha) * (2 - x_abs) + 8 * cubic_alpha) * (2 - x_abs) - 4 * cubic_alpha);
    return coeffs;
  }
`,Bc=e=>`
  fn gs_bicubic_interpolate(p: mat4x4<${e}>, x: f32, y: f32) -> ${e} {
    var v: vec4<f32>;
    var coeffs = gs_get_cubic_coeffs(x);
    for (var i = 0; i < 4; i++) {
      v[i] = coeffs[0] * p[i][0] + coeffs[1] * p[i][1] + coeffs[2] * p[i][2] + coeffs[3] * p[i][3];
    }
    coeffs = gs_get_cubic_coeffs(y);
    let pixel = ${e}(coeffs[0] * v[0] + coeffs[1] * v[1] + coeffs[2] * v[2] + coeffs[3] * v[3]);
    return pixel;
  }
`,Mc=e=>`
  fn gs_denormalize(n: f32, length: i32) -> f32 {
    ${e.alignCorners===0?`
    // alignCorners: false => [-1, 1] to [-0.5, length - 0.5]
    return ((n + 1.0) * f32(length) - 1.0) / 2.0;
    `:`
    // alignCorners: true => [-1, 1] to [0, length - 1]
    return (n + 1.0) / 2.0 * (f32(length - 1));
    `}
  }
`,Fc=e=>`
  ${e.paddingMode==="reflection"?`
      fn gs_reflect(x: i32, x_min: f32, x_max: f32) -> u32 {
        var dx = 0.0;
        var fx = f32(x);
        let range = x_max - x_min;
        if (fx < x_min) {
          dx = x_min - fx;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_min + r;
          } else {
            fx = x_max - r;
          }
        } else if (fx > x_max) {
          dx = fx - x_max;
          let n = u32(dx / range);
          let r = dx - f32(n) * range;
          if (n % 2 == 0) {
            fx = x_max - r;
          } else {
            fx = x_min + r;
          }
        }
        return u32(fx);
      }`:""}
`,jc=(e,t,r)=>`
  fn pixel_at_grid(r: i32, c: i32, H: i32, W: i32, batch: u32, channel: u32, border: vec4<f32>) -> ${t} {
     var pixel = ${t}(0);
     var indices = vec4<u32>(0);
     indices[${ct}] = batch;
     indices[${xt}] = channel;`+(()=>{switch(r.paddingMode){case"zeros":return`
          if (r >= 0 && r < H && c >=0 && c < W) {
            indices[${Ht}] = u32(r);
            indices[${Wt}] = u32(c);
          } else {
            return ${t}(0);
          }
        `;case"border":return`
          indices[${Ht}] = u32(clamp(r, 0, H - 1));
          indices[${Wt}] = u32(clamp(c, 0, W - 1));
        `;case"reflection":return`
          indices[${Ht}] = gs_reflect(r, border[1], border[3]);
          indices[${Wt}] = gs_reflect(c, border[0], border[2]);
        `;default:throw new Error(`padding mode ${r.paddingMode} is not supported`)}})()+`
    return ${e.getByIndices("indices")};
  }
`,Lc=(e,t,r)=>(()=>{switch(r.mode){case"nearest":return`
          let result = pixel_at_grid(i32(round(y)), i32(round(x)), H_in, W_in, indices[${ct}], indices[${xt}], border);
        `;case"bilinear":return`
          let x1 = i32(floor(x));
          let y1 = i32(floor(y));
          let x2 = x1 + 1;
          let y2 = y1 + 1;

          let p11 = pixel_at_grid(y1, x1, H_in, W_in, indices[${ct}], indices[${xt}], border);
          let p12 = pixel_at_grid(y1, x2, H_in, W_in, indices[${ct}], indices[${xt}], border);
          let p21 = pixel_at_grid(y2, x1, H_in, W_in, indices[${ct}], indices[${xt}], border);
          let p22 = pixel_at_grid(y2, x2, H_in, W_in, indices[${ct}], indices[${xt}], border);

          let dx2 = ${t}(f32(x2) - x);
          let dx1 = ${t}(x - f32(x1));
          let dy2 = ${t}(f32(y2) - y);
          let dy1 = ${t}(y - f32(y1));
          let result = dy2 * (dx2 * p11 + dx1 * p12) + dy1 * (dx2 * p21 + dx1 * p22);
        `;case"bicubic":return`
          let x0 = i32(floor(x)) - 1;
          let y0 = i32(floor(y)) - 1;
          var p: mat4x4<${t}>;
          for (var h = 0; h < 4; h++) {
            for (var w = 0; w < 4; w++) {
              p[h][w] = pixel_at_grid(h + y0, w + x0, H_in, W_in, indices[${ct}], indices[${xt}], border);
            }
          }

          let dx = x - f32(x0 + 1);
          let dy = y - f32(y0 + 1);
          let result = gs_bicubic_interpolate(p, dx, dy);
        `;default:throw new Error(`mode ${r.mode} is not supported`)}})()+`${e.setByOffset("global_idx","result")}`,Vc=(e,t)=>{let r=A("x",e[0].dataType,e[0].dims.length),a=[e[1].dims[0],e[1].dims[1],e[1].dims[2]],l=A("grid",e[1].dataType,a.length,2),u=[e[0].dims[0],e[0].dims[1],e[1].dims[1],e[1].dims[2]];t.format==="NHWC"&&(u=[e[0].dims[0],e[1].dims[1],e[1].dims[2],e[0].dims[3]],[ct,xt,Ht,Wt]=[0,3,1,2]);let p=U("output",e[0].dataType,u.length),d=r.type.value,o=P.size(u),n=[{type:12,data:o},...W(e[0].dims,a,u)],i=s=>`
  ${s.registerUniform("output_size","u32").declareVariables(r,l,p)}
  ${Rc}
  ${Bc(d)}
  ${Mc(t)}
  ${Fc(t)}
  ${jc(r,d,t)}

  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let H_in = i32(uniforms.x_shape[${Ht}]);
      let W_in = i32(uniforms.x_shape[${Wt}]);

      ${t.alignCorners===0?`
      let x_min = -0.5;
      let x_max = f32(W_in) - 0.5;
      let y_min = -0.5;
      let y_max = f32(H_in) - 0.5;
      `:`
      let x_min = 0.0;
      let x_max = f32(W_in) - 1.0;
      let y_min = 0.0;
      let y_max = f32(H_in) - 1.0;
      `};
      let border = vec4<f32>(x_min, y_min, x_max, y_max);

      let indices = ${p.offsetToIndices("global_idx")};
      var grid_indices = vec3<u32>(indices[${ct}], indices[${Ht}], indices[${Wt}]);
      let nxy = ${l.getByIndices("grid_indices")};
      var x = gs_denormalize(f32(nxy[0]), W_in);
      var y = gs_denormalize(f32(nxy[1]), H_in);

      ${Lc(p,d,t)}
  }`;return{name:"GridSample",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:["type","type"]},getRunData:s=>{let c=P.size(u);return{outputs:[{dims:u,dataType:s[0].dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:n}},getShaderSource:i}},P_=(e,t)=>{Cc(e.inputs),e.compute(Vc(e.inputs,t))},k_=e=>pe({alignCorners:e.align_corners,mode:e.mode,paddingMode:e.padding_mode,format:e.format})}),Be,Uc,A_,jo,qc,cr,D_,z_=I(()=>{"use strict";K(),J(),ve(),ja(),Ua(),Q(),Vt(),Be=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Uc=(e,t)=>{let r=e[0],a=Be(e,1),l=Be(e,2),u=Be(e,3),p=Be(e,4),d=Be(e,5),o=Be(e,6),n=Be(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let i=r.dims[0],s=r.dims[1],c=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],h=s,f=0,g=0,y=Math.floor(c/t.numHeads);if(o&&n&&P.size(o.dims)&&P.size(n.dims)){if(o.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(o.dims[0]!==i||o.dims[1]!==t.numHeads||o.dims[3]!==y)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(n.dims[0]!==i||n.dims[1]!==t.numHeads||n.dims[3]!==y)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(o.dims[2]!==n.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(n.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');f=o.dims[2],g=o.dims[2]}else if(o&&P.size(o.dims)||n&&P.size(n.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(a&&P.size(a.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(a.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,h=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==y)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(l)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,h=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==y)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,h=a.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(u&&P.size(u.dims)>0){if(u.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(a&&a.dims.length===5&&a.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let m=f+h,_=0;if(p&&P.size(p.dims)>0){_=8;let T=p.dims;throw T.length===1?T[0]===i?_=1:T[0]===3*i+2&&(_=3):T.length===2&&T[0]===i&&T[1]===m&&(_=5),_===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let v=!1,x=c;if(l&&P.size(l.dims)>0){if(l.dims.length!==3&&l.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==l.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(l.dims.length===3){if(h!==l.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');x=l.dims[2]}else{if(h!==l.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');x=l.dims[1]*l.dims[3],v=!0}}let $=!1;if(p&&P.size(p.dims)>0)throw new Error("Key padding mask is not supported");if(d&&P.size(d.dims)>0){if(d.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(d.dims[0]!==i||d.dims[1]!==t.numHeads||d.dims[2]!==s||d.dims[3]!==m)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:i,sequenceLength:s,pastSequenceLength:f,kvSequenceLength:h,totalSequenceLength:m,maxSequenceLength:g,inputHiddenSize:0,hiddenSize:c,vHiddenSize:x,headSize:y,vHeadSize:Math.floor(x/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:$,passPastInKv:v,qkvFormat:b}},A_=e=>pe({...e}),jo=pe({perm:[0,2,1,3]}),qc=(e,t,r,a,l,u,p)=>{let d=[a,l,u],o=P.size(d),n=[{type:12,data:o},{type:12,data:p},{type:12,data:u}],i=s=>{let c=U("qkv_with_bias",t.dataType,d),h=A("qkv",t.dataType,d),f=A("bias",r.dataType,d),g=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${s.registerUniforms(g).declareVariables(h,f,c)}
  ${s.mainStart()}
    ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:d,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(o/64)},programUniforms:n}),getShaderSource:i},{inputs:[t,r],outputs:[-1]})[0]},cr=(e,t,r,a,l,u,p,d)=>{let o=u;if(p&&P.size(p.dims)>0){if(a===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return o=qc(e,u,p,t,a,r*l,d),o=o.reshape([t,a,r,l]),r===1||a===1?o:e.compute(Xe(o,jo.perm),{inputs:[o],outputs:[-1]})[0]}else return u.dims.length===3&&(o=u.reshape([t,a,r,l])),r===1||a===1?o:e.compute(Xe(o,jo.perm),{inputs:[o],outputs:[-1]})[0]},D_=(e,t)=>{let r=Uc(e.inputs,t),a=e.inputs[0],l=Be(e.inputs,1),u=Be(e.inputs,2),p=Be(e.inputs,3),d=Be(e.inputs,4),o=Be(e.inputs,5),n=Be(e.inputs,6),i=Be(e.inputs,7);if(a.dims.length===5)throw new Error("Packed QKV is not implemented");if((l==null?void 0:l.dims.length)===5)throw new Error("Packed KV is not implemented");let s=l&&u&&l.dims.length===4&&u.dims.length===4,c=cr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,a,p,0);if(s)return Tr(e,c,l,u,d,void 0,n,i,o,r);if(!l||!u)throw new Error("key and value must be provided");let h=cr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,l,p,r.hiddenSize),f=cr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,u,p,2*r.hiddenSize);Tr(e,c,h,f,d,void 0,n,i,o,r)}}),Gc,Hc,Wc,Kc,da,N_,C_,R_=I(()=>{"use strict";K(),J(),ve(),Q(),Gc=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Hc=(e,t)=>{let r=[],a=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(l=>r.push(Number(l))),a=r.length),pe({numOutputs:a,axis:t.axis,splitSizes:r})},Wc=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${q("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,Kc=e=>{let t=e.length,r=[];for(let a=0;a<t;++a){let l=e[a].setByIndices("indices","input[global_idx]");t===1?r.push(l):a===0?r.push(`if (output_number == ${a}u) { ${l} }`):a===t-1?r.push(`else { ${l} }`):r.push(`else if (output_number == ${a}) { ${l} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},da=(e,t)=>{let r=e[0].dims,a=P.size(r),l=e[0].dataType,u=P.normalizeAxis(t.axis,r.length),p=new Array(t.numOutputs),d=A("input",l,r.length),o=new Array(t.numOutputs),n=[],i=[],s=0,c=[{type:12,data:a}];for(let f=0;f<t.numOutputs;f++){s+=t.splitSizes[f],o[f]=s;let g=r.slice();g[u]=t.splitSizes[f],i.push(g),p[f]=U(`output${f}`,l,g.length),n.push({dims:i[f],dataType:e[0].dataType})}c.push({type:12,data:o},...W(r,...i));let h=f=>`
  ${f.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",o.length).declareVariables(d,...p)}
  ${Wc(o.length)}
  ${Kc(p)}

  ${f.mainStart()}
    ${f.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${d.offsetToIndices("global_idx")};
    var index = ${d.indicesGet("indices",u)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${q("uniforms.size_in_split_axis","output_number - 1u",o.length)};
      ${d.indicesSet("indices",u,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:h,getRunData:()=>({outputs:n,dispatchGroup:{x:Math.ceil(a/64)},programUniforms:c})}},N_=(e,t)=>{Gc(e.inputs);let r=e.inputs.length===1?t:Hc(e.inputs,t);e.compute(da(e.inputs,r),{inputs:[0]})},C_=e=>{let t=e.axis,r=e.splitSizes,a=e.numOutputs<0?r.length:e.numOutputs;if(a!==r.length)throw new Error("numOutputs and splitSizes length must be equal");return pe({axis:t,numOutputs:a,splitSizes:r})}}),Xc,pi,B_,M_=I(()=>{"use strict";K(),J(),ve(),Q(),Xc=(e,t)=>{let[r,a,l,u]=e,{numHeads:p,rotaryEmbeddingDim:d}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!P.areEqual(a.dims,[])&&!P.areEqual(a.dims,[1])&&a.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${a.dims.length}`);if(l.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${l.dims.length}`);if(u.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${u.dims.length}`);if(!P.areEqual(l.dims,u.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(d>0&&p===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let o=r.dims[0],n=r.dims[r.dims.length-2],i=l.dims[0],s=P.sizeFromDimension(r.dims,1)/n,c=d===0?l.dims[1]*2:s/p;if(d>c)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(a.dims.length===2){if(o!==a.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${a.dims[0]}`);if(n!==a.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${a.dims[1]}`)}if(n>i)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported");if(c/2!==l.dims[1]&&d/2!==l.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${l.dims[1]}`)},pi=(e,t)=>{let{interleaved:r,numHeads:a,rotaryEmbeddingDim:l,scale:u}=t,p=e[0].dims[0],d=P.sizeFromDimension(e[0].dims,1),o=e[0].dims[e[0].dims.length-2],n=d/o,i=e[2].dims[1],s=l===0?i*2:n/a,c=new Array(p,o,n/s,s-i),h=P.computeStrides(c),f=[{type:1,data:u},{type:12,data:c},{type:12,data:h},...e[0].dims.length===3?new Array({type:12,data:[d,n,s,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[d,s,o*s,1]}):[],...W(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],g=y=>{let b=A("input",e[0].dataType,e[0].dims.length),m=A("position_ids",e[1].dataType,e[1].dims.length),_=A("cos_cache",e[2].dataType,e[2].dims.length),v=A("sin_cache",e[3].dataType,e[3].dims.length),x=U("output",e[0].dataType,e[0].dims.length);return y.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:c.length},{name:"global_strides",type:"u32",length:h.length},{name:"input_output_strides",type:"u32",length:h.length}]),`
        ${y.declareVariables(b,m,_,v,x)}

        ${y.mainStart(Cn)}
          let half_rotary_emb_dim = uniforms.${_.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${m.broadcastedIndicesToOffset("bsnh.xy",U("",m.type.tensor,2))};
            let position_id =
                u32(${m.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${b.getByOffset("i")} * ${_.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${v.get("position_id","bsnh[3]")};
            ${x.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${v.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${_.get("position_id","bsnh[3]")};
            ${x.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${x.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:pe({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:g,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(P.size(c)/Cn)},programUniforms:f})}},B_=(e,t)=>{Xc(e.inputs,t),e.compute(pi(e.inputs,t))}}),Zc,Jc,Lo,Qc,F_,n$=I(()=>{"use strict";ve(),K(),Ua(),z_(),R_(),Vt(),M_(),Q(),Zc=(e,t)=>{if(t.doRotary&&e.length<=7)throw new Error("cos_cache and sin_cache inputs are required if do_rotary is specified");let r=e[0],a=e[1],l=e[2],u=e[3],p=e[4];if(t.doRotary!==0&&e.length<=7)throw new Error("cos_cast and sin_cache are expected if do_rotary attribute is non-zero");if(t.localWindowSize!==-1)throw new Error("Local attention is not supported");if(t.softcap!==0)throw new Error("Softcap is not supported");if(t.rotaryInterleaved!==0)throw new Error("Rotary interleaved is not supported");if(t.smoothSoftmax)throw new Error("Smooth softmax is not supported");if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let d=!1,o=r.dims[0],n=r.dims[1],i=r.dims.length===3?d?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],s=n,c=0,h=!a||a.dims.length===0,f=Math.floor(h?i/(t.numHeads+2*t.kvNumHeads):i/t.numHeads);h&&(i=f*t.numHeads);let g=u&&u.dims.length!==0,y=p&&p.dims.length!==0;if(g&&u.dims.length===4&&u.dims[0]===o&&u.dims[1]!==t.kvNumHeads&&u.dims[2]===t.kvNumHeads&&u.dims[3]===f)throw new Error("BSNH pastKey/pastValue is not supported");if(g&&y){if(u.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');c=u.dims[2]}else if(g||y)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b=1;if(a&&a.dims.length>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(a.dims.length<3||a.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(a.dims.length===3){if(r.dims[2]%a.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');s=a.dims[1]}else if(a.dims.length===5){if(a.dims[2]!==t.numHeads||a.dims[3]!==2||a.dims[4]!==f)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(l)throw new Error('Expect "value" be none when "key" has packed kv format.');s=a.dims[1]}else{if(a.dims[1]!==t.numHeads||a.dims[3]!==f)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');s=a.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}let m=0,_=!1,v=t.kvNumHeads?f*t.kvNumHeads:i;if(l&&l.dims.length>0){if(l.dims.length!==3&&l.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==l.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(l.dims.length===3){if(s!==l.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');v=l.dims[2]}else{if(s!==l.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');v=l.dims[1]*l.dims[3],_=!0}}let x=e.length>4?e[5]:void 0;if(x){if(x.dims.length===0)throw new Error("seqlens_k must be at least 1D, got scalar.");let $=x.dims.reduce((T,E)=>T*E,1);if($!==o)throw new Error(`seqlens_k must have batch_size (${o}) elements, got ${$}.`);for(let T=0;T<x.dims.length;T++)if(x.dims[T]!==1&&x.dims[T]!==o)throw new Error(`seqlens_k has unexpected shape. Each dimension must be 1 or batch_size (${o}), got dims[${T}] = ${x.dims[T]}.`)}return{batchSize:o,sequenceLength:n,pastSequenceLength:c,kvSequenceLength:s,totalSequenceLength:-1,maxSequenceLength:-1,inputHiddenSize:0,hiddenSize:i,vHiddenSize:v,headSize:f,vHeadSize:Math.floor(v/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:m,scale:t.scale,broadcastResPosBias:!1,passPastInKv:_,qkvFormat:b}},Jc=pe({perm:[0,2,1,3]}),Lo=(e,t,r)=>{let a=t,l=r.kvNumHeads;return t.dims.length===3&&r.kvSequenceLength!==0&&(a=t.reshape([r.batchSize,r.kvSequenceLength,l,r.headSize]),a=e.compute(Xe(a,Jc.perm),{inputs:[a],outputs:[-1]})[0]),a},Qc=(e,t,r,a)=>{let l=7,u=["type","type"],p=[e*t],d=e*t,o=[{type:12,data:d},{type:12,data:t},{type:12,data:e}],n=i=>{let s=A("seq_lens",r.dataType,r.dims),c=A("total_seq_lens",a.dataType,a.dims),h=U("pos_ids",l,p),f=[{name:"output_size",type:"u32"},{name:"sequence_length",type:"u32"},{name:"batch_size",type:"u32"}];return`
  ${i.registerUniforms(f).declareVariables(s,c,h)}
  ${i.mainStart()}
    ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let total_sequence_length = u32(${c.getByOffset("0")});
    let is_subsequent_prompt = uniforms.sequence_length > 1 && uniforms.sequence_length != total_sequence_length;
    let is_first_prompt = !is_subsequent_prompt && uniforms.sequence_length == total_sequence_length;
    let batch_idx = global_idx / uniforms.sequence_length;
    let sequence_idx = i32(global_idx % uniforms.sequence_length);
    var pos_id: i32 = 0;
    let seqlen = ${s.getByOffset("batch_idx")};
    let total_seqlen = seqlen + 1;
    if (is_first_prompt) {
      if (sequence_idx < total_seqlen) {
        pos_id = sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (is_subsequent_prompt) {
      let past_seqlen = total_seqlen - i32(uniforms.sequence_length);
      if (past_seqlen + sequence_idx < total_seqlen) {
        pos_id = past_seqlen + sequence_idx;
      } else {
        pos_id = 1;
      }
      ${h.setByOffset("global_idx","pos_id")}
    } else if (global_idx < uniforms.batch_size) {
      ${h.setByOffset("global_idx","seqlen")}
    };
  }
  `};return{name:"GeneratePositionIds",shaderCache:{hint:`${e};${t}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:p,dataType:l}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:o}),getShaderSource:n}},F_=(e,t)=>{var v;if(e.inputs.length>14&&e.inputs[14]||e.inputs.length>15&&e.inputs[15])throw new Error("GroupQueryAttention (JSEP): q_norm_weight / k_norm_weight inputs are not supported. The per-head Q/K RMS normalization prologue is implemented only on the CUDA and native WebGPU EPs.");let r=Zc(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(((v=e.inputs[1])==null?void 0:v.dims.length)===5)throw new Error("Packed KV is not implemented");let a=e.inputs[0],l=e.inputs[1]&&e.inputs[1].dims.length>0?e.inputs[1]:void 0,u=e.inputs[2]&&e.inputs[2].dims.length>0?e.inputs[2]:void 0,p=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,d=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,o=e.inputs.length>4?e.inputs[5]:void 0,n=e.inputs.length>5?e.inputs[6]:void 0,i=r.kvNumHeads?r.kvNumHeads:r.numHeads,s=pe({axis:2,numOutputs:3,splitSizes:[r.numHeads*r.headSize,i*r.headSize,i*r.headSize]}),[c,h,f]=!l&&!u?e.compute(da([a],s),{inputs:[a],outputs:[-1,-1,-1]}):[a,l,u],g,y;if(t.doRotary){let x=e.compute(Qc(r.batchSize,r.sequenceLength,o,n),{inputs:[o,n],outputs:[-1]})[0],$=e.inputs[7],T=e.inputs[8],E=pe({interleaved:t.rotaryInterleaved!==0,numHeads:r.numHeads,rotaryEmbeddingDim:0,scale:t.scale}),D=[c,x,$,T],R=[-1];g=e.compute(pi(D,E),{inputs:D,outputs:R})[0],D.splice(0,1,h);let G=pe({interleaved:t.rotaryInterleaved!==0,numHeads:r.kvNumHeads,rotaryEmbeddingDim:0,scale:t.scale});y=e.compute(pi(D,G),{inputs:D,outputs:R})[0]}let b=cr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,t.doRotary?g:c,void 0,0),m=Lo(e,t.doRotary?y:h,r),_=Lo(e,f,r);Tr(e,b,m,_,void 0,void 0,p,d,void 0,r,o,n)}}),Vo,Yc,eh,j_,r$=I(()=>{"use strict";K(),J(),Vt(),Q(),Vo=(e,t,r,a,l,u,p,d)=>{let o=we(u),n=o===1?"f32":`vec${o}f`,i=o===1?"vec2f":`mat2x${o}f`,s=l*p,c=64;s===1&&(c=256);let h=[l,p,u/o],f=[l,p,2],g=["rank","type","type"],y=[];y.push(...W(h,f));let b=m=>{let _=A("x",t.dataType,3,o),v=A("scale",r.dataType,r.dims),x=A("bias",a.dataType,a.dims),$=U("output",1,3,2),T=[_,v,x,$];return`
  var<workgroup> workgroup_shared : array<${i}, ${c}>;
  const workgroup_size = ${c}u;
  ${m.declareVariables(...T)}
  ${m.mainStart(c)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${n}(0);
    var squared_sum = ${n}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${n}(${_.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${i}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${jt("workgroup_shared[0][0]",o)} / f32(hight * ${o});
      let squared_sum_final = ${jt("workgroup_shared[0][1]",o)} / f32(hight * ${o});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${d}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${o};${d};${c}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:f,dataType:1}],dispatchGroup:{x:s},programUniforms:y}),getShaderSource:b},{inputs:[t,r,a],outputs:[-1]})[0]},Yc=(e,t,r)=>{let a=t[0].dims,l=a,u=2,p=a[0],d=a[1],o=P.sizeFromDimension(a,u),n=we(o),i=P.size(l)/n,s=Vo(e,t[0],t[1],t[2],p,o,d,r.epsilon),c=[p,d,o/n],h=[p,d],f=["type","none"],g=y=>{let b=A("x",t[0].dataType,c.length,n),m=A("scale_shift",1,h.length,2),_=U("output",t[0].dataType,c.length,n),v=[b,m,_];return`
  ${y.registerUniform("output_size","u32").declareVariables(...v)}
  ${y.mainStart()}
  ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${_.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${m.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${_.type.value}(scale_shift.x) + ${_.type.value}(scale_shift.y);
      ${_.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${n}`,inputDependencies:f},getRunData:()=>({outputs:[{dims:l,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:[{type:12,data:i},...W(c,h,c)]}),getShaderSource:g},{inputs:[t[0],s]})},eh=(e,t,r)=>{let a=t[0].dims,l=a,u=a[0],p=a[a.length-1],d=P.sizeFromDimension(a,1)/p,o=we(p),n=P.size(l)/o,i=[{type:12,data:d},{type:12,data:Math.floor(p/o)}],s=["type","type"],c=!1,h=[0,a.length-1];for(let b=0;b<a.length-2;b++)c=c||a[b+1]!==1,h.push(b+1);c=c&&a[a.length-1]!==1;let f=c?e.compute(Xe(e.inputs[0],h),{inputs:[e.inputs[0]],outputs:[-1]})[0]:e.inputs[0].reshape(Array.from({length:a.length},(b,m)=>a[h[m]])),g=Vo(e,f,t[1],t[2],u,d,p,r.epsilon),y=b=>{let m=Oe(t[0].dataType),_=o===1?"vec2f":`mat${o}x2f`,v=T=>{let E=T===0?"x":"y",D=o===1?"f32":`vec${o}f`;switch(o){case 1:return`${m}(${D}(scale.${E}))`;case 2:return`vec2<${m}>(${D}(scale[0].${E}, scale[1].${E}))`;case 4:return`vec4<${m}>(${D}(scale[0].${E}, scale[1].${E}, scale[2].${E}, scale[3].${E}))`;default:throw new Error(`Not supported compoents ${o}`)}},x=A("input",t[0].dataType,t[0].dims,o),$=U("output",t[0].dataType,l,o);return`
  @group(0) @binding(0) var<storage, read> input : array<${x.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${_}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${$.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${b.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${v(0)}, ${v(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${o}`,inputDependencies:s},getRunData:()=>({outputs:[{dims:l,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:i}),getShaderSource:y},{inputs:[t[0],g]})},j_=(e,t)=>{t.format==="NHWC"?eh(e,e.inputs,t):Yc(e,e.inputs,t)}}),th,nh,L_,i$=I(()=>{"use strict";K(),J(),Q(),th=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},nh=(e,t,r)=>{let a=t.simplified,l=e[0].dims,u=e[1],p=!a&&e[2],d=l,o=P.normalizeAxis(t.axis,l.length),n=P.sizeToDimension(l,o),i=P.sizeFromDimension(l,o),s=P.size(u.dims),c=p?P.size(p.dims):0;if(s!==i||p&&c!==i)throw new Error(`Size of X.shape()[axis:] == ${i}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${s} and bias size of ${c}`);let h=[];for(let x=0;x<l.length;++x)x<o?h.push(l[x]):h.push(1);let f=we(i),g=["type","type"],y=[{type:12,data:n},{type:1,data:i},{type:12,data:Math.floor(i/f)},{type:1,data:t.epsilon}];p&&g.push("type");let b=r>1,m=r>2,_=x=>{let $=Oe(e[0].dataType),T=[A("x",e[0].dataType,e[0].dims,f),A("scale",u.dataType,u.dims,f)];p&&T.push(A("bias",p.dataType,p.dims,f)),T.push(U("output",e[0].dataType,d,f)),b&&T.push(U("mean_data_output",1,h)),m&&T.push(U("inv_std_output",1,h));let E=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${x.registerUniforms(E).declareVariables(...T)}
  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${ta("f32",f)};
    var mean_square_vector = ${ta("f32",f)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Dn($,f,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${jt("mean_vector",f)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${jt("mean_square_vector",f)} / uniforms.norm_size ${a?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Dn($,f,"x[j + offset]")};
      let f32scale = ${Dn($,f,"scale[j]")};
      output[j + offset] = ${T[0].type.value}((f32input ${a?"":"- mean"}) * inv_std_dev * f32scale
        ${p?`+ ${Dn($,f,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${m?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},v=[{dims:d,dataType:e[0].dataType}];return b&&v.push({dims:h,dataType:1}),m&&v.push({dims:h,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${f};${r};${a}`,inputDependencies:g},getRunData:()=>({outputs:v,dispatchGroup:{x:Math.ceil(n/64)},programUniforms:y}),getShaderSource:_}},L_=(e,t)=>{th(e.inputs),e.compute(nh(e.inputs,t,e.outputCount))}}),rh,V_,o$=I(()=>{"use strict";J(),Ka(),Xa(),rh=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},V_=e=>{rh(e.inputs);let t=Nn.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],a=e.inputs[0].dims[e.inputs[0].dims.length-1];if(r<8&&a<8)e.compute(Wa(e.inputs,{activation:""},t));else{let l=t[t.length-2],u=P.size(e.inputs[0].dims.slice(0,-2)),p=P.size(e.inputs[1].dims.slice(0,-2));if(u!==1&&l===1&&p===1){let d=e.inputs[0].reshape([1,u,a]),o=e.inputs[1].reshape([1,a,r]),n=[1,u,r],i=[d,o];e.compute(di(i,{activation:""},t,n),{inputs:i})}else e.compute(di(e.inputs,{activation:""},t))}}}),ih,oh,sh,U_,q_,s$=I(()=>{"use strict";K(),J(),ve(),Q(),ih=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],a=r.dims.length;if(r.dims[a-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let l=Math.floor((t.k+t.blockSize-1)/t.blockSize),u=t.blockSize/8*t.bits,p=e[1];if(!P.areEqual(p.dims,[t.n,l,u]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let d=e[2].dims;if(P.size(d)!==t.n*l)throw new Error("scales input size error.");if(e.length===4){let o=e[3].dims,n=t.n*(t.bits===8?l:Math.floor((l*t.bits+7)/8));if(P.size(o)!==n)throw new Error("zeroPoints input size error.")}},oh=(e,t)=>{let r=e[0].dims,a=r.length,l=r[a-2],u=t.k,p=t.n,d=r.slice(0,a-2),o=P.size(d),n=e[1].dims[2]/4,i=e[0].dataType,s=we(t.k),c=we(n),h=we(p),f=d.concat([l,p]),g=l>1&&p/h%2===0?2:1,y=P.size(f)/h/g,b=64,m=[],_=[o,l,u/s],v=P.convertShape(e[1].dims).slice();v.splice(-1,1,n/c),m.push(...W(_)),m.push(...W(v)),m.push(...W(e[2].dims)),e.length===4&&m.push(...W(P.convertShape(e[3].dims)));let x=[o,l,p/h];m.push(...W(x));let $=T=>{let E=_.length,D=A("a",e[0].dataType,E,s),R=A("b",12,v.length,c),G=A("scales",e[2].dataType,e[2].dims.length),B=[D,R,G],S=e.length===4?A("zero_points",12,e[3].dims.length):void 0;S&&B.push(S);let Y=x.length,w=U("output",e[0].dataType,Y,h),k=Oe(e[0].dataType),N=(()=>{switch(s){case 1:return`array<${k}, 8>`;case 2:return`mat4x2<${k}>`;case 4:return`mat2x4<${k}>`;default:throw new Error(`${s}-component is not supported.`)}})(),V=Math.floor(32/t.bits),F=Math.floor(V/8),X=()=>{let j="";for(let z=0;z<F;z++){let oe=z*t.bits*4,te=oe+t.bits;j+=`
          // reuse a data (pass ${z})
            var input_offset${z>0?z:""} = ${z===0?D.indicesToOffset(`${D.type.indices}(batch, row, word_offset)`):"input_offset"};
            var a_data${z>0?z:""}: ${N};
            for (var j${z>0?z:""}: u32 = 0; j${z>0?z:""} < ${8/s}; j${z>0?z:""}++) {
              a_data${z>0?z:""}[j${z>0?z:""}] = ${D.getByOffset(`input_offset${z>0?z:""}`)};
              input_offset${z>0?z:""}++;
            }
          `;for(let re=0;re<h*g;re++)j+=`
            b_value = ${c===1?`b${re}_data`:`b${re}_data[i]`};
            ${t.bits===2?`{
              let half_word = b_value >> ${z*16}u;
              let byte_lo = half_word & 0xFFu;
              let byte_hi = (half_word >> 8u) & 0xFFu;
              let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
              b_value_lower = unpack4xU8(spread_word & b_mask);
              b_value_upper = unpack4xU8((spread_word >> 2u) & b_mask);
            }`:`b_value_lower = unpack4xU8((b_value >> ${oe}u) & b_mask);
            b_value_upper = unpack4xU8((b_value >> ${te}u) & b_mask);`}
            b_quantized_values = ${N}(${Array.from({length:4},(ze,Fe)=>`${k}(b_value_lower[${Fe}]), ${k}(b_value_upper[${Fe}])`).join(", ")});
            b_dequantized_values = ${s===1?`${N}(${Array.from({length:8},(ze,Fe)=>`(b_quantized_values[${Fe}] - ${S?`zero_point${re}`:"zero_point"}) * scale${re}`).join(", ")});`:`(b_quantized_values - ${N}(${Array(8).fill(`${S?`zero_point${re}`:"zero_point"}`).join(",")})) * scale${re};`};
            workgroup_shared[local_id.x * ${g} + ${Math.floor(re/h)}]${h>1?`[${re%h}]`:""} += ${Array.from({length:8/s},(ze,Fe)=>`${s===1?`a_data${z>0?z:""}[${Fe}] * b_dequantized_values[${Fe}]`:`dot(a_data${z>0?z:""}[${Fe}], b_dequantized_values[${Fe}])`}`).join(" + ")};
          `}return j},O=()=>{let j=`
            var col_index = col * ${h};
            ${S?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (nBlocksPerCol + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${k}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            `;for(let z=0;z<h*g;z++)j+=`
            let scale${z} = ${G.getByOffset("col_index * nBlocksPerCol + block")};
            ${S?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            zero_point_word = ${S.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${z} = ${k}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:""}
            col_index += 1;`;return j},M=()=>{let j=`col_index = col * ${h};`;for(let z=0;z<h*g;z++)j+=`
            let b${z}_data = ${R.getByIndices(`${R.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return j+=`
            var b_value: u32;
            let b_mask: u32 = ${t.bits===2?"0x03030303u":"0x0F0F0F0Fu"};
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${N};
            var b_dequantized_values: ${N};`,j};return`
        var<workgroup> workgroup_shared: array<${w.type.value}, ${g*b}>;
        ${T.declareVariables(...B,w)}
        ${T.mainStart([b,1,1])}
          let output_indices = ${w.offsetToIndices(`(global_idx / ${b}) * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/s};
            ${O()}
            for (var word: u32 = 0; word < ${n}; word += ${c}) {
              ${M()}
              for (var i: u32 = 0; i < ${c}; i++) {
                ${X()}
                word_offset += ${V/s};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${g}) {
            var output_value: ${w.type.value} = ${w.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${g};
            }
            ${w.setByIndices(`${w.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${s};${c};${h};${g};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:f,dataType:i}],dispatchGroup:{x:y},programUniforms:m}),getShaderSource:$}},sh=(e,t)=>{let r=e[0].dims,a=r.length,l=r[a-2],u=t.k,p=t.n,d=r.slice(0,a-2),o=P.size(d),n=e[1].dims[2]/4,i=e[0].dataType,s=we(t.k),c=we(n),h=d.concat([l,p]),f=128,g=p%8===0?8:p%4===0?4:1,y=f/g,b=Math.floor(32/t.bits),m=y*c*b,_=m/s,v=m/t.blockSize,x=P.size(h)/g,$=[],T=[o,l,u/s],E=P.convertShape(e[1].dims).slice();E.splice(-1,1,n/c),$.push(...W(T)),$.push(...W(E)),$.push(...W(e[2].dims)),e.length===4&&$.push(...W(P.convertShape(e[3].dims)));let D=[o,l,p];$.push(...W(D));let R=G=>{let B=T.length,S=A("a",e[0].dataType,B,s),Y=A("b",12,E.length,c),w=A("scales",e[2].dataType,e[2].dims.length),k=[S,Y,w],N=e.length===4?A("zero_points",12,e[3].dims.length):void 0;N&&k.push(N);let V=D.length,F=U("output",e[0].dataType,V),X=Oe(e[0].dataType),O=()=>{switch(s){case 1:return`
          let a_data0 = vec4<${X}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${X}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${X}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${X}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${s}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${S.type.value}, ${_}>;
        var<workgroup> inter_results: array<array<${F.type.value}, ${y}>, ${g}>;
        ${G.declareVariables(...k,F)}
        ${G.mainStart([y,g,1])}
          let output_indices = ${F.offsetToIndices(`workgroup_index * ${g}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${v} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${_};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${_}; a_offset += ${f})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${S.getByIndices(`${S.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${S.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${v} + local_id.x;
            ${N?`
            let zero_point_values_per_byte: u32 = ${Math.floor(8/t.bits)}u;
            let zero_point_bytes_per_col = (n_blocks_per_col + zero_point_values_per_byte - 1u) / zero_point_values_per_byte;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block / zero_point_values_per_byte);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_sub_offset: u32 = block % zero_point_values_per_byte;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_sub_offset * ${t.bits}u);
            let zero_point_word = ${N.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${X}((zero_point_word) & ${t.bits===2?"0x3u":"0xFu"});`:`
            // The default zero point is ${Math.pow(2,t.bits-1)} for unsigned ${t.bits}-bit quantization.
            let zero_point = ${X}(${Math.pow(2,t.bits-1).toFixed(1)});`}
            let scale = ${w.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${Y.getByIndices(`${Y.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/s};
            for (var i: u32 = 0; i < ${c}; i++) {
              let b_value = ${c===1?"b_data":"b_data[i]"};
              ${(()=>{let M=Math.floor(b/8),j="";for(let z=0;z<M;z++){let oe=z*t.bits*4,te=oe+t.bits;j+=`
              ${O()}
              {${t.bits===2?`
                let half_word = b_value >> ${z*16}u;
                let byte_lo = half_word & 0xFFu;
                let byte_hi = (half_word >> 8u) & 0xFFu;
                let spread_word = (byte_lo & 0xFu) | ((byte_lo >> 4u) << 8u) | ((byte_hi & 0xFu) << 16u) | ((byte_hi >> 4u) << 24u);
                let b_value_lower = unpack4xU8(spread_word & 0x03030303u);
                let b_value_upper = unpack4xU8((spread_word >> 2u) & 0x03030303u);`:`
                let b_value_lower = unpack4xU8((b_value >> ${oe}u) & 0x0F0F0F0Fu);
                let b_value_upper = unpack4xU8((b_value >> ${te}u) & 0x0F0F0F0Fu);`}
                let b_quantized_values = mat2x4<${X}>(${Array.from({length:4},(re,ze)=>`${X}(b_value_lower[${ze}]), ${X}(b_value_upper[${ze}])`).join(", ")});
                let b_dequantized_values = (b_quantized_values - mat2x4<${X}>(${Array(8).fill("zero_point").join(",")})) * scale;
                inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(re,ze)=>`${`dot(a_data${ze}, b_dequantized_values[${ze}])`}`).join(" + ")};
              }
              word_offset += ${8/s};`}return j})()}
            }
            workgroupBarrier();
          }

          if (local_idx < ${g}) {
            var output_value: ${F.type.value} = ${F.type.value}(0);
            for (var b = 0u; b < ${y}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${F.setByIndices(`${F.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${s};${c};${y};${g}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:h,dataType:i}],dispatchGroup:{x},programUniforms:$}),getShaderSource:R}},U_=(e,t)=>{ih(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(sh(e.inputs,t)):e.compute(oh(e.inputs,t))},q_=e=>pe(e)}),ah,uh,lh,dh,ph,ch,hh,fh,G_,a$=I(()=>{"use strict";K(),J(),Q(),ah=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},uh=(e,t,r)=>{let a="";for(let l=t-1;l>=0;--l)a+=`
            k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${q("uniforms.x_shape",l,t)})) {
              break;
            }
            offset += k * i32(${q("uniforms.x_strides",l,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${a}
            value = x[offset];
          }
      `},lh=(e,t,r)=>{let a="";for(let l=t-1;l>=0;--l)a+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${q("uniforms.x_shape",l,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${q("uniforms.x_shape",l,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},dh=(e,t,r)=>{let a="";for(let l=t-1;l>=0;--l)a+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${q("uniforms.x_shape",l,t)})) {
                  k = i32(${q("uniforms.x_shape",l,t)}) - 1;
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},ph=(e,t,r)=>{let a="";for(let l=t-1;l>=0;--l)a+=`
                k = i32(${e.indicesGet("indices",l)}) - ${q("uniforms.pads",l,r)};
                if (k < 0)  {
                  k += i32(${q("uniforms.x_shape",l,t)}]);
                }
                if (k >= i32(${q("uniforms.x_shape",l,t)})) {
                  k -= i32(${q("uniforms.x_shape",l,t)});
                }
                offset += k * i32(${q("uniforms.x_strides",l,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${a}
              value = x[offset];
          `},ch=(e,t,r)=>{switch(r.mode){case 0:return uh(e,t,r.pads.length);case 1:return lh(e,t,r.pads.length);case 2:return dh(e,t,r.pads.length);case 3:return ph(e,t,r.pads.length);default:throw new Error("Invalid mode")}},hh=(e,t)=>{let r=P.padShape(e[0].dims.slice(),t.pads),a=e[0].dims,l=P.size(r),u=[{type:12,data:l},{type:6,data:t.pads}],p=e.length>=3&&e[2].data;t.mode===0&&u.push({type:p?e[2].dataType:1,data:t.value}),u.push(...W(e[0].dims,r));let d=["rank"],o=n=>{let i=U("output",e[0].dataType,r.length),s=A("x",e[0].dataType,a.length),c=s.type.value,h=ch(i,a.length,t),f=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&f.push({name:"constant_value",type:p?c:"f32"}),`
            ${n.registerUniforms(f).declareVariables(s,i)}
            ${n.mainStart()}
            ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${i.offsetToIndices("global_idx")};

            var value = ${c}(0);
            ${h}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${p}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(P.size(r)/64)},programUniforms:u}),getShaderSource:o}},fh=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),a=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,l=e[0].dims.length,u=new Int32Array(2*l).fill(0);if(e.length>=4){let d=e[3].getBigInt64Array();for(let o=0;o<d.length;o++)u[Number(d[o])]=Number(r[o]),u[Number(d[o])+l]=Number(r[o+d.length])}else r.forEach((d,o)=>u[Number(o)]=Number(d));let p=[];return u.forEach(d=>p.push(d)),{mode:t.mode,value:a,pads:p}}else return t},G_=(e,t)=>{ah(e.inputs);let r=fh(e.inputs,t);e.compute(hh(e.inputs,r),{inputs:[0]})}}),er,Uo,qo,Go,Ho,gh,mh,Wo,Ko,H_,W_,Xo,K_,X_,Zo,Z_,J_,Q_,Y_,u$=I(()=>{"use strict";Ne(),K(),J(),Q(),er=e=>{if(Z.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},Uo=(e,t,r)=>{let a=t.format==="NHWC",l=e.dims.slice();a&&l.splice(1,0,l.pop());let u=Object.hasOwnProperty.call(t,"dilations"),p=t.kernelShape.slice(),d=t.strides.slice(),o=u?t.dilations.slice():[],n=t.pads.slice();ui.adjustPoolAttributes(r,l,p,d,o,n);let i=ui.computePoolOutputShape(r,l,d,o,p,n,t.autoPad,t.ceilMode),s=Object.assign({},t);u?Object.assign(s,{kernelShape:p,strides:d,pads:n,dilations:o,cacheKey:t.cacheKey}):Object.assign(s,{kernelShape:p,strides:d,pads:n,cacheKey:t.cacheKey});let c=i.slice();return c.push(c.splice(1,1)[0]),[s,a?c:i]},qo=(e,t)=>{let r=t.format==="NHWC",a=P.size(e),l=P.size(t.kernelShape),u=[{type:12,data:a},{type:12,data:l}],p=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let d=t.kernelShape[t.kernelShape.length-1],o=t.strides[t.strides.length-1],n=t.pads[t.pads.length/2-1],i=t.pads[t.pads.length-1],s=!!(n+i);u.push({type:12,data:d},{type:12,data:o},{type:12,data:n},{type:12,data:i}),p.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let c=!1;if(t.kernelShape.length===2){let h=t.kernelShape[t.kernelShape.length-2],f=t.strides[t.strides.length-2],g=t.pads[t.pads.length/2-2],y=t.pads[t.pads.length-2];c=!!(g+y),u.push({type:12,data:h},{type:12,data:f},{type:12,data:g},{type:12,data:y}),p.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[u,p,!0,s,c]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let d=P.computeStrides(t.kernelShape);u.push({type:12,data:d},{type:12,data:t.pads},{type:12,data:t.strides}),p.push({name:"kernelStrides",type:"u32",length:d.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let o=t.pads.reduce((n,i)=>n+i);return[u,p,!!o,!1,!1]}},Go=(e,t,r,a,l,u,p,d,o,n,i,s)=>{let c=l.format==="NHWC",h=t.type.value,f=U("output",t.type.tensor,a);if(l.kernelShape.length<=2){let g="",y="",b="",m=r-(c?2:1);if(i?g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${m}] < 0 || xIndices[${m}]
                      >= uniforms.x_shape[${m}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${u}
                }`:g=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${m}] = indices[${m}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${u}
                }`,l.kernelShape.length===2){let _=r-(c?3:2);s?y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${_}] < 0 || xIndices[${_}] >= uniforms.x_shape[${_}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:y=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(o).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var value = ${h}(${d});
              var pad = 0;
              ${y}
              ${g}
              ${b}
              ${p}

              output[global_idx] = value;
            }`}else{if(c)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let g=l.kernelShape.length,y=l.pads.length,b="";return n?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${u}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${u}
            `,`
            ${e.registerUniforms(o).declareVariables(t,f)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${f.offsetToIndices("global_idx")};
              var xIndices = ${f.offsetToIndices("global_idx")};

              var offsets: array<u32, ${g}>;

              var value = ${h}(${d});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${g-1}u; j++) {
                  offsets[j] = offset / ${q("uniforms.kernelStrides","j",g)};
                  offset -= offsets[j] * ${q("uniforms.kernelStrides","j",g)};
                }
                offsets[${g-1}] = offset;

                isPad = false;
                for (var j = ${r-g}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${q("uniforms.strides",`j - ${r-g}u`,g)}
                    + offsets[j - ${r-g}u] - ${q("uniforms.pads","j - 2u",y)};
                  ${b}
              }
              ${p}

              output[global_idx] = value;
            }`}},Ho=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,gh=e=>`${Ho(e)};${e.countIncludePad}`,mh=e=>`${Ho(e)};${e.storageOrder};${e.dilations}`,Wo=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Ko=(e,t,r,a)=>{let[l,u]=Uo(t,a,r),p=A("x",t.dataType,t.dims.length),d=p.type.value,o="value += x_val;",n="";l.countIncludePad?n+=`value /= ${d}(uniforms.kernelSize);`:n+=`value /= ${d}(i32(uniforms.kernelSize) - pad);`;let[i,s,c,h,f]=qo(u,l);i.push(...W(t.dims,u));let g=["rank"];return{name:e,shaderCache:{hint:`${a.cacheKey};${c};${h};${f}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(P.size(u)/64)},programUniforms:i}),getShaderSource:y=>Go(y,p,t.dims.length,u.length,l,o,n,0,s,c,h,f)}},H_=e=>{let t=e.count_include_pad!==0,r=Wo(e);if(r.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding/divisor) is not yet implemented in the WebGPU AveragePool kernel");let a={countIncludePad:t,...r,cacheKey:""};return{...a,cacheKey:gh(a)}},W_=(e,t)=>{er(e.inputs),e.compute(Ko("AveragePool",e.inputs[0],!1,t))},Xo={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},K_=e=>{let t=e.format;return{format:t,...Xo,cacheKey:t}},X_=(e,t)=>{er(e.inputs),e.compute(Ko("GlobalAveragePool",e.inputs[0],!0,t))},Zo=(e,t,r,a)=>{let[l,u]=Uo(t,a,r),p=`
      value = max(x_val, value);
    `,d="",o=A("x",t.dataType,t.dims.length),n=["rank"],[i,s,c,h,f]=qo(u,l);return i.push(...W(t.dims,u)),{name:e,shaderCache:{hint:`${a.cacheKey};${c};${h};${f}`,inputDependencies:n},getRunData:()=>({outputs:[{dims:u,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(P.size(u)/64)},programUniforms:i}),getShaderSource:g=>Go(g,o,t.dims.length,u.length,l,p,d,t.dataType===10?-65504:-1e5,s,c,h,f)}},Z_=(e,t)=>{er(e.inputs),e.compute(Zo("MaxPool",e.inputs[0],!1,t))},J_=e=>{let t=e.storage_order,r=e.dilations,a=Wo(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(a.ceilMode!==0)throw new Error("ceil_mode output-shape is computed, but ceil_mode kernel execution (padding) is not yet implemented in the WebGPU MaxPool kernel");let l={storageOrder:t,dilations:r,...a,cacheKey:""};return{...l,cacheKey:mh(l)}},Q_=e=>{let t=e.format;return{format:t,...Xo,cacheKey:t}},Y_=(e,t)=>{er(e.inputs),e.compute(Zo("GlobalMaxPool",e.inputs[0],!0,t))}}),bh,yh,ew,tw,l$=I(()=>{"use strict";K(),J(),ve(),Q(),bh=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,a)=>r===e[2].dims[a]).reduce((r,a)=>r&&a,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((l,u)=>u===t.axis||l===e[0].dims[u]).reduce((l,u)=>l&&u,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],a=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/a)||t.blockSize>Math.ceil(r/(a-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},yh=(e,t)=>{let r=P.normalizeAxis(t.axis,e[0].dims.length),a=e[0].dataType,l=a===3,u=e[0].dims,p=e[1].dataType,d=P.size(u),o=a===3||a===2,n=o?[Math.ceil(P.size(e[0].dims)/4)]:e[0].dims,i=e[1].dims,s=e.length>2?e[2]:void 0,c=s?o?[Math.ceil(P.size(s.dims)/4)]:s.dims:void 0,h=i.length===0||i.length===1&&i[0]===1,f=h===!1&&i.length===1,g=we(d),y=h&&(!o||g===4),b=y?g:1,m=y&&!o?g:1,_=A("input",o?12:a,n.length,m),v=A("scale",p,i.length),x=s?A("zero_point",o?12:a,c.length):void 0,$=U("output",p,u.length,b),T=[_,v];x&&T.push(x);let E=[n,i];s&&E.push(c);let D=[{type:12,data:d/b},{type:12,data:r},{type:12,data:t.blockSize},...W(...E,u)],R=G=>{let B=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${G.registerUniforms(B).declareVariables(...T,$)}
      ${G.mainStart()}
          ${G.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${$.offsetToIndices("global_idx")};

          // Set input x
          ${o?`
            let input = ${_.getByOffset("global_idx / 4")};
            let x_vec = ${l?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${_.getByOffset("global_idx")};`};

          // Set scale input
          ${h?`let scale_value= ${v.getByOffset("0")}`:f?`
            let scale_index = ${$.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${v.getByOffset("scale_index")};`:`
            var scale_indices: ${v.type.indices} = output_indices;
            let index = ${v.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${v.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${v.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${x?h?o?`
                let zero_point_input = ${x.getByOffset("0")};
                let zero_point_vec =  ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${x.getByOffset("0")}`:f?o?`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${x.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${$.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${x.getByOffset("zero_point_index")};`:o?`
                let zero_point_offset = ${v.indicesToOffset("scale_indices")};
                let zero_point_input = ${x.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${l?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${x.getByIndices("scale_indices")};`:`let zero_point_value = ${o?l?"i32":"u32":_.type.value}(0);`};
      // Compute and write output
      ${$.setByOffset("global_idx",`${$.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:x?["rank","rank","rank"]:["rank","rank"]},getShaderSource:R,getRunData:()=>({outputs:[{dims:u,dataType:p}],dispatchGroup:{x:Math.ceil(d/b/64),y:1,z:1},programUniforms:D})}},ew=(e,t)=>{bh(e.inputs,t),e.compute(yh(e.inputs,t))},tw=e=>pe({axis:e.axis,blockSize:e.blockSize})}),_h,wh,nw,d$=I(()=>{"use strict";Ne(),K(),Q(),_h=(e,t,r)=>{let a=e===t,l=e<t&&r<0,u=e>t&&r>0;if(a||l||u)throw new Error("Range these inputs' contents are invalid.")},wh=(e,t,r,a)=>{let l=Math.abs(Math.ceil((t-e)/r)),u=[l],p=l,d=[{type:12,data:p},{type:a,data:e},{type:a,data:r},...W(u)],o=n=>{let i=U("output",a,u.length),s=i.type.value,c=[{name:"outputSize",type:"u32"},{name:"start",type:s},{name:"delta",type:s}];return`
        ${n.registerUniforms(c).declareVariables(i)}
        ${n.mainStart()}
        ${n.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${s}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${a}`},getShaderSource:o,getRunData:()=>({outputs:[{dims:u,dataType:a}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:d})}},nw=e=>{let t=0,r=0,a=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],a=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],a=e.inputs[2].getFloat32Array()[0]),Z.webgpu.validateInputContent&&_h(t,r,a),e.compute(wh(t,r,a,e.inputs[0].dataType),{inputs:[]})}}),vh,xh,rw,iw,p$=I(()=>{"use strict";K(),J(),ve(),Q(),vh=(e,t,r,a)=>{if(e!=="none"&&a!=="i32"&&a!=="u32"&&a!=="f32")throw new Error(`Input ${a} is not supported with reduction ${e}.`);let l=`{
                var oldValue = 0;
                loop {
                  let newValueF32 =`,u=`;
                  let newValue = bitcast<i32>(newValueF32);
                  let res = atomicCompareExchangeWeak(&${t}, oldValue, newValue);
                  if res.exchanged {
                    break;
                  }
                  oldValue = res.old_value;
                }
              }`;switch(e){case"none":return`${t}=${r};`;case"add":return a==="i32"||a==="u32"?`atomicAdd(&${t}, bitcast<${a}>(${r}));`:`
              ${l}bitcast<${a}>(oldValue) + (${r})${u}`;case"max":return a==="i32"||a==="u32"?`atomicMax(&${t}, bitcast<${a}>(${r}));`:`
                ${l}max(bitcast<f32>(oldValue), (${r}))${u}`;case"min":return a==="i32"||a==="u32"?`atomicMin(&${t}, bitcast<${a}>(${r}));`:`${l}min(bitcast<${a}>(oldValue), (${r}))${u}`;case"mul":return`${l}(bitcast<${a}>(oldValue) * (${r}))${u}`;default:throw new Error(`Reduction ${e} is not supported.`)}},xh=(e,t)=>{let r=e[0].dims,a=e[1].dims,l=r,u=1,p=Math.ceil(P.sizeToDimension(a,a.length-1)/u),d=a[a.length-1],o=P.sizeFromDimension(r,d),n=[{type:12,data:p},{type:12,data:d},{type:12,data:o},...W(e[1].dims,e[2].dims,l)],i=s=>{let c=A("indices",e[1].dataType,e[1].dims.length),h=A("updates",e[2].dataType,e[2].dims.length,u),f=t.reduction!=="none"&&t.reduction!==""?Py("output",e[0].dataType,l.length):U("output",e[0].dataType,l.length,u);return`
      ${s.registerUniform("output_size","u32").registerUniform("last_index_dimension","u32").registerUniform("num_updates_elements","u32").declareVariables(c,h,f)}
      ${s.mainStart()}
        ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
  var data_offset = 0u;
  let indices_start = uniforms.last_index_dimension * global_idx;
  let indices_end = indices_start + uniforms.last_index_dimension;
  for (var i = indices_start; i < indices_end; i++) {
    var index = i32(indices[i].x);
    ${e[0].dims.length===1?`
    let element_count_dim = uniforms.output_strides;
    let dim_value = uniforms.output_shape;`:`
    let element_count_dim = uniforms.output_strides[i - indices_start];
    let dim_value = uniforms.output_shape[i - indices_start];`}
    if (index >= 0) {
      if (index >= i32(dim_value)) {
        index = i32(dim_value - 1);
      }
    } else {
      if (index < -i32(dim_value)) {
        index = 0;
      } else {
        index += i32(dim_value);
      }
    }
    data_offset += u32((u32(index) * element_count_dim));
  }

  for (var i = 0u; i < uniforms.num_updates_elements; i++) {
    let value = updates[uniforms.num_updates_elements * global_idx + i];
    ${vh(t.reduction,"output[data_offset + i]","value",f.type.value)}
  }

      }`};return{name:"ScatterND",shaderCache:{hint:`${t.cacheKey}_${t.reduction}`,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:n}),getShaderSource:i}},rw=e=>pe({reduction:e.reduction}),iw=(e,t)=>{e.compute(xh(e.inputs,t),{inputs:[e.inputs[1],e.inputs[2]],outputs:[]})}}),$h,Th,Ih,Jo,Sh,Oh,Eh,Ph,kh,Ah,Dh,zh,Qo,Nh,Ch,Rh,Bh,Mh,ow,sw,c$=I(()=>{"use strict";K(),J(),ve(),Q(),$h=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Th=(e,t,r)=>{t.every(l=>l>=0&&l<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let a=new Array(r).fill(1);return t.forEach((l,u)=>a[l]=e[u]),a},Ih=(e,t,r,a,l,u)=>{let[p,d,o]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],n=e[0].dims.length;if(p>0&&e.length>p&&e[p].dims.length>0)e[p].getFloat32Array().forEach(i=>u.push(i));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0){if(e[d].getFloat32Array().forEach(i=>a.push(i)),a.length!==0&&a.length!==n&&r>=18&&a.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");$h(a,t),t.axes.length>0&&Th(a,t.axes,n).forEach((i,s)=>a[s]=i)}if(o>0&&e.length>o&&e[o].dims.length===1&&e[o].dims[0]>0&&(e[o].getBigInt64Array().forEach(i=>l.push(Number(i))),l.length!==0&&l.length!==n&&r>=18&&l.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(l.length!==0&&l.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof a<"u"&&typeof l<"u"&&a.length>0&&l.length>n)throw new Error("Resize requires only of scales or sizes to be specified")},Jo=(e,t,r,a)=>`
  // The whole part and the fractional part are calculated separately due to inaccuracy of floating
  // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
  // offset-by-one error later in floor().
  let big = (${e}) * (${t});
  let whole = ${a}(big / (${r}));
  let fract = ${a}(big % (${r})) / ${a}(${r});
  return whole + fract;
`,Sh=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`
          if (xScale < 1.0 || floor(xScale) != xScale) {
            return ${t}(xResized) / ${t}(xScale);
          } else {
            ${Jo("xResized","lengthOriginal","lengthResized",t)}
          }
        `;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    ${Jo("xResized","lengthOriginal - 1","lengthResized - 1",t)}
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",Oh=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",Eh=(e,t,r)=>{let a=new Array(r).fill(0).concat(new Array(r).fill(1)),l=e.length===0?a:e.slice();return t.length>0?(t.forEach((u,p)=>{a[u]=l[p],a[p+r]=l[t.length+p]}),a):l},Ph=(e,t,r,a)=>{let l=[];if(r.length>0)if(a.length>0){if(e.forEach(u=>l.push(u)),Math.max(...a)>e.length)throw new Error("axes is out of bound");a.forEach((u,p)=>l[u]=r[p])}else r.forEach(u=>l.push(u));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");l=e.map((u,p)=>Math.round(u*t[p]))}return l},kh=(e,t,r)=>{let a=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(u=>t[u]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(u=>t[u]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let l=e.slice();return r.axes.length>0?(r.axes.forEach(u=>t[u]=a),r.axes.forEach(u=>l[u]=Math.round(e[u]*t[u]))):(t.fill(a,0,t.length),l.forEach((u,p)=>l[p]=Math.round(u*t[p]))),l},Ah=(e,t,r,a,l)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${q("uniforms.scales","i",a)};
        var roi_low = ${q("uniforms.roi","i",l)};
        var roi_hi = ${q("uniforms.roi",`i + ${t.length}`,l)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${q("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${q("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,Dh=(e,t,r,a,l,u,p)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${a.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${q("uniforms.scales","i",l)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${q("uniforms.roi","i",u)};
          var roi_hi = ${q("uniforms.roi",`i + ${r.length}`,u)};
          var input_shape_i = ${q("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${q("uniforms.output_shape","i",a.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${p} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i","input_index")}
      }
      return input_indices;
    }`,zh=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${q("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Qo=(e,t,r,a)=>e.rank>a?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",Nh=(e,t,r,a,l)=>{let[u,p,d,o]=r.length===2?[-1,0,1,-1]:[0,2,3,1],n=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${n} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",p,`max(0, min(row, ${r[p]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(col, ${r[d]} - 1))`)};
      ${Qo(e,o,u,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${n} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${n} = originalIndices[${p}];
      var col:${n} = originalIndices[${d}];
      ${a?`if (row < 0 || row > (${r[p]} - 1) || col < 0 || col > (${r[d]} - 1)) {
        return ${l};
      }`:""};
      row = max(0, min(row, ${r[p]} - 1));
      col = max(0, min(col, ${r[d]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${o}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${u}])`:"0"};
      var x11: ${n} = getInputValue(batch, channel, row1, col1);
      var x12: ${n} = getInputValue(batch, channel, row1, col2);
      var x21: ${n} = getInputValue(batch, channel, row2, col1);
      var x22: ${n} = getInputValue(batch, channel, row2, col2);
      var dx1: ${n} = abs(row - ${n}(row1));
      var dx2: ${n} = abs(${n}(row2) - row);
      var dy1: ${n} = abs(col - ${n}(col1));
      var dy2: ${n} = abs(${n}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},Ch=(e,t,r,a,l,u,p,d,o,n)=>{let i=r.length===2,s=!0,[c,h]=i?[0,1]:s?[2,3]:[1,2],f=e.type.value,g=y=>{let b=y===c?"row":"col";return`
      fn ${b}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${f} {
        var output_index = ${t.indicesGet("output_indices",y)};
        var originalIdx: ${f} = getOriginalCoordinateFromResizedCoordinate(output_index, ${l[y]},
        ${a[y]}, ${r[y]}, ${u[y]}, ${u[y]} + ${r.length});
        var fractOriginalIdx: ${f} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${d} && (originalIdx < 0 || originalIdx > (${r[y]} - 1))) {
          return ${o};
        }
        var data: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${b}: ${f} = originalIdx + ${f}(i);
          if (${b} < 0 || ${b} >= ${r[y]}) {
            ${n?`coefs[i + 1] = 0.0;
                        continue;`:d?`return ${o};`:`${b} = max(0, min(${b}, ${r[y]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",y,`u32(${b})`)};
          data[i + 1] = ${y===c?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${g(c)};
    ${g(h)};
  fn getCubicInterpolationCoefs(s: ${f}) -> array<${f}, 4> {
    var absS = abs(s);
    var coeffs: array<${f}, 4> = array<${f}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${f} = 1.0 - absS;
    var twoMinusAbsS: ${f} = 2.0 - absS;
    var onePlusAbsS: ${f} = 1.0 + absS;
    coeffs[0] = ((${p} * onePlusAbsS - 5 * ${p}) * onePlusAbsS + 8 * ${p}) * onePlusAbsS - 4 * ${p};
    coeffs[1] = ((${p} + 2) * absS - (${p} + 3)) * absS * absS + 1;
    coeffs[2] = ((${p} + 2) * oneMinusAbsS - (${p} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${p} * twoMinusAbsS - 5 * ${p}) * twoMinusAbsS + 8 * ${p}) * twoMinusAbsS - 4 * ${p};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${f}, 4>, coefs: array<${f}, 4>) -> ${f} {
    var coefsSum: ${f} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${f} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},Rh=(e,t,r,a,l)=>{let[u,p,d,o,n]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],i=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${i} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",p,`max(0, min(depth, ${r[p]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(height, ${r[d]} - 1))`)};
      ${e.indicesSet("input_indices",o,`max(0, min(width, ${r[o]} - 1))`)};
      ${Qo(e,n,u,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${i} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${i} = originalIndices[${p}];
      var height:${i} = originalIndices[${d}];
      var width:${i} = originalIndices[${o}];
      ${a?`if (depth < 0 || depth > (${r[p]} - 1) || height < 0 || height > (${r[d]} - 1) || width < 0 || (width > ${r[o]} - 1)) {
      return ${l};
        }`:""};

    depth = max(0, min(depth, ${r[p]} - 1));
      height = max(0, min(height, ${r[d]} - 1));
      width = max(0, min(width, ${r[o]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${n}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${u}])`:"0"};

      var x111: ${i} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${i} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${i} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${i} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${i} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${i} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${i} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${i} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${i} = abs(depth - ${i}(depth1));
      var dx2: ${i} = abs(${i}(depth2) - depth);
      var dy1: ${i} = abs(height - ${i}(height1));
      var dy2: ${i} = abs(${i}(height2) - height);
      var dz1: ${i} = abs(width - ${i}(width1));
      var dz2: ${i} = abs(${i}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},Bh=(e,t,r,a,l,u)=>{let p=e.dims,d=Eh(u,t.axes,p.length),o=Ph(p,a,l,t.axes),n=a.slice();a.length===0&&(n=p.map((m,_)=>m===0?1:o[_]/m),t.keepAspectRatioPolicy!=="stretch"&&(o=kh(p,n,t)));let i=U("output",e.dataType,o.length),s=A("input",e.dataType,p.length),c=P.size(o),h=p.length===o.length&&p.every((m,_)=>m===o[_]),f=t.coordinateTransformMode==="tf_crop_and_resize",g=t.extrapolationValue,y=s.type.value,b=m=>`
      ${h?"":`
      ${Sh(t.coordinateTransformMode,y)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${zh(s,p)};
              ${Oh(t.nearestMode,r,y)};
              ${Dh(s,i,p,o,n.length,d.length,f)};
              `;case"linear":return`
              ${Ah(i,p,o,n.length,d.length)};
              ${(()=>{if(p.length===2||p.length===4)return`${Nh(s,i,p,f,g)}`;if(p.length===3||p.length===5)return`${Rh(s,i,p,f,g)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(p.length===2||p.length===4)return`${Ch(s,i,p,o,n,d,t.cubicCoeffA,f,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${m.registerUniform("output_size","u32").registerUniform("scales","f32",n.length).registerUniform("roi","f32",d.length).declareVariables(s,i)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${h?"output[global_idx] = input[global_idx];":`
        let output_indices = ${i.offsetToIndices("global_idx")};
        var input_indices: ${s.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${s.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${p.length===2||p.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${n.length>0?t.mode==="cubic"?n:n.length:""}|${l.length>0?l:""}|${d.length>0?d:""}|${h}|${t.mode==="nearest"?p.length:p}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:o,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(c/64)},programUniforms:[{type:12,data:c},{type:1,data:n},{type:1,data:d},...W(p,o)]})}},Mh=e=>{let t=e.customDataBuffer;return new Uint32Array(t.buffer,t.byteOffset,1)[0]},ow=(e,t)=>{let r=[],a=[],l=[],u=Mh(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Ih(e.inputs,t,u,r,a,l),e.compute(Bh(e.inputs[0],t,u,r,a,l),{inputs:[0]})},sw=e=>{let t=e.antialias,r=e.axes,a=e.coordinateTransformMode,l=e.cubicCoeffA,u=e.excludeOutside!==0,p=e.extrapolationValue,d=e.keepAspectRatioPolicy,o=e.mode,n=e.nearestMode===""?"simple":e.nearestMode;return pe({antialias:t,axes:r,coordinateTransformMode:a,cubicCoeffA:l,excludeOutside:u,extrapolationValue:p,keepAspectRatioPolicy:d,mode:o,nearestMode:n})}}),Fh,jh,aw,h$=I(()=>{"use strict";K(),J(),Q(),Fh=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],a=e[2];if(t.dataType!==r.dataType||t.dataType!==a.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let l=t.dims[t.dims.length-1],u=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==l)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==u)throw new Error("Skip must have the same sequence length as input");if(a.dims.length!==1)throw new Error("Gamma must be 1D");if(a.dims[a.dims.length-1]!==l)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let p=e[3];if(p.dims.length!==1)throw new Error("Beta must be 1D");if(p.dims[p.dims.length-1]!==l)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let p=e[4];if(p.dims.length!==1)throw new Error("Bias must be 1D");if(p.dims[p.dims.length-1]!==l)throw new Error("Bias must have the same hidden size as input")}},jh=(e,t,r,a)=>{let l=t.simplified,u=e[0].dims,p=P.size(u),d=u,o=p,n=u.slice(-1)[0],i=a?u.slice(0,-1).concat(1):[],s=!l&&e.length>3,c=e.length>4,h=a&&r>1,f=a&&r>2,g=r>3,y=64,b=we(n),m=[{type:12,data:o},{type:12,data:b},{type:12,data:n},{type:1,data:t.epsilon}],_=x=>{let $=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],T=[A("x",e[0].dataType,e[0].dims,b),A("skip",e[1].dataType,e[1].dims,b),A("gamma",e[2].dataType,e[2].dims,b)];s&&T.push(A("beta",e[3].dataType,e[3].dims,b)),c&&T.push(A("bias",e[4].dataType,e[4].dims,b)),T.push(U("output",e[0].dataType,d,b)),h&&T.push(U("mean_output",1,i)),f&&T.push(U("inv_std_output",1,i)),g&&T.push(U("input_skip_bias_sum",e[0].dataType,d,b));let E=Oe(e[0].dataType),D=Oe(1,b);return`

      ${x.registerUniforms($).declareVariables(...T)}
      var<workgroup> sum_shared : array<${D}, ${y}>;
      var<workgroup> sum_squared_shared : array<${D}, ${y}>;

      ${x.mainStart([y,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${y};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${y};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${y-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${c?"bias[offset1d + i]":E+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${g?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Dn(E,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${y};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${jt("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${jt("square_sum",b)} / f32(uniforms.hidden_size) ${l?"":"- mean * mean"} + uniforms.epsilon);
        ${h?"mean_output[global_idx] = mean;":""}
        ${f?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${l?"":`- ${E}(mean)`}) *
            ${E}(inv_std_dev) * gamma[offset1d + i]
            ${s?"+ beta[offset1d + i]":""};
        }
      }`},v=[{dims:d,dataType:e[0].dataType}];return r>1&&v.push({dims:i,dataType:1}),r>2&&v.push({dims:i,dataType:1}),r>3&&v.push({dims:u,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${h};${f};${g}`,inputDependencies:e.map((x,$)=>"type")},getShaderSource:_,getRunData:()=>({outputs:v,dispatchGroup:{x:Math.ceil(o/n)},programUniforms:m})}},aw=(e,t)=>{Fh(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(jh(e.inputs,t,e.outputCount,!1),{outputs:r})}}),Lh,tr,Vh,Yo,Uh,qh,uw,lw,f$=I(()=>{"use strict";K(),J(),ve(),Q(),Lh=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,a)=>{if(e[a+1].dataType!==6&&e[a+1].dataType!==7)throw new Error(`Input ${a} must be an array of int32 or int64`)})},tr=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(a=>r.push(Number(a)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(a=>r.push(Number(a)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},Vh=(e,t)=>{if(e.length>1){let r=tr(e,1),a=tr(e,2),l=tr(e,3);return l.length===0&&(l=[...Array(e[0].dims.length).keys()]),pe({starts:r,ends:a,axes:l})}else return t},Yo=(e,t,r,a,l)=>{let u=e;return e<0&&(u+=r[a[t]]),l[t]<0?Math.max(0,Math.min(u,r[a[t]]-1)):Math.max(0,Math.min(u,r[a[t]]))},Uh=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length-1}; i >= 0; i--) {
            let input_shape_i = ${q("uniforms.input_shape","i",r.length)};
            let steps_i = ${q("uniforms.steps","i",r.length)};
            let signs_i = ${q("uniforms.signs","i",r.length)};
            let starts_i = ${q("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,qh=(e,t)=>{let r=e[0].dims,a=P.size(r),l=t.axes.length>0?P.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],u=tr(e,4);u.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),u.length===0&&(u=Array(l.length).fill(1));let p=t.starts.map((b,m)=>Yo(b,m,r,l,u)),d=t.ends.map((b,m)=>Yo(b,m,r,l,u));if(l.length!==p.length||l.length!==d.length)throw new Error("start, ends and axes should have the same number of elements");if(l.length!==r.length)for(let b=0;b<r.length;++b)l.includes(b)||(p.splice(b,0,0),d.splice(b,0,r[b]),u.splice(b,0,1));let o=u.map(b=>Math.sign(b));u.forEach((b,m,_)=>{if(b<0){let v=(d[m]-p[m])/b,x=p[m],$=x+v*u[m];p[m]=$,d[m]=x,_[m]=-b}});let n=r.slice(0);l.forEach((b,m)=>{n[b]=Math.ceil((d[b]-p[b])/u[b])});let i={dims:n,dataType:e[0].dataType},s=U("output",e[0].dataType,n.length),c=A("input",e[0].dataType,e[0].dims.length),h=P.size(n),f=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:p.length},{name:"signs",type:"i32",length:o.length},{name:"steps",type:"u32",length:u.length}],g=[{type:12,data:h},{type:12,data:p},{type:6,data:o},{type:12,data:u},...W(e[0].dims,n)],y=b=>`
      ${b.registerUniforms(f).declareVariables(c,s)}
        ${Uh(c,s,r)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${s.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${s.setByOffset("global_idx",c.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${o.length}_${p.length}_${u.length}`,inputDependencies:["rank"]},getShaderSource:y,getRunData:()=>({outputs:[i],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:g})}},uw=(e,t)=>{Lh(e.inputs,t);let r=Vh(e.inputs,t);e.compute(qh(e.inputs,r),{inputs:[0]})},lw=e=>{let t=e.starts,r=e.ends,a=e.axes;return pe({starts:t,ends:r,axes:a})}}),Gh,Hh,dw,pw,g$=I(()=>{"use strict";K(),J(),ve(),Vt(),Q(),Gh=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},Hh=(e,t)=>{let r=e.inputs[0],a=r.dims,l=P.size(a),u=a.length,p=P.normalizeAxis(t.axis,u),d=p<a.length-1,o,n=[];d?(n=Array.from({length:u},(T,E)=>E),n[p]=u-1,n[u-1]=p,o=e.compute(Xe(r,n),{inputs:[r],outputs:[-1]})[0]):o=r;let i=o.dims,s=i[u-1],c=l/s,h=we(s),f=s/h,g=64;c===1&&(g=256);let y=(T,E)=>E===4?`max(max(${T}.x, ${T}.y), max(${T}.z, ${T}.w))`:E===2?`max(${T}.x, ${T}.y)`:E===3?`max(max(${T}.x, ${T}.y), ${T}.z)`:T,b=A("x",o.dataType,o.dims,h),m=U("result",o.dataType,o.dims,h),_=b.type.value,v=Oe(o.dataType)==="f32"?`var threadMax = ${_}(-3.4028234663852886e+38f);`:`var threadMax = ${_}(-65504.0h);`,x=T=>`
      var<workgroup> rowMaxShared : ${_};
      var<workgroup> rowSumShared : ${_};
      var<workgroup> threadShared : array<${_}, ${g}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${_} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${_}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${T.registerUniform("packedCols","i32").declareVariables(b,m)}
      ${T.mainStart(g)}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${g};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${v}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${_}(${y("threadShared[0]",h)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${_}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${_}(${jt("threadShared[0]",h)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          var value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          // max operation protects against NaN since all values should be >=0
          value = max(value, ${_}(0.0));
          setValue(row, col, row_stride, value);
        }
      }`,$=e.compute({name:"Softmax",shaderCache:{hint:`${h};${g}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:i,dataType:o.dataType}],dispatchGroup:{x:c},programUniforms:[{type:6,data:f}]}),getShaderSource:x},{inputs:[o],outputs:[d?-1:0]})[0];d&&e.compute(Xe($,n),{inputs:[$]})},dw=(e,t)=>{Gh(e.inputs),Hh(e,t)},pw=e=>pe({axis:e.axis})}),es,Wh,Kh,Xh,cw,m$=I(()=>{"use strict";K(),J(),Q(),es=e=>Array.from(e.getBigInt64Array(),Number),Wh=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(es(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Kh=(e,t)=>{let r=[];for(let a=0;a<e.length;++a)r.push(e[a]*t[a]);return r},Xh=(e,t)=>{let r=e[0].dims,a=t??es(e[1]),l=Kh(r,a),u=P.size(l),p=e[0].dataType,d=A("input",p,r.length),o=U("output",p,l.length),n=i=>`
      const inputShape = ${d.indices(...r)};
      ${i.registerUniform("output_size","u32").declareVariables(d,o)}
      ${i.mainStart()}
      ${i.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${o.offsetToIndices("global_idx")};
      var input_indices: ${d.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${d.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${o.indicesGet("output_indices","i")}  % input_dim_i;

        ${d.indicesSet("input_indices","i","input_dim_value")}
      }
      ${o.setByOffset("global_idx",d.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${a}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(u/64)},programUniforms:[{type:12,data:u},...W(e[0].dims,l)]}),getShaderSource:n}},cw=e=>{Wh(e.inputs),e.compute(Xh(e.inputs),{inputs:[0]})}}),Zh,Jh,hw,b$=I(()=>{"use strict";K(),J(),Q(),Zh=(e,t,r,a,l)=>{let u=U("output_data",l,r.length,4),p=A("a_data",t[1].dataType,t[1].dims.length,4),d=A("b_data",t[2].dataType,t[2].dims.length,4),o=A("c_data",t[0].dataType,t[0].dims.length,4),n,i=(s,c,h)=>`select(${c}, ${s}, ${h})`;if(!a)n=u.setByOffset("global_idx",i(p.getByOffset("global_idx"),d.getByOffset("global_idx"),o.getByOffset("global_idx")));else{let s=(c,h,f="")=>{let g=`a_data[index_a${h}][component_a${h}]`,y=`b_data[index_b${h}][component_b${h}]`,b=`bool(c_data[index_c${h}] & (0xffu << (component_c${h} * 8)))`;return`
            let output_indices${h} = ${u.offsetToIndices(`global_idx * 4u + ${h}u`)};
            let offset_a${h} = ${p.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let offset_b${h} = ${d.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let offset_c${h} = ${o.broadcastedIndicesToOffset(`output_indices${h}`,u)};
            let index_a${h} = offset_a${h} / 4u;
            let index_b${h} = offset_b${h} / 4u;
            let index_c${h} = offset_c${h} / 4u;
            let component_a${h} = offset_a${h} % 4u;
            let component_b${h} = offset_b${h} % 4u;
            let component_c${h} = offset_c${h} % 4u;
            ${c}[${h}] = ${f}(${i(g,y,b)});
          `};l===9?n=`
            var data = vec4<u32>(0);
            ${s("data",0,"u32")}
            ${s("data",1,"u32")}
            ${s("data",2,"u32")}
            ${s("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:n=`
            ${s("output_data[global_idx]",0)}
            ${s("output_data[global_idx]",1)}
            ${s("output_data[global_idx]",2)}
            ${s("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(o,p,d,u)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${n}
      }`},Jh=e=>{let t=e[1].dims,r=e[2].dims,a=e[0].dims,l=e[1].dataType,u=!(P.areEqual(t,r)&&P.areEqual(r,a)),p=t,d=P.size(t);if(u){let n=Nn.calcShape(Nn.calcShape(t,r,!1),a,!1);if(!n)throw new Error("Can't perform where op on the given tensors");p=n,d=P.size(p)}let o=Math.ceil(d/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:n=>Zh(n,e,p,u,l),getRunData:()=>({outputs:[{dims:p,dataType:l}],dispatchGroup:{x:Math.ceil(d/64/4)},programUniforms:[{type:12,data:o},...W(a,t,r,p)]})}},hw=e=>{e.compute(Jh(e.inputs))}}),fw,y$=I(()=>{"use strict";A2(),Ua(),D2(),z2(),N2(),C2(),R2(),L2(),U2(),q2(),G2(),H2(),W2(),K2(),X2(),Z2(),J2(),Q2(),Y2(),e$(),t$(),n$(),r$(),i$(),o$(),s$(),z_(),a$(),u$(),l$(),d$(),p$(),Va(),c$(),M_(),h$(),f$(),g$(),R_(),m$(),Vt(),qa(),b$(),fw=new Map([["Abs",[i0]],["Acos",[o0]],["Acosh",[s0]],["Add",[L0]],["ArgMax",[e0,ra]],["ArgMin",[Yy,ra]],["Asin",[a0]],["Asinh",[u0]],["Atan",[l0]],["Atanh",[d0]],["Attention",[t0]],["AveragePool",[W_,H_]],["BatchNormalization",[n0]],["BiasAdd",[r0]],["BiasSplitGelu",[j0]],["Cast",[c0,p0]],["Ceil",[f0]],["Clip",[h0]],["Concat",[J0,Q0]],["Conv",[la,ua]],["ConvTranspose",[u_,a_]],["Cos",[g0]],["Cosh",[m0]],["CumSum",[l_,d_]],["DepthToSpace",[p_,c_]],["DequantizeLinear",[ew,tw]],["DFT",[h_,f_]],["Div",[V0]],["Einsum",[g_,m_]],["Elu",[b0,pr]],["Equal",[U0]],["Erf",[y0]],["Exp",[_0]],["Expand",[b_]],["FastGelu",[y_]],["Floor",[w0]],["FusedConv",[la,ua]],["Gather",[w_,__]],["GatherElements",[S_,I_]],["GatherBlockQuantized",[$_,T_]],["GatherND",[v_,x_]],["Gelu",[v0]],["Gemm",[E_,O_]],["GlobalAveragePool",[X_,K_]],["GlobalMaxPool",[Y_,Q_]],["Greater",[W0]],["GreaterOrEqual",[X0]],["GridSample",[P_,k_]],["GroupQueryAttention",[F_]],["HardSigmoid",[P0,E0]],["HardSwish",[k0]],["InstanceNormalization",[j_]],["LayerNormalization",[L_]],["LeakyRelu",[x0,pr]],["Less",[K0]],["LessOrEqual",[Z0]],["Log",[M0]],["MatMul",[V_]],["MatMulNBits",[U_,q_]],["MaxPool",[Z_,J_]],["Mul",[q0]],["MultiHeadAttention",[D_,A_]],["Neg",[T0]],["Not",[$0]],["Pad",[G_]],["Pow",[G0]],["QuickGelu",[F0,pr]],["Range",[nw]],["Reciprocal",[I0]],["ReduceMin",[Ky]],["ReduceMean",[Uy]],["ReduceMax",[Wy]],["ReduceSum",[Zy]],["ReduceProd",[Xy]],["ReduceL1",[qy]],["ReduceL2",[Gy]],["ReduceLogSum",[Qy]],["ReduceLogSumExp",[Hy]],["ReduceSumSquare",[Jy]],["Relu",[S0]],["Resize",[ow,sw]],["RotaryEmbedding",[B_]],["ScatterND",[iw,rw]],["Sigmoid",[O0]],["Sin",[A0]],["Sinh",[D0]],["Slice",[uw,lw]],["SkipLayerNormalization",[aw]],["Split",[N_,C_]],["Sqrt",[z0]],["Softmax",[dw,pw]],["Sub",[H0]],["Tan",[N0]],["Tanh",[C0]],["ThresholdedRelu",[B0,pr]],["Tile",[cw]],["Transpose",[Ay,Dy]],["Where",[hw]]])}),gw,_$=I(()=>{"use strict";Ne(),It(),Q(),gw=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,a,l){nt(e.programInfo.name);let u=this.backend.device,p=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let d=[];for(let n of t)d.push({binding:d.length,resource:{buffer:n.buffer}});for(let n of r)d.push({binding:d.length,resource:{buffer:n.buffer}});l&&d.push({binding:d.length,resource:l});let o=u.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:d,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let n={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:o,dispatchGroup:a};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(n)}p.setPipeline(e.computePipeline),p.setBindGroup(0,o),p.dispatchWorkgroups(...a),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ke(e.programInfo.name)}dispose(){}build(e,t){nt(e.name);let r=this.backend.device,a=[];[{feature:"shader-f16",extension:"f16"},{feature:"subgroups",extension:"subgroups"}].forEach(n=>{r.features.has(n.feature)&&a.push(`enable ${n.extension};`)});let l=ky(t,this.backend.device.limits),u=e.getShaderSource(l),p=`${a.join(`
`)}
${l.additionalImplementations}
${u}`,d=r.createShaderModule({code:p,label:e.name});ae("verbose",()=>`[WebGPU] ${e.name} shader code: ${p}`);let o=r.createComputePipeline({compute:{module:d,entryPoint:"main"},layout:"auto",label:e.name});return Ke(e.name),{programInfo:e,computePipeline:o,uniformVariablesInfo:l.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,a=typeof e=="number"?1:e.z||1,l=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=l&&r<=l&&a<=l)return[t,r,a];let u=t*r*a,p=Math.ceil(Math.sqrt(u));if(p>l){if(p=Math.ceil(Math.cbrt(u)),p>l)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[p,p,p]}else return[p,p,1]}}}),mw={};Rn(mw,{WebGpuBackend:()=>bw});var Qh,Yh,ef,bw,w$=I(()=>{"use strict";Ne(),K(),It(),Iy(),P2(),y$(),_$(),Qh=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let a=0;a<e.length;++a){let l=e[a].dataType;switch(t[a]){case"none":{r.push("");break}case"type":{r.push(`${l}`);break}case"rank":{let u=e[a].dims.length;r.push(`${l};${u}`);break}case"dims":{let u=e[a].dims.join(",");r.push(`${l};${u}`);break}default:throw new Error(`unsupported input dependency: ${t[a]}`)}}return r.join("|")},Yh=(e,t,r)=>{var l,u;let a=e.name;return(l=e.shaderCache)!=null&&l.hint&&(a+="["+e.shaderCache.hint+"]"),a+=":"+r+`:${Qh(t,((u=e.shaderCache)==null?void 0:u.inputDependencies)??new Array(t.length).fill("dims"))}`,a},ef=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},bw=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],a={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r},l=d=>t.features.has(d)&&r.push(d)&&!0;l("chromium-experimental-timestamp-query-inside-passes")||l("timestamp-query"),l("shader-f16"),l("subgroups"),this.device=await t.requestDevice(a);let u=t,p=t.info??(typeof u.requestAdapterInfo=="function"?await u.requestAdapterInfo():void 0);this.adapterInfo=new ef(p),this.gpuDataManager=Ey(this),this.programManager=new gw(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Ma(e.logLevel,!!e.debug),this.device.onuncapturederror=d=>{d.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${d.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!0}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){var e;typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose(),this.device&&((e=this.env)!=null&&e.webgpu)&&this.device.lost.then(()=>{delete this.env.webgpu.device})}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;nt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{var a;let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let l=0;l<t.length/2;l++){let u=r[l],p=u.kernelId,d=this.kernels.get(p),o=d.kernelType,n=d.kernelName,i=u.programName,s=u.inputTensorViews,c=u.outputTensorViews,h=t[l*2],f=t[l*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=h);let g=Number(h-this.queryTimeBase),y=Number(f-this.queryTimeBase);if(!Number.isSafeInteger(g)||!Number.isSafeInteger(y))throw new RangeError("incorrect timestamp range");if((a=this.env.webgpu.profiling)!=null&&a.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:s.map(b=>({dims:b.dims,dataType:$t(b.dataType)})),outputsMetadata:c.map(b=>({dims:b.dims,dataType:$t(b.dataType)})),kernelId:p,kernelType:o,kernelName:n,programName:i,startTime:g,endTime:y});else{let b="";s.forEach((_,v)=>{b+=`input[${v}]: [${_.dims}] | ${$t(_.dataType)}, `});let m="";c.forEach((_,v)=>{m+=`output[${v}]: [${_.dims}] | ${$t(_.dataType)}, `}),console.log(`[profiling] kernel "${p}|${o}|${n}|${i}" ${b}${m}start time: ${g} ns, execution time: ${y-g} ns`)}ti("GPU",`${i}::${h}::${f}`)}e.unmap(),this.pendingQueries.delete(e)}),Ke()}run(e,t,r,a,l,u){nt(e.name);let p=[];for(let m=0;m<t.length;++m){let _=t[m].data;if(_===0)continue;let v=this.gpuDataManager.get(_);if(!v)throw new Error(`no GPU data for input: ${_}`);p.push(v)}let{outputs:d,dispatchGroup:o,programUniforms:n}=e.getRunData(t),i=r.length===0?d.map((m,_)=>_):r;if(i.length!==d.length)throw new Error(`Output size ${i.length} must be equal to ${d.length}.`);let s=[],c=[];for(let m=0;m<d.length;++m){if(!Number.isInteger(i[m])||i[m]<-3||i[m]>=u)throw new Error(`Invalid output index: ${i[m]}`);if(i[m]===-3)continue;let _=i[m]===-1,v=i[m]===-2,x=_||v?l(d[m].dataType,d[m].dims):a(i[m],d[m].dataType,d[m].dims);if(s.push(x),x.data===0)continue;let $=this.gpuDataManager.get(x.data);if(!$)throw new Error(`no GPU data for output: ${x.data}`);if(_&&this.temporaryData.push($),v){let T=this.kernelPersistentData.get(this.currentKernelId);T||(T=[],this.kernelPersistentData.set(this.currentKernelId,T)),T.push($)}c.push($)}if(p.length!==t.length||c.length!==s.length){if(c.length===0)return Ke(e.name),s;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let h;if(n){let m=0,_=[];n.forEach(T=>{let E=typeof T.data=="number"?[T.data]:T.data;if(E.length===0)return;let D=T.type===10?2:4,R,G;T.type===10?(G=E.length>4?16:E.length>2?8:E.length*D,R=E.length>4?16:D*E.length):(G=E.length<=2?E.length*D:16,R=16),m=Math.ceil(m/G)*G,_.push(m);let B=T.type===10?8:4;m+=E.length>4?Math.ceil(E.length/B)*R:E.length*D});let v=16;m=Math.ceil(m/v)*v;let x=new ArrayBuffer(m);n.forEach((T,E)=>{let D=_[E],R=typeof T.data=="number"?[T.data]:T.data;if(T.type===6)new Int32Array(x,D,R.length).set(R);else if(T.type===12)new Uint32Array(x,D,R.length).set(R);else if(T.type===10)new Uint16Array(x,D,R.length).set(R);else if(T.type===1)new Float32Array(x,D,R.length).set(R);else throw new Error(`Unsupported uniform type: ${$t(T.type)}`)});let $=this.gpuDataManager.create(m,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer($.buffer,0,x,0,m),this.gpuDataManager.release($.id),h={offset:0,size:m,buffer:$.buffer}}let f=this.programManager.normalizeDispatchGroupSize(o),g=f[1]===1&&f[2]===1,y=Yh(e,t,g),b=this.programManager.getArtifact(y);if(b||(b=this.programManager.build(e,f),this.programManager.setArtifact(y,b),ae("info",()=>`[artifact] key: ${y}, programName: ${e.name}`)),n&&b.uniformVariablesInfo){if(n.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${n.length} in program "${b.programInfo.name}".`);for(let m=0;m<n.length;m++){let _=n[m],v=_.type,x=typeof _.data=="number"?1:_.data.length,[$,T]=b.uniformVariablesInfo[m];if(v!==$||x!==T)throw new Error(`Uniform variable ${m} mismatch: expect type ${$} with size ${T}, got type ${v} with size ${x} in program "${b.programInfo.name}".`)}}if(ae("info",()=>`[ProgramManager] run "${e.name}" (key=${y}) with ${f[0]}x${f[1]}x${f[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let m={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:s};this.pendingKernels.push(m),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(m)}return this.programManager.run(b,p,c,f,h),Ke(e.name),s}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,a){let l=fw.get(e);if(!l)throw new Error(`kernel not implemented: ${e}`);let u={kernelType:e,kernelName:a,kernelEntry:l[0],attributes:[l[1],r]};this.kernels.set(t,u)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let a=this.kernels.get(e);if(!a)throw new Error(`kernel not created: ${e}`);let l=a.kernelType,u=a.kernelName,p=a.kernelEntry,d=a.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${l}] ${u}" is not allowed to be called recursively`);this.currentKernelId=e,d[0]&&(d[1]=d[0](d[1]),d[0]=void 0),ae("info",()=>`[WebGPU] Start to run kernel "[${l}] ${u}"...`);let o=this.env.debug;this.temporaryData=[];try{return o&&this.device.pushErrorScope("validation"),p(t,d[1]),0}catch(n){return r.push(Promise.resolve(`[WebGPU] Kernel "[${l}] ${u}" failed. ${n}`)),1}finally{o&&r.push(this.device.popErrorScope().then(n=>n?`GPU validation error for kernel "[${l}] ${u}": ${n.message}`:null));for(let n of this.temporaryData)this.gpuDataManager.release(n.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,a){let l=this.sessionExternalDataMapping.get(e);l||(l=new Map,this.sessionExternalDataMapping.set(e,l));let u=l.get(t),p=this.gpuDataManager.registerExternalBuffer(r,a,u);return l.set(t,[p,r]),p}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let a=await ea(this,e,t);return Fa(a.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){var e;this.queryType="none",(((e=this.env.webgpu.profiling)==null?void 0:e.mode)==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ae("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ae("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ae("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let a=0;a<r;a++){let l=this.getComputePassEncoder(),u=e[a];this.writeTimestamp(this.pendingDispatchNumber*2),l.setPipeline(u.computePipeline),l.setBindGroup(0,u.bindGroup),l.dispatchWorkgroups(...u.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[a]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onCreateSession(){this.gpuDataManager.onCreateSession()}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),yw={};Rn(yw,{init:()=>_w});var Wr,tf,_w,v$=I(()=>{"use strict";K(),It(),J(),E2(),Wr=class ww{constructor(t,r,a,l){this.module=t,this.dataType=r,this.data=a,this.dims=l}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=P.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=P.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=P.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=P.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(P.size(t)!==P.size(this.dims))throw new Error("Invalid new shape");return new ww(this.module,this.dataType,this.data,t)}},tf=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo,this.deviceLimits=t.device.limits;let a=e.PTR_SIZE,l=r/e.PTR_SIZE,u=a===4?"i32":"i64";this.opKernelContext=Number(e.getValue(a*l++,u));let p=Number(e.getValue(a*l++,u));this.outputCount=Number(e.getValue(a*l++,u)),this.customDataOffset=Number(e.getValue(a*l++,"*")),this.customDataSize=Number(e.getValue(a*l++,u));let d=[];for(let o=0;o<p;o++){let n=Number(e.getValue(a*l++,u)),i=Number(e.getValue(a*l++,"*")),s=Number(e.getValue(a*l++,u)),c=[];for(let h=0;h<s;h++)c.push(Number(e.getValue(a*l++,u)));d.push(new Wr(e,n,i,c))}this.inputs=d}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}compute(e,t){var p;let r=((p=t==null?void 0:t.inputs)==null?void 0:p.map(d=>typeof d=="number"?this.inputs[d]:d))??this.inputs,a=(t==null?void 0:t.outputs)??[],l=(d,o,n)=>new Wr(this.module,o,this.output(d,n),n),u=(d,o)=>{let n=hn(d,o);if(!n)throw new Error(`Unsupported data type: ${d}`);let i=n>0?this.backend.gpuDataManager.create(n).id:0;return new Wr(this.module,d,i,o)};return this.backend.run(e,r,a,l,u,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let a=this.module.PTR_SIZE,l=a===4?"i32":"i64",u=this.module.stackAlloc((1+t.length)*a);this.module.setValue(u,t.length,l);for(let p=0;p<t.length;p++)this.module.setValue(u+a*(p+1),t[p],l);return this.module._JsepOutput(this.opKernelContext,e,u)}catch(a){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${a}`)}finally{this.module.stackRestore(r)}}},_w=async(e,t,r,a)=>{let l=t.jsepInit;if(!l)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let u=(w$(),Or(mw)).WebGpuBackend,p=new u;await p.initialize(r,a),l("webgpu",[p,d=>p.alloc(Number(d)),d=>p.free(d),(d,o,n,i=!1)=>{if(i)ae("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${Number(d)}, dst=${Number(o)}, size=${Number(n)}`),p.memcpy(Number(d),Number(o));else{ae("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${Number(d)}, gpuDataId=${Number(o)}, size=${Number(n)}`);let s=t.HEAPU8.subarray(Number(d>>>0),Number(d>>>0)+Number(n));p.upload(Number(o),s)}},async(d,o,n)=>{ae("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${d}, dataOffset=${o}, size=${n}`),await p.download(Number(d),()=>t.HEAPU8.subarray(Number(o)>>>0,Number(o+n)>>>0))},(d,o,n)=>p.createKernel(d,Number(o),n,t.UTF8ToString(t._JsepGetNodeName(Number(o)))),d=>p.releaseKernel(d),(d,o,n,i)=>{ae("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${n}, kernel=${d}, contextDataOffset=${o}`);let s=new tf(t,p,Number(o));return p.computeKernel(Number(d),s,i)},()=>p.captureBegin(),()=>p.captureEnd(),()=>p.replay()])}else{let u=new Oy(r);l("webnn",[u,()=>u.reserveTensorId(),p=>u.releaseTensorId(p),async(p,d,o,n,i)=>u.ensureTensor(p,d,o,n,i),(p,d)=>{u.uploadTensor(p,d)},async(p,d)=>u.downloadTensor(p,d),(p,d)=>u.registerMLContext(p,d),!!r.trace])}}}),nf,Za,Ja,kt,rf,ts,ci,Qa,Ya,nr,of,Kt,vw,xw,ns,eu,tu,nu,$w=I(()=>{"use strict";Ne(),I2(),S2(),K(),xn(),Na(),Ba(),nf=(e,t)=>{me()._OrtInit(e,t)!==0&&le("Can't initialize onnxruntime.")},Za=async e=>{nf(e.wasm.numThreads,ai(e.logLevel))},Ja=async(e,t)=>{var a,l;(l=(a=me()).asyncInit)==null||l.call(a);let r=e.webgpu.adapter;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");if(r){if(typeof r.limits!="object"||typeof r.features!="object"||typeof r.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let u=e.webgpu.powerPreference;if(u!==void 0&&u!=="low-power"&&u!=="high-performance")throw new Error(`Invalid powerPreference setting: "${u}"`);let p=e.webgpu.forceFallbackAdapter;if(p!==void 0&&typeof p!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${p}"`);if(r=await navigator.gpu.requestAdapter({powerPreference:u,forceFallbackAdapter:p}),!r)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}}if(t==="webnn"&&(typeof navigator>"u"||!navigator.ml))throw new Error("WebNN is not supported in current environment");{let u=(v$(),Or(yw)).init;t==="webgpu"&&await u("webgpu",me(),e,r),t==="webnn"&&await u("webnn",me(),e)}},kt=new Map,rf=e=>{let t=me(),r=t.stackSave();try{let a=t.PTR_SIZE,l=t.stackAlloc(2*a);t._OrtGetInputOutputCount(e,l,l+a)!==0&&le("Can't get session input/output count.");let u=a===4?"i32":"i64";return[Number(t.getValue(l,u)),Number(t.getValue(l+a,u))]}finally{t.stackRestore(r)}},ts=(e,t)=>{let r=me(),a=r.stackSave(),l=0;try{let u=r.PTR_SIZE,p=r.stackAlloc(2*u);r._OrtGetInputOutputMetadata(e,t,p,p+u)!==0&&le("Can't get session input/output metadata.");let d=Number(r.getValue(p,"*"));l=Number(r.getValue(p+u,"*"));let o=r.HEAP32[l/4];if(o===0)return[d,0];let n=r.HEAPU32[l/4+1],i=[];for(let s=0;s<n;s++){let c=Number(r.getValue(l+8+s*u,"*"));i.push(c!==0?r.UTF8ToString(c):Number(r.getValue(l+8+(s+n)*u,"*")))}return[d,o,i]}finally{r.stackRestore(a),l!==0&&r._OrtFree(l)}},ci=e=>{let t=me(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Qa=async(e,t)=>{var s,c,h,f;let r,a,l=me();Array.isArray(e)?[r,a]=e:e.buffer===l.HEAPU8.buffer?[r,a]=[e.byteOffset,e.byteLength]:[r,a]=ci(e);let u=0,p=0,d=0,o=[],n=[],i=[];try{if([p,o]=await vy(t),(t==null?void 0:t.externalData)&&l.mountExternalData){let E=[];for(let D of t.externalData){let R=typeof D=="string"?D:D.path,G=typeof D=="string"?D:D.data;E.push(xi(G).then(B=>{l.mountExternalData(R,B)}))}await Promise.all(E)}for(let E of(t==null?void 0:t.executionProviders)??[])if((typeof E=="string"?E:E.name)==="webnn"){if(l.shouldTransferToMLTensor=!1,typeof E!="string"){let D=E,R=D==null?void 0:D.context,G=D==null?void 0:D.gpuDevice,B=D==null?void 0:D.deviceType,S=D==null?void 0:D.powerPreference;R?l.currentContext=R:G?l.currentContext=await l.webnnCreateMLContext(G):l.currentContext=await l.webnnCreateMLContext({deviceType:B,powerPreference:S})}else l.currentContext=await l.webnnCreateMLContext();break}u=await l._OrtCreateSession(r,a,p),(s=l.webgpuOnCreateSession)==null||s.call(l,u),u===0&&le("Can't create a session."),(c=l.jsepOnCreateSession)==null||c.call(l),l.currentContext&&(l.webnnRegisterMLContext(u,l.currentContext),l.currentContext=void 0,l.shouldTransferToMLTensor=!0);let[g,y]=rf(u),b=!!(t!=null&&t.enableGraphCapture),m=[],_=[],v=[],x=[],$=[];for(let E=0;E<g;E++){let[D,R,G]=ts(u,E);D===0&&le("Can't get an input name."),n.push(D);let B=l.UTF8ToString(D);m.push(B),v.push(R===0?{name:B,isTensor:!1}:{name:B,isTensor:!0,type:$t(R),shape:G})}for(let E=0;E<y;E++){let[D,R,G]=ts(u,E+g);D===0&&le("Can't get an output name."),i.push(D);let B=l.UTF8ToString(D);_.push(B),x.push(R===0?{name:B,isTensor:!1}:{name:B,isTensor:!0,type:$t(R),shape:G});{if(b&&(t==null?void 0:t.preferredOutputLocation)===void 0){$.push("gpu-buffer");continue}let S=typeof(t==null?void 0:t.preferredOutputLocation)=="string"?t.preferredOutputLocation:((h=t==null?void 0:t.preferredOutputLocation)==null?void 0:h[B])??"cpu",Y=l.webnnIsGraphOutput;if(S==="cpu"&&Y&&Y(u,B)){$.push("ml-tensor-cpu-output");continue}if(S!=="cpu"&&S!=="cpu-pinned"&&S!=="gpu-buffer"&&S!=="ml-tensor")throw new Error(`Not supported preferred output location: ${S}.`);if(b&&S!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${S}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);$.push(S)}}let T=null;return $.some(E=>E==="gpu-buffer"||E==="ml-tensor"||E==="ml-tensor-cpu-output")&&(d=l._OrtCreateBinding(u),d===0&&le("Can't create IO binding."),T={handle:d,outputPreferredLocations:$,outputPreferredLocationsEncoded:$.map(E=>E==="ml-tensor-cpu-output"?"ml-tensor":E).map(E=>Ys(E))}),kt.set(u,[u,n,i,T,b,!1]),[u,m,_,v,x]}catch(g){throw n.forEach(y=>l._OrtFree(y)),i.forEach(y=>l._OrtFree(y)),d!==0&&l._OrtReleaseBinding(d)!==0&&le("Can't release IO binding."),u!==0&&l._OrtReleaseSession(u)!==0&&le("Can't release session."),g}finally{l._free(r),p!==0&&l._OrtReleaseSessionOptions(p)!==0&&le("Can't release session options."),o.forEach(g=>l._free(g)),(f=l.unmountExternalData)==null||f.call(l)}},Ya=e=>{var o,n,i;let t=me(),r=kt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[a,l,u,p,d]=r;p&&(d&&t._OrtClearBoundOutputs(p.handle)!==0&&le("Can't clear bound outputs."),t._OrtReleaseBinding(p.handle)!==0&&le("Can't release IO binding.")),(o=t.jsepOnReleaseSession)==null||o.call(t,e),(n=t.webnnOnReleaseSession)==null||n.call(t,e),(i=t.webgpuOnReleaseSession)==null||i.call(t,e),l.forEach(s=>t._OrtFree(s)),u.forEach(s=>t._OrtFree(s)),t._OrtReleaseSession(a)!==0&&le("Can't release session."),kt.delete(e)},nr=new Map,of=1,Kt=new Map,vw=e=>{let t=me(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a LoRA adapter. failed to allocate a buffer of size ${e.byteLength}.`);try{t.HEAPU8.set(e,r);let a=t._OrtCreateLoraAdapter(r,e.byteLength);a===0&&le("Can't create a LoRA adapter.");let l=of++;return nr.set(l,a),l}finally{t._free(r)}},xw=e=>{let t=me(),r=nr.get(e);if(r===void 0)throw new Error(`cannot release LoRA adapter. invalid adapter id: ${e}`);if(Kt.has(e))throw new Error(`cannot release LoRA adapter. the adapter is used by a run in progress. adapter id: ${e}`);t._OrtReleaseLoraAdapter(r)!==0&&le("Can't release LoRA adapter."),nr.delete(e)},ns=async(e,t,r,a,l,u,p=!1)=>{if(!e){t.push(0);return}let d=me(),o=d.PTR_SIZE,n=e[0],i=e[1],s=e[3],c=s,h,f;if(n==="string"&&(s==="gpu-buffer"||s==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(p&&s!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${u} when enableGraphCapture is true.`);if(s==="gpu-buffer"){let b=e[2].gpuBuffer;f=hn(cn(n),i);{let m=d.jsepRegisterBuffer;if(!m)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=m(a,u,b,f)}}else if(s==="ml-tensor"){let b=e[2].mlTensor;f=hn(cn(n),i);let m=d.webnnRegisterMLTensor;if(!m)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=m(a,b,cn(n),i)}else{let b=e[2];if(Array.isArray(b)){f=o*b.length,h=d._malloc(f),r.push(h);for(let m=0;m<b.length;m++){if(typeof b[m]!="string")throw new TypeError(`tensor data at index ${m} is not a string`);d.setValue(h+m*o,dt(b[m],r),"*")}}else{let m=d.webnnIsGraphInput,_=d.webnnIsGraphOutput;if(n!=="string"&&m&&_){let v=d.UTF8ToString(l);if(m(a,v)||_(a,v)){let x=cn(n);f=hn(x,i),c="ml-tensor";let $=d.webnnCreateTemporaryTensor,T=d.webnnUploadTensor;if(!$||!T)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');let E=await $(a,x,i);T(E,new Uint8Array(b.buffer,b.byteOffset,b.byteLength)),h=E}else f=b.byteLength,h=d._malloc(f),r.push(h),d.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,f),h)}else f=b.byteLength,h=d._malloc(f),r.push(h),d.HEAPU8.set(new Uint8Array(b.buffer,b.byteOffset,f),h)}}let g=d.stackSave(),y=d.stackAlloc(4*i.length);try{i.forEach((m,_)=>d.setValue(y+_*o,m,o===4?"i32":"i64"));let b=d._OrtCreateTensor(cn(n),h,f,y,i.length,Ys(c));b===0&&le(`Can't create tensor for input/output. session=${a}, index=${u}.`),t.push(b)}finally{d.stackRestore(g)}},eu=async(e,t,r,a,l,u,p=[])=>{var Y,w,k,N;let d=me(),o=d.PTR_SIZE,n=kt.get(e);if(!n)throw new Error(`cannot run inference. invalid session id: ${e}`);let i=n[0],s=n[1],c=n[2],h=n[3],f=n[4],g=n[5],y=[];if(p.length>0){if(h)throw new Error("LoRA adapters are not supported for a session that uses IO binding, e.g. when an output is preferred to be on GPU, or when the WebNN execution provider produces an output.");for(let V of p){let F=nr.get(V);if(F===void 0)throw new Error(`cannot run inference. invalid LoRA adapter id: ${V}`);y.push(F)}}let b=t.length,m=a.length,_=0,v=[],x=[],$=[],T=[],E=[],D=d.stackSave(),R=d.stackAlloc(b*o),G=d.stackAlloc(b*o),B=d.stackAlloc(m*o),S=d.stackAlloc(m*o);try{for(let O of p)Kt.set(O,(Kt.get(O)??0)+1);[_,v]=wy(u,y),gn("wasm prepareInputOutputTensor");for(let O=0;O<b;O++)await ns(r[O],x,T,e,s[t[O]],t[O],f);for(let O=0;O<m;O++)await ns(l[O],$,T,e,c[a[O]],b+a[O],f);mn("wasm prepareInputOutputTensor");for(let O=0;O<b;O++)d.setValue(R+O*o,x[O],"*"),d.setValue(G+O*o,s[t[O]],"*");for(let O=0;O<m;O++)d.setValue(B+O*o,$[O],"*"),d.setValue(S+O*o,c[a[O]],"*");if(h&&!g){let{handle:O,outputPreferredLocations:M,outputPreferredLocationsEncoded:j}=h;if(s.length!==b)throw new Error(`input count from feeds (${b}) is expected to be always equal to model's input count (${s.length}).`);gn("wasm bindInputsOutputs");for(let z=0;z<b;z++){let oe=t[z];await d._OrtBindInput(O,s[oe],x[z])!==0&&le(`Can't bind input[${z}] for session=${e}.`)}for(let z=0;z<m;z++){let oe=a[z];(Y=l[z])!=null&&Y[3]?(E.push($[z]),d._OrtBindOutput(O,c[oe],$[z],0)!==0&&le(`Can't bind pre-allocated output[${z}] for session=${e}.`)):d._OrtBindOutput(O,c[oe],0,j[oe])!==0&&le(`Can't bind output[${z}] to ${M[z]} for session=${e}.`)}mn("wasm bindInputsOutputs"),kt.set(e,[i,s,c,h,f,!0])}(w=d.jsepOnRunStart)==null||w.call(d,i),(k=d.webnnOnRunStart)==null||k.call(d,i);let V;h?V=await d._OrtRunWithBinding(i,h.handle,m,B,_):V=await d._OrtRun(i,G,R,b,S,m,B,_),V!==0&&le("failed to call OrtRun().");let F=[],X=[];gn("wasm ProcessOutputTensor");for(let O=0;O<m;O++){let M=Number(d.getValue(B+O*o,"*"));if(M===$[O]||E.includes($[O])){F.push(l[O]),M!==$[O]&&d._OrtReleaseTensor(M)!==0&&le("Can't release tensor.");continue}let j=d.stackSave(),z=d.stackAlloc(4*o),oe=!1,te,re=0;try{d._OrtGetTensorData(M,z,z+o,z+2*o,z+3*o)!==0&&le(`Can't access output tensor data on index ${O}.`);let ze=o===4?"i32":"i64",Fe=Number(d.getValue(z,ze));re=d.getValue(z+o,"*");let su=d.getValue(z+o*2,"*"),Hw=Number(d.getValue(z+o*3,ze)),St=[];for(let Ee=0;Ee<Hw;Ee++)St.push(Number(d.getValue(su+Ee*o,ze)));d._OrtFree(su)!==0&&le("Can't free memory for tensor dims.");let Ot=St.reduce((Ee,Ie)=>Ee*Ie,1);te=$t(Fe);let Ln=h==null?void 0:h.outputPreferredLocations[a[O]];if(te==="string"){if(Ln==="gpu-buffer"||Ln==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let Ee=[];for(let Ie=0;Ie<Ot;Ie++){let yt=d.getValue(re+Ie*o,"*"),Ww=d.getValue(re+(Ie+1)*o,"*"),Kw=Ie===Ot-1?void 0:Ww-yt;Ee.push(d.UTF8ToString(yt,Kw))}F.push([te,St,Ee,"cpu"])}else if(Ln==="gpu-buffer"&&Ot>0){let Ee=d.jsepGetBuffer;if(!Ee)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Ie=Ee(re),yt=hn(Fe,Ot);if(yt===void 0||!Ca(te))throw new Error(`Unsupported data type: ${te}`);oe=!0,F.push([te,St,{gpuBuffer:Ie,download:d.jsepCreateDownloader(Ie,yt,te),dispose:()=>{d._OrtReleaseTensor(M)!==0&&le("Can't release tensor.")}},"gpu-buffer"])}else if(Ln==="ml-tensor"&&Ot>0){let Ee=d.webnnEnsureTensor,Ie=d.webnnIsGraphInputOutputTypeSupported;if(!Ee||!Ie)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(hn(Fe,Ot)===void 0||!Ra(te))throw new Error(`Unsupported data type: ${te}`);if(!Ie(e,te,!1))throw new Error(`preferredLocation "ml-tensor" for ${te} output is not supported by current WebNN Context.`);let yt=await Ee(e,re,Fe,St,!1);oe=!0,F.push([te,St,{mlTensor:yt,download:d.webnnCreateMLTensorDownloader(re,te),dispose:()=>{d.webnnReleaseTensorId(re),d._OrtReleaseTensor(M)}},"ml-tensor"])}else if(Ln==="ml-tensor-cpu-output"&&Ot>0){let Ee=d.webnnCreateMLTensorDownloader(re,te)(),Ie=F.length;oe=!0,X.push((async()=>{let yt=[Ie,await Ee];return d.webnnReleaseTensorId(re),d._OrtReleaseTensor(M),yt})()),F.push([te,St,[],"cpu"])}else{let Ee=vi(te),Ie=new Ee(Ot);new Uint8Array(Ie.buffer,Ie.byteOffset,Ie.byteLength).set(d.HEAPU8.subarray(re,re+Ie.byteLength)),F.push([te,St,Ie,"cpu"])}}finally{d.stackRestore(j),te==="string"&&re&&d._free(re),oe||d._OrtReleaseTensor(M)}}h&&!f&&(d._OrtClearBoundOutputs(h.handle)!==0&&le("Can't clear bound outputs."),kt.set(e,[i,s,c,h,f,!1]));for(let[O,M]of await Promise.all(X))F[O][2]=M;return mn("wasm ProcessOutputTensor"),F}finally{(N=d.webnnOnRunEnd)==null||N.call(d,i),d.stackRestore(D),x.forEach(V=>d._OrtReleaseTensor(V)),$.forEach(V=>d._OrtReleaseTensor(V)),T.forEach(V=>d._free(V)),_!==0&&d._OrtReleaseRunOptions(_),v.forEach(V=>d._free(V));for(let V of p){let F=Kt.get(V)-1;F===0?Kt.delete(V):Kt.set(V,F)}}},tu=e=>{let t=me(),r=kt.get(e);if(!r)throw new Error("invalid session id");let a=r[0],l=t._OrtEndProfiling(a);l===0&&le("Can't get an profile file name."),t._OrtFree(l)},nu=e=>{let t=[];for(let r of e){let a=r[2];!Array.isArray(a)&&"buffer"in a&&t.push(a.buffer)}return t}}),ht,je,In,rr,ir,Kr,rs,Xr,Xt,Zt,sf,Tw,Iw,Sw,Ow,Ew,Pw,kw,Aw,Dw,ru=I(()=>{"use strict";Ne(),$w(),xn(),Da(),Ba(),ht=()=>!!Z.wasm.proxy&&typeof document<"u",In=!1,rr=!1,ir=!1,Xr=new Map,Xt=(e,t)=>{let r=Xr.get(e);r?r.push(t):Xr.set(e,[t])},Zt=()=>{if(In||!rr||ir||!je)throw new Error("worker not ready")},sf=e=>{switch(e.data.type){case"init-wasm":In=!1,e.data.err?(ir=!0,rs[1](e.data.err)):(rr=!0,rs[0]()),Kr&&(URL.revokeObjectURL(Kr),Kr=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Xr.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},Tw=async()=>{if(!rr){if(In)throw new Error("multiple calls to 'initWasm()' detected.");if(ir)throw new Error("previous call to 'initWasm()' failed.");if(In=!0,ht())return new Promise((e,t)=>{je==null||je.terminate(),yy().then(([r,a])=>{try{je=a,je.onerror=u=>t(u),je.onmessage=sf,rs=[e,t];let l={type:"init-wasm",in:Z};if(!l.in.wasm.wasmPaths&&r){let u=Aa();u&&(l.in.wasm.wasmPaths=u)}je.postMessage(l),Kr=r}catch(l){t(l)}},t)});try{await za(Z.wasm),await Za(Z),rr=!0}catch(e){throw ir=!0,e}finally{In=!1}}},Iw=async e=>{if(ht())return Zt(),new Promise((t,r)=>{Xt("init-ep",[t,r]);let a={type:"init-ep",in:{epName:e,env:Z}};je.postMessage(a)});await Ja(Z,e)},Sw=async e=>ht()?(Zt(),new Promise((t,r)=>{Xt("copy-from",[t,r]);let a={type:"copy-from",in:{buffer:e}};je.postMessage(a,[e.buffer])})):ci(e),Ow=async(e,t)=>{if(ht()){if(t!=null&&t.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return Zt(),new Promise((r,a)=>{Xt("create",[r,a]);let l={type:"create",in:{model:e,options:{...t}}},u=[];e instanceof Uint8Array&&u.push(e.buffer),je.postMessage(l,u)})}else return Qa(e,t)},Ew=async e=>{if(ht())return Zt(),new Promise((t,r)=>{Xt("release",[t,r]);let a={type:"release",in:e};je.postMessage(a)});Ya(e)},Pw=async e=>{if(ht())throw new Error("LoRA adapter is not supported for proxy.");let t=typeof e=="string"?await xi(e):e;return vw(t)},kw=async e=>{if(ht())throw new Error("LoRA adapter is not supported for proxy.");xw(e)},Aw=async(e,t,r,a,l,u,p)=>{if(ht()){if(p.length>0)throw new Error("LoRA adapter is not supported for proxy.");if(r.some(d=>d[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(l.some(d=>d))throw new Error("pre-allocated output tensor is not supported for proxy.");return Zt(),new Promise((d,o)=>{Xt("run",[d,o]);let n=r,i={type:"run",in:{sessionId:e,inputIndices:t,inputs:n,outputIndices:a,options:u}};je.postMessage(i,nu(n))})}else return eu(e,t,r,a,l,u,p)},Dw=async e=>{if(ht())return Zt(),new Promise((t,r)=>{Xt("end-profiling",[t,r]);let a={type:"end-profiling",in:e};je.postMessage(a)});tu(e)}}),iu,zw=I(()=>{"use strict";Ne(),ru(),iu=class{async loadAdapter(e){nt(),this.adapterId=await Pw(e),Ke()}async dispose(){return kw(this.adapterId)}}}),is,af,Nw,x$=I(()=>{"use strict";Ne(),zw(),ru(),K(),ka(),Ba(),is=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},af=e=>{switch(e[3]){case"cpu":return new tt(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Ca(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:a,dispose:l}=e[2];return tt.fromGpuBuffer(r,{dataType:t,dims:e[1],download:a,dispose:l})}case"ml-tensor":{let t=e[0];if(!Ra(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:a,dispose:l}=e[2];return tt.fromMLTensor(r,{dataType:t,dims:e[1],download:a,dispose:l})}default:throw new Error(`invalid data location: ${e[3]}`)}},Nw=class{async fetchModelAndCopyToWasmMemory(e){return Sw(await xi(e))}async loadModel(e,t){nt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames,this.inputMetadata,this.outputMetadata]=await Ow(r,t),Ke()}async dispose(){return Ew(this.sessionId)}async run(e,t,r,a=[]){nt();let l=a.map(h=>{if(!(h instanceof iu))throw new Error("LoRA adapter was not created by the WebAssembly backend.");return h.adapterId}),u=[],p=[];Object.entries(e).forEach(h=>{let f=h[0],g=h[1],y=this.inputNames.indexOf(f);if(y===-1)throw new Error(`invalid input '${f}'`);u.push(g),p.push(y)});let d=[],o=[];Object.entries(t).forEach(h=>{let f=h[0],g=h[1],y=this.outputNames.indexOf(f);if(y===-1)throw new Error(`invalid output '${f}'`);d.push(g),o.push(y)});let n=u.map((h,f)=>is(h,()=>`input "${this.inputNames[p[f]]}"`)),i=d.map((h,f)=>h?is(h,()=>`output "${this.outputNames[o[f]]}"`):null),s=await Aw(this.sessionId,p,n,o,i,r,l),c={};for(let h=0;h<s.length;h++)c[this.outputNames[o[h]]]=d[h]??af(s[h]);return Ke(),c}startProfiling(){}endProfiling(){Dw(this.sessionId)}}}),Cw={};Rn(Cw,{OnnxruntimeWebAssemblyBackend:()=>ca,initializeFlags:()=>pa,wasmBackend:()=>Rw});var pa,ca,Rw,$$=I(()=>{"use strict";Ne(),zw(),ru(),x$(),hy(),pa=()=>{(typeof Z.wasm.initTimeout!="number"||Z.wasm.initTimeout<0)&&(Z.wasm.initTimeout=0);let e=Z.wasm.simd;if(typeof e!="boolean"&&e!==void 0&&e!=="fixed"&&e!=="relaxed"&&(console.warn(`Property "env.wasm.simd" is set to unknown value "${e}". Reset it to \`false\` and ignore SIMD feature checking.`),Z.wasm.simd=!1),typeof Z.wasm.proxy!="boolean"&&(Z.wasm.proxy=!1),typeof Z.wasm.trace!="boolean"&&(Z.wasm.trace=!1),typeof Z.wasm.numThreads!="number"||!Number.isInteger(Z.wasm.numThreads)||Z.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)Z.wasm.numThreads=1;else{let t=typeof navigator>"u"?us("node:os").cpus().length:navigator.hardwareConcurrency;Z.wasm.numThreads=Math.min(4,Math.ceil((t||1)/2))}},ca=class{async init(e){pa(),await Tw(),await Iw(e)}async createInferenceSessionHandler(e,t){Pa(t);let r=new Nw;return await r.loadModel(e,t),r}async createLoraAdapterHandler(e){let t=new iu;return await t.loadAdapter(e),t}},Rw=new ca});Ne();Ne();Ne();var T$="1.31.1";{let e=($2(),Or(fy)).onnxjsBackend;fn("webgl",e,-10)}{let e=($$(),Or(Cw)).wasmBackend;fn("webgpu",e,5),fn("webnn",e,5),fn("cpu",e,10),fn("wasm",e,10)}Object.defineProperty(Z.versions,"web",{value:T$,enumerable:!0});/**
* @license
* Copyright 2021 Google LLC. All Rights Reserved.
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
* http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
* =============================================================================
*//**
 * @license
 * Copyright 2020 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 * =============================================================================
 *//*! Bundled license information:

long/index.js:
long/umd/index.js:
  (**
   * @license
   * Copyright 2009 The Closure Library Authors
   * Copyright 2020 Daniel Wirtz / The long.js Authors.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * SPDX-License-Identifier: Apache-2.0
   *)
*/function $i(e){return new Promise((t,r)=>{e.oncomplete=e.onsuccess=()=>t(e.result),e.onabort=e.onerror=()=>r(e.error)})}function Bw(e,t){let r;const a=()=>{if(r)return r;const l=indexedDB.open(e);return l.onupgradeneeded=()=>l.result.createObjectStore(t),r=$i(l),r.then(u=>{u.onclose=()=>r=void 0},()=>{r=void 0}),r};return(l,u)=>a().then(p=>u(p.transaction(t,l).objectStore(t)))}let os;function ou(){return os||(os=Bw("keyval-store","keyval")),os}function Mw(e,t=ou()){return t("readonly",r=>$i(r.get(e)))}function Fw(e,t,r=ou()){return r("readwrite",a=>(a.put(t,e),$i(a.transaction)))}function I$(e,t=ou()){return t("readwrite",r=>(r.delete(e),$i(r.transaction)))}const Ir={fp16:{fileName:"birefnet_webgpu_fp16.onnx",baseDir:"/models/onnx-community/BiRefNet-ONNX/onnx/",manifestUrl:"/models/onnx-community/BiRefNet-ONNX/onnx/model_fp16.onnx.chunks.json",expectedBytes:520175713,minValidBytes:515e6,inputSize:1024},lite512:{fileName:"birefnet_lite_512_fp16.onnx",baseDir:"/models/onnx-community/BiRefNet-ONNX/onnx/",manifestUrl:"/models/onnx-community/BiRefNet-ONNX/onnx/model_lite_512_fp16.onnx.chunks.json",expectedBytes:98484532,minValidBytes:95e6,inputSize:512}},kn={fileName:"ort-wasm-simd-threaded.jsep.wasm",baseDir:"/ort/",manifestUrl:"/ort/ort-wasm-simd-threaded.jsep.wasm.chunks.json",expectedBytes:29520971,minValidBytes:29e6},S$=[{name:"birefnet_config.json",url:"/models/onnx-community/BiRefNet-ONNX/config.json"},{name:"birefnet_preprocessor_config.json",url:"/models/onnx-community/BiRefNet-ONNX/preprocessor_config.json"}],Sr=Bw("removebg-birefnet-db","onnx-models");async function Ti(){try{if(typeof navigator<"u"&&navigator.storage&&"getDirectory"in navigator.storage)return await(await navigator.storage.getDirectory()).getDirectoryHandle("birefnet-onnx",{create:!0})}catch{}return null}async function jw(e){var i,s,c,h,f;const t=await Ti();if(t)try{const y=await(await t.getFileHandle(e.cacheFileName,{create:!1})).getFile();if(y.size>=e.minValidBytes)return{buffer:e.returnBuffer?await y.arrayBuffer():null,backend:"opfs",sizeBytes:y.size}}catch{}try{const g=await Mw(e.cacheFileName,Sr);if(g){const y=g instanceof Blob?g.size:g.byteLength;if(y>=e.minValidBytes)return{buffer:e.returnBuffer?g instanceof Blob?await g.arrayBuffer():g:null,backend:"idb",sizeBytes:y}}}catch{}const r=await fetch(e.manifestUrl,{cache:"no-store"});if(!r.ok)throw new Error(`Failed to fetch chunk manifest ${e.manifestUrl} (${r.status})`);const a=await r.json(),l=a.totalBytes||e.expectedBytes;let u=null,p=null;if(t)try{p=await t.getFileHandle(e.cacheFileName,{create:!0}),"createWritable"in p&&(u=await p.createWritable())}catch{u=null,p=null}const d=u?null:[];let o=0;try{for(let g=0;g<a.parts.length;g++){const y=`${e.baseDir}${a.parts[g]}`,b=await fetch(y,{cache:"no-store"});if(!b.ok)throw new Error(`Failed to fetch chunk ${y} (${b.status} ${b.statusText})`);const m=(i=b.body)==null?void 0:i.getReader();if(m)try{for(;;){const{done:_,value:v}=await m.read();if(_)break;if(v){if(o+=v.byteLength,u)try{await u.write(v)}catch{try{await u.abort()}catch{}throw u=null,new Error("OPFS write interrupted")}else d&&d.push(v);(s=e.onChunkProgress)==null||s.call(e,o,l,u?"opfs":"idb")}}}finally{m.releaseLock()}else{const _=new Uint8Array(await b.arrayBuffer());o+=_.byteLength,u?await u.write(_):d&&d.push(_),(c=e.onChunkProgress)==null||c.call(e,o,l,u?"opfs":"idb")}await new Promise(_=>setTimeout(_,0))}}catch(g){if(u)try{await u.abort()}catch{}throw g}if(u&&p){(h=e.onStage)==null||h.call(e,"writing-opfs","Finalizing local file...","opfs"),await u.close();const g=await p.getFile();return{buffer:e.returnBuffer?await g.arrayBuffer():null,backend:"opfs",sizeBytes:g.size}}(f=e.onStage)==null||f.call(e,"writing-idb","Saving to local storage...","idb");const n=new Blob(d??[],{type:"application/octet-stream"});try{await Fw(e.cacheFileName,n,Sr)}catch{}return{buffer:e.returnBuffer?await n.arrayBuffer():null,backend:"idb",sizeBytes:n.size}}async function ha(e="fp16"){const t=Ir[e],r=await Ti();if(r)try{const l=await(await r.getFileHandle(t.fileName,{create:!1})).getFile();if(l.size>=t.minValidBytes)return{dtype:e,cached:!0,backend:"opfs",sizeBytes:l.size,expectedBytes:t.expectedBytes,repoUrl:t.manifestUrl}}catch{}try{const a=await Mw(t.fileName,Sr);if(a){const l=a instanceof Blob?a.size:a.byteLength;if(l>=t.minValidBytes)return{dtype:e,cached:!0,backend:"idb",sizeBytes:l,expectedBytes:t.expectedBytes,repoUrl:t.manifestUrl}}}catch{}return{dtype:e,cached:!1,backend:"none",sizeBytes:0,expectedBytes:t.expectedBytes,repoUrl:t.manifestUrl}}async function Lw(e=!0){const{buffer:t}=await jw({cacheFileName:kn.fileName,baseDir:kn.baseDir,manifestUrl:kn.manifestUrl,expectedBytes:kn.expectedBytes,minValidBytes:kn.minValidBytes,returnBuffer:e});return t}async function Vw(e="fp16",t,r=!0){const a=Ir[e];t==null||t({dtype:e,loadedBytes:0,totalBytes:a.expectedBytes,percent:0,backend:"none",stage:"checking",message:"Loading model..."}),await O$();let l=-1;const u=await jw({cacheFileName:a.fileName,baseDir:a.baseDir,manifestUrl:a.manifestUrl,expectedBytes:a.expectedBytes,minValidBytes:a.minValidBytes,returnBuffer:r,onChunkProgress:(p,d,o)=>{const n=Math.min(99,Math.round(p/d*100));n!==l&&(l=n,t==null||t({dtype:e,loadedBytes:p,totalBytes:d,percent:n,backend:o,stage:"downloading",message:`Downloading model (${n}%)...`}))},onStage:(p,d,o)=>{t==null||t({dtype:e,loadedBytes:a.expectedBytes,totalBytes:a.expectedBytes,percent:99,backend:o,stage:p,message:d})}});return t==null||t({dtype:e,loadedBytes:u.sizeBytes,totalBytes:u.sizeBytes,percent:100,backend:u.backend,stage:"ready",message:"Model ready"}),u}async function O$(){const e=await Ti();for(const t of S$)try{const r=await fetch(t.url);if(!r.ok)continue;const a=await r.text();if(e)try{const l=await e.getFileHandle(t.name,{create:!0});if("createWritable"in l){const u=await l.createWritable();await u.write(a),await u.close();continue}}catch{}await Fw(t.name,a,Sr)}catch{}}async function E$(){const e=await Ti(),t=[Ir.fp16.fileName,Ir.lite512.fileName,kn.fileName];for(const r of t){if(e)try{await e.removeEntry(r)}catch{}try{await I$(r,Sr)}catch{}}}Z.wasm.wasmPaths="/ort/";Z.logLevel="error";const ss=[.485,.456,.406],as=[.229,.224,.225];let Zr=null,uf=!1,Ae=null,_r=null,hr=null,lf=100,ft="wasm",wr=0,fa=0,hi=null,Uw=0,df=!1,qw=null,pf=!1;const Mt=new Uint8Array(81);function P$(e){if(!pf)try{typeof SharedArrayBuffer<"u"&&e.buffer instanceof SharedArrayBuffer&&(qw=e,pf=!0,self.postMessage({type:"WASM_SHARED_MEMORY",memory:e}))}catch{}}function k$(){var e;if(!df){df=!0;try{const t=WebAssembly.Memory,r=new Proxy(t,{construct(a,l,u){const p=Reflect.construct(a,l,u);return qw||P$(p),p}});WebAssembly.Memory=r}catch{}try{const r=(e=self.GPUComputePassEncoder)==null?void 0:e.prototype;if(r&&typeof r.dispatchWorkgroups=="function"){const a=r.dispatchWorkgroups;r.dispatchWorkgroups=function(l,u=1,p=1){wr++;const d=Math.abs(wr*7+l*3+u*11+p*17)%81,o=(d+1+l%8)%81;if(Mt[d]=Math.min(255,Mt[d]+95),Mt[o]=Math.min(255,Mt[o]+55),hi){const n=performance.now();if(n-fa>=260){fa=n;const i=new Uint8Array(Mt);for(let s=0;s<81;s++)Mt[s]=Math.floor(Mt[s]*.45);qe({type:"INFERENCE_GPU_TICK",id:hi,dispatchesDone:wr,expectedDispatches:Uw,cellActivity:i.buffer},[i.buffer])}}return a.call(this,l,u,p)}}}catch{}}}k$();async function A$(){var h;if(Zr)return Zr;const e=self.navigator,t=(e==null?void 0:e.userAgent)||"",r=(e==null?void 0:e.hardwareConcurrency)||2,a=typeof(e==null?void 0:e.deviceMemory)=="number"?e.deviceMemory:8,l=/\bCrOS\b/i.test(t),u=/Android|iPhone|iPad|iPod/i.test(t);let p=!1,d=!1,o="";if(e&&"gpu"in e&&e.gpu)try{const f=await e.gpu.requestAdapter({powerPreference:"high-performance"});if(f){p=!0;const g=f.limits,y=(g==null?void 0:g.maxBufferSize)??0,b=(g==null?void 0:g.maxStorageBufferBindingSize)??0,m=((h=f.features)==null?void 0:h.has("shader-f16"))??!1,_=f.info,v=!!(_!=null&&_.isFallbackAdapter||f.isFallbackAdapter);o=`${(_==null?void 0:_.vendor)||""} ${(_==null?void 0:_.architecture)||""} ${(_==null?void 0:_.description)||""}`.toLowerCase();const x=v||/swiftshader|llvmpipe|mesa|intel|uhd|iris|hd graphics|mali|adreno|powervr/i.test(o);d=!l&&!u&&!x&&a>=8&&r>=8&&y>=1024*1024*1024&&b>=256*1024*1024&&m}}catch{p=!1,d=!1}const n=d?"high":"low",i=n==="high"?"fp16":"lite512",s=n==="high"?Math.min(4,Math.max(1,Math.floor(r/2))):l||u||a<=4||r<=4?1:2;Z.wasm.numThreads=s,Z.webgpu&&(Z.webgpu.powerPreference=n==="high"?"high-performance":"low-power");const c=n==="high"?`high-tier (${r} cores, ${a}GB RAM, WebGPU discrete)`:`auto-limited (${l?"ChromeOS, ":""}${r} cores, ${a}GB RAM, ${p?"WebGPU iGPU/limited":"WASM"})`;return Zr={tier:n,preferredDtype:i,hasWebGpu:p,gpuCanRunFull1024:d,wasmThreads:s,reason:c},Zr}async function D$(){if(uf)return;const e=await Lw(!0);e&&(Z.wasm.wasmBinary=e),uf=!0}function qe(e,t){t&&t.length>0?self.postMessage(e,t):self.postMessage(e)}async function Gw(e,t,r,a,l,u){var m;const p=Math.max(0,Math.min(100,Math.round(r)));if(!(!Ae||_r!==e||!hr||lf!==p)&&Ae&&hr){const _=await ha(e);return{session:Ae,backend:hr,sizeBytes:_.sizeBytes||_.expectedBytes,dtype:e,wasCold:!1,initDurationMs:0}}if(Ae){try{await Ae.release()}catch{}Ae=null}const o=Math.max(1,Math.min(4,((m=self.navigator)==null?void 0:m.hardwareConcurrency)||2)),n=p<=25?1:Math.max(1,Math.min(t.wasmThreads,Math.ceil(o*p/100)));Z.wasm.numThreads=n,Z.webgpu&&(Z.webgpu.powerPreference=p>=75?"high-performance":"low-power"),await D$();const{buffer:i,backend:s,sizeBytes:c}=await Vw(e,l,!0);if(!i)throw new Error("Failed to load model bytes from local storage.");const h={graphOptimizationLevel:p>=75&&t.tier==="high"?"all":"basic",enableCpuMemArena:!1,enableMemPattern:!1,intraOpNumThreads:n,interOpNumThreads:1,extra:{session:{disable_prepacking:"1",use_ort_model_bytes_directly:"1",use_ort_model_bytes_for_initializers:"1"},memory:{enable_memory_arena_shrinkage:"cpu:0"}}};let f=null;const g=performance.now();if(p>0&&t.hasWebGpu&&e==="fp16"&&(t.gpuCanRunFull1024||a)){u==null||u(e,"webgpu");try{f=await ni.create(i,{...h,executionProviders:["webgpu"]}),ft="webgpu"}catch{f=null}}if(!f){if(e==="fp16")return Gw("lite512",t,p,!1,l,u);u==null||u(e,"wasm"),f=await ni.create(i,{...h,executionProviders:["wasm"]}),ft="wasm"}const b=Math.round(performance.now()-g);return Ae=f,_r=e,hr=s,lf=p,{session:f,backend:s,sizeBytes:c,dtype:e,wasCold:!0,initDurationMs:b}}function z$(e,t,r,a){const l=a*a,u=new Float32Array(3*l),p=t/a,d=r/a,o=ss[0],n=ss[1],i=ss[2],s=1/as[0],c=1/as[1],h=1/as[2],f=1/255;for(let g=0;g<a;g++){const y=Math.min(r-1,Math.floor((g+.5)*d)),b=g*a;for(let m=0;m<a;m++){const _=Math.min(t-1,Math.floor((m+.5)*p)),v=(y*t+_)*4,x=e[v]*f,$=e[v+1]*f,T=e[v+2]*f,E=b+m;u[E]=(x-o)*s,u[l+E]=($-n)*c,u[2*l+E]=(T-i)*h}}return u}self.onmessage=async e=>{const t=e.data;try{const r=await A$(),a=t.type==="CLEAR_CACHE"?r.preferredDtype:t.dtype||r.preferredDtype;if(t.type==="CHECK_STATUS"){const l=await ha(a);qe({type:"STATUS_RESULT",dtype:a,cached:l.cached,backend:l.backend,sizeBytes:l.sizeBytes,expectedBytes:l.expectedBytes,sessionLoaded:Ae!==null&&_r===a,ep:ft,tier:r.tier});return}if(t.type==="CLEAR_CACHE"){if(Ae){try{await Ae.release()}catch{}Ae=null,_r=null,hr=null}await E$();const l=await ha(r.preferredDtype);qe({type:"STATUS_RESULT",dtype:r.preferredDtype,cached:l.cached,backend:l.backend,sizeBytes:l.sizeBytes,expectedBytes:l.expectedBytes,sessionLoaded:!1,ep:ft,tier:r.tier});return}if(t.type==="PRECACHE_MODEL"||t.type==="DOWNLOAD_MODEL"){await Lw(!1);const{backend:l,sizeBytes:u}=await Vw(a,p=>{qe({type:"DOWNLOAD_PROGRESS",progress:p})},!1);qe({type:"MODEL_READY",dtype:a,backend:l,sizeBytes:u,ep:r.hasWebGpu&&a==="fp16"?"webgpu":"wasm",tier:r.tier});return}if(t.type==="RUN_INFERENCE"){const l=performance.now(),u=typeof t.gpuLimitPercent=="number"?t.gpuLimitPercent:100,p=!!t.dtype,d=u===0?"lite512":a,o=async(s,c)=>{var F,X;const h=u>0&&r.hasWebGpu&&s==="fp16"?"webgpu":"wasm";qe({type:"INFERENCE_STAGE",id:t.id,phase:"downloading",stage:"Loading model...",dtype:s,ep:h,sessionWasCold:Ae===null||_r!==s});const{session:f,backend:g,dtype:y,wasCold:b,initDurationMs:m}=await Gw(s,r,u,c,O=>{qe({type:"DOWNLOAD_PROGRESS",progress:O})},(O,M)=>{qe({type:"INFERENCE_STAGE",id:t.id,phase:"initializing",stage:"Starting engine...",dtype:O,ep:M,sessionWasCold:!0})}),_=Ir[y].inputSize;qe({type:"INFERENCE_STAGE",id:t.id,phase:"preprocessing",stage:"Preparing image...",dtype:y,ep:ft,sessionWasCold:b});const v=new Uint8ClampedArray(t.rgbaBuffer),x=z$(v,t.width,t.height,_),$=new tt("float32",x,[1,3,_,_]);qe({type:"INFERENCE_STAGE",id:t.id,phase:"inferencing",stage:"Removing background...",dtype:y,ep:ft,sessionWasCold:b});const T=performance.now();wr=0,Mt.fill(0),fa=T,hi=t.id,Uw=t.expectedGpuDispatches||0;let E;try{const M={[f.inputNames[0]||"input_image"]:$};E=await f.run(M)}finally{hi=null}const D=wr;if(u<100&&u>0){const O=Math.round((100-u)/100*600);await new Promise(M=>setTimeout(M,O))}const R=Math.round(performance.now()-T);qe({type:"INFERENCE_STAGE",id:t.id,phase:"postprocessing",stage:"Refining edges...",dtype:y,ep:ft,sessionWasCold:b});const G=f.outputNames[0]||"output_image",B=E[G],S=B.data,Y=_*_,w=new Uint8Array(Y);let k=0,N=0,V=0;for(let O=0;O<Y;O++){const M=Number(S[O]);if(Number.isFinite(M)){k++;const j=1/(1+Math.exp(-M)),z=Math.max(0,Math.min(255,Math.round(j*255)));w[O]=z,z>V&&(V=z),z>24&&N++}else w[O]=0}if((F=$.dispose)==null||F.call($),(X=B.dispose)==null||X.call(B),ft==="webgpu"&&(k<Y*.95||V<30||N<Y*.002))throw new Error("WebGPU produced blank/corrupted fp16 mask; retrying on WASM");return{alphaMask:w,inputSize:_,backend:g,dtypeUsed:y,wasCold:b,initDurationMs:m,inferDurationMs:R,totalGpuDispatches:D}};let n;try{n=await o(d,p)}catch(s){if(d!=="lite512"){if(Ae){try{await Ae.release()}catch{}Ae=null}r.tier="low",r.preferredDtype="lite512",r.gpuCanRunFull1024=!1,n=await o("lite512",!1)}else if(ft==="webgpu"){if(Ae){try{await Ae.release()}catch{}Ae=null}r.hasWebGpu=!1,n=await o("lite512",!1)}else throw s}const i=Math.round(performance.now()-l);qe({type:"INFERENCE_RESULT",id:t.id,alphaMask:n.alphaMask.buffer,maskWidth:n.inputSize,maskHeight:n.inputSize,durationMs:i,initDurationMs:n.initDurationMs,inferDurationMs:n.inferDurationMs,totalGpuDispatches:n.totalGpuDispatches,backend:n.backend,ep:ft,dtypeUsed:n.dtypeUsed,sessionWasCold:n.wasCold},[n.alphaMask.buffer]);return}}catch(r){const a=r instanceof Error?r.message:String(r);qe({type:"ERROR",id:t.type==="RUN_INFERENCE"?t.id:void 0,message:a})}};
