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
 */const jf=()=>{};var $l={};/**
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
 */const _u=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},zf=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=n[t++],o=n[t++],l=n[t++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},vu={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const i=n[r],o=r+1<n.length,l=o?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,p=i>>2,v=(i&3)<<4|l>>4;let _=(l&15)<<2|d>>6,R=d&63;u||(R=64,o||(_=64)),s.push(t[p],t[v],t[_],t[R])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(_u(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):zf(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const i=t[n.charAt(r++)],l=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const v=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||l==null||d==null||v==null)throw new Bf;const _=i<<2|l>>4;if(s.push(_),d!==64){const R=l<<4&240|d>>2;if(s.push(R),v!==64){const k=d<<6&192|v;s.push(k)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class Bf extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const qf=function(n){const e=_u(n);return vu.encodeByteArray(e,!0)},Vr=function(n){return qf(n).replace(/\./g,"")},yu=function(n){try{return vu.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Hf(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Wf=()=>Hf().__FIREBASE_DEFAULTS__,Gf=()=>{if(typeof process>"u"||typeof $l>"u")return;const n=$l.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Kf=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&yu(n[1]);return e&&JSON.parse(e)},ri=()=>{try{return jf()||Wf()||Gf()||Kf()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Eu=n=>{var e,t;return(t=(e=ri())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Qf=n=>{const e=Eu(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},wu=()=>{var n;return(n=ri())===null||n===void 0?void 0:n.config},Tu=n=>{var e;return(e=ri())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Jf{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function Un(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Iu(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Yf(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Vr(JSON.stringify(t)),Vr(JSON.stringify(o)),""].join(".")}const ys={};function Xf(){const n={prod:[],emulator:[]};for(const e of Object.keys(ys))ys[e]?n.emulator.push(e):n.prod.push(e);return n}function Zf(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Fl=!1;function bu(n,e){if(typeof window>"u"||typeof document>"u"||!Un(window.location.host)||ys[n]===e||ys[n]||Fl)return;ys[n]=e;function t(_){return`__firebase__banner__${_}`}const s="__firebase__banner",i=Xf().prod.length>0;function o(){const _=document.getElementById(s);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,R){_.setAttribute("width","24"),_.setAttribute("id",R),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function d(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{Fl=!0,o()},_}function p(_,R){_.setAttribute("id",R),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function v(){const _=Zf(s),R=t("text"),k=document.getElementById(R)||document.createElement("span"),O=t("learnmore"),V=document.getElementById(O)||document.createElement("a"),L=t("preprendIcon"),j=document.getElementById(L)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const z=_.element;l(z),p(V,O);const re=d();u(j,L),z.append(j,k,V,re),document.body.appendChild(z)}i?(k.innerText="Preview backend disconnected.",j.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(j.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,k.innerText="Preview backend running in this workspace."),k.setAttribute("id",R)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",v):v()}/**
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
 */function Ve(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function ep(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ve())}function tp(){var n;const e=(n=ri())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function np(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function sp(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function rp(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ip(){const n=Ve();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ap(){return!tp()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function op(){try{return typeof indexedDB=="object"}catch{return!1}}function lp(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const cp="FirebaseError";class wt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=cp,Object.setPrototypeOf(this,wt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,xs.prototype.create)}}class xs{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?up(i,s):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new wt(r,l,s)}}function up(n,e){return n.replace(hp,(t,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const hp=/\{\$([^}]+)}/g;function dp(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function nn(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const i=n[r],o=e[r];if(Ul(i)&&Ul(o)){if(!nn(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function Ul(n){return n!==null&&typeof n=="object"}/**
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
 */function $s(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function hs(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function ds(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function fp(n,e){const t=new pp(n,e);return t.subscribe.bind(t)}class pp{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");mp(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Xi),r.error===void 0&&(r.error=Xi),r.complete===void 0&&(r.complete=Xi);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function mp(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Xi(){}/**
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
 */function _e(n){return n&&n._delegate?n._delegate:n}class sn{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Xt="[DEFAULT]";/**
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
 */class gp{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Jf;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(vp(e))try{this.getOrInitializeService({instanceIdentifier:Xt})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Xt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xt){return this.instances.has(e)}getOptions(e=Xt){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);s===l&&o.resolve(r)}return r}onInit(e,t){var s;const r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:_p(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Xt){return this.component?this.component.multipleInstances?e:Xt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function _p(n){return n===Xt?void 0:n}function vp(n){return n.instantiationMode==="EAGER"}/**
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
 */class yp{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new gp(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Q;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Q||(Q={}));const Ep={debug:Q.DEBUG,verbose:Q.VERBOSE,info:Q.INFO,warn:Q.WARN,error:Q.ERROR,silent:Q.SILENT},wp=Q.INFO,Tp={[Q.DEBUG]:"log",[Q.VERBOSE]:"log",[Q.INFO]:"info",[Q.WARN]:"warn",[Q.ERROR]:"error"},Ip=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=Tp[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Oa{constructor(e){this.name=e,this._logLevel=wp,this._logHandler=Ip,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Q))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Ep[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Q.DEBUG,...e),this._logHandler(this,Q.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Q.VERBOSE,...e),this._logHandler(this,Q.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Q.INFO,...e),this._logHandler(this,Q.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Q.WARN,...e),this._logHandler(this,Q.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Q.ERROR,...e),this._logHandler(this,Q.ERROR,...e)}}const bp=(n,e)=>e.some(t=>n instanceof t);let jl,zl;function Ap(){return jl||(jl=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Sp(){return zl||(zl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Au=new WeakMap,ha=new WeakMap,Su=new WeakMap,Zi=new WeakMap,La=new WeakMap;function Rp(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Ot(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Au.set(t,n)}).catch(()=>{}),La.set(e,n),e}function Pp(n){if(ha.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});ha.set(n,e)}let da={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ha.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Su.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ot(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Cp(n){da=n(da)}function kp(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(ea(this),e,...t);return Su.set(s,e.sort?e.sort():[e]),Ot(s)}:Sp().includes(n)?function(...e){return n.apply(ea(this),e),Ot(Au.get(this))}:function(...e){return Ot(n.apply(ea(this),e))}}function Dp(n){return typeof n=="function"?kp(n):(n instanceof IDBTransaction&&Pp(n),bp(n,Ap())?new Proxy(n,da):n)}function Ot(n){if(n instanceof IDBRequest)return Rp(n);if(Zi.has(n))return Zi.get(n);const e=Dp(n);return e!==n&&(Zi.set(n,e),La.set(e,n)),e}const ea=n=>La.get(n);function Vp(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(n,e),l=Ot(o);return s&&o.addEventListener("upgradeneeded",u=>{s(Ot(o.result),u.oldVersion,u.newVersion,Ot(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const Np=["get","getKey","getAll","getAllKeys","count"],Mp=["put","add","delete","clear"],ta=new Map;function Bl(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ta.get(e))return ta.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=Mp.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Np.includes(t)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let d=u.store;return s&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),r&&u.done]))[0]};return ta.set(e,i),i}Cp(n=>({...n,get:(e,t,s)=>Bl(e,t)||n.get(e,t,s),has:(e,t)=>!!Bl(e,t)||n.has(e,t)}));/**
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
 */class Op{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Lp(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Lp(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const fa="@firebase/app",ql="0.13.2";/**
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
 */const _t=new Oa("@firebase/app"),xp="@firebase/app-compat",$p="@firebase/analytics-compat",Fp="@firebase/analytics",Up="@firebase/app-check-compat",jp="@firebase/app-check",zp="@firebase/auth",Bp="@firebase/auth-compat",qp="@firebase/database",Hp="@firebase/data-connect",Wp="@firebase/database-compat",Gp="@firebase/functions",Kp="@firebase/functions-compat",Qp="@firebase/installations",Jp="@firebase/installations-compat",Yp="@firebase/messaging",Xp="@firebase/messaging-compat",Zp="@firebase/performance",em="@firebase/performance-compat",tm="@firebase/remote-config",nm="@firebase/remote-config-compat",sm="@firebase/storage",rm="@firebase/storage-compat",im="@firebase/firestore",am="@firebase/ai",om="@firebase/firestore-compat",lm="firebase",cm="11.10.0";/**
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
 */const pa="[DEFAULT]",um={[fa]:"fire-core",[xp]:"fire-core-compat",[Fp]:"fire-analytics",[$p]:"fire-analytics-compat",[jp]:"fire-app-check",[Up]:"fire-app-check-compat",[zp]:"fire-auth",[Bp]:"fire-auth-compat",[qp]:"fire-rtdb",[Hp]:"fire-data-connect",[Wp]:"fire-rtdb-compat",[Gp]:"fire-fn",[Kp]:"fire-fn-compat",[Qp]:"fire-iid",[Jp]:"fire-iid-compat",[Yp]:"fire-fcm",[Xp]:"fire-fcm-compat",[Zp]:"fire-perf",[em]:"fire-perf-compat",[tm]:"fire-rc",[nm]:"fire-rc-compat",[sm]:"fire-gcs",[rm]:"fire-gcs-compat",[im]:"fire-fst",[om]:"fire-fst-compat",[am]:"fire-vertex","fire-js":"fire-js",[lm]:"fire-js-all"};/**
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
 */const Nr=new Map,hm=new Map,ma=new Map;function Hl(n,e){try{n.container.addComponent(e)}catch(t){_t.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Vn(n){const e=n.name;if(ma.has(e))return _t.debug(`There were multiple attempts to register component ${e}.`),!1;ma.set(e,n);for(const t of Nr.values())Hl(t,n);for(const t of hm.values())Hl(t,n);return!0}function xa(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Oe(n){return n==null?!1:n.settings!==void 0}/**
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
 */const dm={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Lt=new xs("app","Firebase",dm);/**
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
 */class fm{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new sn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Lt.create("app-deleted",{appName:this._name})}}/**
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
 */const jn=cm;function Ru(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:pa,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Lt.create("bad-app-name",{appName:String(r)});if(t||(t=wu()),!t)throw Lt.create("no-options");const i=Nr.get(r);if(i){if(nn(t,i.options)&&nn(s,i.config))return i;throw Lt.create("duplicate-app",{appName:r})}const o=new yp(r);for(const u of ma.values())o.addComponent(u);const l=new fm(t,s,o);return Nr.set(r,l),l}function Pu(n=pa){const e=Nr.get(n);if(!e&&n===pa&&wu())return Ru();if(!e)throw Lt.create("no-app",{appName:n});return e}function xt(n,e,t){var s;let r=(s=um[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${r}" with version "${e}":`];i&&l.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),_t.warn(l.join(" "));return}Vn(new sn(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const pm="firebase-heartbeat-database",mm=1,Ss="firebase-heartbeat-store";let na=null;function Cu(){return na||(na=Vp(pm,mm,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ss)}catch(t){console.warn(t)}}}}).catch(n=>{throw Lt.create("idb-open",{originalErrorMessage:n.message})})),na}async function gm(n){try{const t=(await Cu()).transaction(Ss),s=await t.objectStore(Ss).get(ku(n));return await t.done,s}catch(e){if(e instanceof wt)_t.warn(e.message);else{const t=Lt.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});_t.warn(t.message)}}}async function Wl(n,e){try{const s=(await Cu()).transaction(Ss,"readwrite");await s.objectStore(Ss).put(e,ku(n)),await s.done}catch(t){if(t instanceof wt)_t.warn(t.message);else{const s=Lt.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});_t.warn(s.message)}}}function ku(n){return`${n.name}!${n.options.appId}`}/**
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
 */const _m=1024,vm=30;class ym{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new wm(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Gl();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>vm){const o=Tm(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){_t.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Gl(),{heartbeatsToSend:s,unsentEntries:r}=Em(this._heartbeatsCache.heartbeats),i=Vr(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return _t.warn(t),""}}}function Gl(){return new Date().toISOString().substring(0,10)}function Em(n,e=_m){const t=[];let s=n.slice();for(const r of n){const i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Kl(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Kl(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class wm{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return op()?lp().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await gm(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Wl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Wl(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Kl(n){return Vr(JSON.stringify({version:2,heartbeats:n})).length}function Tm(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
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
 */function Im(n){Vn(new sn("platform-logger",e=>new Op(e),"PRIVATE")),Vn(new sn("heartbeat",e=>new ym(e),"PRIVATE")),xt(fa,ql,n),xt(fa,ql,"esm2017"),xt("fire-js","")}Im("");function $a(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function Du(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const bm=Du,Vu=new xs("auth","Firebase",Du());/**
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
 */const Mr=new Oa("@firebase/auth");function Am(n,...e){Mr.logLevel<=Q.WARN&&Mr.warn(`Auth (${jn}): ${n}`,...e)}function Tr(n,...e){Mr.logLevel<=Q.ERROR&&Mr.error(`Auth (${jn}): ${n}`,...e)}/**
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
 */function He(n,...e){throw Ua(n,...e)}function qe(n,...e){return Ua(n,...e)}function Fa(n,e,t){const s=Object.assign(Object.assign({},bm()),{[e]:t});return new xs("auth","Firebase",s).create(e,{appName:n.name})}function Xe(n){return Fa(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Nu(n,e,t){const s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&He(n,"argument-error"),Fa(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ua(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Vu.create(n,...e)}function F(n,e,...t){if(!n)throw Ua(e,...t)}function dt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Tr(e),new Error(e)}function vt(n,e){n||dt(e)}/**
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
 */function ga(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Sm(){return Ql()==="http:"||Ql()==="https:"}function Ql(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Rm(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sm()||sp()||"connection"in navigator)?navigator.onLine:!0}function Pm(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class Fs{constructor(e,t){this.shortDelay=e,this.longDelay=t,vt(t>e,"Short delay should be less than long delay!"),this.isMobile=ep()||rp()}get(){return Rm()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function ja(n,e){vt(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Mu{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;dt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;dt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;dt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Cm={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const km=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Dm=new Fs(3e4,6e4);function Tt(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Je(n,e,t,s,r={}){return Ou(n,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const l=$s(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:u},i);return np()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Un(n.emulatorConfig.host)&&(d.credentials="include"),Mu.fetch()(await Lu(n,n.config.apiHost,t,l),d)})}async function Ou(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},Cm),e);try{const r=new Nm(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw pr(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw pr(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw pr(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw pr(n,"user-disabled",o);const p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Fa(n,p,d);He(n,p)}}catch(r){if(r instanceof wt)throw r;He(n,"network-request-failed",{message:String(r)})}}async function Us(n,e,t,s,r={}){const i=await Je(n,e,t,s,r);return"mfaPendingCredential"in i&&He(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Lu(n,e,t,s){const r=`${e}${t}?${s}`,i=n,o=i.config.emulator?ja(n.config,r):`${n.config.apiScheme}://${r}`;return km.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Vm(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Nm{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(qe(this.auth,"network-request-failed")),Dm.get())})}}function pr(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=qe(n,e,s);return r.customData._tokenResponse=t,r}function Jl(n){return n!==void 0&&n.enterprise!==void 0}class Mm{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Vm(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Om(n,e){return Je(n,"GET","/v2/recaptchaConfig",Tt(n,e))}/**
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
 */async function Lm(n,e){return Je(n,"POST","/v1/accounts:delete",e)}async function Or(n,e){return Je(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Es(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function xm(n,e=!1){const t=_e(n),s=await t.getIdToken(e),r=za(s);F(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:Es(sa(r.auth_time)),issuedAtTime:Es(sa(r.iat)),expirationTime:Es(sa(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function sa(n){return Number(n)*1e3}function za(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return Tr("JWT malformed, contained fewer than 3 sections"),null;try{const r=yu(t);return r?JSON.parse(r):(Tr("Failed to decode base64 JWT payload"),null)}catch(r){return Tr("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function Yl(n){const e=za(n);return F(e,"internal-error"),F(typeof e.exp<"u","internal-error"),F(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function rn(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof wt&&$m(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function $m({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Fm{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class _a{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Es(this.lastLoginAt),this.creationTime=Es(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Lr(n){var e;const t=n.auth,s=await n.getIdToken(),r=await rn(n,Or(t,{idToken:s}));F(r==null?void 0:r.users.length,t,"internal-error");const i=r.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?xu(i.providerUserInfo):[],l=jm(n.providerData,o),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(l!=null&&l.length),p=u?d:!1,v={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new _a(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(n,v)}async function Um(n){const e=_e(n);await Lr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function jm(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function xu(n){return n.map(e=>{var{providerId:t}=e,s=$a(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function zm(n,e){const t=await Ou(n,{},async()=>{const s=$s({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,o=await Lu(n,r,"/v1/token",`key=${i}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return n.emulatorConfig&&Un(n.emulatorConfig.host)&&(u.credentials="include"),Mu.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Bm(n,e){return Je(n,"POST","/v2/accounts:revokeToken",Tt(n,e))}/**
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
 */class Pn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){F(e.idToken,"internal-error"),F(typeof e.idToken<"u","internal-error"),F(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Yl(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){F(e.length!==0,"internal-error");const t=Yl(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(F(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:i}=await zm(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:i}=t,o=new Pn;return s&&(F(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(F(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(F(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Pn,this.toJSON())}_performRefresh(){return dt("not implemented")}}/**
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
 */function Ct(n,e){F(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Ke{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=$a(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Fm(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new _a(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await rn(this,this.stsTokenManager.getToken(this.auth,e));return F(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return xm(this,e)}reload(){return Um(this)}_assign(e){this!==e&&(F(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ke(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){F(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Lr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Oe(this.auth.app))return Promise.reject(Xe(this.auth));const e=await this.getIdToken();return await rn(this,Lm(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,o,l,u,d,p;const v=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(r=t.email)!==null&&r!==void 0?r:void 0,R=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,k=(o=t.photoURL)!==null&&o!==void 0?o:void 0,O=(l=t.tenantId)!==null&&l!==void 0?l:void 0,V=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,L=(d=t.createdAt)!==null&&d!==void 0?d:void 0,j=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:z,emailVerified:re,isAnonymous:Le,providerData:te,stsTokenManager:T}=t;F(z&&T,e,"internal-error");const g=Pn.fromJSON(this.name,T);F(typeof z=="string",e,"internal-error"),Ct(v,e.name),Ct(_,e.name),F(typeof re=="boolean",e,"internal-error"),F(typeof Le=="boolean",e,"internal-error"),Ct(R,e.name),Ct(k,e.name),Ct(O,e.name),Ct(V,e.name),Ct(L,e.name),Ct(j,e.name);const E=new Ke({uid:z,auth:e,email:_,emailVerified:re,displayName:v,isAnonymous:Le,photoURL:k,phoneNumber:R,tenantId:O,stsTokenManager:g,createdAt:L,lastLoginAt:j});return te&&Array.isArray(te)&&(E.providerData=te.map(w=>Object.assign({},w))),V&&(E._redirectEventId=V),E}static async _fromIdTokenResponse(e,t,s=!1){const r=new Pn;r.updateFromServerResponse(t);const i=new Ke({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await Lr(i),i}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];F(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?xu(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(i!=null&&i.length),l=new Pn;l.updateFromIdToken(s);const u=new Ke({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new _a(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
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
 */const Xl=new Map;function ft(n){vt(n instanceof Function,"Expected a class definition");let e=Xl.get(n);return e?(vt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Xl.set(n,e),e)}/**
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
 */class $u{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}$u.type="NONE";const Zl=$u;/**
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
 */function Ir(n,e,t){return`firebase:${n}:${e}:${t}`}class Cn{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=Ir(this.userKey,r.apiKey,i),this.fullPersistenceKey=Ir("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Or(this.auth,{idToken:e}).catch(()=>{});return t?Ke._fromGetAccountInfoResponse(this.auth,t,e):null}return Ke._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new Cn(ft(Zl),e,s);const r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=r[0]||ft(Zl);const o=Ir(s,e.config.apiKey,e.name);let l=null;for(const d of t)try{const p=await d._get(o);if(p){let v;if(typeof p=="string"){const _=await Or(e,{idToken:p}).catch(()=>{});if(!_)break;v=await Ke._fromGetAccountInfoResponse(e,_,p)}else v=Ke._fromJSON(e,p);d!==i&&(l=v),i=d;break}}catch{}const u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new Cn(i,e,s):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Cn(i,e,s))}}/**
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
 */function ec(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(zu(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Fu(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(qu(e))return"Blackberry";if(Hu(e))return"Webos";if(Uu(e))return"Safari";if((e.includes("chrome/")||ju(e))&&!e.includes("edge/"))return"Chrome";if(Bu(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Fu(n=Ve()){return/firefox\//i.test(n)}function Uu(n=Ve()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ju(n=Ve()){return/crios\//i.test(n)}function zu(n=Ve()){return/iemobile/i.test(n)}function Bu(n=Ve()){return/android/i.test(n)}function qu(n=Ve()){return/blackberry/i.test(n)}function Hu(n=Ve()){return/webos/i.test(n)}function Ba(n=Ve()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function qm(n=Ve()){var e;return Ba(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Hm(){return ip()&&document.documentMode===10}function Wu(n=Ve()){return Ba(n)||Bu(n)||Hu(n)||qu(n)||/windows phone/i.test(n)||zu(n)}/**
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
 */function Gu(n,e=[]){let t;switch(n){case"Browser":t=ec(Ve());break;case"Worker":t=`${ec(Ve())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${jn}/${s}`}/**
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
 */class Wm{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Gm(n,e={}){return Je(n,"GET","/v2/passwordPolicy",Tt(n,e))}/**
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
 */const Km=6;class Qm{constructor(e){var t,s,r,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:Km,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class Jm{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new tc(this),this.idTokenSubscription=new tc(this),this.beforeStateQueue=new Wm(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Vu,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ft(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await Cn.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Or(this,{idToken:e}),s=await Ke._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Oe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return F(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Lr(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Pm()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Oe(this.app))return Promise.reject(Xe(this));const t=e?_e(e):null;return t&&F(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&F(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Oe(this.app)?Promise.reject(Xe(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Oe(this.app)?Promise.reject(Xe(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ft(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Gm(this),t=new Qm(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new xs("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Bm(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ft(e)||this._popupRedirectResolver;F(t,this,"argument-error"),this.redirectPersistenceManager=await Cn.create(this,[ft(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(F(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,r);return()=>{o=!0,u()}}else{const u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return F(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Gu(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Oe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Am(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function It(n){return _e(n)}class tc{constructor(e){this.auth=e,this.observer=null,this.addObserver=fp(t=>this.observer=t)}get next(){return F(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let ii={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Ym(n){ii=n}function Ku(n){return ii.loadJS(n)}function Xm(){return ii.recaptchaEnterpriseScript}function Zm(){return ii.gapiScript}function eg(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class tg{constructor(){this.enterprise=new ng}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class ng{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const sg="recaptcha-enterprise",Qu="NO_RECAPTCHA";class rg{constructor(e){this.type=sg,this.auth=It(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{Om(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new Mm(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function r(i,o,l){const u=window.grecaptcha;Jl(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(Qu)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new tg().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{s(this.auth).then(l=>{if(!t&&Jl(window.grecaptcha))r(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Xm();u.length!==0&&(u+=l),Ku(u).then(()=>{r(l,i,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function nc(n,e,t,s=!1,r=!1){const i=new rg(n);let o;if(r)o=Qu;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return s?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function xr(n,e,t,s,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await nc(n,e,t,t==="getOobCode");return s(n,o)}else return s(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await nc(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(o)})}/**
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
 */function ig(n,e){const t=xa(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(nn(i,e??{}))return r;He(r,"already-initialized")}return t.initialize({options:e})}function ag(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(ft);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function og(n,e,t){const s=It(n);F(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=Ju(e),{host:o,port:l}=lg(e),u=l===null?"":`:${l}`,d={url:`${i}//${o}${u}/`},p=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){F(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),F(nn(d,s.config.emulator)&&nn(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Un(o)?(Iu(`${i}//${o}${u}`),bu("Auth",!0)):cg()}function Ju(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function lg(n){const e=Ju(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:sc(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:sc(o)}}}function sc(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function cg(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class qa{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return dt("not implemented")}_getIdTokenResponse(e){return dt("not implemented")}_linkToIdToken(e,t){return dt("not implemented")}_getReauthenticationResolver(e){return dt("not implemented")}}async function ug(n,e){return Je(n,"POST","/v1/accounts:update",e)}async function hg(n,e){return Je(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function dg(n,e){return Us(n,"POST","/v1/accounts:signInWithPassword",Tt(n,e))}async function fg(n,e){return Je(n,"POST","/v1/accounts:sendOobCode",Tt(n,e))}async function pg(n,e){return fg(n,e)}/**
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
 */async function mg(n,e){return Us(n,"POST","/v1/accounts:signInWithEmailLink",Tt(n,e))}async function gg(n,e){return Us(n,"POST","/v1/accounts:signInWithEmailLink",Tt(n,e))}/**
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
 */class Rs extends qa{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Rs(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new Rs(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return xr(e,t,"signInWithPassword",dg);case"emailLink":return mg(e,{email:this._email,oobCode:this._password});default:He(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return xr(e,s,"signUpPassword",hg);case"emailLink":return gg(e,{idToken:t,email:this._email,oobCode:this._password});default:He(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function kn(n,e){return Us(n,"POST","/v1/accounts:signInWithIdp",Tt(n,e))}/**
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
 */const _g="http://localhost";class an extends qa{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new an(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):He("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=$a(t,["providerId","signInMethod"]);if(!s||!r)return null;const o=new an(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return kn(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,kn(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,kn(e,t)}buildRequest(){const e={requestUri:_g,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=$s(t)}return e}}/**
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
 */function vg(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function yg(n){const e=hs(ds(n)).link,t=e?hs(ds(e)).deep_link_id:null,s=hs(ds(n)).deep_link_id;return(s?hs(ds(s)).link:null)||s||t||e||n}class Ha{constructor(e){var t,s,r,i,o,l;const u=hs(ds(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(s=u.oobCode)!==null&&s!==void 0?s:null,v=vg((r=u.mode)!==null&&r!==void 0?r:null);F(d&&p&&v,"argument-error"),this.apiKey=d,this.operation=v,this.code=p,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=yg(e);try{return new Ha(t)}catch{return null}}}/**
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
 */class Gt{constructor(){this.providerId=Gt.PROVIDER_ID}static credential(e,t){return Rs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=Ha.parseLink(t);return F(s,"argument-error"),Rs._fromEmailAndCode(e,s.code,s.tenantId)}}Gt.PROVIDER_ID="password";Gt.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Gt.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class ai{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class js extends ai{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class kt extends js{constructor(){super("facebook.com")}static credential(e){return an._fromParams({providerId:kt.PROVIDER_ID,signInMethod:kt.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return kt.credentialFromTaggedObject(e)}static credentialFromError(e){return kt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return kt.credential(e.oauthAccessToken)}catch{return null}}}kt.FACEBOOK_SIGN_IN_METHOD="facebook.com";kt.PROVIDER_ID="facebook.com";/**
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
 */class ht extends js{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return an._fromParams({providerId:ht.PROVIDER_ID,signInMethod:ht.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return ht.credentialFromTaggedObject(e)}static credentialFromError(e){return ht.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return ht.credential(t,s)}catch{return null}}}ht.GOOGLE_SIGN_IN_METHOD="google.com";ht.PROVIDER_ID="google.com";/**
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
 */class Dt extends js{constructor(){super("github.com")}static credential(e){return an._fromParams({providerId:Dt.PROVIDER_ID,signInMethod:Dt.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Dt.credentialFromTaggedObject(e)}static credentialFromError(e){return Dt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Dt.credential(e.oauthAccessToken)}catch{return null}}}Dt.GITHUB_SIGN_IN_METHOD="github.com";Dt.PROVIDER_ID="github.com";/**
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
 */class Vt extends js{constructor(){super("twitter.com")}static credential(e,t){return an._fromParams({providerId:Vt.PROVIDER_ID,signInMethod:Vt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Vt.credentialFromTaggedObject(e)}static credentialFromError(e){return Vt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Vt.credential(t,s)}catch{return null}}}Vt.TWITTER_SIGN_IN_METHOD="twitter.com";Vt.PROVIDER_ID="twitter.com";/**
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
 */async function Eg(n,e){return Us(n,"POST","/v1/accounts:signUp",Tt(n,e))}/**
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
 */class on{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const i=await Ke._fromIdTokenResponse(e,s,r),o=rc(s);return new on({user:i,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=rc(s);return new on({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function rc(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class $r extends wt{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,$r.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new $r(e,t,s,r)}}function Yu(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?$r._fromErrorAndOperation(n,i,e,s):i})}async function wg(n,e,t=!1){const s=await rn(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return on._forOperation(n,"link",s)}/**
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
 */async function Xu(n,e,t=!1){const{auth:s}=n;if(Oe(s.app))return Promise.reject(Xe(s));const r="reauthenticate";try{const i=await rn(n,Yu(s,r,e,n),t);F(i.idToken,s,"internal-error");const o=za(i.idToken);F(o,s,"internal-error");const{sub:l}=o;return F(n.uid===l,s,"user-mismatch"),on._forOperation(n,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&He(s,"user-mismatch"),i}}/**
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
 */async function Zu(n,e,t=!1){if(Oe(n.app))return Promise.reject(Xe(n));const s="signIn",r=await Yu(n,s,e),i=await on._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}async function Tg(n,e){return Zu(It(n),e)}async function eh(n,e){return Xu(_e(n),e)}/**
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
 */async function th(n){const e=It(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function Ig(n,e,t){const s=It(n);await xr(s,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",pg)}async function bg(n,e,t){if(Oe(n.app))return Promise.reject(Xe(n));const s=It(n),o=await xr(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Eg).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&th(n),u}),l=await on._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(l.user),l}function Ag(n,e,t){return Oe(n.app)?Promise.reject(Xe(n)):Tg(_e(n),Gt.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&th(n),s})}/**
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
 */async function Sg(n,e){return Je(n,"POST","/v1/accounts:update",e)}/**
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
 */async function nh(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const s=_e(n),i={idToken:await s.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},o=await rn(s,Sg(s.auth,i));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;const l=s.providerData.find(({providerId:u})=>u==="password");l&&(l.displayName=s.displayName,l.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function Rg(n,e){const t=_e(n);return Oe(t.auth.app)?Promise.reject(Xe(t.auth)):sh(t,e,null)}function Pg(n,e){return sh(_e(n),null,e)}async function sh(n,e,t){const{auth:s}=n,i={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(i.email=e),t&&(i.password=t);const o=await rn(n,ug(s,i));await n._updateTokensIfNecessary(o,!0)}function Cg(n,e,t,s){return _e(n).onIdTokenChanged(e,t,s)}function kg(n,e,t){return _e(n).beforeAuthStateChanged(e,t)}function Dg(n,e,t,s){return _e(n).onAuthStateChanged(e,t,s)}function Vg(n){return _e(n).signOut()}async function Ng(n){return _e(n).delete()}const Fr="__sak";/**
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
 */class rh{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Fr,"1"),this.storage.removeItem(Fr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const Mg=1e3,Og=10;class ih extends rh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Wu(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);Hm()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Og):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Mg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}ih.type="LOCAL";const Lg=ih;/**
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
 */class ah extends rh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}ah.type="SESSION";const oh=ah;/**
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
 */function xg(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class oi{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new oi(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const l=Array.from(o).map(async d=>d(t.origin,i)),u=await xg(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}oi.receivers=[];/**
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
 */function Wa(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class $g{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const d=Wa("",20);r.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(v){const _=v;if(_.data.eventId===d)switch(_.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(_.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Ze(){return window}function Fg(n){Ze().location.href=n}/**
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
 */function lh(){return typeof Ze().WorkerGlobalScope<"u"&&typeof Ze().importScripts=="function"}async function Ug(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function jg(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function zg(){return lh()?self:null}/**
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
 */const ch="firebaseLocalStorageDb",Bg=1,Ur="firebaseLocalStorage",uh="fbase_key";class zs{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function li(n,e){return n.transaction([Ur],e?"readwrite":"readonly").objectStore(Ur)}function qg(){const n=indexedDB.deleteDatabase(ch);return new zs(n).toPromise()}function va(){const n=indexedDB.open(ch,Bg);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(Ur,{keyPath:uh})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(Ur)?e(s):(s.close(),await qg(),e(await va()))})})}async function ic(n,e,t){const s=li(n,!0).put({[uh]:e,value:t});return new zs(s).toPromise()}async function Hg(n,e){const t=li(n,!1).get(e),s=await new zs(t).toPromise();return s===void 0?null:s.value}function ac(n,e){const t=li(n,!0).delete(e);return new zs(t).toPromise()}const Wg=800,Gg=3;class hh{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await va(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>Gg)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return lh()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=oi._getInstance(zg()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Ug(),!this.activeServiceWorker)return;this.sender=new $g(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||jg()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await va();return await ic(e,Fr,"1"),await ac(e,Fr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>ic(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>Hg(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>ac(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=li(r,!1).getAll();return new zs(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Wg)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}hh.type="LOCAL";const Kg=hh;new Fs(3e4,6e4);/**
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
 */function Ga(n,e){return e?ft(e):(F(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Ka extends qa{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return kn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return kn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return kn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Qg(n){return Zu(n.auth,new Ka(n),n.bypassAuthState)}function Jg(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),Xu(t,new Ka(n),n.bypassAuthState)}async function Yg(n){const{auth:e,user:t}=n;return F(t,e,"internal-error"),wg(t,new Ka(n),n.bypassAuthState)}/**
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
 */class dh{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Qg;case"linkViaPopup":case"linkViaRedirect":return Yg;case"reauthViaPopup":case"reauthViaRedirect":return Jg;default:He(this.auth,"internal-error")}}resolve(e){vt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){vt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Xg=new Fs(2e3,1e4);async function Zg(n,e,t){if(Oe(n.app))return Promise.reject(qe(n,"operation-not-supported-in-this-environment"));const s=It(n);Nu(n,e,ai);const r=Ga(s,t);return new Nt(s,"signInViaPopup",e,r).executeNotNull()}async function e_(n,e,t){const s=_e(n);if(Oe(s.auth.app))return Promise.reject(qe(s.auth,"operation-not-supported-in-this-environment"));Nu(s.auth,e,ai);const r=Ga(s.auth,t);return new Nt(s.auth,"reauthViaPopup",e,r,s).executeNotNull()}class Nt extends dh{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,Nt.currentPopupAction&&Nt.currentPopupAction.cancel(),Nt.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return F(e,this.auth,"internal-error"),e}async onExecution(){vt(this.filter.length===1,"Popup operations only handle one event");const e=Wa();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qe(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qe(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Nt.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qe(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Xg.get())};e()}}Nt.currentPopupAction=null;/**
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
 */const t_="pendingRedirect",br=new Map;class n_ extends dh{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=br.get(this.auth._key());if(!e){try{const s=await s_(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}br.set(this.auth._key(),e)}return this.bypassAuthState||br.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function s_(n,e){const t=a_(e),s=i_(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function r_(n,e){br.set(n._key(),e)}function i_(n){return ft(n._redirectPersistence)}function a_(n){return Ir(t_,n.config.apiKey,n.name)}async function o_(n,e,t=!1){if(Oe(n.app))return Promise.reject(Xe(n));const s=It(n),r=Ga(s,e),o=await new n_(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const l_=600*1e3;class c_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!u_(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!fh(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(qe(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=l_&&this.cachedEventUids.clear(),this.cachedEventUids.has(oc(e))}saveEventToCache(e){this.cachedEventUids.add(oc(e)),this.lastProcessedEventTime=Date.now()}}function oc(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function fh({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function u_(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return fh(n);default:return!1}}/**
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
 */async function h_(n,e={}){return Je(n,"GET","/v1/projects",e)}/**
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
 */const d_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,f_=/^https?/;async function p_(n){if(n.config.emulator)return;const{authorizedDomains:e}=await h_(n);for(const t of e)try{if(m_(t))return}catch{}He(n,"unauthorized-domain")}function m_(n){const e=ga(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!f_.test(t))return!1;if(d_.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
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
 */const g_=new Fs(3e4,6e4);function lc(){const n=Ze().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function __(n){return new Promise((e,t)=>{var s,r,i;function o(){lc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{lc(),t(qe(n,"network-request-failed"))},timeout:g_.get()})}if(!((r=(s=Ze().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=Ze().gapi)===null||i===void 0)&&i.load)o();else{const l=eg("iframefcb");return Ze()[l]=()=>{gapi.load?o():t(qe(n,"network-request-failed"))},Ku(`${Zm()}?onload=${l}`).catch(u=>t(u))}}).catch(e=>{throw Ar=null,e})}let Ar=null;function v_(n){return Ar=Ar||__(n),Ar}/**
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
 */const y_=new Fs(5e3,15e3),E_="__/auth/iframe",w_="emulator/auth/iframe",T_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},I_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function b_(n){const e=n.config;F(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?ja(e,w_):`https://${n.config.authDomain}/${E_}`,s={apiKey:e.apiKey,appName:n.name,v:jn},r=I_.get(n.config.apiHost);r&&(s.eid=r);const i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${$s(s).slice(1)}`}async function A_(n){const e=await v_(n),t=Ze().gapi;return F(t,n,"internal-error"),e.open({where:document.body,url:b_(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:T_,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=qe(n,"network-request-failed"),l=Ze().setTimeout(()=>{i(o)},y_.get());function u(){Ze().clearTimeout(l),r(s)}s.ping(u).then(u,()=>{i(o)})}))}/**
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
 */const S_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},R_=500,P_=600,C_="_blank",k_="http://localhost";class cc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function D_(n,e,t,s=R_,r=P_){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},S_),{width:s.toString(),height:r.toString(),top:i,left:o}),d=Ve().toLowerCase();t&&(l=ju(d)?C_:t),Fu(d)&&(e=e||k_,u.scrollbars="yes");const p=Object.entries(u).reduce((_,[R,k])=>`${_}${R}=${k},`,"");if(qm(d)&&l!=="_self")return V_(e||"",l),new cc(null);const v=window.open(e||"",l,p);F(v,n,"popup-blocked");try{v.focus()}catch{}return new cc(v)}function V_(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const N_="__/auth/handler",M_="emulator/auth/handler",O_=encodeURIComponent("fac");async function uc(n,e,t,s,r,i){F(n.config.authDomain,n,"auth-domain-config-required"),F(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:jn,eventId:r};if(e instanceof ai){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",dp(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,v]of Object.entries({}))o[p]=v}if(e instanceof js){const p=e.getScopes().filter(v=>v!=="");p.length>0&&(o.scopes=p.join(","))}n.tenantId&&(o.tid=n.tenantId);const l=o;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const u=await n._getAppCheckToken(),d=u?`#${O_}=${encodeURIComponent(u)}`:"";return`${L_(n)}?${$s(l).slice(1)}${d}`}function L_({config:n}){return n.emulator?ja(n,M_):`https://${n.authDomain}/${N_}`}/**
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
 */const ra="webStorageSupport";class x_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=oh,this._completeRedirectFn=o_,this._overrideRedirectResult=r_}async _openPopup(e,t,s,r){var i;vt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await uc(e,t,s,ga(),r);return D_(e,o,Wa())}async _openRedirect(e,t,s,r){await this._originValidation(e);const i=await uc(e,t,s,ga(),r);return Fg(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(vt(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await A_(e),s=new c_(e);return t.register("authEvent",r=>(F(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(ra,{type:ra},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[ra];o!==void 0&&t(!!o),He(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=p_(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Wu()||Uu()||Ba()}}const $_=x_;var hc="@firebase/auth",dc="1.10.8";/**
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
 */class F_{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){F(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function U_(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function j_(n){Vn(new sn("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=s.options;F(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:o,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Gu(n)},d=new Jm(s,r,i,u);return ag(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Vn(new sn("auth-internal",e=>{const t=It(e.getProvider("auth").getImmediate());return(s=>new F_(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),xt(hc,dc,U_(n)),xt(hc,dc,"esm2017")}/**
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
 */const z_=300,B_=Tu("authIdTokenMaxAge")||z_;let fc=null;const q_=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>B_)return;const r=t==null?void 0:t.token;fc!==r&&(fc=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function H_(n=Pu()){const e=xa(n,"auth");if(e.isInitialized())return e.getImmediate();const t=ig(n,{popupRedirectResolver:$_,persistence:[Kg,Lg,oh]}),s=Tu("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const o=q_(i.toString());kg(t,o,()=>o(t.currentUser)),Cg(t,l=>o(l))}}const r=Eu("auth");return r&&og(t,`http://${r}`),t}function W_(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Ym({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const i=qe("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",W_().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});j_("Browser");var pc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var $t,ph;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,g){function E(){}E.prototype=g.prototype,T.D=g.prototype,T.prototype=new E,T.prototype.constructor=T,T.C=function(w,I,A){for(var y=Array(arguments.length-2),lt=2;lt<arguments.length;lt++)y[lt-2]=arguments[lt];return g.prototype[I].apply(w,y)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(T,g,E){E||(E=0);var w=Array(16);if(typeof g=="string")for(var I=0;16>I;++I)w[I]=g.charCodeAt(E++)|g.charCodeAt(E++)<<8|g.charCodeAt(E++)<<16|g.charCodeAt(E++)<<24;else for(I=0;16>I;++I)w[I]=g[E++]|g[E++]<<8|g[E++]<<16|g[E++]<<24;g=T.g[0],E=T.g[1],I=T.g[2];var A=T.g[3],y=g+(A^E&(I^A))+w[0]+3614090360&4294967295;g=E+(y<<7&4294967295|y>>>25),y=A+(I^g&(E^I))+w[1]+3905402710&4294967295,A=g+(y<<12&4294967295|y>>>20),y=I+(E^A&(g^E))+w[2]+606105819&4294967295,I=A+(y<<17&4294967295|y>>>15),y=E+(g^I&(A^g))+w[3]+3250441966&4294967295,E=I+(y<<22&4294967295|y>>>10),y=g+(A^E&(I^A))+w[4]+4118548399&4294967295,g=E+(y<<7&4294967295|y>>>25),y=A+(I^g&(E^I))+w[5]+1200080426&4294967295,A=g+(y<<12&4294967295|y>>>20),y=I+(E^A&(g^E))+w[6]+2821735955&4294967295,I=A+(y<<17&4294967295|y>>>15),y=E+(g^I&(A^g))+w[7]+4249261313&4294967295,E=I+(y<<22&4294967295|y>>>10),y=g+(A^E&(I^A))+w[8]+1770035416&4294967295,g=E+(y<<7&4294967295|y>>>25),y=A+(I^g&(E^I))+w[9]+2336552879&4294967295,A=g+(y<<12&4294967295|y>>>20),y=I+(E^A&(g^E))+w[10]+4294925233&4294967295,I=A+(y<<17&4294967295|y>>>15),y=E+(g^I&(A^g))+w[11]+2304563134&4294967295,E=I+(y<<22&4294967295|y>>>10),y=g+(A^E&(I^A))+w[12]+1804603682&4294967295,g=E+(y<<7&4294967295|y>>>25),y=A+(I^g&(E^I))+w[13]+4254626195&4294967295,A=g+(y<<12&4294967295|y>>>20),y=I+(E^A&(g^E))+w[14]+2792965006&4294967295,I=A+(y<<17&4294967295|y>>>15),y=E+(g^I&(A^g))+w[15]+1236535329&4294967295,E=I+(y<<22&4294967295|y>>>10),y=g+(I^A&(E^I))+w[1]+4129170786&4294967295,g=E+(y<<5&4294967295|y>>>27),y=A+(E^I&(g^E))+w[6]+3225465664&4294967295,A=g+(y<<9&4294967295|y>>>23),y=I+(g^E&(A^g))+w[11]+643717713&4294967295,I=A+(y<<14&4294967295|y>>>18),y=E+(A^g&(I^A))+w[0]+3921069994&4294967295,E=I+(y<<20&4294967295|y>>>12),y=g+(I^A&(E^I))+w[5]+3593408605&4294967295,g=E+(y<<5&4294967295|y>>>27),y=A+(E^I&(g^E))+w[10]+38016083&4294967295,A=g+(y<<9&4294967295|y>>>23),y=I+(g^E&(A^g))+w[15]+3634488961&4294967295,I=A+(y<<14&4294967295|y>>>18),y=E+(A^g&(I^A))+w[4]+3889429448&4294967295,E=I+(y<<20&4294967295|y>>>12),y=g+(I^A&(E^I))+w[9]+568446438&4294967295,g=E+(y<<5&4294967295|y>>>27),y=A+(E^I&(g^E))+w[14]+3275163606&4294967295,A=g+(y<<9&4294967295|y>>>23),y=I+(g^E&(A^g))+w[3]+4107603335&4294967295,I=A+(y<<14&4294967295|y>>>18),y=E+(A^g&(I^A))+w[8]+1163531501&4294967295,E=I+(y<<20&4294967295|y>>>12),y=g+(I^A&(E^I))+w[13]+2850285829&4294967295,g=E+(y<<5&4294967295|y>>>27),y=A+(E^I&(g^E))+w[2]+4243563512&4294967295,A=g+(y<<9&4294967295|y>>>23),y=I+(g^E&(A^g))+w[7]+1735328473&4294967295,I=A+(y<<14&4294967295|y>>>18),y=E+(A^g&(I^A))+w[12]+2368359562&4294967295,E=I+(y<<20&4294967295|y>>>12),y=g+(E^I^A)+w[5]+4294588738&4294967295,g=E+(y<<4&4294967295|y>>>28),y=A+(g^E^I)+w[8]+2272392833&4294967295,A=g+(y<<11&4294967295|y>>>21),y=I+(A^g^E)+w[11]+1839030562&4294967295,I=A+(y<<16&4294967295|y>>>16),y=E+(I^A^g)+w[14]+4259657740&4294967295,E=I+(y<<23&4294967295|y>>>9),y=g+(E^I^A)+w[1]+2763975236&4294967295,g=E+(y<<4&4294967295|y>>>28),y=A+(g^E^I)+w[4]+1272893353&4294967295,A=g+(y<<11&4294967295|y>>>21),y=I+(A^g^E)+w[7]+4139469664&4294967295,I=A+(y<<16&4294967295|y>>>16),y=E+(I^A^g)+w[10]+3200236656&4294967295,E=I+(y<<23&4294967295|y>>>9),y=g+(E^I^A)+w[13]+681279174&4294967295,g=E+(y<<4&4294967295|y>>>28),y=A+(g^E^I)+w[0]+3936430074&4294967295,A=g+(y<<11&4294967295|y>>>21),y=I+(A^g^E)+w[3]+3572445317&4294967295,I=A+(y<<16&4294967295|y>>>16),y=E+(I^A^g)+w[6]+76029189&4294967295,E=I+(y<<23&4294967295|y>>>9),y=g+(E^I^A)+w[9]+3654602809&4294967295,g=E+(y<<4&4294967295|y>>>28),y=A+(g^E^I)+w[12]+3873151461&4294967295,A=g+(y<<11&4294967295|y>>>21),y=I+(A^g^E)+w[15]+530742520&4294967295,I=A+(y<<16&4294967295|y>>>16),y=E+(I^A^g)+w[2]+3299628645&4294967295,E=I+(y<<23&4294967295|y>>>9),y=g+(I^(E|~A))+w[0]+4096336452&4294967295,g=E+(y<<6&4294967295|y>>>26),y=A+(E^(g|~I))+w[7]+1126891415&4294967295,A=g+(y<<10&4294967295|y>>>22),y=I+(g^(A|~E))+w[14]+2878612391&4294967295,I=A+(y<<15&4294967295|y>>>17),y=E+(A^(I|~g))+w[5]+4237533241&4294967295,E=I+(y<<21&4294967295|y>>>11),y=g+(I^(E|~A))+w[12]+1700485571&4294967295,g=E+(y<<6&4294967295|y>>>26),y=A+(E^(g|~I))+w[3]+2399980690&4294967295,A=g+(y<<10&4294967295|y>>>22),y=I+(g^(A|~E))+w[10]+4293915773&4294967295,I=A+(y<<15&4294967295|y>>>17),y=E+(A^(I|~g))+w[1]+2240044497&4294967295,E=I+(y<<21&4294967295|y>>>11),y=g+(I^(E|~A))+w[8]+1873313359&4294967295,g=E+(y<<6&4294967295|y>>>26),y=A+(E^(g|~I))+w[15]+4264355552&4294967295,A=g+(y<<10&4294967295|y>>>22),y=I+(g^(A|~E))+w[6]+2734768916&4294967295,I=A+(y<<15&4294967295|y>>>17),y=E+(A^(I|~g))+w[13]+1309151649&4294967295,E=I+(y<<21&4294967295|y>>>11),y=g+(I^(E|~A))+w[4]+4149444226&4294967295,g=E+(y<<6&4294967295|y>>>26),y=A+(E^(g|~I))+w[11]+3174756917&4294967295,A=g+(y<<10&4294967295|y>>>22),y=I+(g^(A|~E))+w[2]+718787259&4294967295,I=A+(y<<15&4294967295|y>>>17),y=E+(A^(I|~g))+w[9]+3951481745&4294967295,T.g[0]=T.g[0]+g&4294967295,T.g[1]=T.g[1]+(I+(y<<21&4294967295|y>>>11))&4294967295,T.g[2]=T.g[2]+I&4294967295,T.g[3]=T.g[3]+A&4294967295}s.prototype.u=function(T,g){g===void 0&&(g=T.length);for(var E=g-this.blockSize,w=this.B,I=this.h,A=0;A<g;){if(I==0)for(;A<=E;)r(this,T,A),A+=this.blockSize;if(typeof T=="string"){for(;A<g;)if(w[I++]=T.charCodeAt(A++),I==this.blockSize){r(this,w),I=0;break}}else for(;A<g;)if(w[I++]=T[A++],I==this.blockSize){r(this,w),I=0;break}}this.h=I,this.o+=g},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var g=1;g<T.length-8;++g)T[g]=0;var E=8*this.o;for(g=T.length-8;g<T.length;++g)T[g]=E&255,E/=256;for(this.u(T),T=Array(16),g=E=0;4>g;++g)for(var w=0;32>w;w+=8)T[E++]=this.g[g]>>>w&255;return T};function i(T,g){var E=l;return Object.prototype.hasOwnProperty.call(E,T)?E[T]:E[T]=g(T)}function o(T,g){this.h=g;for(var E=[],w=!0,I=T.length-1;0<=I;I--){var A=T[I]|0;w&&A==g||(E[I]=A,w=!1)}this.g=E}var l={};function u(T){return-128<=T&&128>T?i(T,function(g){return new o([g|0],0>g?-1:0)}):new o([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return v;if(0>T)return V(d(-T));for(var g=[],E=1,w=0;T>=E;w++)g[w]=T/E|0,E*=4294967296;return new o(g,0)}function p(T,g){if(T.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(T.charAt(0)=="-")return V(p(T.substring(1),g));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=d(Math.pow(g,8)),w=v,I=0;I<T.length;I+=8){var A=Math.min(8,T.length-I),y=parseInt(T.substring(I,I+A),g);8>A?(A=d(Math.pow(g,A)),w=w.j(A).add(d(y))):(w=w.j(E),w=w.add(d(y)))}return w}var v=u(0),_=u(1),R=u(16777216);n=o.prototype,n.m=function(){if(O(this))return-V(this).m();for(var T=0,g=1,E=0;E<this.g.length;E++){var w=this.i(E);T+=(0<=w?w:4294967296+w)*g,g*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(k(this))return"0";if(O(this))return"-"+V(this).toString(T);for(var g=d(Math.pow(T,6)),E=this,w="";;){var I=re(E,g).g;E=L(E,I.j(g));var A=((0<E.g.length?E.g[0]:E.h)>>>0).toString(T);if(E=I,k(E))return A+w;for(;6>A.length;)A="0"+A;w=A+w}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function k(T){if(T.h!=0)return!1;for(var g=0;g<T.g.length;g++)if(T.g[g]!=0)return!1;return!0}function O(T){return T.h==-1}n.l=function(T){return T=L(this,T),O(T)?-1:k(T)?0:1};function V(T){for(var g=T.g.length,E=[],w=0;w<g;w++)E[w]=~T.g[w];return new o(E,~T.h).add(_)}n.abs=function(){return O(this)?V(this):this},n.add=function(T){for(var g=Math.max(this.g.length,T.g.length),E=[],w=0,I=0;I<=g;I++){var A=w+(this.i(I)&65535)+(T.i(I)&65535),y=(A>>>16)+(this.i(I)>>>16)+(T.i(I)>>>16);w=y>>>16,A&=65535,y&=65535,E[I]=y<<16|A}return new o(E,E[E.length-1]&-2147483648?-1:0)};function L(T,g){return T.add(V(g))}n.j=function(T){if(k(this)||k(T))return v;if(O(this))return O(T)?V(this).j(V(T)):V(V(this).j(T));if(O(T))return V(this.j(V(T)));if(0>this.l(R)&&0>T.l(R))return d(this.m()*T.m());for(var g=this.g.length+T.g.length,E=[],w=0;w<2*g;w++)E[w]=0;for(w=0;w<this.g.length;w++)for(var I=0;I<T.g.length;I++){var A=this.i(w)>>>16,y=this.i(w)&65535,lt=T.i(I)>>>16,Kn=T.i(I)&65535;E[2*w+2*I]+=y*Kn,j(E,2*w+2*I),E[2*w+2*I+1]+=A*Kn,j(E,2*w+2*I+1),E[2*w+2*I+1]+=y*lt,j(E,2*w+2*I+1),E[2*w+2*I+2]+=A*lt,j(E,2*w+2*I+2)}for(w=0;w<g;w++)E[w]=E[2*w+1]<<16|E[2*w];for(w=g;w<2*g;w++)E[w]=0;return new o(E,0)};function j(T,g){for(;(T[g]&65535)!=T[g];)T[g+1]+=T[g]>>>16,T[g]&=65535,g++}function z(T,g){this.g=T,this.h=g}function re(T,g){if(k(g))throw Error("division by zero");if(k(T))return new z(v,v);if(O(T))return g=re(V(T),g),new z(V(g.g),V(g.h));if(O(g))return g=re(T,V(g)),new z(V(g.g),g.h);if(30<T.g.length){if(O(T)||O(g))throw Error("slowDivide_ only works with positive integers.");for(var E=_,w=g;0>=w.l(T);)E=Le(E),w=Le(w);var I=te(E,1),A=te(w,1);for(w=te(w,2),E=te(E,2);!k(w);){var y=A.add(w);0>=y.l(T)&&(I=I.add(E),A=y),w=te(w,1),E=te(E,1)}return g=L(T,I.j(g)),new z(I,g)}for(I=v;0<=T.l(g);){for(E=Math.max(1,Math.floor(T.m()/g.m())),w=Math.ceil(Math.log(E)/Math.LN2),w=48>=w?1:Math.pow(2,w-48),A=d(E),y=A.j(g);O(y)||0<y.l(T);)E-=w,A=d(E),y=A.j(g);k(A)&&(A=_),I=I.add(A),T=L(T,y)}return new z(I,T)}n.A=function(T){return re(this,T).h},n.and=function(T){for(var g=Math.max(this.g.length,T.g.length),E=[],w=0;w<g;w++)E[w]=this.i(w)&T.i(w);return new o(E,this.h&T.h)},n.or=function(T){for(var g=Math.max(this.g.length,T.g.length),E=[],w=0;w<g;w++)E[w]=this.i(w)|T.i(w);return new o(E,this.h|T.h)},n.xor=function(T){for(var g=Math.max(this.g.length,T.g.length),E=[],w=0;w<g;w++)E[w]=this.i(w)^T.i(w);return new o(E,this.h^T.h)};function Le(T){for(var g=T.g.length+1,E=[],w=0;w<g;w++)E[w]=T.i(w)<<1|T.i(w-1)>>>31;return new o(E,T.h)}function te(T,g){var E=g>>5;g%=32;for(var w=T.g.length-E,I=[],A=0;A<w;A++)I[A]=0<g?T.i(A+E)>>>g|T.i(A+E+1)<<32-g:T.i(A+E);return new o(I,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,ph=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=p,$t=o}).apply(typeof pc<"u"?pc:typeof self<"u"?self:typeof window<"u"?window:{});var mr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var mh,fs,gh,Sr,ya,_h,vh,yh;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,c,h){return a==Array.prototype||a==Object.prototype||(a[c]=h.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof mr=="object"&&mr];for(var c=0;c<a.length;++c){var h=a[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(a,c){if(c)e:{var h=s;a=a.split(".");for(var f=0;f<a.length-1;f++){var b=a[f];if(!(b in h))break e;h=h[b]}a=a[a.length-1],f=h[a],c=c(f),c!=f&&c!=null&&e(h,a,{configurable:!0,writable:!0,value:c})}}function i(a,c){a instanceof String&&(a+="");var h=0,f=!1,b={next:function(){if(!f&&h<a.length){var S=h++;return{value:c(S,a[S]),done:!1}}return f=!0,{done:!0,value:void 0}}};return b[Symbol.iterator]=function(){return b},b}r("Array.prototype.values",function(a){return a||function(){return i(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var c=typeof a;return c=c!="object"?c:a?Array.isArray(a)?"array":c:"null",c=="array"||c=="object"&&typeof a.length=="number"}function d(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function p(a,c,h){return a.call.apply(a.bind,arguments)}function v(a,c,h){if(!a)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var b=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(b,f),a.apply(c,b)}}return function(){return a.apply(c,arguments)}}function _(a,c,h){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:v,_.apply(null,arguments)}function R(a,c){var h=Array.prototype.slice.call(arguments,1);return function(){var f=h.slice();return f.push.apply(f,arguments),a.apply(this,f)}}function k(a,c){function h(){}h.prototype=c.prototype,a.aa=c.prototype,a.prototype=new h,a.prototype.constructor=a,a.Qb=function(f,b,S){for(var D=Array(arguments.length-2),ne=2;ne<arguments.length;ne++)D[ne-2]=arguments[ne];return c.prototype[b].apply(f,D)}}function O(a){const c=a.length;if(0<c){const h=Array(c);for(let f=0;f<c;f++)h[f]=a[f];return h}return[]}function V(a,c){for(let h=1;h<arguments.length;h++){const f=arguments[h];if(u(f)){const b=a.length||0,S=f.length||0;a.length=b+S;for(let D=0;D<S;D++)a[b+D]=f[D]}else a.push(f)}}class L{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function j(a){return/^[\s\xa0]*$/.test(a)}function z(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function re(a){return re[" "](a),a}re[" "]=function(){};var Le=z().indexOf("Gecko")!=-1&&!(z().toLowerCase().indexOf("webkit")!=-1&&z().indexOf("Edge")==-1)&&!(z().indexOf("Trident")!=-1||z().indexOf("MSIE")!=-1)&&z().indexOf("Edge")==-1;function te(a,c,h){for(const f in a)c.call(h,a[f],f,a)}function T(a,c){for(const h in a)c.call(void 0,a[h],h,a)}function g(a){const c={};for(const h in a)c[h]=a[h];return c}const E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function w(a,c){let h,f;for(let b=1;b<arguments.length;b++){f=arguments[b];for(h in f)a[h]=f[h];for(let S=0;S<E.length;S++)h=E[S],Object.prototype.hasOwnProperty.call(f,h)&&(a[h]=f[h])}}function I(a){var c=1;a=a.split(":");const h=[];for(;0<c&&a.length;)h.push(a.shift()),c--;return a.length&&h.push(a.join(":")),h}function A(a){l.setTimeout(()=>{throw a},0)}function y(){var a=Pi;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class lt{constructor(){this.h=this.g=null}add(c,h){const f=Kn.get();f.set(c,h),this.h?this.h.next=f:this.g=f,this.h=f}}var Kn=new L(()=>new af,a=>a.reset());class af{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Qn,Jn=!1,Pi=new lt,$o=()=>{const a=l.Promise.resolve(void 0);Qn=()=>{a.then(of)}};var of=()=>{for(var a;a=y();){try{a.h.call(a.g)}catch(h){A(h)}var c=Kn;c.j(a),100>c.h&&(c.h++,a.next=c.g,c.g=a)}Jn=!1};function At(){this.s=this.s,this.C=this.C}At.prototype.s=!1,At.prototype.ma=function(){this.s||(this.s=!0,this.N())},At.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function be(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}be.prototype.h=function(){this.defaultPrevented=!0};var lf=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return a})();function Yn(a,c){if(be.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var h=this.type=a.type,f=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget){if(Le){e:{try{re(c.nodeName);var b=!0;break e}catch{}b=!1}b||(c=null)}}else h=="mouseover"?c=a.fromElement:h=="mouseout"&&(c=a.toElement);this.relatedTarget=c,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:cf[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Yn.aa.h.call(this)}}k(Yn,be);var cf={2:"touch",3:"pen",4:"mouse"};Yn.prototype.h=function(){Yn.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Qs="closure_listenable_"+(1e6*Math.random()|0),uf=0;function hf(a,c,h,f,b){this.listener=a,this.proxy=null,this.src=c,this.type=h,this.capture=!!f,this.ha=b,this.key=++uf,this.da=this.fa=!1}function Js(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Ys(a){this.src=a,this.g={},this.h=0}Ys.prototype.add=function(a,c,h,f,b){var S=a.toString();a=this.g[S],a||(a=this.g[S]=[],this.h++);var D=ki(a,c,f,b);return-1<D?(c=a[D],h||(c.fa=!1)):(c=new hf(c,this.src,S,!!f,b),c.fa=h,a.push(c)),c};function Ci(a,c){var h=c.type;if(h in a.g){var f=a.g[h],b=Array.prototype.indexOf.call(f,c,void 0),S;(S=0<=b)&&Array.prototype.splice.call(f,b,1),S&&(Js(c),a.g[h].length==0&&(delete a.g[h],a.h--))}}function ki(a,c,h,f){for(var b=0;b<a.length;++b){var S=a[b];if(!S.da&&S.listener==c&&S.capture==!!h&&S.ha==f)return b}return-1}var Di="closure_lm_"+(1e6*Math.random()|0),Vi={};function Fo(a,c,h,f,b){if(Array.isArray(c)){for(var S=0;S<c.length;S++)Fo(a,c[S],h,f,b);return null}return h=zo(h),a&&a[Qs]?a.K(c,h,d(f)?!!f.capture:!1,b):df(a,c,h,!1,f,b)}function df(a,c,h,f,b,S){if(!c)throw Error("Invalid event type");var D=d(b)?!!b.capture:!!b,ne=Mi(a);if(ne||(a[Di]=ne=new Ys(a)),h=ne.add(c,h,f,D,S),h.proxy)return h;if(f=ff(),h.proxy=f,f.src=a,f.listener=h,a.addEventListener)lf||(b=D),b===void 0&&(b=!1),a.addEventListener(c.toString(),f,b);else if(a.attachEvent)a.attachEvent(jo(c.toString()),f);else if(a.addListener&&a.removeListener)a.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return h}function ff(){function a(h){return c.call(a.src,a.listener,h)}const c=pf;return a}function Uo(a,c,h,f,b){if(Array.isArray(c))for(var S=0;S<c.length;S++)Uo(a,c[S],h,f,b);else f=d(f)?!!f.capture:!!f,h=zo(h),a&&a[Qs]?(a=a.i,c=String(c).toString(),c in a.g&&(S=a.g[c],h=ki(S,h,f,b),-1<h&&(Js(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete a.g[c],a.h--)))):a&&(a=Mi(a))&&(c=a.g[c.toString()],a=-1,c&&(a=ki(c,h,f,b)),(h=-1<a?c[a]:null)&&Ni(h))}function Ni(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[Qs])Ci(c.i,a);else{var h=a.type,f=a.proxy;c.removeEventListener?c.removeEventListener(h,f,a.capture):c.detachEvent?c.detachEvent(jo(h),f):c.addListener&&c.removeListener&&c.removeListener(f),(h=Mi(c))?(Ci(h,a),h.h==0&&(h.src=null,c[Di]=null)):Js(a)}}}function jo(a){return a in Vi?Vi[a]:Vi[a]="on"+a}function pf(a,c){if(a.da)a=!0;else{c=new Yn(c,this);var h=a.listener,f=a.ha||a.src;a.fa&&Ni(a),a=h.call(f,c)}return a}function Mi(a){return a=a[Di],a instanceof Ys?a:null}var Oi="__closure_events_fn_"+(1e9*Math.random()>>>0);function zo(a){return typeof a=="function"?a:(a[Oi]||(a[Oi]=function(c){return a.handleEvent(c)}),a[Oi])}function Ae(){At.call(this),this.i=new Ys(this),this.M=this,this.F=null}k(Ae,At),Ae.prototype[Qs]=!0,Ae.prototype.removeEventListener=function(a,c,h,f){Uo(this,a,c,h,f)};function Ne(a,c){var h,f=a.F;if(f)for(h=[];f;f=f.F)h.push(f);if(a=a.M,f=c.type||c,typeof c=="string")c=new be(c,a);else if(c instanceof be)c.target=c.target||a;else{var b=c;c=new be(f,a),w(c,b)}if(b=!0,h)for(var S=h.length-1;0<=S;S--){var D=c.g=h[S];b=Xs(D,f,!0,c)&&b}if(D=c.g=a,b=Xs(D,f,!0,c)&&b,b=Xs(D,f,!1,c)&&b,h)for(S=0;S<h.length;S++)D=c.g=h[S],b=Xs(D,f,!1,c)&&b}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var a=this.i,c;for(c in a.g){for(var h=a.g[c],f=0;f<h.length;f++)Js(h[f]);delete a.g[c],a.h--}}this.F=null},Ae.prototype.K=function(a,c,h,f){return this.i.add(String(a),c,!1,h,f)},Ae.prototype.L=function(a,c,h,f){return this.i.add(String(a),c,!0,h,f)};function Xs(a,c,h,f){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();for(var b=!0,S=0;S<c.length;++S){var D=c[S];if(D&&!D.da&&D.capture==h){var ne=D.listener,Ee=D.ha||D.src;D.fa&&Ci(a.i,D),b=ne.call(Ee,f)!==!1&&b}}return b&&!f.defaultPrevented}function Bo(a,c,h){if(typeof a=="function")h&&(a=_(a,h));else if(a&&typeof a.handleEvent=="function")a=_(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(a,c||0)}function qo(a){a.g=Bo(()=>{a.g=null,a.i&&(a.i=!1,qo(a))},a.l);const c=a.h;a.h=null,a.m.apply(null,c)}class mf extends At{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:qo(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Xn(a){At.call(this),this.h=a,this.g={}}k(Xn,At);var Ho=[];function Wo(a){te(a.g,function(c,h){this.g.hasOwnProperty(h)&&Ni(c)},a),a.g={}}Xn.prototype.N=function(){Xn.aa.N.call(this),Wo(this)},Xn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Li=l.JSON.stringify,gf=l.JSON.parse,_f=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function xi(){}xi.prototype.h=null;function Go(a){return a.h||(a.h=a.i())}function Ko(){}var Zn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function $i(){be.call(this,"d")}k($i,be);function Fi(){be.call(this,"c")}k(Fi,be);var Kt={},Qo=null;function Zs(){return Qo=Qo||new Ae}Kt.La="serverreachability";function Jo(a){be.call(this,Kt.La,a)}k(Jo,be);function es(a){const c=Zs();Ne(c,new Jo(c))}Kt.STAT_EVENT="statevent";function Yo(a,c){be.call(this,Kt.STAT_EVENT,a),this.stat=c}k(Yo,be);function Me(a){const c=Zs();Ne(c,new Yo(c,a))}Kt.Ma="timingevent";function Xo(a,c){be.call(this,Kt.Ma,a),this.size=c}k(Xo,be);function ts(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},c)}function ns(){this.g=!0}ns.prototype.xa=function(){this.g=!1};function vf(a,c,h,f,b,S){a.info(function(){if(a.g)if(S)for(var D="",ne=S.split("&"),Ee=0;Ee<ne.length;Ee++){var X=ne[Ee].split("=");if(1<X.length){var Se=X[0];X=X[1];var Re=Se.split("_");D=2<=Re.length&&Re[1]=="type"?D+(Se+"="+X+"&"):D+(Se+"=redacted&")}}else D=null;else D=S;return"XMLHTTP REQ ("+f+") [attempt "+b+"]: "+c+`
`+h+`
`+D})}function yf(a,c,h,f,b,S,D){a.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+b+"]: "+c+`
`+h+`
`+S+" "+D})}function vn(a,c,h,f){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+wf(a,h)+(f?" "+f:"")})}function Ef(a,c){a.info(function(){return"TIMEOUT: "+c})}ns.prototype.info=function(){};function wf(a,c){if(!a.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(a=0;a<h.length;a++)if(Array.isArray(h[a])){var f=h[a];if(!(2>f.length)){var b=f[1];if(Array.isArray(b)&&!(1>b.length)){var S=b[0];if(S!="noop"&&S!="stop"&&S!="close")for(var D=1;D<b.length;D++)b[D]=""}}}}return Li(h)}catch{return c}}var er={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Zo={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ui;function tr(){}k(tr,xi),tr.prototype.g=function(){return new XMLHttpRequest},tr.prototype.i=function(){return{}},Ui=new tr;function St(a,c,h,f){this.j=a,this.i=c,this.l=h,this.R=f||1,this.U=new Xn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new el}function el(){this.i=null,this.g="",this.h=!1}var tl={},ji={};function zi(a,c,h){a.L=1,a.v=ir(ct(c)),a.m=h,a.P=!0,nl(a,null)}function nl(a,c){a.F=Date.now(),nr(a),a.A=ct(a.v);var h=a.A,f=a.R;Array.isArray(f)||(f=[String(f)]),gl(h.i,"t",f),a.C=0,h=a.j.J,a.h=new el,a.g=Ml(a.j,h?c:null,!a.m),0<a.O&&(a.M=new mf(_(a.Y,a,a.g),a.O)),c=a.U,h=a.g,f=a.ca;var b="readystatechange";Array.isArray(b)||(b&&(Ho[0]=b.toString()),b=Ho);for(var S=0;S<b.length;S++){var D=Fo(h,b[S],f||c.handleEvent,!1,c.h||c);if(!D)break;c.g[D.key]=D}c=a.H?g(a.H):{},a.m?(a.u||(a.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,c)):(a.u="GET",a.g.ea(a.A,a.u,null,c)),es(),vf(a.i,a.u,a.A,a.l,a.R,a.m)}St.prototype.ca=function(a){a=a.target;const c=this.M;c&&ut(a)==3?c.j():this.Y(a)},St.prototype.Y=function(a){try{if(a==this.g)e:{const Re=ut(this.g);var c=this.g.Ba();const wn=this.g.Z();if(!(3>Re)&&(Re!=3||this.g&&(this.h.h||this.g.oa()||Il(this.g)))){this.J||Re!=4||c==7||(c==8||0>=wn?es(3):es(2)),Bi(this);var h=this.g.Z();this.X=h;t:if(sl(this)){var f=Il(this.g);a="";var b=f.length,S=ut(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qt(this),ss(this);var D="";break t}this.h.i=new l.TextDecoder}for(c=0;c<b;c++)this.h.h=!0,a+=this.h.i.decode(f[c],{stream:!(S&&c==b-1)});f.length=0,this.h.g+=a,this.C=0,D=this.h.g}else D=this.g.oa();if(this.o=h==200,yf(this.i,this.u,this.A,this.l,this.R,Re,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ne,Ee=this.g;if((ne=Ee.g?Ee.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!j(ne)){var X=ne;break t}}X=null}if(h=X)vn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,qi(this,h);else{this.o=!1,this.s=3,Me(12),Qt(this),ss(this);break e}}if(this.P){h=!0;let We;for(;!this.J&&this.C<D.length;)if(We=Tf(this,D),We==ji){Re==4&&(this.s=4,Me(14),h=!1),vn(this.i,this.l,null,"[Incomplete Response]");break}else if(We==tl){this.s=4,Me(15),vn(this.i,this.l,D,"[Invalid Chunk]"),h=!1;break}else vn(this.i,this.l,We,null),qi(this,We);if(sl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Re!=4||D.length!=0||this.h.h||(this.s=1,Me(16),h=!1),this.o=this.o&&h,!h)vn(this.i,this.l,D,"[Invalid Chunked Response]"),Qt(this),ss(this);else if(0<D.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+D.length),Ji(Se),Se.M=!0,Me(11))}}else vn(this.i,this.l,D,null),qi(this,D);Re==4&&Qt(this),this.o&&!this.J&&(Re==4?kl(this.j,this):(this.o=!1,nr(this)))}else Ff(this.g),h==400&&0<D.indexOf("Unknown SID")?(this.s=3,Me(12)):(this.s=0,Me(13)),Qt(this),ss(this)}}}catch{}finally{}};function sl(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Tf(a,c){var h=a.C,f=c.indexOf(`
`,h);return f==-1?ji:(h=Number(c.substring(h,f)),isNaN(h)?tl:(f+=1,f+h>c.length?ji:(c=c.slice(f,f+h),a.C=f+h,c)))}St.prototype.cancel=function(){this.J=!0,Qt(this)};function nr(a){a.S=Date.now()+a.I,rl(a,a.I)}function rl(a,c){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ts(_(a.ba,a),c)}function Bi(a){a.B&&(l.clearTimeout(a.B),a.B=null)}St.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(Ef(this.i,this.A),this.L!=2&&(es(),Me(17)),Qt(this),this.s=2,ss(this)):rl(this,this.S-a)};function ss(a){a.j.G==0||a.J||kl(a.j,a)}function Qt(a){Bi(a);var c=a.M;c&&typeof c.ma=="function"&&c.ma(),a.M=null,Wo(a.U),a.g&&(c=a.g,a.g=null,c.abort(),c.ma())}function qi(a,c){try{var h=a.j;if(h.G!=0&&(h.g==a||Hi(h.h,a))){if(!a.K&&Hi(h.h,a)&&h.G==3){try{var f=h.Da.g.parse(c)}catch{f=null}if(Array.isArray(f)&&f.length==3){var b=f;if(b[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<a.F)hr(h),cr(h);else break e;Qi(h),Me(18)}}else h.za=b[1],0<h.za-h.T&&37500>b[2]&&h.F&&h.v==0&&!h.C&&(h.C=ts(_(h.Za,h),6e3));if(1>=ol(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Yt(h,11)}else if((a.K||h.g==a)&&hr(h),!j(c))for(b=h.Da.g.parse(c),c=0;c<b.length;c++){let X=b[c];if(h.T=X[0],X=X[1],h.G==2)if(X[0]=="c"){h.K=X[1],h.ia=X[2];const Se=X[3];Se!=null&&(h.la=Se,h.j.info("VER="+h.la));const Re=X[4];Re!=null&&(h.Aa=Re,h.j.info("SVER="+h.Aa));const wn=X[5];wn!=null&&typeof wn=="number"&&0<wn&&(f=1.5*wn,h.L=f,h.j.info("backChannelRequestTimeoutMs_="+f)),f=h;const We=a.g;if(We){const fr=We.g?We.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(fr){var S=f.h;S.g||fr.indexOf("spdy")==-1&&fr.indexOf("quic")==-1&&fr.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(Wi(S,S.h),S.h=null))}if(f.D){const Yi=We.g?We.g.getResponseHeader("X-HTTP-Session-Id"):null;Yi&&(f.ya=Yi,ie(f.I,f.D,Yi))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-a.F,h.j.info("Handshake RTT: "+h.R+"ms")),f=h;var D=a;if(f.qa=Nl(f,f.J?f.ia:null,f.W),D.K){ll(f.h,D);var ne=D,Ee=f.L;Ee&&(ne.I=Ee),ne.B&&(Bi(ne),nr(ne)),f.g=D}else Pl(f);0<h.i.length&&ur(h)}else X[0]!="stop"&&X[0]!="close"||Yt(h,7);else h.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?Yt(h,7):Ki(h):X[0]!="noop"&&h.l&&h.l.ta(X),h.v=0)}}es(4)}catch{}}var If=class{constructor(a,c){this.g=a,this.map=c}};function il(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function al(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function ol(a){return a.h?1:a.g?a.g.size:0}function Hi(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function Wi(a,c){a.g?a.g.add(c):a.h=c}function ll(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}il.prototype.cancel=function(){if(this.i=cl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function cl(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let c=a.i;for(const h of a.g.values())c=c.concat(h.D);return c}return O(a.i)}function bf(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var c=[],h=a.length,f=0;f<h;f++)c.push(a[f]);return c}c=[],h=0;for(f in a)c[h++]=a[f];return c}function Af(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var c=[];a=a.length;for(var h=0;h<a;h++)c.push(h);return c}c=[],h=0;for(const f in a)c[h++]=f;return c}}}function ul(a,c){if(a.forEach&&typeof a.forEach=="function")a.forEach(c,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,c,void 0);else for(var h=Af(a),f=bf(a),b=f.length,S=0;S<b;S++)c.call(void 0,f[S],h&&h[S],a)}var hl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sf(a,c){if(a){a=a.split("&");for(var h=0;h<a.length;h++){var f=a[h].indexOf("="),b=null;if(0<=f){var S=a[h].substring(0,f);b=a[h].substring(f+1)}else S=a[h];c(S,b?decodeURIComponent(b.replace(/\+/g," ")):"")}}}function Jt(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Jt){this.h=a.h,sr(this,a.j),this.o=a.o,this.g=a.g,rr(this,a.s),this.l=a.l;var c=a.i,h=new as;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),dl(this,h),this.m=a.m}else a&&(c=String(a).match(hl))?(this.h=!1,sr(this,c[1]||"",!0),this.o=rs(c[2]||""),this.g=rs(c[3]||"",!0),rr(this,c[4]),this.l=rs(c[5]||"",!0),dl(this,c[6]||"",!0),this.m=rs(c[7]||"")):(this.h=!1,this.i=new as(null,this.h))}Jt.prototype.toString=function(){var a=[],c=this.j;c&&a.push(is(c,fl,!0),":");var h=this.g;return(h||c=="file")&&(a.push("//"),(c=this.o)&&a.push(is(c,fl,!0),"@"),a.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&a.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(is(h,h.charAt(0)=="/"?Cf:Pf,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",is(h,Df)),a.join("")};function ct(a){return new Jt(a)}function sr(a,c,h){a.j=h?rs(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function rr(a,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);a.s=c}else a.s=null}function dl(a,c,h){c instanceof as?(a.i=c,Vf(a.i,a.h)):(h||(c=is(c,kf)),a.i=new as(c,a.h))}function ie(a,c,h){a.i.set(c,h)}function ir(a){return ie(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function rs(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function is(a,c,h){return typeof a=="string"?(a=encodeURI(a).replace(c,Rf),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Rf(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var fl=/[#\/\?@]/g,Pf=/[#\?:]/g,Cf=/[#\?]/g,kf=/[#\?@]/g,Df=/#/g;function as(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function Rt(a){a.g||(a.g=new Map,a.h=0,a.i&&Sf(a.i,function(c,h){a.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=as.prototype,n.add=function(a,c){Rt(this),this.i=null,a=yn(this,a);var h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(c),this.h+=1,this};function pl(a,c){Rt(a),c=yn(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function ml(a,c){return Rt(a),c=yn(a,c),a.g.has(c)}n.forEach=function(a,c){Rt(this),this.g.forEach(function(h,f){h.forEach(function(b){a.call(c,b,f,this)},this)},this)},n.na=function(){Rt(this);const a=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let f=0;f<c.length;f++){const b=a[f];for(let S=0;S<b.length;S++)h.push(c[f])}return h},n.V=function(a){Rt(this);let c=[];if(typeof a=="string")ml(this,a)&&(c=c.concat(this.g.get(yn(this,a))));else{a=Array.from(this.g.values());for(let h=0;h<a.length;h++)c=c.concat(a[h])}return c},n.set=function(a,c){return Rt(this),this.i=null,a=yn(this,a),ml(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},n.get=function(a,c){return a?(a=this.V(a),0<a.length?String(a[0]):c):c};function gl(a,c,h){pl(a,c),0<h.length&&(a.i=null,a.g.set(yn(a,c),O(h)),a.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var f=c[h];const S=encodeURIComponent(String(f)),D=this.V(f);for(f=0;f<D.length;f++){var b=S;D[f]!==""&&(b+="="+encodeURIComponent(String(D[f]))),a.push(b)}}return this.i=a.join("&")};function yn(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function Vf(a,c){c&&!a.j&&(Rt(a),a.i=null,a.g.forEach(function(h,f){var b=f.toLowerCase();f!=b&&(pl(this,f),gl(this,b,h))},a)),a.j=c}function Nf(a,c){const h=new ns;if(l.Image){const f=new Image;f.onload=R(Pt,h,"TestLoadImage: loaded",!0,c,f),f.onerror=R(Pt,h,"TestLoadImage: error",!1,c,f),f.onabort=R(Pt,h,"TestLoadImage: abort",!1,c,f),f.ontimeout=R(Pt,h,"TestLoadImage: timeout",!1,c,f),l.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=a}else c(!1)}function Mf(a,c){const h=new ns,f=new AbortController,b=setTimeout(()=>{f.abort(),Pt(h,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:f.signal}).then(S=>{clearTimeout(b),S.ok?Pt(h,"TestPingServer: ok",!0,c):Pt(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(b),Pt(h,"TestPingServer: error",!1,c)})}function Pt(a,c,h,f,b){try{b&&(b.onload=null,b.onerror=null,b.onabort=null,b.ontimeout=null),f(h)}catch{}}function Of(){this.g=new _f}function Lf(a,c,h){const f=h||"";try{ul(a,function(b,S){let D=b;d(b)&&(D=Li(b)),c.push(f+S+"="+encodeURIComponent(D))})}catch(b){throw c.push(f+"type="+encodeURIComponent("_badmap")),b}}function ar(a){this.l=a.Ub||null,this.j=a.eb||!1}k(ar,xi),ar.prototype.g=function(){return new or(this.l,this.j)},ar.prototype.i=(function(a){return function(){return a}})({});function or(a,c){Ae.call(this),this.D=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(or,Ae),n=or.prototype,n.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=c,this.readyState=1,ls(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(c.body=a),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,os(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,ls(this)),this.g&&(this.readyState=3,ls(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;_l(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function _l(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?os(this):ls(this),this.readyState==3&&_l(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,os(this))},n.Qa=function(a){this.g&&(this.response=a,os(this))},n.ga=function(){this.g&&os(this)};function os(a){a.readyState=4,a.l=null,a.j=null,a.v=null,ls(a)}n.setRequestHeader=function(a,c){this.u.append(a,c)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=c.next();return a.join(`\r
`)};function ls(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(or.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function vl(a){let c="";return te(a,function(h,f){c+=f,c+=":",c+=h,c+=`\r
`}),c}function Gi(a,c,h){e:{for(f in h){var f=!1;break e}f=!0}f||(h=vl(h),typeof a=="string"?h!=null&&encodeURIComponent(String(h)):ie(a,c,h))}function ue(a){Ae.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(ue,Ae);var xf=/^https?$/i,$f=["POST","PUT"];n=ue.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,c,h,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ui.g(),this.v=this.o?Go(this.o):Go(Ui),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(S){yl(this,S);return}if(a=h||"",h=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var b in f)h.set(b,f[b]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(const S of f.keys())h.set(S,f.get(S));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),b=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call($f,c,void 0))||f||b||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[S,D]of h)this.g.setRequestHeader(S,D);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Tl(this),this.u=!0,this.g.send(a),this.u=!1}catch(S){yl(this,S)}};function yl(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.m=5,El(a),lr(a)}function El(a){a.A||(a.A=!0,Ne(a,"complete"),Ne(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ne(this,"complete"),Ne(this,"abort"),lr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),lr(this,!0)),ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?wl(this):this.bb())},n.bb=function(){wl(this)};function wl(a){if(a.h&&typeof o<"u"&&(!a.v[1]||ut(a)!=4||a.Z()!=2)){if(a.u&&ut(a)==4)Bo(a.Ea,0,a);else if(Ne(a,"readystatechange"),ut(a)==4){a.h=!1;try{const D=a.Z();e:switch(D){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var f;if(f=D===0){var b=String(a.D).match(hl)[1]||null;!b&&l.self&&l.self.location&&(b=l.self.location.protocol.slice(0,-1)),f=!xf.test(b?b.toLowerCase():"")}h=f}if(h)Ne(a,"complete"),Ne(a,"success");else{a.m=6;try{var S=2<ut(a)?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.Z()+"]",El(a)}}finally{lr(a)}}}}function lr(a,c){if(a.g){Tl(a);const h=a.g,f=a.v[0]?()=>{}:null;a.g=null,a.v=null,c||Ne(a,"ready");try{h.onreadystatechange=f}catch{}}}function Tl(a){a.I&&(l.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function ut(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<ut(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),gf(c)}};function Il(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Ff(a){const c={};a=(a.g&&2<=ut(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<a.length;f++){if(j(a[f]))continue;var h=I(a[f]);const b=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const S=c[b]||[];c[b]=S,S.push(h)}T(c,function(f){return f.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function cs(a,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||c}function bl(a){this.Aa=0,this.i=[],this.j=new ns,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=cs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=cs("baseRetryDelayMs",5e3,a),this.cb=cs("retryDelaySeedMs",1e4,a),this.Wa=cs("forwardChannelMaxRetries",2,a),this.wa=cs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new il(a&&a.concurrentRequestLimit),this.Da=new Of,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=bl.prototype,n.la=8,n.G=1,n.connect=function(a,c,h,f){Me(0),this.W=a,this.H=c||{},h&&f!==void 0&&(this.H.OSID=h,this.H.OAID=f),this.F=this.X,this.I=Nl(this,null,this.W),ur(this)};function Ki(a){if(Al(a),a.G==3){var c=a.U++,h=ct(a.I);if(ie(h,"SID",a.K),ie(h,"RID",c),ie(h,"TYPE","terminate"),us(a,h),c=new St(a,a.j,c),c.L=2,c.v=ir(ct(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=Ml(c.j,null),c.g.ea(c.v)),c.F=Date.now(),nr(c)}Vl(a)}function cr(a){a.g&&(Ji(a),a.g.cancel(),a.g=null)}function Al(a){cr(a),a.u&&(l.clearTimeout(a.u),a.u=null),hr(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function ur(a){if(!al(a.h)&&!a.s){a.s=!0;var c=a.Ga;Qn||$o(),Jn||(Qn(),Jn=!0),Pi.add(c,a),a.B=0}}function Uf(a,c){return ol(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=c.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ts(_(a.Ga,a,c),Dl(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const b=new St(this,this.j,a);let S=this.o;if(this.S&&(S?(S=g(S),w(S,this.S)):S=this.S),this.m!==null||this.O||(b.H=S,S=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var f=this.i[h];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(c+=f,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=Rl(this,b,c),h=ct(this.I),ie(h,"RID",a),ie(h,"CVER",22),this.D&&ie(h,"X-HTTP-Session-Id",this.D),us(this,h),S&&(this.O?c="headers="+encodeURIComponent(String(vl(S)))+"&"+c:this.m&&Gi(h,this.m,S)),Wi(this.h,b),this.Ua&&ie(h,"TYPE","init"),this.P?(ie(h,"$req",c),ie(h,"SID","null"),b.T=!0,zi(b,h,null)):zi(b,h,c),this.G=2}}else this.G==3&&(a?Sl(this,a):this.i.length==0||al(this.h)||Sl(this))};function Sl(a,c){var h;c?h=c.l:h=a.U++;const f=ct(a.I);ie(f,"SID",a.K),ie(f,"RID",h),ie(f,"AID",a.T),us(a,f),a.m&&a.o&&Gi(f,a.m,a.o),h=new St(a,a.j,h,a.B+1),a.m===null&&(h.H=a.o),c&&(a.i=c.D.concat(a.i)),c=Rl(a,h,1e3),h.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Wi(a.h,h),zi(h,f,c)}function us(a,c){a.H&&te(a.H,function(h,f){ie(c,f,h)}),a.l&&ul({},function(h,f){ie(c,f,h)})}function Rl(a,c,h){h=Math.min(a.i.length,h);var f=a.l?_(a.l.Na,a.l,a):null;e:{var b=a.i;let S=-1;for(;;){const D=["count="+h];S==-1?0<h?(S=b[0].g,D.push("ofs="+S)):S=0:D.push("ofs="+S);let ne=!0;for(let Ee=0;Ee<h;Ee++){let X=b[Ee].g;const Se=b[Ee].map;if(X-=S,0>X)S=Math.max(0,b[Ee].g-100),ne=!1;else try{Lf(Se,D,"req"+X+"_")}catch{f&&f(Se)}}if(ne){f=D.join("&");break e}}}return a=a.i.splice(0,h),c.D=a,f}function Pl(a){if(!a.g&&!a.u){a.Y=1;var c=a.Fa;Qn||$o(),Jn||(Qn(),Jn=!0),Pi.add(c,a),a.v=0}}function Qi(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ts(_(a.Fa,a),Dl(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Cl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ts(_(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Me(10),cr(this),Cl(this))};function Ji(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Cl(a){a.g=new St(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var c=ct(a.qa);ie(c,"RID","rpc"),ie(c,"SID",a.K),ie(c,"AID",a.T),ie(c,"CI",a.F?"0":"1"),!a.F&&a.ja&&ie(c,"TO",a.ja),ie(c,"TYPE","xmlhttp"),us(a,c),a.m&&a.o&&Gi(c,a.m,a.o),a.L&&(a.g.I=a.L);var h=a.g;a=a.ia,h.L=1,h.v=ir(ct(c)),h.m=null,h.P=!0,nl(h,a)}n.Za=function(){this.C!=null&&(this.C=null,cr(this),Qi(this),Me(19))};function hr(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function kl(a,c){var h=null;if(a.g==c){hr(a),Ji(a),a.g=null;var f=2}else if(Hi(a.h,c))h=c.D,ll(a.h,c),f=1;else return;if(a.G!=0){if(c.o)if(f==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var b=a.B;f=Zs(),Ne(f,new Xo(f,h)),ur(a)}else Pl(a);else if(b=c.s,b==3||b==0&&0<c.X||!(f==1&&Uf(a,c)||f==2&&Qi(a)))switch(h&&0<h.length&&(c=a.h,c.i=c.i.concat(h)),b){case 1:Yt(a,5);break;case 4:Yt(a,10);break;case 3:Yt(a,6);break;default:Yt(a,2)}}}function Dl(a,c){let h=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(h*=2),h*c}function Yt(a,c){if(a.j.info("Error code "+c),c==2){var h=_(a.fb,a),f=a.Xa;const b=!f;f=new Jt(f||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||sr(f,"https"),ir(f),b?Nf(f.toString(),h):Mf(f.toString(),h)}else Me(2);a.G=0,a.l&&a.l.sa(c),Vl(a),Al(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Me(2)):(this.j.info("Failed to ping google.com"),Me(1))};function Vl(a){if(a.G=0,a.ka=[],a.l){const c=cl(a.h);(c.length!=0||a.i.length!=0)&&(V(a.ka,c),V(a.ka,a.i),a.h.i.length=0,O(a.i),a.i.length=0),a.l.ra()}}function Nl(a,c,h){var f=h instanceof Jt?ct(h):new Jt(h);if(f.g!="")c&&(f.g=c+"."+f.g),rr(f,f.s);else{var b=l.location;f=b.protocol,c=c?c+"."+b.hostname:b.hostname,b=+b.port;var S=new Jt(null);f&&sr(S,f),c&&(S.g=c),b&&rr(S,b),h&&(S.l=h),f=S}return h=a.D,c=a.ya,h&&c&&ie(f,h,c),ie(f,"VER",a.la),us(a,f),f}function Ml(a,c,h){if(c&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Ca&&!a.pa?new ue(new ar({eb:h})):new ue(a.pa),c.Ha(a.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ol(){}n=Ol.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function dr(){}dr.prototype.g=function(a,c){return new $e(a,c)};function $e(a,c){Ae.call(this),this.g=new bl(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(a?a["X-WebChannel-Client-Profile"]=c.va:a={"X-WebChannel-Client-Profile":c.va}),this.g.S=a,(a=c&&c.Sb)&&!j(a)&&(this.g.m=a),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!j(c)&&(this.g.D=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new En(this)}k($e,Ae),$e.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},$e.prototype.close=function(){Ki(this.g)},$e.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.u&&(h={},h.__data__=Li(a),a=h);c.i.push(new If(c.Ya++,a)),c.G==3&&ur(c)},$e.prototype.N=function(){this.g.l=null,delete this.j,Ki(this.g),delete this.g,$e.aa.N.call(this)};function Ll(a){$i.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){e:{for(const h in c){a=h;break e}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}k(Ll,$i);function xl(){Fi.call(this),this.status=1}k(xl,Fi);function En(a){this.g=a}k(En,Ol),En.prototype.ua=function(){Ne(this.g,"a")},En.prototype.ta=function(a){Ne(this.g,new Ll(a))},En.prototype.sa=function(a){Ne(this.g,new xl)},En.prototype.ra=function(){Ne(this.g,"b")},dr.prototype.createWebChannel=dr.prototype.g,$e.prototype.send=$e.prototype.o,$e.prototype.open=$e.prototype.m,$e.prototype.close=$e.prototype.close,yh=function(){return new dr},vh=function(){return Zs()},_h=Kt,ya={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},er.NO_ERROR=0,er.TIMEOUT=8,er.HTTP_ERROR=6,Sr=er,Zo.COMPLETE="complete",gh=Zo,Ko.EventType=Zn,Zn.OPEN="a",Zn.CLOSE="b",Zn.ERROR="c",Zn.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,fs=Ko,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,mh=ue}).apply(typeof mr<"u"?mr:typeof self<"u"?self:typeof window<"u"?window:{});const mc="@firebase/firestore",gc="4.8.0";/**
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
 */let zn="11.10.0";/**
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
 */const ln=new Oa("@firebase/firestore");function bn(){return ln.logLevel}function M(n,...e){if(ln.logLevel<=Q.DEBUG){const t=e.map(Qa);ln.debug(`Firestore (${zn}): ${n}`,...t)}}function yt(n,...e){if(ln.logLevel<=Q.ERROR){const t=e.map(Qa);ln.error(`Firestore (${zn}): ${n}`,...t)}}function Ut(n,...e){if(ln.logLevel<=Q.WARN){const t=e.map(Qa);ln.warn(`Firestore (${zn}): ${n}`,...t)}}function Qa(n){if(typeof n=="string")return n;try{/**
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
 */function U(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Eh(n,s,t)}function Eh(n,e,t){let s=`FIRESTORE (${zn}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw yt(s),new Error(s)}function ee(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||Eh(e,r,s)}function H(n,e){return n}/**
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
 */const C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class x extends wt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Ft{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class wh{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class G_{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ce.UNAUTHENTICATED)))}shutdown(){}}class K_{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class Q_{constructor(e){this.t=e,this.currentUser=Ce.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let i=new Ft;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ft,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{M("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(M("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ft)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(M("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ee(typeof s.accessToken=="string",31837,{l:s}),new wh(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{h:e}),new Ce(e)}}class J_{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Ce.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Y_{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new J_(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ce.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class _c{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class X_{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Oe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ee(this.o===void 0,3512);const s=i=>{i.error!=null&&M("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,M("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{M("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):M("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new _c(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new _c(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function Z_(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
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
 */function Th(){return new TextEncoder}/**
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
 */class Ja{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=Z_(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}}function K(n,e){return n<e?-1:n>e?1:0}function Ea(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return K(s,r);{const i=Th(),o=ev(i.encode(vc(n,t)),i.encode(vc(e,t)));return o!==0?o:K(s,r)}}t+=s>65535?2:1}return K(n.length,e.length)}function vc(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function ev(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return K(n[t],e[t]);return K(n.length,e.length)}function Nn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}/**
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
 */const yc="__name__";class Ye{constructor(e,t,s){t===void 0?t=0:t>e.length&&U(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&U(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return Ye.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Ye?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let r=0;r<s;r++){const i=Ye.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return K(e.length,t.length)}static compareSegments(e,t){const s=Ye.isNumericId(e),r=Ye.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?Ye.extractNumericId(e).compare(Ye.extractNumericId(t)):Ea(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return $t.fromString(e.substring(4,e.length-2))}}class le extends Ye{construct(e,t,s){return new le(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new x(C.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new le(t)}static emptyPath(){return new le([])}}const tv=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Te extends Ye{construct(e,t,s){return new Te(e,t,s)}static isValidIdentifier(e){return tv.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Te.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yc}static keyField(){return new Te([yc])}static fromServerFormat(e){const t=[];let s="",r=0;const i=()=>{if(s.length===0)throw new x(C.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new x(C.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new x(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(s+=l,r++):(i(),r++)}if(i(),o)throw new x(C.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Te(t)}static emptyPath(){return new Te([])}}/**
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
 */class ${constructor(e){this.path=e}static fromPath(e){return new $(le.fromString(e))}static fromName(e){return new $(le.fromString(e).popFirst(5))}static empty(){return new $(le.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&le.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return le.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new $(new le(e.slice()))}}/**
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
 */function nv(n,e,t){if(!t)throw new x(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function sv(n,e,t,s){if(e===!0&&s===!0)throw new x(C.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Ec(n){if(!$.isDocumentKey(n))throw new x(C.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Ih(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ya(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":U(12329,{type:typeof n})}function Mn(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new x(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Ya(n);throw new x(C.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */function pe(n,e){const t={typeString:n};return e&&(t.value=e),t}function Bs(n,e){if(!Ih(n))throw new x(C.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new x(C.INVALID_ARGUMENT,t);return!0}/**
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
 */const wc=-62135596800,Tc=1e6;class ae{static now(){return ae.fromMillis(Date.now())}static fromDate(e){return ae.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Tc);return new ae(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new x(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new x(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<wc)throw new x(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new x(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Tc}_compareTo(e){return this.seconds===e.seconds?K(this.nanoseconds,e.nanoseconds):K(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ae._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Bs(e,ae._jsonSchema))return new ae(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-wc;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ae._jsonSchemaVersion="firestore/timestamp/1.0",ae._jsonSchema={type:pe("string",ae._jsonSchemaVersion),seconds:pe("number"),nanoseconds:pe("number")};/**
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
 */class B{static fromTimestamp(e){return new B(e)}static min(){return new B(new ae(0,0))}static max(){return new B(new ae(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ps=-1;function rv(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=B.fromTimestamp(s===1e9?new ae(t+1,0):new ae(t,s));return new jt(r,$.empty(),e)}function iv(n){return new jt(n.readTime,n.key,Ps)}class jt{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new jt(B.min(),$.empty(),Ps)}static max(){return new jt(B.max(),$.empty(),Ps)}}function av(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=$.comparator(n.documentKey,e.documentKey),t!==0?t:K(n.largestBatchId,e.largestBatchId))}/**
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
 */const ov="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class lv{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function Bn(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==ov)throw n;M("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class P{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&U(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new P(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof P?t:P.resolve(t)}catch(t){return P.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):P.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):P.reject(t)}static resolve(e){return new P(((t,s)=>{t(e)}))}static reject(e){return new P(((t,s)=>{s(e)}))}static waitFor(e){return new P(((t,s)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&t()}),(u=>s(u)))})),o=!0,i===r&&t()}))}static or(e){let t=P.resolve(!1);for(const s of e)t=t.next((r=>r?P.resolve(r):s()));return t}static forEach(e,t){const s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new P(((s,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const d=u;t(e[d]).next((p=>{o[d]=p,++l,l===i&&s(o)}),(p=>r(p)))}}))}static doWhile(e,t){return new P(((s,r)=>{const i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}}function cv(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function qn(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class ci{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}ci.ue=-1;/**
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
 */const Xa=-1;function ui(n){return n==null}function jr(n){return n===0&&1/n==-1/0}function uv(n){return typeof n=="number"&&Number.isInteger(n)&&!jr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const bh="";function hv(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Ic(e)),e=dv(n.get(t),e);return Ic(e)}function dv(n,e){let t=e;const s=n.length;for(let r=0;r<s;r++){const i=n.charAt(r);switch(i){case"\0":t+="";break;case bh:t+="";break;default:t+=i}}return t}function Ic(n){return n+bh+""}/**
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
 */function bc(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function pn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Ah(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class ce{constructor(e,t){this.comparator=e,this.root=t||we.EMPTY}insert(e,t){return new ce(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,we.BLACK,null,null))}remove(e){return new ce(this.comparator,this.root.remove(e,this.comparator).copy(null,null,we.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new gr(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new gr(this.root,e,this.comparator,!1)}getReverseIterator(){return new gr(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new gr(this.root,e,this.comparator,!0)}}class gr{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class we{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??we.RED,this.left=r??we.EMPTY,this.right=i??we.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new we(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return we.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return we.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,we.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,we.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw U(43730,{key:this.key,value:this.value});if(this.right.isRed())throw U(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw U(27949);return e+(this.isRed()?0:1)}}we.EMPTY=null,we.RED=!0,we.BLACK=!1;we.EMPTY=new class{constructor(){this.size=0}get key(){throw U(57766)}get value(){throw U(16141)}get color(){throw U(16727)}get left(){throw U(29726)}get right(){throw U(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new we(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class ge{constructor(e){this.comparator=e,this.data=new ce(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ac(this.data.getIterator())}getIteratorFrom(e){return new Ac(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof ge)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new ge(this.comparator);return t.data=e,t}}class Ac{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Qe{constructor(e){this.fields=e,e.sort(Te.comparator)}static empty(){return new Qe([])}unionWith(e){let t=new ge(Te.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new Qe(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Nn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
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
 */class Sh extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Ie{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Sh("Invalid base64 string: "+i):i}})(e);return new Ie(t)}static fromUint8Array(e){const t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new Ie(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return K(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ie.EMPTY_BYTE_STRING=new Ie("");const fv=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function zt(n){if(ee(!!n,39018),typeof n=="string"){let e=0;const t=fv.exec(n);if(ee(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:he(n.seconds),nanos:he(n.nanos)}}function he(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Bt(n){return typeof n=="string"?Ie.fromBase64String(n):Ie.fromUint8Array(n)}/**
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
 */const Rh="server_timestamp",Ph="__type__",Ch="__previous_value__",kh="__local_write_time__";function Za(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Ph])===null||t===void 0?void 0:t.stringValue)===Rh}function hi(n){const e=n.mapValue.fields[Ch];return Za(e)?hi(e):e}function Cs(n){const e=zt(n.mapValue.fields[kh].timestampValue);return new ae(e.seconds,e.nanos)}/**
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
 */class pv{constructor(e,t,s,r,i,o,l,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p}}const zr="(default)";class ks{constructor(e,t){this.projectId=e,this.database=t||zr}static empty(){return new ks("","")}get isDefaultDatabase(){return this.database===zr}isEqual(e){return e instanceof ks&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Dh="__type__",mv="__max__",_r={mapValue:{}},Vh="__vector__",Br="value";function qt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Za(n)?4:_v(n)?9007199254740991:gv(n)?10:11:U(28295,{value:n})}function at(n,e){if(n===e)return!0;const t=qt(n);if(t!==qt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Cs(n).isEqual(Cs(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const o=zt(r.timestampValue),l=zt(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return Bt(r.bytesValue).isEqual(Bt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return he(r.geoPointValue.latitude)===he(i.geoPointValue.latitude)&&he(r.geoPointValue.longitude)===he(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return he(r.integerValue)===he(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const o=he(r.doubleValue),l=he(i.doubleValue);return o===l?jr(o)===jr(l):isNaN(o)&&isNaN(l)}return!1})(n,e);case 9:return Nn(n.arrayValue.values||[],e.arrayValue.values||[],at);case 10:case 11:return(function(r,i){const o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(bc(o)!==bc(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!at(o[u],l[u])))return!1;return!0})(n,e);default:return U(52216,{left:n})}}function Ds(n,e){return(n.values||[]).find((t=>at(t,e)))!==void 0}function On(n,e){if(n===e)return 0;const t=qt(n),s=qt(e);if(t!==s)return K(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return K(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const l=he(i.integerValue||i.doubleValue),u=he(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(n,e);case 3:return Sc(n.timestampValue,e.timestampValue);case 4:return Sc(Cs(n),Cs(e));case 5:return Ea(n.stringValue,e.stringValue);case 6:return(function(i,o){const l=Bt(i),u=Bt(o);return l.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const p=K(l[d],u[d]);if(p!==0)return p}return K(l.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const l=K(he(i.latitude),he(o.latitude));return l!==0?l:K(he(i.longitude),he(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Rc(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var l,u,d,p;const v=i.fields||{},_=o.fields||{},R=(l=v[Br])===null||l===void 0?void 0:l.arrayValue,k=(u=_[Br])===null||u===void 0?void 0:u.arrayValue,O=K(((d=R==null?void 0:R.values)===null||d===void 0?void 0:d.length)||0,((p=k==null?void 0:k.values)===null||p===void 0?void 0:p.length)||0);return O!==0?O:Rc(R,k)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===_r.mapValue&&o===_r.mapValue)return 0;if(i===_r.mapValue)return 1;if(o===_r.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),d=o.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let v=0;v<u.length&&v<p.length;++v){const _=Ea(u[v],p[v]);if(_!==0)return _;const R=On(l[u[v]],d[p[v]]);if(R!==0)return R}return K(u.length,p.length)})(n.mapValue,e.mapValue);default:throw U(23264,{le:t})}}function Sc(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return K(n,e);const t=zt(n),s=zt(e),r=K(t.seconds,s.seconds);return r!==0?r:K(t.nanos,s.nanos)}function Rc(n,e){const t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){const i=On(t[r],s[r]);if(i)return i}return K(t.length,s.length)}function Ln(n){return wa(n)}function wa(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=zt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Bt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return $.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(const i of t.values||[])r?r=!1:s+=",",s+=wa(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const o of s)i?i=!1:r+=",",r+=`${o}:${wa(t.fields[o])}`;return r+"}"})(n.mapValue):U(61005,{value:n})}function Rr(n){switch(qt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=hi(n);return e?16+Rr(e):16;case 5:return 2*n.stringValue.length;case 6:return Bt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Rr(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return pn(s.fields,((i,o)=>{r+=i.length+Rr(o)})),r})(n.mapValue);default:throw U(13486,{value:n})}}function Ta(n){return!!n&&"integerValue"in n}function eo(n){return!!n&&"arrayValue"in n}function Pc(n){return!!n&&"nullValue"in n}function Cc(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Pr(n){return!!n&&"mapValue"in n}function gv(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Dh])===null||t===void 0?void 0:t.stringValue)===Vh}function ws(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return pn(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=ws(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ws(n.arrayValue.values[t]);return e}return Object.assign({},n)}function _v(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===mv}/**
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
 */class ze{constructor(e){this.value=e}static empty(){return new ze({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Pr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ws(t)}setAll(e){let t=Te.emptyPath(),s={},r=[];e.forEach(((o,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=l.popLast()}o?s[l.lastSegment()]=ws(o):r.push(l.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){const t=this.field(e.popLast());Pr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return at(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Pr(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){pn(t,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new ze(ws(this.value))}}function Nh(n){const e=[];return pn(n.fields,((t,s)=>{const r=new Te([t]);if(Pr(s)){const i=Nh(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new Qe(e)}/**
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
 */class ke{constructor(e,t,s,r,i,o,l){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new ke(e,0,B.min(),B.min(),B.min(),ze.empty(),0)}static newFoundDocument(e,t,s,r){return new ke(e,1,t,B.min(),s,r,0)}static newNoDocument(e,t){return new ke(e,2,t,B.min(),B.min(),ze.empty(),0)}static newUnknownDocument(e,t){return new ke(e,3,t,B.min(),B.min(),ze.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(B.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ze.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ze.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=B.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ke&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ke(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class qr{constructor(e,t){this.position=e,this.inclusive=t}}function kc(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){const i=e[r],o=n.position[r];if(i.field.isKeyField()?s=$.comparator($.fromName(o.referenceValue),t.key):s=On(o,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Dc(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!at(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class Hr{constructor(e,t="asc"){this.field=e,this.dir=t}}function vv(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Mh{}class me extends Mh{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Ev(e,t,s):t==="array-contains"?new Iv(e,s):t==="in"?new bv(e,s):t==="not-in"?new Av(e,s):t==="array-contains-any"?new Sv(e,s):new me(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new wv(e,s):new Tv(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(On(t,this.value)):t!==null&&qt(this.value)===qt(t)&&this.matchesComparison(On(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return U(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class ot extends Mh{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new ot(e,t)}matches(e){return Oh(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Oh(n){return n.op==="and"}function Lh(n){return yv(n)&&Oh(n)}function yv(n){for(const e of n.filters)if(e instanceof ot)return!1;return!0}function Ia(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+Ln(n.value);if(Lh(n))return n.filters.map((e=>Ia(e))).join(",");{const e=n.filters.map((t=>Ia(t))).join(",");return`${n.op}(${e})`}}function xh(n,e){return n instanceof me?(function(s,r){return r instanceof me&&s.op===r.op&&s.field.isEqual(r.field)&&at(s.value,r.value)})(n,e):n instanceof ot?(function(s,r){return r instanceof ot&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,l)=>i&&xh(o,r.filters[l])),!0):!1})(n,e):void U(19439)}function $h(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${Ln(t.value)}`})(n):n instanceof ot?(function(t){return t.op.toString()+" {"+t.getFilters().map($h).join(" ,")+"}"})(n):"Filter"}class Ev extends me{constructor(e,t,s){super(e,t,s),this.key=$.fromName(s.referenceValue)}matches(e){const t=$.comparator(e.key,this.key);return this.matchesComparison(t)}}class wv extends me{constructor(e,t){super(e,"in",t),this.keys=Fh("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class Tv extends me{constructor(e,t){super(e,"not-in",t),this.keys=Fh("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Fh(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>$.fromName(s.referenceValue)))}class Iv extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return eo(t)&&Ds(t.arrayValue,this.value)}}class bv extends me{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ds(this.value.arrayValue,t)}}class Av extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ds(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ds(this.value.arrayValue,t)}}class Sv extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!eo(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Ds(this.value.arrayValue,s)))}}/**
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
 */class Rv{constructor(e,t=null,s=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Pe=null}}function Vc(n,e=null,t=[],s=[],r=null,i=null,o=null){return new Rv(n,e,t,s,r,i,o)}function to(n){const e=H(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Ia(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),ui(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Ln(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Ln(s))).join(",")),e.Pe=t}return e.Pe}function no(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!vv(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!xh(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Dc(n.startAt,e.startAt)&&Dc(n.endAt,e.endAt)}function ba(n){return $.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class di{constructor(e,t=null,s=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function Pv(n,e,t,s,r,i,o,l){return new di(n,e,t,s,r,i,o,l)}function so(n){return new di(n)}function Nc(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Cv(n){return n.collectionGroup!==null}function Ts(n){const e=H(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new ge(Te.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new Hr(i,s))})),t.has(Te.keyField().canonicalString())||e.Te.push(new Hr(Te.keyField(),s))}return e.Te}function et(n){const e=H(n);return e.Ie||(e.Ie=kv(e,Ts(n))),e.Ie}function kv(n,e){if(n.limitType==="F")return Vc(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{const i=r.dir==="desc"?"asc":"desc";return new Hr(r.field,i)}));const t=n.endAt?new qr(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new qr(n.startAt.position,n.startAt.inclusive):null;return Vc(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function Aa(n,e,t){return new di(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function fi(n,e){return no(et(n),et(e))&&n.limitType===e.limitType}function Uh(n){return`${to(et(n))}|lt:${n.limitType}`}function An(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>$h(r))).join(", ")}]`),ui(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Ln(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Ln(r))).join(",")),`Target(${s})`})(et(n))}; limitType=${n.limitType})`}function pi(n,e){return e.isFoundDocument()&&(function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):$.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(const i of Ts(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(o,l,u){const d=kc(o,l,u);return o.inclusive?d<=0:d<0})(s.startAt,Ts(s),r)||s.endAt&&!(function(o,l,u){const d=kc(o,l,u);return o.inclusive?d>=0:d>0})(s.endAt,Ts(s),r))})(n,e)}function Dv(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function jh(n){return(e,t)=>{let s=!1;for(const r of Ts(n)){const i=Vv(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function Vv(n,e,t){const s=n.field.isKeyField()?$.comparator(e.key,t.key):(function(i,o,l){const u=o.data.field(i),d=l.data.field(i);return u!==null&&d!==null?On(u,d):U(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return U(19790,{direction:n.dir})}}/**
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
 */class mn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){pn(this.inner,((t,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return Ah(this.inner)}size(){return this.innerSize}}/**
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
 */const Nv=new ce($.comparator);function Et(){return Nv}const zh=new ce($.comparator);function ps(...n){let e=zh;for(const t of n)e=e.insert(t.key,t);return e}function Bh(n){let e=zh;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function Zt(){return Is()}function qh(){return Is()}function Is(){return new mn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const Mv=new ce($.comparator),Ov=new ge($.comparator);function J(...n){let e=Ov;for(const t of n)e=e.add(t);return e}const Lv=new ge(K);function xv(){return Lv}/**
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
 */function ro(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:jr(e)?"-0":e}}function Hh(n){return{integerValue:""+n}}function $v(n,e){return uv(e)?Hh(e):ro(n,e)}/**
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
 */class mi{constructor(){this._=void 0}}function Fv(n,e,t){return n instanceof Vs?(function(r,i){const o={fields:{[Ph]:{stringValue:Rh},[kh]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Za(i)&&(i=hi(i)),i&&(o.fields[Ch]=i),{mapValue:o}})(t,e):n instanceof Ns?Gh(n,e):n instanceof Ms?Kh(n,e):(function(r,i){const o=Wh(r,i),l=Mc(o)+Mc(r.Ee);return Ta(o)&&Ta(r.Ee)?Hh(l):ro(r.serializer,l)})(n,e)}function Uv(n,e,t){return n instanceof Ns?Gh(n,e):n instanceof Ms?Kh(n,e):t}function Wh(n,e){return n instanceof Wr?(function(s){return Ta(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}class Vs extends mi{}class Ns extends mi{constructor(e){super(),this.elements=e}}function Gh(n,e){const t=Qh(e);for(const s of n.elements)t.some((r=>at(r,s)))||t.push(s);return{arrayValue:{values:t}}}class Ms extends mi{constructor(e){super(),this.elements=e}}function Kh(n,e){let t=Qh(e);for(const s of n.elements)t=t.filter((r=>!at(r,s)));return{arrayValue:{values:t}}}class Wr extends mi{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Mc(n){return he(n.integerValue||n.doubleValue)}function Qh(n){return eo(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class jv{constructor(e,t){this.field=e,this.transform=t}}function zv(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof Ns&&r instanceof Ns||s instanceof Ms&&r instanceof Ms?Nn(s.elements,r.elements,at):s instanceof Wr&&r instanceof Wr?at(s.Ee,r.Ee):s instanceof Vs&&r instanceof Vs})(n.transform,e.transform)}class Bv{constructor(e,t){this.version=e,this.transformResults=t}}class tt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new tt}static exists(e){return new tt(void 0,e)}static updateTime(e){return new tt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Cr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class gi{}function Jh(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new io(n.key,tt.none()):new qs(n.key,n.data,tt.none());{const t=n.data,s=ze.empty();let r=new ge(Te.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new gn(n.key,s,new Qe(r.toArray()),tt.none())}}function qv(n,e,t){n instanceof qs?(function(r,i,o){const l=r.value.clone(),u=Lc(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):n instanceof gn?(function(r,i,o){if(!Cr(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=Lc(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Yh(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function bs(n,e,t,s){return n instanceof qs?(function(i,o,l,u){if(!Cr(i.precondition,o))return l;const d=i.value.clone(),p=xc(i.fieldTransforms,u,o);return d.setAll(p),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof gn?(function(i,o,l,u){if(!Cr(i.precondition,o))return l;const d=xc(i.fieldTransforms,u,o),p=o.data;return p.setAll(Yh(i)),p.setAll(d),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((v=>v.field)))})(n,e,t,s):(function(i,o,l){return Cr(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(n,e,t)}function Hv(n,e){let t=null;for(const s of n.fieldTransforms){const r=e.data.field(s.field),i=Wh(s.transform,r||null);i!=null&&(t===null&&(t=ze.empty()),t.set(s.field,i))}return t||null}function Oc(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Nn(s,r,((i,o)=>zv(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class qs extends gi{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class gn extends gi{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Yh(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function Lc(n,e,t){const s=new Map;ee(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){const i=n[r],o=i.transform,l=e.data.field(i.field);s.set(i.field,Uv(o,l,t[r]))}return s}function xc(n,e,t){const s=new Map;for(const r of n){const i=r.transform,o=t.data.field(r.field);s.set(r.field,Fv(i,o,e))}return s}class io extends gi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Wv extends gi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Gv{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&qv(i,e,s[r])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=bs(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=bs(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=qh();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=t.has(r.key)?null:l;const u=Jh(o,l);u!==null&&s.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(B.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),J())}isEqual(e){return this.batchId===e.batchId&&Nn(this.mutations,e.mutations,((t,s)=>Oc(t,s)))&&Nn(this.baseMutations,e.baseMutations,((t,s)=>Oc(t,s)))}}class ao{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){ee(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Mv})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new ao(e,t,s,r)}}/**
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
 */class Kv{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class Qv{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var de,Y;function Jv(n){switch(n){case C.OK:return U(64938);case C.CANCELLED:case C.UNKNOWN:case C.DEADLINE_EXCEEDED:case C.RESOURCE_EXHAUSTED:case C.INTERNAL:case C.UNAVAILABLE:case C.UNAUTHENTICATED:return!1;case C.INVALID_ARGUMENT:case C.NOT_FOUND:case C.ALREADY_EXISTS:case C.PERMISSION_DENIED:case C.FAILED_PRECONDITION:case C.ABORTED:case C.OUT_OF_RANGE:case C.UNIMPLEMENTED:case C.DATA_LOSS:return!0;default:return U(15467,{code:n})}}function Xh(n){if(n===void 0)return yt("GRPC error has no .code"),C.UNKNOWN;switch(n){case de.OK:return C.OK;case de.CANCELLED:return C.CANCELLED;case de.UNKNOWN:return C.UNKNOWN;case de.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case de.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case de.INTERNAL:return C.INTERNAL;case de.UNAVAILABLE:return C.UNAVAILABLE;case de.UNAUTHENTICATED:return C.UNAUTHENTICATED;case de.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case de.NOT_FOUND:return C.NOT_FOUND;case de.ALREADY_EXISTS:return C.ALREADY_EXISTS;case de.PERMISSION_DENIED:return C.PERMISSION_DENIED;case de.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case de.ABORTED:return C.ABORTED;case de.OUT_OF_RANGE:return C.OUT_OF_RANGE;case de.UNIMPLEMENTED:return C.UNIMPLEMENTED;case de.DATA_LOSS:return C.DATA_LOSS;default:return U(39323,{code:n})}}(Y=de||(de={}))[Y.OK=0]="OK",Y[Y.CANCELLED=1]="CANCELLED",Y[Y.UNKNOWN=2]="UNKNOWN",Y[Y.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Y[Y.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Y[Y.NOT_FOUND=5]="NOT_FOUND",Y[Y.ALREADY_EXISTS=6]="ALREADY_EXISTS",Y[Y.PERMISSION_DENIED=7]="PERMISSION_DENIED",Y[Y.UNAUTHENTICATED=16]="UNAUTHENTICATED",Y[Y.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Y[Y.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Y[Y.ABORTED=10]="ABORTED",Y[Y.OUT_OF_RANGE=11]="OUT_OF_RANGE",Y[Y.UNIMPLEMENTED=12]="UNIMPLEMENTED",Y[Y.INTERNAL=13]="INTERNAL",Y[Y.UNAVAILABLE=14]="UNAVAILABLE",Y[Y.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const Yv=new $t([4294967295,4294967295],0);function $c(n){const e=Th().encode(n),t=new ph;return t.update(e),new Uint8Array(t.digest())}function Fc(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new $t([t,s],0),new $t([r,i],0)]}class oo{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new ms(`Invalid padding: ${t}`);if(s<0)throw new ms(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new ms(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new ms(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=$t.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply($t.fromNumber(s)));return r.compare(Yv)===1&&(r=new $t([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=$c(e),[s,r]=Fc(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,t,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new oo(i,r,t);return s.forEach((l=>o.insert(l))),o}insert(e){if(this.fe===0)return;const t=$c(e),[s,r]=Fc(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);this.we(o)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class ms extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class _i{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const r=new Map;return r.set(e,Hs.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new _i(B.min(),r,new ce(K),Et(),J())}}class Hs{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new Hs(s,t,J(),J(),J())}}/**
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
 */class kr{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}}class Zh{constructor(e,t){this.targetId=e,this.De=t}}class ed{constructor(e,t,s=Ie.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}}class Uc{constructor(){this.ve=0,this.Ce=jc(),this.Fe=Ie.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=J(),t=J(),s=J();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:U(38017,{changeType:i})}})),new Hs(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=jc()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ee(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class Xv{constructor(e){this.We=e,this.Ge=new Map,this.ze=Et(),this.je=vr(),this.Je=vr(),this.He=new ce(K)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:U(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){const t=e.targetId,s=e.De.count,r=this.st(t);if(r){const i=r.target;if(ba(i))if(s===0){const o=new $(i.path);this.Xe(t,o,ke.newNoDocument(o,B.min()))}else ee(s===1,20013,{expectedCount:s});else{const o=this.ot(t);if(o!==s){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(t);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t;let o,l;try{o=Bt(s).toUint8Array()}catch(u){if(u instanceof Sh)return Ut("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new oo(o,r,i)}catch(u){return Ut(u instanceof ms?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let r=0;return s.forEach((i=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,i,null),r++)})),r}Pt(e){const t=new Map;this.Ge.forEach(((i,o)=>{const l=this.st(o);if(l){if(i.current&&ba(l.target)){const u=new $(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,ke.newNoDocument(u,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let s=J();this.Je.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{const d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const r=new _i(e,t,this.He,this.ze,s);return this.ze=Et(),this.je=vr(),this.Je=vr(),this.He=new ce(K),r}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Uc,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ge(K),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ge(K),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||M("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Uc),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function vr(){return new ce($.comparator)}function jc(){return new ce($.comparator)}const Zv={asc:"ASCENDING",desc:"DESCENDING"},ey={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},ty={and:"AND",or:"OR"};class ny{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Sa(n,e){return n.useProto3Json||ui(e)?e:{value:e}}function Gr(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function td(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function sy(n,e){return Gr(n,e.toTimestamp())}function nt(n){return ee(!!n,49232),B.fromTimestamp((function(t){const s=zt(t);return new ae(s.seconds,s.nanos)})(n))}function lo(n,e){return Ra(n,e).canonicalString()}function Ra(n,e){const t=(function(r){return new le(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function nd(n){const e=le.fromString(n);return ee(od(e),10190,{key:e.toString()}),e}function Pa(n,e){return lo(n.databaseId,e.path)}function ia(n,e){const t=nd(e);if(t.get(1)!==n.databaseId.projectId)throw new x(C.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new x(C.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new $(rd(t))}function sd(n,e){return lo(n.databaseId,e)}function ry(n){const e=nd(n);return e.length===4?le.emptyPath():rd(e)}function Ca(n){return new le(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function rd(n){return ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function zc(n,e,t){return{name:Pa(n,e),fields:t.value.mapValue.fields}}function iy(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:U(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,p){return d.useProto3Json?(ee(p===void 0||typeof p=="string",58123),Ie.fromBase64String(p||"")):(ee(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ie.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(d){const p=d.code===void 0?C.UNKNOWN:Xh(d.code);return new x(p,d.message||"")})(o);t=new ed(s,r,i,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=ia(n,s.document.name),i=nt(s.document.updateTime),o=s.document.createTime?nt(s.document.createTime):B.min(),l=new ze({mapValue:{fields:s.document.fields}}),u=ke.newFoundDocument(r,i,o,l),d=s.targetIds||[],p=s.removedTargetIds||[];t=new kr(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=ia(n,s.document),i=s.readTime?nt(s.readTime):B.min(),o=ke.newNoDocument(r,i),l=s.removedTargetIds||[];t=new kr([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=ia(n,s.document),i=s.removedTargetIds||[];t=new kr([],i,r,null)}else{if(!("filter"in e))return U(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new Qv(r,i),l=s.targetId;t=new Zh(l,o)}}return t}function ay(n,e){let t;if(e instanceof qs)t={update:zc(n,e.key,e.value)};else if(e instanceof io)t={delete:Pa(n,e.key)};else if(e instanceof gn)t={update:zc(n,e.key,e.data),updateMask:my(e.fieldMask)};else{if(!(e instanceof Wv))return U(16599,{Rt:e.type});t={verify:Pa(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){const l=o.transform;if(l instanceof Vs)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Ns)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Ms)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof Wr)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw U(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:sy(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:U(27497)})(n,e.precondition)),t}function oy(n,e){return n&&n.length>0?(ee(e!==void 0,14353),n.map((t=>(function(r,i){let o=r.updateTime?nt(r.updateTime):nt(i);return o.isEqual(B.min())&&(o=nt(i)),new Bv(o,r.transformResults||[])})(t,e)))):[]}function ly(n,e){return{documents:[sd(n,e.path)]}}function cy(n,e){const t={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=sd(n,r);const i=(function(d){if(d.length!==0)return ad(ot.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(d){if(d.length!==0)return d.map((p=>(function(_){return{field:Sn(_.field),direction:dy(_.dir)}})(p)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const l=Sa(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function uy(n){let e=ry(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let r=null;if(s>0){ee(s===1,65062);const p=t.from[0];p.allDescendants?r=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=(function(v){const _=id(v);return _ instanceof ot&&Lh(_)?_.getFilters():[_]})(t.where));let o=[];t.orderBy&&(o=(function(v){return v.map((_=>(function(k){return new Hr(Rn(k.field),(function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(k.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(v){let _;return _=typeof v=="object"?v.value:v,ui(_)?null:_})(t.limit));let u=null;t.startAt&&(u=(function(v){const _=!!v.before,R=v.values||[];return new qr(R,_)})(t.startAt));let d=null;return t.endAt&&(d=(function(v){const _=!v.before,R=v.values||[];return new qr(R,_)})(t.endAt)),Pv(e,r,o,i,l,"F",u,d)}function hy(n,e){const t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return U(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function id(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=Rn(t.unaryFilter.field);return me.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=Rn(t.unaryFilter.field);return me.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Rn(t.unaryFilter.field);return me.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Rn(t.unaryFilter.field);return me.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return U(61313);default:return U(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create(Rn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return U(58110);default:return U(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return ot.create(t.compositeFilter.filters.map((s=>id(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return U(1026)}})(t.compositeFilter.op))})(n):U(30097,{filter:n})}function dy(n){return Zv[n]}function fy(n){return ey[n]}function py(n){return ty[n]}function Sn(n){return{fieldPath:n.canonicalString()}}function Rn(n){return Te.fromServerFormat(n.fieldPath)}function ad(n){return n instanceof me?(function(t){if(t.op==="=="){if(Cc(t.value))return{unaryFilter:{field:Sn(t.field),op:"IS_NAN"}};if(Pc(t.value))return{unaryFilter:{field:Sn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Cc(t.value))return{unaryFilter:{field:Sn(t.field),op:"IS_NOT_NAN"}};if(Pc(t.value))return{unaryFilter:{field:Sn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Sn(t.field),op:fy(t.op),value:t.value}}})(n):n instanceof ot?(function(t){const s=t.getFilters().map((r=>ad(r)));return s.length===1?s[0]:{compositeFilter:{op:py(t.op),filters:s}}})(n):U(54877,{filter:n})}function my(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function od(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Mt{constructor(e,t,s,r,i=B.min(),o=B.min(),l=Ie.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new Mt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Mt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Mt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Mt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class gy{constructor(e){this.gt=e}}function _y(n){const e=uy({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Aa(e,e.limit,"L"):e}/**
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
 */class vy{constructor(){this.Dn=new yy}addToCollectionParentIndex(e,t){return this.Dn.add(t),P.resolve()}getCollectionParents(e,t){return P.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return P.resolve()}deleteFieldIndex(e,t){return P.resolve()}deleteAllFieldIndexes(e){return P.resolve()}createTargetIndexes(e,t){return P.resolve()}getDocumentsMatchingTarget(e,t){return P.resolve(null)}getIndexType(e,t){return P.resolve(0)}getFieldIndexes(e,t){return P.resolve([])}getNextCollectionGroupToUpdate(e){return P.resolve(null)}getMinOffset(e,t){return P.resolve(jt.min())}getMinOffsetFromCollectionGroup(e,t){return P.resolve(jt.min())}updateCollectionGroup(e,t,s){return P.resolve()}updateIndexEntries(e,t){return P.resolve()}}class yy{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new ge(le.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new ge(le.comparator)).toArray()}}/**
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
 */const Bc={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},ld=41943040;class xe{static withCacheSize(e){return new xe(e,xe.DEFAULT_COLLECTION_PERCENTILE,xe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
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
 */xe.DEFAULT_COLLECTION_PERCENTILE=10,xe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,xe.DEFAULT=new xe(ld,xe.DEFAULT_COLLECTION_PERCENTILE,xe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),xe.DISABLED=new xe(-1,0,0);/**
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
 */class xn{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new xn(0)}static ur(){return new xn(-1)}}/**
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
 */const qc="LruGarbageCollector",Ey=1048576;function Hc([n,e],[t,s]){const r=K(n,t);return r===0?K(e,s):r}class wy{constructor(e){this.Tr=e,this.buffer=new ge(Hc),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();Hc(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class Ty{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){M(qc,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){qn(t)?M(qc,"Ignoring IndexedDB error during garbage collection: ",t):await Bn(t)}await this.Rr(3e5)}))}}class Iy{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return P.resolve(ci.ue);const s=new wy(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(M("LruGarbageCollector","Garbage collection skipped; disabled"),P.resolve(Bc)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(M("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Bc):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,o,l,u,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((v=>(v>this.params.maximumSequenceNumbersToCollect?(M("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${v}`),r=this.params.maximumSequenceNumbersToCollect):r=v,o=Date.now(),this.nthSequenceNumber(e,r)))).next((v=>(s=v,l=Date.now(),this.removeTargets(e,s,t)))).next((v=>(i=v,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((v=>(d=Date.now(),bn()<=Q.DEBUG&&M("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-p}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${v} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),P.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:v}))))}}function by(n,e){return new Iy(n,e)}/**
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
 */class Ay{constructor(){this.changes=new mn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?P.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class Sy{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class Ry{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&bs(s.mutation,r,Qe.empty(),ae.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,J()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=J()){const r=Zt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let o=ps();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const s=Zt();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,J())))}populateOverlays(e,t,s){const r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{t.set(o,l)}))}))}computeViews(e,t,s,r){let i=Et();const o=Is(),l=(function(){return Is()})();return t.forEach(((u,d)=>{const p=s.get(d.key);r.has(d.key)&&(p===void 0||p.mutation instanceof gn)?i=i.insert(d.key,d):p!==void 0?(o.set(d.key,p.mutation.getFieldMask()),bs(p.mutation,d,p.mutation.getFieldMask(),ae.now())):o.set(d.key,Qe.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,p)=>o.set(d,p))),t.forEach(((d,p)=>{var v;return l.set(d,new Sy(p,(v=o.get(d))!==null&&v!==void 0?v:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=Is();let r=new ce(((o,l)=>o-l)),i=J();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const l of o)l.keys().forEach((u=>{const d=t.get(u);if(d===null)return;let p=s.get(u)||Qe.empty();p=l.applyToLocalView(d,p),s.set(u,p);const v=(r.get(l.batchId)||J()).add(u);r=r.insert(l.batchId,v)}))})).next((()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,p=u.value,v=qh();p.forEach((_=>{if(!i.has(_)){const R=Jh(t.get(_),s.get(_));R!==null&&v.set(_,R),i=i.add(_)}})),o.push(this.documentOverlayCache.saveOverlays(e,d,v))}return P.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(o){return $.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Cv(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):P.resolve(Zt());let l=Ps,u=i;return o.next((d=>P.forEach(d,((p,v)=>(l<v.largestBatchId&&(l=v.largestBatchId),i.get(p)?P.resolve():this.remoteDocumentCache.getEntry(e,p).next((_=>{u=u.insert(p,_)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,J()))).next((p=>({batchId:l,changes:Bh(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new $(t)).next((s=>{let r=ps();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){const i=t.collectionGroup;let o=ps();return this.indexManager.getCollectionParents(e,i).next((l=>P.forEach(l,(u=>{const d=(function(v,_){return new di(_,null,v.explicitOrderBy.slice(),v.filters.slice(),v.limit,v.limitType,v.startAt,v.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((p=>{p.forEach(((v,_)=>{o=o.insert(v,_)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((o=>{i.forEach(((u,d)=>{const p=d.getKey();o.get(p)===null&&(o=o.insert(p,ke.newInvalidDocument(p)))}));let l=ps();return o.forEach(((u,d)=>{const p=i.get(u);p!==void 0&&bs(p.mutation,d,Qe.empty(),ae.now()),pi(t,d)&&(l=l.insert(u,d))})),l}))}}/**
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
 */class Py{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return P.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:nt(r.createTime)}})(t)),P.resolve()}getNamedQuery(e,t){return P.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:_y(r.bundledQuery),readTime:nt(r.readTime)}})(t)),P.resolve()}}/**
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
 */class Cy{constructor(){this.overlays=new ce($.comparator),this.kr=new Map}getOverlay(e,t){return P.resolve(this.overlays.get(t))}getOverlays(e,t){const s=Zt();return P.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),P.resolve()}removeOverlaysForBatchId(e,t,s){const r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),P.resolve()}getOverlaysForCollection(e,t,s){const r=Zt(),i=t.length+1,o=new $(t.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return P.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new ce(((d,p)=>d-p));const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let p=i.get(d.largestBatchId);p===null&&(p=Zt(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const l=Zt(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,p)=>l.set(d,p))),!(l.size()>=r)););return P.resolve(l)}wt(e,t,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new Kv(t,s));let i=this.kr.get(t);i===void 0&&(i=J(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}}/**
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
 */class ky{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return P.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,P.resolve()}}/**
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
 */class co{constructor(){this.qr=new ge(ve.Qr),this.$r=new ge(ve.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new ve(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new ve(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new $(new le([])),s=new ve(t,e),r=new ve(t,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new $(new le([])),s=new ve(t,e),r=new ve(t,e+1);let i=J();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new ve(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class ve{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return $.comparator(e.key,t.key)||K(e.Hr,t.Hr)}static Ur(e,t){return K(e.Hr,t.Hr)||$.comparator(e.key,t.key)}}/**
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
 */class Dy{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ge(ve.Qr)}checkEmpty(e){return P.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Gv(i,t,s,r);this.mutationQueue.push(o);for(const l of r)this.Yr=this.Yr.add(new ve(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return P.resolve(o)}lookupMutationBatch(e,t){return P.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,r=this.Xr(s),i=r<0?0:r;return P.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return P.resolve(this.mutationQueue.length===0?Xa:this.er-1)}getAllMutationBatches(e){return P.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new ve(t,0),r=new ve(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{const l=this.Zr(o.Hr);i.push(l)})),P.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new ge(K);return t.forEach((r=>{const i=new ve(r,0),o=new ve(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(l=>{s=s.add(l.Hr)}))})),P.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,r=s.length+1;let i=s;$.isDocumentKey(i)||(i=i.child(""));const o=new ve(new $(i),0);let l=new ge(K);return this.Yr.forEachWhile((u=>{const d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(l=l.add(u.Hr)),!0)}),o),P.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){ee(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return P.forEach(t.mutations,(r=>{const i=new ve(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new ve(t,0),r=this.Yr.firstAfterOrEqual(s);return P.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,P.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class Vy{constructor(e){this.ni=e,this.docs=(function(){return new ce($.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return P.resolve(s?s.document.mutableCopy():ke.newInvalidDocument(t))}getEntries(e,t){let s=Et();return t.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():ke.newInvalidDocument(r))})),P.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Et();const o=t.path,l=new $(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||av(iv(p),s)<=0||(r.has(p.key)||pi(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return P.resolve(i)}getAllFromCollectionGroup(e,t,s,r){U(9500)}ri(e,t){return P.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Ny(this)}getSize(e){return P.resolve(this.size)}}class Ny extends Ay{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),P.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class My{constructor(e){this.persistence=e,this.ii=new mn((t=>to(t)),no),this.lastRemoteSnapshotVersion=B.min(),this.highestTargetId=0,this.si=0,this.oi=new co,this.targetCount=0,this._i=xn.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),P.resolve()}getLastRemoteSnapshotVersion(e){return P.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return P.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),P.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),P.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new xn(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,P.resolve()}updateTargetData(e,t){return this.hr(t),P.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,P.resolve()}removeTargets(e,t,s){let r=0;const i=[];return this.ii.forEach(((o,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),P.waitFor(i).next((()=>r))}getTargetCount(e){return P.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return P.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),P.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),P.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),P.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return P.resolve(s)}containsKey(e,t){return P.resolve(this.oi.containsKey(t))}}/**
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
 */class cd{constructor(e,t){this.ai={},this.overlays={},this.ui=new ci(0),this.ci=!1,this.ci=!0,this.li=new ky,this.referenceDelegate=e(this),this.hi=new My(this),this.indexManager=new vy,this.remoteDocumentCache=(function(r){return new Vy(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new gy(t),this.Ti=new Py(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Cy,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Dy(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){M("MemoryPersistence","Starting transaction:",e);const r=new Oy(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return P.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class Oy extends lv{constructor(e){super(),this.currentSequenceNumber=e}}class uo{constructor(e){this.persistence=e,this.Ai=new co,this.Ri=null}static Vi(e){return new uo(e)}get mi(){if(this.Ri)return this.Ri;throw U(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),P.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),P.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),P.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return P.forEach(this.mi,(s=>{const r=$.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,B.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return P.or([()=>P.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class Kr{constructor(e,t){this.persistence=e,this.gi=new mn((s=>hv(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=by(this,t)}static Vi(e,t){return new Kr(e,t)}Ii(){}di(e){return P.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return P.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?P.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,t).next((l=>{l||(s++,i.removeEntry(o,B.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),P.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),P.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Rr(e.data.value)),t}Sr(e,t,s){return P.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.gi.get(t);return P.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class ho{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=J(),r=J();for(const i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new ho(e,t.fromCache,s,r)}}/**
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
 */class Ly{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class xy{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return ap()?8:cv(Ve())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){const i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new Ly;return this.ws(e,t,o).next((l=>{if(i.result=l,this.Rs)return this.Ss(e,t,o,l.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(bn()<=Q.DEBUG&&M("QueryEngine","SDK will not create cache indexes for query:",An(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),P.resolve()):(bn()<=Q.DEBUG&&M("QueryEngine","Query:",An(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(bn()<=Q.DEBUG&&M("QueryEngine","The SDK decides to create cache indexes for query:",An(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,et(t))):P.resolve())}ps(e,t){if(Nc(t))return P.resolve(null);let s=et(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=Aa(t,null,"F"),s=et(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=J(...i);return this.gs.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const d=this.bs(t,l);return this.Ds(t,d,o,u.readTime)?this.ps(e,Aa(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return Nc(t)||r.isEqual(B.min())?P.resolve(null):this.gs.getDocuments(e,s).next((i=>{const o=this.bs(t,i);return this.Ds(t,o,s,r)?P.resolve(null):(bn()<=Q.DEBUG&&M("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),An(t)),this.vs(e,o,t,rv(r,Ps)).next((l=>l)))}))}bs(e,t){let s=new ge(jh(e));return t.forEach(((r,i)=>{pi(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return bn()<=Q.DEBUG&&M("QueryEngine","Using full collection scan to execute query:",An(t)),this.gs.getDocumentsMatchingQuery(e,t,jt.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */const fo="LocalStore",$y=3e8;class Fy{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new ce(K),this.Ms=new mn((i=>to(i)),no),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ry(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Uy(n,e,t,s){return new Fy(n,e,t,s)}async function ud(n,e){const t=H(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],l=[];let u=J();for(const d of r){o.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of i){l.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:o,addedBatchIds:l})))}))}))}function jy(n,e){const t=H(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,d,p){const v=d.batch,_=v.keys();let R=P.resolve();return _.forEach((k=>{R=R.next((()=>p.getEntry(u,k))).next((O=>{const V=d.docVersions.get(k);ee(V!==null,48541),O.version.compareTo(V)<0&&(v.applyToRemoteDocument(O,d),O.isValidDocument()&&(O.setReadTime(d.commitVersion),p.addEntry(O)))}))})),R.next((()=>l.mutationQueue.removeMutationBatch(u,v)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=J();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function hd(n){const e=H(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function zy(n,e){const t=H(n),s=e.snapshotVersion;let r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;const l=[];e.targetChanges.forEach(((p,v)=>{const _=r.get(v);if(!_)return;l.push(t.hi.removeMatchingKeys(i,p.removedDocuments,v).next((()=>t.hi.addMatchingKeys(i,p.addedDocuments,v))));let R=_.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(v)!==null?R=R.withResumeToken(Ie.EMPTY_BYTE_STRING,B.min()).withLastLimboFreeSnapshotVersion(B.min()):p.resumeToken.approximateByteSize()>0&&(R=R.withResumeToken(p.resumeToken,s)),r=r.insert(v,R),(function(O,V,L){return O.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-O.snapshotVersion.toMicroseconds()>=$y?!0:L.addedDocuments.size+L.modifiedDocuments.size+L.removedDocuments.size>0})(_,R,p)&&l.push(t.hi.updateTargetData(i,R))}));let u=Et(),d=J();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))})),l.push(By(i,o,e.documentUpdates).next((p=>{u=p.Ls,d=p.ks}))),!s.isEqual(B.min())){const p=t.hi.getLastRemoteSnapshotVersion(i).next((v=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));l.push(p)}return P.waitFor(l).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function By(n,e,t){let s=J(),r=J();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let o=Et();return t.forEach(((l,u)=>{const d=i.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(B.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):M(fo,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)})),{Ls:o,ks:r}}))}function qy(n,e){const t=H(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Xa),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function Hy(n,e){const t=H(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,P.resolve(r)):t.hi.allocateTargetId(s).next((o=>(r=new Mt(e,o,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function ka(n,e,t){const s=H(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!qn(o))throw o;M(fo,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function Wc(n,e,t){const s=H(n);let r=B.min(),i=J();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,d,p){const v=H(u),_=v.Ms.get(p);return _!==void 0?P.resolve(v.Fs.get(_)):v.hi.getTargetData(d,p)})(s,o,et(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,t?r:B.min(),t?i:J()))).next((l=>(Wy(s,Dv(e),l),{documents:l,qs:i})))))}function Wy(n,e,t){let s=n.xs.get(e)||B.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}class Gc{constructor(){this.activeTargetIds=xv()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Gy{constructor(){this.Fo=new Gc,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Gc,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class Ky{xo(e){}shutdown(){}}/**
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
 */const Kc="ConnectivityMonitor";class Qc{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){M(Kc,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){M(Kc,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let yr=null;function Da(){return yr===null?yr=(function(){return 268435456+Math.round(2147483648*Math.random())})():yr++,"0x"+yr.toString(16)}/**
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
 */const aa="RestConnection",Qy={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Jy{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===zr?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){const o=Da(),l=this.Go(e,t.toUriEncodedString());M(aa,`Sending RPC '${e}' ${o}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);const{host:d}=new URL(l),p=Un(d);return this.jo(e,l,u,s,p).then((v=>(M(aa,`Received RPC '${e}' ${o}: `,v),v)),(v=>{throw Ut(aa,`RPC '${e}' ${o} failed with error: `,v,"url: ",l,"request:",s),v}))}Jo(e,t,s,r,i,o){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+zn})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){const s=Qy[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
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
 */class Yy{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Pe="WebChannelConnection";class Xy extends Jy{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){const o=Da();return new Promise(((l,u)=>{const d=new mh;d.setWithCredentials(!0),d.listenOnce(gh.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Sr.NO_ERROR:const v=d.getResponseJson();M(Pe,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(v)),l(v);break;case Sr.TIMEOUT:M(Pe,`RPC '${e}' ${o} timed out`),u(new x(C.DEADLINE_EXCEEDED,"Request time out"));break;case Sr.HTTP_ERROR:const _=d.getStatus();if(M(Pe,`RPC '${e}' ${o} failed with status:`,_,"response text:",d.getResponseText()),_>0){let R=d.getResponseJson();Array.isArray(R)&&(R=R[0]);const k=R==null?void 0:R.error;if(k&&k.status&&k.message){const O=(function(L){const j=L.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(j)>=0?j:C.UNKNOWN})(k.status);u(new x(O,k.message))}else u(new x(C.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new x(C.UNAVAILABLE,"Connection failed."));break;default:U(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{M(Pe,`RPC '${e}' ${o} completed.`)}}));const p=JSON.stringify(r);M(Pe,`RPC '${e}' ${o} sending request:`,r),d.send(t,"POST",p,s,15)}))}P_(e,t,s){const r=Da(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=yh(),l=vh(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const p=i.join("");M(Pe,`Creating RPC '${e}' stream ${r}: ${p}`,u);const v=o.createWebChannel(p,u);this.T_(v);let _=!1,R=!1;const k=new Yy({Ho:V=>{R?M(Pe,`Not sending because RPC '${e}' stream ${r} is closed:`,V):(_||(M(Pe,`Opening RPC '${e}' stream ${r} transport.`),v.open(),_=!0),M(Pe,`RPC '${e}' stream ${r} sending:`,V),v.send(V))},Yo:()=>v.close()}),O=(V,L,j)=>{V.listen(L,(z=>{try{j(z)}catch(re){setTimeout((()=>{throw re}),0)}}))};return O(v,fs.EventType.OPEN,(()=>{R||(M(Pe,`RPC '${e}' stream ${r} transport opened.`),k.s_())})),O(v,fs.EventType.CLOSE,(()=>{R||(R=!0,M(Pe,`RPC '${e}' stream ${r} transport closed`),k.__(),this.I_(v))})),O(v,fs.EventType.ERROR,(V=>{R||(R=!0,Ut(Pe,`RPC '${e}' stream ${r} transport errored. Name:`,V.name,"Message:",V.message),k.__(new x(C.UNAVAILABLE,"The operation could not be completed")))})),O(v,fs.EventType.MESSAGE,(V=>{var L;if(!R){const j=V.data[0];ee(!!j,16349);const z=j,re=(z==null?void 0:z.error)||((L=z[0])===null||L===void 0?void 0:L.error);if(re){M(Pe,`RPC '${e}' stream ${r} received error:`,re);const Le=re.status;let te=(function(E){const w=de[E];if(w!==void 0)return Xh(w)})(Le),T=re.message;te===void 0&&(te=C.INTERNAL,T="Unknown error status: "+Le+" with message "+re.message),R=!0,k.__(new x(te,T)),v.close()}else M(Pe,`RPC '${e}' stream ${r} received:`,j),k.a_(j)}})),O(l,_h.STAT_EVENT,(V=>{V.stat===ya.PROXY?M(Pe,`RPC '${e}' stream ${r} detected buffering proxy`):V.stat===ya.NOPROXY&&M(Pe,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{k.o_()}),0),k}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function oa(){return typeof document<"u"?document:null}/**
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
 */function vi(n){return new ny(n,!0)}/**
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
 */class dd{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&M("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const Jc="PersistentStream";class fd{constructor(e,t,s,r,i,o,l,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new dd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===C.RESOURCE_EXHAUSTED?(yt(t.toString()),yt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{const r=new x(C.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return M(Jc,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(M(Jc,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Zy extends fd{constructor(e,t,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=iy(this.serializer,e),s=(function(i){if(!("targetChange"in i))return B.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?B.min():o.readTime?nt(o.readTime):B.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=Ca(this.serializer),t.addTarget=(function(i,o){let l;const u=o.target;if(l=ba(u)?{documents:ly(i,u)}:{query:cy(i,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=td(i,o.resumeToken);const d=Sa(i,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(B.min())>0){l.readTime=Gr(i,o.snapshotVersion.toTimestamp());const d=Sa(i,o.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const s=hy(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=Ca(this.serializer),t.removeTarget=e,this.k_(t)}}class e0 extends fd{constructor(e,t,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=oy(e.writeResults,e.commitTime),s=nt(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=Ca(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>ay(this.serializer,s)))};this.k_(t)}}/**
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
 */class t0{}class n0 extends t0{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new x(C.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,Ra(t,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new x(C.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Jo(e,Ra(t,s),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new x(C.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class s0{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(yt(t),this._a=!1):M("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const cn="RemoteStore";class r0{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{_n(this)&&(M(cn,"Restarting streams for network reachability change."),await(async function(u){const d=H(u);d.Ia.add(4),await Ws(d),d.Aa.set("Unknown"),d.Ia.delete(4),await yi(d)})(this))}))})),this.Aa=new s0(s,r)}}async function yi(n){if(_n(n))for(const e of n.da)await e(!0)}async function Ws(n){for(const e of n.da)await e(!1)}function pd(n,e){const t=H(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),_o(t)?go(t):Hn(t).x_()&&mo(t,e))}function po(n,e){const t=H(n),s=Hn(t);t.Ta.delete(e),s.x_()&&md(t,e),t.Ta.size===0&&(s.x_()?s.B_():_n(t)&&t.Aa.set("Unknown"))}function mo(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(B.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Hn(n).H_(e)}function md(n,e){n.Ra.$e(e),Hn(n).Y_(e)}function go(n){n.Ra=new Xv({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Hn(n).start(),n.Aa.aa()}function _o(n){return _n(n)&&!Hn(n).M_()&&n.Ta.size>0}function _n(n){return H(n).Ia.size===0}function gd(n){n.Ra=void 0}async function i0(n){n.Aa.set("Online")}async function a0(n){n.Ta.forEach(((e,t)=>{mo(n,e)}))}async function o0(n,e){gd(n),_o(n)?(n.Aa.la(e),go(n)):n.Aa.set("Unknown")}async function l0(n,e,t){if(n.Aa.set("Online"),e instanceof ed&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds)r.Ta.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ta.delete(l),r.Ra.removeTarget(l))})(n,e)}catch(s){M(cn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Qr(n,s)}else if(e instanceof kr?n.Ra.Ye(e):e instanceof Zh?n.Ra.it(e):n.Ra.et(e),!t.isEqual(B.min()))try{const s=await hd(n.localStore);t.compareTo(s)>=0&&await(function(i,o){const l=i.Ra.Pt(o);return l.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ta.get(d);p&&i.Ta.set(d,p.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,d)=>{const p=i.Ta.get(u);if(!p)return;i.Ta.set(u,p.withResumeToken(Ie.EMPTY_BYTE_STRING,p.snapshotVersion)),md(i,u);const v=new Mt(p.target,u,d,p.sequenceNumber);mo(i,v)})),i.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){M(cn,"Failed to raise snapshot:",s),await Qr(n,s)}}async function Qr(n,e,t){if(!qn(e))throw e;n.Ia.add(1),await Ws(n),n.Aa.set("Offline"),t||(t=()=>hd(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{M(cn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await yi(n)}))}function _d(n,e){return e().catch((t=>Qr(n,t,e)))}async function Ei(n){const e=H(n),t=Ht(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Xa;for(;c0(e);)try{const r=await qy(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,u0(e,r)}catch(r){await Qr(e,r)}vd(e)&&yd(e)}function c0(n){return _n(n)&&n.Pa.length<10}function u0(n,e){n.Pa.push(e);const t=Ht(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function vd(n){return _n(n)&&!Ht(n).M_()&&n.Pa.length>0}function yd(n){Ht(n).start()}async function h0(n){Ht(n).na()}async function d0(n){const e=Ht(n);for(const t of n.Pa)e.X_(t.mutations)}async function f0(n,e,t){const s=n.Pa.shift(),r=ao.from(s,e,t);await _d(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await Ei(n)}async function p0(n,e){e&&Ht(n).Z_&&await(async function(s,r){if((function(o){return Jv(o)&&o!==C.ABORTED})(r.code)){const i=s.Pa.shift();Ht(s).N_(),await _d(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await Ei(s)}})(n,e),vd(n)&&yd(n)}async function Yc(n,e){const t=H(n);t.asyncQueue.verifyOperationInProgress(),M(cn,"RemoteStore received new credentials");const s=_n(t);t.Ia.add(3),await Ws(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await yi(t)}async function m0(n,e){const t=H(n);e?(t.Ia.delete(2),await yi(t)):e||(t.Ia.add(2),await Ws(t),t.Aa.set("Unknown"))}function Hn(n){return n.Va||(n.Va=(function(t,s,r){const i=H(t);return i.ia(),new Zy(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:i0.bind(null,n),e_:a0.bind(null,n),n_:o0.bind(null,n),J_:l0.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),_o(n)?go(n):n.Aa.set("Unknown")):(await n.Va.stop(),gd(n))}))),n.Va}function Ht(n){return n.ma||(n.ma=(function(t,s,r){const i=H(t);return i.ia(),new e0(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:h0.bind(null,n),n_:p0.bind(null,n),ea:d0.bind(null,n),ta:f0.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ei(n)):(await n.ma.stop(),n.Pa.length>0&&(M(cn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class vo{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new Ft,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){const o=Date.now()+s,l=new vo(e,t,o,r,i);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new x(C.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function yo(n,e){if(yt("AsyncQueue",`${e}: ${n}`),qn(n))return new x(C.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Dn{static emptySet(e){return new Dn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||$.comparator(t.key,s.key):(t,s)=>$.comparator(t.key,s.key),this.keyedMap=ps(),this.sortedSet=new ce(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Dn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new Dn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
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
 */class Xc{constructor(){this.fa=new ce($.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):U(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class $n{constructor(e,t,s,r,i,o,l,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){const o=[];return t.forEach((l=>{o.push({type:0,doc:l})})),new $n(e,t,Dn.emptySet(t),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&fi(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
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
 */class g0{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class _0{constructor(){this.queries=Zc(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const r=H(t),i=r.queries;r.queries=Zc(),i.forEach(((o,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new x(C.ABORTED,"Firestore shutting down"))}}function Zc(){return new mn((n=>Uh(n)),fi)}async function v0(n,e){const t=H(n);let s=3;const r=e.query;let i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new g0,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){const l=yo(o,`Initialization of query '${An(e.query)}' failed`);return void e.onError(l)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Eo(t)}async function y0(n,e){const t=H(n),s=e.query;let r=3;const i=t.queries.get(s);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function E0(n,e){const t=H(n);let s=!1;for(const r of e){const i=r.query,o=t.queries.get(i);if(o){for(const l of o.wa)l.Ca(r)&&(s=!0);o.ya=r}}s&&Eo(t)}function w0(n,e,t){const s=H(n),r=s.queries.get(e);if(r)for(const i of r.wa)i.onError(t);s.queries.delete(e)}function Eo(n){n.Da.forEach((e=>{e.next()}))}var Va,eu;(eu=Va||(Va={})).Fa="default",eu.Cache="cache";class T0{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new $n(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=$n.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Va.Cache}}/**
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
 */class Ed{constructor(e){this.key=e}}class wd{constructor(e){this.key=e}}class I0{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=J(),this.mutatedKeys=J(),this.Xa=jh(e),this.eu=new Dn(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new Xc,r=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,o=r,l=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((p,v)=>{const _=r.get(p),R=pi(this.query,v)?v:null,k=!!_&&this.mutatedKeys.has(_.key),O=!!R&&(R.hasLocalMutations||this.mutatedKeys.has(R.key)&&R.hasCommittedMutations);let V=!1;_&&R?_.data.isEqual(R.data)?k!==O&&(s.track({type:3,doc:R}),V=!0):this.iu(_,R)||(s.track({type:2,doc:R}),V=!0,(u&&this.Xa(R,u)>0||d&&this.Xa(R,d)<0)&&(l=!0)):!_&&R?(s.track({type:0,doc:R}),V=!0):_&&!R&&(s.track({type:1,doc:_}),V=!0,(u||d)&&(l=!0)),V&&(R?(o=o.add(R),i=O?i.add(p):i.delete(p)):(o=o.delete(p),i=i.delete(p)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),i=i.delete(p.key),s.track({type:1,doc:p})}return{eu:o,ru:s,Ds:l,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((p,v)=>(function(R,k){const O=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return U(20277,{At:V})}};return O(R)-O(k)})(p.type,v.type)||this.Xa(p.doc,v.doc))),this.su(s),r=r!=null&&r;const l=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,o.length!==0||d?{snapshot:new $n(this.query,e.eu,i,o,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Xc,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=J(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new wd(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Ed(s))})),t}uu(e){this.Ha=e.qs,this.Za=J();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return $n.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const wo="SyncEngine";class b0{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class A0{constructor(e){this.key=e,this.lu=!1}}class S0{constructor(e,t,s,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new mn((l=>Uh(l)),fi),this.Tu=new Map,this.Iu=new Set,this.du=new ce($.comparator),this.Eu=new Map,this.Au=new co,this.Ru={},this.Vu=new Map,this.mu=xn.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function R0(n,e,t=!0){const s=Rd(n);let r;const i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await Td(s,e,t,!0),r}async function P0(n,e){const t=Rd(n);await Td(t,e,!0,!1)}async function Td(n,e,t,s){const r=await Hy(n.localStore,et(e)),i=r.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let l;return s&&(l=await C0(n,e,i,o==="current",r.resumeToken)),n.isPrimaryClient&&t&&pd(n.remoteStore,r),l}async function C0(n,e,t,s,r){n.gu=(v,_,R)=>(async function(O,V,L,j){let z=V.view.nu(L);z.Ds&&(z=await Wc(O.localStore,V.query,!1).then((({documents:T})=>V.view.nu(T,z))));const re=j&&j.targetChanges.get(V.targetId),Le=j&&j.targetMismatches.get(V.targetId)!=null,te=V.view.applyChanges(z,O.isPrimaryClient,re,Le);return nu(O,V.targetId,te._u),te.snapshot})(n,v,_,R);const i=await Wc(n.localStore,e,!0),o=new I0(e,i.qs),l=o.nu(i.documents),u=Hs.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=o.applyChanges(l,n.isPrimaryClient,u);nu(n,t,d._u);const p=new b0(e,t,o);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function k0(n,e,t){const s=H(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!fi(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await ka(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&po(s.remoteStore,r.targetId),Na(s,r.targetId)})).catch(Bn)):(Na(s,r.targetId),await ka(s.localStore,r.targetId,!0))}async function D0(n,e){const t=H(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),po(t.remoteStore,s.targetId))}async function V0(n,e,t){const s=F0(n);try{const r=await(function(o,l){const u=H(o),d=ae.now(),p=l.reduce(((R,k)=>R.add(k.key)),J());let v,_;return u.persistence.runTransaction("Locally write mutations","readwrite",(R=>{let k=Et(),O=J();return u.Os.getEntries(R,p).next((V=>{k=V,k.forEach(((L,j)=>{j.isValidDocument()||(O=O.add(L))}))})).next((()=>u.localDocuments.getOverlayedDocuments(R,k))).next((V=>{v=V;const L=[];for(const j of l){const z=Hv(j,v.get(j.key).overlayedDocument);z!=null&&L.push(new gn(j.key,z,Nh(z.value.mapValue),tt.exists(!0)))}return u.mutationQueue.addMutationBatch(R,d,L,l)})).next((V=>{_=V;const L=V.applyToLocalDocumentSet(v,O);return u.documentOverlayCache.saveOverlays(R,V.batchId,L)}))})).then((()=>({batchId:_.batchId,changes:Bh(v)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let d=o.Ru[o.currentUser.toKey()];d||(d=new ce(K)),d=d.insert(l,u),o.Ru[o.currentUser.toKey()]=d})(s,r.batchId,t),await Gs(s,r.changes),await Ei(s.remoteStore)}catch(r){const i=yo(r,"Failed to persist write");t.reject(i)}}async function Id(n,e){const t=H(n);try{const s=await zy(t.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=t.Eu.get(i);o&&(ee(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?ee(o.lu,14607):r.removedDocuments.size>0&&(ee(o.lu,42227),o.lu=!1))})),await Gs(t,s,e)}catch(s){await Bn(s)}}function tu(n,e,t){const s=H(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const r=[];s.Pu.forEach(((i,o)=>{const l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){const u=H(o);u.onlineState=l;let d=!1;u.queries.forEach(((p,v)=>{for(const _ of v.wa)_.va(l)&&(d=!0)})),d&&Eo(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function N0(n,e,t){const s=H(n);s.sharedClientState.updateQueryState(e,"rejected",t);const r=s.Eu.get(e),i=r&&r.key;if(i){let o=new ce($.comparator);o=o.insert(i,ke.newNoDocument(i,B.min()));const l=J().add(i),u=new _i(B.min(),new Map,new ce(K),o,l);await Id(s,u),s.du=s.du.remove(i),s.Eu.delete(e),To(s)}else await ka(s.localStore,e,!1).then((()=>Na(s,e,t))).catch(Bn)}async function M0(n,e){const t=H(n),s=e.batch.batchId;try{const r=await jy(t.localStore,e);Ad(t,s,null),bd(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Gs(t,r)}catch(r){await Bn(r)}}async function O0(n,e,t){const s=H(n);try{const r=await(function(o,l){const u=H(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let p;return u.mutationQueue.lookupMutationBatch(d,l).next((v=>(ee(v!==null,37113),p=v.keys(),u.mutationQueue.removeMutationBatch(d,v)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p))).next((()=>u.localDocuments.getDocuments(d,p)))}))})(s.localStore,e);Ad(s,e,t),bd(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Gs(s,r)}catch(r){await Bn(r)}}function bd(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Ad(n,e,t){const s=H(n);let r=s.Ru[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function Na(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Sd(n,s)}))}function Sd(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(po(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),To(n))}function nu(n,e,t){for(const s of t)s instanceof Ed?(n.Au.addReference(s.key,e),L0(n,s)):s instanceof wd?(M(wo,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Sd(n,s.key)):U(19791,{yu:s})}function L0(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(M(wo,"New document in limbo: "+t),n.Iu.add(s),To(n))}function To(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new $(le.fromString(e)),s=n.mu.next();n.Eu.set(s,new A0(t)),n.du=n.du.insert(t,s),pd(n.remoteStore,new Mt(et(so(t.path)),s,"TargetPurposeLimboResolution",ci.ue))}}async function Gs(n,e,t){const s=H(n),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{o.push(s.gu(u,e,t).then((d=>{var p;if((d||t)&&s.isPrimaryClient){const v=d?!d.fromCache:(p=t==null?void 0:t.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(u.targetId,v?"current":"not-current")}if(d){r.push(d);const v=ho.Es(u.targetId,d);i.push(v)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(u,d){const p=H(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(v=>P.forEach(d,(_=>P.forEach(_.Is,(R=>p.persistence.referenceDelegate.addReference(v,_.targetId,R))).next((()=>P.forEach(_.ds,(R=>p.persistence.referenceDelegate.removeReference(v,_.targetId,R)))))))))}catch(v){if(!qn(v))throw v;M(fo,"Failed to update sequence numbers: "+v)}for(const v of d){const _=v.targetId;if(!v.fromCache){const R=p.Fs.get(_),k=R.snapshotVersion,O=R.withLastLimboFreeSnapshotVersion(k);p.Fs=p.Fs.insert(_,O)}}})(s.localStore,i))}async function x0(n,e){const t=H(n);if(!t.currentUser.isEqual(e)){M(wo,"User change. New user:",e.toKey());const s=await ud(t.localStore,e);t.currentUser=e,(function(i,o){i.Vu.forEach((l=>{l.forEach((u=>{u.reject(new x(C.CANCELLED,o))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Gs(t,s.Bs)}}function $0(n,e){const t=H(n),s=t.Eu.get(e);if(s&&s.lu)return J().add(s.key);{let r=J();const i=t.Tu.get(e);if(!i)return r;for(const o of i){const l=t.Pu.get(o);r=r.unionWith(l.view.tu)}return r}}function Rd(n){const e=H(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Id.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=$0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=N0.bind(null,e),e.hu.J_=E0.bind(null,e.eventManager),e.hu.pu=w0.bind(null,e.eventManager),e}function F0(n){const e=H(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=M0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=O0.bind(null,e),e}class Jr{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=vi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Uy(this.persistence,new xy,e.initialUser,this.serializer)}Du(e){return new cd(uo.Vi,this.serializer)}bu(e){return new Gy}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Jr.provider={build:()=>new Jr};class U0 extends Jr{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ee(this.persistence.referenceDelegate instanceof Kr,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new Ty(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?xe.withCacheSize(this.cacheSizeBytes):xe.DEFAULT;return new cd((s=>Kr.Vi(s,t)),this.serializer)}}class Ma{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>tu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=x0.bind(null,this.syncEngine),await m0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new _0})()}createDatastore(e){const t=vi(e.databaseInfo.databaseId),s=(function(i){return new Xy(i)})(e.databaseInfo);return(function(i,o,l,u){return new n0(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,o,l){return new r0(s,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>tu(this.syncEngine,t,0)),(function(){return Qc.C()?new Qc:new Ky})())}createSyncEngine(e,t){return(function(r,i,o,l,u,d,p){const v=new S0(r,i,o,l,u,d);return p&&(v.fu=!0),v})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){const i=H(r);M(cn,"RemoteStore shutting down."),i.Ia.add(5),await Ws(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Ma.provider={build:()=>new Ma};/**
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
 */class j0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):yt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */const Wt="FirestoreClient";class z0{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=Ce.UNAUTHENTICATED,this.clientId=Ja.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{M(Wt,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>(M(Wt,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ft;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=yo(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function la(n,e){n.asyncQueue.verifyOperationInProgress(),M(Wt,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await ud(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Ut("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{M("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Ut("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function su(n,e){n.asyncQueue.verifyOperationInProgress();const t=await B0(n);M(Wt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Yc(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Yc(e.remoteStore,r))),n._onlineComponents=e}async function B0(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){M(Wt,"Using user provided OfflineComponentProvider");try{await la(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===C.FAILED_PRECONDITION||r.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Ut("Error using user provided cache. Falling back to memory cache: "+t),await la(n,new Jr)}}else M(Wt,"Using default OfflineComponentProvider"),await la(n,new U0(void 0));return n._offlineComponents}async function Pd(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(M(Wt,"Using user provided OnlineComponentProvider"),await su(n,n._uninitializedComponentsProvider._online)):(M(Wt,"Using default OnlineComponentProvider"),await su(n,new Ma))),n._onlineComponents}function q0(n){return Pd(n).then((e=>e.syncEngine))}async function H0(n){const e=await Pd(n),t=e.eventManager;return t.onListen=R0.bind(null,e.syncEngine),t.onUnlisten=k0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=P0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=D0.bind(null,e.syncEngine),t}function W0(n,e,t={}){const s=new Ft;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const p=new j0({next:_=>{p.Ou(),o.enqueueAndForget((()=>y0(i,v)));const R=_.docs.has(l);!R&&_.fromCache?d.reject(new x(C.UNAVAILABLE,"Failed to get document because the client is offline.")):R&&_.fromCache&&u&&u.source==="server"?d.reject(new x(C.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(_)},error:_=>d.reject(_)}),v=new T0(so(l.path),p,{includeMetadataChanges:!0,ka:!0});return v0(i,v)})(await H0(n),n.asyncQueue,e,t,s))),s.promise}/**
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
 */function Cd(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const ru=new Map;/**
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
 */const kd="firestore.googleapis.com",iu=!0;class au{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new x(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=kd,this.ssl=iu}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:iu;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=ld;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Ey)throw new x(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}sv("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Cd((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new x(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new x(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new x(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Io{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new au({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new x(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new x(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new au(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new G_;switch(s.type){case"firstParty":return new Y_(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new x(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=ru.get(t);s&&(M("ComponentProvider","Removing Datastore"),ru.delete(t),s.terminate())})(this),Promise.resolve()}}function G0(n,e,t,s={}){var r;n=Mn(n,Io);const i=Un(e),o=n._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(Iu(`https://${u}`),bu("Firestore",!0)),o.host!==kd&&o.host!==u&&Ut("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:u,ssl:i,emulatorOptions:s});if(!nn(d,l)&&(n._setSettings(d),s.mockUserToken)){let p,v;if(typeof s.mockUserToken=="string")p=s.mockUserToken,v=Ce.MOCK_USER;else{p=Yf(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);const _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new x(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");v=new Ce(_)}n._authCredentials=new K_(new wh(p,v))}}/**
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
 */class bo{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new bo(this.firestore,e,this._query)}}class ye{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Os(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ye(this.firestore,e,this._key)}toJSON(){return{type:ye._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Bs(t,ye._jsonSchema))return new ye(e,s||null,new $(le.fromString(t.referencePath)))}}ye._jsonSchemaVersion="firestore/documentReference/1.0",ye._jsonSchema={type:pe("string",ye._jsonSchemaVersion),referencePath:pe("string")};class Os extends bo{constructor(e,t,s){super(e,t,so(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ye(this.firestore,null,new $(e))}withConverter(e){return new Os(this.firestore,e,this._path)}}function wi(n,e,...t){if(n=_e(n),arguments.length===1&&(e=Ja.newId()),nv("doc","path",e),n instanceof Io){const s=le.fromString(e,...t);return Ec(s),new ye(n,null,new $(s))}{if(!(n instanceof ye||n instanceof Os))throw new x(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(le.fromString(e,...t));return Ec(s),new ye(n.firestore,n instanceof Os?n.converter:null,new $(s))}}/**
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
 */const ou="AsyncQueue";class lu{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new dd(this,"async_queue_retry"),this.oc=()=>{const s=oa();s&&M(ou,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=oa();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=oa();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Ft;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!qn(e))throw e;M(ou,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,yt("INTERNAL UNHANDLED ERROR: ",cu(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const r=vo.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&U(47125,{hc:cu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function cu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Ti extends Io{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new lu,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new lu(e),this._firestoreClient=void 0,await e}}}function K0(n,e){const t=typeof n=="object"?n:Pu(),s=typeof n=="string"?n:zr,r=xa(t,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=Qf("firestore");i&&G0(r,...i)}return r}function Dd(n){if(n._terminated)throw new x(C.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Q0(n),n._firestoreClient}function Q0(n){var e,t,s;const r=n._freezeSettings(),i=(function(l,u,d,p){return new pv(l,u,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Cd(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new z0(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}})(n._componentsProvider))}/**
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
 */class Be{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Be(Ie.fromBase64String(e))}catch(t){throw new x(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Be(Ie.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Be._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Bs(e,Be._jsonSchema))return Be.fromBase64String(e.bytes)}}Be._jsonSchemaVersion="firestore/bytes/1.0",Be._jsonSchema={type:pe("string",Be._jsonSchemaVersion),bytes:pe("string")};/**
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
 */class Ao{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new x(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Te(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class So{constructor(e){this._methodName=e}}/**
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
 */class st{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new x(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new x(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return K(this._lat,e._lat)||K(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:st._jsonSchemaVersion}}static fromJSON(e){if(Bs(e,st._jsonSchema))return new st(e.latitude,e.longitude)}}st._jsonSchemaVersion="firestore/geoPoint/1.0",st._jsonSchema={type:pe("string",st._jsonSchemaVersion),latitude:pe("number"),longitude:pe("number")};/**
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
 */class rt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:rt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Bs(e,rt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new rt(e.vectorValues);throw new x(C.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}rt._jsonSchemaVersion="firestore/vectorValue/1.0",rt._jsonSchema={type:pe("string",rt._jsonSchemaVersion),vectorValues:pe("object")};/**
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
 */const J0=/^__.*__$/;class Y0{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new qs(e,this.data,t,this.fieldTransforms)}}function Vd(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw U(40011,{Ec:n})}}class Ro{constructor(e,t,s,r,i,o){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new Ro(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Yr(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Vd(this.Ec)&&J0.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class X0{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||vi(e)}Dc(e,t,s,r=!1){return new Ro({Ec:e,methodName:t,bc:s,path:Te.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Z0(n){const e=n._freezeSettings(),t=vi(n._databaseId);return new X0(n._databaseId,!!e.ignoreUndefinedProperties,t)}function eE(n,e,t,s,r,i={}){const o=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Ld("Data must be an object, but it was:",o,s);const l=Md(s,o);let u,d;if(i.merge)u=new Qe(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const p=[];for(const v of i.mergeFields){const _=tE(e,v,t);if(!o.contains(_))throw new x(C.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);sE(p,_)||p.push(_)}u=new Qe(p),d=o.fieldTransforms.filter((v=>u.covers(v.field)))}else u=null,d=o.fieldTransforms;return new Y0(new ze(l),u,d)}class Po extends So{_toFieldTransform(e){return new jv(e.path,new Vs)}isEqual(e){return e instanceof Po}}function Nd(n,e){if(Od(n=_e(n)))return Ld("Unsupported field value:",e,n),Md(n,e);if(n instanceof So)return(function(s,r){if(!Vd(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){const i=[];let o=0;for(const l of s){let u=Nd(l,r.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=_e(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return $v(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=ae.fromDate(s);return{timestampValue:Gr(r.serializer,i)}}if(s instanceof ae){const i=new ae(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Gr(r.serializer,i)}}if(s instanceof st)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Be)return{bytesValue:td(r.serializer,s._byteString)};if(s instanceof ye){const i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:lo(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof rt)return(function(o,l){return{mapValue:{fields:{[Dh]:{stringValue:Vh},[Br]:{arrayValue:{values:o.toArray().map((d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return ro(l.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Ya(s)}`)})(n,e)}function Md(n,e){const t={};return Ah(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):pn(n,((s,r)=>{const i=Nd(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Od(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ae||n instanceof st||n instanceof Be||n instanceof ye||n instanceof So||n instanceof rt)}function Ld(n,e,t){if(!Od(t)||!Ih(t)){const s=Ya(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function tE(n,e,t){if((e=_e(e))instanceof Ao)return e._internalPath;if(typeof e=="string")return xd(n,e);throw Yr("Field path arguments must be of type string or ",n,!1,void 0,t)}const nE=new RegExp("[~\\*/\\[\\]]");function xd(n,e,t){if(e.search(nE)>=0)throw Yr(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Ao(...e.split("."))._internalPath}catch{throw Yr(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Yr(n,e,t,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${s}`),o&&(u+=` in document ${r}`),u+=")"),new x(C.INVALID_ARGUMENT,l+n+u)}function sE(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class $d{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ye(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new rE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Fd("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class rE extends $d{data(){return super.data()}}function Fd(n,e){return typeof e=="string"?xd(n,e):e instanceof Ao?e._internalPath:e._delegate._internalPath}class iE{convertValue(e,t="none"){switch(qt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return he(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Bt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw U(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return pn(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;const i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[Br].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>he(o.doubleValue)));return new rt(i)}convertGeoPoint(e){return new st(he(e.latitude),he(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=hi(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Cs(e));default:return null}}convertTimestamp(e){const t=zt(e);return new ae(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=le.fromString(e);ee(od(s),9688,{name:e});const r=new ks(s.get(1),s.get(3)),i=new $(s.popFirst(5));return r.isEqual(t)||yt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function aE(n,e,t){let s;return s=n?n.toFirestore(e):e,s}class gs{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class en extends $d{constructor(e,t,s,r,i,o){super(e,t,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Dr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(Fd("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new x(C.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=en._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}en._jsonSchemaVersion="firestore/documentSnapshot/1.0",en._jsonSchema={type:pe("string",en._jsonSchemaVersion),bundleSource:pe("string","DocumentSnapshot"),bundleName:pe("string"),bundle:pe("string")};class Dr extends en{data(e={}){return super.data(e)}}class As{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new gs(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Dr(this._firestore,this._userDataWriter,s.key,s,new gs(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new x(C.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{const u=new Dr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new gs(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{const u=new Dr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new gs(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let d=-1,p=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),p=o.indexOf(l.doc.key)),{type:oE(l.type),doc:u,oldIndex:d,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new x(C.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=As._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ja.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function oE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return U(61501,{type:n})}}/**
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
 */function lE(n){n=Mn(n,ye);const e=Mn(n.firestore,Ti);return W0(Dd(e),n._key).then((t=>hE(e,n,t)))}As._jsonSchemaVersion="firestore/querySnapshot/1.0",As._jsonSchema={type:pe("string",As._jsonSchemaVersion),bundleSource:pe("string","QuerySnapshot"),bundleName:pe("string"),bundle:pe("string")};class cE extends iE{constructor(e){super(),this.firestore=e}convertBytes(e){return new Be(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ye(this.firestore,null,t)}}function Ud(n,e,t){n=Mn(n,ye);const s=Mn(n.firestore,Ti),r=aE(n.converter,e);return jd(s,[eE(Z0(s),"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,tt.none())])}function uE(n){return jd(Mn(n.firestore,Ti),[new io(n._key,tt.none())])}function jd(n,e){return(function(s,r){const i=new Ft;return s.asyncQueue.enqueueAndForget((async()=>V0(await q0(s),r,i))),i.promise})(Dd(n),e)}function hE(n,e,t){const s=t.docs.get(e._key),r=new cE(n);return new en(n,r,e._key,s,new gs(t.hasPendingWrites,t.fromCache),e.converter)}function zd(){return new Po("serverTimestamp")}(function(e,t=!0){(function(r){zn=r})(jn),Vn(new sn("firestore",((s,{instanceIdentifier:r,options:i})=>{const o=s.getProvider("app").getImmediate(),l=new Ti(new Q_(s.getProvider("auth-internal")),new X_(o,s.getProvider("app-check-internal")),(function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new x(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ks(d.options.projectId,p)})(o,r),o);return i=Object.assign({useFetchStreams:t},i),l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),xt(mc,gc,e),xt(mc,gc,"esm2017")})();var dE="firebase",fE="11.10.0";/**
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
 */xt(dE,fE,"app");const Bd={apiKey:"AIzaSyDYIuvL1DfwD6ZpZjWszqmplZx7t6l-OI8",authDomain:"appflora-89bd7.firebaseapp.com",projectId:"appflora-89bd7",storageBucket:"appflora-89bd7.firebasestorage.app",messagingSenderId:"820942688833",appId:"1:820942688833:web:00d44dcd3e64a541156cc0"},uu=Object.entries(Bd).filter(([,n])=>!n).map(([n])=>n);if(uu.length)throw new Error(`Configuração Firebase em falta: ${uu.join(", ")}`);const qd=Ru(Bd),De=H_(qd),Ii=K0(qd);(function(){function n(e){const t=document.getElementById("app");if(!t||t.dataset.fatal)return;t.dataset.fatal="1",document.body.classList.remove("authed"),t.innerHTML='<div style="max-width:520px;margin:10vh auto;padding:24px;font-family:system-ui,sans-serif;color:#14221a"><h1 style="font-size:24px;margin:0 0 8px">A app não conseguiu abrir</h1><p style="color:#617268;margin:0 0 16px">Houve um erro ao arrancar. Os teus dados guardados neste browser não foram apagados.</p><pre style="white-space:pre-wrap;background:#e8f0e9;padding:12px;border-radius:12px;font-size:13px"></pre><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="fx-r" style="padding:12px 18px;border:0;border-radius:999px;background:#2a6b49;color:#fff;font:inherit;cursor:pointer">Tentar de novo</button><button id="fx-d" style="padding:12px 18px;border:0;border-radius:999px;background:#d8efe0;color:#2a6b49;font:inherit;cursor:pointer">Descarregar cópia dos dados</button><button id="fx-x" style="padding:12px 18px;border:0;border-radius:999px;background:#fbeccf;color:#a85f0e;font:inherit;cursor:pointer">Repor dados deste browser</button></div></div>',t.querySelector("pre").textContent=String(e);const s=r=>document.getElementById(r);s("fx-r").onclick=()=>location.reload(),s("fx-d").onclick=()=>{const r={};for(let l=0;l<localStorage.length;l++){const u=localStorage.key(l);r[u]=localStorage.getItem(u)}const i=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),o=document.createElement("a");o.href=i,o.download="floracabinet-dados-brutos.json",document.body.appendChild(o),o.click(),o.remove()},s("fx-x").onclick=()=>{if(confirm("Apagar os dados guardados deste browser (plantas, contas e sessão) e recomeçar?")){const r=[];for(let i=0;i<localStorage.length;i++)r.push(localStorage.key(i));r.forEach(i=>{/^fc/.test(i)&&localStorage.removeItem(i)}),location.reload()}}}window.addEventListener("error",e=>{window.__fcReady||n((e.message||"Erro")+(e.filename?" ("+e.filename.split("/").pop()+":"+e.lineno+")":""))})})();const pE={edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",x:"M6 6l12 12M18 6L6 18",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",eyeoff:"M3 3l18 18M10.600 6.200A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.200 3.900M6.600 6.600C3.600 8.400 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1M9.900 9.900a3 3 0 004.200 4.200",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",moon:"M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z",lock:"M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",info:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01",trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500V16h8v-2.500A6 6 0 0012 3z",out:"M9 4H5v16h4M16 8l4 4-4 4M20 12H9",img:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",home:"M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",box:"M3 4h18v4H3zM5 8v12h14V8M10 12h4",plant:"M4 4h16v16H4zM12 17v-6M12 11c0-3 2-4 4-4 0 3-2 4-4 4zM12 13c0-2-1.500-3-3.500-3 0 2.500 1.500 3 3.500 3z",sl:"M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6",scan:"M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 8h3v3H8zM13 13h3v3h-3z",bell:"M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4",drop:"M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z",ok:"M5 12l5 5 9-10",clock:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",wind:"M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7",th:"M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v6",cam:"M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",back:"M19 12H5M11 6l-6 6 6 6",heart:"M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z",gear:"M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1.500-3-2 .5-1.500-1.500.5-2-3-1.500L12 5 10 3.500 7 5l.5 2L6 8.500l-2-.5L2.500 11l2 1v1l-2 1L4 17l2-.5L7.500 18l-.5 2 3 1.500L12 20l2 1.500 3-1.500-.5-2 1.500-1.500 2 .5L21 14l-2-1z",plus:"M12 5v14M5 12h14",hist:"M3 12a9 9 0 109-9 9 9 0 00-7 3.500L3 8M3 3v5h5M12 8v4l3 2",refresh:"M20 11a8 8 0 10-2.5 5.6M20 4v7h-7",leaf:"M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8",flask:"M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3",up:"M12 19V5M6 11l6-6 6 6",dn:"M12 5v14M6 13l6 6 6-6",lay:"M4 5h16v14H4zM9 5v14M15 5v14",fan:"M12 12m-1 0a1 1 0 102 0 1 1 0 10-2 0M12 11C9 6 11 3 14 4c2 1 1 5-2 7zM13 12c5-3 8-1 7 2-1 2-5 1-7-2zM12 13c3 5 1 8-2 7-2-1-1-5 2-7zM11 12C6 15 3 13 4 10c1-2 5-1 7 2z",bm:"M6 3h12v18l-6-4-6 4zM12 8v4M10 10h4",tag:"M12 3l1.500 5 5 1.500-5 1.500L12 16l-1.500-5-5-1.500 5-1.500z",bad:"M5 19L19 5M7 5l12 12-2 2L5 7z",cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",cl:"M15 6l-6 6 6 6",cr:"M9 6l6 6-6 6"},N=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${pE[n]}"/></svg>`,q=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),mt={monstera:'<path d="M50 92C18 82 6 54 20 30 28 17 42 12 50 15c8-3 22 2 30 15 14 24 2 52-30 62z" fill="#3f8a5c"/><path d="M50 92V22M50 42l-20 7M50 42l20 7M50 60l-22 8M50 60l22 8" stroke="#e6f2e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',alocasia:'<path d="M50 8C72 30 82 62 50 94 18 62 28 30 50 8z" fill="#2f5d45"/><path d="M50 14V90M50 40l-15 14M50 40l15 14M50 62l-10 10M50 62l10 10" stroke="#d3e5d7" stroke-width="2.5" fill="none" stroke-linecap="round"/>',philo:'<path d="M50 92C20 72 6 50 18 30c10-14 26-8 32 6 6-14 22-20 32-6 12 20-2 42-32 62z" fill="#4d8f5f"/><path d="M50 92V38M50 58l-15-11M50 58l15-11" stroke="#e1efdc" stroke-width="3" fill="none" stroke-linecap="round"/>'},_s=n=>Object.assign({steps:["Toca no substrato: se os primeiros centímetros estiverem secos, é altura de regar.","Rega devagar e de forma uniforme, até escorrer pelos furos de drenagem.","Deixa escorrer 15 minutos e despeja a água do prato.","Evita molhar as folhas ao fim do dia, para prevenir fungos."],sede:["Folhas a enrolar ou murchas","Substrato a afastar-se do vaso","Pontas castanhas e secas"],exc:["Folhas amarelas e moles","Cheiro a mofo no substrato","Pequenos mosquitos no vaso"],tox:"Tóxica para animais e crianças se ingerida (oxalato de cálcio). Mantém fora do seu alcance."},n),Er={1:_s({luz:"Luz brilhante indireta, sem sol direto",temp:"18–27°C",hum:"60–80%",freq:"A cada 5–7 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite, fibra de coco e turfa",fert:"NPK 10-10-10 a 25%, de 2 em 2 semanas na primavera e verão",dicas:["No inverno pode entrar em dormência: reduz a rega e não entres em pânico se perder folhas.","Gosta de humidade alta: agrupa plantas ou usa o humidificador.","Limpa as folhas com um pano húmido."],probs:["Pontas secas: humidade baixa","Folhas amarelas: excesso de rega","Teias finas: ácaros, isola e limpa a planta"]}),2:_s({luz:"Luz brilhante indireta; tolera luz média",temp:"18–30°C",hum:"50–70%",freq:"A cada 7–10 dias",agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:"Quando os 3–5 cm de topo estiverem secos",subs:"Mistura arejada com casca de pinheiro, perlite e composto",fert:"Fertilizante equilibrado diluído, de 3 em 3 semanas na época de crescimento",dicas:["Dá-lhe um tutor de musgo para folhas maiores e mais fendidas.","Roda o vaso para um crescimento uniforme.","Limpa o pó das folhas para melhorar a luz captada."],probs:["Folhas sem fendas: pouca luz","Pontas castanhas: ar seco","Folhas caídas: sede ou excesso de rega"]}),3:_s({luz:"Luz média a brilhante indireta",temp:"18–28°C",hum:"60–80%",freq:"A cada 4–6 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Fibra de coco, casca de pinheiro, perlite e carvão hortícola",fert:"Fertilizante diluído a 25% de 2 em 2 semanas",dicas:["Gosta de trepar: usa um tutor de musgo para folhas maiores.","Borrifar ajuda, mas não substitui a humidade do ar.","As folhas novas saem aveludadas: evita tocar-lhes."],probs:["Folhas pequenas: falta de apoio ou luz","Bordos castanhos: ar seco","Amarelecimento: excesso de rega"]}),4:_s({luz:"Luz brilhante indireta; sol direto queima as áreas claras",temp:"20–28°C",hum:"60–70%",freq:"A cada 6–8 dias",agua:"Desmineralizada com pH 6.0–6.5",teste:"Quando os 3–4 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite e fibra de coco",fert:"NPK 10-10-10 a 25% de 2 em 2 semanas na época de crescimento",dicas:["Se as folhas ficarem mais verdes, aumenta a luz indireta.","Corta folhas totalmente brancas: não fazem fotossíntese.","Mantém o ar a circular para evitar fungos."],probs:["Manchas castanhas: sol direto","Folhas verdes: pouca luz","Pontas secas: humidade baixa"]})},mE=()=>{const n=new Date().getHours();return n<12?"Bom dia":n<20?"Boa tarde":"Boa noite"},hu=["Roda os vasos um quarto de volta por semana para crescerem de forma uniforme.","Água à temperatura ambiente evita choques nas raízes.","Limpa as folhas grandes com um pano húmido: respiram melhor.","Em dias quentes, verifica o substrato mais cedo.","Folhas novas pequenas? Aumenta a luz indireta.","Nunca deixes água parada no prato do vaso.","Fertiliza só na época de crescimento: primavera e verão."],gE=n=>{const t=+(2*Math.PI*34).toFixed(1);return`<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" class="rt"/><circle cx="42" cy="42" r="34" class="rf" style="--c:${t}" stroke-dasharray="${t}" stroke-dashoffset="${(t*(1-n/100)).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" class="rn">${Math.round(n)}%</text></svg>`},Xr=(n,e,t,s)=>`<label class="field"><span>${e}</span><div class="pw"><input id="${n}" type="password" placeholder="${t}" autocomplete="${s}" required><button type="button" class="eye" data-a="eye" data-t="${n}" aria-label="Mostrar palavra-passe">${N("eye")}</button></div></label>`;function _E(n){const e=n.getBoundingClientRect(),t=document.createElement("div");t.className="splash",t.style.left=e.left+e.width/2+"px",t.style.top=e.top+e.height/2+"px",t.innerHTML=Array.from({length:8},(s,r)=>`<i style="--a:${r*45}deg;--d:${34+r%3*14}px"></i>`).join(""),document.body.appendChild(t),setTimeout(()=>t.remove(),900)}function vE(n,e,t){const s=new Image;s.onload=()=>{const r=Math.min(1,e/Math.max(s.width,s.height)),i=document.createElement("canvas");i.width=Math.round(s.width*r),i.height=Math.round(s.height*r),i.getContext("2d").drawImage(s,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.82))},s.src=n}function yE(){const n={login:["Entrar","Que bom ver-te de novo","Entra para acompanhar o armário e o cuidado das plantas."],signup:["Criar conta","Criar conta","Configura o teu perfil e começa a cuidar do teu ecossistema."],recover:["Recuperar","Recuperar palavra-passe","Recebe um link de redefinição no teu e-mail."]},e=m.authView in n?m.authView:"login",t=n[e];return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${mt.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${mt.philo}</svg><svg class="deco a3" viewBox="0 0 100 100">${mt.alocasia}</svg><h2>O teu pequeno jardim interior, sempre cuidado.</h2><p>Acompanha a rega, a luz e a saúde de cada planta num só lugar.</p></div><div class="auth-pane"><div class="auth-card"><button class="ib auth-theme" data-a="theme-cycle" aria-label="Alternar tema claro/escuro">${N(Yd()?"sun":"moon")}</button>
 <div class="auth-brand"><div class="brand-mark">${N("plant")}</div><div><div class="lbl auth-kicker">FloraCabinet</div><div class="auth-title">${t[1]}</div></div></div><p class="auth-subtitle">${t[2]}</p>
 <div class="auth-tabs">${Object.keys(n).map(s=>`<button class="auth-tab ${e===s?"active":""}" data-a="auth-mode" data-v="${s}">${n[s][0]}</button>`).join("")}</div>
 ${e==="login"?`<form class="auth-form" id="login-form"><label class="field"><span>E-mail</span><input id="login-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${Xr("login-password","Palavra-passe","••••••••","current-password")}<button class="btn w auth-btn" type="submit" data-a="auth-login">${N("ok")}Entrar</button></form>`:""}
 ${e==="signup"?`<form class="auth-form" id="signup-form"><label class="field"><span>Nome</span><input id="signup-name" type="text" placeholder="Sofia Silva" autocomplete="name" required></label><label class="field"><span>E-mail</span><input id="signup-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${Xr("signup-password","Palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn w auth-btn" type="submit" data-a="auth-signup">${N("plant")}Criar conta</button></form>`:""}
 ${e==="recover"?`<form class="auth-form" id="recover-form"><label class="field"><span>E-mail</span><input id="recover-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label><button class="btn soft w auth-btn" type="submit" data-a="auth-recover">${N("drop")}Enviar link de recuperação</button></form>`:""}
 ${e!=="recover"?`<div class="auth-or"><span>ou</span></div><button class="btn ghost w auth-google" type="button" data-a="auth-google"><svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:#4285F4;stroke:none" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path style="fill:#34A853;stroke:none" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0012 23z"/><path style="fill:#FBBC05;stroke:none" d="M5.8 14.2a6.6 6.6 0 010-4.4V7H2.1a11 11 0 000 10z"/><path style="fill:#EA4335;stroke:none" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 002.1 7l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>${e==="signup"?"Criar conta com Google":"Continuar com Google"}</button>`:""}
 <div class="auth-foot"><span>${e==="login"?"Ainda não tens conta?":"Já tens conta?"}</span><button class="inline-action" data-a="auth-mode" data-v="${e==="login"?"signup":"login"}">${e==="login"?"Criar conta":"Entrar agora"}</button></div></div></div></div>`}const Co=()=>q((m.sessionUser&&m.sessionUser.name||"?").trim().charAt(0).toUpperCase()),un=n=>String(n||"").trim().toLowerCase(),it=n=>{const e=n||new Date;return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},oe=()=>it(),pt=(n,e)=>{const[t,s,r]=n.split("-").map(Number);return it(new Date(t,s-1,r+e))},Ls=(n,e)=>{const t=s=>{const[r,i,o]=s.split("-").map(Number);return Date.UTC(r,i-1,o)};return Math.round((t(e)-t(n))/864e5)},ca=n=>{if(!n)return"—";const[e,t,s]=n.split("-");return s+"/"+t+"/"+e},du=n=>{const e=Math.round((Date.now()-n)/6e4);if(e<1)return"Agora";if(e<60)return"Há "+e+" min";const t=Math.round(e/60);if(t<24)return"Há "+t+" h";const s=Math.round(t/24);return s===1?"Ontem":"Há "+s+" dias"},EE=n=>{const[e,t,s]=n.split("-").map(Number);return n===oe()?Date.now():new Date(e,t-1,s,12).getTime()},wE=(n,e,t,s,r,i,o)=>_s({luz:n,temp:e,hum:t,freq:s,agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:r,subs:i,fert:"Fertilizante diluído a 50%, uma vez por mês na época de crescimento",dicas:[o,"Roda o vaso para um crescimento uniforme.","Verifica sempre o substrato antes de regar."],probs:["Folhas amarelas: excesso de rega","Pontas secas: ar seco ou pouca água","Crescimento fraco: pouca luz"]}),Z=["Folhagem tropical","Árvores e arbustos","Suculentas e cactos","Fetos e trepadeiras","Aromáticas","Flores","Outra"],se=(n,e,t,s,r,i,o,l,u,d,p,v,_)=>({n,cat:e,w:t,art:s,freq:r,ml:i,care:wE(o,l,u,d,p,v,_)}),fe={alocasia:{n:"Alocasia Frydek",cat:Z[0],w:"Alocasia_micholitziana",art:"alocasia",freq:6,ml:150,care:Er[1]},alocasia_z:se("Alocasia Zebrina",Z[0],"Alocasia_zebrina","alocasia",6,150,"Luz brilhante indireta","18–27°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro e perlite","Folhas amarelas no inverno são normais: reduz a rega."),monstera:{n:"Monstera deliciosa",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:8,ml:250,care:Er[2]},monstera_a:se("Monstera adansonii (queijo-suíço)",Z[0],"Monstera_adansonii","monstera",7,200,"Luz brilhante indireta","18–28°C","50–70%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Arejado, com casca de pinheiro","Dá-lhe um tutor para trepar e ter folhas maiores."),thai:{n:"Monstera Thai Constellation",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:7,ml:150,care:Er[4]},philo:{n:"Philodendron melanochrysum",cat:Z[0],w:"Philodendron_melanochrysum",art:"philo",freq:5,ml:0,care:Er[3]},filodendro:se("Filodendro-coração (P. hederaceum)",Z[0],"Philodendron_hederaceum","philo",7,200,"Luz indireta; tolera pouca luz","16–28°C","40–60%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Universal com perlite","Propaga-se facilmente em água."),calathea:se("Calateia (Calathea)",Z[0],"Calathea","monstera",5,200,"Luz indireta suave","18–26°C","60–80%","A cada 4–6 dias","Mantém o substrato ligeiramente húmido","Rico e arejado","Usa água sem calcário: é muito sensível."),peperomia:se("Peperomia",Z[0],"Peperomia","herb",10,100,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando metade do substrato estiver seco","Leve e muito arejado","As folhas carnudas guardam água: evita o excesso."),pilea:se("Pilea (planta-do-dinheiro)",Z[0],"Pilea_peperomioides","herb",7,120,"Luz brilhante indireta","15–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal e drenante","Roda o vaso para crescer direita."),zamio:se("Zamioculca",Z[0],"Zamioculcas","monstera",14,150,"Luz indireta; tolera pouca luz","18–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver seco em profundidade","Arejado e drenante","Guarda água nos rizomas: prefere secura."),tradescantia:se("Tradescância",Z[0],"Tradescantia_zebrina","herb",6,150,"Luz brilhante indireta","12–27°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e leve","Corta as pontas para ficar mais cheia."),espada:se("Espada-de-São-Jorge",Z[0],"Dracaena_trifasciata","alocasia",14,150,"Pouca a muita luz","15–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver totalmente seco","Drenante, com areia grossa","Rega pouco: apodrece com excesso de água."),dracena:se("Dracena (Dracaena)",Z[0],"Dracaena_fragrans","alocasia",10,200,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","É sensível ao flúor: usa água da chuva se puderes."),paz:se("Lírio-da-paz (Spathiphyllum)",Z[0],"Spathiphyllum","monstera",5,250,"Luz indireta; tolera pouca luz","18–27°C","50–70%","A cada 4–6 dias","Quando o topo estiver seco ou as folhas descaírem ligeiramente","Rico em matéria orgânica, bem drenado","Descai quando tem sede e recupera depois da rega."),clorofito:se("Planta-aranha (Chlorophytum)",Z[0],"Chlorophytum_comosum","herb",7,200,"Luz indireta","13–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal com perlite","Pontas castanhas costumam vir do calcário da água."),ficus_l:se("Figueira-lira (Ficus lyrata)",Z[1],"Ficus_lyrata","monstera",7,300,"Luz brilhante indireta","18–27°C","40–60%","A cada 6–8 dias","Quando os 3–5 cm de topo estiverem secos","Arejado, com casca de pinheiro e perlite","Não a mudes de sítio com frequência: perde folhas."),ficus_e:se("Seringueira (Ficus elastica)",Z[1],"Ficus_elastica","monstera",8,300,"Luz brilhante indireta","16–28°C","40–60%","A cada 7–10 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","Limpa as folhas largas com um pano húmido."),suculenta:se("Suculenta (Echeveria)",Z[2],"Echeveria","succ",14,60,"Muita luz, algum sol direto","10–30°C","20–40%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante: areia, perlite e terra de cacto","No inverno rega ainda menos."),aloe:se("Aloé vera",Z[2],"Aloe_vera","succ",14,100,"Muita luz","13–27°C","30–50%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante (terra de cacto)","Rega pouco no inverno."),cacto:se("Cacto",Z[2],"Cactaceae","cactus",21,50,"Sol direto ou muita luz","10–35°C","10–40%","A cada 3 semanas","Quando o substrato estiver seco em profundidade","Muito drenante, com areia","No inverno quase não precisa de água."),samamb:se("Samambaia",Z[3],"Nephrolepis_exaltata","fern",3,200,"Luz indireta, sem sol direto","16–24°C","60–80%","A cada 3–4 dias","Mantém o substrato ligeiramente húmido","Rico em matéria orgânica","Borrifa e agrupa com outras plantas."),jiboia:se("Jiboia (Epipremnum)",Z[3],"Epipremnum_aureum","philo",7,200,"Luz indireta; tolera pouca luz","16–30°C","40–60%","A cada 7–10 dias","Quando os 3 cm de topo estiverem secos","Substrato universal com perlite","Corta as pontas para ficar mais densa."),hera:se("Hera (Hedera helix)",Z[3],"Hedera_helix","fern",6,150,"Luz indireta","10–24°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e drenante","Prefere ambientes frescos."),manjericao:se("Manjericão",Z[4],"Basil","herb",3,150,"Muita luz, algum sol","18–30°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e bem drenado","Colhe as pontas para ramificar mais."),hortela:se("Hortelã",Z[4],"Mentha","herb",3,200,"Luz brilhante, sol da manhã","10–25°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e húmido, mas drenante","Planta num vaso só dela: espalha-se muito."),orquidea:se("Orquídea (Phalaenopsis)",Z[5],"Phalaenopsis","herb",7,100,"Luz brilhante indireta","18–28°C","50–70%","A cada 7–10 dias","Quando as raízes ficarem prateadas","Casca de pinheiro grossa","Rega por imersão 10–15 min e deixa escorrer bem."),begonia:se("Begónia",Z[5],"Begonia","herb",5,150,"Luz brilhante indireta","16–24°C","50–70%","A cada 4–6 dias","Quando os 2 cm de topo estiverem secos","Leve e drenante","Evita molhar as folhas."),anturio:se("Antúrio (Anthurium)",Z[5],"Anthurium","monstera",6,150,"Luz brilhante indireta","18–28°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro","Humidade alta mantém as flores durante mais tempo."),bromelia:se("Bromélia (Guzmania)",Z[5],"Guzmania","succ",7,100,"Luz brilhante indireta","18–27°C","50–70%","A cada 7 dias",'Mantém um pouco de água no "copo" central',"Muito leve e arejado","Renova a água do centro para não apodrecer."),outra:se("Outra planta",Z[6],"","monstera",7,150,"Luz indireta","18–27°C","40–60%","Conforme o substrato","Quando os primeiros centímetros estiverem secos","Substrato universal arejado","Observa a planta e ajusta a rega à estação.")};Object.assign(mt,{succ:'<path d="M50 88C34 74 30 52 50 36c20 16 16 38 0 52z" fill="#5aa070"/><path d="M50 88C28 82 16 62 24 46c14 2 26 16 26 42z" fill="#4a8f62"/><path d="M50 88C72 82 84 62 76 46c-14 2-26 16-26 42z" fill="#4a8f62"/><path d="M50 90C30 90 12 80 8 66c14-2 32 6 42 24z" fill="#3f8556"/><path d="M50 90c20 0 38-10 42-24-14-2-32 6-42 24z" fill="#3f8556"/>',cactus:'<path d="M42 92V40a8 8 0 0116 0v52z" fill="#4d9a63"/><path d="M42 68H32a8 8 0 01-8-8V48a6 6 0 0112 0v10h6z" fill="#4d9a63"/><path d="M58 60h8a8 8 0 008-8V40a6 6 0 00-12 0v10h-4z" fill="#4d9a63"/><path d="M50 34v54" stroke="#2f6b45" stroke-width="2" fill="none"/>',fern:'<g stroke="#3f8a5c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M50 90V12M50 86c-14-4-24-14-28-26M50 86c14-4 24-14 28-26M50 68c-12-4-20-12-24-22M50 68c12-4 20-12 24-22M50 50c-10-3-16-10-20-18M50 50c10-3 16-10 20-18M50 32c-6-2-10-6-12-12M50 32c6-2 10-6 12-12"/></g>',herb:'<path d="M50 92V52" stroke="#3f8a5c" stroke-width="3" fill="none"/><path d="M50 58C34 58 22 46 22 30c16 0 28 10 28 28z" fill="#5aa070"/><path d="M50 58c16 0 28-12 28-28-16 0-28 10-28 28z" fill="#4d9a63"/><path d="M50 42C42 36 40 24 50 14c10 10 8 22 0 28z" fill="#6bb27c"/>'});const TE={alocasia:"img/alocasia-frydek.jpg",monstera:"https://commons.wikimedia.org/wiki/Special:FilePath/Monstera_deliciosa2.jpg?width=700",philo:"https://commons.wikimedia.org/wiki/Special:FilePath/Philodendron_melanochrysum_10zz.jpg?width=700",thai:"img/monstera-thai-constellation.jpg"},Zr={prateleira:["lay","Prateleira"],sala:["home","Sala"],varanda:["sun","Varanda"],estufa:["leaf","Estufa"],outro:["box","Outro"]},Hd={water:"drop",fert:"flask",spray:"wind",prune:"bad",repot:"plant",leaf:"leaf",note:"bm",diag:"info"},ko=[["water","Rega"],["fert","Fertilização"],["spray","Pulverização"],["prune","Poda"],["repot","Transplante / substrato"],["leaf","Nova folha"],["note","Nota"]],wr=(()=>{try{return JSON.parse(localStorage.getItem("fc_wimg")||"{}")}catch{return{}}})(),ua={};function Wd(n){const e=JSON.parse(n.dataset.f||"[]");e.length?(n.dataset.f=JSON.stringify(e.slice(1)),n.src=e[0]):(n.remove(),Do())}window.imgFail=Wd;function Do(){!document.querySelectorAll||typeof fetch>"u"||document.querySelectorAll(".ph[data-w]").forEach(n=>{const e=n.dataset.w;if(!e||n.querySelector("img"))return;const t=s=>{if(!s||n.querySelector("img"))return;const r=document.createElement("img");r.alt=n.dataset.alt||"",r.loading="lazy",r.src=s.u,r.dataset.f=JSON.stringify(s.s&&s.s!==s.u?[s.s]:[]),r.onerror=function(){Wd(this)},n.appendChild(r)};if(wr[e]!==void 0){t(wr[e]);return}ua[e]||(ua[e]=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(e)).then(s=>s.ok?s.json():null).then(s=>{if(!s)return null;const r=s.thumbnail&&s.thumbnail.source,i=r?{u:r.replace(/\/\d+px-/,"/640px-"),s:r}:null;wr[e]=i;try{localStorage.setItem("fc_wimg",JSON.stringify(wr))}catch{}return i}).catch(()=>null)),ua[e].then(t)})}const Fn=(n,e="")=>{const t=fe[n.sp]||fe.outra,s=m.photos[n.id]||TE[n.sp];return`<div class="ph ${e}" data-w="${t.w||""}" data-alt="${q(n.n)}"><svg viewBox="0 0 100 100" aria-hidden="true">${mt[t.art]||mt.monstera}</svg>${s?`<img src="${s}" alt="${q(n.n)}" loading="lazy" onerror="imgFail(this)">`:""}</div>`},Gd=["theme","notifDay"],Wn=["plants","shelves","waters","streak","lastDay","avatar","photos","remind","tips"],Kd=["plants","shelves","waters","streak","lastDay","remind","tips"],hn=n=>"fc_u_"+un(n),tn=()=>({plants:[],shelves:[{id:"s1",n:"Sala",type:"sala",d:""}],waters:0,streak:0,lastDay:null,avatar:null,photos:{},remind:!0,tips:!0});function IE(){const n=oe(),e=t=>Date.now()-t*864e5;return Object.assign(tn(),{shelves:[{id:"s1",n:"Prateleira 1 – Superior",type:"prateleira",d:"Monsteras e filodendros"},{id:"s2",n:"Prateleira 2 – Central",type:"prateleira",d:"Alocasias e begónias"},{id:"s3",n:"Prateleira 3 – Inferior",type:"prateleira",d:"Propagações e musgos"}],plants:[{id:1,n:"Alocasia Frydek",sp:"alocasia",shelf:"s1",ml:150,freq:6,last0:pt(n,-6),note:"Substrato seco à superfície",h:[]},{id:2,n:"Monstera Deliciosa",sp:"monstera",shelf:"s2",ml:250,freq:8,last0:pt(n,-6),h:[]},{id:3,n:"Philodendron Melanochrysum",sp:"philo",shelf:"s3",ml:0,freq:5,last0:pt(n,-2),h:[]},{id:4,n:"Monstera Thai Constellation",sp:"thai",shelf:"s1",ml:150,freq:7,last0:pt(n,-4),fav:!0,hum:76,temp:24,soil:58,readAt:Date.now(),h:[{id:"a1",k:"water",t:"Rega leve (150ml)",d:"Água desmineralizada + pH 6.2",ts:e(4)},{id:"a2",k:"leaf",t:"Nova folha detetada",d:"Comprovada fenestração precoce",ts:e(5)},{id:"a3",k:"fert",t:"Fertilização suave",d:"Solução NPK 10-10-10 a 25%",ts:e(12)}]}]})}let m=Object.assign({tab:"home",plant:null,ptab:"resumo",hist:!1,q:"",f:"all",m:null,sym:[],sp:null,photo:null,hf:"all",pop:!1,swap:!1,theme:"auto",loggedIn:!1,sessionUser:null,authView:"login",notifDay:null},tn()),Ge=!0,ei=null,vs=null;const Fe=n=>m.plants.find(e=>String(e.id)===String(n)),dn=n=>n.ml?n.ml+"ml":"borrifar",fn=n=>(m.shelves.find(e=>e.id===n.shelf)||{n:"Sem espaço"}).n;function bi(n){const e=t=>n.h.filter(s=>s.k===t).map(s=>it(new Date(s.ts))).sort();n.last=[n.last0,...e("water")].filter(Boolean).sort().pop(),n.lastFert=e("fert").pop()||null,n.lastRepot=e("repot").pop()||null}const Ai=n=>n.freq-Ls(n.last,oe()),bt=()=>m.plants.forEach(n=>{n.days=Ai(n)});function Si(n,e,t,s,r){n.h.unshift({id:"h"+Date.now()+Math.random().toString(36).slice(2,6),k:e,t,d:s||"",ts:r||Date.now()}),n.h.sort((i,o)=>o.ts-i.ts),bi(n),n.days=Ai(n)}function ti(){const n=oe(),e={1:"alocasia",2:"monstera",3:"philo",4:"thai"},t=i=>i&&typeof i=="object";m.shelves=(Array.isArray(m.shelves)?m.shelves:[]).filter(t).map((i,o)=>({id:String(i.id||"s"+(o+1)),n:String(i.n||"Espaço"),type:i.type||"prateleira",d:String(i.d||"")})),m.photos=t(m.photos)?m.photos:{},m.plants=(Array.isArray(m.plants)?m.plants:[]).filter(t),m.waters=+m.waters||0,m.streak=+m.streak||0,m.remind=m.remind!==!1,m.tips=m.tips!==!1;const s=i=>{if(m.shelves.some(l=>l.id===i))return i;const o=/Superior/.test(i||"")?0:/Central/.test(i||"")?1:/Base|Inferior/.test(i||"")?2:-1;return(o>=0&&m.shelves[o]?m.shelves[o]:m.shelves[0]||{}).id||""},r={};m.plants.forEach((i,o)=>{for(i.id=+i.id||Date.now()+o;r[i.id];)i.id++;r[i.id]=1,i.n=String(i.n||"Planta"),i.sp=fe[i.sp]?i.sp:e[i.id]||"outra";const l=fe[i.sp];if(i.freq=+i.freq>0?+i.freq:l.freq,i.ml==null||isNaN(+i.ml)){const d=/(\d+)\s*ml/i.exec(i.how||"");i.ml=d?+d[1]:i.how?0:l.ml}else i.ml=+i.ml;i.shelf=s(i.shelf);const u=i.days!=null&&!isNaN(+i.days)?+i.days:null;/^\d{4}-\d{2}-\d{2}$/.test(i.last0||"")||(i.last0=u!=null?pt(n,-(i.freq-u)):n),i.h=(Array.isArray(i.h)?i.h:[]).filter(t).map((d,p)=>{if(d.k&&+d.ts>0)return d;const v=d.k||(d.i==="drop"?"water":d.i==="flask"?"fert":d.i==="leaf"?"leaf":"note");let _=+d.ts>0?+d.ts:Date.now();const R=String(d.w||"");if(!(+d.ts>0))if(/Ontem/.test(R))_-=864e5;else{const k=/(\d+)\s*dias/.exec(R);k&&(_-=k[1]*864e5)}return{id:String(d.id||"h"+i.id+"_"+p),k:v,t:String(d.t||"Registo"),d:String(d.d||""),ts:_}}),i.tasks=(Array.isArray(i.tasks)?i.tasks:[]).filter(t),i.fav=!!i.fav,delete i.how,bi(i),i.days=Ai(i)})}function bE(n){let e=null,t=null;try{t=localStorage.getItem(hn(n)),e=JSON.parse(t||"null")}catch{e=null}if(t&&!(e&&typeof e=="object")){try{localStorage.setItem("fc_bak_"+Date.now(),t)}catch{}e=null}const s=!!(e&&typeof e=="object");(!e||typeof e!="object")&&(e=!t&&/^sofia@flora\.com$/i.test(String(n).trim())?IE():tn());const r=tn();Wn.forEach(i=>{m[i]=e[i]!==void 0&&e[i]!==null?e[i]:r[i]});try{ti()}catch{try{localStorage.setItem("fc_bak_"+Date.now(),JSON.stringify(e))}catch{}Object.assign(m,tn()),ti()}return s}try{const n=JSON.parse(localStorage.getItem("fc")||"null");if(n){const e=n.sessionUser&&n.sessionUser.email||"sofia@flora.com";if(n.plants&&!localStorage.getItem(hn(e))){const t={};if(Wn.forEach(s=>{n[s]!==void 0&&(t[s]=n[s])}),n.fav&&t.plants){const s=t.plants.find(r=>r.id===4);s&&(s.fav=!0)}localStorage.setItem(hn(e),JSON.stringify(t))}localStorage.setItem("fc_s",JSON.stringify({loggedIn:n.loggedIn,sessionUser:n.sessionUser,theme:n.theme||"auto"})),localStorage.removeItem("fc")}}catch{}try{const n=JSON.parse(localStorage.getItem("fc_s")||"null");n&&Gd.forEach(e=>{n[e]!==void 0&&(m[e]=n[e])})}catch{}try{localStorage.removeItem("fc_accounts")}catch(n){console.error("Não foi possível remover contas locais antigas.",n)}let gt=!1,ni;const si=()=>{try{const n={};if(Gd.forEach(e=>n[e]=m[e]),localStorage.setItem("fc_s",JSON.stringify(n)),m.loggedIn&&m.sessionUser){const e={};Wn.forEach(t=>e[t]=m[t]),localStorage.setItem(hn(m.sessionUser.email),JSON.stringify(e))}}catch{G("Sem espaço para guardar. Exporta um backup e reduz as fotos.")}Jd()},W=n=>document.querySelector(n);let fu;function G(n,e){const t=W("#toast");t&&(ei=e||null,t.innerHTML=`<span>${q(n)}</span>${e?'<button data-a="undo">Desfazer</button>':""}`,t.classList.add("on"),clearTimeout(fu),fu=setTimeout(()=>{t.classList.remove("on"),ei=null},e?5500:2600))}function je(n,e){console.error(n,e),G({"auth/email-already-in-use":"Este e-mail já está associado a uma conta.","auth/invalid-email":"O endereço de e-mail não é válido.","auth/invalid-credential":"E-mail ou palavra-passe inválidos.","auth/weak-password":"A palavra-passe deve ter pelo menos 6 caracteres.","auth/too-many-requests":"Demasiadas tentativas. Tenta novamente mais tarde.","auth/network-request-failed":"Sem ligação à internet. Verifica a tua ligação.","auth/operation-not-allowed":"Ativa o fornecedor E-mail/palavra-passe na Firebase Console.","auth/popup-blocked":"O browser bloqueou a janela da Google. Permite pop-ups para este site e tenta de novo.","auth/unauthorized-domain":"Este domínio não está autorizado na Firebase Console (Authentication → Domínios autorizados).","auth/account-exists-with-different-credential":"Já existe uma conta com este e-mail. Entra com e-mail e palavra-passe.","auth/user-mismatch":"Escolhe a mesma conta Google com que entraste.","auth/requires-recent-login":"Por segurança, termina sessão e volta a entrar antes de repetir.","permission-denied":"O Firestore recusou o acesso. Confirma que publicaste as regras de segurança."}[e&&e.code]||`${n} Tenta novamente.`)}function Qd(){const n={};return Kd.forEach(e=>n[e]=m[e]),JSON.parse(JSON.stringify(n))}function Jd(){!gt||!De.currentUser||!m.loggedIn||(clearTimeout(ni),ni=setTimeout(async()=>{const n=De.currentUser;if(!(!gt||!n||!m.loggedIn))try{await Ud(wi(Ii,"users",n.uid),{state:Qd(),updatedAt:zd()})}catch(e){je("Não foi possível sincronizar com o Firestore. Os dados continuam guardados neste dispositivo.",e)}},700))}function AE(n){const e=tn();Kd.forEach(t=>{m[t]=n[t]!==void 0?n[t]:e[t]}),ti()}function SE(){const n=document.documentElement;m.theme==="auto"?n.removeAttribute("data-theme"):n.setAttribute("data-theme",m.theme)}const Yd=()=>m.theme==="dark"||m.theme==="auto"&&!!window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;function Vo(){const n=[];m.plants.forEach(t=>{const s=Ai(t);s<0?n.push({k:"over",p:t,t:"Rega atrasada há "+-s+(s===-1?" dia":" dias")}):s===0&&n.push({k:"today",p:t,t:"Regar hoje"}),t.lastFert&&Ls(t.lastFert,oe())>=14&&n.push({k:"fert",p:t,t:"Última fertilização há "+Ls(t.lastFert,oe())+" dias"}),(t.tasks||[]).filter(r=>!r.done).forEach(r=>n.push({k:"task",p:t,t:r.t,id:r.id}))});const e={over:0,today:1,task:2,fert:3};return n.sort((t,s)=>e[t.k]-e[s.k])}function Ri(){if(!m.loggedIn||!m.remind||!("Notification"in window)||Notification.permission!=="granted")return;const n=oe();if(m.notifDay===n)return;const e=Vo().filter(t=>t.k!=="fert");if(e.length){m.notifDay=n,si();try{new Notification("FloraCabinet",{body:e.length+(e.length===1?" tarefa pendente: ":" tarefas pendentes: ")+e.slice(0,3).map(t=>t.p.n).join(", ")})}catch{}}}const Ks=n=>{const e=Vo().length;return`<div class="top hd"><div class="brand">${N("plant")}${n||"FloraCabinet"}</div><div class="row" style="gap:4px"><button class="ib" data-a="bell" aria-label="Alertas${e?" ("+e+")":""}">${N("bell")}${e?`<i class="bdg">${e}</i>`:""}</button><button class="ib av" data-a="tab" data-v="perfil" aria-label="Perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${Co()}</span>`}</button></div></div>`},pu=(n,e,t)=>`<button class="tog" role="switch" aria-checked="${e}" aria-label="${t}" data-a="${n}"></button>`,No=n=>n<0?`Atrasada ${-n} d`:n===0?"Hoje":n===1?"Amanhã":`Em ${n} dias`,mu=n=>Math.max(6,Math.min(100,Math.round(100*(n.freq-n.days)/n.freq))),RE=`<svg class="deco d1" viewBox="0 0 100 100" aria-hidden="true">${mt.monstera}</svg><svg class="deco d2" viewBox="0 0 100 100" aria-hidden="true">${mt.philo}</svg><svg class="deco d3" viewBox="0 0 100 100" aria-hidden="true">${mt.alocasia}</svg>`,Mo=`<button class="btn sm" data-a="plant-new">${N("plus")}Adicionar planta</button>`;function Xd(){bt();const n=m.plants.length,e=m.plants.filter(_=>_.days<=0).sort((_,R)=>_.days-R.days),t=e.filter(_=>_.days<0).length,s=m.plants.filter(_=>_.days>0).sort((_,R)=>_.days-R.days),r=n-e.length,i=n?r/n*100:100,o=new Date().getHours(),l=o<12?"am":o<19?"pm":"nt",u=q((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]||""),d=new Date().toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),p=n?e.length?(e.length==1?"Uma planta precisa":e.length+" plantas precisam")+" da tua atenção.":"Nenhuma planta precisa de rega hoje.":"Começa por adicionar a tua primeira planta.",v=[["water-all","drop","Regar tudo",e.length?e.length+" pendente"+(e.length>1?"s":""):"Tudo em dia",""],["plant-new","plus","Nova planta","Adicionar ao armário",""],["tab","plant","Plantas",n+" no armário","plantas"],["tab","box","Armário",m.shelves.length+" espaço"+(m.shelves.length==1?"":"s"),"armario"]];return Ks()+`<section class="hb ${l}">${RE}<span class="hb-art">${N(l==="nt"?"moon":"sun")}</span><div><div class="hb-k">${d}</div><h1>${mE()}${u?", "+u:""}</h1><p>${p}</p><div class="hb-chips"><span class="chip">${N("plant")}${n} planta${n==1?"":"s"}</span><span class="chip">${N("drop")}${e.length?e.length+" por regar":"Tudo regado"}</span>${t?`<span class="chip">${N("info")}${t} atrasada${t>1?"s":""}</span>`:""}</div></div><div class="hb-ring">${gE(i)}<span>em dia</span></div></section>
 <div class="qa">${v.map(_=>`<button class="qt" data-a="${_[0]}"${_[4]?` data-v="${_[4]}"`:""}><span class="qi">${N(_[1])}</span><b>${_[2]}</b><small>${_[3]}</small></button>`).join("")}</div>
 ${n?`<div class="cols"><div>
 <div class="sec"><h2>Foco do Dia: Rega</h2><span class="tag">${e.length} pendente${e.length==1?"":"s"}</span></div>
 ${e.map(_=>`<div class="card feat">${Fn(_,"wide")}<div class="fb"><div class="row sp"><div class="lbl">${q(fn(_))}</div>${_.days<0?`<span class="tag late">Atrasada ${-_.days} d</span>`:""}</div><div class="name big">${q(_.n)}</div><p class="sub">${q(_.note||"Rega programada")} · ${dn(_)} recomendados</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn water grow" data-a="water" data-id="${_.id}">${N("drop")}Marcar regada</button><button class="btn ghost" data-a="open" data-id="${_.id}" data-tab="rega">${N("info")}Como regar</button></div></div></div>`).join("")||`<div class="card empty"><span class="circ ct">${N("ok")}</span><b>Tudo regado!</b><span>As tuas plantas agradecem. Volta amanhã.</span></div>`}
 </div><div>
 <div class="sec"><h2>O teu progresso</h2></div><div class="card"><div class="stats"><div><b class="cnt" data-n="${n}">${n}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="sec" style="margin-top:8px"><h2>A seguir nos próximos dias</h2></div>
 <div class="card list">${s.slice(0,6).map(_=>`<button class="it" data-a="open" data-id="${_.id}">${Fn(_,"thumb")}<span class="grow"><div class="name">${q(_.n)}</div><div class="sub sm">${q(fn(_))} · ${dn(_)}</div></span><span class="chip">${No(_.days)}</span></button>`).join("")||'<div class="empty">Sem regas agendadas.</div>'}</div>
 ${m.tips?`<div class="card tip"><span class="circ ct">${N("bulb")}</span><div><div class="lbl">Dica do dia</div><p>${hu[new Date().getDate()%hu.length]}</p></div></div>`:""}
 </div></div>`:`<div class="card empty" style="margin-top:20px"><span class="circ ct">${N("plant")}</span><b>O teu armário está vazio</b><span>Adiciona uma planta com a espécie, o espaço e a frequência de rega.</span>${Mo}</div>`}`}function PE(){bt();const n=e=>{const t=m.plants.filter(p=>p.shelf===e.id),s=t.filter(p=>p.days<0).length,r=t.filter(p=>p.days===0).length,i=t.filter(p=>p.hum!=null),o=i.length?Math.round(i.reduce((p,v)=>p+v.hum,0)/i.length):null,l=t.filter(p=>p.days>0).sort((p,v)=>p.days-v.days)[0],u=Zr[e.type]||Zr.outro,d=s?`<span class="chip warn">${N("info")}${s} atrasada${s>1?"s":""}</span>`:r?`<span class="chip" style="color:var(--wa)">${N("drop")}${r} a regar hoje</span>`:t.length?'<span class="chip">Tudo em dia</span>':"";return`<div class="card shelf"><div class="row"><span class="circ ct">${N(u[0])}</span><span class="grow"><div class="name">${q(e.n)}</div><div class="sub sm">${q(e.d||u[1])}</div></span><button class="ib" data-a="shelf-edit" data-id="${e.id}" aria-label="Editar espaço">${N("edit")}</button></div>
  <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><span class="tag">${t.length} planta${t.length==1?"":"s"}</span>${d}</div>
  ${t.length?`<div class="sub sm" style="margin-top:12px">${l?"Próxima rega: "+q(l.n)+" ("+No(l.days).toLowerCase()+")":""}${o!=null?`<br>Humidade (leituras manuais): ${o}%`:""}</div><div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">${t.map(p=>`<button data-a="open" data-id="${p.id}" aria-label="${q(p.n)}">${Fn(p,"thumb")}</button>`).join("")}</div>`:'<p class="sub sm" style="margin-top:14px">Ainda sem plantas neste espaço.</p>'}<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn soft sm" data-a="plant-new" data-shelf="${e.id}">${N("plus")}Adicionar planta</button>${t.length?`<button class="btn ghost sm" data-a="filter" data-v="${e.id}">Ver plantas →</button>`:""}</div></div>`};return Ks()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>O teu armário</h1><p class="sub">${m.shelves.length} espaço${m.shelves.length==1?"":"s"} · ${m.plants.length} planta${m.plants.length==1?"":"s"}</p></div><button class="btn sm" data-a="shelf-new">${N("plus")}Novo espaço</button></div><div class="shelves" style="margin-top:22px">${m.shelves.map(n).join("")||`<div class="card empty"><span class="circ ct">${N("box")}</span><b>Sem espaços</b><span>Cria uma prateleira ou zona (Sala, Varanda, Estufa…).</span></div>`}</div>`}const Zd=()=>{const n=(m.q||"").toLowerCase().trim(),e=m.f||"all";return m.plants.filter(t=>(!n||(t.n+" "+fn(t)+" "+(fe[t.sp]||fe.outra).n).toLowerCase().includes(n))&&(e==="all"||(e==="rega"?t.days<=0:e==="fav"?t.fav:t.shelf===e))).sort((t,s)=>s.fav-t.fav||t.n.localeCompare(s.n))},CE=n=>`<article class="pc"><button class="pcb" data-a="open" data-id="${n.id}">${Fn(n,"sq")}<div class="name">${q(n.n)}${n.fav?` <span class="fv">${N("heart")}</span>`:""}</div><div class="sub sm">${q(fn(n))} · ${No(n.days)}</div></button>${n.days<=0?`<button class="qw" data-a="water" data-id="${n.id}" aria-label="Marcar ${q(n.n)} como regada" title="Marcar regada">${N("drop")}</button>`:""}</article>`,ef=()=>{bt();const n=Zd();return n.length?n.map(CE).join(""):`<div class="none">${N("search")}<b>${m.plants.length?"Nenhuma planta encontrada":"Ainda não tens plantas"}</b>${m.plants.length?'<button class="btn soft sm" data-a="clear">Limpar filtros</button>':Mo}</div>`};function kE(){if(m.plant){const t=Fe(m.plant);if(t)return VE(t);m.plant=null}bt();const n=m.plants.filter(t=>t.days<=0).length,e=[["all","Todas"],["rega","Regar hoje"],["fav","Favoritas"]].concat(m.shelves.map(t=>[t.id,t.n]));return Ks()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>Plantas</h1><p class="sub" id="pcount">${m.plants.length} plantas · ${n} a precisar de rega</p></div>${Mo}</div><label class="search">${N("search")}<input id="psearch" type="search" placeholder="Procurar planta, espécie ou espaço…" value="${q(m.q||"")}" autocomplete="off" aria-label="Procurar plantas"></label><div class="chips">${e.map(t=>`<button data-a="fil" data-v="${t[0]}" aria-pressed="${(m.f||"all")===t[0]}">${q(t[1])}</button>`).join("")}</div><div class="grid" id="pgrid">${ef()}</div>`}const DE=[["all","Tudo"],["water","Regas"],["fert","Fertilização"],["other","Outros"]];function VE(n){bt();const e=fe[n.sp]||fe.outra,t=e.care,s=m.ptab||"resumo",r=n.days<0,i=(p,v,_)=>`<div class="it"><span class="circ">${N(p)}</span><span class="grow"><div class="sub sm">${v}</div><div>${_}</div></span></div>`,o=p=>`<ul class="ul">${p.map(v=>`<li>${q(v)}</li>`).join("")}</ul>`,l=p=>p.map(v=>`<div class="it"><span class="circ">${N(Hd[v.k]||"bm")}</span><span class="grow"><div class="name" style="font-size:16px">${q(v.t)}</div><div class="sub sm">${q(v.d)}</div></span><span class="chip">${du(v.ts)}</span><button class="ib sm-ib" data-a="hdel" data-pid="${n.id}" data-id="${v.id}" aria-label="Apagar registo">${N("trash")}</button></div>`).join("")||'<div class="empty">Sem registos.</div>',u=n.tasks.filter(p=>!p.done);let d="";if(s==="resumo")d=`<div class="sec" style="margin-top:20px"><h2>Leituras manuais</h2><button class="lbl" data-a="read-edit" data-id="${n.id}">Atualizar</button></div>
 <p class="sub sm" style="margin:-4px 0 12px">Sem sensores ligados: estes valores são os que registas${n.readAt?" (atualizado "+du(n.readAt).toLowerCase()+")":""}.</p>
 <div class="m"><div class="card"><small>Humidade do ar</small><b>${n.hum!=null?n.hum+"%":"—"}</b><div class="bar"><i style="width:${n.hum||0}%"></i></div><span>Ideal ${t.hum}</span></div><div class="card"><small>Temperatura</small><b>${n.temp!=null?n.temp+"°C":"—"}</b><div class="bar"><i style="width:${n.temp!=null?Math.min(100,n.temp*3):0}%"></i></div><span>Ideal ${t.temp}</span></div><div class="card"><small>Solo</small><b>${n.soil!=null?n.soil+"%":"—"}</b><div class="bar"><i style="width:${n.soil||0}%"></i></div><span>${n.soil==null?"Sem leitura":n.soil<30?"Seco":n.soil>80?"Encharcado":"Humidade ok"}</span></div><div class="card"><small>Última rega</small><b>${n.days<=n.freq?Ls(n.last,oe())+" d":"—"}</b><div class="bar"><i style="width:${mu(n)}%"></i></div><span>${ca(n.last)}</span></div></div>
 <div class="sec"><h2>Próximas ações</h2></div><div class="card list">${i("drop","Próxima rega",(r?"Atrasada "+-n.days+(n.days===-1?" dia":" dias"):n.days===0?"Hoje":"Em "+n.days+(n.days===1?" dia":" dias"))+" · a cada "+n.freq+" dias")}${n.lastFert?i("flask","Fertilização","Última há "+Ls(n.lastFert,oe())+" dias · sugerida a cada 14 dias"):""}${n.note?i("bm","Notas",q(n.note)):""}</div>
 ${u.length?`<div class="sec"><h2>Tarefas</h2></div><div class="card list">${u.map(p=>`<div class="it"><span class="circ ct">${N("ok")}</span><span class="grow">${q(p.t)}</span><button class="btn sm soft" data-a="task-done" data-pid="${n.id}" data-id="${p.id}">Feito</button></div>`).join("")}</div>`:""}
 <button class="btn w" data-a="log-open" data-pid="${n.id}">${N("plus")}Registar cuidado</button>`;else if(s==="rega")d=`<div class="sec" style="margin-top:20px"><h2>Plano de rega</h2></div><div class="card list">${i("clock","Frequência","A cada "+n.freq+' dias <span class="sub sm">(recomendado: '+t.freq.replace("A cada ","").toLowerCase()+")</span>")}${i("drop","Quantidade",dn(n)+" por rega")}${i("flask","Tipo de água",t.agua)}${i("ok","Quando regar",t.teste)}</div>
 <div class="sec"><h2>Como regar</h2></div><div class="card"><ol class="steps">${t.steps.map(p=>`<li>${p}</li>`).join("")}</ol></div>
 <div class="two"><div class="card"><div class="lbl">Sinais de sede</div>${o(t.sede)}</div><div class="card"><div class="lbl">Sinais de excesso</div>${o(t.exc)}</div></div>`;else if(s==="cuidados")d=`<div class="sec" style="margin-top:20px"><h2>Cuidados</h2><span class="sub sm">Indicações gerais da espécie</span></div><div class="card list">${i("sun","Luz",t.luz)}${i("th","Temperatura",t.temp)}${i("drop","Humidade do ar",t.hum)}${i("plant","Substrato",t.subs)}${i("flask","Fertilização",t.fert+(n.lastFert?'<br><span class="sub sm">Última: '+ca(n.lastFert)+"</span>":""))}${n.lastRepot?i("plant","Último transplante",ca(n.lastRepot)):""}${i("info","Toxicidade",t.tox)}</div>
 <div class="sec"><h2>Dicas</h2></div><div class="card">${o(t.dicas)}</div><div class="sec"><h2>Problemas comuns</h2></div><div class="card">${o(t.probs)}</div>`;else{const p=m.hf||"all",v=n.h.filter(_=>p==="all"||(p==="other"?_.k!=="water"&&_.k!=="fert":_.k===p));d=`<div class="sec" style="margin-top:20px"><h2>Histórico</h2><span class="sub sm">${v.length} de ${n.h.length} registos</span></div><div class="chips" style="padding-top:0">${DE.map(_=>`<button data-a="hf" data-v="${_[0]}" aria-pressed="${p===_[0]}">${_[1]}</button>`).join("")}</div><div class="card list">${l(v)}</div><button class="btn w" data-a="log-open" data-pid="${n.id}">${N("plus")}Registar cuidado</button>`}return`<div class="top"><button class="ib" data-a="back" aria-label="Voltar">${N("back")}</button><div class="name" style="font-size:17px;text-align:center">${q(n.n)}</div><div class="row" style="gap:2px"><button class="ib" data-a="plant-edit" data-id="${n.id}" aria-label="Editar planta">${N("edit")}</button><button class="ib fav ${n.fav?"on":""} ${m.pop?"pop":""}" data-a="fav" data-id="${n.id}" aria-label="Favorita" aria-pressed="${!!n.fav}" style="color:${n.fav?"var(--pr)":"var(--mu)"}">${N("heart")}</button></div></div>
 <div class="dgrid"><div class="dl">${Fn(n,"hero")}<div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="photo" data-src="cam" data-for="${n.id}">${N("cam")}Tirar foto</button><button class="btn ghost grow sm" data-a="photo" data-for="${n.id}">${N("img")}Galeria</button></div>
 <div class="card water"><div class="row"><span class="circ ct">${N("drop")}</span><div class="grow"><div class="sub sm">Próxima rega</div><div class="name big" style="margin:0">${r?"Atrasada "+-n.days+" d":n.days===0?"Hoje":"Em "+n.days+" dias"}</div></div><button class="btn sm water" data-a="water" data-id="${n.id}">Regada</button></div><div class="bar" style="margin-top:14px"><i style="width:${mu(n)}%"></i></div><div class="sub sm" style="margin-top:8px">${q(fn(n))} · ${dn(n)} a cada ${n.freq} dias</div></div></div>
 <div class="dr"><div class="seg tabs">${[["resumo","Resumo"],["rega","Rega"],["cuidados","Cuidados"],["hist","Histórico"]].map(p=>`<button data-a="ptab" data-v="${p[0]}" aria-pressed="${s===p[0]}">${p[1]}</button>`).join("")}</div><div class="tb ${m.swap?"swap":""}">${d}</div></div></div>`}function NE(){const n=m.sessionUser||{name:"",email:""};return Ks("Perfil")+`<div class="avw"><button class="avatar" data-a="avatar" aria-label="Alterar foto de perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${Co()}</span>`}<i>${N("cam")}</i></button><div class="name big" style="margin:10px 0 0">${q(n.name)}</div><div class="sub">${q(n.email)}</div></div>
 <div class="card"><div class="stats"><div><b class="cnt" data-n="${m.plants.length}">${m.plants.length}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="pgrid"><div>
 <div class="sec"><h2>Dados pessoais</h2></div><div class="card form"><label class="field"><span>Nome</span><input id="pf-name" value="${q(n.name)}" autocomplete="name"></label><label class="field"><span>E-mail</span><input id="pf-email" type="email" value="${q(n.email)}" autocomplete="email"></label><button class="btn w" data-a="save-profile">${N("ok")}Guardar alterações</button></div>
 <div class="sec"><h2>Segurança</h2></div><div class="card form">${Xr("pf-old","Palavra-passe atual","••••••••","current-password")}${Xr("pf-new","Nova palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn soft w" data-a="save-pw">${N("lock")}Alterar palavra-passe</button></div>
 <div class="sec"><h2>Backup dos dados</h2></div><div class="card form"><p class="sub sm">Os dados ficam neste browser, ligados a esta conta. Exporta um backup regularmente: se limparem os dados do browser, perdes tudo.</p><button class="btn soft w" data-a="export-json">${N("bm")}Exportar backup (JSON)</button><div class="two"><button class="btn ghost" data-a="export-csv">Plantas (CSV)</button><button class="btn ghost" data-a="export-hist">Histórico (CSV)</button></div><button class="btn ghost w" data-a="import-pick">${N("plus")}Importar backup…</button></div>
 </div><div>
 <div class="sec"><h2>Aparência</h2></div><div class="card"><div class="seg" style="margin:0">${[["auto","Sistema"],["light","Claro"],["dark","Escuro"]].map(e=>`<button data-a="theme" data-v="${e[0]}" aria-pressed="${m.theme===e[0]}">${e[1]}</button>`).join("")}</div></div>
 <div class="sec"><h2>Notificações</h2></div><div class="card list"><div class="it"><span class="circ">${N("drop")}</span><span class="grow"><div class="name" style="font-size:16px">Lembretes de rega</div><div class="sub sm">Avisos do browser sobre regas e tarefas. Só funcionam com a app aberta.</div></span>${pu("remind",m.remind,"Lembretes de rega")}</div><div class="it"><span class="circ">${N("bulb")}</span><span class="grow"><div class="name" style="font-size:16px">Dica do dia</div><div class="sub sm">Mostrada no ecrã inicial</div></span>${pu("tips",m.tips,"Dica do dia")}</div></div>
 <div class="sec"><h2>Sessão</h2></div><button class="btn ghost w" data-a="logout">${N("out")}Terminar sessão</button><button class="btn danger w" data-a="delete-acc" style="margin-top:10px">${N("trash")}Eliminar conta</button>
 </div></div>`}const tf=(n,e)=>(n=(n||"").toLowerCase().trim(),Z.map(s=>{const r=Object.keys(fe).filter(i=>fe[i].cat===s&&(!n||fe[i].n.toLowerCase().includes(n))).sort((i,o)=>fe[i].n.localeCompare(fe[o].n));return r.length?`<optgroup label="${s}">${r.map(i=>`<option value="${i}" ${i===e?"selected":""}>${fe[i].n}</option>`).join("")}</optgroup>`:""}).join("")||"<option disabled>Sem resultados</option>"),Tn=n=>`<div class="mwrap"><div class="mback" data-a="mx"></div><div class="msheet" role="dialog" aria-modal="true">${n}</div></div>`,In=n=>`<div class="row sp" style="margin-bottom:6px"><div class="name big" style="margin:0">${n}</div><button class="ib" data-a="mx" aria-label="Fechar">${N("x")}</button></div>`;function ME(){const n=m.m;if(!n)return"";if(n.k==="dlg")return Tn(`${In(q(n.title||"Confirmar"))}<p class="sub" style="margin:8px 0 18px">${q(n.msg)}</p><div class="row" style="gap:10px"><button class="btn ghost grow" data-a="mx">Cancelar</button><button class="btn danger grow" data-a="dlg-ok">${q(n.ok||"Confirmar")}</button></div>`);if(n.k==="plant"){const e=n.id?Fe(n.id):null,t=e?e.sp:"monstera",s=fe[t];return Tn(`${In(e?"Editar planta":"Nova planta")}<div class="form" style="margin-top:12px">
  <div class="field"><span>Espécie / ficha de cuidados</span><input id="f-q" class="fld" type="search" placeholder="Procurar espécie (ex.: monstera, cacto, manjericão)…" autocomplete="off"><select id="f-sp" class="fld spl" size="5" aria-label="Espécie">${tf("",t)}</select></div>
  <label class="field"><span>Nome</span><input id="f-n" class="fld" maxlength="40" value="${q(e?e.n:s.n)}"></label>
  <label class="field"><span>Espaço</span><select id="f-sh" class="fld">${m.shelves.map(r=>`<option value="${r.id}" ${(e?e.shelf:n.shelf||m.shelves[0].id)===r.id?"selected":""}>${q(r.n)}</option>`).join("")}</select></label>
  <div class="two"><label class="field"><span>Água por rega (ml)</span><input id="f-ml" class="fld" type="number" min="0" max="2000" value="${e?e.ml:s.ml}"></label><label class="field"><span>Frequência (dias)</span><input id="f-fr" class="fld" type="number" min="1" max="90" value="${e?e.freq:s.freq}"></label></div>
  <p class="sub sm" style="margin-top:-4px">0 ml = borrifar. A próxima rega é calculada a partir da última rega e desta frequência.</p>
  ${e?"":`<label class="field"><span>Última rega</span><input id="f-last" class="fld" type="date" max="${oe()}" value="${oe()}"></label>`}
  <label class="field"><span>Notas</span><input id="f-note" class="fld" maxlength="120" value="${q(e&&e.note||"")}" placeholder="Ex.: perto da janela, substrato novo…"></label>
  <button class="btn w" data-a="plant-save" data-id="${e?e.id:""}">${N("ok")}${e?"Guardar alterações":"Adicionar planta"}</button>${e?`<button class="btn danger w" data-a="plant-del" data-id="${e.id}">${N("trash")}Apagar planta</button>`:""}</div>`)}if(n.k==="shelf"){const e=n.id?m.shelves.find(t=>t.id===n.id):null;return Tn(`${In(e?"Editar espaço":"Novo espaço")}<div class="form" style="margin-top:12px">
  <label class="field"><span>Nome</span><input id="s-n" class="fld" maxlength="40" value="${q(e?e.n:"")}" placeholder="Ex.: Varanda, Estufa, Sala…"></label>
  <label class="field"><span>Tipo</span><select id="s-t" class="fld">${Object.keys(Zr).map(t=>`<option value="${t}" ${(e?e.type:"sala")===t?"selected":""}>${Zr[t][1]}</option>`).join("")}</select></label>
  <label class="field"><span>Descrição</span><input id="s-d" class="fld" maxlength="80" value="${q(e?e.d:"")}" placeholder="Opcional"></label>
  <button class="btn w" data-a="shelf-save" data-id="${e?e.id:""}">${N("ok")}${e?"Guardar alterações":"Criar espaço"}</button>${e?`<button class="btn danger w" data-a="shelf-del" data-id="${e.id}">${N("trash")}Apagar espaço</button>`:""}</div>`)}if(n.k==="log"){const e=Fe(n.pid);return e?Tn(`${In("Registar cuidado")}<p class="sub sm">${q(e.n)}</p><div class="tiles">${ko.map(t=>`<button class="tl" data-a="pick" data-v="${t[0]}" aria-pressed="${(n.t||"water")===t[0]}">${N(Hd[t[0]])}${t[1]}</button>`).join("")}</div><div class="form"><label class="field"><span>Data</span><input id="lg-d" class="fld" type="date" max="${oe()}" value="${oe()}"></label><label class="field"><span>Nota (opcional)</span><input id="lg-n" class="fld" maxlength="80" placeholder="Ex.: adubo líquido, vaso novo…"></label><p class="sub sm" style="margin-top:-4px">Rega e fertilização atualizam o calendário.</p><button class="btn w" data-a="log-save" data-id="${e.id}">${N("ok")}Guardar registo</button></div>`):""}if(n.k==="read"){const e=Fe(n.pid);if(!e)return"";const t=s=>s??"";return Tn(`${In("Atualizar leituras")}<p class="sub sm">${q(e.n)} · valores introduzidos por ti (sem sensores). Deixa vazio para limpar.</p><div class="form" style="margin-top:12px"><div class="two"><label class="field"><span>Humidade do ar (%)</span><input id="r-h" class="fld" type="number" min="0" max="100" value="${t(e.hum)}"></label><label class="field"><span>Temperatura (°C)</span><input id="r-t" class="fld" type="number" min="-10" max="60" step="0.5" value="${t(e.temp)}"></label></div><label class="field"><span>Humidade do solo (%)</span><input id="r-s" class="fld" type="number" min="0" max="100" value="${t(e.soil)}"></label><button class="btn w" data-a="read-save" data-id="${e.id}">${N("ok")}Guardar leituras</button></div>`)}if(n.k==="alerts"){const e=Vo();return Tn(`${In("Alertas")}${e.length?`<div class="alist">${e.map(t=>`<div class="al"><span class="circ ${t.k==="over"?"warnc":"ct"}">${N(t.k==="task"?"ok":t.k==="fert"?"flask":"drop")}</span><span class="grow"><button class="aln" data-a="open" data-id="${t.p.id}">${q(t.p.n)}</button><div class="sub sm">${q(t.t)}</div></span>${t.k==="task"?`<button class="btn sm soft" data-a="task-done" data-pid="${t.p.id}" data-id="${t.id}">Feito</button>`:t.k==="fert"?`<button class="btn sm soft" data-a="log-open" data-pid="${t.p.id}" data-t="fert">Registar</button>`:`<button class="btn sm water" data-a="water" data-id="${t.p.id}">Regada</button>`}</div>`).join("")}</div>`:`<div class="empty"><span class="circ ct">${N("ok")}</span><b>Sem alertas</b><span>Está tudo em dia.</span></div>`}<p class="sub sm" style="margin-top:14px">${m.remind?"Avisos do browser ativos (só com a app aberta).":"Lembretes desativados no Perfil."}</p>`)}return""}function gu(n,e){const t=m.waters,s=m.streak,r=m.lastDay,i=[];e&&_E(e),n.forEach(l=>{Si(l,"water","Rega ("+dn(l)+")","Marcada na app"),i.push([l,l.h[0].id]),m.waters++});const o=oe();m.lastDay!==o&&(m.streak++,m.lastDay=o),bt(),m.plants.every(l=>l.days>0)&&sw(),G(n.length>1?n.length+" plantas regadas ✓":n[0].n+" regada ✓",()=>{i.forEach(([l,u])=>{l.h=l.h.filter(d=>d.id!==u),bi(l)}),m.waters=t,m.streak=s,m.lastDay=r})}function OE(n){const e=W("#f-n").value.trim(),t=W("#f-sp").value||m.m&&m.m.sp||"outra",s=W("#f-sh").value,r=Math.round(+W("#f-ml").value),i=Math.round(+W("#f-fr").value),o=W("#f-note").value.trim();if(!e)return G("Dá um nome à planta"),!1;if(!(i>=1&&i<=90))return G("A frequência deve estar entre 1 e 90 dias"),!1;if(!(r>=0&&r<=2e3))return G("A água deve estar entre 0 e 2000 ml"),!1;if(n)Object.assign(Fe(n),{n:e,sp:t,shelf:s,ml:r,freq:i,note:o});else{let l=W("#f-last")&&W("#f-last").value||oe();l>oe()&&(l=oe());const u=m.plants.reduce((p,v)=>Math.max(p,+v.id||0),0)+1,d={id:u,n:e,sp:t,shelf:s,ml:r,freq:i,last0:l,note:o,fav:!1,h:[],tasks:[]};m.plants.push(d),Si(d,"note","Planta adicionada","Ficha: "+fe[t].n),m.plant=u,m.tab="plantas",m.ptab="resumo",Ge=!0}return m.m=null,G(n?"Planta atualizada ✓":"Planta adicionada ✓"),!0}function LE(n){const e=W("#s-n").value.trim(),t=W("#s-t").value,s=W("#s-d").value.trim();return e?(n?Object.assign(m.shelves.find(r=>r.id===n),{n:e,type:t,d:s}):m.shelves.push({id:"s"+Date.now().toString(36),n:e,type:t,d:s}),m.m=null,G(n?"Espaço atualizado ✓":"Espaço criado ✓"),!0):(G("Dá um nome ao espaço"),!1)}function xE(n){const e=Fe(n),t=m.m.t||"water",s=W("#lg-d").value||oe(),r=W("#lg-n").value.trim();if(s>oe())return G("A data não pode ser futura"),!1;const i=(ko.find(o=>o[0]===t)||[])[1]||"Registo";return Si(e,t,t==="water"?"Rega ("+dn(e)+")":i,r||(t==="water"?"Registada manualmente":""),EE(s)),t==="water"&&m.waters++,m.m=null,G("Cuidado registado ✓"),!0}function $E(n){const e=Fe(n),t=o=>{const l=W(o).value.trim();return l===""?null:+l},s=t("#r-h"),r=t("#r-t"),i=t("#r-s");return s!=null&&!(s>=0&&s<=100)||i!=null&&!(i>=0&&i<=100)||r!=null&&!(r>=-10&&r<=60)?(G("Há valores fora do intervalo"),!1):(e.hum=s,e.temp=r,e.soil=i,e.readAt=Date.now(),m.m=null,G("Leituras atualizadas ✓"),!0)}function FE(){const n=m.m;if(!(!n||n.k!=="dlg")){if(m.m=null,n.act==="del-plant"){const e=m.plants.findIndex(t=>String(t.id)===String(n.arg));e>=0&&(delete m.photos[m.plants[e].id],m.plants.splice(e,1),m.plant=null,G("Planta apagada"))}else if(n.act==="del-shelf")m.shelves=m.shelves.filter(e=>e.id!==n.arg),G("Espaço apagado");else if(n.act==="del-hist"){const[e,t]=n.arg.split("|"),s=Fe(e);s&&(s.h=s.h.filter(r=>r.id!==t),bi(s),G("Registo apagado"))}else if(n.act==="del-acc"){XE();return}else if(n.act==="import"&&vs){const e=tn();Wn.forEach(t=>{m[t]=vs[t]!==void 0?vs[t]:e[t]}),ti(),vs=null,G("Backup importado ✓")}}}function Oo(n,e,t){const s=new Blob([e],{type:t}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1500)}const UE=n=>'"'+String(n??"").replace(/"/g,'""')+'"',nf=n=>"\uFEFF"+n.map(e=>e.map(UE).join(";")).join(`\r
`);function jE(){const n={};Wn.forEach(e=>n[e]=m[e]),Oo("floracabinet-backup-"+oe()+".json",JSON.stringify({app:"FloraCabinet",v:2,exported:new Date().toISOString(),user:m.sessionUser&&m.sessionUser.email,data:n},null,1),"application/json"),G("Backup exportado ✓")}function zE(){bt(),Oo("plantas-"+oe()+".csv",nf([["nome","espécie","espaço","água_ml","frequência_dias","última_rega","próxima_rega","favorita","notas"]].concat(m.plants.map(n=>[n.n,(fe[n.sp]||fe.outra).n,fn(n),n.ml,n.freq,n.last,pt(n.last,n.freq),n.fav?"sim":"não",n.note||""]))),"text/csv"),G("Plantas exportadas ✓")}function BE(){const n=[["planta","data","tipo","título","descrição"]];m.plants.forEach(e=>e.h.forEach(t=>n.push([e.n,it(new Date(t.ts)),t.k==="diag"?"Diagnóstico":(ko.find(s=>s[0]===t.k)||[0,t.k])[1],t.t,t.d]))),Oo("historico-"+oe()+".csv",nf(n),"text/csv"),G("Histórico exportado ✓")}const Gn=document.createElement("input");Gn.type="file";Gn.accept=".json,application/json";Gn.hidden=!0;document.body.appendChild(Gn);Gn.addEventListener("change",n=>{const e=n.target.files[0];if(!e)return;const t=new FileReader;t.onload=()=>{try{const s=JSON.parse(t.result),r=s.data||s;if(!r||!Array.isArray(r.plants))throw 0;vs=r,m.m={k:"dlg",title:"Importar backup",msg:"Substituir os dados atuais por este backup ("+r.plants.length+" plantas)?",ok:"Importar",act:"import"},Ue()}catch{G("Ficheiro de backup inválido")}},t.readAsText(e),n.target.value=""});async function qE(n){gt=!1;const e=un(n.email);W("#app").textContent="A carregar os teus dados…",bE(e),m.loggedIn=!0,m.sessionUser={name:n.displayName||e.split("@")[0],email:e};try{const t=await lE(wi(Ii,"users",n.uid));t.exists()&&AE(t.data().state||{}),gt=!0}catch(t){je("Não foi possível carregar os dados do Firestore. Foram mantidos os dados deste dispositivo.",t)}m.tab="home",m.plant=null,m.m=null,m.authView="login",Ge=!0,Ue(),Ri()}async function HE(){const n=un(W("#login-email").value),e=W("#login-password").value;try{await Ag(De,n,e)}catch(t){je("Não foi possível iniciar sessão.",t)}}async function WE(){const n=W("#signup-name").value.trim(),e=un(W("#signup-email").value),t=W("#signup-password").value;if(!n||!/^\S+@\S+\.\S+$/.test(e)||t.length<6){G("Preenche tudo (palavra-passe com 6+ caracteres)");return}let s;try{s=await bg(De,e,t)}catch(r){je("Não foi possível criar a conta.",r);return}try{await nh(s.user,{displayName:n})}catch(r){je("A conta foi criada, mas não foi possível guardar o nome do perfil.",r);return}De.currentUser&&De.currentUser.uid===s.user.uid&&m.loggedIn&&(m.sessionUser.name=n,Ue()),G("Conta criada com sucesso")}const Lo=new ht;Lo.setCustomParameters({prompt:"select_account"});const sf=n=>!!n&&n.providerData.some(e=>e.providerId==="google.com")&&!n.providerData.some(e=>e.providerId==="password");async function GE(){try{await Zg(De,Lo)}catch(n){if(n&&(n.code==="auth/popup-closed-by-user"||n.code==="auth/cancelled-popup-request"))return;je("Não foi possível entrar com a Google.",n)}}async function KE(){const n=un(W("#recover-email").value);if(!n){G("Indica o e-mail");return}try{await Ig(De,n),G("Link de recuperação enviado para "+n),m.authView="login",Ue()}catch(e){je("Não foi possível enviar o link de recuperação.",e)}}async function QE(){const n=De.currentUser,e=W("#pf-old").value,t=W("#pf-new").value;if(!n){G("Inicia sessão novamente para alterar a palavra-passe.");return}if(sf(n)){G("Entraste com a Google: a palavra-passe é gerida na tua conta Google.");return}if(t.length<6){G("A nova palavra-passe precisa de 6+ caracteres");return}try{await eh(n,Gt.credential(n.email,e)),await Pg(n,t),W("#pf-old").value="",W("#pf-new").value="",G("Palavra-passe alterada ✓")}catch(s){je("Não foi possível alterar a palavra-passe.",s)}}async function JE(){const n=De.currentUser,e=W("#pf-name").value.trim(),t=un(W("#pf-email").value);if(!n||!e||!/^\S+@\S+\.\S+$/.test(t)){G("Nome e e-mail válidos, por favor");return}const s=un(m.sessionUser.email);try{if(await nh(n,{displayName:e}),t!==s&&await Rg(n,t),t!==s){const r={};Wn.forEach(i=>r[i]=m[i]),localStorage.setItem(hn(t),JSON.stringify(r)),localStorage.removeItem(hn(s))}m.sessionUser={name:e,email:t},G("Perfil atualizado ✓"),Ue()}catch(r){je("Não foi possível atualizar o perfil.",r)}}async function YE(){si();try{gt&&De.currentUser&&await Ud(wi(Ii,"users",De.currentUser.uid),{state:Qd(),updatedAt:zd()}),await Vg(De)}catch(n){je("Não foi possível terminar sessão.",n)}}async function XE(){const n=De.currentUser,e=sf(n),t=e?null:prompt("Confirma a tua palavra-passe para eliminar a conta.");if(!n||!e&&!t){G("Eliminação cancelada");return}gt=!1,clearTimeout(ni);try{e?await e_(n,Lo):await eh(n,Gt.credential(n.email,t)),await uE(wi(Ii,"users",n.uid)),await Ng(n);try{localStorage.removeItem(hn(m.sessionUser.email))}catch(s){console.error("Não foi possível limpar os dados locais da conta.",s)}G("Conta eliminada")}catch(s){gt=!!De.currentUser,je("Não foi possível eliminar a conta.",s),gt&&Jd()}}function ZE(n,e){const t=oe(),s=it(new Date(n,e,1)),r=it(new Date(n,e+1,0)),i={},o=(l,u,d)=>{l<s||l>r||(i[l]=i[l]||[]).push({p:u,k:d})};return m.plants.forEach(l=>{const u=new Set(l.h.filter(v=>v.k==="water").map(v=>it(new Date(v.ts))));u.forEach(v=>o(v,l,"done"));const d=pt(l.last,l.freq);d<t&&o(d,l,"late");let p=d<t?t:d;for(p===t&&u.has(t)&&(p=pt(t,l.freq));p<=r;p=pt(p,l.freq))o(p,l,p===t?"today":"plan")}),i}function ew(){bt();const n=new Date,e=+m.calM||0,t=new Date(n.getFullYear(),n.getMonth()+e,1),s=t.getFullYear(),r=t.getMonth(),i=oe(),o=ZE(s,r),l=new Date(s,r+1,0).getDate(),u=(t.getDay()+6)%7,d=m.calD&&m.calD.slice(0,7)===it(t).slice(0,7)?m.calD:e===0?i:it(t),p=t.toLocaleDateString("pt-PT",{month:"long",year:"numeric"}),v=p.charAt(0).toUpperCase()+p.slice(1),_=Object.keys(o).filter(L=>o[L].some(j=>j.k!=="done")&&L>=i).length,R=[];for(let L=0;L<u;L++)R.push('<span class="cd pad"></span>');for(let L=1;L<=l;L++){const j=it(new Date(s,r,L)),z=o[j]||[],re=z.some(te=>te.k==="late")?"late":z.some(te=>te.k==="today")?"today":z.some(te=>te.k==="plan")?"plan":z.length?"done":"",Le=L+" de "+t.toLocaleDateString("pt-PT",{month:"long"})+(z.length?": "+z.length+(z.length===1?" rega":" regas"):"");R.push(`<button class="cd ${re}${j===i?" now":""}" data-a="cal-day" data-v="${j}" aria-pressed="${j===d}" aria-label="${Le}"><b>${L}</b>${z.length?`<i>${N("drop")}${z.length>1?z.length:""}</i>`:""}</button>`)}const k=o[d]||[],O=new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),V=L=>L.k==="done"?`<span class="chip">${N("ok")}Regada</span>`:L.k==="late"?'<span class="tag late">Atrasada</span>':L.k==="today"?`<button class="btn water sm" data-a="water" data-id="${L.p.id}">${N("drop")}Regar</button>`:'<span class="tag">Prevista</span>';return Ks("Calendário")+`<h1>Calendário de rega</h1><p class="sub">${m.plants.length?_+(_===1?" dia com rega":" dias com rega")+" por fazer neste mês.":"Adiciona plantas para veres aqui os dias de rega."}</p>
 <div class="cols cal-cols"><div class="card cal">
  <div class="row sp cal-h"><button class="ib sm-ib" data-a="cal-m" data-v="-1" aria-label="Mês anterior">${N("cl")}</button><h2>${v}</h2><button class="ib sm-ib" data-a="cal-m" data-v="1" aria-label="Mês seguinte">${N("cr")}</button></div>
  <div class="cal-g cal-w">${["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(L=>`<span>${L}</span>`).join("")}</div>
  <div class="cal-g">${R.join("")}</div>
  <div class="cal-k"><span><i class="k plan"></i>Prevista</span><span><i class="k today"></i>Hoje</span><span><i class="k late"></i>Atrasada</span><span><i class="k done"></i>Regada</span>${e?'<button class="inline-action" data-a="cal-m" data-v="0">Voltar a hoje</button>':""}</div>
 </div><div>
  <div class="sec" style="margin-top:0"><h2>${O.charAt(0).toUpperCase()+O.slice(1)}</h2>${k.length?`<span class="tag">${k.length} planta${k.length===1?"":"s"}</span>`:""}</div>
  <div class="card list">${k.map(L=>`<div class="it"><button class="row grow" data-a="open" data-id="${L.p.id}" data-tab="rega" style="gap:14px">${Fn(L.p,"thumb")}<span class="grow"><div class="name">${q(L.p.n)}</div><div class="sub sm">${q(fn(L.p))} · ${dn(L.p)}</div></span></button>${V(L)}</div>`).join("")||`<div class="empty"><span class="circ ct">${N("cal")}</span><b>Sem regas neste dia</b></div>`}</div>
 </div></div>`}const tw={home:Xd,armario:PE,plantas:kE,calendario:ew,perfil:NE},nw=[["home","home","Início"],["armario","box","Armário"],["plantas","plant","Plantas"],["calendario","cal","Calendário"],["perfil","user","Perfil"]];function sw(){const n=document.createElement("div");n.className="confetti";const e=["#2e6b4b","#7fd9a4","#f4c95d","#6cb7ff","#ff9f80"];n.innerHTML=Array.from({length:40},(t,s)=>`<i style="left:${Math.random()*100}%;background:${e[s%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720)}deg"></i>`).join(""),document.body.appendChild(n),setTimeout(()=>n.remove(),2500)}function rw(n,e){if(!n.appendChild||!n.getBoundingClientRect||e.clientX==null)return;const t=n.getBoundingClientRect(),s=document.createElement("span"),r=Math.max(t.width,t.height);s.className="rip",s.style.cssText=`width:${r}px;height:${r}px;left:${e.clientX-t.left-r/2}px;top:${e.clientY-t.top-r/2}px`,n.appendChild(s),setTimeout(()=>s.remove(),600)}function iw(){!document.querySelectorAll||typeof requestAnimationFrame>"u"||document.querySelectorAll(".cnt").forEach(n=>{const e=+n.dataset.n;if(!e)return;const t=performance.now(),s=r=>{const i=Math.min(1,(r-t)/800);n.textContent=Math.round(e*(1-Math.pow(1-i,3))),i<1&&requestAnimationFrame(s)};n.textContent="0",requestAnimationFrame(s)})}function aw(){W("#nav").innerHTML=`<div class="nbrand">${N("plant")}<span>FloraCabinet</span></div><div class="nlist"><i class="nind"></i>${nw.map(n=>`<button data-a="tab" data-v="${n[0]}">${N(n[1])}<span>${n[2]}</span></button>`).join("")}</div><button class="nuser" data-a="tab" data-v="perfil"><span class="av"></span><span class="nu"><b></b><small></small></span></button>`}function xo(){const n=W("#nav");if(!n||!n.querySelector)return;let e=null;n.querySelectorAll(".nlist>button").forEach(l=>{l.dataset.v===m.tab?(l.setAttribute("aria-current","page"),e=l):l.removeAttribute("aria-current")});const t=n.querySelector(".nind");e&&t&&e.offsetWidth&&(t.style.cssText=`width:${e.offsetWidth}px;height:${e.offsetHeight}px;transform:translate(${e.offsetLeft}px,${e.offsetTop}px)`);const s=m.sessionUser||{},r=n.querySelector(".nuser .av"),i=n.querySelector(".nu b"),o=n.querySelector(".nu small");r&&(r.innerHTML=m.avatar?`<img src="${m.avatar}" alt="">`:Co()),i&&(i.textContent=s.name||""),o&&(o.textContent=s.email||"")}function Ue(){SE();const n=W("#app"),e=Ge;if(n.className=e?"enter":"",document.body.classList.toggle("authed",!!m.loggedIn),!m.loggedIn){n.innerHTML=yE(),Ge=!1,si();return}bt(),n.innerHTML=(tw[m.tab]||Xd)()+ME(),m.pop=!1,m.swap=!1,xo(),Do(),e&&iw(),Ge=!1,si()}document.addEventListener("click",n=>{const e=n.target.closest("[data-a]");if(!e)return;const t=e.dataset.a,s=e.dataset.v,r=e.dataset.id,i=e.dataset.pid;t.startsWith("auth-")&&n.preventDefault();const o=n.target.closest(".btn,#nav button");if(o&&rw(o,n),t==="undo"){const l=ei;ei=null,W("#toast").classList.remove("on"),l&&l(),Ue();return}if(t==="eye"){const l=document.getElementById(e.dataset.t),u=l.type==="password";l.type=u?"text":"password",e.innerHTML=N(u?"eyeoff":"eye"),e.setAttribute("aria-label",u?"Esconder palavra-passe":"Mostrar palavra-passe");return}if(t==="theme-cycle"){m.theme=Yd()?"light":"dark",Ue();return}if(t==="auth-mode"){m.authView=s,Ge=!0,Ue();return}if(t==="auth-login"){HE();return}if(t==="auth-signup"){WE();return}if(t==="auth-google"){GE();return}if(t==="auth-recover"){KE();return}if(t==="logout"){YE();return}if(m.loggedIn){if(t==="tab")m.tab=s,m.plant=null,m.m=null,Ge=!0,scrollTo(0,0);else if(t==="water")gu([Fe(r)],e);else if(t==="water-all"){const l=m.plants.filter(u=>u.days<=0);l.length?gu(l,e):G("Todas as plantas estão em dia ✓")}else if(t==="open")m.tab="plantas",m.plant=+r,m.ptab=e.dataset.tab||"resumo",m.hf="all",m.m=null,Ge=!0,scrollTo(0,0);else if(t==="back")m.plant=null,Ge=!0;else if(t==="cal-m")m.calM=+s==0?0:(+m.calM||0)+ +s,m.calD=null;else if(t==="cal-day")m.calD=s;else if(t==="ptab")m.ptab=s,m.swap=!0;else if(t==="hf")m.hf=s;else if(t==="fav"){const l=Fe(r);l.fav=!l.fav,m.pop=l.fav}else if(t==="filter")m.tab="plantas",m.plant=null,m.f=s,m.q="",Ge=!0,scrollTo(0,0);else if(t==="fil")m.f=s;else if(t==="clear")m.f="all",m.q="";else if(t==="bell")m.m={k:"alerts"};else if(t==="mx")m.m=null;else if(t==="dlg-ok")FE();else if(t==="plant-new")m.shelves.length?m.m={k:"plant",shelf:e.dataset.shelf||"",sp:"monstera"}:(G("Cria primeiro um espaço para as plantas"),m.m={k:"shelf"});else if(t==="plant-edit")m.m={k:"plant",id:r,sp:(Fe(r)||{}).sp};else if(t==="plant-save"){if(!OE(r))return}else if(t==="plant-del"){const l=Fe(r);m.m={k:"dlg",title:"Apagar planta",msg:"Apagar «"+l.n+"» e todo o seu histórico? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-plant",arg:r}}else if(t==="shelf-new")m.m={k:"shelf"};else if(t==="shelf-edit")m.m={k:"shelf",id:r};else if(t==="shelf-save"){if(!LE(r))return}else if(t==="shelf-del"){const l=m.shelves.find(d=>d.id===r),u=m.plants.filter(d=>d.shelf===r).length;if(u){G("Move ou apaga primeiro as "+u+" planta"+(u>1?"s":"")+" deste espaço");return}m.m={k:"dlg",title:"Apagar espaço",msg:"Apagar o espaço «"+l.n+"»?",ok:"Apagar",act:"del-shelf",arg:r}}else if(t==="log-open")m.m={k:"log",pid:+i,t:e.dataset.t||"water"};else if(t==="pick"){m.m.t=s,document.querySelectorAll(".tl").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.v===s)));return}else if(t==="log-save"){if(!xE(r))return}else if(t==="read-edit")m.m={k:"read",pid:+r};else if(t==="read-save"){if(!$E(r))return}else if(t==="hdel")m.m={k:"dlg",title:"Apagar registo",msg:"Apagar este registo do histórico?",ok:"Apagar",act:"del-hist",arg:i+"|"+r};else if(t==="task-done"){const l=Fe(i),u=l&&l.tasks.find(d=>d.id===r);u&&(u.done=!0,Si(l,"note","Tarefa concluída",u.t),G("Tarefa concluída ✓"))}else if(t==="photo"){window._for=e.dataset.for,W(e.dataset.src==="cam"?"#cam":"#file").click();return}else if(t==="avatar"){window._for="avatar",W("#file").click();return}else if(t==="theme")m.theme=s;else if(t==="remind")m.remind=!m.remind,m.remind&&"Notification"in window&&(Notification.permission==="default"?Notification.requestPermission().then(l=>{G(l==="granted"?"Notificações do browser ativadas":"Sem permissão do browser: os alertas ficam só na app"),Ri()}):Notification.permission==="denied"&&G("Notificações bloqueadas no browser: os alertas ficam só na app"));else if(t==="tips")m.tips=!m.tips;else if(t==="save-profile"){JE();return}else if(t==="save-pw"){QE();return}else if(t==="export-json"){jE();return}else if(t==="export-csv"){zE();return}else if(t==="export-hist"){BE();return}else if(t==="import-pick"){Gn.click();return}else t==="delete-acc"&&(m.m={k:"dlg",title:"Eliminar conta",msg:"Eliminar a conta Firebase e os dados sincronizados? Exporta um backup antes, se precisares.",ok:"Eliminar",act:"del-acc"});Ue()}});document.addEventListener("submit",n=>{const e=n.target;if(!e||!e.matches(".auth-form"))return;n.preventDefault();const t=e.querySelector("button[data-a]");t&&t.click()});function rf(n){const e=n.target.files[0];if(!e)return;const t=window._for,s=new FileReader;s.onload=()=>{vE(s.result,t==="avatar"?256:900,r=>{t==="avatar"?(m.avatar=r,G("Foto de perfil atualizada")):(m.photos[+t]=r,G("Foto guardada")),Ue()})},s.readAsDataURL(e),n.target.value=""}W("#file").addEventListener("change",rf);W("#cam").addEventListener("change",rf);document.addEventListener("input",n=>{if(n.target.id==="f-q"){const e=W("#f-sp"),t=e.value||m.m&&m.m.sp||"";e.innerHTML=tf(n.target.value,t),!e.value&&e.options.length&&!e.options[0].disabled&&(e.selectedIndex=0,e.dispatchEvent(new Event("change",{bubbles:!0})))}if(n.target.id==="psearch"){m.q=n.target.value;const e=W("#pgrid");e&&(e.innerHTML=ef(),Do());const t=W("#pcount");t&&(t.textContent=Zd().length+" de "+m.plants.length+" plantas")}});document.addEventListener("change",n=>{const e=n.target;if(e.id==="f-sp"&&m.m&&m.m.k==="plant"&&(m.m.sp=e.value),e.id==="f-sp"&&m.m&&m.m.k==="plant"&&!m.m.id){const t=fe[e.value],s=W("#f-n");s&&(!s.value.trim()||Object.values(fe).some(r=>r.n===s.value))&&(s.value=t.n),W("#f-ml").value=t.ml,W("#f-fr").value=t.freq}});document.addEventListener("keydown",n=>{n.key==="Escape"&&m.m&&(m.m=null,Ue())});document.addEventListener("visibilitychange",()=>{document.hidden||(Ue(),Ri())});window.addEventListener("resize",xo);window.addEventListener("load",xo);setInterval(Ri,1800*1e3);aw();window.__fcReady=!0;Dg(De,n=>{if(n){qE(n).catch(e=>je("Não foi possível iniciar a sessão.",e));return}gt=!1,clearTimeout(ni),m.loggedIn=!1,m.sessionUser=null,m.authView="login",m.m=null,Ge=!0,Ue()},n=>je("Não foi possível verificar a sessão Firebase.",n));
