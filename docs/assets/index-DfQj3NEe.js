(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xf=()=>{};var Ol={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fu=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},Ff=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=n[t++],o=n[t++],l=n[t++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},pu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const i=n[r],o=r+1<n.length,l=o?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,p=i>>2,E=(i&3)<<4|l>>4;let v=(l&15)<<2|d>>6,R=d&63;u||(R=64,o||(v=64)),s.push(t[p],t[E],t[v],t[R])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(fu(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Ff(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const i=t[n.charAt(r++)],l=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const E=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||l==null||d==null||E==null)throw new $f;const v=i<<2|l>>4;if(s.push(v),d!==64){const R=l<<4&240|d>>2;if(s.push(R),E!==64){const D=d<<6&192|E;s.push(D)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class $f extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Uf=function(n){const e=fu(n);return pu.encodeByteArray(e,!0)},kr=function(n){return Uf(n).replace(/\./g,"")},mu=function(n){try{return pu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zf=()=>jf().__FIREBASE_DEFAULTS__,Bf=()=>{if(typeof process>"u"||typeof Ol>"u")return;const n=Ol.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},qf=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&mu(n[1]);return e&&JSON.parse(e)},ni=()=>{try{return xf()||zf()||Bf()||qf()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},gu=n=>{var e,t;return(t=(e=ni())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Hf=n=>{const e=gu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},_u=()=>{var n;return(n=ni())===null||n===void 0?void 0:n.config},vu=n=>{var e;return(e=ni())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wf{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fn(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function yu(n){return(await fetch(n,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[kr(JSON.stringify(t)),kr(JSON.stringify(o)),""].join(".")}const _s={};function Kf(){const n={prod:[],emulator:[]};for(const e of Object.keys(_s))_s[e]?n.emulator.push(e):n.prod.push(e);return n}function Qf(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Ml=!1;function Eu(n,e){if(typeof window>"u"||typeof document>"u"||!Fn(window.location.host)||_s[n]===e||_s[n]||Ml)return;_s[n]=e;function t(v){return`__firebase__banner__${v}`}const s="__firebase__banner",i=Kf().prod.length>0;function o(){const v=document.getElementById(s);v&&v.remove()}function l(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function u(v,R){v.setAttribute("width","24"),v.setAttribute("id",R),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function d(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Ml=!0,o()},v}function p(v,R){v.setAttribute("id",R),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function E(){const v=Qf(s),R=t("text"),D=document.getElementById(R)||document.createElement("span"),M=t("learnmore"),V=document.getElementById(M)||document.createElement("a"),X=t("preprendIcon"),q=document.getElementById(X)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const G=v.element;l(G),p(V,M);const ie=d();u(q,X),G.append(q,D,V,ie),document.body.appendChild(G)}i?(D.innerText="Preview backend disconnected.",q.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(q.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,D.innerText="Preview backend running in this workspace."),D.setAttribute("id",R)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",E):E()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function De(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Jf(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(De())}function Xf(){var n;const e=(n=ni())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Yf(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Zf(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function ep(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function tp(){const n=De();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function np(){return!Xf()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function sp(){try{return typeof indexedDB=="object"}catch{return!1}}function rp(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ip="FirebaseError";class vt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=ip,Object.setPrototypeOf(this,vt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ls.prototype.create)}}class Ls{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?ap(i,s):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new vt(r,l,s)}}function ap(n,e){return n.replace(op,(t,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const op=/\{\$([^}]+)}/g;function lp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Zt(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const i=n[r],o=e[r];if(Ll(i)&&Ll(o)){if(!Zt(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function Ll(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xs(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function cs(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function us(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function cp(n,e){const t=new up(n,e);return t.subscribe.bind(t)}class up{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");hp(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Xi),r.error===void 0&&(r.error=Xi),r.complete===void 0&&(r.complete=Xi);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function hp(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Xi(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ye(n){return n&&n._delegate?n._delegate:n}class en{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qt="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dp{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Wf;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(pp(e))try{this.getOrInitializeService({instanceIdentifier:Qt})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Qt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Qt){return this.instances.has(e)}getOptions(e=Qt){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);s===l&&o.resolve(r)}return r}onInit(e,t){var s;const r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:fp(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Qt){return this.component?this.component.multipleInstances?e:Qt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function fp(n){return n===Qt?void 0:n}function pp(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mp{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new dp(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var K;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(K||(K={}));const gp={debug:K.DEBUG,verbose:K.VERBOSE,info:K.INFO,warn:K.WARN,error:K.ERROR,silent:K.SILENT},_p=K.INFO,vp={[K.DEBUG]:"log",[K.VERBOSE]:"log",[K.INFO]:"info",[K.WARN]:"warn",[K.ERROR]:"error"},yp=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=vp[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Oa{constructor(e){this.name=e,this._logLevel=_p,this._logHandler=yp,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in K))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?gp[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,K.DEBUG,...e),this._logHandler(this,K.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,K.VERBOSE,...e),this._logHandler(this,K.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,K.INFO,...e),this._logHandler(this,K.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,K.WARN,...e),this._logHandler(this,K.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,K.ERROR,...e),this._logHandler(this,K.ERROR,...e)}}const Ep=(n,e)=>e.some(t=>n instanceof t);let xl,Fl;function wp(){return xl||(xl=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Tp(){return Fl||(Fl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const wu=new WeakMap,ua=new WeakMap,Tu=new WeakMap,Yi=new WeakMap,Ma=new WeakMap;function Ip(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(kt(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&wu.set(t,n)}).catch(()=>{}),Ma.set(e,n),e}function bp(n){if(ua.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});ua.set(n,e)}let ha={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ua.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Tu.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return kt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Ap(n){ha=n(ha)}function Sp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Zi(this),e,...t);return Tu.set(s,e.sort?e.sort():[e]),kt(s)}:Tp().includes(n)?function(...e){return n.apply(Zi(this),e),kt(wu.get(this))}:function(...e){return kt(n.apply(Zi(this),e))}}function Rp(n){return typeof n=="function"?Sp(n):(n instanceof IDBTransaction&&bp(n),Ep(n,wp())?new Proxy(n,ha):n)}function kt(n){if(n instanceof IDBRequest)return Ip(n);if(Yi.has(n))return Yi.get(n);const e=Rp(n);return e!==n&&(Yi.set(n,e),Ma.set(e,n)),e}const Zi=n=>Ma.get(n);function Pp(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(n,e),l=kt(o);return s&&o.addEventListener("upgradeneeded",u=>{s(kt(o.result),u.oldVersion,u.newVersion,kt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const Cp=["get","getKey","getAll","getAllKeys","count"],kp=["put","add","delete","clear"],ea=new Map;function $l(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ea.get(e))return ea.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=kp.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Cp.includes(t)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let d=u.store;return s&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),r&&u.done]))[0]};return ea.set(e,i),i}Ap(n=>({...n,get:(e,t,s)=>$l(e,t)||n.get(e,t,s),has:(e,t)=>!!$l(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dp{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Vp(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Vp(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const da="@firebase/app",Ul="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pt=new Oa("@firebase/app"),Np="@firebase/app-compat",Op="@firebase/analytics-compat",Mp="@firebase/analytics",Lp="@firebase/app-check-compat",xp="@firebase/app-check",Fp="@firebase/auth",$p="@firebase/auth-compat",Up="@firebase/database",jp="@firebase/data-connect",zp="@firebase/database-compat",Bp="@firebase/functions",qp="@firebase/functions-compat",Hp="@firebase/installations",Wp="@firebase/installations-compat",Gp="@firebase/messaging",Kp="@firebase/messaging-compat",Qp="@firebase/performance",Jp="@firebase/performance-compat",Xp="@firebase/remote-config",Yp="@firebase/remote-config-compat",Zp="@firebase/storage",em="@firebase/storage-compat",tm="@firebase/firestore",nm="@firebase/ai",sm="@firebase/firestore-compat",rm="firebase",im="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fa="[DEFAULT]",am={[da]:"fire-core",[Np]:"fire-core-compat",[Mp]:"fire-analytics",[Op]:"fire-analytics-compat",[xp]:"fire-app-check",[Lp]:"fire-app-check-compat",[Fp]:"fire-auth",[$p]:"fire-auth-compat",[Up]:"fire-rtdb",[jp]:"fire-data-connect",[zp]:"fire-rtdb-compat",[Bp]:"fire-fn",[qp]:"fire-fn-compat",[Hp]:"fire-iid",[Wp]:"fire-iid-compat",[Gp]:"fire-fcm",[Kp]:"fire-fcm-compat",[Qp]:"fire-perf",[Jp]:"fire-perf-compat",[Xp]:"fire-rc",[Yp]:"fire-rc-compat",[Zp]:"fire-gcs",[em]:"fire-gcs-compat",[tm]:"fire-fst",[sm]:"fire-fst-compat",[nm]:"fire-vertex","fire-js":"fire-js",[rm]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dr=new Map,om=new Map,pa=new Map;function jl(n,e){try{n.container.addComponent(e)}catch(t){pt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Cn(n){const e=n.name;if(pa.has(e))return pt.debug(`There were multiple attempts to register component ${e}.`),!1;pa.set(e,n);for(const t of Dr.values())jl(t,n);for(const t of om.values())jl(t,n);return!0}function La(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function xe(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Dt=new Ls("app","Firebase",lm);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cm{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new en("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Dt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $n=im;function Iu(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:fa,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Dt.create("bad-app-name",{appName:String(r)});if(t||(t=_u()),!t)throw Dt.create("no-options");const i=Dr.get(r);if(i){if(Zt(t,i.options)&&Zt(s,i.config))return i;throw Dt.create("duplicate-app",{appName:r})}const o=new mp(r);for(const u of pa.values())o.addComponent(u);const l=new cm(t,s,o);return Dr.set(r,l),l}function bu(n=fa){const e=Dr.get(n);if(!e&&n===fa&&_u())return Iu();if(!e)throw Dt.create("no-app",{appName:n});return e}function Vt(n,e,t){var s;let r=(s=am[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${r}" with version "${e}":`];i&&l.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pt.warn(l.join(" "));return}Cn(new en(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const um="firebase-heartbeat-database",hm=1,bs="firebase-heartbeat-store";let ta=null;function Au(){return ta||(ta=Pp(um,hm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(bs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Dt.create("idb-open",{originalErrorMessage:n.message})})),ta}async function dm(n){try{const t=(await Au()).transaction(bs),s=await t.objectStore(bs).get(Su(n));return await t.done,s}catch(e){if(e instanceof vt)pt.warn(e.message);else{const t=Dt.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});pt.warn(t.message)}}}async function zl(n,e){try{const s=(await Au()).transaction(bs,"readwrite");await s.objectStore(bs).put(e,Su(n)),await s.done}catch(t){if(t instanceof vt)pt.warn(t.message);else{const s=Dt.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});pt.warn(s.message)}}}function Su(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fm=1024,pm=30;class mm{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new _m(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Bl();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>pm){const o=vm(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){pt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Bl(),{heartbeatsToSend:s,unsentEntries:r}=gm(this._heartbeatsCache.heartbeats),i=kr(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return pt.warn(t),""}}}function Bl(){return new Date().toISOString().substring(0,10)}function gm(n,e=fm){const t=[];let s=n.slice();for(const r of n){const i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),ql(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),ql(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class _m{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return sp()?rp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await dm(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return zl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return zl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function ql(n){return kr(JSON.stringify({version:2,heartbeats:n})).length}function vm(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ym(n){Cn(new en("platform-logger",e=>new Dp(e),"PRIVATE")),Cn(new en("heartbeat",e=>new mm(e),"PRIVATE")),Vt(da,Ul,n),Vt(da,Ul,"esm2017"),Vt("fire-js","")}ym("");function xa(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function Ru(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Em=Ru,Pu=new Ls("auth","Firebase",Ru());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vr=new Oa("@firebase/auth");function wm(n,...e){Vr.logLevel<=K.WARN&&Vr.warn(`Auth (${$n}): ${n}`,...e)}function Er(n,...e){Vr.logLevel<=K.ERROR&&Vr.error(`Auth (${$n}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ke(n,...e){throw Fa(n,...e)}function Xe(n,...e){return Fa(n,...e)}function Cu(n,e,t){const s=Object.assign(Object.assign({},Em()),{[e]:t});return new Ls("auth","Firebase",s).create(e,{appName:n.name})}function Ye(n){return Cu(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Fa(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Pu.create(n,...e)}function F(n,e,...t){if(!n)throw Fa(e,...t)}function ut(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Er(e),new Error(e)}function mt(n,e){n||ut(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ma(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Tm(){return Hl()==="http:"||Hl()==="https:"}function Hl(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Im(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Tm()||Zf()||"connection"in navigator)?navigator.onLine:!0}function bm(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fs{constructor(e,t){this.shortDelay=e,this.longDelay=t,mt(t>e,"Short delay should be less than long delay!"),this.isMobile=Jf()||ep()}get(){return Im()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $a(n,e){mt(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;ut("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;ut("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;ut("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Am={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sm=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Rm=new Fs(3e4,6e4);function yt(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Qe(n,e,t,s,r={}){return Du(n,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const l=xs(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:u},i);return Yf()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Fn(n.emulatorConfig.host)&&(d.credentials="include"),ku.fetch()(await Vu(n,n.config.apiHost,t,l),d)})}async function Du(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},Am),e);try{const r=new Cm(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw dr(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw dr(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw dr(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw dr(n,"user-disabled",o);const p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Cu(n,p,d);Ke(n,p)}}catch(r){if(r instanceof vt)throw r;Ke(n,"network-request-failed",{message:String(r)})}}async function $s(n,e,t,s,r={}){const i=await Qe(n,e,t,s,r);return"mfaPendingCredential"in i&&Ke(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Vu(n,e,t,s){const r=`${e}${t}?${s}`,i=n,o=i.config.emulator?$a(n.config,r):`${n.config.apiScheme}://${r}`;return Sm.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Pm(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Cm{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Xe(this.auth,"network-request-failed")),Rm.get())})}}function dr(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=Xe(n,e,s);return r.customData._tokenResponse=t,r}function Wl(n){return n!==void 0&&n.enterprise!==void 0}class km{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Pm(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Dm(n,e){return Qe(n,"GET","/v2/recaptchaConfig",yt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Vm(n,e){return Qe(n,"POST","/v1/accounts:delete",e)}async function Nr(n,e){return Qe(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vs(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Nm(n,e=!1){const t=ye(n),s=await t.getIdToken(e),r=Ua(s);F(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:vs(na(r.auth_time)),issuedAtTime:vs(na(r.iat)),expirationTime:vs(na(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function na(n){return Number(n)*1e3}function Ua(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return Er("JWT malformed, contained fewer than 3 sections"),null;try{const r=mu(t);return r?JSON.parse(r):(Er("Failed to decode base64 JWT payload"),null)}catch(r){return Er("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function Gl(n){const e=Ua(n);return F(e,"internal-error"),F(typeof e.exp<"u","internal-error"),F(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tn(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof vt&&Om(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Om({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mm{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ga{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=vs(this.lastLoginAt),this.creationTime=vs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Or(n){var e;const t=n.auth,s=await n.getIdToken(),r=await tn(n,Nr(t,{idToken:s}));F(r==null?void 0:r.users.length,t,"internal-error");const i=r.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Nu(i.providerUserInfo):[],l=xm(n.providerData,o),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(l!=null&&l.length),p=u?d:!1,E={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new ga(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(n,E)}async function Lm(n){const e=ye(n);await Or(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xm(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Nu(n){return n.map(e=>{var{providerId:t}=e,s=xa(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fm(n,e){const t=await Du(n,{},async()=>{const s=xs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,o=await Vu(n,r,"/v1/token",`key=${i}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return n.emulatorConfig&&Fn(n.emulatorConfig.host)&&(u.credentials="include"),ku.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function $m(n,e){return Qe(n,"POST","/v2/accounts:revokeToken",yt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){F(e.idToken,"internal-error"),F(typeof e.idToken<"u","internal-error"),F(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Gl(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){F(e.length!==0,"internal-error");const t=Gl(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(F(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:i}=await Fm(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:i}=t,o=new An;return s&&(F(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(F(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(F(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new An,this.toJSON())}_performRefresh(){return ut("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bt(n,e){F(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class We{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=xa(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Mm(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ga(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await tn(this,this.stsTokenManager.getToken(this.auth,e));return F(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Nm(this,e)}reload(){return Lm(this)}_assign(e){this!==e&&(F(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new We(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){F(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Or(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(xe(this.auth.app))return Promise.reject(Ye(this.auth));const e=await this.getIdToken();return await tn(this,Vm(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,o,l,u,d,p;const E=(s=t.displayName)!==null&&s!==void 0?s:void 0,v=(r=t.email)!==null&&r!==void 0?r:void 0,R=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,D=(o=t.photoURL)!==null&&o!==void 0?o:void 0,M=(l=t.tenantId)!==null&&l!==void 0?l:void 0,V=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,X=(d=t.createdAt)!==null&&d!==void 0?d:void 0,q=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:G,emailVerified:ie,isAnonymous:Ue,providerData:ue,stsTokenManager:T}=t;F(G&&T,e,"internal-error");const g=An.fromJSON(this.name,T);F(typeof G=="string",e,"internal-error"),bt(E,e.name),bt(v,e.name),F(typeof ie=="boolean",e,"internal-error"),F(typeof Ue=="boolean",e,"internal-error"),bt(R,e.name),bt(D,e.name),bt(M,e.name),bt(V,e.name),bt(X,e.name),bt(q,e.name);const y=new We({uid:G,auth:e,email:v,emailVerified:ie,displayName:E,isAnonymous:Ue,photoURL:D,phoneNumber:R,tenantId:M,stsTokenManager:g,createdAt:X,lastLoginAt:q});return ue&&Array.isArray(ue)&&(y.providerData=ue.map(w=>Object.assign({},w))),V&&(y._redirectEventId=V),y}static async _fromIdTokenResponse(e,t,s=!1){const r=new An;r.updateFromServerResponse(t);const i=new We({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await Or(i),i}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];F(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?Nu(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(i!=null&&i.length),l=new An;l.updateFromIdToken(s);const u=new We({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new ga(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kl=new Map;function ht(n){mt(n instanceof Function,"Expected a class definition");let e=Kl.get(n);return e?(mt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Kl.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ou{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Ou.type="NONE";const Ql=Ou;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wr(n,e,t){return`firebase:${n}:${e}:${t}`}class Sn{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=wr(this.userKey,r.apiKey,i),this.fullPersistenceKey=wr("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Nr(this.auth,{idToken:e}).catch(()=>{});return t?We._fromGetAccountInfoResponse(this.auth,t,e):null}return We._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new Sn(ht(Ql),e,s);const r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=r[0]||ht(Ql);const o=wr(s,e.config.apiKey,e.name);let l=null;for(const d of t)try{const p=await d._get(o);if(p){let E;if(typeof p=="string"){const v=await Nr(e,{idToken:p}).catch(()=>{});if(!v)break;E=await We._fromGetAccountInfoResponse(e,v,p)}else E=We._fromJSON(e,p);d!==i&&(l=E),i=d;break}}catch{}const u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new Sn(i,e,s):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Sn(i,e,s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jl(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Fu(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Mu(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Uu(e))return"Blackberry";if(ju(e))return"Webos";if(Lu(e))return"Safari";if((e.includes("chrome/")||xu(e))&&!e.includes("edge/"))return"Chrome";if($u(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Mu(n=De()){return/firefox\//i.test(n)}function Lu(n=De()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function xu(n=De()){return/crios\//i.test(n)}function Fu(n=De()){return/iemobile/i.test(n)}function $u(n=De()){return/android/i.test(n)}function Uu(n=De()){return/blackberry/i.test(n)}function ju(n=De()){return/webos/i.test(n)}function ja(n=De()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Um(n=De()){var e;return ja(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function jm(){return tp()&&document.documentMode===10}function zu(n=De()){return ja(n)||$u(n)||ju(n)||Uu(n)||/windows phone/i.test(n)||Fu(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bu(n,e=[]){let t;switch(n){case"Browser":t=Jl(De());break;case"Worker":t=`${Jl(De())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${$n}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zm{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Bm(n,e={}){return Qe(n,"GET","/v2/passwordPolicy",yt(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qm=6;class Hm{constructor(e){var t,s,r,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:qm,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wm{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Xl(this),this.idTokenSubscription=new Xl(this),this.beforeStateQueue=new zm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Pu,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ht(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await Sn.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Nr(this,{idToken:e}),s=await We._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(xe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return F(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Or(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=bm()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(xe(this.app))return Promise.reject(Ye(this));const t=e?ye(e):null;return t&&F(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&F(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return xe(this.app)?Promise.reject(Ye(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return xe(this.app)?Promise.reject(Ye(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ht(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Bm(this),t=new Hm(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ls("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await $m(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ht(e)||this._popupRedirectResolver;F(t,this,"argument-error"),this.redirectPersistenceManager=await Sn.create(this,[ht(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(F(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,r);return()=>{o=!0,u()}}else{const u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return F(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Bu(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(xe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&wm(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function zt(n){return ye(n)}class Xl{constructor(e){this.auth=e,this.observer=null,this.addObserver=cp(t=>this.observer=t)}get next(){return F(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let si={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Gm(n){si=n}function qu(n){return si.loadJS(n)}function Km(){return si.recaptchaEnterpriseScript}function Qm(){return si.gapiScript}function Jm(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class Xm{constructor(){this.enterprise=new Ym}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Ym{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const Zm="recaptcha-enterprise",Hu="NO_RECAPTCHA";class eg{constructor(e){this.type=Zm,this.auth=zt(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{Dm(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new km(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function r(i,o,l){const u=window.grecaptcha;Wl(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(Hu)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Xm().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{s(this.auth).then(l=>{if(!t&&Wl(window.grecaptcha))r(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Km();u.length!==0&&(u+=l),qu(u).then(()=>{r(l,i,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function Yl(n,e,t,s=!1,r=!1){const i=new eg(n);let o;if(r)o=Hu;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return s?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function Mr(n,e,t,s,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await Yl(n,e,t,t==="getOobCode");return s(n,o)}else return s(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await Yl(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tg(n,e){const t=La(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(Zt(i,e??{}))return r;Ke(r,"already-initialized")}return t.initialize({options:e})}function ng(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(ht);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function sg(n,e,t){const s=zt(n);F(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=Wu(e),{host:o,port:l}=rg(e),u=l===null?"":`:${l}`,d={url:`${i}//${o}${u}/`},p=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){F(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),F(Zt(d,s.config.emulator)&&Zt(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Fn(o)?(yu(`${i}//${o}${u}`),Eu("Auth",!0)):ig()}function Wu(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function rg(n){const e=Wu(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:Zl(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:Zl(o)}}}function Zl(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function ig(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class za{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return ut("not implemented")}_getIdTokenResponse(e){return ut("not implemented")}_linkToIdToken(e,t){return ut("not implemented")}_getReauthenticationResolver(e){return ut("not implemented")}}async function ag(n,e){return Qe(n,"POST","/v1/accounts:update",e)}async function og(n,e){return Qe(n,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lg(n,e){return $s(n,"POST","/v1/accounts:signInWithPassword",yt(n,e))}async function cg(n,e){return Qe(n,"POST","/v1/accounts:sendOobCode",yt(n,e))}async function ug(n,e){return cg(n,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hg(n,e){return $s(n,"POST","/v1/accounts:signInWithEmailLink",yt(n,e))}async function dg(n,e){return $s(n,"POST","/v1/accounts:signInWithEmailLink",yt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As extends za{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new As(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new As(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mr(e,t,"signInWithPassword",lg);case"emailLink":return hg(e,{email:this._email,oobCode:this._password});default:Ke(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Mr(e,s,"signUpPassword",og);case"emailLink":return dg(e,{idToken:t,email:this._email,oobCode:this._password});default:Ke(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Rn(n,e){return $s(n,"POST","/v1/accounts:signInWithIdp",yt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fg="http://localhost";class nn extends za{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new nn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ke("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=xa(t,["providerId","signInMethod"]);if(!s||!r)return null;const o=new nn(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Rn(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,Rn(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Rn(e,t)}buildRequest(){const e={requestUri:fg,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=xs(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pg(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function mg(n){const e=cs(us(n)).link,t=e?cs(us(e)).deep_link_id:null,s=cs(us(n)).deep_link_id;return(s?cs(us(s)).link:null)||s||t||e||n}class Ba{constructor(e){var t,s,r,i,o,l;const u=cs(us(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(s=u.oobCode)!==null&&s!==void 0?s:null,E=pg((r=u.mode)!==null&&r!==void 0?r:null);F(d&&p&&E,"argument-error"),this.apiKey=d,this.operation=E,this.code=p,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=mg(e);try{return new Ba(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bt{constructor(){this.providerId=Bt.PROVIDER_ID}static credential(e,t){return As._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=Ba.parseLink(t);return F(s,"argument-error"),As._fromEmailAndCode(e,s.code,s.tenantId)}}Bt.PROVIDER_ID="password";Bt.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Bt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gu{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Us extends Gu{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class At extends Us{constructor(){super("facebook.com")}static credential(e){return nn._fromParams({providerId:At.PROVIDER_ID,signInMethod:At.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return At.credentialFromTaggedObject(e)}static credentialFromError(e){return At.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return At.credential(e.oauthAccessToken)}catch{return null}}}At.FACEBOOK_SIGN_IN_METHOD="facebook.com";At.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St extends Us{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return nn._fromParams({providerId:St.PROVIDER_ID,signInMethod:St.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return St.credentialFromTaggedObject(e)}static credentialFromError(e){return St.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return St.credential(t,s)}catch{return null}}}St.GOOGLE_SIGN_IN_METHOD="google.com";St.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt extends Us{constructor(){super("github.com")}static credential(e){return nn._fromParams({providerId:Rt.PROVIDER_ID,signInMethod:Rt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rt.credentialFromTaggedObject(e)}static credentialFromError(e){return Rt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rt.credential(e.oauthAccessToken)}catch{return null}}}Rt.GITHUB_SIGN_IN_METHOD="github.com";Rt.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pt extends Us{constructor(){super("twitter.com")}static credential(e,t){return nn._fromParams({providerId:Pt.PROVIDER_ID,signInMethod:Pt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Pt.credentialFromTaggedObject(e)}static credentialFromError(e){return Pt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Pt.credential(t,s)}catch{return null}}}Pt.TWITTER_SIGN_IN_METHOD="twitter.com";Pt.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gg(n,e){return $s(n,"POST","/v1/accounts:signUp",yt(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const i=await We._fromIdTokenResponse(e,s,r),o=ec(s);return new sn({user:i,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=ec(s);return new sn({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function ec(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lr extends vt{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,Lr.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new Lr(e,t,s,r)}}function Ku(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Lr._fromErrorAndOperation(n,i,e,s):i})}async function _g(n,e,t=!1){const s=await tn(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return sn._forOperation(n,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qu(n,e,t=!1){const{auth:s}=n;if(xe(s.app))return Promise.reject(Ye(s));const r="reauthenticate";try{const i=await tn(n,Ku(s,r,e,n),t);F(i.idToken,s,"internal-error");const o=Ua(i.idToken);F(o,s,"internal-error");const{sub:l}=o;return F(n.uid===l,s,"user-mismatch"),sn._forOperation(n,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Ke(s,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ju(n,e,t=!1){if(xe(n.app))return Promise.reject(Ye(n));const s="signIn",r=await Ku(n,s,e),i=await sn._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}async function vg(n,e){return Ju(zt(n),e)}async function Xu(n,e){return Qu(ye(n),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Yu(n){const e=zt(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function yg(n,e,t){const s=zt(n);await Mr(s,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",ug)}async function Eg(n,e,t){if(xe(n.app))return Promise.reject(Ye(n));const s=zt(n),o=await Mr(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",gg).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Yu(n),u}),l=await sn._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(l.user),l}function wg(n,e,t){return xe(n.app)?Promise.reject(Ye(n)):vg(ye(n),Bt.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&Yu(n),s})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tg(n,e){return Qe(n,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zu(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const s=ye(n),i={idToken:await s.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},o=await tn(s,Tg(s.auth,i));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;const l=s.providerData.find(({providerId:u})=>u==="password");l&&(l.displayName=s.displayName,l.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function Ig(n,e){const t=ye(n);return xe(t.auth.app)?Promise.reject(Ye(t.auth)):eh(t,e,null)}function bg(n,e){return eh(ye(n),null,e)}async function eh(n,e,t){const{auth:s}=n,i={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(i.email=e),t&&(i.password=t);const o=await tn(n,ag(s,i));await n._updateTokensIfNecessary(o,!0)}function Ag(n,e,t,s){return ye(n).onIdTokenChanged(e,t,s)}function Sg(n,e,t){return ye(n).beforeAuthStateChanged(e,t)}function Rg(n,e,t,s){return ye(n).onAuthStateChanged(e,t,s)}function Pg(n){return ye(n).signOut()}async function Cg(n){return ye(n).delete()}const xr="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class th{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(xr,"1"),this.storage.removeItem(xr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kg=1e3,Dg=10;class nh extends th{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=zu(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);jm()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Dg):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},kg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}nh.type="LOCAL";const Vg=nh;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sh extends th{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}sh.type="SESSION";const rh=sh;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ng(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ri{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new ri(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const l=Array.from(o).map(async d=>d(t.origin,i)),u=await Ng(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ri.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qa(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Og{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const d=qa("",20);r.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(E){const v=E;if(v.data.eventId===d)switch(v.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(v.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(){return window}function Mg(n){Ze().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ih(){return typeof Ze().WorkerGlobalScope<"u"&&typeof Ze().importScripts=="function"}async function Lg(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function xg(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Fg(){return ih()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ah="firebaseLocalStorageDb",$g=1,Fr="firebaseLocalStorage",oh="fbase_key";class js{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function ii(n,e){return n.transaction([Fr],e?"readwrite":"readonly").objectStore(Fr)}function Ug(){const n=indexedDB.deleteDatabase(ah);return new js(n).toPromise()}function _a(){const n=indexedDB.open(ah,$g);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(Fr,{keyPath:oh})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(Fr)?e(s):(s.close(),await Ug(),e(await _a()))})})}async function tc(n,e,t){const s=ii(n,!0).put({[oh]:e,value:t});return new js(s).toPromise()}async function jg(n,e){const t=ii(n,!1).get(e),s=await new js(t).toPromise();return s===void 0?null:s.value}function nc(n,e){const t=ii(n,!0).delete(e);return new js(t).toPromise()}const zg=800,Bg=3;class lh{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await _a(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>Bg)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return ih()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ri._getInstance(Fg()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Lg(),!this.activeServiceWorker)return;this.sender=new Og(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||xg()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await _a();return await tc(e,xr,"1"),await nc(e,xr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>tc(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>jg(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>nc(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=ii(r,!1).getAll();return new js(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),zg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}lh.type="LOCAL";const qg=lh;new Fs(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hg(n,e){return e?ht(e):(F(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ha extends za{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Rn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Rn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Rn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Wg(n){return Ju(n.auth,new Ha(n),n.bypassAuthState)}function Gg(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),Qu(t,new Ha(n),n.bypassAuthState)}async function Kg(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),_g(t,new Ha(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ch{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Wg;case"linkViaPopup":case"linkViaRedirect":return Kg;case"reauthViaPopup":case"reauthViaRedirect":return Gg;default:Ke(this.auth,"internal-error")}}resolve(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qg=new Fs(2e3,1e4);class In extends ch{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,In.currentPopupAction&&In.currentPopupAction.cancel(),In.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return F(e,this.auth,"internal-error"),e}async onExecution(){mt(this.filter.length===1,"Popup operations only handle one event");const e=qa();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Xe(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Xe(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,In.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Xe(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Qg.get())};e()}}In.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jg="pendingRedirect",Tr=new Map;class Xg extends ch{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=Tr.get(this.auth._key());if(!e){try{const s=await Yg(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}Tr.set(this.auth._key(),e)}return this.bypassAuthState||Tr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Yg(n,e){const t=t_(e),s=e_(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function Zg(n,e){Tr.set(n._key(),e)}function e_(n){return ht(n._redirectPersistence)}function t_(n){return wr(Jg,n.config.apiKey,n.name)}async function n_(n,e,t=!1){if(xe(n.app))return Promise.reject(Ye(n));const s=zt(n),r=Hg(s,e),o=await new Xg(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s_=600*1e3;class r_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!i_(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!uh(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Xe(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=s_&&this.cachedEventUids.clear(),this.cachedEventUids.has(sc(e))}saveEventToCache(e){this.cachedEventUids.add(sc(e)),this.lastProcessedEventTime=Date.now()}}function sc(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function uh({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function i_(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return uh(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function a_(n,e={}){return Qe(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const o_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,l_=/^https?/;async function c_(n){if(n.config.emulator)return;const{authorizedDomains:e}=await a_(n);for(const t of e)try{if(u_(t))return}catch{}Ke(n,"unauthorized-domain")}function u_(n){const e=ma(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!l_.test(t))return!1;if(o_.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h_=new Fs(3e4,6e4);function rc(){const n=Ze().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function d_(n){return new Promise((e,t)=>{var s,r,i;function o(){rc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{rc(),t(Xe(n,"network-request-failed"))},timeout:h_.get()})}if(!((r=(s=Ze().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=Ze().gapi)===null||i===void 0)&&i.load)o();else{const l=Jm("iframefcb");return Ze()[l]=()=>{gapi.load?o():t(Xe(n,"network-request-failed"))},qu(`${Qm()}?onload=${l}`).catch(u=>t(u))}}).catch(e=>{throw Ir=null,e})}let Ir=null;function f_(n){return Ir=Ir||d_(n),Ir}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p_=new Fs(5e3,15e3),m_="__/auth/iframe",g_="emulator/auth/iframe",__={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},v_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function y_(n){const e=n.config;F(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?$a(e,g_):`https://${n.config.authDomain}/${m_}`,s={apiKey:e.apiKey,appName:n.name,v:$n},r=v_.get(n.config.apiHost);r&&(s.eid=r);const i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${xs(s).slice(1)}`}async function E_(n){const e=await f_(n),t=Ze().gapi;return F(t,n,"internal-error"),e.open({where:document.body,url:y_(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:__,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=Xe(n,"network-request-failed"),l=Ze().setTimeout(()=>{i(o)},p_.get());function u(){Ze().clearTimeout(l),r(s)}s.ping(u).then(u,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},T_=500,I_=600,b_="_blank",A_="http://localhost";class ic{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function S_(n,e,t,s=T_,r=I_){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},w_),{width:s.toString(),height:r.toString(),top:i,left:o}),d=De().toLowerCase();t&&(l=xu(d)?b_:t),Mu(d)&&(e=e||A_,u.scrollbars="yes");const p=Object.entries(u).reduce((v,[R,D])=>`${v}${R}=${D},`,"");if(Um(d)&&l!=="_self")return R_(e||"",l),new ic(null);const E=window.open(e||"",l,p);F(E,n,"popup-blocked");try{E.focus()}catch{}return new ic(E)}function R_(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P_="__/auth/handler",C_="emulator/auth/handler",k_=encodeURIComponent("fac");async function ac(n,e,t,s,r,i){F(n.config.authDomain,n,"auth-domain-config-required"),F(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:$n,eventId:r};if(e instanceof Gu){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",lp(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,E]of Object.entries({}))o[p]=E}if(e instanceof Us){const p=e.getScopes().filter(E=>E!=="");p.length>0&&(o.scopes=p.join(","))}n.tenantId&&(o.tid=n.tenantId);const l=o;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const u=await n._getAppCheckToken(),d=u?`#${k_}=${encodeURIComponent(u)}`:"";return`${D_(n)}?${xs(l).slice(1)}${d}`}function D_({config:n}){return n.emulator?$a(n,C_):`https://${n.authDomain}/${P_}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sa="webStorageSupport";class V_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=rh,this._completeRedirectFn=n_,this._overrideRedirectResult=Zg}async _openPopup(e,t,s,r){var i;mt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await ac(e,t,s,ma(),r);return S_(e,o,qa())}async _openRedirect(e,t,s,r){await this._originValidation(e);const i=await ac(e,t,s,ma(),r);return Mg(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(mt(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await E_(e),s=new r_(e);return t.register("authEvent",r=>(F(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(sa,{type:sa},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[sa];o!==void 0&&t(!!o),Ke(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=c_(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return zu()||Lu()||ja()}}const N_=V_;var oc="@firebase/auth",lc="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O_{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){F(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M_(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function L_(n){Cn(new en("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=s.options;F(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:o,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Bu(n)},d=new Wm(s,r,i,u);return ng(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Cn(new en("auth-internal",e=>{const t=zt(e.getProvider("auth").getImmediate());return(s=>new O_(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Vt(oc,lc,M_(n)),Vt(oc,lc,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const x_=300,F_=vu("authIdTokenMaxAge")||x_;let cc=null;const $_=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>F_)return;const r=t==null?void 0:t.token;cc!==r&&(cc=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function U_(n=bu()){const e=La(n,"auth");if(e.isInitialized())return e.getImmediate();const t=tg(n,{popupRedirectResolver:N_,persistence:[qg,Vg,rh]}),s=vu("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const o=$_(i.toString());Sg(t,o,()=>o(t.currentUser)),Ag(t,l=>o(l))}}const r=gu("auth");return r&&sg(t,`http://${r}`),t}function j_(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Gm({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const i=Xe("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",j_().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});L_("Browser");var uc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Nt,hh;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,g){function y(){}y.prototype=g.prototype,T.D=g.prototype,T.prototype=new y,T.prototype.constructor=T,T.C=function(w,I,A){for(var _=Array(arguments.length-2),ot=2;ot<arguments.length;ot++)_[ot-2]=arguments[ot];return g.prototype[I].apply(w,_)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(T,g,y){y||(y=0);var w=Array(16);if(typeof g=="string")for(var I=0;16>I;++I)w[I]=g.charCodeAt(y++)|g.charCodeAt(y++)<<8|g.charCodeAt(y++)<<16|g.charCodeAt(y++)<<24;else for(I=0;16>I;++I)w[I]=g[y++]|g[y++]<<8|g[y++]<<16|g[y++]<<24;g=T.g[0],y=T.g[1],I=T.g[2];var A=T.g[3],_=g+(A^y&(I^A))+w[0]+3614090360&4294967295;g=y+(_<<7&4294967295|_>>>25),_=A+(I^g&(y^I))+w[1]+3905402710&4294967295,A=g+(_<<12&4294967295|_>>>20),_=I+(y^A&(g^y))+w[2]+606105819&4294967295,I=A+(_<<17&4294967295|_>>>15),_=y+(g^I&(A^g))+w[3]+3250441966&4294967295,y=I+(_<<22&4294967295|_>>>10),_=g+(A^y&(I^A))+w[4]+4118548399&4294967295,g=y+(_<<7&4294967295|_>>>25),_=A+(I^g&(y^I))+w[5]+1200080426&4294967295,A=g+(_<<12&4294967295|_>>>20),_=I+(y^A&(g^y))+w[6]+2821735955&4294967295,I=A+(_<<17&4294967295|_>>>15),_=y+(g^I&(A^g))+w[7]+4249261313&4294967295,y=I+(_<<22&4294967295|_>>>10),_=g+(A^y&(I^A))+w[8]+1770035416&4294967295,g=y+(_<<7&4294967295|_>>>25),_=A+(I^g&(y^I))+w[9]+2336552879&4294967295,A=g+(_<<12&4294967295|_>>>20),_=I+(y^A&(g^y))+w[10]+4294925233&4294967295,I=A+(_<<17&4294967295|_>>>15),_=y+(g^I&(A^g))+w[11]+2304563134&4294967295,y=I+(_<<22&4294967295|_>>>10),_=g+(A^y&(I^A))+w[12]+1804603682&4294967295,g=y+(_<<7&4294967295|_>>>25),_=A+(I^g&(y^I))+w[13]+4254626195&4294967295,A=g+(_<<12&4294967295|_>>>20),_=I+(y^A&(g^y))+w[14]+2792965006&4294967295,I=A+(_<<17&4294967295|_>>>15),_=y+(g^I&(A^g))+w[15]+1236535329&4294967295,y=I+(_<<22&4294967295|_>>>10),_=g+(I^A&(y^I))+w[1]+4129170786&4294967295,g=y+(_<<5&4294967295|_>>>27),_=A+(y^I&(g^y))+w[6]+3225465664&4294967295,A=g+(_<<9&4294967295|_>>>23),_=I+(g^y&(A^g))+w[11]+643717713&4294967295,I=A+(_<<14&4294967295|_>>>18),_=y+(A^g&(I^A))+w[0]+3921069994&4294967295,y=I+(_<<20&4294967295|_>>>12),_=g+(I^A&(y^I))+w[5]+3593408605&4294967295,g=y+(_<<5&4294967295|_>>>27),_=A+(y^I&(g^y))+w[10]+38016083&4294967295,A=g+(_<<9&4294967295|_>>>23),_=I+(g^y&(A^g))+w[15]+3634488961&4294967295,I=A+(_<<14&4294967295|_>>>18),_=y+(A^g&(I^A))+w[4]+3889429448&4294967295,y=I+(_<<20&4294967295|_>>>12),_=g+(I^A&(y^I))+w[9]+568446438&4294967295,g=y+(_<<5&4294967295|_>>>27),_=A+(y^I&(g^y))+w[14]+3275163606&4294967295,A=g+(_<<9&4294967295|_>>>23),_=I+(g^y&(A^g))+w[3]+4107603335&4294967295,I=A+(_<<14&4294967295|_>>>18),_=y+(A^g&(I^A))+w[8]+1163531501&4294967295,y=I+(_<<20&4294967295|_>>>12),_=g+(I^A&(y^I))+w[13]+2850285829&4294967295,g=y+(_<<5&4294967295|_>>>27),_=A+(y^I&(g^y))+w[2]+4243563512&4294967295,A=g+(_<<9&4294967295|_>>>23),_=I+(g^y&(A^g))+w[7]+1735328473&4294967295,I=A+(_<<14&4294967295|_>>>18),_=y+(A^g&(I^A))+w[12]+2368359562&4294967295,y=I+(_<<20&4294967295|_>>>12),_=g+(y^I^A)+w[5]+4294588738&4294967295,g=y+(_<<4&4294967295|_>>>28),_=A+(g^y^I)+w[8]+2272392833&4294967295,A=g+(_<<11&4294967295|_>>>21),_=I+(A^g^y)+w[11]+1839030562&4294967295,I=A+(_<<16&4294967295|_>>>16),_=y+(I^A^g)+w[14]+4259657740&4294967295,y=I+(_<<23&4294967295|_>>>9),_=g+(y^I^A)+w[1]+2763975236&4294967295,g=y+(_<<4&4294967295|_>>>28),_=A+(g^y^I)+w[4]+1272893353&4294967295,A=g+(_<<11&4294967295|_>>>21),_=I+(A^g^y)+w[7]+4139469664&4294967295,I=A+(_<<16&4294967295|_>>>16),_=y+(I^A^g)+w[10]+3200236656&4294967295,y=I+(_<<23&4294967295|_>>>9),_=g+(y^I^A)+w[13]+681279174&4294967295,g=y+(_<<4&4294967295|_>>>28),_=A+(g^y^I)+w[0]+3936430074&4294967295,A=g+(_<<11&4294967295|_>>>21),_=I+(A^g^y)+w[3]+3572445317&4294967295,I=A+(_<<16&4294967295|_>>>16),_=y+(I^A^g)+w[6]+76029189&4294967295,y=I+(_<<23&4294967295|_>>>9),_=g+(y^I^A)+w[9]+3654602809&4294967295,g=y+(_<<4&4294967295|_>>>28),_=A+(g^y^I)+w[12]+3873151461&4294967295,A=g+(_<<11&4294967295|_>>>21),_=I+(A^g^y)+w[15]+530742520&4294967295,I=A+(_<<16&4294967295|_>>>16),_=y+(I^A^g)+w[2]+3299628645&4294967295,y=I+(_<<23&4294967295|_>>>9),_=g+(I^(y|~A))+w[0]+4096336452&4294967295,g=y+(_<<6&4294967295|_>>>26),_=A+(y^(g|~I))+w[7]+1126891415&4294967295,A=g+(_<<10&4294967295|_>>>22),_=I+(g^(A|~y))+w[14]+2878612391&4294967295,I=A+(_<<15&4294967295|_>>>17),_=y+(A^(I|~g))+w[5]+4237533241&4294967295,y=I+(_<<21&4294967295|_>>>11),_=g+(I^(y|~A))+w[12]+1700485571&4294967295,g=y+(_<<6&4294967295|_>>>26),_=A+(y^(g|~I))+w[3]+2399980690&4294967295,A=g+(_<<10&4294967295|_>>>22),_=I+(g^(A|~y))+w[10]+4293915773&4294967295,I=A+(_<<15&4294967295|_>>>17),_=y+(A^(I|~g))+w[1]+2240044497&4294967295,y=I+(_<<21&4294967295|_>>>11),_=g+(I^(y|~A))+w[8]+1873313359&4294967295,g=y+(_<<6&4294967295|_>>>26),_=A+(y^(g|~I))+w[15]+4264355552&4294967295,A=g+(_<<10&4294967295|_>>>22),_=I+(g^(A|~y))+w[6]+2734768916&4294967295,I=A+(_<<15&4294967295|_>>>17),_=y+(A^(I|~g))+w[13]+1309151649&4294967295,y=I+(_<<21&4294967295|_>>>11),_=g+(I^(y|~A))+w[4]+4149444226&4294967295,g=y+(_<<6&4294967295|_>>>26),_=A+(y^(g|~I))+w[11]+3174756917&4294967295,A=g+(_<<10&4294967295|_>>>22),_=I+(g^(A|~y))+w[2]+718787259&4294967295,I=A+(_<<15&4294967295|_>>>17),_=y+(A^(I|~g))+w[9]+3951481745&4294967295,T.g[0]=T.g[0]+g&4294967295,T.g[1]=T.g[1]+(I+(_<<21&4294967295|_>>>11))&4294967295,T.g[2]=T.g[2]+I&4294967295,T.g[3]=T.g[3]+A&4294967295}s.prototype.u=function(T,g){g===void 0&&(g=T.length);for(var y=g-this.blockSize,w=this.B,I=this.h,A=0;A<g;){if(I==0)for(;A<=y;)r(this,T,A),A+=this.blockSize;if(typeof T=="string"){for(;A<g;)if(w[I++]=T.charCodeAt(A++),I==this.blockSize){r(this,w),I=0;break}}else for(;A<g;)if(w[I++]=T[A++],I==this.blockSize){r(this,w),I=0;break}}this.h=I,this.o+=g},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var g=1;g<T.length-8;++g)T[g]=0;var y=8*this.o;for(g=T.length-8;g<T.length;++g)T[g]=y&255,y/=256;for(this.u(T),T=Array(16),g=y=0;4>g;++g)for(var w=0;32>w;w+=8)T[y++]=this.g[g]>>>w&255;return T};function i(T,g){var y=l;return Object.prototype.hasOwnProperty.call(y,T)?y[T]:y[T]=g(T)}function o(T,g){this.h=g;for(var y=[],w=!0,I=T.length-1;0<=I;I--){var A=T[I]|0;w&&A==g||(y[I]=A,w=!1)}this.g=y}var l={};function u(T){return-128<=T&&128>T?i(T,function(g){return new o([g|0],0>g?-1:0)}):new o([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return E;if(0>T)return V(d(-T));for(var g=[],y=1,w=0;T>=y;w++)g[w]=T/y|0,y*=4294967296;return new o(g,0)}function p(T,g){if(T.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(T.charAt(0)=="-")return V(p(T.substring(1),g));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=d(Math.pow(g,8)),w=E,I=0;I<T.length;I+=8){var A=Math.min(8,T.length-I),_=parseInt(T.substring(I,I+A),g);8>A?(A=d(Math.pow(g,A)),w=w.j(A).add(d(_))):(w=w.j(y),w=w.add(d(_)))}return w}var E=u(0),v=u(1),R=u(16777216);n=o.prototype,n.m=function(){if(M(this))return-V(this).m();for(var T=0,g=1,y=0;y<this.g.length;y++){var w=this.i(y);T+=(0<=w?w:4294967296+w)*g,g*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(D(this))return"0";if(M(this))return"-"+V(this).toString(T);for(var g=d(Math.pow(T,6)),y=this,w="";;){var I=ie(y,g).g;y=X(y,I.j(g));var A=((0<y.g.length?y.g[0]:y.h)>>>0).toString(T);if(y=I,D(y))return A+w;for(;6>A.length;)A="0"+A;w=A+w}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function D(T){if(T.h!=0)return!1;for(var g=0;g<T.g.length;g++)if(T.g[g]!=0)return!1;return!0}function M(T){return T.h==-1}n.l=function(T){return T=X(this,T),M(T)?-1:D(T)?0:1};function V(T){for(var g=T.g.length,y=[],w=0;w<g;w++)y[w]=~T.g[w];return new o(y,~T.h).add(v)}n.abs=function(){return M(this)?V(this):this},n.add=function(T){for(var g=Math.max(this.g.length,T.g.length),y=[],w=0,I=0;I<=g;I++){var A=w+(this.i(I)&65535)+(T.i(I)&65535),_=(A>>>16)+(this.i(I)>>>16)+(T.i(I)>>>16);w=_>>>16,A&=65535,_&=65535,y[I]=_<<16|A}return new o(y,y[y.length-1]&-2147483648?-1:0)};function X(T,g){return T.add(V(g))}n.j=function(T){if(D(this)||D(T))return E;if(M(this))return M(T)?V(this).j(V(T)):V(V(this).j(T));if(M(T))return V(this.j(V(T)));if(0>this.l(R)&&0>T.l(R))return d(this.m()*T.m());for(var g=this.g.length+T.g.length,y=[],w=0;w<2*g;w++)y[w]=0;for(w=0;w<this.g.length;w++)for(var I=0;I<T.g.length;I++){var A=this.i(w)>>>16,_=this.i(w)&65535,ot=T.i(I)>>>16,Wn=T.i(I)&65535;y[2*w+2*I]+=_*Wn,q(y,2*w+2*I),y[2*w+2*I+1]+=A*Wn,q(y,2*w+2*I+1),y[2*w+2*I+1]+=_*ot,q(y,2*w+2*I+1),y[2*w+2*I+2]+=A*ot,q(y,2*w+2*I+2)}for(w=0;w<g;w++)y[w]=y[2*w+1]<<16|y[2*w];for(w=g;w<2*g;w++)y[w]=0;return new o(y,0)};function q(T,g){for(;(T[g]&65535)!=T[g];)T[g+1]+=T[g]>>>16,T[g]&=65535,g++}function G(T,g){this.g=T,this.h=g}function ie(T,g){if(D(g))throw Error("division by zero");if(D(T))return new G(E,E);if(M(T))return g=ie(V(T),g),new G(V(g.g),V(g.h));if(M(g))return g=ie(T,V(g)),new G(V(g.g),g.h);if(30<T.g.length){if(M(T)||M(g))throw Error("slowDivide_ only works with positive integers.");for(var y=v,w=g;0>=w.l(T);)y=Ue(y),w=Ue(w);var I=ue(y,1),A=ue(w,1);for(w=ue(w,2),y=ue(y,2);!D(w);){var _=A.add(w);0>=_.l(T)&&(I=I.add(y),A=_),w=ue(w,1),y=ue(y,1)}return g=X(T,I.j(g)),new G(I,g)}for(I=E;0<=T.l(g);){for(y=Math.max(1,Math.floor(T.m()/g.m())),w=Math.ceil(Math.log(y)/Math.LN2),w=48>=w?1:Math.pow(2,w-48),A=d(y),_=A.j(g);M(_)||0<_.l(T);)y-=w,A=d(y),_=A.j(g);D(A)&&(A=v),I=I.add(A),T=X(T,_)}return new G(I,T)}n.A=function(T){return ie(this,T).h},n.and=function(T){for(var g=Math.max(this.g.length,T.g.length),y=[],w=0;w<g;w++)y[w]=this.i(w)&T.i(w);return new o(y,this.h&T.h)},n.or=function(T){for(var g=Math.max(this.g.length,T.g.length),y=[],w=0;w<g;w++)y[w]=this.i(w)|T.i(w);return new o(y,this.h|T.h)},n.xor=function(T){for(var g=Math.max(this.g.length,T.g.length),y=[],w=0;w<g;w++)y[w]=this.i(w)^T.i(w);return new o(y,this.h^T.h)};function Ue(T){for(var g=T.g.length+1,y=[],w=0;w<g;w++)y[w]=T.i(w)<<1|T.i(w-1)>>>31;return new o(y,T.h)}function ue(T,g){var y=g>>5;g%=32;for(var w=T.g.length-y,I=[],A=0;A<w;A++)I[A]=0<g?T.i(A+y)>>>g|T.i(A+y+1)<<32-g:T.i(A+y);return new o(I,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,hh=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=p,Nt=o}).apply(typeof uc<"u"?uc:typeof self<"u"?self:typeof window<"u"?window:{});var fr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var dh,hs,fh,br,va,ph,mh,gh;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,c,h){return a==Array.prototype||a==Object.prototype||(a[c]=h.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof fr=="object"&&fr];for(var c=0;c<a.length;++c){var h=a[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(a,c){if(c)e:{var h=s;a=a.split(".");for(var f=0;f<a.length-1;f++){var b=a[f];if(!(b in h))break e;h=h[b]}a=a[a.length-1],f=h[a],c=c(f),c!=f&&c!=null&&e(h,a,{configurable:!0,writable:!0,value:c})}}function i(a,c){a instanceof String&&(a+="");var h=0,f=!1,b={next:function(){if(!f&&h<a.length){var S=h++;return{value:c(S,a[S]),done:!1}}return f=!0,{done:!0,value:void 0}}};return b[Symbol.iterator]=function(){return b},b}r("Array.prototype.values",function(a){return a||function(){return i(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var c=typeof a;return c=c!="object"?c:a?Array.isArray(a)?"array":c:"null",c=="array"||c=="object"&&typeof a.length=="number"}function d(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function p(a,c,h){return a.call.apply(a.bind,arguments)}function E(a,c,h){if(!a)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var b=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(b,f),a.apply(c,b)}}return function(){return a.apply(c,arguments)}}function v(a,c,h){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:E,v.apply(null,arguments)}function R(a,c){var h=Array.prototype.slice.call(arguments,1);return function(){var f=h.slice();return f.push.apply(f,arguments),a.apply(this,f)}}function D(a,c){function h(){}h.prototype=c.prototype,a.aa=c.prototype,a.prototype=new h,a.prototype.constructor=a,a.Qb=function(f,b,S){for(var k=Array(arguments.length-2),te=2;te<arguments.length;te++)k[te-2]=arguments[te];return c.prototype[b].apply(f,k)}}function M(a){const c=a.length;if(0<c){const h=Array(c);for(let f=0;f<c;f++)h[f]=a[f];return h}return[]}function V(a,c){for(let h=1;h<arguments.length;h++){const f=arguments[h];if(u(f)){const b=a.length||0,S=f.length||0;a.length=b+S;for(let k=0;k<S;k++)a[b+k]=f[k]}else a.push(f)}}class X{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function q(a){return/^[\s\xa0]*$/.test(a)}function G(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function ie(a){return ie[" "](a),a}ie[" "]=function(){};var Ue=G().indexOf("Gecko")!=-1&&!(G().toLowerCase().indexOf("webkit")!=-1&&G().indexOf("Edge")==-1)&&!(G().indexOf("Trident")!=-1||G().indexOf("MSIE")!=-1)&&G().indexOf("Edge")==-1;function ue(a,c,h){for(const f in a)c.call(h,a[f],f,a)}function T(a,c){for(const h in a)c.call(void 0,a[h],h,a)}function g(a){const c={};for(const h in a)c[h]=a[h];return c}const y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function w(a,c){let h,f;for(let b=1;b<arguments.length;b++){f=arguments[b];for(h in f)a[h]=f[h];for(let S=0;S<y.length;S++)h=y[S],Object.prototype.hasOwnProperty.call(f,h)&&(a[h]=f[h])}}function I(a){var c=1;a=a.split(":");const h=[];for(;0<c&&a.length;)h.push(a.shift()),c--;return a.length&&h.push(a.join(":")),h}function A(a){l.setTimeout(()=>{throw a},0)}function _(){var a=Ri;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class ot{constructor(){this.h=this.g=null}add(c,h){const f=Wn.get();f.set(c,h),this.h?this.h.next=f:this.g=f,this.h=f}}var Wn=new X(()=>new tf,a=>a.reset());class tf{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Gn,Kn=!1,Ri=new ot,Oo=()=>{const a=l.Promise.resolve(void 0);Gn=()=>{a.then(nf)}};var nf=()=>{for(var a;a=_();){try{a.h.call(a.g)}catch(h){A(h)}var c=Wn;c.j(a),100>c.h&&(c.h++,a.next=c.g,c.g=a)}Kn=!1};function Et(){this.s=this.s,this.C=this.C}Et.prototype.s=!1,Et.prototype.ma=function(){this.s||(this.s=!0,this.N())},Et.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function be(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}be.prototype.h=function(){this.defaultPrevented=!0};var sf=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return a})();function Qn(a,c){if(be.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var h=this.type=a.type,f=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget){if(Ue){e:{try{ie(c.nodeName);var b=!0;break e}catch{}b=!1}b||(c=null)}}else h=="mouseover"?c=a.fromElement:h=="mouseout"&&(c=a.toElement);this.relatedTarget=c,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:rf[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Qn.aa.h.call(this)}}D(Qn,be);var rf={2:"touch",3:"pen",4:"mouse"};Qn.prototype.h=function(){Qn.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Gs="closure_listenable_"+(1e6*Math.random()|0),af=0;function of(a,c,h,f,b){this.listener=a,this.proxy=null,this.src=c,this.type=h,this.capture=!!f,this.ha=b,this.key=++af,this.da=this.fa=!1}function Ks(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Qs(a){this.src=a,this.g={},this.h=0}Qs.prototype.add=function(a,c,h,f,b){var S=a.toString();a=this.g[S],a||(a=this.g[S]=[],this.h++);var k=Ci(a,c,f,b);return-1<k?(c=a[k],h||(c.fa=!1)):(c=new of(c,this.src,S,!!f,b),c.fa=h,a.push(c)),c};function Pi(a,c){var h=c.type;if(h in a.g){var f=a.g[h],b=Array.prototype.indexOf.call(f,c,void 0),S;(S=0<=b)&&Array.prototype.splice.call(f,b,1),S&&(Ks(c),a.g[h].length==0&&(delete a.g[h],a.h--))}}function Ci(a,c,h,f){for(var b=0;b<a.length;++b){var S=a[b];if(!S.da&&S.listener==c&&S.capture==!!h&&S.ha==f)return b}return-1}var ki="closure_lm_"+(1e6*Math.random()|0),Di={};function Mo(a,c,h,f,b){if(Array.isArray(c)){for(var S=0;S<c.length;S++)Mo(a,c[S],h,f,b);return null}return h=Fo(h),a&&a[Gs]?a.K(c,h,d(f)?!!f.capture:!1,b):lf(a,c,h,!1,f,b)}function lf(a,c,h,f,b,S){if(!c)throw Error("Invalid event type");var k=d(b)?!!b.capture:!!b,te=Ni(a);if(te||(a[ki]=te=new Qs(a)),h=te.add(c,h,f,k,S),h.proxy)return h;if(f=cf(),h.proxy=f,f.src=a,f.listener=h,a.addEventListener)sf||(b=k),b===void 0&&(b=!1),a.addEventListener(c.toString(),f,b);else if(a.attachEvent)a.attachEvent(xo(c.toString()),f);else if(a.addListener&&a.removeListener)a.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return h}function cf(){function a(h){return c.call(a.src,a.listener,h)}const c=uf;return a}function Lo(a,c,h,f,b){if(Array.isArray(c))for(var S=0;S<c.length;S++)Lo(a,c[S],h,f,b);else f=d(f)?!!f.capture:!!f,h=Fo(h),a&&a[Gs]?(a=a.i,c=String(c).toString(),c in a.g&&(S=a.g[c],h=Ci(S,h,f,b),-1<h&&(Ks(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete a.g[c],a.h--)))):a&&(a=Ni(a))&&(c=a.g[c.toString()],a=-1,c&&(a=Ci(c,h,f,b)),(h=-1<a?c[a]:null)&&Vi(h))}function Vi(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[Gs])Pi(c.i,a);else{var h=a.type,f=a.proxy;c.removeEventListener?c.removeEventListener(h,f,a.capture):c.detachEvent?c.detachEvent(xo(h),f):c.addListener&&c.removeListener&&c.removeListener(f),(h=Ni(c))?(Pi(h,a),h.h==0&&(h.src=null,c[ki]=null)):Ks(a)}}}function xo(a){return a in Di?Di[a]:Di[a]="on"+a}function uf(a,c){if(a.da)a=!0;else{c=new Qn(c,this);var h=a.listener,f=a.ha||a.src;a.fa&&Vi(a),a=h.call(f,c)}return a}function Ni(a){return a=a[ki],a instanceof Qs?a:null}var Oi="__closure_events_fn_"+(1e9*Math.random()>>>0);function Fo(a){return typeof a=="function"?a:(a[Oi]||(a[Oi]=function(c){return a.handleEvent(c)}),a[Oi])}function Ae(){Et.call(this),this.i=new Qs(this),this.M=this,this.F=null}D(Ae,Et),Ae.prototype[Gs]=!0,Ae.prototype.removeEventListener=function(a,c,h,f){Lo(this,a,c,h,f)};function Ve(a,c){var h,f=a.F;if(f)for(h=[];f;f=f.F)h.push(f);if(a=a.M,f=c.type||c,typeof c=="string")c=new be(c,a);else if(c instanceof be)c.target=c.target||a;else{var b=c;c=new be(f,a),w(c,b)}if(b=!0,h)for(var S=h.length-1;0<=S;S--){var k=c.g=h[S];b=Js(k,f,!0,c)&&b}if(k=c.g=a,b=Js(k,f,!0,c)&&b,b=Js(k,f,!1,c)&&b,h)for(S=0;S<h.length;S++)k=c.g=h[S],b=Js(k,f,!1,c)&&b}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var a=this.i,c;for(c in a.g){for(var h=a.g[c],f=0;f<h.length;f++)Ks(h[f]);delete a.g[c],a.h--}}this.F=null},Ae.prototype.K=function(a,c,h,f){return this.i.add(String(a),c,!1,h,f)},Ae.prototype.L=function(a,c,h,f){return this.i.add(String(a),c,!0,h,f)};function Js(a,c,h,f){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();for(var b=!0,S=0;S<c.length;++S){var k=c[S];if(k&&!k.da&&k.capture==h){var te=k.listener,Ee=k.ha||k.src;k.fa&&Pi(a.i,k),b=te.call(Ee,f)!==!1&&b}}return b&&!f.defaultPrevented}function $o(a,c,h){if(typeof a=="function")h&&(a=v(a,h));else if(a&&typeof a.handleEvent=="function")a=v(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(a,c||0)}function Uo(a){a.g=$o(()=>{a.g=null,a.i&&(a.i=!1,Uo(a))},a.l);const c=a.h;a.h=null,a.m.apply(null,c)}class hf extends Et{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Uo(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Jn(a){Et.call(this),this.h=a,this.g={}}D(Jn,Et);var jo=[];function zo(a){ue(a.g,function(c,h){this.g.hasOwnProperty(h)&&Vi(c)},a),a.g={}}Jn.prototype.N=function(){Jn.aa.N.call(this),zo(this)},Jn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Mi=l.JSON.stringify,df=l.JSON.parse,ff=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function Li(){}Li.prototype.h=null;function Bo(a){return a.h||(a.h=a.i())}function qo(){}var Xn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function xi(){be.call(this,"d")}D(xi,be);function Fi(){be.call(this,"c")}D(Fi,be);var Ht={},Ho=null;function Xs(){return Ho=Ho||new Ae}Ht.La="serverreachability";function Wo(a){be.call(this,Ht.La,a)}D(Wo,be);function Yn(a){const c=Xs();Ve(c,new Wo(c))}Ht.STAT_EVENT="statevent";function Go(a,c){be.call(this,Ht.STAT_EVENT,a),this.stat=c}D(Go,be);function Ne(a){const c=Xs();Ve(c,new Go(c,a))}Ht.Ma="timingevent";function Ko(a,c){be.call(this,Ht.Ma,a),this.size=c}D(Ko,be);function Zn(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},c)}function es(){this.g=!0}es.prototype.xa=function(){this.g=!1};function pf(a,c,h,f,b,S){a.info(function(){if(a.g)if(S)for(var k="",te=S.split("&"),Ee=0;Ee<te.length;Ee++){var Y=te[Ee].split("=");if(1<Y.length){var Se=Y[0];Y=Y[1];var Re=Se.split("_");k=2<=Re.length&&Re[1]=="type"?k+(Se+"="+Y+"&"):k+(Se+"=redacted&")}}else k=null;else k=S;return"XMLHTTP REQ ("+f+") [attempt "+b+"]: "+c+`
`+h+`
`+k})}function mf(a,c,h,f,b,S,k){a.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+b+"]: "+c+`
`+h+`
`+S+" "+k})}function fn(a,c,h,f){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+_f(a,h)+(f?" "+f:"")})}function gf(a,c){a.info(function(){return"TIMEOUT: "+c})}es.prototype.info=function(){};function _f(a,c){if(!a.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(a=0;a<h.length;a++)if(Array.isArray(h[a])){var f=h[a];if(!(2>f.length)){var b=f[1];if(Array.isArray(b)&&!(1>b.length)){var S=b[0];if(S!="noop"&&S!="stop"&&S!="close")for(var k=1;k<b.length;k++)b[k]=""}}}}return Mi(h)}catch{return c}}var Ys={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Qo={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},$i;function Zs(){}D(Zs,Li),Zs.prototype.g=function(){return new XMLHttpRequest},Zs.prototype.i=function(){return{}},$i=new Zs;function wt(a,c,h,f){this.j=a,this.i=c,this.l=h,this.R=f||1,this.U=new Jn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Jo}function Jo(){this.i=null,this.g="",this.h=!1}var Xo={},Ui={};function ji(a,c,h){a.L=1,a.v=sr(lt(c)),a.m=h,a.P=!0,Yo(a,null)}function Yo(a,c){a.F=Date.now(),er(a),a.A=lt(a.v);var h=a.A,f=a.R;Array.isArray(f)||(f=[String(f)]),dl(h.i,"t",f),a.C=0,h=a.j.J,a.h=new Jo,a.g=kl(a.j,h?c:null,!a.m),0<a.O&&(a.M=new hf(v(a.Y,a,a.g),a.O)),c=a.U,h=a.g,f=a.ca;var b="readystatechange";Array.isArray(b)||(b&&(jo[0]=b.toString()),b=jo);for(var S=0;S<b.length;S++){var k=Mo(h,b[S],f||c.handleEvent,!1,c.h||c);if(!k)break;c.g[k.key]=k}c=a.H?g(a.H):{},a.m?(a.u||(a.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,c)):(a.u="GET",a.g.ea(a.A,a.u,null,c)),Yn(),pf(a.i,a.u,a.A,a.l,a.R,a.m)}wt.prototype.ca=function(a){a=a.target;const c=this.M;c&&ct(a)==3?c.j():this.Y(a)},wt.prototype.Y=function(a){try{if(a==this.g)e:{const Re=ct(this.g);var c=this.g.Ba();const gn=this.g.Z();if(!(3>Re)&&(Re!=3||this.g&&(this.h.h||this.g.oa()||yl(this.g)))){this.J||Re!=4||c==7||(c==8||0>=gn?Yn(3):Yn(2)),zi(this);var h=this.g.Z();this.X=h;t:if(Zo(this)){var f=yl(this.g);a="";var b=f.length,S=ct(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Wt(this),ts(this);var k="";break t}this.h.i=new l.TextDecoder}for(c=0;c<b;c++)this.h.h=!0,a+=this.h.i.decode(f[c],{stream:!(S&&c==b-1)});f.length=0,this.h.g+=a,this.C=0,k=this.h.g}else k=this.g.oa();if(this.o=h==200,mf(this.i,this.u,this.A,this.l,this.R,Re,h),this.o){if(this.T&&!this.K){t:{if(this.g){var te,Ee=this.g;if((te=Ee.g?Ee.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!q(te)){var Y=te;break t}}Y=null}if(h=Y)fn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Bi(this,h);else{this.o=!1,this.s=3,Ne(12),Wt(this),ts(this);break e}}if(this.P){h=!0;let qe;for(;!this.J&&this.C<k.length;)if(qe=vf(this,k),qe==Ui){Re==4&&(this.s=4,Ne(14),h=!1),fn(this.i,this.l,null,"[Incomplete Response]");break}else if(qe==Xo){this.s=4,Ne(15),fn(this.i,this.l,k,"[Invalid Chunk]"),h=!1;break}else fn(this.i,this.l,qe,null),Bi(this,qe);if(Zo(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Re!=4||k.length!=0||this.h.h||(this.s=1,Ne(16),h=!1),this.o=this.o&&h,!h)fn(this.i,this.l,k,"[Invalid Chunked Response]"),Wt(this),ts(this);else if(0<k.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+k.length),Qi(Se),Se.M=!0,Ne(11))}}else fn(this.i,this.l,k,null),Bi(this,k);Re==4&&Wt(this),this.o&&!this.J&&(Re==4?Sl(this.j,this):(this.o=!1,er(this)))}else Mf(this.g),h==400&&0<k.indexOf("Unknown SID")?(this.s=3,Ne(12)):(this.s=0,Ne(13)),Wt(this),ts(this)}}}catch{}finally{}};function Zo(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function vf(a,c){var h=a.C,f=c.indexOf(`
`,h);return f==-1?Ui:(h=Number(c.substring(h,f)),isNaN(h)?Xo:(f+=1,f+h>c.length?Ui:(c=c.slice(f,f+h),a.C=f+h,c)))}wt.prototype.cancel=function(){this.J=!0,Wt(this)};function er(a){a.S=Date.now()+a.I,el(a,a.I)}function el(a,c){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Zn(v(a.ba,a),c)}function zi(a){a.B&&(l.clearTimeout(a.B),a.B=null)}wt.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(gf(this.i,this.A),this.L!=2&&(Yn(),Ne(17)),Wt(this),this.s=2,ts(this)):el(this,this.S-a)};function ts(a){a.j.G==0||a.J||Sl(a.j,a)}function Wt(a){zi(a);var c=a.M;c&&typeof c.ma=="function"&&c.ma(),a.M=null,zo(a.U),a.g&&(c=a.g,a.g=null,c.abort(),c.ma())}function Bi(a,c){try{var h=a.j;if(h.G!=0&&(h.g==a||qi(h.h,a))){if(!a.K&&qi(h.h,a)&&h.G==3){try{var f=h.Da.g.parse(c)}catch{f=null}if(Array.isArray(f)&&f.length==3){var b=f;if(b[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<a.F)cr(h),or(h);else break e;Ki(h),Ne(18)}}else h.za=b[1],0<h.za-h.T&&37500>b[2]&&h.F&&h.v==0&&!h.C&&(h.C=Zn(v(h.Za,h),6e3));if(1>=sl(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Kt(h,11)}else if((a.K||h.g==a)&&cr(h),!q(c))for(b=h.Da.g.parse(c),c=0;c<b.length;c++){let Y=b[c];if(h.T=Y[0],Y=Y[1],h.G==2)if(Y[0]=="c"){h.K=Y[1],h.ia=Y[2];const Se=Y[3];Se!=null&&(h.la=Se,h.j.info("VER="+h.la));const Re=Y[4];Re!=null&&(h.Aa=Re,h.j.info("SVER="+h.Aa));const gn=Y[5];gn!=null&&typeof gn=="number"&&0<gn&&(f=1.5*gn,h.L=f,h.j.info("backChannelRequestTimeoutMs_="+f)),f=h;const qe=a.g;if(qe){const hr=qe.g?qe.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(hr){var S=f.h;S.g||hr.indexOf("spdy")==-1&&hr.indexOf("quic")==-1&&hr.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(Hi(S,S.h),S.h=null))}if(f.D){const Ji=qe.g?qe.g.getResponseHeader("X-HTTP-Session-Id"):null;Ji&&(f.ya=Ji,se(f.I,f.D,Ji))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-a.F,h.j.info("Handshake RTT: "+h.R+"ms")),f=h;var k=a;if(f.qa=Cl(f,f.J?f.ia:null,f.W),k.K){rl(f.h,k);var te=k,Ee=f.L;Ee&&(te.I=Ee),te.B&&(zi(te),er(te)),f.g=k}else bl(f);0<h.i.length&&lr(h)}else Y[0]!="stop"&&Y[0]!="close"||Kt(h,7);else h.G==3&&(Y[0]=="stop"||Y[0]=="close"?Y[0]=="stop"?Kt(h,7):Gi(h):Y[0]!="noop"&&h.l&&h.l.ta(Y),h.v=0)}}Yn(4)}catch{}}var yf=class{constructor(a,c){this.g=a,this.map=c}};function tl(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function nl(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function sl(a){return a.h?1:a.g?a.g.size:0}function qi(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function Hi(a,c){a.g?a.g.add(c):a.h=c}function rl(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}tl.prototype.cancel=function(){if(this.i=il(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function il(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let c=a.i;for(const h of a.g.values())c=c.concat(h.D);return c}return M(a.i)}function Ef(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var c=[],h=a.length,f=0;f<h;f++)c.push(a[f]);return c}c=[],h=0;for(f in a)c[h++]=a[f];return c}function wf(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var c=[];a=a.length;for(var h=0;h<a;h++)c.push(h);return c}c=[],h=0;for(const f in a)c[h++]=f;return c}}}function al(a,c){if(a.forEach&&typeof a.forEach=="function")a.forEach(c,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,c,void 0);else for(var h=wf(a),f=Ef(a),b=f.length,S=0;S<b;S++)c.call(void 0,f[S],h&&h[S],a)}var ol=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Tf(a,c){if(a){a=a.split("&");for(var h=0;h<a.length;h++){var f=a[h].indexOf("="),b=null;if(0<=f){var S=a[h].substring(0,f);b=a[h].substring(f+1)}else S=a[h];c(S,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function Gt(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Gt){this.h=a.h,tr(this,a.j),this.o=a.o,this.g=a.g,nr(this,a.s),this.l=a.l;var c=a.i,h=new rs;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),ll(this,h),this.m=a.m}else a&&(c=String(a).match(ol))?(this.h=!1,tr(this,c[1]||"",!0),this.o=ns(c[2]||""),this.g=ns(c[3]||"",!0),nr(this,c[4]),this.l=ns(c[5]||"",!0),ll(this,c[6]||"",!0),this.m=ns(c[7]||"")):(this.h=!1,this.i=new rs(null,this.h))}Gt.prototype.toString=function(){var a=[],c=this.j;c&&a.push(ss(c,cl,!0),":");var h=this.g;return(h||c=="file")&&(a.push("//"),(c=this.o)&&a.push(ss(c,cl,!0),"@"),a.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&a.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(ss(h,h.charAt(0)=="/"?Af:bf,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",ss(h,Rf)),a.join("")};function lt(a){return new Gt(a)}function tr(a,c,h){a.j=h?ns(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function nr(a,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);a.s=c}else a.s=null}function ll(a,c,h){c instanceof rs?(a.i=c,Pf(a.i,a.h)):(h||(c=ss(c,Sf)),a.i=new rs(c,a.h))}function se(a,c,h){a.i.set(c,h)}function sr(a){return se(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function ns(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function ss(a,c,h){return typeof a=="string"?(a=encodeURI(a).replace(c,If),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function If(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var cl=/[#\/\?@]/g,bf=/[#\?:]/g,Af=/[#\?]/g,Sf=/[#\?@]/g,Rf=/#/g;function rs(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function Tt(a){a.g||(a.g=new Map,a.h=0,a.i&&Tf(a.i,function(c,h){a.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=rs.prototype,n.add=function(a,c){Tt(this),this.i=null,a=pn(this,a);var h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(c),this.h+=1,this};function ul(a,c){Tt(a),c=pn(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function hl(a,c){return Tt(a),c=pn(a,c),a.g.has(c)}n.forEach=function(a,c){Tt(this),this.g.forEach(function(h,f){h.forEach(function(b){a.call(c,b,f,this)},this)},this)},n.na=function(){Tt(this);const a=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let f=0;f<c.length;f++){const b=a[f];for(let S=0;S<b.length;S++)h.push(c[f])}return h},n.V=function(a){Tt(this);let c=[];if(typeof a=="string")hl(this,a)&&(c=c.concat(this.g.get(pn(this,a))));else{a=Array.from(this.g.values());for(let h=0;h<a.length;h++)c=c.concat(a[h])}return c},n.set=function(a,c){return Tt(this),this.i=null,a=pn(this,a),hl(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},n.get=function(a,c){return a?(a=this.V(a),0<a.length?String(a[0]):c):c};function dl(a,c,h){ul(a,c),0<h.length&&(a.i=null,a.g.set(pn(a,c),M(h)),a.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var f=c[h];const S=encodeURIComponent(String(f)),k=this.V(f);for(f=0;f<k.length;f++){var b=S;k[f]!==""&&(b+="="+encodeURIComponent(String(k[f]))),a.push(b)}}return this.i=a.join("&")};function pn(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function Pf(a,c){c&&!a.j&&(Tt(a),a.i=null,a.g.forEach(function(h,f){var b=f.toLowerCase();f!=b&&(ul(this,f),dl(this,b,h))},a)),a.j=c}function Cf(a,c){const h=new es;if(l.Image){const f=new Image;f.onload=R(It,h,"TestLoadImage: loaded",!0,c,f),f.onerror=R(It,h,"TestLoadImage: error",!1,c,f),f.onabort=R(It,h,"TestLoadImage: abort",!1,c,f),f.ontimeout=R(It,h,"TestLoadImage: timeout",!1,c,f),l.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=a}else c(!1)}function kf(a,c){const h=new es,f=new AbortController,b=setTimeout(()=>{f.abort(),It(h,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:f.signal}).then(S=>{clearTimeout(b),S.ok?It(h,"TestPingServer: ok",!0,c):It(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(b),It(h,"TestPingServer: error",!1,c)})}function It(a,c,h,f,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),f(h)}catch{}}function Df(){this.g=new ff}function Vf(a,c,h){const f=h||"";try{al(a,function(b,S){let k=b;d(b)&&(k=Mi(b)),c.push(f+S+"="+encodeURIComponent(k))})}catch(b){throw c.push(f+"type="+encodeURIComponent("_badmap")),b}}function rr(a){this.l=a.Ub||null,this.j=a.eb||!1}D(rr,Li),rr.prototype.g=function(){return new ir(this.l,this.j)},rr.prototype.i=(function(a){return function(){return a}})({});function ir(a,c){Ae.call(this),this.D=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}D(ir,Ae),n=ir.prototype,n.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=c,this.readyState=1,as(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(c.body=a),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,is(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,as(this)),this.g&&(this.readyState=3,as(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;fl(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function fl(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?is(this):as(this),this.readyState==3&&fl(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,is(this))},n.Qa=function(a){this.g&&(this.response=a,is(this))},n.ga=function(){this.g&&is(this)};function is(a){a.readyState=4,a.l=null,a.j=null,a.v=null,as(a)}n.setRequestHeader=function(a,c){this.u.append(a,c)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=c.next();return a.join(`\r
`)};function as(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ir.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function pl(a){let c="";return ue(a,function(h,f){c+=f,c+=":",c+=h,c+=`\r
`}),c}function Wi(a,c,h){e:{for(f in h){var f=!1;break e}f=!0}f||(h=pl(h),typeof a=="string"?h!=null&&encodeURIComponent(String(h)):se(a,c,h))}function le(a){Ae.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}D(le,Ae);var Nf=/^https?$/i,Of=["POST","PUT"];n=le.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,c,h,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():$i.g(),this.v=this.o?Bo(this.o):Bo($i),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(S){ml(this,S);return}if(a=h||"",h=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var b in f)h.set(b,f[b]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(const S of f.keys())h.set(S,f.get(S));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),b=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Of,c,void 0))||f||b||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[S,k]of h)this.g.setRequestHeader(S,k);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{vl(this),this.u=!0,this.g.send(a),this.u=!1}catch(S){ml(this,S)}};function ml(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.m=5,gl(a),ar(a)}function gl(a){a.A||(a.A=!0,Ve(a,"complete"),Ve(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ve(this,"complete"),Ve(this,"abort"),ar(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ar(this,!0)),le.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?_l(this):this.bb())},n.bb=function(){_l(this)};function _l(a){if(a.h&&typeof o<"u"&&(!a.v[1]||ct(a)!=4||a.Z()!=2)){if(a.u&&ct(a)==4)$o(a.Ea,0,a);else if(Ve(a,"readystatechange"),ct(a)==4){a.h=!1;try{const k=a.Z();e:switch(k){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var f;if(f=k===0){var b=String(a.D).match(ol)[1]||null;!b&&l.self&&l.self.location&&(b=l.self.location.protocol.slice(0,-1)),f=!Nf.test(b?b.toLowerCase():"")}h=f}if(h)Ve(a,"complete"),Ve(a,"success");else{a.m=6;try{var S=2<ct(a)?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.Z()+"]",gl(a)}}finally{ar(a)}}}}function ar(a,c){if(a.g){vl(a);const h=a.g,f=a.v[0]?()=>{}:null;a.g=null,a.v=null,c||Ve(a,"ready");try{h.onreadystatechange=f}catch{}}}function vl(a){a.I&&(l.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function ct(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<ct(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),df(c)}};function yl(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Mf(a){const c={};a=(a.g&&2<=ct(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<a.length;f++){if(q(a[f]))continue;var h=I(a[f]);const b=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const S=c[b]||[];c[b]=S,S.push(h)}T(c,function(f){return f.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function os(a,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||c}function El(a){this.Aa=0,this.i=[],this.j=new es,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=os("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=os("baseRetryDelayMs",5e3,a),this.cb=os("retryDelaySeedMs",1e4,a),this.Wa=os("forwardChannelMaxRetries",2,a),this.wa=os("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new tl(a&&a.concurrentRequestLimit),this.Da=new Df,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=El.prototype,n.la=8,n.G=1,n.connect=function(a,c,h,f){Ne(0),this.W=a,this.H=c||{},h&&f!==void 0&&(this.H.OSID=h,this.H.OAID=f),this.F=this.X,this.I=Cl(this,null,this.W),lr(this)};function Gi(a){if(wl(a),a.G==3){var c=a.U++,h=lt(a.I);if(se(h,"SID",a.K),se(h,"RID",c),se(h,"TYPE","terminate"),ls(a,h),c=new wt(a,a.j,c),c.L=2,c.v=sr(lt(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=kl(c.j,null),c.g.ea(c.v)),c.F=Date.now(),er(c)}Pl(a)}function or(a){a.g&&(Qi(a),a.g.cancel(),a.g=null)}function wl(a){or(a),a.u&&(l.clearTimeout(a.u),a.u=null),cr(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function lr(a){if(!nl(a.h)&&!a.s){a.s=!0;var c=a.Ga;Gn||Oo(),Kn||(Gn(),Kn=!0),Ri.add(c,a),a.B=0}}function Lf(a,c){return sl(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=c.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Zn(v(a.Ga,a,c),Rl(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const b=new wt(this,this.j,a);let S=this.o;if(this.S&&(S?(S=g(S),w(S,this.S)):S=this.S),this.m!==null||this.O||(b.H=S,S=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var f=this.i[h];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(c+=f,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=Il(this,b,c),h=lt(this.I),se(h,"RID",a),se(h,"CVER",22),this.D&&se(h,"X-HTTP-Session-Id",this.D),ls(this,h),S&&(this.O?c="headers="+encodeURIComponent(String(pl(S)))+"&"+c:this.m&&Wi(h,this.m,S)),Hi(this.h,b),this.Ua&&se(h,"TYPE","init"),this.P?(se(h,"$req",c),se(h,"SID","null"),b.T=!0,ji(b,h,null)):ji(b,h,c),this.G=2}}else this.G==3&&(a?Tl(this,a):this.i.length==0||nl(this.h)||Tl(this))};function Tl(a,c){var h;c?h=c.l:h=a.U++;const f=lt(a.I);se(f,"SID",a.K),se(f,"RID",h),se(f,"AID",a.T),ls(a,f),a.m&&a.o&&Wi(f,a.m,a.o),h=new wt(a,a.j,h,a.B+1),a.m===null&&(h.H=a.o),c&&(a.i=c.D.concat(a.i)),c=Il(a,h,1e3),h.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Hi(a.h,h),ji(h,f,c)}function ls(a,c){a.H&&ue(a.H,function(h,f){se(c,f,h)}),a.l&&al({},function(h,f){se(c,f,h)})}function Il(a,c,h){h=Math.min(a.i.length,h);var f=a.l?v(a.l.Na,a.l,a):null;e:{var b=a.i;let S=-1;for(;;){const k=["count="+h];S==-1?0<h?(S=b[0].g,k.push("ofs="+S)):S=0:k.push("ofs="+S);let te=!0;for(let Ee=0;Ee<h;Ee++){let Y=b[Ee].g;const Se=b[Ee].map;if(Y-=S,0>Y)S=Math.max(0,b[Ee].g-100),te=!1;else try{Vf(Se,k,"req"+Y+"_")}catch{f&&f(Se)}}if(te){f=k.join("&");break e}}}return a=a.i.splice(0,h),c.D=a,f}function bl(a){if(!a.g&&!a.u){a.Y=1;var c=a.Fa;Gn||Oo(),Kn||(Gn(),Kn=!0),Ri.add(c,a),a.v=0}}function Ki(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Zn(v(a.Fa,a),Rl(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Al(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Zn(v(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ne(10),or(this),Al(this))};function Qi(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Al(a){a.g=new wt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var c=lt(a.qa);se(c,"RID","rpc"),se(c,"SID",a.K),se(c,"AID",a.T),se(c,"CI",a.F?"0":"1"),!a.F&&a.ja&&se(c,"TO",a.ja),se(c,"TYPE","xmlhttp"),ls(a,c),a.m&&a.o&&Wi(c,a.m,a.o),a.L&&(a.g.I=a.L);var h=a.g;a=a.ia,h.L=1,h.v=sr(lt(c)),h.m=null,h.P=!0,Yo(h,a)}n.Za=function(){this.C!=null&&(this.C=null,or(this),Ki(this),Ne(19))};function cr(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function Sl(a,c){var h=null;if(a.g==c){cr(a),Qi(a),a.g=null;var f=2}else if(qi(a.h,c))h=c.D,rl(a.h,c),f=1;else return;if(a.G!=0){if(c.o)if(f==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var b=a.B;f=Xs(),Ve(f,new Ko(f,h)),lr(a)}else bl(a);else if(b=c.s,b==3||b==0&&0<c.X||!(f==1&&Lf(a,c)||f==2&&Ki(a)))switch(h&&0<h.length&&(c=a.h,c.i=c.i.concat(h)),b){case 1:Kt(a,5);break;case 4:Kt(a,10);break;case 3:Kt(a,6);break;default:Kt(a,2)}}}function Rl(a,c){let h=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(h*=2),h*c}function Kt(a,c){if(a.j.info("Error code "+c),c==2){var h=v(a.fb,a),f=a.Xa;const b=!f;f=new Gt(f||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||tr(f,"https"),sr(f),b?Cf(f.toString(),h):kf(f.toString(),h)}else Ne(2);a.G=0,a.l&&a.l.sa(c),Pl(a),wl(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Ne(2)):(this.j.info("Failed to ping google.com"),Ne(1))};function Pl(a){if(a.G=0,a.ka=[],a.l){const c=il(a.h);(c.length!=0||a.i.length!=0)&&(V(a.ka,c),V(a.ka,a.i),a.h.i.length=0,M(a.i),a.i.length=0),a.l.ra()}}function Cl(a,c,h){var f=h instanceof Gt?lt(h):new Gt(h);if(f.g!="")c&&(f.g=c+"."+f.g),nr(f,f.s);else{var b=l.location;f=b.protocol,c=c?c+"."+b.hostname:b.hostname,b=+b.port;var S=new Gt(null);f&&tr(S,f),c&&(S.g=c),b&&nr(S,b),h&&(S.l=h),f=S}return h=a.D,c=a.ya,h&&c&&se(f,h,c),se(f,"VER",a.la),ls(a,f),f}function kl(a,c,h){if(c&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Ca&&!a.pa?new le(new rr({eb:h})):new le(a.pa),c.Ha(a.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Dl(){}n=Dl.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function ur(){}ur.prototype.g=function(a,c){return new Le(a,c)};function Le(a,c){Ae.call(this),this.g=new El(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(a?a["X-WebChannel-Client-Profile"]=c.va:a={"X-WebChannel-Client-Profile":c.va}),this.g.S=a,(a=c&&c.Sb)&&!q(a)&&(this.g.m=a),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!q(c)&&(this.g.D=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new mn(this)}D(Le,Ae),Le.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Le.prototype.close=function(){Gi(this.g)},Le.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.u&&(h={},h.__data__=Mi(a),a=h);c.i.push(new yf(c.Ya++,a)),c.G==3&&lr(c)},Le.prototype.N=function(){this.g.l=null,delete this.j,Gi(this.g),delete this.g,Le.aa.N.call(this)};function Vl(a){xi.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){e:{for(const h in c){a=h;break e}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}D(Vl,xi);function Nl(){Fi.call(this),this.status=1}D(Nl,Fi);function mn(a){this.g=a}D(mn,Dl),mn.prototype.ua=function(){Ve(this.g,"a")},mn.prototype.ta=function(a){Ve(this.g,new Vl(a))},mn.prototype.sa=function(a){Ve(this.g,new Nl)},mn.prototype.ra=function(){Ve(this.g,"b")},ur.prototype.createWebChannel=ur.prototype.g,Le.prototype.send=Le.prototype.o,Le.prototype.open=Le.prototype.m,Le.prototype.close=Le.prototype.close,gh=function(){return new ur},mh=function(){return Xs()},ph=Ht,va={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ys.NO_ERROR=0,Ys.TIMEOUT=8,Ys.HTTP_ERROR=6,br=Ys,Qo.COMPLETE="complete",fh=Qo,qo.EventType=Xn,Xn.OPEN="a",Xn.CLOSE="b",Xn.ERROR="c",Xn.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,hs=qo,le.prototype.listenOnce=le.prototype.L,le.prototype.getLastError=le.prototype.Ka,le.prototype.getLastErrorCode=le.prototype.Ba,le.prototype.getStatus=le.prototype.Z,le.prototype.getResponseJson=le.prototype.Oa,le.prototype.getResponseText=le.prototype.oa,le.prototype.send=le.prototype.ea,le.prototype.setWithCredentials=le.prototype.Ha,dh=le}).apply(typeof fr<"u"?fr:typeof self<"u"?self:typeof window<"u"?window:{});const hc="@firebase/firestore",dc="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ce{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ce.UNAUTHENTICATED=new Ce(null),Ce.GOOGLE_CREDENTIALS=new Ce("google-credentials-uid"),Ce.FIRST_PARTY=new Ce("first-party-uid"),Ce.MOCK_USER=new Ce("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Un="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rn=new Oa("@firebase/firestore");function yn(){return rn.logLevel}function N(n,...e){if(rn.logLevel<=K.DEBUG){const t=e.map(Wa);rn.debug(`Firestore (${Un}): ${n}`,...t)}}function gt(n,...e){if(rn.logLevel<=K.ERROR){const t=e.map(Wa);rn.error(`Firestore (${Un}): ${n}`,...t)}}function Mt(n,...e){if(rn.logLevel<=K.WARN){const t=e.map(Wa);rn.warn(`Firestore (${Un}): ${n}`,...t)}}function Wa(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,_h(n,s,t)}function _h(n,e,t){let s=`FIRESTORE (${Un}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw gt(s),new Error(s)}function ee(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||_h(e,r,s)}function j(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class L extends vt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class z_{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ce.UNAUTHENTICATED)))}shutdown(){}}class B_{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class q_{constructor(e){this.t=e,this.currentUser=Ce.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let i=new Ot;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ot,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{N("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(N("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ot)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(N("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ee(typeof s.accessToken=="string",31837,{l:s}),new vh(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{h:e}),new Ce(e)}}class H_{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Ce.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class W_{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new H_(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ce.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class fc{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class G_{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,xe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ee(this.o===void 0,3512);const s=i=>{i.error!=null&&N("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,N("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{N("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):N("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new fc(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new fc(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K_(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yh(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ga{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=K_(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}}function W(n,e){return n<e?-1:n>e?1:0}function ya(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return W(s,r);{const i=yh(),o=Q_(i.encode(pc(n,t)),i.encode(pc(e,t)));return o!==0?o:W(s,r)}}t+=s>65535?2:1}return W(n.length,e.length)}function pc(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Q_(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return W(n[t],e[t]);return W(n.length,e.length)}function kn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mc="__name__";class Je{constructor(e,t,s){t===void 0?t=0:t>e.length&&$(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&$(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return Je.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Je?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let r=0;r<s;r++){const i=Je.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return W(e.length,t.length)}static compareSegments(e,t){const s=Je.isNumericId(e),r=Je.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?Je.extractNumericId(e).compare(Je.extractNumericId(t)):ya(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Nt.fromString(e.substring(4,e.length-2))}}class ae extends Je{construct(e,t,s){return new ae(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new L(C.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new ae(t)}static emptyPath(){return new ae([])}}const J_=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Te extends Je{construct(e,t,s){return new Te(e,t,s)}static isValidIdentifier(e){return J_.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Te.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===mc}static keyField(){return new Te([mc])}static fromServerFormat(e){const t=[];let s="",r=0;const i=()=>{if(s.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new L(C.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(s+=l,r++):(i(),r++)}if(i(),o)throw new L(C.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Te(t)}static emptyPath(){return new Te([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x{constructor(e){this.path=e}static fromPath(e){return new x(ae.fromString(e))}static fromName(e){return new x(ae.fromString(e).popFirst(5))}static empty(){return new x(ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new x(new ae(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X_(n,e,t){if(!t)throw new L(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Y_(n,e,t,s){if(e===!0&&s===!0)throw new L(C.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function gc(n){if(!x.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Eh(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ka(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":$(12329,{type:typeof n})}function Dn(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Ka(n);throw new L(C.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pe(n,e){const t={typeString:n};return e&&(t.value=e),t}function zs(n,e){if(!Eh(n))throw new L(C.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new L(C.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _c=-62135596800,vc=1e6;class re{static now(){return re.fromMillis(Date.now())}static fromDate(e){return re.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*vc);return new re(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<_c)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/vc}_compareTo(e){return this.seconds===e.seconds?W(this.nanoseconds,e.nanoseconds):W(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:re._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(zs(e,re._jsonSchema))return new re(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-_c;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}re._jsonSchemaVersion="firestore/timestamp/1.0",re._jsonSchema={type:pe("string",re._jsonSchemaVersion),seconds:pe("number"),nanoseconds:pe("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{static fromTimestamp(e){return new U(e)}static min(){return new U(new re(0,0))}static max(){return new U(new re(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ss=-1;function Z_(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=U.fromTimestamp(s===1e9?new re(t+1,0):new re(t,s));return new Lt(r,x.empty(),e)}function ev(n){return new Lt(n.readTime,n.key,Ss)}class Lt{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Lt(U.min(),x.empty(),Ss)}static max(){return new Lt(U.max(),x.empty(),Ss)}}function tv(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=x.comparator(n.documentKey,e.documentKey),t!==0?t:W(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nv="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class sv{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jn(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==nv)throw n;N("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&$(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new P(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof P?t:P.resolve(t)}catch(t){return P.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):P.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):P.reject(t)}static resolve(e){return new P(((t,s)=>{t(e)}))}static reject(e){return new P(((t,s)=>{s(e)}))}static waitFor(e){return new P(((t,s)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&t()}),(u=>s(u)))})),o=!0,i===r&&t()}))}static or(e){let t=P.resolve(!1);for(const s of e)t=t.next((r=>r?P.resolve(r):s()));return t}static forEach(e,t){const s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new P(((s,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const d=u;t(e[d]).next((p=>{o[d]=p,++l,l===i&&s(o)}),(p=>r(p)))}}))}static doWhile(e,t){return new P(((s,r)=>{const i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}}function rv(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function zn(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ai{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}ai.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qa=-1;function oi(n){return n==null}function $r(n){return n===0&&1/n==-1/0}function iv(n){return typeof n=="number"&&Number.isInteger(n)&&!$r(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh="";function av(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=yc(e)),e=ov(n.get(t),e);return yc(e)}function ov(n,e){let t=e;const s=n.length;for(let r=0;r<s;r++){const i=n.charAt(r);switch(i){case"\0":t+="";break;case wh:t+="";break;default:t+=i}}return t}function yc(n){return n+wh+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ec(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function cn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Th(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(e,t){this.comparator=e,this.root=t||we.EMPTY}insert(e,t){return new oe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,we.BLACK,null,null))}remove(e){return new oe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,we.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new pr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new pr(this.root,e,this.comparator,!1)}getReverseIterator(){return new pr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new pr(this.root,e,this.comparator,!0)}}class pr{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class we{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??we.RED,this.left=r??we.EMPTY,this.right=i??we.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new we(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return we.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return we.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,we.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,we.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw $(43730,{key:this.key,value:this.value});if(this.right.isRed())throw $(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw $(27949);return e+(this.isRed()?0:1)}}we.EMPTY=null,we.RED=!0,we.BLACK=!1;we.EMPTY=new class{constructor(){this.size=0}get key(){throw $(57766)}get value(){throw $(16141)}get color(){throw $(16727)}get left(){throw $(29726)}get right(){throw $(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new we(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(e){this.comparator=e,this.data=new oe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new wc(this.data.getIterator())}getIteratorFrom(e){return new wc(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof ge)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new ge(this.comparator);return t.data=e,t}}class wc{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ge{constructor(e){this.fields=e,e.sort(Te.comparator)}static empty(){return new Ge([])}unionWith(e){let t=new ge(Te.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new Ge(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return kn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ih extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ie{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Ih("Invalid base64 string: "+i):i}})(e);return new Ie(t)}static fromUint8Array(e){const t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new Ie(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return W(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ie.EMPTY_BYTE_STRING=new Ie("");const lv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function xt(n){if(ee(!!n,39018),typeof n=="string"){let e=0;const t=lv.exec(n);if(ee(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:he(n.seconds),nanos:he(n.nanos)}}function he(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Ft(n){return typeof n=="string"?Ie.fromBase64String(n):Ie.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bh="server_timestamp",Ah="__type__",Sh="__previous_value__",Rh="__local_write_time__";function Ja(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Ah])===null||t===void 0?void 0:t.stringValue)===bh}function li(n){const e=n.mapValue.fields[Sh];return Ja(e)?li(e):e}function Rs(n){const e=xt(n.mapValue.fields[Rh].timestampValue);return new re(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cv{constructor(e,t,s,r,i,o,l,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p}}const Ur="(default)";class Ps{constructor(e,t){this.projectId=e,this.database=t||Ur}static empty(){return new Ps("","")}get isDefaultDatabase(){return this.database===Ur}isEqual(e){return e instanceof Ps&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ph="__type__",uv="__max__",mr={mapValue:{}},Ch="__vector__",jr="value";function $t(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Ja(n)?4:dv(n)?9007199254740991:hv(n)?10:11:$(28295,{value:n})}function it(n,e){if(n===e)return!0;const t=$t(n);if(t!==$t(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Rs(n).isEqual(Rs(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const o=xt(r.timestampValue),l=xt(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return Ft(r.bytesValue).isEqual(Ft(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return he(r.geoPointValue.latitude)===he(i.geoPointValue.latitude)&&he(r.geoPointValue.longitude)===he(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return he(r.integerValue)===he(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const o=he(r.doubleValue),l=he(i.doubleValue);return o===l?$r(o)===$r(l):isNaN(o)&&isNaN(l)}return!1})(n,e);case 9:return kn(n.arrayValue.values||[],e.arrayValue.values||[],it);case 10:case 11:return(function(r,i){const o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(Ec(o)!==Ec(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!it(o[u],l[u])))return!1;return!0})(n,e);default:return $(52216,{left:n})}}function Cs(n,e){return(n.values||[]).find((t=>it(t,e)))!==void 0}function Vn(n,e){if(n===e)return 0;const t=$t(n),s=$t(e);if(t!==s)return W(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return W(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const l=he(i.integerValue||i.doubleValue),u=he(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(n,e);case 3:return Tc(n.timestampValue,e.timestampValue);case 4:return Tc(Rs(n),Rs(e));case 5:return ya(n.stringValue,e.stringValue);case 6:return(function(i,o){const l=Ft(i),u=Ft(o);return l.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const p=W(l[d],u[d]);if(p!==0)return p}return W(l.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const l=W(he(i.latitude),he(o.latitude));return l!==0?l:W(he(i.longitude),he(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Ic(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var l,u,d,p;const E=i.fields||{},v=o.fields||{},R=(l=E[jr])===null||l===void 0?void 0:l.arrayValue,D=(u=v[jr])===null||u===void 0?void 0:u.arrayValue,M=W(((d=R==null?void 0:R.values)===null||d===void 0?void 0:d.length)||0,((p=D==null?void 0:D.values)===null||p===void 0?void 0:p.length)||0);return M!==0?M:Ic(R,D)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===mr.mapValue&&o===mr.mapValue)return 0;if(i===mr.mapValue)return 1;if(o===mr.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),d=o.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let E=0;E<u.length&&E<p.length;++E){const v=ya(u[E],p[E]);if(v!==0)return v;const R=Vn(l[u[E]],d[p[E]]);if(R!==0)return R}return W(u.length,p.length)})(n.mapValue,e.mapValue);default:throw $(23264,{le:t})}}function Tc(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return W(n,e);const t=xt(n),s=xt(e),r=W(t.seconds,s.seconds);return r!==0?r:W(t.nanos,s.nanos)}function Ic(n,e){const t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){const i=Vn(t[r],s[r]);if(i)return i}return W(t.length,s.length)}function Nn(n){return Ea(n)}function Ea(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=xt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Ft(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return x.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(const i of t.values||[])r?r=!1:s+=",",s+=Ea(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const o of s)i?i=!1:r+=",",r+=`${o}:${Ea(t.fields[o])}`;return r+"}"})(n.mapValue):$(61005,{value:n})}function Ar(n){switch($t(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=li(n);return e?16+Ar(e):16;case 5:return 2*n.stringValue.length;case 6:return Ft(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Ar(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return cn(s.fields,((i,o)=>{r+=i.length+Ar(o)})),r})(n.mapValue);default:throw $(13486,{value:n})}}function wa(n){return!!n&&"integerValue"in n}function Xa(n){return!!n&&"arrayValue"in n}function bc(n){return!!n&&"nullValue"in n}function Ac(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Sr(n){return!!n&&"mapValue"in n}function hv(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Ph])===null||t===void 0?void 0:t.stringValue)===Ch}function ys(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return cn(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=ys(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ys(n.arrayValue.values[t]);return e}return Object.assign({},n)}function dv(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===uv}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class je{constructor(e){this.value=e}static empty(){return new je({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Sr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ys(t)}setAll(e){let t=Te.emptyPath(),s={},r=[];e.forEach(((o,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=l.popLast()}o?s[l.lastSegment()]=ys(o):r.push(l.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){const t=this.field(e.popLast());Sr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return it(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Sr(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){cn(t,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new je(ys(this.value))}}function kh(n){const e=[];return cn(n.fields,((t,s)=>{const r=new Te([t]);if(Sr(s)){const i=kh(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new Ge(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ke{constructor(e,t,s,r,i,o,l){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new ke(e,0,U.min(),U.min(),U.min(),je.empty(),0)}static newFoundDocument(e,t,s,r){return new ke(e,1,t,U.min(),s,r,0)}static newNoDocument(e,t){return new ke(e,2,t,U.min(),U.min(),je.empty(),0)}static newUnknownDocument(e,t){return new ke(e,3,t,U.min(),U.min(),je.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(U.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=je.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=je.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=U.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ke&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ke(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zr{constructor(e,t){this.position=e,this.inclusive=t}}function Sc(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){const i=e[r],o=n.position[r];if(i.field.isKeyField()?s=x.comparator(x.fromName(o.referenceValue),t.key):s=Vn(o,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Rc(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!it(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(e,t="asc"){this.field=e,this.dir=t}}function fv(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dh{}class me extends Dh{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new mv(e,t,s):t==="array-contains"?new vv(e,s):t==="in"?new yv(e,s):t==="not-in"?new Ev(e,s):t==="array-contains-any"?new wv(e,s):new me(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new gv(e,s):new _v(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Vn(t,this.value)):t!==null&&$t(this.value)===$t(t)&&this.matchesComparison(Vn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return $(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class at extends Dh{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new at(e,t)}matches(e){return Vh(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Vh(n){return n.op==="and"}function Nh(n){return pv(n)&&Vh(n)}function pv(n){for(const e of n.filters)if(e instanceof at)return!1;return!0}function Ta(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+Nn(n.value);if(Nh(n))return n.filters.map((e=>Ta(e))).join(",");{const e=n.filters.map((t=>Ta(t))).join(",");return`${n.op}(${e})`}}function Oh(n,e){return n instanceof me?(function(s,r){return r instanceof me&&s.op===r.op&&s.field.isEqual(r.field)&&it(s.value,r.value)})(n,e):n instanceof at?(function(s,r){return r instanceof at&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,l)=>i&&Oh(o,r.filters[l])),!0):!1})(n,e):void $(19439)}function Mh(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${Nn(t.value)}`})(n):n instanceof at?(function(t){return t.op.toString()+" {"+t.getFilters().map(Mh).join(" ,")+"}"})(n):"Filter"}class mv extends me{constructor(e,t,s){super(e,t,s),this.key=x.fromName(s.referenceValue)}matches(e){const t=x.comparator(e.key,this.key);return this.matchesComparison(t)}}class gv extends me{constructor(e,t){super(e,"in",t),this.keys=Lh("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class _v extends me{constructor(e,t){super(e,"not-in",t),this.keys=Lh("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Lh(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>x.fromName(s.referenceValue)))}class vv extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Xa(t)&&Cs(t.arrayValue,this.value)}}class yv extends me{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Cs(this.value.arrayValue,t)}}class Ev extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(Cs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Cs(this.value.arrayValue,t)}}class wv extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Xa(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Cs(this.value.arrayValue,s)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tv{constructor(e,t=null,s=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Pe=null}}function Pc(n,e=null,t=[],s=[],r=null,i=null,o=null){return new Tv(n,e,t,s,r,i,o)}function Ya(n){const e=j(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Ta(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),oi(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Nn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Nn(s))).join(",")),e.Pe=t}return e.Pe}function Za(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!fv(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Oh(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Rc(n.startAt,e.startAt)&&Rc(n.endAt,e.endAt)}function Ia(n){return x.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ci{constructor(e,t=null,s=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function Iv(n,e,t,s,r,i,o,l){return new ci(n,e,t,s,r,i,o,l)}function eo(n){return new ci(n)}function Cc(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function bv(n){return n.collectionGroup!==null}function Es(n){const e=j(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new ge(Te.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new Br(i,s))})),t.has(Te.keyField().canonicalString())||e.Te.push(new Br(Te.keyField(),s))}return e.Te}function et(n){const e=j(n);return e.Ie||(e.Ie=Av(e,Es(n))),e.Ie}function Av(n,e){if(n.limitType==="F")return Pc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{const i=r.dir==="desc"?"asc":"desc";return new Br(r.field,i)}));const t=n.endAt?new zr(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new zr(n.startAt.position,n.startAt.inclusive):null;return Pc(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function ba(n,e,t){return new ci(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function ui(n,e){return Za(et(n),et(e))&&n.limitType===e.limitType}function xh(n){return`${Ya(et(n))}|lt:${n.limitType}`}function En(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>Mh(r))).join(", ")}]`),oi(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Nn(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Nn(r))).join(",")),`Target(${s})`})(et(n))}; limitType=${n.limitType})`}function hi(n,e){return e.isFoundDocument()&&(function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):x.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(const i of Es(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(o,l,u){const d=Sc(o,l,u);return o.inclusive?d<=0:d<0})(s.startAt,Es(s),r)||s.endAt&&!(function(o,l,u){const d=Sc(o,l,u);return o.inclusive?d>=0:d>0})(s.endAt,Es(s),r))})(n,e)}function Sv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Fh(n){return(e,t)=>{let s=!1;for(const r of Es(n)){const i=Rv(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function Rv(n,e,t){const s=n.field.isKeyField()?x.comparator(e.key,t.key):(function(i,o,l){const u=o.data.field(i),d=l.data.field(i);return u!==null&&d!==null?Vn(u,d):$(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return $(19790,{direction:n.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class un{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){cn(this.inner,((t,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return Th(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pv=new oe(x.comparator);function _t(){return Pv}const $h=new oe(x.comparator);function ds(...n){let e=$h;for(const t of n)e=e.insert(t.key,t);return e}function Uh(n){let e=$h;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function Jt(){return ws()}function jh(){return ws()}function ws(){return new un((n=>n.toString()),((n,e)=>n.isEqual(e)))}const Cv=new oe(x.comparator),kv=new ge(x.comparator);function Q(...n){let e=kv;for(const t of n)e=e.add(t);return e}const Dv=new ge(W);function Vv(){return Dv}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function to(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:$r(e)?"-0":e}}function zh(n){return{integerValue:""+n}}function Nv(n,e){return iv(e)?zh(e):to(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di{constructor(){this._=void 0}}function Ov(n,e,t){return n instanceof ks?(function(r,i){const o={fields:{[Ah]:{stringValue:bh},[Rh]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Ja(i)&&(i=li(i)),i&&(o.fields[Sh]=i),{mapValue:o}})(t,e):n instanceof Ds?qh(n,e):n instanceof Vs?Hh(n,e):(function(r,i){const o=Bh(r,i),l=kc(o)+kc(r.Ee);return wa(o)&&wa(r.Ee)?zh(l):to(r.serializer,l)})(n,e)}function Mv(n,e,t){return n instanceof Ds?qh(n,e):n instanceof Vs?Hh(n,e):t}function Bh(n,e){return n instanceof qr?(function(s){return wa(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}class ks extends di{}class Ds extends di{constructor(e){super(),this.elements=e}}function qh(n,e){const t=Wh(e);for(const s of n.elements)t.some((r=>it(r,s)))||t.push(s);return{arrayValue:{values:t}}}class Vs extends di{constructor(e){super(),this.elements=e}}function Hh(n,e){let t=Wh(e);for(const s of n.elements)t=t.filter((r=>!it(r,s)));return{arrayValue:{values:t}}}class qr extends di{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function kc(n){return he(n.integerValue||n.doubleValue)}function Wh(n){return Xa(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lv{constructor(e,t){this.field=e,this.transform=t}}function xv(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof Ds&&r instanceof Ds||s instanceof Vs&&r instanceof Vs?kn(s.elements,r.elements,it):s instanceof qr&&r instanceof qr?it(s.Ee,r.Ee):s instanceof ks&&r instanceof ks})(n.transform,e.transform)}class Fv{constructor(e,t){this.version=e,this.transformResults=t}}class tt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new tt}static exists(e){return new tt(void 0,e)}static updateTime(e){return new tt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Rr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class fi{}function Gh(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new no(n.key,tt.none()):new Bs(n.key,n.data,tt.none());{const t=n.data,s=je.empty();let r=new ge(Te.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new hn(n.key,s,new Ge(r.toArray()),tt.none())}}function $v(n,e,t){n instanceof Bs?(function(r,i,o){const l=r.value.clone(),u=Vc(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):n instanceof hn?(function(r,i,o){if(!Rr(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=Vc(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Kh(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function Ts(n,e,t,s){return n instanceof Bs?(function(i,o,l,u){if(!Rr(i.precondition,o))return l;const d=i.value.clone(),p=Nc(i.fieldTransforms,u,o);return d.setAll(p),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof hn?(function(i,o,l,u){if(!Rr(i.precondition,o))return l;const d=Nc(i.fieldTransforms,u,o),p=o.data;return p.setAll(Kh(i)),p.setAll(d),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((E=>E.field)))})(n,e,t,s):(function(i,o,l){return Rr(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(n,e,t)}function Uv(n,e){let t=null;for(const s of n.fieldTransforms){const r=e.data.field(s.field),i=Bh(s.transform,r||null);i!=null&&(t===null&&(t=je.empty()),t.set(s.field,i))}return t||null}function Dc(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&kn(s,r,((i,o)=>xv(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class Bs extends fi{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class hn extends fi{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Kh(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function Vc(n,e,t){const s=new Map;ee(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){const i=n[r],o=i.transform,l=e.data.field(i.field);s.set(i.field,Mv(o,l,t[r]))}return s}function Nc(n,e,t){const s=new Map;for(const r of n){const i=r.transform,o=t.data.field(r.field);s.set(r.field,Ov(i,o,e))}return s}class no extends fi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class jv extends fi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zv{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&$v(i,e,s[r])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=Ts(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=Ts(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=jh();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=t.has(r.key)?null:l;const u=Gh(o,l);u!==null&&s.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(U.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Q())}isEqual(e){return this.batchId===e.batchId&&kn(this.mutations,e.mutations,((t,s)=>Dc(t,s)))&&kn(this.baseMutations,e.baseMutations,((t,s)=>Dc(t,s)))}}class so{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){ee(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Cv})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new so(e,t,s,r)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bv{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qv{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var de,J;function Hv(n){switch(n){case C.OK:return $(64938);case C.CANCELLED:case C.UNKNOWN:case C.DEADLINE_EXCEEDED:case C.RESOURCE_EXHAUSTED:case C.INTERNAL:case C.UNAVAILABLE:case C.UNAUTHENTICATED:return!1;case C.INVALID_ARGUMENT:case C.NOT_FOUND:case C.ALREADY_EXISTS:case C.PERMISSION_DENIED:case C.FAILED_PRECONDITION:case C.ABORTED:case C.OUT_OF_RANGE:case C.UNIMPLEMENTED:case C.DATA_LOSS:return!0;default:return $(15467,{code:n})}}function Qh(n){if(n===void 0)return gt("GRPC error has no .code"),C.UNKNOWN;switch(n){case de.OK:return C.OK;case de.CANCELLED:return C.CANCELLED;case de.UNKNOWN:return C.UNKNOWN;case de.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case de.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case de.INTERNAL:return C.INTERNAL;case de.UNAVAILABLE:return C.UNAVAILABLE;case de.UNAUTHENTICATED:return C.UNAUTHENTICATED;case de.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case de.NOT_FOUND:return C.NOT_FOUND;case de.ALREADY_EXISTS:return C.ALREADY_EXISTS;case de.PERMISSION_DENIED:return C.PERMISSION_DENIED;case de.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case de.ABORTED:return C.ABORTED;case de.OUT_OF_RANGE:return C.OUT_OF_RANGE;case de.UNIMPLEMENTED:return C.UNIMPLEMENTED;case de.DATA_LOSS:return C.DATA_LOSS;default:return $(39323,{code:n})}}(J=de||(de={}))[J.OK=0]="OK",J[J.CANCELLED=1]="CANCELLED",J[J.UNKNOWN=2]="UNKNOWN",J[J.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",J[J.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",J[J.NOT_FOUND=5]="NOT_FOUND",J[J.ALREADY_EXISTS=6]="ALREADY_EXISTS",J[J.PERMISSION_DENIED=7]="PERMISSION_DENIED",J[J.UNAUTHENTICATED=16]="UNAUTHENTICATED",J[J.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",J[J.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",J[J.ABORTED=10]="ABORTED",J[J.OUT_OF_RANGE=11]="OUT_OF_RANGE",J[J.UNIMPLEMENTED=12]="UNIMPLEMENTED",J[J.INTERNAL=13]="INTERNAL",J[J.UNAVAILABLE=14]="UNAVAILABLE",J[J.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wv=new Nt([4294967295,4294967295],0);function Oc(n){const e=yh().encode(n),t=new hh;return t.update(e),new Uint8Array(t.digest())}function Mc(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Nt([t,s],0),new Nt([r,i],0)]}class ro{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new fs(`Invalid padding: ${t}`);if(s<0)throw new fs(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new fs(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new fs(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Nt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(Nt.fromNumber(s)));return r.compare(Wv)===1&&(r=new Nt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Oc(e),[s,r]=Mc(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,t,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new ro(i,r,t);return s.forEach((l=>o.insert(l))),o}insert(e){if(this.fe===0)return;const t=Oc(e),[s,r]=Mc(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);this.we(o)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class fs extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pi{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const r=new Map;return r.set(e,qs.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new pi(U.min(),r,new oe(W),_t(),Q())}}class qs{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new qs(s,t,Q(),Q(),Q())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pr{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}}class Jh{constructor(e,t){this.targetId=e,this.De=t}}class Xh{constructor(e,t,s=Ie.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}}class Lc{constructor(){this.ve=0,this.Ce=xc(),this.Fe=Ie.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Q(),t=Q(),s=Q();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:$(38017,{changeType:i})}})),new qs(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=xc()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ee(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class Gv{constructor(e){this.We=e,this.Ge=new Map,this.ze=_t(),this.je=gr(),this.Je=gr(),this.He=new oe(W)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:$(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){const t=e.targetId,s=e.De.count,r=this.st(t);if(r){const i=r.target;if(Ia(i))if(s===0){const o=new x(i.path);this.Xe(t,o,ke.newNoDocument(o,U.min()))}else ee(s===1,20013,{expectedCount:s});else{const o=this.ot(t);if(o!==s){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(t);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t;let o,l;try{o=Ft(s).toUint8Array()}catch(u){if(u instanceof Ih)return Mt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new ro(o,r,i)}catch(u){return Mt(u instanceof fs?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let r=0;return s.forEach((i=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,i,null),r++)})),r}Pt(e){const t=new Map;this.Ge.forEach(((i,o)=>{const l=this.st(o);if(l){if(i.current&&Ia(l.target)){const u=new x(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,ke.newNoDocument(u,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let s=Q();this.Je.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{const d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const r=new pi(e,t,this.He,this.ze,s);return this.ze=_t(),this.je=gr(),this.Je=gr(),this.He=new oe(W),r}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Lc,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ge(W),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ge(W),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||N("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Lc),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function gr(){return new oe(x.comparator)}function xc(){return new oe(x.comparator)}const Kv={asc:"ASCENDING",desc:"DESCENDING"},Qv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Jv={and:"AND",or:"OR"};class Xv{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Aa(n,e){return n.useProto3Json||oi(e)?e:{value:e}}function Hr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Yh(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Yv(n,e){return Hr(n,e.toTimestamp())}function nt(n){return ee(!!n,49232),U.fromTimestamp((function(t){const s=xt(t);return new re(s.seconds,s.nanos)})(n))}function io(n,e){return Sa(n,e).canonicalString()}function Sa(n,e){const t=(function(r){return new ae(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Zh(n){const e=ae.fromString(n);return ee(rd(e),10190,{key:e.toString()}),e}function Ra(n,e){return io(n.databaseId,e.path)}function ra(n,e){const t=Zh(e);if(t.get(1)!==n.databaseId.projectId)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new x(td(t))}function ed(n,e){return io(n.databaseId,e)}function Zv(n){const e=Zh(n);return e.length===4?ae.emptyPath():td(e)}function Pa(n){return new ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function td(n){return ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Fc(n,e,t){return{name:Ra(n,e),fields:t.value.mapValue.fields}}function ey(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:$(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,p){return d.useProto3Json?(ee(p===void 0||typeof p=="string",58123),Ie.fromBase64String(p||"")):(ee(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ie.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(d){const p=d.code===void 0?C.UNKNOWN:Qh(d.code);return new L(p,d.message||"")})(o);t=new Xh(s,r,i,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=ra(n,s.document.name),i=nt(s.document.updateTime),o=s.document.createTime?nt(s.document.createTime):U.min(),l=new je({mapValue:{fields:s.document.fields}}),u=ke.newFoundDocument(r,i,o,l),d=s.targetIds||[],p=s.removedTargetIds||[];t=new Pr(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=ra(n,s.document),i=s.readTime?nt(s.readTime):U.min(),o=ke.newNoDocument(r,i),l=s.removedTargetIds||[];t=new Pr([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=ra(n,s.document),i=s.removedTargetIds||[];t=new Pr([],i,r,null)}else{if(!("filter"in e))return $(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new qv(r,i),l=s.targetId;t=new Jh(l,o)}}return t}function ty(n,e){let t;if(e instanceof Bs)t={update:Fc(n,e.key,e.value)};else if(e instanceof no)t={delete:Ra(n,e.key)};else if(e instanceof hn)t={update:Fc(n,e.key,e.data),updateMask:uy(e.fieldMask)};else{if(!(e instanceof jv))return $(16599,{Rt:e.type});t={verify:Ra(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){const l=o.transform;if(l instanceof ks)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Ds)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Vs)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof qr)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw $(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:Yv(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:$(27497)})(n,e.precondition)),t}function ny(n,e){return n&&n.length>0?(ee(e!==void 0,14353),n.map((t=>(function(r,i){let o=r.updateTime?nt(r.updateTime):nt(i);return o.isEqual(U.min())&&(o=nt(i)),new Fv(o,r.transformResults||[])})(t,e)))):[]}function sy(n,e){return{documents:[ed(n,e.path)]}}function ry(n,e){const t={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=ed(n,r);const i=(function(d){if(d.length!==0)return sd(at.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(d){if(d.length!==0)return d.map((p=>(function(v){return{field:wn(v.field),direction:oy(v.dir)}})(p)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const l=Aa(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function iy(n){let e=Zv(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let r=null;if(s>0){ee(s===1,65062);const p=t.from[0];p.allDescendants?r=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=(function(E){const v=nd(E);return v instanceof at&&Nh(v)?v.getFilters():[v]})(t.where));let o=[];t.orderBy&&(o=(function(E){return E.map((v=>(function(D){return new Br(Tn(D.field),(function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(D.direction))})(v)))})(t.orderBy));let l=null;t.limit&&(l=(function(E){let v;return v=typeof E=="object"?E.value:E,oi(v)?null:v})(t.limit));let u=null;t.startAt&&(u=(function(E){const v=!!E.before,R=E.values||[];return new zr(R,v)})(t.startAt));let d=null;return t.endAt&&(d=(function(E){const v=!E.before,R=E.values||[];return new zr(R,v)})(t.endAt)),Iv(e,r,o,i,l,"F",u,d)}function ay(n,e){const t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return $(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function nd(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=Tn(t.unaryFilter.field);return me.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=Tn(t.unaryFilter.field);return me.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Tn(t.unaryFilter.field);return me.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Tn(t.unaryFilter.field);return me.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return $(61313);default:return $(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create(Tn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return $(58110);default:return $(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return at.create(t.compositeFilter.filters.map((s=>nd(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return $(1026)}})(t.compositeFilter.op))})(n):$(30097,{filter:n})}function oy(n){return Kv[n]}function ly(n){return Qv[n]}function cy(n){return Jv[n]}function wn(n){return{fieldPath:n.canonicalString()}}function Tn(n){return Te.fromServerFormat(n.fieldPath)}function sd(n){return n instanceof me?(function(t){if(t.op==="=="){if(Ac(t.value))return{unaryFilter:{field:wn(t.field),op:"IS_NAN"}};if(bc(t.value))return{unaryFilter:{field:wn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ac(t.value))return{unaryFilter:{field:wn(t.field),op:"IS_NOT_NAN"}};if(bc(t.value))return{unaryFilter:{field:wn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:wn(t.field),op:ly(t.op),value:t.value}}})(n):n instanceof at?(function(t){const s=t.getFilters().map((r=>sd(r)));return s.length===1?s[0]:{compositeFilter:{op:cy(t.op),filters:s}}})(n):$(54877,{filter:n})}function uy(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function rd(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ct{constructor(e,t,s,r,i=U.min(),o=U.min(),l=Ie.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new Ct(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Ct(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Ct(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Ct(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hy{constructor(e){this.gt=e}}function dy(n){const e=iy({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ba(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fy{constructor(){this.Dn=new py}addToCollectionParentIndex(e,t){return this.Dn.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(Lt.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(Lt.min())}updateCollectionGroup(e,t,s){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}}class py{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new ge(ae.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new ge(ae.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $c={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},id=41943040;class Me{static withCacheSize(e){return new Me(e,Me.DEFAULT_COLLECTION_PERCENTILE,Me.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Me.DEFAULT_COLLECTION_PERCENTILE=10,Me.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Me.DEFAULT=new Me(id,Me.DEFAULT_COLLECTION_PERCENTILE,Me.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Me.DISABLED=new Me(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class On{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new On(0)}static ur(){return new On(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uc="LruGarbageCollector",my=1048576;function jc([n,e],[t,s]){const r=W(n,t);return r===0?W(e,s):r}class gy{constructor(e){this.Tr=e,this.buffer=new ge(jc),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();jc(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class _y{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){N(Uc,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){zn(t)?N(Uc,"Ignoring IndexedDB error during garbage collection: ",t):await jn(t)}await this.Rr(3e5)}))}}class vy{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return P.resolve(ai.ue);const s=new gy(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(N("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve($c)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(N("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),$c):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,o,l,u,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((E=>(E>this.params.maximumSequenceNumbersToCollect?(N("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${E}`),r=this.params.maximumSequenceNumbersToCollect):r=E,o=Date.now(),this.nthSequenceNumber(e,r)))).next((E=>(s=E,l=Date.now(),this.removeTargets(e,s,t)))).next((E=>(i=E,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((E=>(d=Date.now(),yn()<=K.DEBUG&&N("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${E} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:E}))))}}function yy(n,e){return new vy(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ey{constructor(){this.changes=new un((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?P.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wy{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ty{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&Ts(s.mutation,r,Ge.empty(),re.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,Q()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=Q()){const r=Jt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let o=ds();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const s=Jt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,Q())))}populateOverlays(e,t,s){const r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{t.set(o,l)}))}))}computeViews(e,t,s,r){let i=_t();const o=ws(),l=(function(){return ws()})();return t.forEach(((u,d)=>{const p=s.get(d.key);r.has(d.key)&&(p===void 0||p.mutation instanceof hn)?i=i.insert(d.key,d):p!==void 0?(o.set(d.key,p.mutation.getFieldMask()),Ts(p.mutation,d,p.mutation.getFieldMask(),re.now())):o.set(d.key,Ge.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,p)=>o.set(d,p))),t.forEach(((d,p)=>{var E;return l.set(d,new wy(p,(E=o.get(d))!==null&&E!==void 0?E:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=ws();let r=new oe(((o,l)=>o-l)),i=Q();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const l of o)l.keys().forEach((u=>{const d=t.get(u);if(d===null)return;let p=s.get(u)||Ge.empty();p=l.applyToLocalView(d,p),s.set(u,p);const E=(r.get(l.batchId)||Q()).add(u);r=r.insert(l.batchId,E)}))})).next((()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,p=u.value,E=jh();p.forEach((v=>{if(!i.has(v)){const R=Gh(t.get(v),s.get(v));R!==null&&E.set(v,R),i=i.add(v)}})),o.push(this.documentOverlayCache.saveOverlays(e,d,E))}return P.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(o){return x.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):bv(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):P.resolve(Jt());let l=Ss,u=i;return o.next((d=>P.forEach(d,((p,E)=>(l<E.largestBatchId&&(l=E.largestBatchId),i.get(p)?P.resolve():this.remoteDocumentCache.getEntry(e,p).next((v=>{u=u.insert(p,v)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,Q()))).next((p=>({batchId:l,changes:Uh(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new x(t)).next((s=>{let r=ds();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){const i=t.collectionGroup;let o=ds();return this.indexManager.getCollectionParents(e,i).next((l=>P.forEach(l,(u=>{const d=(function(E,v){return new ci(v,null,E.explicitOrderBy.slice(),E.filters.slice(),E.limit,E.limitType,E.startAt,E.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((p=>{p.forEach(((E,v)=>{o=o.insert(E,v)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((o=>{i.forEach(((u,d)=>{const p=d.getKey();o.get(p)===null&&(o=o.insert(p,ke.newInvalidDocument(p)))}));let l=ds();return o.forEach(((u,d)=>{const p=i.get(u);p!==void 0&&Ts(p.mutation,d,Ge.empty(),re.now()),hi(t,d)&&(l=l.insert(u,d))})),l}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iy{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return P.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:nt(r.createTime)}})(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:dy(r.bundledQuery),readTime:nt(r.readTime)}})(t)),P.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class by{constructor(){this.overlays=new oe(x.comparator),this.kr=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){const s=Jt();return P.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),P.resolve()}removeOverlaysForBatchId(e,t,s){const r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),P.resolve()}getOverlaysForCollection(e,t,s){const r=Jt(),i=t.length+1,o=new x(t.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return P.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new oe(((d,p)=>d-p));const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let p=i.get(d.largestBatchId);p===null&&(p=Jt(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const l=Jt(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,p)=>l.set(d,p))),!(l.size()>=r)););return P.resolve(l)}wt(e,t,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new Bv(t,s));let i=this.kr.get(t);i===void 0&&(i=Q(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ay{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ao{constructor(){this.qr=new ge(_e.Qr),this.$r=new ge(_e.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new _e(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new _e(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new x(new ae([])),s=new _e(t,e),r=new _e(t,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new x(new ae([])),s=new _e(t,e),r=new _e(t,e+1);let i=Q();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new _e(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class _e{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return x.comparator(e.key,t.key)||W(e.Hr,t.Hr)}static Ur(e,t){return W(e.Hr,t.Hr)||x.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sy{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ge(_e.Qr)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new zv(i,t,s,r);this.mutationQueue.push(o);for(const l of r)this.Yr=this.Yr.add(new _e(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return P.resolve(o)}lookupMutationBatch(e,t){return P.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,r=this.Xr(s),i=r<0?0:r;return P.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?Qa:this.er-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new _e(t,0),r=new _e(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{const l=this.Zr(o.Hr);i.push(l)})),P.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new ge(W);return t.forEach((r=>{const i=new _e(r,0),o=new _e(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(l=>{s=s.add(l.Hr)}))})),P.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,r=s.length+1;let i=s;x.isDocumentKey(i)||(i=i.child(""));const o=new _e(new x(i),0);let l=new ge(W);return this.Yr.forEachWhile((u=>{const d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(l=l.add(u.Hr)),!0)}),o),P.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){ee(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return P.forEach(t.mutations,(r=>{const i=new _e(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new _e(t,0),r=this.Yr.firstAfterOrEqual(s);return P.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ry{constructor(e){this.ni=e,this.docs=(function(){return new oe(x.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return P.resolve(s?s.document.mutableCopy():ke.newInvalidDocument(t))}getEntries(e,t){let s=_t();return t.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():ke.newInvalidDocument(r))})),P.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=_t();const o=t.path,l=new x(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||tv(ev(p),s)<=0||(r.has(p.key)||hi(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return P.resolve(i)}getAllFromCollectionGroup(e,t,s,r){$(9500)}ri(e,t){return P.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Py(this)}getSize(e){return P.resolve(this.size)}}class Py extends Ey{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),P.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy{constructor(e){this.persistence=e,this.ii=new un((t=>Ya(t)),Za),this.lastRemoteSnapshotVersion=U.min(),this.highestTargetId=0,this.si=0,this.oi=new ao,this.targetCount=0,this._i=On.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),P.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new On(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.hr(t),P.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,s){let r=0;const i=[];return this.ii.forEach(((o,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),P.waitFor(i).next((()=>r))}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return P.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),P.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),P.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),P.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return P.resolve(s)}containsKey(e,t){return P.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ad{constructor(e,t){this.ai={},this.overlays={},this.ui=new ai(0),this.ci=!1,this.ci=!0,this.li=new Ay,this.referenceDelegate=e(this),this.hi=new Cy(this),this.indexManager=new fy,this.remoteDocumentCache=(function(r){return new Ry(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new hy(t),this.Ti=new Iy(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new by,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Sy(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){N("MemoryPersistence","Starting transaction:",e);const r=new ky(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return P.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class ky extends sv{constructor(e){super(),this.currentSequenceNumber=e}}class oo{constructor(e){this.persistence=e,this.Ai=new ao,this.Ri=null}static Vi(e){return new oo(e)}get mi(){if(this.Ri)return this.Ri;throw $(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),P.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),P.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.mi,(s=>{const r=x.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,U.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return P.or([()=>P.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Wr{constructor(e,t){this.persistence=e,this.gi=new un((s=>av(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=yy(this,t)}static Vi(e,t){return new Wr(e,t)}Ii(){}di(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return P.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?P.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,t).next((l=>{l||(s++,i.removeEntry(o,U.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Ar(e.data.value)),t}Sr(e,t,s){return P.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.gi.get(t);return P.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lo{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=Q(),r=Q();for(const i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new lo(e,t.fromCache,s,r)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dy{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vy{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return np()?8:rv(De())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){const i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new Dy;return this.ws(e,t,o).next((l=>{if(i.result=l,this.Rs)return this.Ss(e,t,o,l.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(yn()<=K.DEBUG&&N("QueryEngine","SDK will not create cache indexes for query:",En(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),P.resolve()):(yn()<=K.DEBUG&&N("QueryEngine","Query:",En(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(yn()<=K.DEBUG&&N("QueryEngine","The SDK decides to create cache indexes for query:",En(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,et(t))):P.resolve())}ps(e,t){if(Cc(t))return P.resolve(null);let s=et(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=ba(t,null,"F"),s=et(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=Q(...i);return this.gs.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const d=this.bs(t,l);return this.Ds(t,d,o,u.readTime)?this.ps(e,ba(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return Cc(t)||r.isEqual(U.min())?P.resolve(null):this.gs.getDocuments(e,s).next((i=>{const o=this.bs(t,i);return this.Ds(t,o,s,r)?P.resolve(null):(yn()<=K.DEBUG&&N("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),En(t)),this.vs(e,o,t,Z_(r,Ss)).next((l=>l)))}))}bs(e,t){let s=new ge(Fh(e));return t.forEach(((r,i)=>{hi(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return yn()<=K.DEBUG&&N("QueryEngine","Using full collection scan to execute query:",En(t)),this.gs.getDocumentsMatchingQuery(e,t,Lt.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const co="LocalStore",Ny=3e8;class Oy{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new oe(W),this.Ms=new un((i=>Ya(i)),Za),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ty(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function My(n,e,t,s){return new Oy(n,e,t,s)}async function od(n,e){const t=j(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],l=[];let u=Q();for(const d of r){o.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of i){l.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:o,addedBatchIds:l})))}))}))}function Ly(n,e){const t=j(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,d,p){const E=d.batch,v=E.keys();let R=P.resolve();return v.forEach((D=>{R=R.next((()=>p.getEntry(u,D))).next((M=>{const V=d.docVersions.get(D);ee(V!==null,48541),M.version.compareTo(V)<0&&(E.applyToRemoteDocument(M,d),M.isValidDocument()&&(M.setReadTime(d.commitVersion),p.addEntry(M)))}))})),R.next((()=>l.mutationQueue.removeMutationBatch(u,E)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=Q();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function ld(n){const e=j(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function xy(n,e){const t=j(n),s=e.snapshotVersion;let r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;const l=[];e.targetChanges.forEach(((p,E)=>{const v=r.get(E);if(!v)return;l.push(t.hi.removeMatchingKeys(i,p.removedDocuments,E).next((()=>t.hi.addMatchingKeys(i,p.addedDocuments,E))));let R=v.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(E)!==null?R=R.withResumeToken(Ie.EMPTY_BYTE_STRING,U.min()).withLastLimboFreeSnapshotVersion(U.min()):p.resumeToken.approximateByteSize()>0&&(R=R.withResumeToken(p.resumeToken,s)),r=r.insert(E,R),(function(M,V,X){return M.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-M.snapshotVersion.toMicroseconds()>=Ny?!0:X.addedDocuments.size+X.modifiedDocuments.size+X.removedDocuments.size>0})(v,R,p)&&l.push(t.hi.updateTargetData(i,R))}));let u=_t(),d=Q();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))})),l.push(Fy(i,o,e.documentUpdates).next((p=>{u=p.Ls,d=p.ks}))),!s.isEqual(U.min())){const p=t.hi.getLastRemoteSnapshotVersion(i).next((E=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));l.push(p)}return P.waitFor(l).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function Fy(n,e,t){let s=Q(),r=Q();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let o=_t();return t.forEach(((l,u)=>{const d=i.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(U.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):N(co,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)})),{Ls:o,ks:r}}))}function $y(n,e){const t=j(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Qa),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function Uy(n,e){const t=j(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,P.resolve(r)):t.hi.allocateTargetId(s).next((o=>(r=new Ct(e,o,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Ca(n,e,t){const s=j(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!zn(o))throw o;N(co,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function zc(n,e,t){const s=j(n);let r=U.min(),i=Q();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,d,p){const E=j(u),v=E.Ms.get(p);return v!==void 0?P.resolve(E.Fs.get(v)):E.hi.getTargetData(d,p)})(s,o,et(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,t?r:U.min(),t?i:Q()))).next((l=>(jy(s,Sv(e),l),{documents:l,qs:i})))))}function jy(n,e,t){let s=n.xs.get(e)||U.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}class Bc{constructor(){this.activeTargetIds=Vv()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class zy{constructor(){this.Fo=new Bc,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Bc,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class By{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qc="ConnectivityMonitor";class Hc{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){N(qc,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){N(qc,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _r=null;function ka(){return _r===null?_r=(function(){return 268435456+Math.round(2147483648*Math.random())})():_r++,"0x"+_r.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ia="RestConnection",qy={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Hy{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===Ur?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){const o=ka(),l=this.Go(e,t.toUriEncodedString());N(ia,`Sending RPC '${e}' ${o}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);const{host:d}=new URL(l),p=Fn(d);return this.jo(e,l,u,s,p).then((E=>(N(ia,`Received RPC '${e}' ${o}: `,E),E)),(E=>{throw Mt(ia,`RPC '${e}' ${o} failed with error: `,E,"url: ",l,"request:",s),E}))}Jo(e,t,s,r,i,o){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Un})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){const s=qy[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wy{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pe="WebChannelConnection";class Gy extends Hy{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){const o=ka();return new Promise(((l,u)=>{const d=new dh;d.setWithCredentials(!0),d.listenOnce(fh.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case br.NO_ERROR:const E=d.getResponseJson();N(Pe,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(E)),l(E);break;case br.TIMEOUT:N(Pe,`RPC '${e}' ${o} timed out`),u(new L(C.DEADLINE_EXCEEDED,"Request time out"));break;case br.HTTP_ERROR:const v=d.getStatus();if(N(Pe,`RPC '${e}' ${o} failed with status:`,v,"response text:",d.getResponseText()),v>0){let R=d.getResponseJson();Array.isArray(R)&&(R=R[0]);const D=R==null?void 0:R.error;if(D&&D.status&&D.message){const M=(function(X){const q=X.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(q)>=0?q:C.UNKNOWN})(D.status);u(new L(M,D.message))}else u(new L(C.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new L(C.UNAVAILABLE,"Connection failed."));break;default:$(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{N(Pe,`RPC '${e}' ${o} completed.`)}}));const p=JSON.stringify(r);N(Pe,`RPC '${e}' ${o} sending request:`,r),d.send(t,"POST",p,s,15)}))}P_(e,t,s){const r=ka(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=gh(),l=mh(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const p=i.join("");N(Pe,`Creating RPC '${e}' stream ${r}: ${p}`,u);const E=o.createWebChannel(p,u);this.T_(E);let v=!1,R=!1;const D=new Wy({Ho:V=>{R?N(Pe,`Not sending because RPC '${e}' stream ${r} is closed:`,V):(v||(N(Pe,`Opening RPC '${e}' stream ${r} transport.`),E.open(),v=!0),N(Pe,`RPC '${e}' stream ${r} sending:`,V),E.send(V))},Yo:()=>E.close()}),M=(V,X,q)=>{V.listen(X,(G=>{try{q(G)}catch(ie){setTimeout((()=>{throw ie}),0)}}))};return M(E,hs.EventType.OPEN,(()=>{R||(N(Pe,`RPC '${e}' stream ${r} transport opened.`),D.s_())})),M(E,hs.EventType.CLOSE,(()=>{R||(R=!0,N(Pe,`RPC '${e}' stream ${r} transport closed`),D.__(),this.I_(E))})),M(E,hs.EventType.ERROR,(V=>{R||(R=!0,Mt(Pe,`RPC '${e}' stream ${r} transport errored. Name:`,V.name,"Message:",V.message),D.__(new L(C.UNAVAILABLE,"The operation could not be completed")))})),M(E,hs.EventType.MESSAGE,(V=>{var X;if(!R){const q=V.data[0];ee(!!q,16349);const G=q,ie=(G==null?void 0:G.error)||((X=G[0])===null||X===void 0?void 0:X.error);if(ie){N(Pe,`RPC '${e}' stream ${r} received error:`,ie);const Ue=ie.status;let ue=(function(y){const w=de[y];if(w!==void 0)return Qh(w)})(Ue),T=ie.message;ue===void 0&&(ue=C.INTERNAL,T="Unknown error status: "+Ue+" with message "+ie.message),R=!0,D.__(new L(ue,T)),E.close()}else N(Pe,`RPC '${e}' stream ${r} received:`,q),D.a_(q)}})),M(l,ph.STAT_EVENT,(V=>{V.stat===va.PROXY?N(Pe,`RPC '${e}' stream ${r} detected buffering proxy`):V.stat===va.NOPROXY&&N(Pe,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{D.o_()}),0),D}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function aa(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mi(n){return new Xv(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cd{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&N("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wc="PersistentStream";class ud{constructor(e,t,s,r,i,o,l,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new cd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===C.RESOURCE_EXHAUSTED?(gt(t.toString()),gt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{const r=new L(C.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return N(Wc,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(N(Wc,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Ky extends ud{constructor(e,t,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=ey(this.serializer,e),s=(function(i){if(!("targetChange"in i))return U.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?U.min():o.readTime?nt(o.readTime):U.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=Pa(this.serializer),t.addTarget=(function(i,o){let l;const u=o.target;if(l=Ia(u)?{documents:sy(i,u)}:{query:ry(i,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Yh(i,o.resumeToken);const d=Aa(i,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(U.min())>0){l.readTime=Hr(i,o.snapshotVersion.toTimestamp());const d=Aa(i,o.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const s=ay(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=Pa(this.serializer),t.removeTarget=e,this.k_(t)}}class Qy extends ud{constructor(e,t,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=ny(e.writeResults,e.commitTime),s=nt(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=Pa(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>ty(this.serializer,s)))};this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jy{}class Xy extends Jy{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,Sa(t,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new L(C.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Jo(e,Sa(t,s),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(C.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class Yy{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(gt(t),this._a=!1):N("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const an="RemoteStore";class Zy{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{dn(this)&&(N(an,"Restarting streams for network reachability change."),await(async function(u){const d=j(u);d.Ia.add(4),await Hs(d),d.Aa.set("Unknown"),d.Ia.delete(4),await gi(d)})(this))}))})),this.Aa=new Yy(s,r)}}async function gi(n){if(dn(n))for(const e of n.da)await e(!0)}async function Hs(n){for(const e of n.da)await e(!1)}function hd(n,e){const t=j(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),po(t)?fo(t):Bn(t).x_()&&ho(t,e))}function uo(n,e){const t=j(n),s=Bn(t);t.Ta.delete(e),s.x_()&&dd(t,e),t.Ta.size===0&&(s.x_()?s.B_():dn(t)&&t.Aa.set("Unknown"))}function ho(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(U.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Bn(n).H_(e)}function dd(n,e){n.Ra.$e(e),Bn(n).Y_(e)}function fo(n){n.Ra=new Gv({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Bn(n).start(),n.Aa.aa()}function po(n){return dn(n)&&!Bn(n).M_()&&n.Ta.size>0}function dn(n){return j(n).Ia.size===0}function fd(n){n.Ra=void 0}async function eE(n){n.Aa.set("Online")}async function tE(n){n.Ta.forEach(((e,t)=>{ho(n,e)}))}async function nE(n,e){fd(n),po(n)?(n.Aa.la(e),fo(n)):n.Aa.set("Unknown")}async function sE(n,e,t){if(n.Aa.set("Online"),e instanceof Xh&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds)r.Ta.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ta.delete(l),r.Ra.removeTarget(l))})(n,e)}catch(s){N(an,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Gr(n,s)}else if(e instanceof Pr?n.Ra.Ye(e):e instanceof Jh?n.Ra.it(e):n.Ra.et(e),!t.isEqual(U.min()))try{const s=await ld(n.localStore);t.compareTo(s)>=0&&await(function(i,o){const l=i.Ra.Pt(o);return l.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ta.get(d);p&&i.Ta.set(d,p.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,d)=>{const p=i.Ta.get(u);if(!p)return;i.Ta.set(u,p.withResumeToken(Ie.EMPTY_BYTE_STRING,p.snapshotVersion)),dd(i,u);const E=new Ct(p.target,u,d,p.sequenceNumber);ho(i,E)})),i.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){N(an,"Failed to raise snapshot:",s),await Gr(n,s)}}async function Gr(n,e,t){if(!zn(e))throw e;n.Ia.add(1),await Hs(n),n.Aa.set("Offline"),t||(t=()=>ld(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{N(an,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await gi(n)}))}function pd(n,e){return e().catch((t=>Gr(n,t,e)))}async function _i(n){const e=j(n),t=Ut(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Qa;for(;rE(e);)try{const r=await $y(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,iE(e,r)}catch(r){await Gr(e,r)}md(e)&&gd(e)}function rE(n){return dn(n)&&n.Pa.length<10}function iE(n,e){n.Pa.push(e);const t=Ut(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function md(n){return dn(n)&&!Ut(n).M_()&&n.Pa.length>0}function gd(n){Ut(n).start()}async function aE(n){Ut(n).na()}async function oE(n){const e=Ut(n);for(const t of n.Pa)e.X_(t.mutations)}async function lE(n,e,t){const s=n.Pa.shift(),r=so.from(s,e,t);await pd(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await _i(n)}async function cE(n,e){e&&Ut(n).Z_&&await(async function(s,r){if((function(o){return Hv(o)&&o!==C.ABORTED})(r.code)){const i=s.Pa.shift();Ut(s).N_(),await pd(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await _i(s)}})(n,e),md(n)&&gd(n)}async function Gc(n,e){const t=j(n);t.asyncQueue.verifyOperationInProgress(),N(an,"RemoteStore received new credentials");const s=dn(t);t.Ia.add(3),await Hs(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await gi(t)}async function uE(n,e){const t=j(n);e?(t.Ia.delete(2),await gi(t)):e||(t.Ia.add(2),await Hs(t),t.Aa.set("Unknown"))}function Bn(n){return n.Va||(n.Va=(function(t,s,r){const i=j(t);return i.ia(),new Ky(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:eE.bind(null,n),e_:tE.bind(null,n),n_:nE.bind(null,n),J_:sE.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),po(n)?fo(n):n.Aa.set("Unknown")):(await n.Va.stop(),fd(n))}))),n.Va}function Ut(n){return n.ma||(n.ma=(function(t,s,r){const i=j(t);return i.ia(),new Qy(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:aE.bind(null,n),n_:cE.bind(null,n),ea:oE.bind(null,n),ta:lE.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await _i(n)):(await n.ma.stop(),n.Pa.length>0&&(N(an,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new Ot,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){const o=Date.now()+s,l=new mo(e,t,o,r,i);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(C.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function go(n,e){if(gt("AsyncQueue",`${e}: ${n}`),zn(n))return new L(C.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pn{static emptySet(e){return new Pn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||x.comparator(t.key,s.key):(t,s)=>x.comparator(t.key,s.key),this.keyedMap=ds(),this.sortedSet=new oe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Pn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new Pn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc{constructor(){this.fa=new oe(x.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):$(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Mn{constructor(e,t,s,r,i,o,l,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){const o=[];return t.forEach((l=>{o.push({type:0,doc:l})})),new Mn(e,t,Pn.emptySet(t),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&ui(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hE{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class dE{constructor(){this.queries=Qc(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const r=j(t),i=r.queries;r.queries=Qc(),i.forEach(((o,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new L(C.ABORTED,"Firestore shutting down"))}}function Qc(){return new un((n=>xh(n)),ui)}async function fE(n,e){const t=j(n);let s=3;const r=e.query;let i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new hE,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){const l=go(o,`Initialization of query '${En(e.query)}' failed`);return void e.onError(l)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&_o(t)}async function pE(n,e){const t=j(n),s=e.query;let r=3;const i=t.queries.get(s);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function mE(n,e){const t=j(n);let s=!1;for(const r of e){const i=r.query,o=t.queries.get(i);if(o){for(const l of o.wa)l.Ca(r)&&(s=!0);o.ya=r}}s&&_o(t)}function gE(n,e,t){const s=j(n),r=s.queries.get(e);if(r)for(const i of r.wa)i.onError(t);s.queries.delete(e)}function _o(n){n.Da.forEach((e=>{e.next()}))}var Da,Jc;(Jc=Da||(Da={})).Fa="default",Jc.Cache="cache";class _E{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Mn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Mn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Da.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _d{constructor(e){this.key=e}}class vd{constructor(e){this.key=e}}class vE{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Q(),this.mutatedKeys=Q(),this.Xa=Fh(e),this.eu=new Pn(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new Kc,r=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,o=r,l=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((p,E)=>{const v=r.get(p),R=hi(this.query,E)?E:null,D=!!v&&this.mutatedKeys.has(v.key),M=!!R&&(R.hasLocalMutations||this.mutatedKeys.has(R.key)&&R.hasCommittedMutations);let V=!1;v&&R?v.data.isEqual(R.data)?D!==M&&(s.track({type:3,doc:R}),V=!0):this.iu(v,R)||(s.track({type:2,doc:R}),V=!0,(u&&this.Xa(R,u)>0||d&&this.Xa(R,d)<0)&&(l=!0)):!v&&R?(s.track({type:0,doc:R}),V=!0):v&&!R&&(s.track({type:1,doc:v}),V=!0,(u||d)&&(l=!0)),V&&(R?(o=o.add(R),i=M?i.add(p):i.delete(p)):(o=o.delete(p),i=i.delete(p)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),i=i.delete(p.key),s.track({type:1,doc:p})}return{eu:o,ru:s,Ds:l,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((p,E)=>(function(R,D){const M=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return $(20277,{At:V})}};return M(R)-M(D)})(p.type,E.type)||this.Xa(p.doc,E.doc))),this.su(s),r=r!=null&&r;const l=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,o.length!==0||d?{snapshot:new Mn(this.query,e.eu,i,o,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Kc,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Q(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new vd(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new _d(s))})),t}uu(e){this.Ha=e.qs,this.Za=Q();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Mn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const vo="SyncEngine";class yE{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class EE{constructor(e){this.key=e,this.lu=!1}}class wE{constructor(e,t,s,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new un((l=>xh(l)),ui),this.Tu=new Map,this.Iu=new Set,this.du=new oe(x.comparator),this.Eu=new Map,this.Au=new ao,this.Ru={},this.Vu=new Map,this.mu=On.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function TE(n,e,t=!0){const s=bd(n);let r;const i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await yd(s,e,t,!0),r}async function IE(n,e){const t=bd(n);await yd(t,e,!0,!1)}async function yd(n,e,t,s){const r=await Uy(n.localStore,et(e)),i=r.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let l;return s&&(l=await bE(n,e,i,o==="current",r.resumeToken)),n.isPrimaryClient&&t&&hd(n.remoteStore,r),l}async function bE(n,e,t,s,r){n.gu=(E,v,R)=>(async function(M,V,X,q){let G=V.view.nu(X);G.Ds&&(G=await zc(M.localStore,V.query,!1).then((({documents:T})=>V.view.nu(T,G))));const ie=q&&q.targetChanges.get(V.targetId),Ue=q&&q.targetMismatches.get(V.targetId)!=null,ue=V.view.applyChanges(G,M.isPrimaryClient,ie,Ue);return Yc(M,V.targetId,ue._u),ue.snapshot})(n,E,v,R);const i=await zc(n.localStore,e,!0),o=new vE(e,i.qs),l=o.nu(i.documents),u=qs.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=o.applyChanges(l,n.isPrimaryClient,u);Yc(n,t,d._u);const p=new yE(e,t,o);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function AE(n,e,t){const s=j(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!ui(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Ca(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&uo(s.remoteStore,r.targetId),Va(s,r.targetId)})).catch(jn)):(Va(s,r.targetId),await Ca(s.localStore,r.targetId,!0))}async function SE(n,e){const t=j(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),uo(t.remoteStore,s.targetId))}async function RE(n,e,t){const s=OE(n);try{const r=await(function(o,l){const u=j(o),d=re.now(),p=l.reduce(((R,D)=>R.add(D.key)),Q());let E,v;return u.persistence.runTransaction("Locally write mutations","readwrite",(R=>{let D=_t(),M=Q();return u.Os.getEntries(R,p).next((V=>{D=V,D.forEach(((X,q)=>{q.isValidDocument()||(M=M.add(X))}))})).next((()=>u.localDocuments.getOverlayedDocuments(R,D))).next((V=>{E=V;const X=[];for(const q of l){const G=Uv(q,E.get(q.key).overlayedDocument);G!=null&&X.push(new hn(q.key,G,kh(G.value.mapValue),tt.exists(!0)))}return u.mutationQueue.addMutationBatch(R,d,X,l)})).next((V=>{v=V;const X=V.applyToLocalDocumentSet(E,M);return u.documentOverlayCache.saveOverlays(R,V.batchId,X)}))})).then((()=>({batchId:v.batchId,changes:Uh(E)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let d=o.Ru[o.currentUser.toKey()];d||(d=new oe(W)),d=d.insert(l,u),o.Ru[o.currentUser.toKey()]=d})(s,r.batchId,t),await Ws(s,r.changes),await _i(s.remoteStore)}catch(r){const i=go(r,"Failed to persist write");t.reject(i)}}async function Ed(n,e){const t=j(n);try{const s=await xy(t.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=t.Eu.get(i);o&&(ee(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?ee(o.lu,14607):r.removedDocuments.size>0&&(ee(o.lu,42227),o.lu=!1))})),await Ws(t,s,e)}catch(s){await jn(s)}}function Xc(n,e,t){const s=j(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const r=[];s.Pu.forEach(((i,o)=>{const l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){const u=j(o);u.onlineState=l;let d=!1;u.queries.forEach(((p,E)=>{for(const v of E.wa)v.va(l)&&(d=!0)})),d&&_o(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function PE(n,e,t){const s=j(n);s.sharedClientState.updateQueryState(e,"rejected",t);const r=s.Eu.get(e),i=r&&r.key;if(i){let o=new oe(x.comparator);o=o.insert(i,ke.newNoDocument(i,U.min()));const l=Q().add(i),u=new pi(U.min(),new Map,new oe(W),o,l);await Ed(s,u),s.du=s.du.remove(i),s.Eu.delete(e),yo(s)}else await Ca(s.localStore,e,!1).then((()=>Va(s,e,t))).catch(jn)}async function CE(n,e){const t=j(n),s=e.batch.batchId;try{const r=await Ly(t.localStore,e);Td(t,s,null),wd(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Ws(t,r)}catch(r){await jn(r)}}async function kE(n,e,t){const s=j(n);try{const r=await(function(o,l){const u=j(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let p;return u.mutationQueue.lookupMutationBatch(d,l).next((E=>(ee(E!==null,37113),p=E.keys(),u.mutationQueue.removeMutationBatch(d,E)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p))).next((()=>u.localDocuments.getDocuments(d,p)))}))})(s.localStore,e);Td(s,e,t),wd(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Ws(s,r)}catch(r){await jn(r)}}function wd(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Td(n,e,t){const s=j(n);let r=s.Ru[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function Va(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Id(n,s)}))}function Id(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(uo(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),yo(n))}function Yc(n,e,t){for(const s of t)s instanceof _d?(n.Au.addReference(s.key,e),DE(n,s)):s instanceof vd?(N(vo,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Id(n,s.key)):$(19791,{yu:s})}function DE(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(N(vo,"New document in limbo: "+t),n.Iu.add(s),yo(n))}function yo(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new x(ae.fromString(e)),s=n.mu.next();n.Eu.set(s,new EE(t)),n.du=n.du.insert(t,s),hd(n.remoteStore,new Ct(et(eo(t.path)),s,"TargetPurposeLimboResolution",ai.ue))}}async function Ws(n,e,t){const s=j(n),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{o.push(s.gu(u,e,t).then((d=>{var p;if((d||t)&&s.isPrimaryClient){const E=d?!d.fromCache:(p=t==null?void 0:t.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(u.targetId,E?"current":"not-current")}if(d){r.push(d);const E=lo.Es(u.targetId,d);i.push(E)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(u,d){const p=j(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(E=>P.forEach(d,(v=>P.forEach(v.Is,(R=>p.persistence.referenceDelegate.addReference(E,v.targetId,R))).next((()=>P.forEach(v.ds,(R=>p.persistence.referenceDelegate.removeReference(E,v.targetId,R)))))))))}catch(E){if(!zn(E))throw E;N(co,"Failed to update sequence numbers: "+E)}for(const E of d){const v=E.targetId;if(!E.fromCache){const R=p.Fs.get(v),D=R.snapshotVersion,M=R.withLastLimboFreeSnapshotVersion(D);p.Fs=p.Fs.insert(v,M)}}})(s.localStore,i))}async function VE(n,e){const t=j(n);if(!t.currentUser.isEqual(e)){N(vo,"User change. New user:",e.toKey());const s=await od(t.localStore,e);t.currentUser=e,(function(i,o){i.Vu.forEach((l=>{l.forEach((u=>{u.reject(new L(C.CANCELLED,o))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Ws(t,s.Bs)}}function NE(n,e){const t=j(n),s=t.Eu.get(e);if(s&&s.lu)return Q().add(s.key);{let r=Q();const i=t.Tu.get(e);if(!i)return r;for(const o of i){const l=t.Pu.get(o);r=r.unionWith(l.view.tu)}return r}}function bd(n){const e=j(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Ed.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=NE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=PE.bind(null,e),e.hu.J_=mE.bind(null,e.eventManager),e.hu.pu=gE.bind(null,e.eventManager),e}function OE(n){const e=j(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=CE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=kE.bind(null,e),e}class Kr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=mi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return My(this.persistence,new Vy,e.initialUser,this.serializer)}Du(e){return new ad(oo.Vi,this.serializer)}bu(e){return new zy}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Kr.provider={build:()=>new Kr};class ME extends Kr{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ee(this.persistence.referenceDelegate instanceof Wr,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new _y(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?Me.withCacheSize(this.cacheSizeBytes):Me.DEFAULT;return new ad((s=>Wr.Vi(s,t)),this.serializer)}}class Na{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Xc(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=VE.bind(null,this.syncEngine),await uE(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new dE})()}createDatastore(e){const t=mi(e.databaseInfo.databaseId),s=(function(i){return new Gy(i)})(e.databaseInfo);return(function(i,o,l,u){return new Xy(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,o,l){return new Zy(s,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>Xc(this.syncEngine,t,0)),(function(){return Hc.C()?new Hc:new By})())}createSyncEngine(e,t){return(function(r,i,o,l,u,d,p){const E=new wE(r,i,o,l,u,d);return p&&(E.fu=!0),E})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){const i=j(r);N(an,"RemoteStore shutting down."),i.Ia.add(5),await Hs(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Na.provider={build:()=>new Na};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LE{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):gt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jt="FirestoreClient";class xE{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=Ce.UNAUTHENTICATED,this.clientId=Ga.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{N(jt,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>(N(jt,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ot;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=go(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function oa(n,e){n.asyncQueue.verifyOperationInProgress(),N(jt,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await od(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Mt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{N("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Mt("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function Zc(n,e){n.asyncQueue.verifyOperationInProgress();const t=await FE(n);N(jt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Gc(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Gc(e.remoteStore,r))),n._onlineComponents=e}async function FE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){N(jt,"Using user provided OfflineComponentProvider");try{await oa(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===C.FAILED_PRECONDITION||r.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Mt("Error using user provided cache. Falling back to memory cache: "+t),await oa(n,new Kr)}}else N(jt,"Using default OfflineComponentProvider"),await oa(n,new ME(void 0));return n._offlineComponents}async function Ad(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(N(jt,"Using user provided OnlineComponentProvider"),await Zc(n,n._uninitializedComponentsProvider._online)):(N(jt,"Using default OnlineComponentProvider"),await Zc(n,new Na))),n._onlineComponents}function $E(n){return Ad(n).then((e=>e.syncEngine))}async function UE(n){const e=await Ad(n),t=e.eventManager;return t.onListen=TE.bind(null,e.syncEngine),t.onUnlisten=AE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=IE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=SE.bind(null,e.syncEngine),t}function jE(n,e,t={}){const s=new Ot;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const p=new LE({next:v=>{p.Ou(),o.enqueueAndForget((()=>pE(i,E)));const R=v.docs.has(l);!R&&v.fromCache?d.reject(new L(C.UNAVAILABLE,"Failed to get document because the client is offline.")):R&&v.fromCache&&u&&u.source==="server"?d.reject(new L(C.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(v)},error:v=>d.reject(v)}),E=new _E(eo(l.path),p,{includeMetadataChanges:!0,ka:!0});return fE(i,E)})(await UE(n),n.asyncQueue,e,t,s))),s.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sd(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eu=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rd="firestore.googleapis.com",tu=!0;class nu{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new L(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Rd,this.ssl=tu}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:tu;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=id;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<my)throw new L(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Y_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Sd((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Eo{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new nu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new nu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new z_;switch(s.type){case"firstParty":return new W_(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new L(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=eu.get(t);s&&(N("ComponentProvider","Removing Datastore"),eu.delete(t),s.terminate())})(this),Promise.resolve()}}function zE(n,e,t,s={}){var r;n=Dn(n,Eo);const i=Fn(e),o=n._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(yu(`https://${u}`),Eu("Firestore",!0)),o.host!==Rd&&o.host!==u&&Mt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:u,ssl:i,emulatorOptions:s});if(!Zt(d,l)&&(n._setSettings(d),s.mockUserToken)){let p,E;if(typeof s.mockUserToken=="string")p=s.mockUserToken,E=Ce.MOCK_USER;else{p=Gf(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);const v=s.mockUserToken.sub||s.mockUserToken.user_id;if(!v)throw new L(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");E=new Ce(v)}n._authCredentials=new B_(new vh(p,E))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wo{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new wo(this.firestore,e,this._query)}}class ve{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ns(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ve(this.firestore,e,this._key)}toJSON(){return{type:ve._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(zs(t,ve._jsonSchema))return new ve(e,s||null,new x(ae.fromString(t.referencePath)))}}ve._jsonSchemaVersion="firestore/documentReference/1.0",ve._jsonSchema={type:pe("string",ve._jsonSchemaVersion),referencePath:pe("string")};class Ns extends wo{constructor(e,t,s){super(e,t,eo(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ve(this.firestore,null,new x(e))}withConverter(e){return new Ns(this.firestore,e,this._path)}}function vi(n,e,...t){if(n=ye(n),arguments.length===1&&(e=Ga.newId()),X_("doc","path",e),n instanceof Eo){const s=ae.fromString(e,...t);return gc(s),new ve(n,null,new x(s))}{if(!(n instanceof ve||n instanceof Ns))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(ae.fromString(e,...t));return gc(s),new ve(n.firestore,n instanceof Ns?n.converter:null,new x(s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const su="AsyncQueue";class ru{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new cd(this,"async_queue_retry"),this.oc=()=>{const s=aa();s&&N(su,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=aa();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=aa();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Ot;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!zn(e))throw e;N(su,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,gt("INTERNAL UNHANDLED ERROR: ",iu(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const r=mo.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&$(47125,{hc:iu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function iu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class yi extends Eo{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new ru,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new ru(e),this._firestoreClient=void 0,await e}}}function BE(n,e){const t=typeof n=="object"?n:bu(),s=typeof n=="string"?n:Ur,r=La(t,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=Hf("firestore");i&&zE(r,...i)}return r}function Pd(n){if(n._terminated)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||qE(n),n._firestoreClient}function qE(n){var e,t,s;const r=n._freezeSettings(),i=(function(l,u,d,p){return new cv(l,u,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Sd(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new xE(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}})(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ze{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ze(Ie.fromBase64String(e))}catch(t){throw new L(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new ze(Ie.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:ze._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(zs(e,ze._jsonSchema))return ze.fromBase64String(e.bytes)}}ze._jsonSchemaVersion="firestore/bytes/1.0",ze._jsonSchema={type:pe("string",ze._jsonSchemaVersion),bytes:pe("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class To{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Te(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Io{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class st{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return W(this._lat,e._lat)||W(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:st._jsonSchemaVersion}}static fromJSON(e){if(zs(e,st._jsonSchema))return new st(e.latitude,e.longitude)}}st._jsonSchemaVersion="firestore/geoPoint/1.0",st._jsonSchema={type:pe("string",st._jsonSchemaVersion),latitude:pe("number"),longitude:pe("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:rt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(zs(e,rt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new rt(e.vectorValues);throw new L(C.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}rt._jsonSchemaVersion="firestore/vectorValue/1.0",rt._jsonSchema={type:pe("string",rt._jsonSchemaVersion),vectorValues:pe("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HE=/^__.*__$/;class WE{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new hn(e,this.data,this.fieldMask,t,this.fieldTransforms):new Bs(e,this.data,t,this.fieldTransforms)}}function Cd(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw $(40011,{Ec:n})}}class bo{constructor(e,t,s,r,i,o){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new bo(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Qr(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Cd(this.Ec)&&HE.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class GE{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||mi(e)}Dc(e,t,s,r=!1){return new bo({Ec:e,methodName:t,bc:s,path:Te.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function KE(n){const e=n._freezeSettings(),t=mi(n._databaseId);return new GE(n._databaseId,!!e.ignoreUndefinedProperties,t)}function QE(n,e,t,s,r,i={}){const o=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Nd("Data must be an object, but it was:",o,s);const l=Dd(s,o);let u,d;if(i.merge)u=new Ge(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const p=[];for(const E of i.mergeFields){const v=JE(e,E,t);if(!o.contains(v))throw new L(C.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);YE(p,v)||p.push(v)}u=new Ge(p),d=o.fieldTransforms.filter((E=>u.covers(E.field)))}else u=null,d=o.fieldTransforms;return new WE(new je(l),u,d)}class Ao extends Io{_toFieldTransform(e){return new Lv(e.path,new ks)}isEqual(e){return e instanceof Ao}}function kd(n,e){if(Vd(n=ye(n)))return Nd("Unsupported field value:",e,n),Dd(n,e);if(n instanceof Io)return(function(s,r){if(!Cd(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){const i=[];let o=0;for(const l of s){let u=kd(l,r.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=ye(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Nv(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=re.fromDate(s);return{timestampValue:Hr(r.serializer,i)}}if(s instanceof re){const i=new re(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Hr(r.serializer,i)}}if(s instanceof st)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof ze)return{bytesValue:Yh(r.serializer,s._byteString)};if(s instanceof ve){const i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:io(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof rt)return(function(o,l){return{mapValue:{fields:{[Ph]:{stringValue:Ch},[jr]:{arrayValue:{values:o.toArray().map((d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return to(l.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Ka(s)}`)})(n,e)}function Dd(n,e){const t={};return Th(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):cn(n,((s,r)=>{const i=kd(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Vd(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof re||n instanceof st||n instanceof ze||n instanceof ve||n instanceof Io||n instanceof rt)}function Nd(n,e,t){if(!Vd(t)||!Eh(t)){const s=Ka(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function JE(n,e,t){if((e=ye(e))instanceof To)return e._internalPath;if(typeof e=="string")return Od(n,e);throw Qr("Field path arguments must be of type string or ",n,!1,void 0,t)}const XE=new RegExp("[~\\*/\\[\\]]");function Od(n,e,t){if(e.search(XE)>=0)throw Qr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new To(...e.split("."))._internalPath}catch{throw Qr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Qr(n,e,t,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${s}`),o&&(u+=` in document ${r}`),u+=")"),new L(C.INVALID_ARGUMENT,l+n+u)}function YE(n,e){return n.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Md{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ve(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new ZE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Ld("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class ZE extends Md{data(){return super.data()}}function Ld(n,e){return typeof e=="string"?Od(n,e):e instanceof To?e._internalPath:e._delegate._internalPath}class e0{convertValue(e,t="none"){switch($t(e)){case 0:return null;case 1:return e.booleanValue;case 2:return he(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ft(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw $(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return cn(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;const i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[jr].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>he(o.doubleValue)));return new rt(i)}convertGeoPoint(e){return new st(he(e.latitude),he(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=li(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Rs(e));default:return null}}convertTimestamp(e){const t=xt(e);return new re(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=ae.fromString(e);ee(rd(s),9688,{name:e});const r=new Ps(s.get(1),s.get(3)),i=new x(s.popFirst(5));return r.isEqual(t)||gt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function t0(n,e,t){let s;return s=n?n.toFirestore(e):e,s}class ps{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Xt extends Md{constructor(e,t,s,r,i,o){super(e,t,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Cr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(Ld("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Xt._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Xt._jsonSchemaVersion="firestore/documentSnapshot/1.0",Xt._jsonSchema={type:pe("string",Xt._jsonSchemaVersion),bundleSource:pe("string","DocumentSnapshot"),bundleName:pe("string"),bundle:pe("string")};class Cr extends Xt{data(e={}){return super.data(e)}}class Is{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new ps(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Cr(this._firestore,this._userDataWriter,s.key,s,new ps(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(C.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{const u=new Cr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new ps(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{const u=new Cr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new ps(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let d=-1,p=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),p=o.indexOf(l.doc.key)),{type:n0(l.type),doc:u,oldIndex:d,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Is._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ga.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function n0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return $(61501,{type:n})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s0(n){n=Dn(n,ve);const e=Dn(n.firestore,yi);return jE(Pd(e),n._key).then((t=>a0(e,n,t)))}Is._jsonSchemaVersion="firestore/querySnapshot/1.0",Is._jsonSchema={type:pe("string",Is._jsonSchemaVersion),bundleSource:pe("string","QuerySnapshot"),bundleName:pe("string"),bundle:pe("string")};class r0 extends e0{constructor(e){super(),this.firestore=e}convertBytes(e){return new ze(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ve(this.firestore,null,t)}}function xd(n,e,t){n=Dn(n,ve);const s=Dn(n.firestore,yi),r=t0(n.converter,e);return Fd(s,[QE(KE(s),"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,tt.none())])}function i0(n){return Fd(Dn(n.firestore,yi),[new no(n._key,tt.none())])}function Fd(n,e){return(function(s,r){const i=new Ot;return s.asyncQueue.enqueueAndForget((async()=>RE(await $E(s),r,i))),i.promise})(Pd(n),e)}function a0(n,e,t){const s=t.docs.get(e._key),r=new r0(n);return new Xt(n,r,e._key,s,new ps(t.hasPendingWrites,t.fromCache),e.converter)}function $d(){return new Ao("serverTimestamp")}(function(e,t=!0){(function(r){Un=r})($n),Cn(new en("firestore",((s,{instanceIdentifier:r,options:i})=>{const o=s.getProvider("app").getImmediate(),l=new yi(new q_(s.getProvider("auth-internal")),new G_(o,s.getProvider("app-check-internal")),(function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new L(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ps(d.options.projectId,p)})(o,r),o);return i=Object.assign({useFetchStreams:t},i),l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),Vt(hc,dc,e),Vt(hc,dc,"esm2017")})();var o0="firebase",l0="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Vt(o0,l0,"app");const Ud={apiKey:"AIzaSyDYIuvL1DfwD6ZpZjWszqmplZx7t6l-OI8",authDomain:"appflora-89bd7.firebaseapp.com",projectId:"appflora-89bd7",storageBucket:"appflora-89bd7.firebasestorage.app",messagingSenderId:"820942688833",appId:"1:820942688833:web:00d44dcd3e64a541156cc0"},au=Object.entries(Ud).filter(([,n])=>!n).map(([n])=>n);if(au.length)throw new Error(`Configuração Firebase em falta: ${au.join(", ")}`);const jd=Iu(Ud),Oe=U_(jd),Ei=BE(jd);(function(){function n(e){const t=document.getElementById("app");if(!t||t.dataset.fatal)return;t.dataset.fatal="1",document.body.classList.remove("authed"),t.innerHTML='<div style="max-width:520px;margin:10vh auto;padding:24px;font-family:system-ui,sans-serif;color:#14221a"><h1 style="font-size:24px;margin:0 0 8px">A app não conseguiu abrir</h1><p style="color:#617268;margin:0 0 16px">Houve um erro ao arrancar. Os teus dados guardados neste browser não foram apagados.</p><pre style="white-space:pre-wrap;background:#e8f0e9;padding:12px;border-radius:12px;font-size:13px"></pre><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="fx-r" style="padding:12px 18px;border:0;border-radius:999px;background:#2a6b49;color:#fff;font:inherit;cursor:pointer">Tentar de novo</button><button id="fx-d" style="padding:12px 18px;border:0;border-radius:999px;background:#d8efe0;color:#2a6b49;font:inherit;cursor:pointer">Descarregar cópia dos dados</button><button id="fx-x" style="padding:12px 18px;border:0;border-radius:999px;background:#fbeccf;color:#a85f0e;font:inherit;cursor:pointer">Repor dados deste browser</button></div></div>',t.querySelector("pre").textContent=String(e);const s=r=>document.getElementById(r);s("fx-r").onclick=()=>location.reload(),s("fx-d").onclick=()=>{const r={};for(let l=0;l<localStorage.length;l++){const u=localStorage.key(l);r[u]=localStorage.getItem(u)}const i=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),o=document.createElement("a");o.href=i,o.download="floracabinet-dados-brutos.json",document.body.appendChild(o),o.click(),o.remove()},s("fx-x").onclick=()=>{if(confirm("Apagar os dados guardados deste browser (plantas, contas e sessão) e recomeçar?")){const r=[];for(let i=0;i<localStorage.length;i++)r.push(localStorage.key(i));r.forEach(i=>{/^fc/.test(i)&&localStorage.removeItem(i)}),location.reload()}}}window.addEventListener("error",e=>{window.__fcReady||n((e.message||"Erro")+(e.filename?" ("+e.filename.split("/").pop()+":"+e.lineno+")":""))})})();const c0={edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",x:"M6 6l12 12M18 6L6 18",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",eyeoff:"M3 3l18 18M10.600 6.200A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.200 3.900M6.600 6.600C3.600 8.400 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1M9.900 9.900a3 3 0 004.200 4.200",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",moon:"M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z",lock:"M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",info:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01",trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500V16h8v-2.500A6 6 0 0012 3z",out:"M9 4H5v16h4M16 8l4 4-4 4M20 12H9",img:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",home:"M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",box:"M3 4h18v4H3zM5 8v12h14V8M10 12h4",plant:"M4 4h16v16H4zM12 17v-6M12 11c0-3 2-4 4-4 0 3-2 4-4 4zM12 13c0-2-1.500-3-3.500-3 0 2.500 1.500 3 3.500 3z",sl:"M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6",scan:"M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 8h3v3H8zM13 13h3v3h-3z",bell:"M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4",drop:"M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z",ok:"M5 12l5 5 9-10",clock:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",wind:"M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7",th:"M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v6",cam:"M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",back:"M19 12H5M11 6l-6 6 6 6",heart:"M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z",gear:"M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1.500-3-2 .5-1.500-1.500.5-2-3-1.500L12 5 10 3.500 7 5l.5 2L6 8.500l-2-.5L2.500 11l2 1v1l-2 1L4 17l2-.5L7.500 18l-.5 2 3 1.500L12 20l2 1.500 3-1.500-.5-2 1.500-1.500 2 .5L21 14l-2-1z",plus:"M12 5v14M5 12h14",hist:"M3 12a9 9 0 109-9 9 9 0 00-7 3.500L3 8M3 3v5h5M12 8v4l3 2",refresh:"M20 11a8 8 0 10-2.5 5.6M20 4v7h-7",leaf:"M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8",flask:"M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3",up:"M12 19V5M6 11l6-6 6 6",dn:"M12 5v14M6 13l6 6 6-6",lay:"M4 5h16v14H4zM9 5v14M15 5v14",fan:"M12 12m-1 0a1 1 0 102 0 1 1 0 10-2 0M12 11C9 6 11 3 14 4c2 1 1 5-2 7zM13 12c5-3 8-1 7 2-1 2-5 1-7-2zM12 13c3 5 1 8-2 7-2-1-1-5 2-7zM11 12C6 15 3 13 4 10c1-2 5-1 7 2z",bm:"M6 3h12v18l-6-4-6 4zM12 8v4M10 10h4",tag:"M12 3l1.500 5 5 1.500-5 1.500L12 16l-1.500-5-5-1.500 5-1.500z",bad:"M5 19L19 5M7 5l12 12-2 2L5 7z"},O=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${c0[n]}"/></svg>`,z=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),dt={monstera:'<path d="M50 92C18 82 6 54 20 30 28 17 42 12 50 15c8-3 22 2 30 15 14 24 2 52-30 62z" fill="#3f8a5c"/><path d="M50 92V22M50 42l-20 7M50 42l20 7M50 60l-22 8M50 60l22 8" stroke="#e6f2e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',alocasia:'<path d="M50 8C72 30 82 62 50 94 18 62 28 30 50 8z" fill="#2f5d45"/><path d="M50 14V90M50 40l-15 14M50 40l15 14M50 62l-10 10M50 62l10 10" stroke="#d3e5d7" stroke-width="2.5" fill="none" stroke-linecap="round"/>',philo:'<path d="M50 92C20 72 6 50 18 30c10-14 26-8 32 6 6-14 22-20 32-6 12 20-2 42-32 62z" fill="#4d8f5f"/><path d="M50 92V38M50 58l-15-11M50 58l15-11" stroke="#e1efdc" stroke-width="3" fill="none" stroke-linecap="round"/>'},ms=n=>Object.assign({steps:["Toca no substrato: se os primeiros centímetros estiverem secos, é altura de regar.","Rega devagar e de forma uniforme, até escorrer pelos furos de drenagem.","Deixa escorrer 15 minutos e despeja a água do prato.","Evita molhar as folhas ao fim do dia, para prevenir fungos."],sede:["Folhas a enrolar ou murchas","Substrato a afastar-se do vaso","Pontas castanhas e secas"],exc:["Folhas amarelas e moles","Cheiro a mofo no substrato","Pequenos mosquitos no vaso"],tox:"Tóxica para animais e crianças se ingerida (oxalato de cálcio). Mantém fora do seu alcance."},n),vr={1:ms({luz:"Luz brilhante indireta, sem sol direto",temp:"18–27°C",hum:"60–80%",freq:"A cada 5–7 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite, fibra de coco e turfa",fert:"NPK 10-10-10 a 25%, de 2 em 2 semanas na primavera e verão",dicas:["No inverno pode entrar em dormência: reduz a rega e não entres em pânico se perder folhas.","Gosta de humidade alta: agrupa plantas ou usa o humidificador.","Limpa as folhas com um pano húmido."],probs:["Pontas secas: humidade baixa","Folhas amarelas: excesso de rega","Teias finas: ácaros, isola e limpa a planta"]}),2:ms({luz:"Luz brilhante indireta; tolera luz média",temp:"18–30°C",hum:"50–70%",freq:"A cada 7–10 dias",agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:"Quando os 3–5 cm de topo estiverem secos",subs:"Mistura arejada com casca de pinheiro, perlite e composto",fert:"Fertilizante equilibrado diluído, de 3 em 3 semanas na época de crescimento",dicas:["Dá-lhe um tutor de musgo para folhas maiores e mais fendidas.","Roda o vaso para um crescimento uniforme.","Limpa o pó das folhas para melhorar a luz captada."],probs:["Folhas sem fendas: pouca luz","Pontas castanhas: ar seco","Folhas caídas: sede ou excesso de rega"]}),3:ms({luz:"Luz média a brilhante indireta",temp:"18–28°C",hum:"60–80%",freq:"A cada 4–6 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Fibra de coco, casca de pinheiro, perlite e carvão hortícola",fert:"Fertilizante diluído a 25% de 2 em 2 semanas",dicas:["Gosta de trepar: usa um tutor de musgo para folhas maiores.","Borrifar ajuda, mas não substitui a humidade do ar.","As folhas novas saem aveludadas: evita tocar-lhes."],probs:["Folhas pequenas: falta de apoio ou luz","Bordos castanhos: ar seco","Amarelecimento: excesso de rega"]}),4:ms({luz:"Luz brilhante indireta; sol direto queima as áreas claras",temp:"20–28°C",hum:"60–70%",freq:"A cada 6–8 dias",agua:"Desmineralizada com pH 6.0–6.5",teste:"Quando os 3–4 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite e fibra de coco",fert:"NPK 10-10-10 a 25% de 2 em 2 semanas na época de crescimento",dicas:["Se as folhas ficarem mais verdes, aumenta a luz indireta.","Corta folhas totalmente brancas: não fazem fotossíntese.","Mantém o ar a circular para evitar fungos."],probs:["Manchas castanhas: sol direto","Folhas verdes: pouca luz","Pontas secas: humidade baixa"]})},u0=()=>{const n=new Date().getHours();return n<12?"Bom dia":n<20?"Boa tarde":"Boa noite"},ou=["Roda os vasos um quarto de volta por semana para crescerem de forma uniforme.","Água à temperatura ambiente evita choques nas raízes.","Limpa as folhas grandes com um pano húmido: respiram melhor.","Em dias quentes, verifica o substrato mais cedo.","Folhas novas pequenas? Aumenta a luz indireta.","Nunca deixes água parada no prato do vaso.","Fertiliza só na época de crescimento: primavera e verão."],h0=n=>{const t=+(2*Math.PI*34).toFixed(1);return`<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" class="rt"/><circle cx="42" cy="42" r="34" class="rf" style="--c:${t}" stroke-dasharray="${t}" stroke-dashoffset="${(t*(1-n/100)).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" class="rn">${Math.round(n)}%</text></svg>`},Jr=(n,e,t,s)=>`<label class="field"><span>${e}</span><div class="pw"><input id="${n}" type="password" placeholder="${t}" autocomplete="${s}" required><button type="button" class="eye" data-a="eye" data-t="${n}" aria-label="Mostrar palavra-passe">${O("eye")}</button></div></label>`;function d0(n){const e=n.getBoundingClientRect(),t=document.createElement("div");t.className="splash",t.style.left=e.left+e.width/2+"px",t.style.top=e.top+e.height/2+"px",t.innerHTML=Array.from({length:8},(s,r)=>`<i style="--a:${r*45}deg;--d:${34+r%3*14}px"></i>`).join(""),document.body.appendChild(t),setTimeout(()=>t.remove(),900)}function f0(n,e,t){const s=new Image;s.onload=()=>{const r=Math.min(1,e/Math.max(s.width,s.height)),i=document.createElement("canvas");i.width=Math.round(s.width*r),i.height=Math.round(s.height*r),i.getContext("2d").drawImage(s,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.82))},s.src=n}function p0(){const n={login:["Entrar","Que bom ver-te de novo","Entra para acompanhar o armário e o cuidado das plantas."],signup:["Criar conta","Criar conta","Configura o teu perfil e começa a cuidar do teu ecossistema."],recover:["Recuperar","Recuperar palavra-passe","Recebe um link de redefinição no teu e-mail."]},e=m.authView in n?m.authView:"login",t=n[e];return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${dt.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${dt.philo}</svg><svg class="deco a3" viewBox="0 0 100 100">${dt.alocasia}</svg><h2>O teu pequeno jardim interior, sempre cuidado.</h2><p>Acompanha a rega, a luz e a saúde de cada planta num só lugar.</p></div><div class="auth-pane"><div class="auth-card"><button class="ib auth-theme" data-a="theme-cycle" aria-label="Alternar tema claro/escuro">${O(Kd()?"sun":"moon")}</button>
 <div class="auth-brand"><div class="brand-mark">${O("plant")}</div><div><div class="lbl auth-kicker">FloraCabinet</div><div class="auth-title">${t[1]}</div></div></div><p class="auth-subtitle">${t[2]}</p>
 <div class="auth-tabs">${Object.keys(n).map(s=>`<button class="auth-tab ${e===s?"active":""}" data-a="auth-mode" data-v="${s}">${n[s][0]}</button>`).join("")}</div>
 ${e==="login"?`<form class="auth-form" id="login-form"><label class="field"><span>E-mail</span><input id="login-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${Jr("login-password","Palavra-passe","••••••••","current-password")}<button class="btn w auth-btn" type="submit" data-a="auth-login">${O("ok")}Entrar</button></form>`:""}
 ${e==="signup"?`<form class="auth-form" id="signup-form"><label class="field"><span>Nome</span><input id="signup-name" type="text" placeholder="Sofia Silva" autocomplete="name" required></label><label class="field"><span>E-mail</span><input id="signup-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${Jr("signup-password","Palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn w auth-btn" type="submit" data-a="auth-signup">${O("plant")}Criar conta</button></form>`:""}
 ${e==="recover"?`<form class="auth-form" id="recover-form"><label class="field"><span>E-mail</span><input id="recover-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label><button class="btn soft w auth-btn" type="submit" data-a="auth-recover">${O("drop")}Enviar link de recuperação</button></form>`:""}
 <div class="auth-foot"><span>${e==="login"?"Ainda não tens conta?":"Já tens conta?"}</span><button class="inline-action" data-a="auth-mode" data-v="${e==="login"?"signup":"login"}">${e==="login"?"Criar conta":"Entrar agora"}</button></div></div></div></div>`}const So=()=>z((m.sessionUser&&m.sessionUser.name||"?").trim().charAt(0).toUpperCase()),on=n=>String(n||"").trim().toLowerCase(),wi=n=>{const e=n||new Date;return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},ce=()=>wi(),bn=(n,e)=>{const[t,s,r]=n.split("-").map(Number);return wi(new Date(t,s-1,r+e))},Os=(n,e)=>{const t=s=>{const[r,i,o]=s.split("-").map(Number);return Date.UTC(r,i-1,o)};return Math.round((t(e)-t(n))/864e5)},la=n=>{if(!n)return"—";const[e,t,s]=n.split("-");return s+"/"+t+"/"+e},lu=n=>{const e=Math.round((Date.now()-n)/6e4);if(e<1)return"Agora";if(e<60)return"Há "+e+" min";const t=Math.round(e/60);if(t<24)return"Há "+t+" h";const s=Math.round(t/24);return s===1?"Ontem":"Há "+s+" dias"},m0=n=>{const[e,t,s]=n.split("-").map(Number);return n===ce()?Date.now():new Date(e,t-1,s,12).getTime()},g0=(n,e,t,s,r,i,o)=>ms({luz:n,temp:e,hum:t,freq:s,agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:r,subs:i,fert:"Fertilizante diluído a 50%, uma vez por mês na época de crescimento",dicas:[o,"Roda o vaso para um crescimento uniforme.","Verifica sempre o substrato antes de regar."],probs:["Folhas amarelas: excesso de rega","Pontas secas: ar seco ou pouca água","Crescimento fraco: pouca luz"]}),Z=["Folhagem tropical","Árvores e arbustos","Suculentas e cactos","Fetos e trepadeiras","Aromáticas","Flores","Outra"],ne=(n,e,t,s,r,i,o,l,u,d,p,E,v)=>({n,cat:e,w:t,art:s,freq:r,ml:i,care:g0(o,l,u,d,p,E,v)}),fe={alocasia:{n:"Alocasia Frydek",cat:Z[0],w:"Alocasia_micholitziana",art:"alocasia",freq:6,ml:150,care:vr[1]},alocasia_z:ne("Alocasia Zebrina",Z[0],"Alocasia_zebrina","alocasia",6,150,"Luz brilhante indireta","18–27°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro e perlite","Folhas amarelas no inverno são normais: reduz a rega."),monstera:{n:"Monstera deliciosa",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:8,ml:250,care:vr[2]},monstera_a:ne("Monstera adansonii (queijo-suíço)",Z[0],"Monstera_adansonii","monstera",7,200,"Luz brilhante indireta","18–28°C","50–70%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Arejado, com casca de pinheiro","Dá-lhe um tutor para trepar e ter folhas maiores."),thai:{n:"Monstera Thai Constellation",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:7,ml:150,care:vr[4]},philo:{n:"Philodendron melanochrysum",cat:Z[0],w:"Philodendron_melanochrysum",art:"philo",freq:5,ml:0,care:vr[3]},filodendro:ne("Filodendro-coração (P. hederaceum)",Z[0],"Philodendron_hederaceum","philo",7,200,"Luz indireta; tolera pouca luz","16–28°C","40–60%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Universal com perlite","Propaga-se facilmente em água."),calathea:ne("Calateia (Calathea)",Z[0],"Calathea","monstera",5,200,"Luz indireta suave","18–26°C","60–80%","A cada 4–6 dias","Mantém o substrato ligeiramente húmido","Rico e arejado","Usa água sem calcário: é muito sensível."),peperomia:ne("Peperomia",Z[0],"Peperomia","herb",10,100,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando metade do substrato estiver seco","Leve e muito arejado","As folhas carnudas guardam água: evita o excesso."),pilea:ne("Pilea (planta-do-dinheiro)",Z[0],"Pilea_peperomioides","herb",7,120,"Luz brilhante indireta","15–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal e drenante","Roda o vaso para crescer direita."),zamio:ne("Zamioculca",Z[0],"Zamioculcas","monstera",14,150,"Luz indireta; tolera pouca luz","18–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver seco em profundidade","Arejado e drenante","Guarda água nos rizomas: prefere secura."),tradescantia:ne("Tradescância",Z[0],"Tradescantia_zebrina","herb",6,150,"Luz brilhante indireta","12–27°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e leve","Corta as pontas para ficar mais cheia."),espada:ne("Espada-de-São-Jorge",Z[0],"Dracaena_trifasciata","alocasia",14,150,"Pouca a muita luz","15–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver totalmente seco","Drenante, com areia grossa","Rega pouco: apodrece com excesso de água."),dracena:ne("Dracena (Dracaena)",Z[0],"Dracaena_fragrans","alocasia",10,200,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","É sensível ao flúor: usa água da chuva se puderes."),paz:ne("Lírio-da-paz (Spathiphyllum)",Z[0],"Spathiphyllum","monstera",5,250,"Luz indireta; tolera pouca luz","18–27°C","50–70%","A cada 4–6 dias","Quando o topo estiver seco ou as folhas descaírem ligeiramente","Rico em matéria orgânica, bem drenado","Descai quando tem sede e recupera depois da rega."),clorofito:ne("Planta-aranha (Chlorophytum)",Z[0],"Chlorophytum_comosum","herb",7,200,"Luz indireta","13–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal com perlite","Pontas castanhas costumam vir do calcário da água."),ficus_l:ne("Figueira-lira (Ficus lyrata)",Z[1],"Ficus_lyrata","monstera",7,300,"Luz brilhante indireta","18–27°C","40–60%","A cada 6–8 dias","Quando os 3–5 cm de topo estiverem secos","Arejado, com casca de pinheiro e perlite","Não a mudes de sítio com frequência: perde folhas."),ficus_e:ne("Seringueira (Ficus elastica)",Z[1],"Ficus_elastica","monstera",8,300,"Luz brilhante indireta","16–28°C","40–60%","A cada 7–10 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","Limpa as folhas largas com um pano húmido."),suculenta:ne("Suculenta (Echeveria)",Z[2],"Echeveria","succ",14,60,"Muita luz, algum sol direto","10–30°C","20–40%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante: areia, perlite e terra de cacto","No inverno rega ainda menos."),aloe:ne("Aloé vera",Z[2],"Aloe_vera","succ",14,100,"Muita luz","13–27°C","30–50%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante (terra de cacto)","Rega pouco no inverno."),cacto:ne("Cacto",Z[2],"Cactaceae","cactus",21,50,"Sol direto ou muita luz","10–35°C","10–40%","A cada 3 semanas","Quando o substrato estiver seco em profundidade","Muito drenante, com areia","No inverno quase não precisa de água."),samamb:ne("Samambaia",Z[3],"Nephrolepis_exaltata","fern",3,200,"Luz indireta, sem sol direto","16–24°C","60–80%","A cada 3–4 dias","Mantém o substrato ligeiramente húmido","Rico em matéria orgânica","Borrifa e agrupa com outras plantas."),jiboia:ne("Jiboia (Epipremnum)",Z[3],"Epipremnum_aureum","philo",7,200,"Luz indireta; tolera pouca luz","16–30°C","40–60%","A cada 7–10 dias","Quando os 3 cm de topo estiverem secos","Substrato universal com perlite","Corta as pontas para ficar mais densa."),hera:ne("Hera (Hedera helix)",Z[3],"Hedera_helix","fern",6,150,"Luz indireta","10–24°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e drenante","Prefere ambientes frescos."),manjericao:ne("Manjericão",Z[4],"Basil","herb",3,150,"Muita luz, algum sol","18–30°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e bem drenado","Colhe as pontas para ramificar mais."),hortela:ne("Hortelã",Z[4],"Mentha","herb",3,200,"Luz brilhante, sol da manhã","10–25°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e húmido, mas drenante","Planta num vaso só dela: espalha-se muito."),orquidea:ne("Orquídea (Phalaenopsis)",Z[5],"Phalaenopsis","herb",7,100,"Luz brilhante indireta","18–28°C","50–70%","A cada 7–10 dias","Quando as raízes ficarem prateadas","Casca de pinheiro grossa","Rega por imersão 10–15 min e deixa escorrer bem."),begonia:ne("Begónia",Z[5],"Begonia","herb",5,150,"Luz brilhante indireta","16–24°C","50–70%","A cada 4–6 dias","Quando os 2 cm de topo estiverem secos","Leve e drenante","Evita molhar as folhas."),anturio:ne("Antúrio (Anthurium)",Z[5],"Anthurium","monstera",6,150,"Luz brilhante indireta","18–28°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro","Humidade alta mantém as flores durante mais tempo."),bromelia:ne("Bromélia (Guzmania)",Z[5],"Guzmania","succ",7,100,"Luz brilhante indireta","18–27°C","50–70%","A cada 7 dias",'Mantém um pouco de água no "copo" central',"Muito leve e arejado","Renova a água do centro para não apodrecer."),outra:ne("Outra planta",Z[6],"","monstera",7,150,"Luz indireta","18–27°C","40–60%","Conforme o substrato","Quando os primeiros centímetros estiverem secos","Substrato universal arejado","Observa a planta e ajusta a rega à estação.")};Object.assign(dt,{succ:'<path d="M50 88C34 74 30 52 50 36c20 16 16 38 0 52z" fill="#5aa070"/><path d="M50 88C28 82 16 62 24 46c14 2 26 16 26 42z" fill="#4a8f62"/><path d="M50 88C72 82 84 62 76 46c-14 2-26 16-26 42z" fill="#4a8f62"/><path d="M50 90C30 90 12 80 8 66c14-2 32 6 42 24z" fill="#3f8556"/><path d="M50 90c20 0 38-10 42-24-14-2-32 6-42 24z" fill="#3f8556"/>',cactus:'<path d="M42 92V40a8 8 0 0116 0v52z" fill="#4d9a63"/><path d="M42 68H32a8 8 0 01-8-8V48a6 6 0 0112 0v10h6z" fill="#4d9a63"/><path d="M58 60h8a8 8 0 008-8V40a6 6 0 00-12 0v10h-4z" fill="#4d9a63"/><path d="M50 34v54" stroke="#2f6b45" stroke-width="2" fill="none"/>',fern:'<g stroke="#3f8a5c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M50 90V12M50 86c-14-4-24-14-28-26M50 86c14-4 24-14 28-26M50 68c-12-4-20-12-24-22M50 68c12-4 20-12 24-22M50 50c-10-3-16-10-20-18M50 50c10-3 16-10 20-18M50 32c-6-2-10-6-12-12M50 32c6-2 10-6 12-12"/></g>',herb:'<path d="M50 92V52" stroke="#3f8a5c" stroke-width="3" fill="none"/><path d="M50 58C34 58 22 46 22 30c16 0 28 10 28 28z" fill="#5aa070"/><path d="M50 58c16 0 28-12 28-28-16 0-28 10-28 28z" fill="#4d9a63"/><path d="M50 42C42 36 40 24 50 14c10 10 8 22 0 28z" fill="#6bb27c"/>'});const _0={alocasia:"img/alocasia-frydek.jpg",monstera:"https://commons.wikimedia.org/wiki/Special:FilePath/Monstera_deliciosa2.jpg?width=700",philo:"https://commons.wikimedia.org/wiki/Special:FilePath/Philodendron_melanochrysum_10zz.jpg?width=700",thai:"img/monstera-thai-constellation.jpg"},Xr={prateleira:["lay","Prateleira"],sala:["home","Sala"],varanda:["sun","Varanda"],estufa:["leaf","Estufa"],outro:["box","Outro"]},zd={water:"drop",fert:"flask",spray:"wind",prune:"bad",repot:"plant",leaf:"leaf",note:"bm",diag:"info"},Ro=[["water","Rega"],["fert","Fertilização"],["spray","Pulverização"],["prune","Poda"],["repot","Transplante / substrato"],["leaf","Nova folha"],["note","Nota"]],yr=(()=>{try{return JSON.parse(localStorage.getItem("fc_wimg")||"{}")}catch{return{}}})(),ca={};function Bd(n){const e=JSON.parse(n.dataset.f||"[]");e.length?(n.dataset.f=JSON.stringify(e.slice(1)),n.src=e[0]):(n.remove(),Po())}window.imgFail=Bd;function Po(){!document.querySelectorAll||typeof fetch>"u"||document.querySelectorAll(".ph[data-w]").forEach(n=>{const e=n.dataset.w;if(!e||n.querySelector("img"))return;const t=s=>{if(!s||n.querySelector("img"))return;const r=document.createElement("img");r.alt=n.dataset.alt||"",r.loading="lazy",r.src=s.u,r.dataset.f=JSON.stringify(s.s&&s.s!==s.u?[s.s]:[]),r.onerror=function(){Bd(this)},n.appendChild(r)};if(yr[e]!==void 0){t(yr[e]);return}ca[e]||(ca[e]=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(e)).then(s=>s.ok?s.json():null).then(s=>{if(!s)return null;const r=s.thumbnail&&s.thumbnail.source,i=r?{u:r.replace(/\/\d+px-/,"/640px-"),s:r}:null;yr[e]=i;try{localStorage.setItem("fc_wimg",JSON.stringify(yr))}catch{}return i}).catch(()=>null)),ca[e].then(t)})}const Ms=(n,e="")=>{const t=fe[n.sp]||fe.outra,s=m.photos[n.id]||_0[n.sp];return`<div class="ph ${e}" data-w="${t.w||""}" data-alt="${z(n.n)}"><svg viewBox="0 0 100 100" aria-hidden="true">${dt[t.art]||dt.monstera}</svg>${s?`<img src="${s}" alt="${z(n.n)}" loading="lazy" onerror="imgFail(this)">`:""}</div>`},qd=["theme","notifDay"],qn=["plants","shelves","waters","streak","lastDay","avatar","photos","remind","tips"],Hd=["plants","shelves","waters","streak","lastDay","remind","tips"],ln=n=>"fc_u_"+on(n),Yt=()=>({plants:[],shelves:[{id:"s1",n:"Sala",type:"sala",d:""}],waters:0,streak:0,lastDay:null,avatar:null,photos:{},remind:!0,tips:!0});function v0(){const n=ce(),e=t=>Date.now()-t*864e5;return Object.assign(Yt(),{shelves:[{id:"s1",n:"Prateleira 1 – Superior",type:"prateleira",d:"Monsteras e filodendros"},{id:"s2",n:"Prateleira 2 – Central",type:"prateleira",d:"Alocasias e begónias"},{id:"s3",n:"Prateleira 3 – Inferior",type:"prateleira",d:"Propagações e musgos"}],plants:[{id:1,n:"Alocasia Frydek",sp:"alocasia",shelf:"s1",ml:150,freq:6,last0:bn(n,-6),note:"Substrato seco à superfície",h:[]},{id:2,n:"Monstera Deliciosa",sp:"monstera",shelf:"s2",ml:250,freq:8,last0:bn(n,-6),h:[]},{id:3,n:"Philodendron Melanochrysum",sp:"philo",shelf:"s3",ml:0,freq:5,last0:bn(n,-2),h:[]},{id:4,n:"Monstera Thai Constellation",sp:"thai",shelf:"s1",ml:150,freq:7,last0:bn(n,-4),fav:!0,hum:76,temp:24,soil:58,readAt:Date.now(),h:[{id:"a1",k:"water",t:"Rega leve (150ml)",d:"Água desmineralizada + pH 6.2",ts:e(4)},{id:"a2",k:"leaf",t:"Nova folha detetada",d:"Comprovada fenestração precoce",ts:e(5)},{id:"a3",k:"fert",t:"Fertilização suave",d:"Solução NPK 10-10-10 a 25%",ts:e(12)}]}]})}let m=Object.assign({tab:"home",plant:null,ptab:"resumo",hist:!1,q:"",f:"all",m:null,sym:[],sp:null,photo:null,hf:"all",pop:!1,swap:!1,theme:"auto",loggedIn:!1,sessionUser:null,authView:"login",notifDay:null},Yt()),He=!0,Yr=null,gs=null;const Fe=n=>m.plants.find(e=>String(e.id)===String(n)),Ln=n=>n.ml?n.ml+"ml":"borrifar",xn=n=>(m.shelves.find(e=>e.id===n.shelf)||{n:"Sem espaço"}).n;function Ti(n){const e=t=>n.h.filter(s=>s.k===t).map(s=>wi(new Date(s.ts))).sort();n.last=[n.last0,...e("water")].filter(Boolean).sort().pop(),n.lastFert=e("fert").pop()||null,n.lastRepot=e("repot").pop()||null}const Ii=n=>n.freq-Os(n.last,ce()),qt=()=>m.plants.forEach(n=>{n.days=Ii(n)});function bi(n,e,t,s,r){n.h.unshift({id:"h"+Date.now()+Math.random().toString(36).slice(2,6),k:e,t,d:s||"",ts:r||Date.now()}),n.h.sort((i,o)=>o.ts-i.ts),Ti(n),n.days=Ii(n)}function Zr(){const n=ce(),e={1:"alocasia",2:"monstera",3:"philo",4:"thai"},t=i=>i&&typeof i=="object";m.shelves=(Array.isArray(m.shelves)?m.shelves:[]).filter(t).map((i,o)=>({id:String(i.id||"s"+(o+1)),n:String(i.n||"Espaço"),type:i.type||"prateleira",d:String(i.d||"")})),m.photos=t(m.photos)?m.photos:{},m.plants=(Array.isArray(m.plants)?m.plants:[]).filter(t),m.waters=+m.waters||0,m.streak=+m.streak||0,m.remind=m.remind!==!1,m.tips=m.tips!==!1;const s=i=>{if(m.shelves.some(l=>l.id===i))return i;const o=/Superior/.test(i||"")?0:/Central/.test(i||"")?1:/Base|Inferior/.test(i||"")?2:-1;return(o>=0&&m.shelves[o]?m.shelves[o]:m.shelves[0]||{}).id||""},r={};m.plants.forEach((i,o)=>{for(i.id=+i.id||Date.now()+o;r[i.id];)i.id++;r[i.id]=1,i.n=String(i.n||"Planta"),i.sp=fe[i.sp]?i.sp:e[i.id]||"outra";const l=fe[i.sp];if(i.freq=+i.freq>0?+i.freq:l.freq,i.ml==null||isNaN(+i.ml)){const d=/(\d+)\s*ml/i.exec(i.how||"");i.ml=d?+d[1]:i.how?0:l.ml}else i.ml=+i.ml;i.shelf=s(i.shelf);const u=i.days!=null&&!isNaN(+i.days)?+i.days:null;/^\d{4}-\d{2}-\d{2}$/.test(i.last0||"")||(i.last0=u!=null?bn(n,-(i.freq-u)):n),i.h=(Array.isArray(i.h)?i.h:[]).filter(t).map((d,p)=>{if(d.k&&+d.ts>0)return d;const E=d.k||(d.i==="drop"?"water":d.i==="flask"?"fert":d.i==="leaf"?"leaf":"note");let v=+d.ts>0?+d.ts:Date.now();const R=String(d.w||"");if(!(+d.ts>0))if(/Ontem/.test(R))v-=864e5;else{const D=/(\d+)\s*dias/.exec(R);D&&(v-=D[1]*864e5)}return{id:String(d.id||"h"+i.id+"_"+p),k:E,t:String(d.t||"Registo"),d:String(d.d||""),ts:v}}),i.tasks=(Array.isArray(i.tasks)?i.tasks:[]).filter(t),i.fav=!!i.fav,delete i.how,Ti(i),i.days=Ii(i)})}function y0(n){let e=null,t=null;try{t=localStorage.getItem(ln(n)),e=JSON.parse(t||"null")}catch{e=null}if(t&&!(e&&typeof e=="object")){try{localStorage.setItem("fc_bak_"+Date.now(),t)}catch{}e=null}const s=!!(e&&typeof e=="object");(!e||typeof e!="object")&&(e=!t&&/^sofia@flora\.com$/i.test(String(n).trim())?v0():Yt());const r=Yt();qn.forEach(i=>{m[i]=e[i]!==void 0&&e[i]!==null?e[i]:r[i]});try{Zr()}catch{try{localStorage.setItem("fc_bak_"+Date.now(),JSON.stringify(e))}catch{}Object.assign(m,Yt()),Zr()}return s}try{const n=JSON.parse(localStorage.getItem("fc")||"null");if(n){const e=n.sessionUser&&n.sessionUser.email||"sofia@flora.com";if(n.plants&&!localStorage.getItem(ln(e))){const t={};if(qn.forEach(s=>{n[s]!==void 0&&(t[s]=n[s])}),n.fav&&t.plants){const s=t.plants.find(r=>r.id===4);s&&(s.fav=!0)}localStorage.setItem(ln(e),JSON.stringify(t))}localStorage.setItem("fc_s",JSON.stringify({loggedIn:n.loggedIn,sessionUser:n.sessionUser,theme:n.theme||"auto"})),localStorage.removeItem("fc")}}catch{}try{const n=JSON.parse(localStorage.getItem("fc_s")||"null");n&&qd.forEach(e=>{n[e]!==void 0&&(m[e]=n[e])})}catch{}try{localStorage.removeItem("fc_accounts")}catch(n){console.error("Não foi possível remover contas locais antigas.",n)}let ft=!1,ei;const ti=()=>{try{const n={};if(qd.forEach(e=>n[e]=m[e]),localStorage.setItem("fc_s",JSON.stringify(n)),m.loggedIn&&m.sessionUser){const e={};qn.forEach(t=>e[t]=m[t]),localStorage.setItem(ln(m.sessionUser.email),JSON.stringify(e))}}catch{H("Sem espaço para guardar. Exporta um backup e reduz as fotos.")}Gd()},B=n=>document.querySelector(n);let cu;function H(n,e){const t=B("#toast");t&&(Yr=e||null,t.innerHTML=`<span>${z(n)}</span>${e?'<button data-a="undo">Desfazer</button>':""}`,t.classList.add("on"),clearTimeout(cu),cu=setTimeout(()=>{t.classList.remove("on"),Yr=null},e?5500:2600))}function Be(n,e){console.error(n,e),H({"auth/email-already-in-use":"Este e-mail já está associado a uma conta.","auth/invalid-email":"O endereço de e-mail não é válido.","auth/invalid-credential":"E-mail ou palavra-passe inválidos.","auth/weak-password":"A palavra-passe deve ter pelo menos 6 caracteres.","auth/too-many-requests":"Demasiadas tentativas. Tenta novamente mais tarde.","auth/network-request-failed":"Sem ligação à internet. Verifica a tua ligação.","auth/operation-not-allowed":"Ativa o fornecedor E-mail/palavra-passe na Firebase Console.","auth/requires-recent-login":"Por segurança, termina sessão e volta a entrar antes de repetir.","permission-denied":"O Firestore recusou o acesso. Confirma que publicaste as regras de segurança."}[e&&e.code]||`${n} Tenta novamente.`)}function Wd(){const n={};return Hd.forEach(e=>n[e]=m[e]),JSON.parse(JSON.stringify(n))}function Gd(){!ft||!Oe.currentUser||!m.loggedIn||(clearTimeout(ei),ei=setTimeout(async()=>{const n=Oe.currentUser;if(!(!ft||!n||!m.loggedIn))try{await xd(vi(Ei,"users",n.uid),{state:Wd(),updatedAt:$d()})}catch(e){Be("Não foi possível sincronizar com o Firestore. Os dados continuam guardados neste dispositivo.",e)}},700))}function E0(n){const e=Yt();Hd.forEach(t=>{m[t]=n[t]!==void 0?n[t]:e[t]}),Zr()}function w0(){const n=document.documentElement;m.theme==="auto"?n.removeAttribute("data-theme"):n.setAttribute("data-theme",m.theme)}const Kd=()=>m.theme==="dark"||m.theme==="auto"&&!!window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;function Co(){const n=[];m.plants.forEach(t=>{const s=Ii(t);s<0?n.push({k:"over",p:t,t:"Rega atrasada há "+-s+(s===-1?" dia":" dias")}):s===0&&n.push({k:"today",p:t,t:"Regar hoje"}),t.lastFert&&Os(t.lastFert,ce())>=14&&n.push({k:"fert",p:t,t:"Última fertilização há "+Os(t.lastFert,ce())+" dias"}),(t.tasks||[]).filter(r=>!r.done).forEach(r=>n.push({k:"task",p:t,t:r.t,id:r.id}))});const e={over:0,today:1,task:2,fert:3};return n.sort((t,s)=>e[t.k]-e[s.k])}function Ai(){if(!m.loggedIn||!m.remind||!("Notification"in window)||Notification.permission!=="granted")return;const n=ce();if(m.notifDay===n)return;const e=Co().filter(t=>t.k!=="fert");if(e.length){m.notifDay=n,ti();try{new Notification("FloraCabinet",{body:e.length+(e.length===1?" tarefa pendente: ":" tarefas pendentes: ")+e.slice(0,3).map(t=>t.p.n).join(", ")})}catch{}}}const Si=n=>{const e=Co().length;return`<div class="top hd"><div class="brand">${O("plant")}${n||"FloraCabinet"}</div><div class="row" style="gap:4px"><button class="ib" data-a="bell" aria-label="Alertas${e?" ("+e+")":""}">${O("bell")}${e?`<i class="bdg">${e}</i>`:""}</button><button class="ib av" data-a="tab" data-v="perfil" aria-label="Perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${So()}</span>`}</button></div></div>`},uu=(n,e,t)=>`<button class="tog" role="switch" aria-checked="${e}" aria-label="${t}" data-a="${n}"></button>`,ko=n=>n<0?`Atrasada ${-n} d`:n===0?"Hoje":n===1?"Amanhã":`Em ${n} dias`,hu=n=>Math.max(6,Math.min(100,Math.round(100*(n.freq-n.days)/n.freq))),T0=`<svg class="deco d1" viewBox="0 0 100 100" aria-hidden="true">${dt.monstera}</svg><svg class="deco d2" viewBox="0 0 100 100" aria-hidden="true">${dt.philo}</svg><svg class="deco d3" viewBox="0 0 100 100" aria-hidden="true">${dt.alocasia}</svg>`,Do=`<button class="btn sm" data-a="plant-new">${O("plus")}Adicionar planta</button>`;function Qd(){qt();const n=m.plants.length,e=m.plants.filter(v=>v.days<=0).sort((v,R)=>v.days-R.days),t=e.filter(v=>v.days<0).length,s=m.plants.filter(v=>v.days>0).sort((v,R)=>v.days-R.days),r=n-e.length,i=n?r/n*100:100,o=new Date().getHours(),l=o<12?"am":o<19?"pm":"nt",u=z((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]||""),d=new Date().toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),p=n?e.length?(e.length==1?"Uma planta precisa":e.length+" plantas precisam")+" da tua atenção.":"Nenhuma planta precisa de rega hoje.":"Começa por adicionar a tua primeira planta.",E=[["water-all","drop","Regar tudo",e.length?e.length+" pendente"+(e.length>1?"s":""):"Tudo em dia",""],["plant-new","plus","Nova planta","Adicionar ao armário",""],["tab","plant","Plantas",n+" no armário","plantas"],["tab","box","Armário",m.shelves.length+" espaço"+(m.shelves.length==1?"":"s"),"armario"]];return Si()+`<section class="hb ${l}">${T0}<span class="hb-art">${O(l==="nt"?"moon":"sun")}</span><div><div class="hb-k">${d}</div><h1>${u0()}${u?", "+u:""}</h1><p>${p}</p><div class="hb-chips"><span class="chip">${O("plant")}${n} planta${n==1?"":"s"}</span><span class="chip">${O("drop")}${e.length?e.length+" por regar":"Tudo regado"}</span>${t?`<span class="chip">${O("info")}${t} atrasada${t>1?"s":""}</span>`:""}</div></div><div class="hb-ring">${h0(i)}<span>em dia</span></div></section>
 <div class="qa">${E.map(v=>`<button class="qt" data-a="${v[0]}"${v[4]?` data-v="${v[4]}"`:""}><span class="qi">${O(v[1])}</span><b>${v[2]}</b><small>${v[3]}</small></button>`).join("")}</div>
 ${n?`<div class="cols"><div>
 <div class="sec"><h2>Foco do Dia: Rega</h2><span class="tag">${e.length} pendente${e.length==1?"":"s"}</span></div>
 ${e.map(v=>`<div class="card feat">${Ms(v,"wide")}<div class="fb"><div class="row sp"><div class="lbl">${z(xn(v))}</div>${v.days<0?`<span class="tag late">Atrasada ${-v.days} d</span>`:""}</div><div class="name big">${z(v.n)}</div><p class="sub">${z(v.note||"Rega programada")} · ${Ln(v)} recomendados</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn water grow" data-a="water" data-id="${v.id}">${O("drop")}Marcar regada</button><button class="btn ghost" data-a="open" data-id="${v.id}" data-tab="rega">${O("info")}Como regar</button></div></div></div>`).join("")||`<div class="card empty"><span class="circ ct">${O("ok")}</span><b>Tudo regado!</b><span>As tuas plantas agradecem. Volta amanhã.</span></div>`}
 </div><div>
 <div class="sec"><h2>O teu progresso</h2></div><div class="card"><div class="stats"><div><b class="cnt" data-n="${n}">${n}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="sec" style="margin-top:8px"><h2>A seguir nos próximos dias</h2></div>
 <div class="card list">${s.slice(0,6).map(v=>`<button class="it" data-a="open" data-id="${v.id}">${Ms(v,"thumb")}<span class="grow"><div class="name">${z(v.n)}</div><div class="sub sm">${z(xn(v))} · ${Ln(v)}</div></span><span class="chip">${ko(v.days)}</span></button>`).join("")||'<div class="empty">Sem regas agendadas.</div>'}</div>
 ${m.tips?`<div class="card tip"><span class="circ ct">${O("bulb")}</span><div><div class="lbl">Dica do dia</div><p>${ou[new Date().getDate()%ou.length]}</p></div></div>`:""}
 </div></div>`:`<div class="card empty" style="margin-top:20px"><span class="circ ct">${O("plant")}</span><b>O teu armário está vazio</b><span>Adiciona uma planta com a espécie, o espaço e a frequência de rega.</span>${Do}</div>`}`}function I0(){qt();const n=e=>{const t=m.plants.filter(p=>p.shelf===e.id),s=t.filter(p=>p.days<0).length,r=t.filter(p=>p.days===0).length,i=t.filter(p=>p.hum!=null),o=i.length?Math.round(i.reduce((p,E)=>p+E.hum,0)/i.length):null,l=t.filter(p=>p.days>0).sort((p,E)=>p.days-E.days)[0],u=Xr[e.type]||Xr.outro,d=s?`<span class="chip warn">${O("info")}${s} atrasada${s>1?"s":""}</span>`:r?`<span class="chip" style="color:var(--wa)">${O("drop")}${r} a regar hoje</span>`:t.length?'<span class="chip">Tudo em dia</span>':"";return`<div class="card shelf"><div class="row"><span class="circ ct">${O(u[0])}</span><span class="grow"><div class="name">${z(e.n)}</div><div class="sub sm">${z(e.d||u[1])}</div></span><button class="ib" data-a="shelf-edit" data-id="${e.id}" aria-label="Editar espaço">${O("edit")}</button></div>
  <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><span class="tag">${t.length} planta${t.length==1?"":"s"}</span>${d}</div>
  ${t.length?`<div class="sub sm" style="margin-top:12px">${l?"Próxima rega: "+z(l.n)+" ("+ko(l.days).toLowerCase()+")":""}${o!=null?`<br>Humidade (leituras manuais): ${o}%`:""}</div><div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">${t.map(p=>`<button data-a="open" data-id="${p.id}" aria-label="${z(p.n)}">${Ms(p,"thumb")}</button>`).join("")}</div>`:'<p class="sub sm" style="margin-top:14px">Ainda sem plantas neste espaço.</p>'}<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn soft sm" data-a="plant-new" data-shelf="${e.id}">${O("plus")}Adicionar planta</button>${t.length?`<button class="btn ghost sm" data-a="filter" data-v="${e.id}">Ver plantas →</button>`:""}</div></div>`};return Si()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>O teu armário</h1><p class="sub">${m.shelves.length} espaço${m.shelves.length==1?"":"s"} · ${m.plants.length} planta${m.plants.length==1?"":"s"}</p></div><button class="btn sm" data-a="shelf-new">${O("plus")}Novo espaço</button></div><div class="shelves" style="margin-top:22px">${m.shelves.map(n).join("")||`<div class="card empty"><span class="circ ct">${O("box")}</span><b>Sem espaços</b><span>Cria uma prateleira ou zona (Sala, Varanda, Estufa…).</span></div>`}</div>`}const Jd=()=>{const n=(m.q||"").toLowerCase().trim(),e=m.f||"all";return m.plants.filter(t=>(!n||(t.n+" "+xn(t)+" "+(fe[t.sp]||fe.outra).n).toLowerCase().includes(n))&&(e==="all"||(e==="rega"?t.days<=0:e==="fav"?t.fav:t.shelf===e))).sort((t,s)=>s.fav-t.fav||t.n.localeCompare(s.n))},b0=n=>`<article class="pc"><button class="pcb" data-a="open" data-id="${n.id}">${Ms(n,"sq")}<div class="name">${z(n.n)}${n.fav?` <span class="fv">${O("heart")}</span>`:""}</div><div class="sub sm">${z(xn(n))} · ${ko(n.days)}</div></button>${n.days<=0?`<button class="qw" data-a="water" data-id="${n.id}" aria-label="Marcar ${z(n.n)} como regada" title="Marcar regada">${O("drop")}</button>`:""}</article>`,Xd=()=>{qt();const n=Jd();return n.length?n.map(b0).join(""):`<div class="none">${O("search")}<b>${m.plants.length?"Nenhuma planta encontrada":"Ainda não tens plantas"}</b>${m.plants.length?'<button class="btn soft sm" data-a="clear">Limpar filtros</button>':Do}</div>`};function A0(){if(m.plant){const t=Fe(m.plant);if(t)return R0(t);m.plant=null}qt();const n=m.plants.filter(t=>t.days<=0).length,e=[["all","Todas"],["rega","Regar hoje"],["fav","Favoritas"]].concat(m.shelves.map(t=>[t.id,t.n]));return Si()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>Plantas</h1><p class="sub" id="pcount">${m.plants.length} plantas · ${n} a precisar de rega</p></div>${Do}</div><label class="search">${O("search")}<input id="psearch" type="search" placeholder="Procurar planta, espécie ou espaço…" value="${z(m.q||"")}" autocomplete="off" aria-label="Procurar plantas"></label><div class="chips">${e.map(t=>`<button data-a="fil" data-v="${t[0]}" aria-pressed="${(m.f||"all")===t[0]}">${z(t[1])}</button>`).join("")}</div><div class="grid" id="pgrid">${Xd()}</div>`}const S0=[["all","Tudo"],["water","Regas"],["fert","Fertilização"],["other","Outros"]];function R0(n){qt();const e=fe[n.sp]||fe.outra,t=e.care,s=m.ptab||"resumo",r=n.days<0,i=(p,E,v)=>`<div class="it"><span class="circ">${O(p)}</span><span class="grow"><div class="sub sm">${E}</div><div>${v}</div></span></div>`,o=p=>`<ul class="ul">${p.map(E=>`<li>${z(E)}</li>`).join("")}</ul>`,l=p=>p.map(E=>`<div class="it"><span class="circ">${O(zd[E.k]||"bm")}</span><span class="grow"><div class="name" style="font-size:16px">${z(E.t)}</div><div class="sub sm">${z(E.d)}</div></span><span class="chip">${lu(E.ts)}</span><button class="ib sm-ib" data-a="hdel" data-pid="${n.id}" data-id="${E.id}" aria-label="Apagar registo">${O("trash")}</button></div>`).join("")||'<div class="empty">Sem registos.</div>',u=n.tasks.filter(p=>!p.done);let d="";if(s==="resumo")d=`<div class="sec" style="margin-top:20px"><h2>Leituras manuais</h2><button class="lbl" data-a="read-edit" data-id="${n.id}">Atualizar</button></div>
 <p class="sub sm" style="margin:-4px 0 12px">Sem sensores ligados: estes valores são os que registas${n.readAt?" (atualizado "+lu(n.readAt).toLowerCase()+")":""}.</p>
 <div class="m"><div class="card"><small>Humidade do ar</small><b>${n.hum!=null?n.hum+"%":"—"}</b><div class="bar"><i style="width:${n.hum||0}%"></i></div><span>Ideal ${t.hum}</span></div><div class="card"><small>Temperatura</small><b>${n.temp!=null?n.temp+"°C":"—"}</b><div class="bar"><i style="width:${n.temp!=null?Math.min(100,n.temp*3):0}%"></i></div><span>Ideal ${t.temp}</span></div><div class="card"><small>Solo</small><b>${n.soil!=null?n.soil+"%":"—"}</b><div class="bar"><i style="width:${n.soil||0}%"></i></div><span>${n.soil==null?"Sem leitura":n.soil<30?"Seco":n.soil>80?"Encharcado":"Humidade ok"}</span></div><div class="card"><small>Última rega</small><b>${n.days<=n.freq?Os(n.last,ce())+" d":"—"}</b><div class="bar"><i style="width:${hu(n)}%"></i></div><span>${la(n.last)}</span></div></div>
 <div class="sec"><h2>Próximas ações</h2></div><div class="card list">${i("drop","Próxima rega",(r?"Atrasada "+-n.days+(n.days===-1?" dia":" dias"):n.days===0?"Hoje":"Em "+n.days+(n.days===1?" dia":" dias"))+" · a cada "+n.freq+" dias")}${n.lastFert?i("flask","Fertilização","Última há "+Os(n.lastFert,ce())+" dias · sugerida a cada 14 dias"):""}${n.note?i("bm","Notas",z(n.note)):""}</div>
 ${u.length?`<div class="sec"><h2>Tarefas</h2></div><div class="card list">${u.map(p=>`<div class="it"><span class="circ ct">${O("ok")}</span><span class="grow">${z(p.t)}</span><button class="btn sm soft" data-a="task-done" data-pid="${n.id}" data-id="${p.id}">Feito</button></div>`).join("")}</div>`:""}
 <button class="btn w" data-a="log-open" data-pid="${n.id}">${O("plus")}Registar cuidado</button>`;else if(s==="rega")d=`<div class="sec" style="margin-top:20px"><h2>Plano de rega</h2></div><div class="card list">${i("clock","Frequência","A cada "+n.freq+' dias <span class="sub sm">(recomendado: '+t.freq.replace("A cada ","").toLowerCase()+")</span>")}${i("drop","Quantidade",Ln(n)+" por rega")}${i("flask","Tipo de água",t.agua)}${i("ok","Quando regar",t.teste)}</div>
 <div class="sec"><h2>Como regar</h2></div><div class="card"><ol class="steps">${t.steps.map(p=>`<li>${p}</li>`).join("")}</ol></div>
 <div class="two"><div class="card"><div class="lbl">Sinais de sede</div>${o(t.sede)}</div><div class="card"><div class="lbl">Sinais de excesso</div>${o(t.exc)}</div></div>`;else if(s==="cuidados")d=`<div class="sec" style="margin-top:20px"><h2>Cuidados</h2><span class="sub sm">Indicações gerais da espécie</span></div><div class="card list">${i("sun","Luz",t.luz)}${i("th","Temperatura",t.temp)}${i("drop","Humidade do ar",t.hum)}${i("plant","Substrato",t.subs)}${i("flask","Fertilização",t.fert+(n.lastFert?'<br><span class="sub sm">Última: '+la(n.lastFert)+"</span>":""))}${n.lastRepot?i("plant","Último transplante",la(n.lastRepot)):""}${i("info","Toxicidade",t.tox)}</div>
 <div class="sec"><h2>Dicas</h2></div><div class="card">${o(t.dicas)}</div><div class="sec"><h2>Problemas comuns</h2></div><div class="card">${o(t.probs)}</div>`;else{const p=m.hf||"all",E=n.h.filter(v=>p==="all"||(p==="other"?v.k!=="water"&&v.k!=="fert":v.k===p));d=`<div class="sec" style="margin-top:20px"><h2>Histórico</h2><span class="sub sm">${E.length} de ${n.h.length} registos</span></div><div class="chips" style="padding-top:0">${S0.map(v=>`<button data-a="hf" data-v="${v[0]}" aria-pressed="${p===v[0]}">${v[1]}</button>`).join("")}</div><div class="card list">${l(E)}</div><button class="btn w" data-a="log-open" data-pid="${n.id}">${O("plus")}Registar cuidado</button>`}return`<div class="top"><button class="ib" data-a="back" aria-label="Voltar">${O("back")}</button><div class="name" style="font-size:17px;text-align:center">${z(n.n)}</div><div class="row" style="gap:2px"><button class="ib" data-a="plant-edit" data-id="${n.id}" aria-label="Editar planta">${O("edit")}</button><button class="ib fav ${n.fav?"on":""} ${m.pop?"pop":""}" data-a="fav" data-id="${n.id}" aria-label="Favorita" aria-pressed="${!!n.fav}" style="color:${n.fav?"var(--pr)":"var(--mu)"}">${O("heart")}</button></div></div>
 <div class="dgrid"><div class="dl">${Ms(n,"hero")}<div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="photo" data-src="cam" data-for="${n.id}">${O("cam")}Tirar foto</button><button class="btn ghost grow sm" data-a="photo" data-for="${n.id}">${O("img")}Galeria</button></div>
 <div class="card water"><div class="row"><span class="circ ct">${O("drop")}</span><div class="grow"><div class="sub sm">Próxima rega</div><div class="name big" style="margin:0">${r?"Atrasada "+-n.days+" d":n.days===0?"Hoje":"Em "+n.days+" dias"}</div></div><button class="btn sm water" data-a="water" data-id="${n.id}">Regada</button></div><div class="bar" style="margin-top:14px"><i style="width:${hu(n)}%"></i></div><div class="sub sm" style="margin-top:8px">${z(xn(n))} · ${Ln(n)} a cada ${n.freq} dias</div></div></div>
 <div class="dr"><div class="seg tabs">${[["resumo","Resumo"],["rega","Rega"],["cuidados","Cuidados"],["hist","Histórico"]].map(p=>`<button data-a="ptab" data-v="${p[0]}" aria-pressed="${s===p[0]}">${p[1]}</button>`).join("")}</div><div class="tb ${m.swap?"swap":""}">${d}</div></div></div>`}function P0(){const n=m.sessionUser||{name:"",email:""};return Si("Perfil")+`<div class="avw"><button class="avatar" data-a="avatar" aria-label="Alterar foto de perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${So()}</span>`}<i>${O("cam")}</i></button><div class="name big" style="margin:10px 0 0">${z(n.name)}</div><div class="sub">${z(n.email)}</div></div>
 <div class="card"><div class="stats"><div><b class="cnt" data-n="${m.plants.length}">${m.plants.length}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="pgrid"><div>
 <div class="sec"><h2>Dados pessoais</h2></div><div class="card form"><label class="field"><span>Nome</span><input id="pf-name" value="${z(n.name)}" autocomplete="name"></label><label class="field"><span>E-mail</span><input id="pf-email" type="email" value="${z(n.email)}" autocomplete="email"></label><button class="btn w" data-a="save-profile">${O("ok")}Guardar alterações</button></div>
 <div class="sec"><h2>Segurança</h2></div><div class="card form">${Jr("pf-old","Palavra-passe atual","••••••••","current-password")}${Jr("pf-new","Nova palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn soft w" data-a="save-pw">${O("lock")}Alterar palavra-passe</button></div>
 <div class="sec"><h2>Backup dos dados</h2></div><div class="card form"><p class="sub sm">Os dados ficam neste browser, ligados a esta conta. Exporta um backup regularmente: se limparem os dados do browser, perdes tudo.</p><button class="btn soft w" data-a="export-json">${O("bm")}Exportar backup (JSON)</button><div class="two"><button class="btn ghost" data-a="export-csv">Plantas (CSV)</button><button class="btn ghost" data-a="export-hist">Histórico (CSV)</button></div><button class="btn ghost w" data-a="import-pick">${O("plus")}Importar backup…</button></div>
 </div><div>
 <div class="sec"><h2>Aparência</h2></div><div class="card"><div class="seg" style="margin:0">${[["auto","Sistema"],["light","Claro"],["dark","Escuro"]].map(e=>`<button data-a="theme" data-v="${e[0]}" aria-pressed="${m.theme===e[0]}">${e[1]}</button>`).join("")}</div></div>
 <div class="sec"><h2>Notificações</h2></div><div class="card list"><div class="it"><span class="circ">${O("drop")}</span><span class="grow"><div class="name" style="font-size:16px">Lembretes de rega</div><div class="sub sm">Avisos do browser sobre regas e tarefas. Só funcionam com a app aberta.</div></span>${uu("remind",m.remind,"Lembretes de rega")}</div><div class="it"><span class="circ">${O("bulb")}</span><span class="grow"><div class="name" style="font-size:16px">Dica do dia</div><div class="sub sm">Mostrada no ecrã inicial</div></span>${uu("tips",m.tips,"Dica do dia")}</div></div>
 <div class="sec"><h2>Sessão</h2></div><button class="btn ghost w" data-a="logout">${O("out")}Terminar sessão</button><button class="btn danger w" data-a="delete-acc" style="margin-top:10px">${O("trash")}Eliminar conta</button>
 </div></div>`}const Yd=(n,e)=>(n=(n||"").toLowerCase().trim(),Z.map(s=>{const r=Object.keys(fe).filter(i=>fe[i].cat===s&&(!n||fe[i].n.toLowerCase().includes(n))).sort((i,o)=>fe[i].n.localeCompare(fe[o].n));return r.length?`<optgroup label="${s}">${r.map(i=>`<option value="${i}" ${i===e?"selected":""}>${fe[i].n}</option>`).join("")}</optgroup>`:""}).join("")||"<option disabled>Sem resultados</option>"),_n=n=>`<div class="mwrap"><div class="mback" data-a="mx"></div><div class="msheet" role="dialog" aria-modal="true">${n}</div></div>`,vn=n=>`<div class="row sp" style="margin-bottom:6px"><div class="name big" style="margin:0">${n}</div><button class="ib" data-a="mx" aria-label="Fechar">${O("x")}</button></div>`;function C0(){const n=m.m;if(!n)return"";if(n.k==="dlg")return _n(`${vn(z(n.title||"Confirmar"))}<p class="sub" style="margin:8px 0 18px">${z(n.msg)}</p><div class="row" style="gap:10px"><button class="btn ghost grow" data-a="mx">Cancelar</button><button class="btn danger grow" data-a="dlg-ok">${z(n.ok||"Confirmar")}</button></div>`);if(n.k==="plant"){const e=n.id?Fe(n.id):null,t=e?e.sp:"monstera",s=fe[t];return _n(`${vn(e?"Editar planta":"Nova planta")}<div class="form" style="margin-top:12px">
  <div class="field"><span>Espécie / ficha de cuidados</span><input id="f-q" class="fld" type="search" placeholder="Procurar espécie (ex.: monstera, cacto, manjericão)…" autocomplete="off"><select id="f-sp" class="fld spl" size="5" aria-label="Espécie">${Yd("",t)}</select></div>
  <label class="field"><span>Nome</span><input id="f-n" class="fld" maxlength="40" value="${z(e?e.n:s.n)}"></label>
  <label class="field"><span>Espaço</span><select id="f-sh" class="fld">${m.shelves.map(r=>`<option value="${r.id}" ${(e?e.shelf:n.shelf||m.shelves[0].id)===r.id?"selected":""}>${z(r.n)}</option>`).join("")}</select></label>
  <div class="two"><label class="field"><span>Água por rega (ml)</span><input id="f-ml" class="fld" type="number" min="0" max="2000" value="${e?e.ml:s.ml}"></label><label class="field"><span>Frequência (dias)</span><input id="f-fr" class="fld" type="number" min="1" max="90" value="${e?e.freq:s.freq}"></label></div>
  <p class="sub sm" style="margin-top:-4px">0 ml = borrifar. A próxima rega é calculada a partir da última rega e desta frequência.</p>
  ${e?"":`<label class="field"><span>Última rega</span><input id="f-last" class="fld" type="date" max="${ce()}" value="${ce()}"></label>`}
  <label class="field"><span>Notas</span><input id="f-note" class="fld" maxlength="120" value="${z(e&&e.note||"")}" placeholder="Ex.: perto da janela, substrato novo…"></label>
  <button class="btn w" data-a="plant-save" data-id="${e?e.id:""}">${O("ok")}${e?"Guardar alterações":"Adicionar planta"}</button>${e?`<button class="btn danger w" data-a="plant-del" data-id="${e.id}">${O("trash")}Apagar planta</button>`:""}</div>`)}if(n.k==="shelf"){const e=n.id?m.shelves.find(t=>t.id===n.id):null;return _n(`${vn(e?"Editar espaço":"Novo espaço")}<div class="form" style="margin-top:12px">
  <label class="field"><span>Nome</span><input id="s-n" class="fld" maxlength="40" value="${z(e?e.n:"")}" placeholder="Ex.: Varanda, Estufa, Sala…"></label>
  <label class="field"><span>Tipo</span><select id="s-t" class="fld">${Object.keys(Xr).map(t=>`<option value="${t}" ${(e?e.type:"sala")===t?"selected":""}>${Xr[t][1]}</option>`).join("")}</select></label>
  <label class="field"><span>Descrição</span><input id="s-d" class="fld" maxlength="80" value="${z(e?e.d:"")}" placeholder="Opcional"></label>
  <button class="btn w" data-a="shelf-save" data-id="${e?e.id:""}">${O("ok")}${e?"Guardar alterações":"Criar espaço"}</button>${e?`<button class="btn danger w" data-a="shelf-del" data-id="${e.id}">${O("trash")}Apagar espaço</button>`:""}</div>`)}if(n.k==="log"){const e=Fe(n.pid);return e?_n(`${vn("Registar cuidado")}<p class="sub sm">${z(e.n)}</p><div class="tiles">${Ro.map(t=>`<button class="tl" data-a="pick" data-v="${t[0]}" aria-pressed="${(n.t||"water")===t[0]}">${O(zd[t[0]])}${t[1]}</button>`).join("")}</div><div class="form"><label class="field"><span>Data</span><input id="lg-d" class="fld" type="date" max="${ce()}" value="${ce()}"></label><label class="field"><span>Nota (opcional)</span><input id="lg-n" class="fld" maxlength="80" placeholder="Ex.: adubo líquido, vaso novo…"></label><p class="sub sm" style="margin-top:-4px">Rega e fertilização atualizam o calendário.</p><button class="btn w" data-a="log-save" data-id="${e.id}">${O("ok")}Guardar registo</button></div>`):""}if(n.k==="read"){const e=Fe(n.pid);if(!e)return"";const t=s=>s??"";return _n(`${vn("Atualizar leituras")}<p class="sub sm">${z(e.n)} · valores introduzidos por ti (sem sensores). Deixa vazio para limpar.</p><div class="form" style="margin-top:12px"><div class="two"><label class="field"><span>Humidade do ar (%)</span><input id="r-h" class="fld" type="number" min="0" max="100" value="${t(e.hum)}"></label><label class="field"><span>Temperatura (°C)</span><input id="r-t" class="fld" type="number" min="-10" max="60" step="0.5" value="${t(e.temp)}"></label></div><label class="field"><span>Humidade do solo (%)</span><input id="r-s" class="fld" type="number" min="0" max="100" value="${t(e.soil)}"></label><button class="btn w" data-a="read-save" data-id="${e.id}">${O("ok")}Guardar leituras</button></div>`)}if(n.k==="alerts"){const e=Co();return _n(`${vn("Alertas")}${e.length?`<div class="alist">${e.map(t=>`<div class="al"><span class="circ ${t.k==="over"?"warnc":"ct"}">${O(t.k==="task"?"ok":t.k==="fert"?"flask":"drop")}</span><span class="grow"><button class="aln" data-a="open" data-id="${t.p.id}">${z(t.p.n)}</button><div class="sub sm">${z(t.t)}</div></span>${t.k==="task"?`<button class="btn sm soft" data-a="task-done" data-pid="${t.p.id}" data-id="${t.id}">Feito</button>`:t.k==="fert"?`<button class="btn sm soft" data-a="log-open" data-pid="${t.p.id}" data-t="fert">Registar</button>`:`<button class="btn sm water" data-a="water" data-id="${t.p.id}">Regada</button>`}</div>`).join("")}</div>`:`<div class="empty"><span class="circ ct">${O("ok")}</span><b>Sem alertas</b><span>Está tudo em dia.</span></div>`}<p class="sub sm" style="margin-top:14px">${m.remind?"Avisos do browser ativos (só com a app aberta).":"Lembretes desativados no Perfil."}</p>`)}return""}function du(n,e){const t=m.waters,s=m.streak,r=m.lastDay,i=[];e&&d0(e),n.forEach(l=>{bi(l,"water","Rega ("+Ln(l)+")","Marcada na app"),i.push([l,l.h[0].id]),m.waters++});const o=ce();m.lastDay!==o&&(m.streak++,m.lastDay=o),qt(),m.plants.every(l=>l.days>0)&&Q0(),H(n.length>1?n.length+" plantas regadas ✓":n[0].n+" regada ✓",()=>{i.forEach(([l,u])=>{l.h=l.h.filter(d=>d.id!==u),Ti(l)}),m.waters=t,m.streak=s,m.lastDay=r})}function k0(n){const e=B("#f-n").value.trim(),t=B("#f-sp").value||m.m&&m.m.sp||"outra",s=B("#f-sh").value,r=Math.round(+B("#f-ml").value),i=Math.round(+B("#f-fr").value),o=B("#f-note").value.trim();if(!e)return H("Dá um nome à planta"),!1;if(!(i>=1&&i<=90))return H("A frequência deve estar entre 1 e 90 dias"),!1;if(!(r>=0&&r<=2e3))return H("A água deve estar entre 0 e 2000 ml"),!1;if(n)Object.assign(Fe(n),{n:e,sp:t,shelf:s,ml:r,freq:i,note:o});else{let l=B("#f-last")&&B("#f-last").value||ce();l>ce()&&(l=ce());const u=m.plants.reduce((p,E)=>Math.max(p,+E.id||0),0)+1,d={id:u,n:e,sp:t,shelf:s,ml:r,freq:i,last0:l,note:o,fav:!1,h:[],tasks:[]};m.plants.push(d),bi(d,"note","Planta adicionada","Ficha: "+fe[t].n),m.plant=u,m.tab="plantas",m.ptab="resumo",He=!0}return m.m=null,H(n?"Planta atualizada ✓":"Planta adicionada ✓"),!0}function D0(n){const e=B("#s-n").value.trim(),t=B("#s-t").value,s=B("#s-d").value.trim();return e?(n?Object.assign(m.shelves.find(r=>r.id===n),{n:e,type:t,d:s}):m.shelves.push({id:"s"+Date.now().toString(36),n:e,type:t,d:s}),m.m=null,H(n?"Espaço atualizado ✓":"Espaço criado ✓"),!0):(H("Dá um nome ao espaço"),!1)}function V0(n){const e=Fe(n),t=m.m.t||"water",s=B("#lg-d").value||ce(),r=B("#lg-n").value.trim();if(s>ce())return H("A data não pode ser futura"),!1;const i=(Ro.find(o=>o[0]===t)||[])[1]||"Registo";return bi(e,t,t==="water"?"Rega ("+Ln(e)+")":i,r||(t==="water"?"Registada manualmente":""),m0(s)),t==="water"&&m.waters++,m.m=null,H("Cuidado registado ✓"),!0}function N0(n){const e=Fe(n),t=o=>{const l=B(o).value.trim();return l===""?null:+l},s=t("#r-h"),r=t("#r-t"),i=t("#r-s");return s!=null&&!(s>=0&&s<=100)||i!=null&&!(i>=0&&i<=100)||r!=null&&!(r>=-10&&r<=60)?(H("Há valores fora do intervalo"),!1):(e.hum=s,e.temp=r,e.soil=i,e.readAt=Date.now(),m.m=null,H("Leituras atualizadas ✓"),!0)}function O0(){const n=m.m;if(!(!n||n.k!=="dlg")){if(m.m=null,n.act==="del-plant"){const e=m.plants.findIndex(t=>String(t.id)===String(n.arg));e>=0&&(delete m.photos[m.plants[e].id],m.plants.splice(e,1),m.plant=null,H("Planta apagada"))}else if(n.act==="del-shelf")m.shelves=m.shelves.filter(e=>e.id!==n.arg),H("Espaço apagado");else if(n.act==="del-hist"){const[e,t]=n.arg.split("|"),s=Fe(e);s&&(s.h=s.h.filter(r=>r.id!==t),Ti(s),H("Registo apagado"))}else if(n.act==="del-acc"){W0();return}else if(n.act==="import"&&gs){const e=Yt();qn.forEach(t=>{m[t]=gs[t]!==void 0?gs[t]:e[t]}),Zr(),gs=null,H("Backup importado ✓")}}}function Vo(n,e,t){const s=new Blob([e],{type:t}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1500)}const M0=n=>'"'+String(n??"").replace(/"/g,'""')+'"',Zd=n=>"\uFEFF"+n.map(e=>e.map(M0).join(";")).join(`\r
`);function L0(){const n={};qn.forEach(e=>n[e]=m[e]),Vo("floracabinet-backup-"+ce()+".json",JSON.stringify({app:"FloraCabinet",v:2,exported:new Date().toISOString(),user:m.sessionUser&&m.sessionUser.email,data:n},null,1),"application/json"),H("Backup exportado ✓")}function x0(){qt(),Vo("plantas-"+ce()+".csv",Zd([["nome","espécie","espaço","água_ml","frequência_dias","última_rega","próxima_rega","favorita","notas"]].concat(m.plants.map(n=>[n.n,(fe[n.sp]||fe.outra).n,xn(n),n.ml,n.freq,n.last,bn(n.last,n.freq),n.fav?"sim":"não",n.note||""]))),"text/csv"),H("Plantas exportadas ✓")}function F0(){const n=[["planta","data","tipo","título","descrição"]];m.plants.forEach(e=>e.h.forEach(t=>n.push([e.n,wi(new Date(t.ts)),t.k==="diag"?"Diagnóstico":(Ro.find(s=>s[0]===t.k)||[0,t.k])[1],t.t,t.d]))),Vo("historico-"+ce()+".csv",Zd(n),"text/csv"),H("Histórico exportado ✓")}const Hn=document.createElement("input");Hn.type="file";Hn.accept=".json,application/json";Hn.hidden=!0;document.body.appendChild(Hn);Hn.addEventListener("change",n=>{const e=n.target.files[0];if(!e)return;const t=new FileReader;t.onload=()=>{try{const s=JSON.parse(t.result),r=s.data||s;if(!r||!Array.isArray(r.plants))throw 0;gs=r,m.m={k:"dlg",title:"Importar backup",msg:"Substituir os dados atuais por este backup ("+r.plants.length+" plantas)?",ok:"Importar",act:"import"},$e()}catch{H("Ficheiro de backup inválido")}},t.readAsText(e),n.target.value=""});async function $0(n){ft=!1;const e=on(n.email);B("#app").textContent="A carregar os teus dados…",y0(e),m.loggedIn=!0,m.sessionUser={name:n.displayName||e.split("@")[0],email:e};try{const t=await s0(vi(Ei,"users",n.uid));t.exists()&&E0(t.data().state||{}),ft=!0}catch(t){Be("Não foi possível carregar os dados do Firestore. Foram mantidos os dados deste dispositivo.",t)}m.tab="home",m.plant=null,m.m=null,m.authView="login",He=!0,$e(),Ai()}async function U0(){const n=on(B("#login-email").value),e=B("#login-password").value;try{await wg(Oe,n,e)}catch(t){Be("Não foi possível iniciar sessão.",t)}}async function j0(){const n=B("#signup-name").value.trim(),e=on(B("#signup-email").value),t=B("#signup-password").value;if(!n||!/^\S+@\S+\.\S+$/.test(e)||t.length<6){H("Preenche tudo (palavra-passe com 6+ caracteres)");return}let s;try{s=await Eg(Oe,e,t)}catch(r){Be("Não foi possível criar a conta.",r);return}try{await Zu(s.user,{displayName:n})}catch(r){Be("A conta foi criada, mas não foi possível guardar o nome do perfil.",r);return}Oe.currentUser&&Oe.currentUser.uid===s.user.uid&&m.loggedIn&&(m.sessionUser.name=n,$e()),H("Conta criada com sucesso")}async function z0(){const n=on(B("#recover-email").value);if(!n){H("Indica o e-mail");return}try{await yg(Oe,n),H("Link de recuperação enviado para "+n),m.authView="login",$e()}catch(e){Be("Não foi possível enviar o link de recuperação.",e)}}async function B0(){const n=Oe.currentUser,e=B("#pf-old").value,t=B("#pf-new").value;if(!n){H("Inicia sessão novamente para alterar a palavra-passe.");return}if(t.length<6){H("A nova palavra-passe precisa de 6+ caracteres");return}try{await Xu(n,Bt.credential(n.email,e)),await bg(n,t),B("#pf-old").value="",B("#pf-new").value="",H("Palavra-passe alterada ✓")}catch(s){Be("Não foi possível alterar a palavra-passe.",s)}}async function q0(){const n=Oe.currentUser,e=B("#pf-name").value.trim(),t=on(B("#pf-email").value);if(!n||!e||!/^\S+@\S+\.\S+$/.test(t)){H("Nome e e-mail válidos, por favor");return}const s=on(m.sessionUser.email);try{if(await Zu(n,{displayName:e}),t!==s&&await Ig(n,t),t!==s){const r={};qn.forEach(i=>r[i]=m[i]),localStorage.setItem(ln(t),JSON.stringify(r)),localStorage.removeItem(ln(s))}m.sessionUser={name:e,email:t},H("Perfil atualizado ✓"),$e()}catch(r){Be("Não foi possível atualizar o perfil.",r)}}async function H0(){ti();try{ft&&Oe.currentUser&&await xd(vi(Ei,"users",Oe.currentUser.uid),{state:Wd(),updatedAt:$d()}),await Pg(Oe)}catch(n){Be("Não foi possível terminar sessão.",n)}}async function W0(){const n=Oe.currentUser,e=prompt("Confirma a tua palavra-passe para eliminar a conta.");if(!n||!e){H("Eliminação cancelada");return}ft=!1,clearTimeout(ei);try{await Xu(n,Bt.credential(n.email,e)),await i0(vi(Ei,"users",n.uid)),await Cg(n);try{localStorage.removeItem(ln(m.sessionUser.email))}catch(t){console.error("Não foi possível limpar os dados locais da conta.",t)}H("Conta eliminada")}catch(t){ft=!!Oe.currentUser,Be("Não foi possível eliminar a conta.",t),ft&&Gd()}}const G0={home:Qd,armario:I0,plantas:A0,perfil:P0},K0=[["home","home","Início"],["armario","box","Armário"],["plantas","plant","Plantas"],["perfil","user","Perfil"]];function Q0(){const n=document.createElement("div");n.className="confetti";const e=["#2e6b4b","#7fd9a4","#f4c95d","#6cb7ff","#ff9f80"];n.innerHTML=Array.from({length:40},(t,s)=>`<i style="left:${Math.random()*100}%;background:${e[s%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720)}deg"></i>`).join(""),document.body.appendChild(n),setTimeout(()=>n.remove(),2500)}function J0(n,e){if(!n.appendChild||!n.getBoundingClientRect||e.clientX==null)return;const t=n.getBoundingClientRect(),s=document.createElement("span"),r=Math.max(t.width,t.height);s.className="rip",s.style.cssText=`width:${r}px;height:${r}px;left:${e.clientX-t.left-r/2}px;top:${e.clientY-t.top-r/2}px`,n.appendChild(s),setTimeout(()=>s.remove(),600)}function X0(){!document.querySelectorAll||typeof requestAnimationFrame>"u"||document.querySelectorAll(".cnt").forEach(n=>{const e=+n.dataset.n;if(!e)return;const t=performance.now(),s=r=>{const i=Math.min(1,(r-t)/800);n.textContent=Math.round(e*(1-Math.pow(1-i,3))),i<1&&requestAnimationFrame(s)};n.textContent="0",requestAnimationFrame(s)})}function Y0(){B("#nav").innerHTML=`<div class="nbrand">${O("plant")}<span>FloraCabinet</span></div><div class="nlist"><i class="nind"></i>${K0.map(n=>`<button data-a="tab" data-v="${n[0]}">${O(n[1])}<span>${n[2]}</span></button>`).join("")}</div><button class="nuser" data-a="tab" data-v="perfil"><span class="av"></span><span class="nu"><b></b><small></small></span></button>`}function No(){const n=B("#nav");if(!n||!n.querySelector)return;let e=null;n.querySelectorAll(".nlist>button").forEach(l=>{l.dataset.v===m.tab?(l.setAttribute("aria-current","page"),e=l):l.removeAttribute("aria-current")});const t=n.querySelector(".nind");e&&t&&e.offsetWidth&&(t.style.cssText=`width:${e.offsetWidth}px;height:${e.offsetHeight}px;transform:translate(${e.offsetLeft}px,${e.offsetTop}px)`);const s=m.sessionUser||{},r=n.querySelector(".nuser .av"),i=n.querySelector(".nu b"),o=n.querySelector(".nu small");r&&(r.innerHTML=m.avatar?`<img src="${m.avatar}" alt="">`:So()),i&&(i.textContent=s.name||""),o&&(o.textContent=s.email||"")}function $e(){w0();const n=B("#app"),e=He;if(n.className=e?"enter":"",document.body.classList.toggle("authed",!!m.loggedIn),!m.loggedIn){n.innerHTML=p0(),He=!1,ti();return}qt(),n.innerHTML=(G0[m.tab]||Qd)()+C0(),m.pop=!1,m.swap=!1,No(),Po(),e&&X0(),He=!1,ti()}document.addEventListener("click",n=>{const e=n.target.closest("[data-a]");if(!e)return;const t=e.dataset.a,s=e.dataset.v,r=e.dataset.id,i=e.dataset.pid;t.startsWith("auth-")&&n.preventDefault();const o=n.target.closest(".btn,#nav button");if(o&&J0(o,n),t==="undo"){const l=Yr;Yr=null,B("#toast").classList.remove("on"),l&&l(),$e();return}if(t==="eye"){const l=document.getElementById(e.dataset.t),u=l.type==="password";l.type=u?"text":"password",e.innerHTML=O(u?"eyeoff":"eye"),e.setAttribute("aria-label",u?"Esconder palavra-passe":"Mostrar palavra-passe");return}if(t==="theme-cycle"){m.theme=Kd()?"light":"dark",$e();return}if(t==="auth-mode"){m.authView=s,He=!0,$e();return}if(t==="auth-login"){U0();return}if(t==="auth-signup"){j0();return}if(t==="auth-recover"){z0();return}if(t==="logout"){H0();return}if(m.loggedIn){if(t==="tab")m.tab=s,m.plant=null,m.m=null,He=!0,scrollTo(0,0);else if(t==="water")du([Fe(r)],e);else if(t==="water-all"){const l=m.plants.filter(u=>u.days<=0);l.length?du(l,e):H("Todas as plantas estão em dia ✓")}else if(t==="open")m.tab="plantas",m.plant=+r,m.ptab=e.dataset.tab||"resumo",m.hf="all",m.m=null,He=!0,scrollTo(0,0);else if(t==="back")m.plant=null,He=!0;else if(t==="ptab")m.ptab=s,m.swap=!0;else if(t==="hf")m.hf=s;else if(t==="fav"){const l=Fe(r);l.fav=!l.fav,m.pop=l.fav}else if(t==="filter")m.tab="plantas",m.plant=null,m.f=s,m.q="",He=!0,scrollTo(0,0);else if(t==="fil")m.f=s;else if(t==="clear")m.f="all",m.q="";else if(t==="bell")m.m={k:"alerts"};else if(t==="mx")m.m=null;else if(t==="dlg-ok")O0();else if(t==="plant-new")m.shelves.length?m.m={k:"plant",shelf:e.dataset.shelf||"",sp:"monstera"}:(H("Cria primeiro um espaço para as plantas"),m.m={k:"shelf"});else if(t==="plant-edit")m.m={k:"plant",id:r,sp:(Fe(r)||{}).sp};else if(t==="plant-save"){if(!k0(r))return}else if(t==="plant-del"){const l=Fe(r);m.m={k:"dlg",title:"Apagar planta",msg:"Apagar «"+l.n+"» e todo o seu histórico? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-plant",arg:r}}else if(t==="shelf-new")m.m={k:"shelf"};else if(t==="shelf-edit")m.m={k:"shelf",id:r};else if(t==="shelf-save"){if(!D0(r))return}else if(t==="shelf-del"){const l=m.shelves.find(d=>d.id===r),u=m.plants.filter(d=>d.shelf===r).length;if(u){H("Move ou apaga primeiro as "+u+" planta"+(u>1?"s":"")+" deste espaço");return}m.m={k:"dlg",title:"Apagar espaço",msg:"Apagar o espaço «"+l.n+"»?",ok:"Apagar",act:"del-shelf",arg:r}}else if(t==="log-open")m.m={k:"log",pid:+i,t:e.dataset.t||"water"};else if(t==="pick"){m.m.t=s,document.querySelectorAll(".tl").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.v===s)));return}else if(t==="log-save"){if(!V0(r))return}else if(t==="read-edit")m.m={k:"read",pid:+r};else if(t==="read-save"){if(!N0(r))return}else if(t==="hdel")m.m={k:"dlg",title:"Apagar registo",msg:"Apagar este registo do histórico?",ok:"Apagar",act:"del-hist",arg:i+"|"+r};else if(t==="task-done"){const l=Fe(i),u=l&&l.tasks.find(d=>d.id===r);u&&(u.done=!0,bi(l,"note","Tarefa concluída",u.t),H("Tarefa concluída ✓"))}else if(t==="photo"){window._for=e.dataset.for,B(e.dataset.src==="cam"?"#cam":"#file").click();return}else if(t==="avatar"){window._for="avatar",B("#file").click();return}else if(t==="theme")m.theme=s;else if(t==="remind")m.remind=!m.remind,m.remind&&"Notification"in window&&(Notification.permission==="default"?Notification.requestPermission().then(l=>{H(l==="granted"?"Notificações do browser ativadas":"Sem permissão do browser: os alertas ficam só na app"),Ai()}):Notification.permission==="denied"&&H("Notificações bloqueadas no browser: os alertas ficam só na app"));else if(t==="tips")m.tips=!m.tips;else if(t==="save-profile"){q0();return}else if(t==="save-pw"){B0();return}else if(t==="export-json"){L0();return}else if(t==="export-csv"){x0();return}else if(t==="export-hist"){F0();return}else if(t==="import-pick"){Hn.click();return}else t==="delete-acc"&&(m.m={k:"dlg",title:"Eliminar conta",msg:"Eliminar a conta Firebase e os dados sincronizados? Exporta um backup antes, se precisares.",ok:"Eliminar",act:"del-acc"});$e()}});document.addEventListener("submit",n=>{const e=n.target;if(!e||!e.matches(".auth-form"))return;n.preventDefault();const t=e.querySelector("button[data-a]");t&&t.click()});function ef(n){const e=n.target.files[0];if(!e)return;const t=window._for,s=new FileReader;s.onload=()=>{f0(s.result,t==="avatar"?256:900,r=>{t==="avatar"?(m.avatar=r,H("Foto de perfil atualizada")):(m.photos[+t]=r,H("Foto guardada")),$e()})},s.readAsDataURL(e),n.target.value=""}B("#file").addEventListener("change",ef);B("#cam").addEventListener("change",ef);document.addEventListener("input",n=>{if(n.target.id==="f-q"){const e=B("#f-sp"),t=e.value||m.m&&m.m.sp||"";e.innerHTML=Yd(n.target.value,t),!e.value&&e.options.length&&!e.options[0].disabled&&(e.selectedIndex=0,e.dispatchEvent(new Event("change",{bubbles:!0})))}if(n.target.id==="psearch"){m.q=n.target.value;const e=B("#pgrid");e&&(e.innerHTML=Xd(),Po());const t=B("#pcount");t&&(t.textContent=Jd().length+" de "+m.plants.length+" plantas")}});document.addEventListener("change",n=>{const e=n.target;if(e.id==="f-sp"&&m.m&&m.m.k==="plant"&&(m.m.sp=e.value),e.id==="f-sp"&&m.m&&m.m.k==="plant"&&!m.m.id){const t=fe[e.value],s=B("#f-n");s&&(!s.value.trim()||Object.values(fe).some(r=>r.n===s.value))&&(s.value=t.n),B("#f-ml").value=t.ml,B("#f-fr").value=t.freq}});document.addEventListener("keydown",n=>{n.key==="Escape"&&m.m&&(m.m=null,$e())});document.addEventListener("visibilitychange",()=>{document.hidden||($e(),Ai())});window.addEventListener("resize",No);window.addEventListener("load",No);setInterval(Ai,1800*1e3);Y0();window.__fcReady=!0;Rg(Oe,n=>{if(n){$0(n).catch(e=>Be("Não foi possível iniciar a sessão.",e));return}ft=!1,clearTimeout(ei),m.loggedIn=!1,m.sessionUser=null,m.authView="login",m.m=null,He=!0,$e()},n=>Be("Não foi possível verificar a sessão Firebase.",n));
