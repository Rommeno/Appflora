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
 */const em=()=>{};var Ic={};/**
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
 */const hh=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},tm=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=n[t++],o=n[t++],l=n[t++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},dh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const i=n[r],o=r+1<n.length,l=o?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,f=i>>2,g=(i&3)<<4|l>>4;let v=(l&15)<<2|d>>6,S=d&63;u||(S=64,o||(v=64)),s.push(t[f],t[g],t[v],t[S])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(hh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):tm(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const i=t[n.charAt(r++)],l=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const g=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||l==null||d==null||g==null)throw new nm;const v=i<<2|l>>4;if(s.push(v),d!==64){const S=l<<4&240|d>>2;if(s.push(S),g!==64){const P=d<<6&192|g;s.push(P)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class nm extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const sm=function(n){const e=hh(n);return dh.encodeByteArray(e,!0)},ti=function(n){return sm(n).replace(/\./g,"")},fh=function(n){try{return dh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function rm(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const im=()=>rm().__FIREBASE_DEFAULTS__,am=()=>{if(typeof process>"u"||typeof Ic>"u")return;const n=Ic.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},om=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&fh(n[1]);return e&&JSON.parse(e)},Pi=()=>{try{return em()||im()||am()||om()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ph=n=>{var e,t;return(t=(e=Pi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},lm=n=>{const e=ph(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},mh=()=>{var n;return(n=Pi())===null||n===void 0?void 0:n.config},gh=n=>{var e;return(e=Pi())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class cm{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function ss(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function vh(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function um(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[ti(JSON.stringify(t)),ti(JSON.stringify(o)),""].join(".")}const Us={};function hm(){const n={prod:[],emulator:[]};for(const e of Object.keys(Us))Us[e]?n.emulator.push(e):n.prod.push(e);return n}function dm(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let Ac=!1;function _h(n,e){if(typeof window>"u"||typeof document>"u"||!ss(window.location.host)||Us[n]===e||Us[n]||Ac)return;Us[n]=e;function t(v){return`__firebase__banner__${v}`}const s="__firebase__banner",i=hm().prod.length>0;function o(){const v=document.getElementById(s);v&&v.remove()}function l(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function u(v,S){v.setAttribute("width","24"),v.setAttribute("id",S),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function d(){const v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Ac=!0,o()},v}function f(v,S){v.setAttribute("id",S),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function g(){const v=dm(s),S=t("text"),P=document.getElementById(S)||document.createElement("span"),V=t("learnmore"),N=document.getElementById(V)||document.createElement("a"),F=t("preprendIcon"),H=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){const G=v.element;l(G),f(N,V);const ce=d();u(H,F),G.append(H,P,N,ce),document.body.appendChild(G)}i?(P.innerText="Preview backend disconnected.",H.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(H.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,P.innerText="Preview backend running in this workspace."),P.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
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
 */function Fe(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function fm(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Fe())}function pm(){var n;const e=(n=Pi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function mm(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function gm(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function vm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function _m(){const n=Fe();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ym(){return!pm()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function wm(){try{return typeof indexedDB=="object"}catch{return!1}}function Em(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const bm="FirebaseError";class Ct extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=bm,Object.setPrototypeOf(this,Ct.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,rr.prototype.create)}}class rr{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?Tm(i,s):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new Ct(r,l,s)}}function Tm(n,e){return n.replace(Im,(t,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const Im=/\{\$([^}]+)}/g;function Am(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function It(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const i=n[r],o=e[r];if(Sc(i)&&Sc(o)){if(!It(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function Sc(n){return n!==null&&typeof n=="object"}/**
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
 */function ir(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Ns(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Vs(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Sm(n,e){const t=new Rm(n,e);return t.subscribe.bind(t)}class Rm{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Pm(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Ca),r.error===void 0&&(r.error=Ca),r.complete===void 0&&(r.complete=Ca);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Pm(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ca(){}/**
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
 */function le(n){return n&&n._delegate?n._delegate:n}class vn{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const un="[DEFAULT]";/**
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
 */class Cm{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new cm;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Dm(e))try{this.getOrInitializeService({instanceIdentifier:un})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=un){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=un){return this.instances.has(e)}getOptions(e=un){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);s===l&&o.resolve(r)}return r}onInit(e,t){var s;const r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:km(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=un){return this.component?this.component.multipleInstances?e:un:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function km(n){return n===un?void 0:n}function Dm(n){return n.instantiationMode==="EAGER"}/**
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
 */class Nm{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Cm(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Y;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Y||(Y={}));const Vm={debug:Y.DEBUG,verbose:Y.VERBOSE,info:Y.INFO,warn:Y.WARN,error:Y.ERROR,silent:Y.SILENT},Mm=Y.INFO,Om={[Y.DEBUG]:"log",[Y.VERBOSE]:"log",[Y.INFO]:"info",[Y.WARN]:"warn",[Y.ERROR]:"error"},xm=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=Om[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class yo{constructor(e){this.name=e,this._logLevel=Mm,this._logHandler=xm,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Y))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Vm[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Y.DEBUG,...e),this._logHandler(this,Y.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Y.VERBOSE,...e),this._logHandler(this,Y.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Y.INFO,...e),this._logHandler(this,Y.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Y.WARN,...e),this._logHandler(this,Y.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Y.ERROR,...e),this._logHandler(this,Y.ERROR,...e)}}const Lm=(n,e)=>e.some(t=>n instanceof t);let Rc,Pc;function $m(){return Rc||(Rc=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Fm(){return Pc||(Pc=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const yh=new WeakMap,Ba=new WeakMap,wh=new WeakMap,ka=new WeakMap,wo=new WeakMap;function Um(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Bt(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&yh.set(t,n)}).catch(()=>{}),wo.set(e,n),e}function jm(n){if(Ba.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Ba.set(n,e)}let Ha={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ba.get(n);if(e==="objectStoreNames")return n.objectStoreNames||wh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Bt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function qm(n){Ha=n(Ha)}function zm(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Da(this),e,...t);return wh.set(s,e.sort?e.sort():[e]),Bt(s)}:Fm().includes(n)?function(...e){return n.apply(Da(this),e),Bt(yh.get(this))}:function(...e){return Bt(n.apply(Da(this),e))}}function Bm(n){return typeof n=="function"?zm(n):(n instanceof IDBTransaction&&jm(n),Lm(n,$m())?new Proxy(n,Ha):n)}function Bt(n){if(n instanceof IDBRequest)return Um(n);if(ka.has(n))return ka.get(n);const e=Bm(n);return e!==n&&(ka.set(n,e),wo.set(e,n)),e}const Da=n=>wo.get(n);function Hm(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(n,e),l=Bt(o);return s&&o.addEventListener("upgradeneeded",u=>{s(Bt(o.result),u.oldVersion,u.newVersion,Bt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const Gm=["get","getKey","getAll","getAllKeys","count"],Wm=["put","add","delete","clear"],Na=new Map;function Cc(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Na.get(e))return Na.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=Wm.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Gm.includes(t)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let d=u.store;return s&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),r&&u.done]))[0]};return Na.set(e,i),i}qm(n=>({...n,get:(e,t,s)=>Cc(e,t)||n.get(e,t,s),has:(e,t)=>!!Cc(e,t)||n.has(e,t)}));/**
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
 */class Km{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Qm(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function Qm(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Ga="@firebase/app",kc="0.13.2";/**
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
 */const At=new yo("@firebase/app"),Jm="@firebase/app-compat",Ym="@firebase/analytics-compat",Xm="@firebase/analytics",Zm="@firebase/app-check-compat",eg="@firebase/app-check",tg="@firebase/auth",ng="@firebase/auth-compat",sg="@firebase/database",rg="@firebase/data-connect",ig="@firebase/database-compat",ag="@firebase/functions",og="@firebase/functions-compat",lg="@firebase/installations",cg="@firebase/installations-compat",ug="@firebase/messaging",hg="@firebase/messaging-compat",dg="@firebase/performance",fg="@firebase/performance-compat",pg="@firebase/remote-config",mg="@firebase/remote-config-compat",gg="@firebase/storage",vg="@firebase/storage-compat",_g="@firebase/firestore",yg="@firebase/ai",wg="@firebase/firestore-compat",Eg="firebase",bg="11.10.0";/**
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
 */const Wa="[DEFAULT]",Tg={[Ga]:"fire-core",[Jm]:"fire-core-compat",[Xm]:"fire-analytics",[Ym]:"fire-analytics-compat",[eg]:"fire-app-check",[Zm]:"fire-app-check-compat",[tg]:"fire-auth",[ng]:"fire-auth-compat",[sg]:"fire-rtdb",[rg]:"fire-data-connect",[ig]:"fire-rtdb-compat",[ag]:"fire-fn",[og]:"fire-fn-compat",[lg]:"fire-iid",[cg]:"fire-iid-compat",[ug]:"fire-fcm",[hg]:"fire-fcm-compat",[dg]:"fire-perf",[fg]:"fire-perf-compat",[pg]:"fire-rc",[mg]:"fire-rc-compat",[gg]:"fire-gcs",[vg]:"fire-gcs-compat",[_g]:"fire-fst",[wg]:"fire-fst-compat",[yg]:"fire-vertex","fire-js":"fire-js",[Eg]:"fire-js-all"};/**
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
 */const ni=new Map,Ig=new Map,Ka=new Map;function Dc(n,e){try{n.container.addComponent(e)}catch(t){At.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Hn(n){const e=n.name;if(Ka.has(e))return At.debug(`There were multiple attempts to register component ${e}.`),!1;Ka.set(e,n);for(const t of ni.values())Dc(t,n);for(const t of Ig.values())Dc(t,n);return!0}function Eo(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function qe(n){return n==null?!1:n.settings!==void 0}/**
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
 */const Ag={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ht=new rr("app","Firebase",Ag);/**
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
 */class Sg{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new vn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ht.create("app-deleted",{appName:this._name})}}/**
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
 */const rs=bg;function Eh(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:Wa,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Ht.create("bad-app-name",{appName:String(r)});if(t||(t=mh()),!t)throw Ht.create("no-options");const i=ni.get(r);if(i){if(It(t,i.options)&&It(s,i.config))return i;throw Ht.create("duplicate-app",{appName:r})}const o=new Nm(r);for(const u of Ka.values())o.addComponent(u);const l=new Sg(t,s,o);return ni.set(r,l),l}function bh(n=Wa){const e=ni.get(n);if(!e&&n===Wa&&mh())return Eh();if(!e)throw Ht.create("no-app",{appName:n});return e}function Gt(n,e,t){var s;let r=(s=Tg[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${r}" with version "${e}":`];i&&l.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),At.warn(l.join(" "));return}Hn(new vn(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const Rg="firebase-heartbeat-database",Pg=1,Ks="firebase-heartbeat-store";let Va=null;function Th(){return Va||(Va=Hm(Rg,Pg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ks)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ht.create("idb-open",{originalErrorMessage:n.message})})),Va}async function Cg(n){try{const t=(await Th()).transaction(Ks),s=await t.objectStore(Ks).get(Ih(n));return await t.done,s}catch(e){if(e instanceof Ct)At.warn(e.message);else{const t=Ht.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});At.warn(t.message)}}}async function Nc(n,e){try{const s=(await Th()).transaction(Ks,"readwrite");await s.objectStore(Ks).put(e,Ih(n)),await s.done}catch(t){if(t instanceof Ct)At.warn(t.message);else{const s=Ht.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});At.warn(s.message)}}}function Ih(n){return`${n.name}!${n.options.appId}`}/**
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
 */const kg=1024,Dg=30;class Ng{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Mg(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Vc();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>Dg){const o=Og(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){At.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Vc(),{heartbeatsToSend:s,unsentEntries:r}=Vg(this._heartbeatsCache.heartbeats),i=ti(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return At.warn(t),""}}}function Vc(){return new Date().toISOString().substring(0,10)}function Vg(n,e=kg){const t=[];let s=n.slice();for(const r of n){const i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Mc(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Mc(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Mg{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return wm()?Em().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await Cg(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Nc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Nc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Mc(n){return ti(JSON.stringify({version:2,heartbeats:n})).length}function Og(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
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
 */function xg(n){Hn(new vn("platform-logger",e=>new Km(e),"PRIVATE")),Hn(new vn("heartbeat",e=>new Ng(e),"PRIVATE")),Gt(Ga,kc,n),Gt(Ga,kc,"esm2017"),Gt("fire-js","")}xg("");function bo(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function Qa(n){return this instanceof Qa?(this.v=n,this):new Qa(n)}function Ob(n,e,t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var s=t.apply(n,e||[]),r,i=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),l("next"),l("throw"),l("return",o),r[Symbol.asyncIterator]=function(){return this},r;function o(S){return function(P){return Promise.resolve(P).then(S,g)}}function l(S,P){s[S]&&(r[S]=function(V){return new Promise(function(N,F){i.push([S,V,N,F])>1||u(S,V)})},P&&(r[S]=P(r[S])))}function u(S,P){try{d(s[S](P))}catch(V){v(i[0][3],V)}}function d(S){S.value instanceof Qa?Promise.resolve(S.value.v).then(f,g):v(i[0][2],S)}function f(S){u("next",S)}function g(S){u("throw",S)}function v(S,P){S(P),i.shift(),i.length&&u(i[0][0],i[0][1])}}function Ah(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Lg=Ah,Sh=new rr("auth","Firebase",Ah());/**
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
 */const si=new yo("@firebase/auth");function $g(n,...e){si.logLevel<=Y.WARN&&si.warn(`Auth (${rs}): ${n}`,...e)}function Hr(n,...e){si.logLevel<=Y.ERROR&&si.error(`Auth (${rs}): ${n}`,...e)}/**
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
 */function Xe(n,...e){throw Io(n,...e)}function Ye(n,...e){return Io(n,...e)}function To(n,e,t){const s=Object.assign(Object.assign({},Lg()),{[e]:t});return new rr("auth","Firebase",s).create(e,{appName:n.name})}function ot(n){return To(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Rh(n,e,t){const s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&Xe(n,"argument-error"),To(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Io(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Sh.create(n,...e)}function q(n,e,...t){if(!n)throw Io(e,...t)}function yt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Hr(e),new Error(e)}function St(n,e){n||yt(e)}/**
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
 */function Ja(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Fg(){return Oc()==="http:"||Oc()==="https:"}function Oc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Ug(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Fg()||gm()||"connection"in navigator)?navigator.onLine:!0}function jg(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ar{constructor(e,t){this.shortDelay=e,this.longDelay=t,St(t>e,"Short delay should be less than long delay!"),this.isMobile=fm()||vm()}get(){return Ug()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Ao(n,e){St(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class Ph{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;yt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;yt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;yt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const qg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const zg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Bg=new ar(3e4,6e4);function kt(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function it(n,e,t,s,r={}){return Ch(n,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const l=ir(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:u},i);return mm()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&ss(n.emulatorConfig.host)&&(d.credentials="include"),Ph.fetch()(await kh(n,n.config.apiHost,t,l),d)})}async function Ch(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},qg),e);try{const r=new Gg(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw xr(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw xr(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw xr(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw xr(n,"user-disabled",o);const f=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw To(n,f,d);Xe(n,f)}}catch(r){if(r instanceof Ct)throw r;Xe(n,"network-request-failed",{message:String(r)})}}async function or(n,e,t,s,r={}){const i=await it(n,e,t,s,r);return"mfaPendingCredential"in i&&Xe(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function kh(n,e,t,s){const r=`${e}${t}?${s}`,i=n,o=i.config.emulator?Ao(n.config,r):`${n.config.apiScheme}://${r}`;return zg.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Hg(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Gg{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Ye(this.auth,"network-request-failed")),Bg.get())})}}function xr(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=Ye(n,e,s);return r.customData._tokenResponse=t,r}function xc(n){return n!==void 0&&n.enterprise!==void 0}class Wg{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Hg(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Kg(n,e){return it(n,"GET","/v2/recaptchaConfig",kt(n,e))}/**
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
 */async function Qg(n,e){return it(n,"POST","/v1/accounts:delete",e)}async function ri(n,e){return it(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function js(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Jg(n,e=!1){const t=le(n),s=await t.getIdToken(e),r=So(s);q(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:js(Ma(r.auth_time)),issuedAtTime:js(Ma(r.iat)),expirationTime:js(Ma(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Ma(n){return Number(n)*1e3}function So(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return Hr("JWT malformed, contained fewer than 3 sections"),null;try{const r=fh(t);return r?JSON.parse(r):(Hr("Failed to decode base64 JWT payload"),null)}catch(r){return Hr("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function Lc(n){const e=So(n);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function _n(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Ct&&Yg(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Yg({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Xg{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Ya{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=js(this.lastLoginAt),this.creationTime=js(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ii(n){var e;const t=n.auth,s=await n.getIdToken(),r=await _n(n,ri(t,{idToken:s}));q(r==null?void 0:r.users.length,t,"internal-error");const i=r.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Dh(i.providerUserInfo):[],l=ev(n.providerData,o),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(l!=null&&l.length),f=u?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new Ya(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function Zg(n){const e=le(n);await ii(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function ev(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Dh(n){return n.map(e=>{var{providerId:t}=e,s=bo(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function tv(n,e){const t=await Ch(n,{},async()=>{const s=ir({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,o=await kh(n,r,"/v1/token",`key=${i}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return n.emulatorConfig&&ss(n.emulatorConfig.host)&&(u.credentials="include"),Ph.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function nv(n,e){return it(n,"POST","/v2/accounts:revokeToken",kt(n,e))}/**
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
 */class Un{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Lc(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");const t=Lc(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:i}=await tv(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:i}=t,o=new Un;return s&&(q(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(q(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(q(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Un,this.toJSON())}_performRefresh(){return yt("not implemented")}}/**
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
 */function $t(n,e){q(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class et{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=bo(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Xg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ya(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await _n(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Jg(this,e)}reload(){return Zg(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new et(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await ii(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(qe(this.auth.app))return Promise.reject(ot(this.auth));const e=await this.getIdToken();return await _n(this,Qg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,o,l,u,d,f;const g=(s=t.displayName)!==null&&s!==void 0?s:void 0,v=(r=t.email)!==null&&r!==void 0?r:void 0,S=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,P=(o=t.photoURL)!==null&&o!==void 0?o:void 0,V=(l=t.tenantId)!==null&&l!==void 0?l:void 0,N=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,F=(d=t.createdAt)!==null&&d!==void 0?d:void 0,H=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:G,emailVerified:ce,isAnonymous:ze,providerData:ie,stsTokenManager:b}=t;q(G&&b,e,"internal-error");const _=Un.fromJSON(this.name,b);q(typeof G=="string",e,"internal-error"),$t(g,e.name),$t(v,e.name),q(typeof ce=="boolean",e,"internal-error"),q(typeof ze=="boolean",e,"internal-error"),$t(S,e.name),$t(P,e.name),$t(V,e.name),$t(N,e.name),$t(F,e.name),$t(H,e.name);const w=new et({uid:G,auth:e,email:v,emailVerified:ce,displayName:g,isAnonymous:ze,photoURL:P,phoneNumber:S,tenantId:V,stsTokenManager:_,createdAt:F,lastLoginAt:H});return ie&&Array.isArray(ie)&&(w.providerData=ie.map(E=>Object.assign({},E))),N&&(w._redirectEventId=N),w}static async _fromIdTokenResponse(e,t,s=!1){const r=new Un;r.updateFromServerResponse(t);const i=new et({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await ii(i),i}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];q(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?Dh(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(i!=null&&i.length),l=new Un;l.updateFromIdToken(s);const u=new et({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new Ya(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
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
 */const $c=new Map;function wt(n){St(n instanceof Function,"Expected a class definition");let e=$c.get(n);return e?(St(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,$c.set(n,e),e)}/**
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
 */class Nh{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Nh.type="NONE";const Fc=Nh;/**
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
 */function Gr(n,e,t){return`firebase:${n}:${e}:${t}`}class jn{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=Gr(this.userKey,r.apiKey,i),this.fullPersistenceKey=Gr("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ri(this.auth,{idToken:e}).catch(()=>{});return t?et._fromGetAccountInfoResponse(this.auth,t,e):null}return et._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new jn(wt(Fc),e,s);const r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=r[0]||wt(Fc);const o=Gr(s,e.config.apiKey,e.name);let l=null;for(const d of t)try{const f=await d._get(o);if(f){let g;if(typeof f=="string"){const v=await ri(e,{idToken:f}).catch(()=>{});if(!v)break;g=await et._fromGetAccountInfoResponse(e,v,f)}else g=et._fromJSON(e,f);d!==i&&(l=g),i=d;break}}catch{}const u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new jn(i,e,s):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new jn(i,e,s))}}/**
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
 */function Uc(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Vh(e))return"Firefox";if(e.includes("silk/"))return"Silk";if($h(e))return"Blackberry";if(Fh(e))return"Webos";if(Mh(e))return"Safari";if((e.includes("chrome/")||Oh(e))&&!e.includes("edge/"))return"Chrome";if(Lh(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Vh(n=Fe()){return/firefox\//i.test(n)}function Mh(n=Fe()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Oh(n=Fe()){return/crios\//i.test(n)}function xh(n=Fe()){return/iemobile/i.test(n)}function Lh(n=Fe()){return/android/i.test(n)}function $h(n=Fe()){return/blackberry/i.test(n)}function Fh(n=Fe()){return/webos/i.test(n)}function Ro(n=Fe()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function sv(n=Fe()){var e;return Ro(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function rv(){return _m()&&document.documentMode===10}function Uh(n=Fe()){return Ro(n)||Lh(n)||Fh(n)||$h(n)||/windows phone/i.test(n)||xh(n)}/**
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
 */function jh(n,e=[]){let t;switch(n){case"Browser":t=Uc(Fe());break;case"Worker":t=`${Uc(Fe())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${rs}/${s}`}/**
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
 */class iv{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function av(n,e={}){return it(n,"GET","/v2/passwordPolicy",kt(n,e))}/**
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
 */const ov=6;class lv{constructor(e){var t,s,r,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:ov,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class cv{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new jc(this),this.idTokenSubscription=new jc(this),this.beforeStateQueue=new iv(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Sh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=wt(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await jn.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await ri(this,{idToken:e}),s=await et._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(qe(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ii(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=jg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(qe(this.app))return Promise.reject(ot(this));const t=e?le(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return qe(this.app)?Promise.reject(ot(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return qe(this.app)?Promise.reject(ot(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(wt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await av(this),t=new lv(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new rr("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await nv(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&wt(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await jn.create(this,[wt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,r);return()=>{o=!0,u()}}else{const u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=jh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(qe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&$g(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function Dt(n){return le(n)}class jc{constructor(e){this.auth=e,this.observer=null,this.addObserver=Sm(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Ci={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function uv(n){Ci=n}function qh(n){return Ci.loadJS(n)}function hv(){return Ci.recaptchaEnterpriseScript}function dv(){return Ci.gapiScript}function fv(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class pv{constructor(){this.enterprise=new mv}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class mv{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const gv="recaptcha-enterprise",zh="NO_RECAPTCHA";class vv{constructor(e){this.type=gv,this.auth=Dt(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{Kg(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new Wg(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function r(i,o,l){const u=window.grecaptcha;xc(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(zh)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new pv().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{s(this.auth).then(l=>{if(!t&&xc(window.grecaptcha))r(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=hv();u.length!==0&&(u+=l),qh(u).then(()=>{r(l,i,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function qc(n,e,t,s=!1,r=!1){const i=new vv(n);let o;if(r)o=zh;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return s?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function ai(n,e,t,s,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await qc(n,e,t,t==="getOobCode");return s(n,o)}else return s(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await qc(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(o)})}/**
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
 */function _v(n,e){const t=Eo(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(It(i,e??{}))return r;Xe(r,"already-initialized")}return t.initialize({options:e})}function yv(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(wt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function wv(n,e,t){const s=Dt(n);q(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=Bh(e),{host:o,port:l}=Ev(e),u=l===null?"":`:${l}`,d={url:`${i}//${o}${u}/`},f=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){q(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),q(It(d,s.config.emulator)&&It(f,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=f,s.settings.appVerificationDisabledForTesting=!0,ss(o)?(vh(`${i}//${o}${u}`),_h("Auth",!0)):bv()}function Bh(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Ev(n){const e=Bh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:zc(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:zc(o)}}}function zc(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function bv(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Po{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return yt("not implemented")}_getIdTokenResponse(e){return yt("not implemented")}_linkToIdToken(e,t){return yt("not implemented")}_getReauthenticationResolver(e){return yt("not implemented")}}async function Tv(n,e){return it(n,"POST","/v1/accounts:update",e)}async function Iv(n,e){return it(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function Av(n,e){return or(n,"POST","/v1/accounts:signInWithPassword",kt(n,e))}async function Sv(n,e){return it(n,"POST","/v1/accounts:sendOobCode",kt(n,e))}async function Rv(n,e){return Sv(n,e)}/**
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
 */async function Pv(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",kt(n,e))}async function Cv(n,e){return or(n,"POST","/v1/accounts:signInWithEmailLink",kt(n,e))}/**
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
 */class Qs extends Po{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Qs(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new Qs(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ai(e,t,"signInWithPassword",Av);case"emailLink":return Pv(e,{email:this._email,oobCode:this._password});default:Xe(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ai(e,s,"signUpPassword",Iv);case"emailLink":return Cv(e,{idToken:t,email:this._email,oobCode:this._password});default:Xe(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function qn(n,e){return or(n,"POST","/v1/accounts:signInWithIdp",kt(n,e))}/**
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
 */const kv="http://localhost";class yn extends Po{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new yn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Xe("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=bo(t,["providerId","signInMethod"]);if(!s||!r)return null;const o=new yn(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return qn(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,qn(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,qn(e,t)}buildRequest(){const e={requestUri:kv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ir(t)}return e}}/**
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
 */function Dv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Nv(n){const e=Ns(Vs(n)).link,t=e?Ns(Vs(e)).deep_link_id:null,s=Ns(Vs(n)).deep_link_id;return(s?Ns(Vs(s)).link:null)||s||t||e||n}class Co{constructor(e){var t,s,r,i,o,l;const u=Ns(Vs(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(s=u.oobCode)!==null&&s!==void 0?s:null,g=Dv((r=u.mode)!==null&&r!==void 0?r:null);q(d&&f&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=f,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=Nv(e);try{return new Co(t)}catch{return null}}}/**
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
 */class nn{constructor(){this.providerId=nn.PROVIDER_ID}static credential(e,t){return Qs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=Co.parseLink(t);return q(s,"argument-error"),Qs._fromEmailAndCode(e,s.code,s.tenantId)}}nn.PROVIDER_ID="password";nn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";nn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class ki{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class lr extends ki{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Ft extends lr{constructor(){super("facebook.com")}static credential(e){return yn._fromParams({providerId:Ft.PROVIDER_ID,signInMethod:Ft.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ft.credentialFromTaggedObject(e)}static credentialFromError(e){return Ft.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ft.credential(e.oauthAccessToken)}catch{return null}}}Ft.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ft.PROVIDER_ID="facebook.com";/**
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
 */class _t extends lr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return yn._fromParams({providerId:_t.PROVIDER_ID,signInMethod:_t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return _t.credentialFromTaggedObject(e)}static credentialFromError(e){return _t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return _t.credential(t,s)}catch{return null}}}_t.GOOGLE_SIGN_IN_METHOD="google.com";_t.PROVIDER_ID="google.com";/**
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
 */class Ut extends lr{constructor(){super("github.com")}static credential(e){return yn._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ut.credentialFromTaggedObject(e)}static credentialFromError(e){return Ut.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ut.credential(e.oauthAccessToken)}catch{return null}}}Ut.GITHUB_SIGN_IN_METHOD="github.com";Ut.PROVIDER_ID="github.com";/**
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
 */class jt extends lr{constructor(){super("twitter.com")}static credential(e,t){return yn._fromParams({providerId:jt.PROVIDER_ID,signInMethod:jt.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return jt.credentialFromTaggedObject(e)}static credentialFromError(e){return jt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return jt.credential(t,s)}catch{return null}}}jt.TWITTER_SIGN_IN_METHOD="twitter.com";jt.PROVIDER_ID="twitter.com";/**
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
 */async function Vv(n,e){return or(n,"POST","/v1/accounts:signUp",kt(n,e))}/**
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
 */class wn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const i=await et._fromIdTokenResponse(e,s,r),o=Bc(s);return new wn({user:i,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=Bc(s);return new wn({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function Bc(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class oi extends Ct{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,oi.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new oi(e,t,s,r)}}function Hh(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?oi._fromErrorAndOperation(n,i,e,s):i})}async function Mv(n,e,t=!1){const s=await _n(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return wn._forOperation(n,"link",s)}/**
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
 */async function Gh(n,e,t=!1){const{auth:s}=n;if(qe(s.app))return Promise.reject(ot(s));const r="reauthenticate";try{const i=await _n(n,Hh(s,r,e,n),t);q(i.idToken,s,"internal-error");const o=So(i.idToken);q(o,s,"internal-error");const{sub:l}=o;return q(n.uid===l,s,"user-mismatch"),wn._forOperation(n,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Xe(s,"user-mismatch"),i}}/**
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
 */async function Wh(n,e,t=!1){if(qe(n.app))return Promise.reject(ot(n));const s="signIn",r=await Hh(n,s,e),i=await wn._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}async function Ov(n,e){return Wh(Dt(n),e)}async function Kh(n,e){return Gh(le(n),e)}/**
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
 */async function Qh(n){const e=Dt(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function xv(n,e,t){const s=Dt(n);await ai(s,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",Rv)}async function Lv(n,e,t){if(qe(n.app))return Promise.reject(ot(n));const s=Dt(n),o=await ai(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Vv).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&Qh(n),u}),l=await wn._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(l.user),l}function $v(n,e,t){return qe(n.app)?Promise.reject(ot(n)):Ov(le(n),nn.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&Qh(n),s})}/**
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
 */async function Fv(n,e){return it(n,"POST","/v1/accounts:update",e)}/**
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
 */async function Jh(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const s=le(n),i={idToken:await s.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},o=await _n(s,Fv(s.auth,i));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;const l=s.providerData.find(({providerId:u})=>u==="password");l&&(l.displayName=s.displayName,l.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function Uv(n,e){const t=le(n);return qe(t.auth.app)?Promise.reject(ot(t.auth)):Yh(t,e,null)}function jv(n,e){return Yh(le(n),null,e)}async function Yh(n,e,t){const{auth:s}=n,i={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(i.email=e),t&&(i.password=t);const o=await _n(n,Tv(s,i));await n._updateTokensIfNecessary(o,!0)}function qv(n,e,t,s){return le(n).onIdTokenChanged(e,t,s)}function zv(n,e,t){return le(n).beforeAuthStateChanged(e,t)}function Bv(n,e,t,s){return le(n).onAuthStateChanged(e,t,s)}function Hv(n){return le(n).signOut()}async function Gv(n){return le(n).delete()}const li="__sak";/**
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
 */class Xh{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(li,"1"),this.storage.removeItem(li),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const Wv=1e3,Kv=10;class Zh extends Xh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Uh(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);rv()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Kv):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Wv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Zh.type="LOCAL";const Qv=Zh;/**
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
 */class ed extends Xh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}ed.type="SESSION";const td=ed;/**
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
 */function Jv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Di{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new Di(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const l=Array.from(o).map(async d=>d(t.origin,i)),u=await Jv(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Di.receivers=[];/**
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
 */function ko(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class Yv{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const d=ko("",20);r.port1.start();const f=setTimeout(()=>{u(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(g){const v=g;if(v.data.eventId===d)switch(v.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(v.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function lt(){return window}function Xv(n){lt().location.href=n}/**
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
 */function nd(){return typeof lt().WorkerGlobalScope<"u"&&typeof lt().importScripts=="function"}async function Zv(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function e_(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function t_(){return nd()?self:null}/**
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
 */const sd="firebaseLocalStorageDb",n_=1,ci="firebaseLocalStorage",rd="fbase_key";class cr{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Ni(n,e){return n.transaction([ci],e?"readwrite":"readonly").objectStore(ci)}function s_(){const n=indexedDB.deleteDatabase(sd);return new cr(n).toPromise()}function Xa(){const n=indexedDB.open(sd,n_);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(ci,{keyPath:rd})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(ci)?e(s):(s.close(),await s_(),e(await Xa()))})})}async function Hc(n,e,t){const s=Ni(n,!0).put({[rd]:e,value:t});return new cr(s).toPromise()}async function r_(n,e){const t=Ni(n,!1).get(e),s=await new cr(t).toPromise();return s===void 0?null:s.value}function Gc(n,e){const t=Ni(n,!0).delete(e);return new cr(t).toPromise()}const i_=800,a_=3;class id{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Xa(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>a_)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return nd()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Di._getInstance(t_()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Zv(),!this.activeServiceWorker)return;this.sender=new Yv(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||e_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Xa();return await Hc(e,li,"1"),await Gc(e,li),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>Hc(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>r_(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Gc(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=Ni(r,!1).getAll();return new cr(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),i_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}id.type="LOCAL";const o_=id;new ar(3e4,6e4);/**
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
 */function Do(n,e){return e?wt(e):(q(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class No extends Po{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return qn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return qn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return qn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function l_(n){return Wh(n.auth,new No(n),n.bypassAuthState)}function c_(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),Gh(t,new No(n),n.bypassAuthState)}async function u_(n){const{auth:e,user:t}=n;return q(t,e,"internal-error"),Mv(t,new No(n),n.bypassAuthState)}/**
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
 */class ad{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return l_;case"linkViaPopup":case"linkViaRedirect":return u_;case"reauthViaPopup":case"reauthViaRedirect":return c_;default:Xe(this.auth,"internal-error")}}resolve(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){St(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const h_=new ar(2e3,1e4);async function d_(n,e,t){if(qe(n.app))return Promise.reject(Ye(n,"operation-not-supported-in-this-environment"));const s=Dt(n);Rh(n,e,ki);const r=Do(s,t);return new qt(s,"signInViaPopup",e,r).executeNotNull()}async function f_(n,e,t){const s=le(n);if(qe(s.auth.app))return Promise.reject(Ye(s.auth,"operation-not-supported-in-this-environment"));Rh(s.auth,e,ki);const r=Do(s.auth,t);return new qt(s.auth,"reauthViaPopup",e,r,s).executeNotNull()}class qt extends ad{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,qt.currentPopupAction&&qt.currentPopupAction.cancel(),qt.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){St(this.filter.length===1,"Popup operations only handle one event");const e=ko();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ye(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ye(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,qt.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ye(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,h_.get())};e()}}qt.currentPopupAction=null;/**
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
 */const p_="pendingRedirect",Wr=new Map;class m_ extends ad{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=Wr.get(this.auth._key());if(!e){try{const s=await g_(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}Wr.set(this.auth._key(),e)}return this.bypassAuthState||Wr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function g_(n,e){const t=y_(e),s=__(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function v_(n,e){Wr.set(n._key(),e)}function __(n){return wt(n._redirectPersistence)}function y_(n){return Gr(p_,n.config.apiKey,n.name)}async function w_(n,e,t=!1){if(qe(n.app))return Promise.reject(ot(n));const s=Dt(n),r=Do(s,e),o=await new m_(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const E_=600*1e3;class b_{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!T_(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!od(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Ye(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=E_&&this.cachedEventUids.clear(),this.cachedEventUids.has(Wc(e))}saveEventToCache(e){this.cachedEventUids.add(Wc(e)),this.lastProcessedEventTime=Date.now()}}function Wc(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function od({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function T_(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return od(n);default:return!1}}/**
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
 */async function I_(n,e={}){return it(n,"GET","/v1/projects",e)}/**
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
 */const A_=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,S_=/^https?/;async function R_(n){if(n.config.emulator)return;const{authorizedDomains:e}=await I_(n);for(const t of e)try{if(P_(t))return}catch{}Xe(n,"unauthorized-domain")}function P_(n){const e=Ja(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!S_.test(t))return!1;if(A_.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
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
 */const C_=new ar(3e4,6e4);function Kc(){const n=lt().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function k_(n){return new Promise((e,t)=>{var s,r,i;function o(){Kc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Kc(),t(Ye(n,"network-request-failed"))},timeout:C_.get()})}if(!((r=(s=lt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=lt().gapi)===null||i===void 0)&&i.load)o();else{const l=fv("iframefcb");return lt()[l]=()=>{gapi.load?o():t(Ye(n,"network-request-failed"))},qh(`${dv()}?onload=${l}`).catch(u=>t(u))}}).catch(e=>{throw Kr=null,e})}let Kr=null;function D_(n){return Kr=Kr||k_(n),Kr}/**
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
 */const N_=new ar(5e3,15e3),V_="__/auth/iframe",M_="emulator/auth/iframe",O_={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},x_=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function L_(n){const e=n.config;q(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?Ao(e,M_):`https://${n.config.authDomain}/${V_}`,s={apiKey:e.apiKey,appName:n.name,v:rs},r=x_.get(n.config.apiHost);r&&(s.eid=r);const i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${ir(s).slice(1)}`}async function $_(n){const e=await D_(n),t=lt().gapi;return q(t,n,"internal-error"),e.open({where:document.body,url:L_(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:O_,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=Ye(n,"network-request-failed"),l=lt().setTimeout(()=>{i(o)},N_.get());function u(){lt().clearTimeout(l),r(s)}s.ping(u).then(u,()=>{i(o)})}))}/**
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
 */const F_={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},U_=500,j_=600,q_="_blank",z_="http://localhost";class Qc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function B_(n,e,t,s=U_,r=j_){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},F_),{width:s.toString(),height:r.toString(),top:i,left:o}),d=Fe().toLowerCase();t&&(l=Oh(d)?q_:t),Vh(d)&&(e=e||z_,u.scrollbars="yes");const f=Object.entries(u).reduce((v,[S,P])=>`${v}${S}=${P},`,"");if(sv(d)&&l!=="_self")return H_(e||"",l),new Qc(null);const g=window.open(e||"",l,f);q(g,n,"popup-blocked");try{g.focus()}catch{}return new Qc(g)}function H_(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const G_="__/auth/handler",W_="emulator/auth/handler",K_=encodeURIComponent("fac");async function Jc(n,e,t,s,r,i){q(n.config.authDomain,n,"auth-domain-config-required"),q(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:rs,eventId:r};if(e instanceof ki){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Am(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))o[f]=g}if(e instanceof lr){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);const l=o;for(const f of Object.keys(l))l[f]===void 0&&delete l[f];const u=await n._getAppCheckToken(),d=u?`#${K_}=${encodeURIComponent(u)}`:"";return`${Q_(n)}?${ir(l).slice(1)}${d}`}function Q_({config:n}){return n.emulator?Ao(n,W_):`https://${n.authDomain}/${G_}`}/**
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
 */const Oa="webStorageSupport";class J_{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=td,this._completeRedirectFn=w_,this._overrideRedirectResult=v_}async _openPopup(e,t,s,r){var i;St((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Jc(e,t,s,Ja(),r);return B_(e,o,ko())}async _openRedirect(e,t,s,r){await this._originValidation(e);const i=await Jc(e,t,s,Ja(),r);return Xv(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(St(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await $_(e),s=new b_(e);return t.register("authEvent",r=>(q(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Oa,{type:Oa},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[Oa];o!==void 0&&t(!!o),Xe(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=R_(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Uh()||Mh()||Ro()}}const Y_=J_;var Yc="@firebase/auth",Xc="1.10.8";/**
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
 */class X_{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function Z_(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ey(n){Hn(new vn("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=s.options;q(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:o,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:jh(n)},d=new cv(s,r,i,u);return yv(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Hn(new vn("auth-internal",e=>{const t=Dt(e.getProvider("auth").getImmediate());return(s=>new X_(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Gt(Yc,Xc,Z_(n)),Gt(Yc,Xc,"esm2017")}/**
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
 */const ty=300,ny=gh("authIdTokenMaxAge")||ty;let Zc=null;const sy=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>ny)return;const r=t==null?void 0:t.token;Zc!==r&&(Zc=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function ry(n=bh()){const e=Eo(n,"auth");if(e.isInitialized())return e.getImmediate();const t=_v(n,{popupRedirectResolver:Y_,persistence:[o_,Qv,td]}),s=gh("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const o=sy(i.toString());zv(t,o,()=>o(t.currentUser)),qv(t,l=>o(l))}}const r=ph("auth");return r&&wv(t,`http://${r}`),t}function iy(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}uv({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const i=Ye("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",iy().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ey("Browser");var eu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wt,ld;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,_){function w(){}w.prototype=_.prototype,b.D=_.prototype,b.prototype=new w,b.prototype.constructor=b,b.C=function(E,T,A){for(var y=Array(arguments.length-2),mt=2;mt<arguments.length;mt++)y[mt-2]=arguments[mt];return _.prototype[T].apply(E,y)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(b,_,w){w||(w=0);var E=Array(16);if(typeof _=="string")for(var T=0;16>T;++T)E[T]=_.charCodeAt(w++)|_.charCodeAt(w++)<<8|_.charCodeAt(w++)<<16|_.charCodeAt(w++)<<24;else for(T=0;16>T;++T)E[T]=_[w++]|_[w++]<<8|_[w++]<<16|_[w++]<<24;_=b.g[0],w=b.g[1],T=b.g[2];var A=b.g[3],y=_+(A^w&(T^A))+E[0]+3614090360&4294967295;_=w+(y<<7&4294967295|y>>>25),y=A+(T^_&(w^T))+E[1]+3905402710&4294967295,A=_+(y<<12&4294967295|y>>>20),y=T+(w^A&(_^w))+E[2]+606105819&4294967295,T=A+(y<<17&4294967295|y>>>15),y=w+(_^T&(A^_))+E[3]+3250441966&4294967295,w=T+(y<<22&4294967295|y>>>10),y=_+(A^w&(T^A))+E[4]+4118548399&4294967295,_=w+(y<<7&4294967295|y>>>25),y=A+(T^_&(w^T))+E[5]+1200080426&4294967295,A=_+(y<<12&4294967295|y>>>20),y=T+(w^A&(_^w))+E[6]+2821735955&4294967295,T=A+(y<<17&4294967295|y>>>15),y=w+(_^T&(A^_))+E[7]+4249261313&4294967295,w=T+(y<<22&4294967295|y>>>10),y=_+(A^w&(T^A))+E[8]+1770035416&4294967295,_=w+(y<<7&4294967295|y>>>25),y=A+(T^_&(w^T))+E[9]+2336552879&4294967295,A=_+(y<<12&4294967295|y>>>20),y=T+(w^A&(_^w))+E[10]+4294925233&4294967295,T=A+(y<<17&4294967295|y>>>15),y=w+(_^T&(A^_))+E[11]+2304563134&4294967295,w=T+(y<<22&4294967295|y>>>10),y=_+(A^w&(T^A))+E[12]+1804603682&4294967295,_=w+(y<<7&4294967295|y>>>25),y=A+(T^_&(w^T))+E[13]+4254626195&4294967295,A=_+(y<<12&4294967295|y>>>20),y=T+(w^A&(_^w))+E[14]+2792965006&4294967295,T=A+(y<<17&4294967295|y>>>15),y=w+(_^T&(A^_))+E[15]+1236535329&4294967295,w=T+(y<<22&4294967295|y>>>10),y=_+(T^A&(w^T))+E[1]+4129170786&4294967295,_=w+(y<<5&4294967295|y>>>27),y=A+(w^T&(_^w))+E[6]+3225465664&4294967295,A=_+(y<<9&4294967295|y>>>23),y=T+(_^w&(A^_))+E[11]+643717713&4294967295,T=A+(y<<14&4294967295|y>>>18),y=w+(A^_&(T^A))+E[0]+3921069994&4294967295,w=T+(y<<20&4294967295|y>>>12),y=_+(T^A&(w^T))+E[5]+3593408605&4294967295,_=w+(y<<5&4294967295|y>>>27),y=A+(w^T&(_^w))+E[10]+38016083&4294967295,A=_+(y<<9&4294967295|y>>>23),y=T+(_^w&(A^_))+E[15]+3634488961&4294967295,T=A+(y<<14&4294967295|y>>>18),y=w+(A^_&(T^A))+E[4]+3889429448&4294967295,w=T+(y<<20&4294967295|y>>>12),y=_+(T^A&(w^T))+E[9]+568446438&4294967295,_=w+(y<<5&4294967295|y>>>27),y=A+(w^T&(_^w))+E[14]+3275163606&4294967295,A=_+(y<<9&4294967295|y>>>23),y=T+(_^w&(A^_))+E[3]+4107603335&4294967295,T=A+(y<<14&4294967295|y>>>18),y=w+(A^_&(T^A))+E[8]+1163531501&4294967295,w=T+(y<<20&4294967295|y>>>12),y=_+(T^A&(w^T))+E[13]+2850285829&4294967295,_=w+(y<<5&4294967295|y>>>27),y=A+(w^T&(_^w))+E[2]+4243563512&4294967295,A=_+(y<<9&4294967295|y>>>23),y=T+(_^w&(A^_))+E[7]+1735328473&4294967295,T=A+(y<<14&4294967295|y>>>18),y=w+(A^_&(T^A))+E[12]+2368359562&4294967295,w=T+(y<<20&4294967295|y>>>12),y=_+(w^T^A)+E[5]+4294588738&4294967295,_=w+(y<<4&4294967295|y>>>28),y=A+(_^w^T)+E[8]+2272392833&4294967295,A=_+(y<<11&4294967295|y>>>21),y=T+(A^_^w)+E[11]+1839030562&4294967295,T=A+(y<<16&4294967295|y>>>16),y=w+(T^A^_)+E[14]+4259657740&4294967295,w=T+(y<<23&4294967295|y>>>9),y=_+(w^T^A)+E[1]+2763975236&4294967295,_=w+(y<<4&4294967295|y>>>28),y=A+(_^w^T)+E[4]+1272893353&4294967295,A=_+(y<<11&4294967295|y>>>21),y=T+(A^_^w)+E[7]+4139469664&4294967295,T=A+(y<<16&4294967295|y>>>16),y=w+(T^A^_)+E[10]+3200236656&4294967295,w=T+(y<<23&4294967295|y>>>9),y=_+(w^T^A)+E[13]+681279174&4294967295,_=w+(y<<4&4294967295|y>>>28),y=A+(_^w^T)+E[0]+3936430074&4294967295,A=_+(y<<11&4294967295|y>>>21),y=T+(A^_^w)+E[3]+3572445317&4294967295,T=A+(y<<16&4294967295|y>>>16),y=w+(T^A^_)+E[6]+76029189&4294967295,w=T+(y<<23&4294967295|y>>>9),y=_+(w^T^A)+E[9]+3654602809&4294967295,_=w+(y<<4&4294967295|y>>>28),y=A+(_^w^T)+E[12]+3873151461&4294967295,A=_+(y<<11&4294967295|y>>>21),y=T+(A^_^w)+E[15]+530742520&4294967295,T=A+(y<<16&4294967295|y>>>16),y=w+(T^A^_)+E[2]+3299628645&4294967295,w=T+(y<<23&4294967295|y>>>9),y=_+(T^(w|~A))+E[0]+4096336452&4294967295,_=w+(y<<6&4294967295|y>>>26),y=A+(w^(_|~T))+E[7]+1126891415&4294967295,A=_+(y<<10&4294967295|y>>>22),y=T+(_^(A|~w))+E[14]+2878612391&4294967295,T=A+(y<<15&4294967295|y>>>17),y=w+(A^(T|~_))+E[5]+4237533241&4294967295,w=T+(y<<21&4294967295|y>>>11),y=_+(T^(w|~A))+E[12]+1700485571&4294967295,_=w+(y<<6&4294967295|y>>>26),y=A+(w^(_|~T))+E[3]+2399980690&4294967295,A=_+(y<<10&4294967295|y>>>22),y=T+(_^(A|~w))+E[10]+4293915773&4294967295,T=A+(y<<15&4294967295|y>>>17),y=w+(A^(T|~_))+E[1]+2240044497&4294967295,w=T+(y<<21&4294967295|y>>>11),y=_+(T^(w|~A))+E[8]+1873313359&4294967295,_=w+(y<<6&4294967295|y>>>26),y=A+(w^(_|~T))+E[15]+4264355552&4294967295,A=_+(y<<10&4294967295|y>>>22),y=T+(_^(A|~w))+E[6]+2734768916&4294967295,T=A+(y<<15&4294967295|y>>>17),y=w+(A^(T|~_))+E[13]+1309151649&4294967295,w=T+(y<<21&4294967295|y>>>11),y=_+(T^(w|~A))+E[4]+4149444226&4294967295,_=w+(y<<6&4294967295|y>>>26),y=A+(w^(_|~T))+E[11]+3174756917&4294967295,A=_+(y<<10&4294967295|y>>>22),y=T+(_^(A|~w))+E[2]+718787259&4294967295,T=A+(y<<15&4294967295|y>>>17),y=w+(A^(T|~_))+E[9]+3951481745&4294967295,b.g[0]=b.g[0]+_&4294967295,b.g[1]=b.g[1]+(T+(y<<21&4294967295|y>>>11))&4294967295,b.g[2]=b.g[2]+T&4294967295,b.g[3]=b.g[3]+A&4294967295}s.prototype.u=function(b,_){_===void 0&&(_=b.length);for(var w=_-this.blockSize,E=this.B,T=this.h,A=0;A<_;){if(T==0)for(;A<=w;)r(this,b,A),A+=this.blockSize;if(typeof b=="string"){for(;A<_;)if(E[T++]=b.charCodeAt(A++),T==this.blockSize){r(this,E),T=0;break}}else for(;A<_;)if(E[T++]=b[A++],T==this.blockSize){r(this,E),T=0;break}}this.h=T,this.o+=_},s.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var _=1;_<b.length-8;++_)b[_]=0;var w=8*this.o;for(_=b.length-8;_<b.length;++_)b[_]=w&255,w/=256;for(this.u(b),b=Array(16),_=w=0;4>_;++_)for(var E=0;32>E;E+=8)b[w++]=this.g[_]>>>E&255;return b};function i(b,_){var w=l;return Object.prototype.hasOwnProperty.call(w,b)?w[b]:w[b]=_(b)}function o(b,_){this.h=_;for(var w=[],E=!0,T=b.length-1;0<=T;T--){var A=b[T]|0;E&&A==_||(w[T]=A,E=!1)}this.g=w}var l={};function u(b){return-128<=b&&128>b?i(b,function(_){return new o([_|0],0>_?-1:0)}):new o([b|0],0>b?-1:0)}function d(b){if(isNaN(b)||!isFinite(b))return g;if(0>b)return N(d(-b));for(var _=[],w=1,E=0;b>=w;E++)_[E]=b/w|0,w*=4294967296;return new o(_,0)}function f(b,_){if(b.length==0)throw Error("number format error: empty string");if(_=_||10,2>_||36<_)throw Error("radix out of range: "+_);if(b.charAt(0)=="-")return N(f(b.substring(1),_));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(_,8)),E=g,T=0;T<b.length;T+=8){var A=Math.min(8,b.length-T),y=parseInt(b.substring(T,T+A),_);8>A?(A=d(Math.pow(_,A)),E=E.j(A).add(d(y))):(E=E.j(w),E=E.add(d(y)))}return E}var g=u(0),v=u(1),S=u(16777216);n=o.prototype,n.m=function(){if(V(this))return-N(this).m();for(var b=0,_=1,w=0;w<this.g.length;w++){var E=this.i(w);b+=(0<=E?E:4294967296+E)*_,_*=4294967296}return b},n.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(P(this))return"0";if(V(this))return"-"+N(this).toString(b);for(var _=d(Math.pow(b,6)),w=this,E="";;){var T=ce(w,_).g;w=F(w,T.j(_));var A=((0<w.g.length?w.g[0]:w.h)>>>0).toString(b);if(w=T,P(w))return A+E;for(;6>A.length;)A="0"+A;E=A+E}},n.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function P(b){if(b.h!=0)return!1;for(var _=0;_<b.g.length;_++)if(b.g[_]!=0)return!1;return!0}function V(b){return b.h==-1}n.l=function(b){return b=F(this,b),V(b)?-1:P(b)?0:1};function N(b){for(var _=b.g.length,w=[],E=0;E<_;E++)w[E]=~b.g[E];return new o(w,~b.h).add(v)}n.abs=function(){return V(this)?N(this):this},n.add=function(b){for(var _=Math.max(this.g.length,b.g.length),w=[],E=0,T=0;T<=_;T++){var A=E+(this.i(T)&65535)+(b.i(T)&65535),y=(A>>>16)+(this.i(T)>>>16)+(b.i(T)>>>16);E=y>>>16,A&=65535,y&=65535,w[T]=y<<16|A}return new o(w,w[w.length-1]&-2147483648?-1:0)};function F(b,_){return b.add(N(_))}n.j=function(b){if(P(this)||P(b))return g;if(V(this))return V(b)?N(this).j(N(b)):N(N(this).j(b));if(V(b))return N(this.j(N(b)));if(0>this.l(S)&&0>b.l(S))return d(this.m()*b.m());for(var _=this.g.length+b.g.length,w=[],E=0;E<2*_;E++)w[E]=0;for(E=0;E<this.g.length;E++)for(var T=0;T<b.g.length;T++){var A=this.i(E)>>>16,y=this.i(E)&65535,mt=b.i(T)>>>16,ps=b.i(T)&65535;w[2*E+2*T]+=y*ps,H(w,2*E+2*T),w[2*E+2*T+1]+=A*ps,H(w,2*E+2*T+1),w[2*E+2*T+1]+=y*mt,H(w,2*E+2*T+1),w[2*E+2*T+2]+=A*mt,H(w,2*E+2*T+2)}for(E=0;E<_;E++)w[E]=w[2*E+1]<<16|w[2*E];for(E=_;E<2*_;E++)w[E]=0;return new o(w,0)};function H(b,_){for(;(b[_]&65535)!=b[_];)b[_+1]+=b[_]>>>16,b[_]&=65535,_++}function G(b,_){this.g=b,this.h=_}function ce(b,_){if(P(_))throw Error("division by zero");if(P(b))return new G(g,g);if(V(b))return _=ce(N(b),_),new G(N(_.g),N(_.h));if(V(_))return _=ce(b,N(_)),new G(N(_.g),_.h);if(30<b.g.length){if(V(b)||V(_))throw Error("slowDivide_ only works with positive integers.");for(var w=v,E=_;0>=E.l(b);)w=ze(w),E=ze(E);var T=ie(w,1),A=ie(E,1);for(E=ie(E,2),w=ie(w,2);!P(E);){var y=A.add(E);0>=y.l(b)&&(T=T.add(w),A=y),E=ie(E,1),w=ie(w,1)}return _=F(b,T.j(_)),new G(T,_)}for(T=g;0<=b.l(_);){for(w=Math.max(1,Math.floor(b.m()/_.m())),E=Math.ceil(Math.log(w)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),A=d(w),y=A.j(_);V(y)||0<y.l(b);)w-=E,A=d(w),y=A.j(_);P(A)&&(A=v),T=T.add(A),b=F(b,y)}return new G(T,b)}n.A=function(b){return ce(this,b).h},n.and=function(b){for(var _=Math.max(this.g.length,b.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)&b.i(E);return new o(w,this.h&b.h)},n.or=function(b){for(var _=Math.max(this.g.length,b.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)|b.i(E);return new o(w,this.h|b.h)},n.xor=function(b){for(var _=Math.max(this.g.length,b.g.length),w=[],E=0;E<_;E++)w[E]=this.i(E)^b.i(E);return new o(w,this.h^b.h)};function ze(b){for(var _=b.g.length+1,w=[],E=0;E<_;E++)w[E]=b.i(E)<<1|b.i(E-1)>>>31;return new o(w,b.h)}function ie(b,_){var w=_>>5;_%=32;for(var E=b.g.length-w,T=[],A=0;A<E;A++)T[A]=0<_?b.i(A+w)>>>_|b.i(A+w+1)<<32-_:b.i(A+w);return new o(T,b.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,ld=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,Wt=o}).apply(typeof eu<"u"?eu:typeof self<"u"?self:typeof window<"u"?window:{});var Lr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var cd,Ms,ud,Qr,Za,hd,dd,fd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,c,h){return a==Array.prototype||a==Object.prototype||(a[c]=h.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Lr=="object"&&Lr];for(var c=0;c<a.length;++c){var h=a[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(a,c){if(c)e:{var h=s;a=a.split(".");for(var p=0;p<a.length-1;p++){var I=a[p];if(!(I in h))break e;h=h[I]}a=a[a.length-1],p=h[a],c=c(p),c!=p&&c!=null&&e(h,a,{configurable:!0,writable:!0,value:c})}}function i(a,c){a instanceof String&&(a+="");var h=0,p=!1,I={next:function(){if(!p&&h<a.length){var R=h++;return{value:c(R,a[R]),done:!1}}return p=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}r("Array.prototype.values",function(a){return a||function(){return i(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var c=typeof a;return c=c!="object"?c:a?Array.isArray(a)?"array":c:"null",c=="array"||c=="object"&&typeof a.length=="number"}function d(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function f(a,c,h){return a.call.apply(a.bind,arguments)}function g(a,c,h){if(!a)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,p),a.apply(c,I)}}return function(){return a.apply(c,arguments)}}function v(a,c,h){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,v.apply(null,arguments)}function S(a,c){var h=Array.prototype.slice.call(arguments,1);return function(){var p=h.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function P(a,c){function h(){}h.prototype=c.prototype,a.aa=c.prototype,a.prototype=new h,a.prototype.constructor=a,a.Qb=function(p,I,R){for(var M=Array(arguments.length-2),ae=2;ae<arguments.length;ae++)M[ae-2]=arguments[ae];return c.prototype[I].apply(p,M)}}function V(a){const c=a.length;if(0<c){const h=Array(c);for(let p=0;p<c;p++)h[p]=a[p];return h}return[]}function N(a,c){for(let h=1;h<arguments.length;h++){const p=arguments[h];if(u(p)){const I=a.length||0,R=p.length||0;a.length=I+R;for(let M=0;M<R;M++)a[I+M]=p[M]}else a.push(p)}}class F{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function H(a){return/^[\s\xa0]*$/.test(a)}function G(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function ce(a){return ce[" "](a),a}ce[" "]=function(){};var ze=G().indexOf("Gecko")!=-1&&!(G().toLowerCase().indexOf("webkit")!=-1&&G().indexOf("Edge")==-1)&&!(G().indexOf("Trident")!=-1||G().indexOf("MSIE")!=-1)&&G().indexOf("Edge")==-1;function ie(a,c,h){for(const p in a)c.call(h,a[p],p,a)}function b(a,c){for(const h in a)c.call(void 0,a[h],h,a)}function _(a){const c={};for(const h in a)c[h]=a[h];return c}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(a,c){let h,p;for(let I=1;I<arguments.length;I++){p=arguments[I];for(h in p)a[h]=p[h];for(let R=0;R<w.length;R++)h=w[R],Object.prototype.hasOwnProperty.call(p,h)&&(a[h]=p[h])}}function T(a){var c=1;a=a.split(":");const h=[];for(;0<c&&a.length;)h.push(a.shift()),c--;return a.length&&h.push(a.join(":")),h}function A(a){l.setTimeout(()=>{throw a},0)}function y(){var a=ia;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class mt{constructor(){this.h=this.g=null}add(c,h){const p=ps.get();p.set(c,h),this.h?this.h.next=p:this.g=p,this.h=p}}var ps=new F(()=>new yp,a=>a.reset());class yp{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let ms,gs=!1,ia=new mt,Il=()=>{const a=l.Promise.resolve(void 0);ms=()=>{a.then(wp)}};var wp=()=>{for(var a;a=y();){try{a.h.call(a.g)}catch(h){A(h)}var c=ps;c.j(a),100>c.h&&(c.h++,a.next=c.g,c.g=a)}gs=!1};function Mt(){this.s=this.s,this.C=this.C}Mt.prototype.s=!1,Mt.prototype.ma=function(){this.s||(this.s=!0,this.N())},Mt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function De(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}De.prototype.h=function(){this.defaultPrevented=!0};var Ep=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return a})();function vs(a,c){if(De.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var h=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget){if(ze){e:{try{ce(c.nodeName);var I=!0;break e}catch{}I=!1}I||(c=null)}}else h=="mouseover"?c=a.fromElement:h=="mouseout"&&(c=a.toElement);this.relatedTarget=c,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:bp[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&vs.aa.h.call(this)}}P(vs,De);var bp={2:"touch",3:"pen",4:"mouse"};vs.prototype.h=function(){vs.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var vr="closure_listenable_"+(1e6*Math.random()|0),Tp=0;function Ip(a,c,h,p,I){this.listener=a,this.proxy=null,this.src=c,this.type=h,this.capture=!!p,this.ha=I,this.key=++Tp,this.da=this.fa=!1}function _r(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function yr(a){this.src=a,this.g={},this.h=0}yr.prototype.add=function(a,c,h,p,I){var R=a.toString();a=this.g[R],a||(a=this.g[R]=[],this.h++);var M=oa(a,c,p,I);return-1<M?(c=a[M],h||(c.fa=!1)):(c=new Ip(c,this.src,R,!!p,I),c.fa=h,a.push(c)),c};function aa(a,c){var h=c.type;if(h in a.g){var p=a.g[h],I=Array.prototype.indexOf.call(p,c,void 0),R;(R=0<=I)&&Array.prototype.splice.call(p,I,1),R&&(_r(c),a.g[h].length==0&&(delete a.g[h],a.h--))}}function oa(a,c,h,p){for(var I=0;I<a.length;++I){var R=a[I];if(!R.da&&R.listener==c&&R.capture==!!h&&R.ha==p)return I}return-1}var la="closure_lm_"+(1e6*Math.random()|0),ca={};function Al(a,c,h,p,I){if(Array.isArray(c)){for(var R=0;R<c.length;R++)Al(a,c[R],h,p,I);return null}return h=Pl(h),a&&a[vr]?a.K(c,h,d(p)?!!p.capture:!1,I):Ap(a,c,h,!1,p,I)}function Ap(a,c,h,p,I,R){if(!c)throw Error("Invalid event type");var M=d(I)?!!I.capture:!!I,ae=ha(a);if(ae||(a[la]=ae=new yr(a)),h=ae.add(c,h,p,M,R),h.proxy)return h;if(p=Sp(),h.proxy=p,p.src=a,p.listener=h,a.addEventListener)Ep||(I=M),I===void 0&&(I=!1),a.addEventListener(c.toString(),p,I);else if(a.attachEvent)a.attachEvent(Rl(c.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Sp(){function a(h){return c.call(a.src,a.listener,h)}const c=Rp;return a}function Sl(a,c,h,p,I){if(Array.isArray(c))for(var R=0;R<c.length;R++)Sl(a,c[R],h,p,I);else p=d(p)?!!p.capture:!!p,h=Pl(h),a&&a[vr]?(a=a.i,c=String(c).toString(),c in a.g&&(R=a.g[c],h=oa(R,h,p,I),-1<h&&(_r(R[h]),Array.prototype.splice.call(R,h,1),R.length==0&&(delete a.g[c],a.h--)))):a&&(a=ha(a))&&(c=a.g[c.toString()],a=-1,c&&(a=oa(c,h,p,I)),(h=-1<a?c[a]:null)&&ua(h))}function ua(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[vr])aa(c.i,a);else{var h=a.type,p=a.proxy;c.removeEventListener?c.removeEventListener(h,p,a.capture):c.detachEvent?c.detachEvent(Rl(h),p):c.addListener&&c.removeListener&&c.removeListener(p),(h=ha(c))?(aa(h,a),h.h==0&&(h.src=null,c[la]=null)):_r(a)}}}function Rl(a){return a in ca?ca[a]:ca[a]="on"+a}function Rp(a,c){if(a.da)a=!0;else{c=new vs(c,this);var h=a.listener,p=a.ha||a.src;a.fa&&ua(a),a=h.call(p,c)}return a}function ha(a){return a=a[la],a instanceof yr?a:null}var da="__closure_events_fn_"+(1e9*Math.random()>>>0);function Pl(a){return typeof a=="function"?a:(a[da]||(a[da]=function(c){return a.handleEvent(c)}),a[da])}function Ne(){Mt.call(this),this.i=new yr(this),this.M=this,this.F=null}P(Ne,Mt),Ne.prototype[vr]=!0,Ne.prototype.removeEventListener=function(a,c,h,p){Sl(this,a,c,h,p)};function Ue(a,c){var h,p=a.F;if(p)for(h=[];p;p=p.F)h.push(p);if(a=a.M,p=c.type||c,typeof c=="string")c=new De(c,a);else if(c instanceof De)c.target=c.target||a;else{var I=c;c=new De(p,a),E(c,I)}if(I=!0,h)for(var R=h.length-1;0<=R;R--){var M=c.g=h[R];I=wr(M,p,!0,c)&&I}if(M=c.g=a,I=wr(M,p,!0,c)&&I,I=wr(M,p,!1,c)&&I,h)for(R=0;R<h.length;R++)M=c.g=h[R],I=wr(M,p,!1,c)&&I}Ne.prototype.N=function(){if(Ne.aa.N.call(this),this.i){var a=this.i,c;for(c in a.g){for(var h=a.g[c],p=0;p<h.length;p++)_r(h[p]);delete a.g[c],a.h--}}this.F=null},Ne.prototype.K=function(a,c,h,p){return this.i.add(String(a),c,!1,h,p)},Ne.prototype.L=function(a,c,h,p){return this.i.add(String(a),c,!0,h,p)};function wr(a,c,h,p){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();for(var I=!0,R=0;R<c.length;++R){var M=c[R];if(M&&!M.da&&M.capture==h){var ae=M.listener,Se=M.ha||M.src;M.fa&&aa(a.i,M),I=ae.call(Se,p)!==!1&&I}}return I&&!p.defaultPrevented}function Cl(a,c,h){if(typeof a=="function")h&&(a=v(a,h));else if(a&&typeof a.handleEvent=="function")a=v(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(a,c||0)}function kl(a){a.g=Cl(()=>{a.g=null,a.i&&(a.i=!1,kl(a))},a.l);const c=a.h;a.h=null,a.m.apply(null,c)}class Pp extends Mt{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:kl(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function _s(a){Mt.call(this),this.h=a,this.g={}}P(_s,Mt);var Dl=[];function Nl(a){ie(a.g,function(c,h){this.g.hasOwnProperty(h)&&ua(c)},a),a.g={}}_s.prototype.N=function(){_s.aa.N.call(this),Nl(this)},_s.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fa=l.JSON.stringify,Cp=l.JSON.parse,kp=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function pa(){}pa.prototype.h=null;function Vl(a){return a.h||(a.h=a.i())}function Ml(){}var ys={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ma(){De.call(this,"d")}P(ma,De);function ga(){De.call(this,"c")}P(ga,De);var an={},Ol=null;function Er(){return Ol=Ol||new Ne}an.La="serverreachability";function xl(a){De.call(this,an.La,a)}P(xl,De);function ws(a){const c=Er();Ue(c,new xl(c))}an.STAT_EVENT="statevent";function Ll(a,c){De.call(this,an.STAT_EVENT,a),this.stat=c}P(Ll,De);function je(a){const c=Er();Ue(c,new Ll(c,a))}an.Ma="timingevent";function $l(a,c){De.call(this,an.Ma,a),this.size=c}P($l,De);function Es(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},c)}function bs(){this.g=!0}bs.prototype.xa=function(){this.g=!1};function Dp(a,c,h,p,I,R){a.info(function(){if(a.g)if(R)for(var M="",ae=R.split("&"),Se=0;Se<ae.length;Se++){var te=ae[Se].split("=");if(1<te.length){var Ve=te[0];te=te[1];var Me=Ve.split("_");M=2<=Me.length&&Me[1]=="type"?M+(Ve+"="+te+"&"):M+(Ve+"=redacted&")}}else M=null;else M=R;return"XMLHTTP REQ ("+p+") [attempt "+I+"]: "+c+`
`+h+`
`+M})}function Np(a,c,h,p,I,R,M){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+I+"]: "+c+`
`+h+`
`+R+" "+M})}function Nn(a,c,h,p){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+Mp(a,h)+(p?" "+p:"")})}function Vp(a,c){a.info(function(){return"TIMEOUT: "+c})}bs.prototype.info=function(){};function Mp(a,c){if(!a.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(a=0;a<h.length;a++)if(Array.isArray(h[a])){var p=h[a];if(!(2>p.length)){var I=p[1];if(Array.isArray(I)&&!(1>I.length)){var R=I[0];if(R!="noop"&&R!="stop"&&R!="close")for(var M=1;M<I.length;M++)I[M]=""}}}}return fa(h)}catch{return c}}var br={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Fl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},va;function Tr(){}P(Tr,pa),Tr.prototype.g=function(){return new XMLHttpRequest},Tr.prototype.i=function(){return{}},va=new Tr;function Ot(a,c,h,p){this.j=a,this.i=c,this.l=h,this.R=p||1,this.U=new _s(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ul}function Ul(){this.i=null,this.g="",this.h=!1}var jl={},_a={};function ya(a,c,h){a.L=1,a.v=Rr(gt(c)),a.m=h,a.P=!0,ql(a,null)}function ql(a,c){a.F=Date.now(),Ir(a),a.A=gt(a.v);var h=a.A,p=a.R;Array.isArray(p)||(p=[String(p)]),nc(h.i,"t",p),a.C=0,h=a.j.J,a.h=new Ul,a.g=wc(a.j,h?c:null,!a.m),0<a.O&&(a.M=new Pp(v(a.Y,a,a.g),a.O)),c=a.U,h=a.g,p=a.ca;var I="readystatechange";Array.isArray(I)||(I&&(Dl[0]=I.toString()),I=Dl);for(var R=0;R<I.length;R++){var M=Al(h,I[R],p||c.handleEvent,!1,c.h||c);if(!M)break;c.g[M.key]=M}c=a.H?_(a.H):{},a.m?(a.u||(a.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,c)):(a.u="GET",a.g.ea(a.A,a.u,null,c)),ws(),Dp(a.i,a.u,a.A,a.l,a.R,a.m)}Ot.prototype.ca=function(a){a=a.target;const c=this.M;c&&vt(a)==3?c.j():this.Y(a)},Ot.prototype.Y=function(a){try{if(a==this.g)e:{const Me=vt(this.g);var c=this.g.Ba();const On=this.g.Z();if(!(3>Me)&&(Me!=3||this.g&&(this.h.h||this.g.oa()||cc(this.g)))){this.J||Me!=4||c==7||(c==8||0>=On?ws(3):ws(2)),wa(this);var h=this.g.Z();this.X=h;t:if(zl(this)){var p=cc(this.g);a="";var I=p.length,R=vt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){on(this),Ts(this);var M="";break t}this.h.i=new l.TextDecoder}for(c=0;c<I;c++)this.h.h=!0,a+=this.h.i.decode(p[c],{stream:!(R&&c==I-1)});p.length=0,this.h.g+=a,this.C=0,M=this.h.g}else M=this.g.oa();if(this.o=h==200,Np(this.i,this.u,this.A,this.l,this.R,Me,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ae,Se=this.g;if((ae=Se.g?Se.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!H(ae)){var te=ae;break t}}te=null}if(h=te)Nn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ea(this,h);else{this.o=!1,this.s=3,je(12),on(this),Ts(this);break e}}if(this.P){h=!0;let Ze;for(;!this.J&&this.C<M.length;)if(Ze=Op(this,M),Ze==_a){Me==4&&(this.s=4,je(14),h=!1),Nn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ze==jl){this.s=4,je(15),Nn(this.i,this.l,M,"[Invalid Chunk]"),h=!1;break}else Nn(this.i,this.l,Ze,null),Ea(this,Ze);if(zl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Me!=4||M.length!=0||this.h.h||(this.s=1,je(16),h=!1),this.o=this.o&&h,!h)Nn(this.i,this.l,M,"[Invalid Chunked Response]"),on(this),Ts(this);else if(0<M.length&&!this.W){this.W=!0;var Ve=this.j;Ve.g==this&&Ve.ba&&!Ve.M&&(Ve.j.info("Great, no buffering proxy detected. Bytes received: "+M.length),Ra(Ve),Ve.M=!0,je(11))}}else Nn(this.i,this.l,M,null),Ea(this,M);Me==4&&on(this),this.o&&!this.J&&(Me==4?gc(this.j,this):(this.o=!1,Ir(this)))}else Xp(this.g),h==400&&0<M.indexOf("Unknown SID")?(this.s=3,je(12)):(this.s=0,je(13)),on(this),Ts(this)}}}catch{}finally{}};function zl(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Op(a,c){var h=a.C,p=c.indexOf(`
`,h);return p==-1?_a:(h=Number(c.substring(h,p)),isNaN(h)?jl:(p+=1,p+h>c.length?_a:(c=c.slice(p,p+h),a.C=p+h,c)))}Ot.prototype.cancel=function(){this.J=!0,on(this)};function Ir(a){a.S=Date.now()+a.I,Bl(a,a.I)}function Bl(a,c){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Es(v(a.ba,a),c)}function wa(a){a.B&&(l.clearTimeout(a.B),a.B=null)}Ot.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(Vp(this.i,this.A),this.L!=2&&(ws(),je(17)),on(this),this.s=2,Ts(this)):Bl(this,this.S-a)};function Ts(a){a.j.G==0||a.J||gc(a.j,a)}function on(a){wa(a);var c=a.M;c&&typeof c.ma=="function"&&c.ma(),a.M=null,Nl(a.U),a.g&&(c=a.g,a.g=null,c.abort(),c.ma())}function Ea(a,c){try{var h=a.j;if(h.G!=0&&(h.g==a||ba(h.h,a))){if(!a.K&&ba(h.h,a)&&h.G==3){try{var p=h.Da.g.parse(c)}catch{p=null}if(Array.isArray(p)&&p.length==3){var I=p;if(I[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<a.F)Vr(h),Dr(h);else break e;Sa(h),je(18)}}else h.za=I[1],0<h.za-h.T&&37500>I[2]&&h.F&&h.v==0&&!h.C&&(h.C=Es(v(h.Za,h),6e3));if(1>=Wl(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else cn(h,11)}else if((a.K||h.g==a)&&Vr(h),!H(c))for(I=h.Da.g.parse(c),c=0;c<I.length;c++){let te=I[c];if(h.T=te[0],te=te[1],h.G==2)if(te[0]=="c"){h.K=te[1],h.ia=te[2];const Ve=te[3];Ve!=null&&(h.la=Ve,h.j.info("VER="+h.la));const Me=te[4];Me!=null&&(h.Aa=Me,h.j.info("SVER="+h.Aa));const On=te[5];On!=null&&typeof On=="number"&&0<On&&(p=1.5*On,h.L=p,h.j.info("backChannelRequestTimeoutMs_="+p)),p=h;const Ze=a.g;if(Ze){const Or=Ze.g?Ze.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Or){var R=p.h;R.g||Or.indexOf("spdy")==-1&&Or.indexOf("quic")==-1&&Or.indexOf("h2")==-1||(R.j=R.l,R.g=new Set,R.h&&(Ta(R,R.h),R.h=null))}if(p.D){const Pa=Ze.g?Ze.g.getResponseHeader("X-HTTP-Session-Id"):null;Pa&&(p.ya=Pa,ue(p.I,p.D,Pa))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-a.F,h.j.info("Handshake RTT: "+h.R+"ms")),p=h;var M=a;if(p.qa=yc(p,p.J?p.ia:null,p.W),M.K){Kl(p.h,M);var ae=M,Se=p.L;Se&&(ae.I=Se),ae.B&&(wa(ae),Ir(ae)),p.g=M}else pc(p);0<h.i.length&&Nr(h)}else te[0]!="stop"&&te[0]!="close"||cn(h,7);else h.G==3&&(te[0]=="stop"||te[0]=="close"?te[0]=="stop"?cn(h,7):Aa(h):te[0]!="noop"&&h.l&&h.l.ta(te),h.v=0)}}ws(4)}catch{}}var xp=class{constructor(a,c){this.g=a,this.map=c}};function Hl(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Gl(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Wl(a){return a.h?1:a.g?a.g.size:0}function ba(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function Ta(a,c){a.g?a.g.add(c):a.h=c}function Kl(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}Hl.prototype.cancel=function(){if(this.i=Ql(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Ql(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let c=a.i;for(const h of a.g.values())c=c.concat(h.D);return c}return V(a.i)}function Lp(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var c=[],h=a.length,p=0;p<h;p++)c.push(a[p]);return c}c=[],h=0;for(p in a)c[h++]=a[p];return c}function $p(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var c=[];a=a.length;for(var h=0;h<a;h++)c.push(h);return c}c=[],h=0;for(const p in a)c[h++]=p;return c}}}function Jl(a,c){if(a.forEach&&typeof a.forEach=="function")a.forEach(c,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,c,void 0);else for(var h=$p(a),p=Lp(a),I=p.length,R=0;R<I;R++)c.call(void 0,p[R],h&&h[R],a)}var Yl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Fp(a,c){if(a){a=a.split("&");for(var h=0;h<a.length;h++){var p=a[h].indexOf("="),I=null;if(0<=p){var R=a[h].substring(0,p);I=a[h].substring(p+1)}else R=a[h];c(R,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function ln(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof ln){this.h=a.h,Ar(this,a.j),this.o=a.o,this.g=a.g,Sr(this,a.s),this.l=a.l;var c=a.i,h=new Ss;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),Xl(this,h),this.m=a.m}else a&&(c=String(a).match(Yl))?(this.h=!1,Ar(this,c[1]||"",!0),this.o=Is(c[2]||""),this.g=Is(c[3]||"",!0),Sr(this,c[4]),this.l=Is(c[5]||"",!0),Xl(this,c[6]||"",!0),this.m=Is(c[7]||"")):(this.h=!1,this.i=new Ss(null,this.h))}ln.prototype.toString=function(){var a=[],c=this.j;c&&a.push(As(c,Zl,!0),":");var h=this.g;return(h||c=="file")&&(a.push("//"),(c=this.o)&&a.push(As(c,Zl,!0),"@"),a.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&a.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(As(h,h.charAt(0)=="/"?qp:jp,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",As(h,Bp)),a.join("")};function gt(a){return new ln(a)}function Ar(a,c,h){a.j=h?Is(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function Sr(a,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);a.s=c}else a.s=null}function Xl(a,c,h){c instanceof Ss?(a.i=c,Hp(a.i,a.h)):(h||(c=As(c,zp)),a.i=new Ss(c,a.h))}function ue(a,c,h){a.i.set(c,h)}function Rr(a){return ue(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Is(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function As(a,c,h){return typeof a=="string"?(a=encodeURI(a).replace(c,Up),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Up(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Zl=/[#\/\?@]/g,jp=/[#\?:]/g,qp=/[#\?]/g,zp=/[#\?@]/g,Bp=/#/g;function Ss(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function xt(a){a.g||(a.g=new Map,a.h=0,a.i&&Fp(a.i,function(c,h){a.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=Ss.prototype,n.add=function(a,c){xt(this),this.i=null,a=Vn(this,a);var h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(c),this.h+=1,this};function ec(a,c){xt(a),c=Vn(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function tc(a,c){return xt(a),c=Vn(a,c),a.g.has(c)}n.forEach=function(a,c){xt(this),this.g.forEach(function(h,p){h.forEach(function(I){a.call(c,I,p,this)},this)},this)},n.na=function(){xt(this);const a=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let p=0;p<c.length;p++){const I=a[p];for(let R=0;R<I.length;R++)h.push(c[p])}return h},n.V=function(a){xt(this);let c=[];if(typeof a=="string")tc(this,a)&&(c=c.concat(this.g.get(Vn(this,a))));else{a=Array.from(this.g.values());for(let h=0;h<a.length;h++)c=c.concat(a[h])}return c},n.set=function(a,c){return xt(this),this.i=null,a=Vn(this,a),tc(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},n.get=function(a,c){return a?(a=this.V(a),0<a.length?String(a[0]):c):c};function nc(a,c,h){ec(a,c),0<h.length&&(a.i=null,a.g.set(Vn(a,c),V(h)),a.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var p=c[h];const R=encodeURIComponent(String(p)),M=this.V(p);for(p=0;p<M.length;p++){var I=R;M[p]!==""&&(I+="="+encodeURIComponent(String(M[p]))),a.push(I)}}return this.i=a.join("&")};function Vn(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function Hp(a,c){c&&!a.j&&(xt(a),a.i=null,a.g.forEach(function(h,p){var I=p.toLowerCase();p!=I&&(ec(this,p),nc(this,I,h))},a)),a.j=c}function Gp(a,c){const h=new bs;if(l.Image){const p=new Image;p.onload=S(Lt,h,"TestLoadImage: loaded",!0,c,p),p.onerror=S(Lt,h,"TestLoadImage: error",!1,c,p),p.onabort=S(Lt,h,"TestLoadImage: abort",!1,c,p),p.ontimeout=S(Lt,h,"TestLoadImage: timeout",!1,c,p),l.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else c(!1)}function Wp(a,c){const h=new bs,p=new AbortController,I=setTimeout(()=>{p.abort(),Lt(h,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:p.signal}).then(R=>{clearTimeout(I),R.ok?Lt(h,"TestPingServer: ok",!0,c):Lt(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(I),Lt(h,"TestPingServer: error",!1,c)})}function Lt(a,c,h,p,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),p(h)}catch{}}function Kp(){this.g=new kp}function Qp(a,c,h){const p=h||"";try{Jl(a,function(I,R){let M=I;d(I)&&(M=fa(I)),c.push(p+R+"="+encodeURIComponent(M))})}catch(I){throw c.push(p+"type="+encodeURIComponent("_badmap")),I}}function Pr(a){this.l=a.Ub||null,this.j=a.eb||!1}P(Pr,pa),Pr.prototype.g=function(){return new Cr(this.l,this.j)},Pr.prototype.i=(function(a){return function(){return a}})({});function Cr(a,c){Ne.call(this),this.D=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}P(Cr,Ne),n=Cr.prototype,n.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=c,this.readyState=1,Ps(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(c.body=a),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Rs(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ps(this)),this.g&&(this.readyState=3,Ps(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;sc(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function sc(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?Rs(this):Ps(this),this.readyState==3&&sc(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Rs(this))},n.Qa=function(a){this.g&&(this.response=a,Rs(this))},n.ga=function(){this.g&&Rs(this)};function Rs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ps(a)}n.setRequestHeader=function(a,c){this.u.append(a,c)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=c.next();return a.join(`\r
`)};function Ps(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Cr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function rc(a){let c="";return ie(a,function(h,p){c+=p,c+=":",c+=h,c+=`\r
`}),c}function Ia(a,c,h){e:{for(p in h){var p=!1;break e}p=!0}p||(h=rc(h),typeof a=="string"?h!=null&&encodeURIComponent(String(h)):ue(a,c,h))}function pe(a){Ne.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}P(pe,Ne);var Jp=/^https?$/i,Yp=["POST","PUT"];n=pe.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,c,h,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():va.g(),this.v=this.o?Vl(this.o):Vl(va),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(R){ic(this,R);return}if(a=h||"",h=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var I in p)h.set(I,p[I]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(const R of p.keys())h.set(R,p.get(R));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(h.keys()).find(R=>R.toLowerCase()=="content-type"),I=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(Yp,c,void 0))||p||I||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[R,M]of h)this.g.setRequestHeader(R,M);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{lc(this),this.u=!0,this.g.send(a),this.u=!1}catch(R){ic(this,R)}};function ic(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.m=5,ac(a),kr(a)}function ac(a){a.A||(a.A=!0,Ue(a,"complete"),Ue(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Ue(this,"complete"),Ue(this,"abort"),kr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),kr(this,!0)),pe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?oc(this):this.bb())},n.bb=function(){oc(this)};function oc(a){if(a.h&&typeof o<"u"&&(!a.v[1]||vt(a)!=4||a.Z()!=2)){if(a.u&&vt(a)==4)Cl(a.Ea,0,a);else if(Ue(a,"readystatechange"),vt(a)==4){a.h=!1;try{const M=a.Z();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var p;if(p=M===0){var I=String(a.D).match(Yl)[1]||null;!I&&l.self&&l.self.location&&(I=l.self.location.protocol.slice(0,-1)),p=!Jp.test(I?I.toLowerCase():"")}h=p}if(h)Ue(a,"complete"),Ue(a,"success");else{a.m=6;try{var R=2<vt(a)?a.g.statusText:""}catch{R=""}a.l=R+" ["+a.Z()+"]",ac(a)}}finally{kr(a)}}}}function kr(a,c){if(a.g){lc(a);const h=a.g,p=a.v[0]?()=>{}:null;a.g=null,a.v=null,c||Ue(a,"ready");try{h.onreadystatechange=p}catch{}}}function lc(a){a.I&&(l.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function vt(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<vt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),Cp(c)}};function cc(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Xp(a){const c={};a=(a.g&&2<=vt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(H(a[p]))continue;var h=T(a[p]);const I=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const R=c[I]||[];c[I]=R,R.push(h)}b(c,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Cs(a,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||c}function uc(a){this.Aa=0,this.i=[],this.j=new bs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Cs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Cs("baseRetryDelayMs",5e3,a),this.cb=Cs("retryDelaySeedMs",1e4,a),this.Wa=Cs("forwardChannelMaxRetries",2,a),this.wa=Cs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Hl(a&&a.concurrentRequestLimit),this.Da=new Kp,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=uc.prototype,n.la=8,n.G=1,n.connect=function(a,c,h,p){je(0),this.W=a,this.H=c||{},h&&p!==void 0&&(this.H.OSID=h,this.H.OAID=p),this.F=this.X,this.I=yc(this,null,this.W),Nr(this)};function Aa(a){if(hc(a),a.G==3){var c=a.U++,h=gt(a.I);if(ue(h,"SID",a.K),ue(h,"RID",c),ue(h,"TYPE","terminate"),ks(a,h),c=new Ot(a,a.j,c),c.L=2,c.v=Rr(gt(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=wc(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Ir(c)}_c(a)}function Dr(a){a.g&&(Ra(a),a.g.cancel(),a.g=null)}function hc(a){Dr(a),a.u&&(l.clearTimeout(a.u),a.u=null),Vr(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function Nr(a){if(!Gl(a.h)&&!a.s){a.s=!0;var c=a.Ga;ms||Il(),gs||(ms(),gs=!0),ia.add(c,a),a.B=0}}function Zp(a,c){return Wl(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=c.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Es(v(a.Ga,a,c),vc(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const I=new Ot(this,this.j,a);let R=this.o;if(this.S&&(R?(R=_(R),E(R,this.S)):R=this.S),this.m!==null||this.O||(I.H=R,R=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var p=this.i[h];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(c+=p,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=fc(this,I,c),h=gt(this.I),ue(h,"RID",a),ue(h,"CVER",22),this.D&&ue(h,"X-HTTP-Session-Id",this.D),ks(this,h),R&&(this.O?c="headers="+encodeURIComponent(String(rc(R)))+"&"+c:this.m&&Ia(h,this.m,R)),Ta(this.h,I),this.Ua&&ue(h,"TYPE","init"),this.P?(ue(h,"$req",c),ue(h,"SID","null"),I.T=!0,ya(I,h,null)):ya(I,h,c),this.G=2}}else this.G==3&&(a?dc(this,a):this.i.length==0||Gl(this.h)||dc(this))};function dc(a,c){var h;c?h=c.l:h=a.U++;const p=gt(a.I);ue(p,"SID",a.K),ue(p,"RID",h),ue(p,"AID",a.T),ks(a,p),a.m&&a.o&&Ia(p,a.m,a.o),h=new Ot(a,a.j,h,a.B+1),a.m===null&&(h.H=a.o),c&&(a.i=c.D.concat(a.i)),c=fc(a,h,1e3),h.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Ta(a.h,h),ya(h,p,c)}function ks(a,c){a.H&&ie(a.H,function(h,p){ue(c,p,h)}),a.l&&Jl({},function(h,p){ue(c,p,h)})}function fc(a,c,h){h=Math.min(a.i.length,h);var p=a.l?v(a.l.Na,a.l,a):null;e:{var I=a.i;let R=-1;for(;;){const M=["count="+h];R==-1?0<h?(R=I[0].g,M.push("ofs="+R)):R=0:M.push("ofs="+R);let ae=!0;for(let Se=0;Se<h;Se++){let te=I[Se].g;const Ve=I[Se].map;if(te-=R,0>te)R=Math.max(0,I[Se].g-100),ae=!1;else try{Qp(Ve,M,"req"+te+"_")}catch{p&&p(Ve)}}if(ae){p=M.join("&");break e}}}return a=a.i.splice(0,h),c.D=a,p}function pc(a){if(!a.g&&!a.u){a.Y=1;var c=a.Fa;ms||Il(),gs||(ms(),gs=!0),ia.add(c,a),a.v=0}}function Sa(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Es(v(a.Fa,a),vc(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,mc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Es(v(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,je(10),Dr(this),mc(this))};function Ra(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function mc(a){a.g=new Ot(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var c=gt(a.qa);ue(c,"RID","rpc"),ue(c,"SID",a.K),ue(c,"AID",a.T),ue(c,"CI",a.F?"0":"1"),!a.F&&a.ja&&ue(c,"TO",a.ja),ue(c,"TYPE","xmlhttp"),ks(a,c),a.m&&a.o&&Ia(c,a.m,a.o),a.L&&(a.g.I=a.L);var h=a.g;a=a.ia,h.L=1,h.v=Rr(gt(c)),h.m=null,h.P=!0,ql(h,a)}n.Za=function(){this.C!=null&&(this.C=null,Dr(this),Sa(this),je(19))};function Vr(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function gc(a,c){var h=null;if(a.g==c){Vr(a),Ra(a),a.g=null;var p=2}else if(ba(a.h,c))h=c.D,Kl(a.h,c),p=1;else return;if(a.G!=0){if(c.o)if(p==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var I=a.B;p=Er(),Ue(p,new $l(p,h)),Nr(a)}else pc(a);else if(I=c.s,I==3||I==0&&0<c.X||!(p==1&&Zp(a,c)||p==2&&Sa(a)))switch(h&&0<h.length&&(c=a.h,c.i=c.i.concat(h)),I){case 1:cn(a,5);break;case 4:cn(a,10);break;case 3:cn(a,6);break;default:cn(a,2)}}}function vc(a,c){let h=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(h*=2),h*c}function cn(a,c){if(a.j.info("Error code "+c),c==2){var h=v(a.fb,a),p=a.Xa;const I=!p;p=new ln(p||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Ar(p,"https"),Rr(p),I?Gp(p.toString(),h):Wp(p.toString(),h)}else je(2);a.G=0,a.l&&a.l.sa(c),_c(a),hc(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),je(2)):(this.j.info("Failed to ping google.com"),je(1))};function _c(a){if(a.G=0,a.ka=[],a.l){const c=Ql(a.h);(c.length!=0||a.i.length!=0)&&(N(a.ka,c),N(a.ka,a.i),a.h.i.length=0,V(a.i),a.i.length=0),a.l.ra()}}function yc(a,c,h){var p=h instanceof ln?gt(h):new ln(h);if(p.g!="")c&&(p.g=c+"."+p.g),Sr(p,p.s);else{var I=l.location;p=I.protocol,c=c?c+"."+I.hostname:I.hostname,I=+I.port;var R=new ln(null);p&&Ar(R,p),c&&(R.g=c),I&&Sr(R,I),h&&(R.l=h),p=R}return h=a.D,c=a.ya,h&&c&&ue(p,h,c),ue(p,"VER",a.la),ks(a,p),p}function wc(a,c,h){if(c&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Ca&&!a.pa?new pe(new Pr({eb:h})):new pe(a.pa),c.Ha(a.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Ec(){}n=Ec.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Mr(){}Mr.prototype.g=function(a,c){return new Ke(a,c)};function Ke(a,c){Ne.call(this),this.g=new uc(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(a?a["X-WebChannel-Client-Profile"]=c.va:a={"X-WebChannel-Client-Profile":c.va}),this.g.S=a,(a=c&&c.Sb)&&!H(a)&&(this.g.m=a),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!H(c)&&(this.g.D=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new Mn(this)}P(Ke,Ne),Ke.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Ke.prototype.close=function(){Aa(this.g)},Ke.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.u&&(h={},h.__data__=fa(a),a=h);c.i.push(new xp(c.Ya++,a)),c.G==3&&Nr(c)},Ke.prototype.N=function(){this.g.l=null,delete this.j,Aa(this.g),delete this.g,Ke.aa.N.call(this)};function bc(a){ma.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){e:{for(const h in c){a=h;break e}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}P(bc,ma);function Tc(){ga.call(this),this.status=1}P(Tc,ga);function Mn(a){this.g=a}P(Mn,Ec),Mn.prototype.ua=function(){Ue(this.g,"a")},Mn.prototype.ta=function(a){Ue(this.g,new bc(a))},Mn.prototype.sa=function(a){Ue(this.g,new Tc)},Mn.prototype.ra=function(){Ue(this.g,"b")},Mr.prototype.createWebChannel=Mr.prototype.g,Ke.prototype.send=Ke.prototype.o,Ke.prototype.open=Ke.prototype.m,Ke.prototype.close=Ke.prototype.close,fd=function(){return new Mr},dd=function(){return Er()},hd=an,Za={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},br.NO_ERROR=0,br.TIMEOUT=8,br.HTTP_ERROR=6,Qr=br,Fl.COMPLETE="complete",ud=Fl,Ml.EventType=ys,ys.OPEN="a",ys.CLOSE="b",ys.ERROR="c",ys.MESSAGE="d",Ne.prototype.listen=Ne.prototype.K,Ms=Ml,pe.prototype.listenOnce=pe.prototype.L,pe.prototype.getLastError=pe.prototype.Ka,pe.prototype.getLastErrorCode=pe.prototype.Ba,pe.prototype.getStatus=pe.prototype.Z,pe.prototype.getResponseJson=pe.prototype.Oa,pe.prototype.getResponseText=pe.prototype.oa,pe.prototype.send=pe.prototype.ea,pe.prototype.setWithCredentials=pe.prototype.Ha,cd=pe}).apply(typeof Lr<"u"?Lr:typeof self<"u"?self:typeof window<"u"?window:{});const tu="@firebase/firestore",nu="4.8.0";/**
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
 */class xe{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}xe.UNAUTHENTICATED=new xe(null),xe.GOOGLE_CREDENTIALS=new xe("google-credentials-uid"),xe.FIRST_PARTY=new xe("first-party-uid"),xe.MOCK_USER=new xe("mock-user");/**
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
 */let is="11.10.0";/**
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
 */const En=new yo("@firebase/firestore");function xn(){return En.logLevel}function $(n,...e){if(En.logLevel<=Y.DEBUG){const t=e.map(Vo);En.debug(`Firestore (${is}): ${n}`,...t)}}function Rt(n,...e){if(En.logLevel<=Y.ERROR){const t=e.map(Vo);En.error(`Firestore (${is}): ${n}`,...t)}}function Qt(n,...e){if(En.logLevel<=Y.WARN){const t=e.map(Vo);En.warn(`Firestore (${is}): ${n}`,...t)}}function Vo(n){if(typeof n=="string")return n;try{/**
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
 */function z(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,pd(n,s,t)}function pd(n,e,t){let s=`FIRESTORE (${is}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Rt(s),new Error(s)}function se(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||pd(e,r,s)}function Q(n,e){return n}/**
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
 */const C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class L extends Ct{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class bt{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class md{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class ay{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(xe.UNAUTHENTICATED)))}shutdown(){}}class oy{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class ly{constructor(e){this.t=e,this.currentUser=xe.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){se(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let i=new bt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new bt,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{$("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):($("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new bt)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?($("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(se(typeof s.accessToken=="string",31837,{l:s}),new md(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return se(e===null||typeof e=="string",2055,{h:e}),new xe(e)}}class cy{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=xe.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class uy{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new cy(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(xe.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class su{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class hy{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,qe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){se(this.o===void 0,3512);const s=i=>{i.error!=null&&$("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,$("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{$("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):$("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new su(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(se(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new su(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function dy(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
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
 */function gd(){return new TextEncoder}/**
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
 */class Mo{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=dy(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}}function J(n,e){return n<e?-1:n>e?1:0}function eo(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return J(s,r);{const i=gd(),o=fy(i.encode(ru(n,t)),i.encode(ru(e,t)));return o!==0?o:J(s,r)}}t+=s>65535?2:1}return J(n.length,e.length)}function ru(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function fy(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return J(n[t],e[t]);return J(n.length,e.length)}function Gn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}/**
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
 */const iu="__name__";class at{constructor(e,t,s){t===void 0?t=0:t>e.length&&z(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&z(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return at.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof at?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let r=0;r<s;r++){const i=at.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return J(e.length,t.length)}static compareSegments(e,t){const s=at.isNumericId(e),r=at.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?at.extractNumericId(e).compare(at.extractNumericId(t)):eo(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Wt.fromString(e.substring(4,e.length-2))}}class oe extends at{construct(e,t,s){return new oe(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new L(C.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new oe(t)}static emptyPath(){return new oe([])}}const py=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Ce extends at{construct(e,t,s){return new Ce(e,t,s)}static isValidIdentifier(e){return py.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Ce.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===iu}static keyField(){return new Ce([iu])}static fromServerFormat(e){const t=[];let s="",r=0;const i=()=>{if(s.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new L(C.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(s+=l,r++):(i(),r++)}if(i(),o)throw new L(C.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Ce(t)}static emptyPath(){return new Ce([])}}/**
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
 */class j{constructor(e){this.path=e}static fromPath(e){return new j(oe.fromString(e))}static fromName(e){return new j(oe.fromString(e).popFirst(5))}static empty(){return new j(oe.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&oe.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return oe.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new j(new oe(e.slice()))}}/**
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
 */function vd(n,e,t){if(!t)throw new L(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function my(n,e,t,s){if(e===!0&&s===!0)throw new L(C.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function au(n){if(!j.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function ou(n){if(j.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function _d(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Vi(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":z(12329,{type:typeof n})}function st(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Vi(n);throw new L(C.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function gy(n,e){if(e<=0)throw new L(C.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function be(n,e){const t={typeString:n};return e&&(t.value=e),t}function ur(n,e){if(!_d(n))throw new L(C.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new L(C.INVALID_ARGUMENT,t);return!0}/**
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
 */const lu=-62135596800,cu=1e6;class he{static now(){return he.fromMillis(Date.now())}static fromDate(e){return he.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*cu);return new he(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<lu)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/cu}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:he._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ur(e,he._jsonSchema))return new he(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-lu;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}he._jsonSchemaVersion="firestore/timestamp/1.0",he._jsonSchema={type:be("string",he._jsonSchemaVersion),seconds:be("number"),nanoseconds:be("number")};/**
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
 */class K{static fromTimestamp(e){return new K(e)}static min(){return new K(new he(0,0))}static max(){return new K(new he(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Js=-1;function vy(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=K.fromTimestamp(s===1e9?new he(t+1,0):new he(t,s));return new Jt(r,j.empty(),e)}function _y(n){return new Jt(n.readTime,n.key,Js)}class Jt{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Jt(K.min(),j.empty(),Js)}static max(){return new Jt(K.max(),j.empty(),Js)}}function yy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:J(n.largestBatchId,e.largestBatchId))}/**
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
 */const wy="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Ey{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function as(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==wy)throw n;$("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class k{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new k(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof k?t:k.resolve(t)}catch(t){return k.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):k.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):k.reject(t)}static resolve(e){return new k(((t,s)=>{t(e)}))}static reject(e){return new k(((t,s)=>{s(e)}))}static waitFor(e){return new k(((t,s)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&t()}),(u=>s(u)))})),o=!0,i===r&&t()}))}static or(e){let t=k.resolve(!1);for(const s of e)t=t.next((r=>r?k.resolve(r):s()));return t}static forEach(e,t){const s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new k(((s,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const d=u;t(e[d]).next((f=>{o[d]=f,++l,l===i&&s(o)}),(f=>r(f)))}}))}static doWhile(e,t){return new k(((s,r)=>{const i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}}function by(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function os(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Mi{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Mi.ue=-1;/**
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
 */const Oo=-1;function Oi(n){return n==null}function ui(n){return n===0&&1/n==-1/0}function Ty(n){return typeof n=="number"&&Number.isInteger(n)&&!ui(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const yd="";function Iy(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=uu(e)),e=Ay(n.get(t),e);return uu(e)}function Ay(n,e){let t=e;const s=n.length;for(let r=0;r<s;r++){const i=n.charAt(r);switch(i){case"\0":t+="";break;case yd:t+="";break;default:t+=i}}return t}function uu(n){return n+yd+""}/**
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
 */function hu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function sn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function wd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class fe{constructor(e,t){this.comparator=e,this.root=t||Re.EMPTY}insert(e,t){return new fe(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Re.BLACK,null,null))}remove(e){return new fe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Re.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new $r(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new $r(this.root,e,this.comparator,!1)}getReverseIterator(){return new $r(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new $r(this.root,e,this.comparator,!0)}}class $r{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Re{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??Re.RED,this.left=r??Re.EMPTY,this.right=i??Re.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new Re(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Re.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return Re.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Re.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Re.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw z(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw z(27949);return e+(this.isRed()?0:1)}}Re.EMPTY=null,Re.RED=!0,Re.BLACK=!1;Re.EMPTY=new class{constructor(){this.size=0}get key(){throw z(57766)}get value(){throw z(16141)}get color(){throw z(16727)}get left(){throw z(29726)}get right(){throw z(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new Re(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Ie{constructor(e){this.comparator=e,this.data=new fe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new du(this.data.getIterator())}getIteratorFrom(e){return new du(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof Ie)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new Ie(this.comparator);return t.data=e,t}}class du{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Qe{constructor(e){this.fields=e,e.sort(Ce.comparator)}static empty(){return new Qe([])}unionWith(e){let t=new Ie(Ce.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new Qe(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Gn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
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
 */class Ed extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class ke{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Ed("Invalid base64 string: "+i):i}})(e);return new ke(t)}static fromUint8Array(e){const t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new ke(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}ke.EMPTY_BYTE_STRING=new ke("");const Sy=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Yt(n){if(se(!!n,39018),typeof n=="string"){let e=0;const t=Sy.exec(n);if(se(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ve(n.seconds),nanos:ve(n.nanos)}}function ve(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Xt(n){return typeof n=="string"?ke.fromBase64String(n):ke.fromUint8Array(n)}/**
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
 */const bd="server_timestamp",Td="__type__",Id="__previous_value__",Ad="__local_write_time__";function xo(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Td])===null||t===void 0?void 0:t.stringValue)===bd}function xi(n){const e=n.mapValue.fields[Id];return xo(e)?xi(e):e}function Ys(n){const e=Yt(n.mapValue.fields[Ad].timestampValue);return new he(e.seconds,e.nanos)}/**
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
 */class Ry{constructor(e,t,s,r,i,o,l,u,d,f){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}}const hi="(default)";class Xs{constructor(e,t){this.projectId=e,this.database=t||hi}static empty(){return new Xs("","")}get isDefaultDatabase(){return this.database===hi}isEqual(e){return e instanceof Xs&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Sd="__type__",Py="__max__",Fr={mapValue:{}},Rd="__vector__",di="value";function Zt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?xo(n)?4:ky(n)?9007199254740991:Cy(n)?10:11:z(28295,{value:n})}function pt(n,e){if(n===e)return!0;const t=Zt(n);if(t!==Zt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Ys(n).isEqual(Ys(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const o=Yt(r.timestampValue),l=Yt(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return Xt(r.bytesValue).isEqual(Xt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return ve(r.geoPointValue.latitude)===ve(i.geoPointValue.latitude)&&ve(r.geoPointValue.longitude)===ve(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return ve(r.integerValue)===ve(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const o=ve(r.doubleValue),l=ve(i.doubleValue);return o===l?ui(o)===ui(l):isNaN(o)&&isNaN(l)}return!1})(n,e);case 9:return Gn(n.arrayValue.values||[],e.arrayValue.values||[],pt);case 10:case 11:return(function(r,i){const o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(hu(o)!==hu(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!pt(o[u],l[u])))return!1;return!0})(n,e);default:return z(52216,{left:n})}}function Zs(n,e){return(n.values||[]).find((t=>pt(t,e)))!==void 0}function Wn(n,e){if(n===e)return 0;const t=Zt(n),s=Zt(e);if(t!==s)return J(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const l=ve(i.integerValue||i.doubleValue),u=ve(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(n,e);case 3:return fu(n.timestampValue,e.timestampValue);case 4:return fu(Ys(n),Ys(e));case 5:return eo(n.stringValue,e.stringValue);case 6:return(function(i,o){const l=Xt(i),u=Xt(o);return l.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const f=J(l[d],u[d]);if(f!==0)return f}return J(l.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const l=J(ve(i.latitude),ve(o.latitude));return l!==0?l:J(ve(i.longitude),ve(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return pu(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var l,u,d,f;const g=i.fields||{},v=o.fields||{},S=(l=g[di])===null||l===void 0?void 0:l.arrayValue,P=(u=v[di])===null||u===void 0?void 0:u.arrayValue,V=J(((d=S==null?void 0:S.values)===null||d===void 0?void 0:d.length)||0,((f=P==null?void 0:P.values)===null||f===void 0?void 0:f.length)||0);return V!==0?V:pu(S,P)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===Fr.mapValue&&o===Fr.mapValue)return 0;if(i===Fr.mapValue)return 1;if(o===Fr.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),d=o.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let g=0;g<u.length&&g<f.length;++g){const v=eo(u[g],f[g]);if(v!==0)return v;const S=Wn(l[u[g]],d[f[g]]);if(S!==0)return S}return J(u.length,f.length)})(n.mapValue,e.mapValue);default:throw z(23264,{le:t})}}function fu(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return J(n,e);const t=Yt(n),s=Yt(e),r=J(t.seconds,s.seconds);return r!==0?r:J(t.nanos,s.nanos)}function pu(n,e){const t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){const i=Wn(t[r],s[r]);if(i)return i}return J(t.length,s.length)}function Kn(n){return to(n)}function to(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=Yt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Xt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return j.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(const i of t.values||[])r?r=!1:s+=",",s+=to(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const o of s)i?i=!1:r+=",",r+=`${o}:${to(t.fields[o])}`;return r+"}"})(n.mapValue):z(61005,{value:n})}function Jr(n){switch(Zt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=xi(n);return e?16+Jr(e):16;case 5:return 2*n.stringValue.length;case 6:return Xt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Jr(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return sn(s.fields,((i,o)=>{r+=i.length+Jr(o)})),r})(n.mapValue);default:throw z(13486,{value:n})}}function mu(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function no(n){return!!n&&"integerValue"in n}function Lo(n){return!!n&&"arrayValue"in n}function gu(n){return!!n&&"nullValue"in n}function vu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Yr(n){return!!n&&"mapValue"in n}function Cy(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[Sd])===null||t===void 0?void 0:t.stringValue)===Rd}function qs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return sn(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=qs(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=qs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function ky(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Py}/**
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
 */class Ge{constructor(e){this.value=e}static empty(){return new Ge({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Yr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=qs(t)}setAll(e){let t=Ce.emptyPath(),s={},r=[];e.forEach(((o,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=l.popLast()}o?s[l.lastSegment()]=qs(o):r.push(l.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){const t=this.field(e.popLast());Yr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return pt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Yr(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){sn(t,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new Ge(qs(this.value))}}function Pd(n){const e=[];return sn(n.fields,((t,s)=>{const r=new Ce([t]);if(Yr(s)){const i=Pd(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new Qe(e)}/**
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
 */class Le{constructor(e,t,s,r,i,o,l){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new Le(e,0,K.min(),K.min(),K.min(),Ge.empty(),0)}static newFoundDocument(e,t,s,r){return new Le(e,1,t,K.min(),s,r,0)}static newNoDocument(e,t){return new Le(e,2,t,K.min(),K.min(),Ge.empty(),0)}static newUnknownDocument(e,t){return new Le(e,3,t,K.min(),K.min(),Ge.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(K.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ge.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ge.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=K.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Le&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Le(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class fi{constructor(e,t){this.position=e,this.inclusive=t}}function _u(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){const i=e[r],o=n.position[r];if(i.field.isKeyField()?s=j.comparator(j.fromName(o.referenceValue),t.key):s=Wn(o,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function yu(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!pt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class pi{constructor(e,t="asc"){this.field=e,this.dir=t}}function Dy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Cd{}class Ee extends Cd{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Vy(e,t,s):t==="array-contains"?new xy(e,s):t==="in"?new Ly(e,s):t==="not-in"?new $y(e,s):t==="array-contains-any"?new Fy(e,s):new Ee(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new My(e,s):new Oy(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Wn(t,this.value)):t!==null&&Zt(this.value)===Zt(t)&&this.matchesComparison(Wn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class rt extends Cd{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new rt(e,t)}matches(e){return kd(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function kd(n){return n.op==="and"}function Dd(n){return Ny(n)&&kd(n)}function Ny(n){for(const e of n.filters)if(e instanceof rt)return!1;return!0}function so(n){if(n instanceof Ee)return n.field.canonicalString()+n.op.toString()+Kn(n.value);if(Dd(n))return n.filters.map((e=>so(e))).join(",");{const e=n.filters.map((t=>so(t))).join(",");return`${n.op}(${e})`}}function Nd(n,e){return n instanceof Ee?(function(s,r){return r instanceof Ee&&s.op===r.op&&s.field.isEqual(r.field)&&pt(s.value,r.value)})(n,e):n instanceof rt?(function(s,r){return r instanceof rt&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,l)=>i&&Nd(o,r.filters[l])),!0):!1})(n,e):void z(19439)}function Vd(n){return n instanceof Ee?(function(t){return`${t.field.canonicalString()} ${t.op} ${Kn(t.value)}`})(n):n instanceof rt?(function(t){return t.op.toString()+" {"+t.getFilters().map(Vd).join(" ,")+"}"})(n):"Filter"}class Vy extends Ee{constructor(e,t,s){super(e,t,s),this.key=j.fromName(s.referenceValue)}matches(e){const t=j.comparator(e.key,this.key);return this.matchesComparison(t)}}class My extends Ee{constructor(e,t){super(e,"in",t),this.keys=Md("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class Oy extends Ee{constructor(e,t){super(e,"not-in",t),this.keys=Md("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function Md(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>j.fromName(s.referenceValue)))}class xy extends Ee{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Lo(t)&&Zs(t.arrayValue,this.value)}}class Ly extends Ee{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Zs(this.value.arrayValue,t)}}class $y extends Ee{constructor(e,t){super(e,"not-in",t)}matches(e){if(Zs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Zs(this.value.arrayValue,t)}}class Fy extends Ee{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Lo(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Zs(this.value.arrayValue,s)))}}/**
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
 */class Uy{constructor(e,t=null,s=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Pe=null}}function wu(n,e=null,t=[],s=[],r=null,i=null,o=null){return new Uy(n,e,t,s,r,i,o)}function $o(n){const e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>so(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),Oi(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Kn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Kn(s))).join(",")),e.Pe=t}return e.Pe}function Fo(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Dy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Nd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!yu(n.startAt,e.startAt)&&yu(n.endAt,e.endAt)}function ro(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class hr{constructor(e,t=null,s=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function jy(n,e,t,s,r,i,o,l){return new hr(n,e,t,s,r,i,o,l)}function Uo(n){return new hr(n)}function Eu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Od(n){return n.collectionGroup!==null}function zs(n){const e=Q(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new Ie(Ce.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new pi(i,s))})),t.has(Ce.keyField().canonicalString())||e.Te.push(new pi(Ce.keyField(),s))}return e.Te}function ct(n){const e=Q(n);return e.Ie||(e.Ie=qy(e,zs(n))),e.Ie}function qy(n,e){if(n.limitType==="F")return wu(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{const i=r.dir==="desc"?"asc":"desc";return new pi(r.field,i)}));const t=n.endAt?new fi(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new fi(n.startAt.position,n.startAt.inclusive):null;return wu(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function io(n,e){const t=n.filters.concat([e]);return new hr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function mi(n,e,t){return new hr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Li(n,e){return Fo(ct(n),ct(e))&&n.limitType===e.limitType}function xd(n){return`${$o(ct(n))}|lt:${n.limitType}`}function Ln(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>Vd(r))).join(", ")}]`),Oi(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Kn(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Kn(r))).join(",")),`Target(${s})`})(ct(n))}; limitType=${n.limitType})`}function $i(n,e){return e.isFoundDocument()&&(function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):j.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(const i of zs(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(o,l,u){const d=_u(o,l,u);return o.inclusive?d<=0:d<0})(s.startAt,zs(s),r)||s.endAt&&!(function(o,l,u){const d=_u(o,l,u);return o.inclusive?d>=0:d>0})(s.endAt,zs(s),r))})(n,e)}function zy(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Ld(n){return(e,t)=>{let s=!1;for(const r of zs(n)){const i=By(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function By(n,e,t){const s=n.field.isKeyField()?j.comparator(e.key,t.key):(function(i,o,l){const u=o.data.field(i),d=l.data.field(i);return u!==null&&d!==null?Wn(u,d):z(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return z(19790,{direction:n.dir})}}/**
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
 */class Rn{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){sn(this.inner,((t,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return wd(this.inner)}size(){return this.innerSize}}/**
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
 */const Hy=new fe(j.comparator);function Pt(){return Hy}const $d=new fe(j.comparator);function Os(...n){let e=$d;for(const t of n)e=e.insert(t.key,t);return e}function Fd(n){let e=$d;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function fn(){return Bs()}function Ud(){return Bs()}function Bs(){return new Rn((n=>n.toString()),((n,e)=>n.isEqual(e)))}const Gy=new fe(j.comparator),Wy=new Ie(j.comparator);function X(...n){let e=Wy;for(const t of n)e=e.add(t);return e}const Ky=new Ie(J);function Qy(){return Ky}/**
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
 */function jo(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ui(e)?"-0":e}}function jd(n){return{integerValue:""+n}}function Jy(n,e){return Ty(e)?jd(e):jo(n,e)}/**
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
 */class Fi{constructor(){this._=void 0}}function Yy(n,e,t){return n instanceof er?(function(r,i){const o={fields:{[Td]:{stringValue:bd},[Ad]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&xo(i)&&(i=xi(i)),i&&(o.fields[Id]=i),{mapValue:o}})(t,e):n instanceof Qn?zd(n,e):n instanceof Jn?Bd(n,e):(function(r,i){const o=qd(r,i),l=bu(o)+bu(r.Ee);return no(o)&&no(r.Ee)?jd(l):jo(r.serializer,l)})(n,e)}function Xy(n,e,t){return n instanceof Qn?zd(n,e):n instanceof Jn?Bd(n,e):t}function qd(n,e){return n instanceof gi?(function(s){return no(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}class er extends Fi{}class Qn extends Fi{constructor(e){super(),this.elements=e}}function zd(n,e){const t=Hd(e);for(const s of n.elements)t.some((r=>pt(r,s)))||t.push(s);return{arrayValue:{values:t}}}class Jn extends Fi{constructor(e){super(),this.elements=e}}function Bd(n,e){let t=Hd(e);for(const s of n.elements)t=t.filter((r=>!pt(r,s)));return{arrayValue:{values:t}}}class gi extends Fi{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function bu(n){return ve(n.integerValue||n.doubleValue)}function Hd(n){return Lo(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class qo{constructor(e,t){this.field=e,this.transform=t}}function Zy(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof Qn&&r instanceof Qn||s instanceof Jn&&r instanceof Jn?Gn(s.elements,r.elements,pt):s instanceof gi&&r instanceof gi?pt(s.Ee,r.Ee):s instanceof er&&r instanceof er})(n.transform,e.transform)}class e0{constructor(e,t){this.version=e,this.transformResults=t}}class We{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new We}static exists(e){return new We(void 0,e)}static updateTime(e){return new We(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Xr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ui{}function Gd(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ji(n.key,We.none()):new dr(n.key,n.data,We.none());{const t=n.data,s=Ge.empty();let r=new Ie(Ce.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new rn(n.key,s,new Qe(r.toArray()),We.none())}}function t0(n,e,t){n instanceof dr?(function(r,i,o){const l=r.value.clone(),u=Iu(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):n instanceof rn?(function(r,i,o){if(!Xr(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=Iu(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(Wd(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function Hs(n,e,t,s){return n instanceof dr?(function(i,o,l,u){if(!Xr(i.precondition,o))return l;const d=i.value.clone(),f=Au(i.fieldTransforms,u,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof rn?(function(i,o,l,u){if(!Xr(i.precondition,o))return l;const d=Au(i.fieldTransforms,u,o),f=o.data;return f.setAll(Wd(i)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(i,o,l){return Xr(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(n,e,t)}function n0(n,e){let t=null;for(const s of n.fieldTransforms){const r=e.data.field(s.field),i=qd(s.transform,r||null);i!=null&&(t===null&&(t=Ge.empty()),t.set(s.field,i))}return t||null}function Tu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Gn(s,r,((i,o)=>Zy(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class dr extends Ui{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class rn extends Ui{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Wd(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function Iu(n,e,t){const s=new Map;se(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){const i=n[r],o=i.transform,l=e.data.field(i.field);s.set(i.field,Xy(o,l,t[r]))}return s}function Au(n,e,t){const s=new Map;for(const r of n){const i=r.transform,o=t.data.field(r.field);s.set(r.field,Yy(i,o,e))}return s}class ji extends Ui{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class s0 extends Ui{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class r0{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&t0(i,e,s[r])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=Hs(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=Hs(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=Ud();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=t.has(r.key)?null:l;const u=Gd(o,l);u!==null&&s.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(K.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),X())}isEqual(e){return this.batchId===e.batchId&&Gn(this.mutations,e.mutations,((t,s)=>Tu(t,s)))&&Gn(this.baseMutations,e.baseMutations,((t,s)=>Tu(t,s)))}}class zo{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){se(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Gy})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new zo(e,t,s,r)}}/**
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
 */class i0{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class a0{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var we,Z;function o0(n){switch(n){case C.OK:return z(64938);case C.CANCELLED:case C.UNKNOWN:case C.DEADLINE_EXCEEDED:case C.RESOURCE_EXHAUSTED:case C.INTERNAL:case C.UNAVAILABLE:case C.UNAUTHENTICATED:return!1;case C.INVALID_ARGUMENT:case C.NOT_FOUND:case C.ALREADY_EXISTS:case C.PERMISSION_DENIED:case C.FAILED_PRECONDITION:case C.ABORTED:case C.OUT_OF_RANGE:case C.UNIMPLEMENTED:case C.DATA_LOSS:return!0;default:return z(15467,{code:n})}}function Kd(n){if(n===void 0)return Rt("GRPC error has no .code"),C.UNKNOWN;switch(n){case we.OK:return C.OK;case we.CANCELLED:return C.CANCELLED;case we.UNKNOWN:return C.UNKNOWN;case we.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case we.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case we.INTERNAL:return C.INTERNAL;case we.UNAVAILABLE:return C.UNAVAILABLE;case we.UNAUTHENTICATED:return C.UNAUTHENTICATED;case we.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case we.NOT_FOUND:return C.NOT_FOUND;case we.ALREADY_EXISTS:return C.ALREADY_EXISTS;case we.PERMISSION_DENIED:return C.PERMISSION_DENIED;case we.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case we.ABORTED:return C.ABORTED;case we.OUT_OF_RANGE:return C.OUT_OF_RANGE;case we.UNIMPLEMENTED:return C.UNIMPLEMENTED;case we.DATA_LOSS:return C.DATA_LOSS;default:return z(39323,{code:n})}}(Z=we||(we={}))[Z.OK=0]="OK",Z[Z.CANCELLED=1]="CANCELLED",Z[Z.UNKNOWN=2]="UNKNOWN",Z[Z.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Z[Z.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Z[Z.NOT_FOUND=5]="NOT_FOUND",Z[Z.ALREADY_EXISTS=6]="ALREADY_EXISTS",Z[Z.PERMISSION_DENIED=7]="PERMISSION_DENIED",Z[Z.UNAUTHENTICATED=16]="UNAUTHENTICATED",Z[Z.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Z[Z.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Z[Z.ABORTED=10]="ABORTED",Z[Z.OUT_OF_RANGE=11]="OUT_OF_RANGE",Z[Z.UNIMPLEMENTED=12]="UNIMPLEMENTED",Z[Z.INTERNAL=13]="INTERNAL",Z[Z.UNAVAILABLE=14]="UNAVAILABLE",Z[Z.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const l0=new Wt([4294967295,4294967295],0);function Su(n){const e=gd().encode(n),t=new ld;return t.update(e),new Uint8Array(t.digest())}function Ru(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Wt([t,s],0),new Wt([r,i],0)]}class Bo{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new xs(`Invalid padding: ${t}`);if(s<0)throw new xs(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new xs(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new xs(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Wt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(Wt.fromNumber(s)));return r.compare(l0)===1&&(r=new Wt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=Su(e),[s,r]=Ru(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,t,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Bo(i,r,t);return s.forEach((l=>o.insert(l))),o}insert(e){if(this.fe===0)return;const t=Su(e),[s,r]=Ru(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);this.we(o)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class xs extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class qi{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const r=new Map;return r.set(e,fr.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new qi(K.min(),r,new fe(J),Pt(),X())}}class fr{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new fr(s,t,X(),X(),X())}}/**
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
 */class Zr{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}}class Qd{constructor(e,t){this.targetId=e,this.De=t}}class Jd{constructor(e,t,s=ke.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}}class Pu{constructor(){this.ve=0,this.Ce=Cu(),this.Fe=ke.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=X(),t=X(),s=X();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:z(38017,{changeType:i})}})),new fr(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=Cu()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,se(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class c0{constructor(e){this.We=e,this.Ge=new Map,this.ze=Pt(),this.je=Ur(),this.Je=Ur(),this.He=new fe(J)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:z(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){const t=e.targetId,s=e.De.count,r=this.st(t);if(r){const i=r.target;if(ro(i))if(s===0){const o=new j(i.path);this.Xe(t,o,Le.newNoDocument(o,K.min()))}else se(s===1,20013,{expectedCount:s});else{const o=this.ot(t);if(o!==s){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(t);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t;let o,l;try{o=Xt(s).toUint8Array()}catch(u){if(u instanceof Ed)return Qt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Bo(o,r,i)}catch(u){return Qt(u instanceof xs?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let r=0;return s.forEach((i=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,i,null),r++)})),r}Pt(e){const t=new Map;this.Ge.forEach(((i,o)=>{const l=this.st(o);if(l){if(i.current&&ro(l.target)){const u=new j(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Le.newNoDocument(u,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let s=X();this.Je.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{const d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const r=new qi(e,t,this.He,this.ze,s);return this.ze=Pt(),this.je=Ur(),this.Je=Ur(),this.He=new fe(J),r}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Pu,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ie(J),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ie(J),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||$("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Pu),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Ur(){return new fe(j.comparator)}function Cu(){return new fe(j.comparator)}const u0={asc:"ASCENDING",desc:"DESCENDING"},h0={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},d0={and:"AND",or:"OR"};class f0{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function ao(n,e){return n.useProto3Json||Oi(e)?e:{value:e}}function vi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Yd(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function p0(n,e){return vi(n,e.toTimestamp())}function ut(n){return se(!!n,49232),K.fromTimestamp((function(t){const s=Yt(t);return new he(s.seconds,s.nanos)})(n))}function Ho(n,e){return oo(n,e).canonicalString()}function oo(n,e){const t=(function(r){return new oe(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Xd(n){const e=oe.fromString(n);return se(sf(e),10190,{key:e.toString()}),e}function lo(n,e){return Ho(n.databaseId,e.path)}function xa(n,e){const t=Xd(e);if(t.get(1)!==n.databaseId.projectId)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(ef(t))}function Zd(n,e){return Ho(n.databaseId,e)}function m0(n){const e=Xd(n);return e.length===4?oe.emptyPath():ef(e)}function co(n){return new oe(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function ef(n){return se(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function ku(n,e,t){return{name:lo(n,e),fields:t.value.mapValue.fields}}function g0(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:z(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(se(f===void 0||typeof f=="string",58123),ke.fromBase64String(f||"")):(se(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),ke.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(d){const f=d.code===void 0?C.UNKNOWN:Kd(d.code);return new L(f,d.message||"")})(o);t=new Jd(s,r,i,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=xa(n,s.document.name),i=ut(s.document.updateTime),o=s.document.createTime?ut(s.document.createTime):K.min(),l=new Ge({mapValue:{fields:s.document.fields}}),u=Le.newFoundDocument(r,i,o,l),d=s.targetIds||[],f=s.removedTargetIds||[];t=new Zr(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=xa(n,s.document),i=s.readTime?ut(s.readTime):K.min(),o=Le.newNoDocument(r,i),l=s.removedTargetIds||[];t=new Zr([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=xa(n,s.document),i=s.removedTargetIds||[];t=new Zr([],i,r,null)}else{if(!("filter"in e))return z(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new a0(r,i),l=s.targetId;t=new Qd(l,o)}}return t}function v0(n,e){let t;if(e instanceof dr)t={update:ku(n,e.key,e.value)};else if(e instanceof ji)t={delete:lo(n,e.key)};else if(e instanceof rn)t={update:ku(n,e.key,e.data),updateMask:S0(e.fieldMask)};else{if(!(e instanceof s0))return z(16599,{Rt:e.type});t={verify:lo(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){const l=o.transform;if(l instanceof er)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Qn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Jn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof gi)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw z(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:p0(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:z(27497)})(n,e.precondition)),t}function _0(n,e){return n&&n.length>0?(se(e!==void 0,14353),n.map((t=>(function(r,i){let o=r.updateTime?ut(r.updateTime):ut(i);return o.isEqual(K.min())&&(o=ut(i)),new e0(o,r.transformResults||[])})(t,e)))):[]}function y0(n,e){return{documents:[Zd(n,e.path)]}}function w0(n,e){const t={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Zd(n,r);const i=(function(d){if(d.length!==0)return nf(rt.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(d){if(d.length!==0)return d.map((f=>(function(v){return{field:$n(v.field),direction:T0(v.dir)}})(f)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const l=ao(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function E0(n){let e=m0(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let r=null;if(s>0){se(s===1,65062);const f=t.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(g){const v=tf(g);return v instanceof rt&&Dd(v)?v.getFilters():[v]})(t.where));let o=[];t.orderBy&&(o=(function(g){return g.map((v=>(function(P){return new pi(Fn(P.field),(function(N){switch(N){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(P.direction))})(v)))})(t.orderBy));let l=null;t.limit&&(l=(function(g){let v;return v=typeof g=="object"?g.value:g,Oi(v)?null:v})(t.limit));let u=null;t.startAt&&(u=(function(g){const v=!!g.before,S=g.values||[];return new fi(S,v)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){const v=!g.before,S=g.values||[];return new fi(S,v)})(t.endAt)),jy(e,r,o,i,l,"F",u,d)}function b0(n,e){const t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return z(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function tf(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=Fn(t.unaryFilter.field);return Ee.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=Fn(t.unaryFilter.field);return Ee.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Fn(t.unaryFilter.field);return Ee.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Fn(t.unaryFilter.field);return Ee.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return z(61313);default:return z(60726)}})(n):n.fieldFilter!==void 0?(function(t){return Ee.create(Fn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return z(58110);default:return z(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return rt.create(t.compositeFilter.filters.map((s=>tf(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return z(1026)}})(t.compositeFilter.op))})(n):z(30097,{filter:n})}function T0(n){return u0[n]}function I0(n){return h0[n]}function A0(n){return d0[n]}function $n(n){return{fieldPath:n.canonicalString()}}function Fn(n){return Ce.fromServerFormat(n.fieldPath)}function nf(n){return n instanceof Ee?(function(t){if(t.op==="=="){if(vu(t.value))return{unaryFilter:{field:$n(t.field),op:"IS_NAN"}};if(gu(t.value))return{unaryFilter:{field:$n(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(vu(t.value))return{unaryFilter:{field:$n(t.field),op:"IS_NOT_NAN"}};if(gu(t.value))return{unaryFilter:{field:$n(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:$n(t.field),op:I0(t.op),value:t.value}}})(n):n instanceof rt?(function(t){const s=t.getFilters().map((r=>nf(r)));return s.length===1?s[0]:{compositeFilter:{op:A0(t.op),filters:s}}})(n):z(54877,{filter:n})}function S0(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function sf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class zt{constructor(e,t,s,r,i=K.min(),o=K.min(),l=ke.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new zt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class R0{constructor(e){this.gt=e}}function P0(n){const e=E0({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?mi(e,e.limit,"L"):e}/**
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
 */class C0{constructor(){this.Dn=new k0}addToCollectionParentIndex(e,t){return this.Dn.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(Jt.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(Jt.min())}updateCollectionGroup(e,t,s){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}}class k0{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new Ie(oe.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ie(oe.comparator)).toArray()}}/**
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
 */const Du={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},rf=41943040;class Be{static withCacheSize(e){return new Be(e,Be.DEFAULT_COLLECTION_PERCENTILE,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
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
 */Be.DEFAULT_COLLECTION_PERCENTILE=10,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Be.DEFAULT=new Be(rf,Be.DEFAULT_COLLECTION_PERCENTILE,Be.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Be.DISABLED=new Be(-1,0,0);/**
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
 */class Yn{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Yn(0)}static ur(){return new Yn(-1)}}/**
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
 */const Nu="LruGarbageCollector",D0=1048576;function Vu([n,e],[t,s]){const r=J(n,t);return r===0?J(e,s):r}class N0{constructor(e){this.Tr=e,this.buffer=new Ie(Vu),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();Vu(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class V0{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){$(Nu,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){os(t)?$(Nu,"Ignoring IndexedDB error during garbage collection: ",t):await as(t)}await this.Rr(3e5)}))}}class M0{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return k.resolve(Mi.ue);const s=new N0(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?($("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(Du)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?($("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Du):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,o,l,u,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?($("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),r=this.params.maximumSequenceNumbersToCollect):r=g,o=Date.now(),this.nthSequenceNumber(e,r)))).next((g=>(s=g,l=Date.now(),this.removeTargets(e,s,t)))).next((g=>(i=g,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(d=Date.now(),xn()<=Y.DEBUG&&$("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${g} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:g}))))}}function O0(n,e){return new M0(n,e)}/**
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
 */class x0{constructor(){this.changes=new Rn((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Le.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?k.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class L0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class $0{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&Hs(s.mutation,r,Qe.empty(),he.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,X()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=X()){const r=fn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let o=Os();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const s=fn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,X())))}populateOverlays(e,t,s){const r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{t.set(o,l)}))}))}computeViews(e,t,s,r){let i=Pt();const o=Bs(),l=(function(){return Bs()})();return t.forEach(((u,d)=>{const f=s.get(d.key);r.has(d.key)&&(f===void 0||f.mutation instanceof rn)?i=i.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),Hs(f.mutation,d,f.mutation.getFieldMask(),he.now())):o.set(d.key,Qe.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,f)=>o.set(d,f))),t.forEach(((d,f)=>{var g;return l.set(d,new L0(f,(g=o.get(d))!==null&&g!==void 0?g:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=Bs();let r=new fe(((o,l)=>o-l)),i=X();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const l of o)l.keys().forEach((u=>{const d=t.get(u);if(d===null)return;let f=s.get(u)||Qe.empty();f=l.applyToLocalView(d,f),s.set(u,f);const g=(r.get(l.batchId)||X()).add(u);r=r.insert(l.batchId,g)}))})).next((()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,f=u.value,g=Ud();f.forEach((v=>{if(!i.has(v)){const S=Gd(t.get(v),s.get(v));S!==null&&g.set(v,S),i=i.add(v)}})),o.push(this.documentOverlayCache.saveOverlays(e,d,g))}return k.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(o){return j.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Od(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):k.resolve(fn());let l=Js,u=i;return o.next((d=>k.forEach(d,((f,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),i.get(f)?k.resolve():this.remoteDocumentCache.getEntry(e,f).next((v=>{u=u.insert(f,v)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,X()))).next((f=>({batchId:l,changes:Fd(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next((s=>{let r=Os();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){const i=t.collectionGroup;let o=Os();return this.indexManager.getCollectionParents(e,i).next((l=>k.forEach(l,(u=>{const d=(function(g,v){return new hr(v,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((f=>{f.forEach(((g,v)=>{o=o.insert(g,v)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((o=>{i.forEach(((u,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,Le.newInvalidDocument(f)))}));let l=Os();return o.forEach(((u,d)=>{const f=i.get(u);f!==void 0&&Hs(f.mutation,d,Qe.empty(),he.now()),$i(t,d)&&(l=l.insert(u,d))})),l}))}}/**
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
 */class F0{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return k.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:ut(r.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:P0(r.bundledQuery),readTime:ut(r.readTime)}})(t)),k.resolve()}}/**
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
 */class U0{constructor(){this.overlays=new fe(j.comparator),this.kr=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){const s=fn();return k.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),k.resolve()}removeOverlaysForBatchId(e,t,s){const r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),k.resolve()}getOverlaysForCollection(e,t,s){const r=fn(),i=t.length+1,o=new j(t.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return k.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new fe(((d,f)=>d-f));const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let f=i.get(d.largestBatchId);f===null&&(f=fn(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const l=fn(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,f)=>l.set(d,f))),!(l.size()>=r)););return k.resolve(l)}wt(e,t,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new i0(t,s));let i=this.kr.get(t);i===void 0&&(i=X(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}}/**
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
 */class j0{constructor(){this.sessionToken=ke.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}}/**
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
 */class Go{constructor(){this.qr=new Ie(Ae.Qr),this.$r=new Ie(Ae.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new Ae(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new Ae(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new j(new oe([])),s=new Ae(t,e),r=new Ae(t,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new j(new oe([])),s=new Ae(t,e),r=new Ae(t,e+1);let i=X();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new Ae(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class Ae{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return j.comparator(e.key,t.key)||J(e.Hr,t.Hr)}static Ur(e,t){return J(e.Hr,t.Hr)||j.comparator(e.key,t.key)}}/**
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
 */class q0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ie(Ae.Qr)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new r0(i,t,s,r);this.mutationQueue.push(o);for(const l of r)this.Yr=this.Yr.add(new Ae(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,r=this.Xr(s),i=r<0?0:r;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?Oo:this.er-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new Ae(t,0),r=new Ae(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{const l=this.Zr(o.Hr);i.push(l)})),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ie(J);return t.forEach((r=>{const i=new Ae(r,0),o=new Ae(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(l=>{s=s.add(l.Hr)}))})),k.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,r=s.length+1;let i=s;j.isDocumentKey(i)||(i=i.child(""));const o=new Ae(new j(i),0);let l=new Ie(J);return this.Yr.forEachWhile((u=>{const d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(l=l.add(u.Hr)),!0)}),o),k.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){se(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return k.forEach(t.mutations,(r=>{const i=new Ae(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new Ae(t,0),r=this.Yr.firstAfterOrEqual(s);return k.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class z0{constructor(e){this.ni=e,this.docs=(function(){return new fe(j.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return k.resolve(s?s.document.mutableCopy():Le.newInvalidDocument(t))}getEntries(e,t){let s=Pt();return t.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Le.newInvalidDocument(r))})),k.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Pt();const o=t.path,l=new j(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:f}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||yy(_y(f),s)<=0||(r.has(f.key)||$i(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return k.resolve(i)}getAllFromCollectionGroup(e,t,s,r){z(9500)}ri(e,t){return k.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new B0(this)}getSize(e){return k.resolve(this.size)}}class B0 extends x0{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),k.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class H0{constructor(e){this.persistence=e,this.ii=new Rn((t=>$o(t)),Fo),this.lastRemoteSnapshotVersion=K.min(),this.highestTargetId=0,this.si=0,this.oi=new Go,this.targetCount=0,this._i=Yn.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),k.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Yn(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.hr(t),k.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,s){let r=0;const i=[];return this.ii.forEach(((o,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),k.waitFor(i).next((()=>r))}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return k.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),k.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),k.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return k.resolve(s)}containsKey(e,t){return k.resolve(this.oi.containsKey(t))}}/**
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
 */class af{constructor(e,t){this.ai={},this.overlays={},this.ui=new Mi(0),this.ci=!1,this.ci=!0,this.li=new j0,this.referenceDelegate=e(this),this.hi=new H0(this),this.indexManager=new C0,this.remoteDocumentCache=(function(r){return new z0(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new R0(t),this.Ti=new F0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new U0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new q0(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){$("MemoryPersistence","Starting transaction:",e);const r=new G0(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return k.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class G0 extends Ey{constructor(e){super(),this.currentSequenceNumber=e}}class Wo{constructor(e){this.persistence=e,this.Ai=new Go,this.Ri=null}static Vi(e){return new Wo(e)}get mi(){if(this.Ri)return this.Ri;throw z(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),k.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),k.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.mi,(s=>{const r=j.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,K.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return k.or([()=>k.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class _i{constructor(e,t){this.persistence=e,this.gi=new Rn((s=>Iy(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=O0(this,t)}static Vi(e,t){return new _i(e,t)}Ii(){}di(e){return k.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return k.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?k.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,t).next((l=>{l||(s++,i.removeEntry(o,K.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),k.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),k.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),k.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),k.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Jr(e.data.value)),t}Sr(e,t,s){return k.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.gi.get(t);return k.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class Ko{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=X(),r=X();for(const i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new Ko(e,t.fromCache,s,r)}}/**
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
 */class W0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class K0{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return ym()?8:by(Fe())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){const i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new W0;return this.ws(e,t,o).next((l=>{if(i.result=l,this.Rs)return this.Ss(e,t,o,l.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(xn()<=Y.DEBUG&&$("QueryEngine","SDK will not create cache indexes for query:",Ln(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),k.resolve()):(xn()<=Y.DEBUG&&$("QueryEngine","Query:",Ln(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(xn()<=Y.DEBUG&&$("QueryEngine","The SDK decides to create cache indexes for query:",Ln(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ct(t))):k.resolve())}ps(e,t){if(Eu(t))return k.resolve(null);let s=ct(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=mi(t,null,"F"),s=ct(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=X(...i);return this.gs.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const d=this.bs(t,l);return this.Ds(t,d,o,u.readTime)?this.ps(e,mi(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return Eu(t)||r.isEqual(K.min())?k.resolve(null):this.gs.getDocuments(e,s).next((i=>{const o=this.bs(t,i);return this.Ds(t,o,s,r)?k.resolve(null):(xn()<=Y.DEBUG&&$("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Ln(t)),this.vs(e,o,t,vy(r,Js)).next((l=>l)))}))}bs(e,t){let s=new Ie(Ld(e));return t.forEach(((r,i)=>{$i(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return xn()<=Y.DEBUG&&$("QueryEngine","Using full collection scan to execute query:",Ln(t)),this.gs.getDocumentsMatchingQuery(e,t,Jt.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */const Qo="LocalStore",Q0=3e8;class J0{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new fe(J),this.Ms=new Rn((i=>$o(i)),Fo),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new $0(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Y0(n,e,t,s){return new J0(n,e,t,s)}async function of(n,e){const t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],l=[];let u=X();for(const d of r){o.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}for(const d of i){l.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:o,addedBatchIds:l})))}))}))}function X0(n,e){const t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,d,f){const g=d.batch,v=g.keys();let S=k.resolve();return v.forEach((P=>{S=S.next((()=>f.getEntry(u,P))).next((V=>{const N=d.docVersions.get(P);se(N!==null,48541),V.version.compareTo(N)<0&&(g.applyToRemoteDocument(V,d),V.isValidDocument()&&(V.setReadTime(d.commitVersion),f.addEntry(V)))}))})),S.next((()=>l.mutationQueue.removeMutationBatch(u,g)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=X();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function lf(n){const e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Z0(n,e){const t=Q(n),s=e.snapshotVersion;let r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;const l=[];e.targetChanges.forEach(((f,g)=>{const v=r.get(g);if(!v)return;l.push(t.hi.removeMatchingKeys(i,f.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,g))));let S=v.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?S=S.withResumeToken(ke.EMPTY_BYTE_STRING,K.min()).withLastLimboFreeSnapshotVersion(K.min()):f.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(f.resumeToken,s)),r=r.insert(g,S),(function(V,N,F){return V.resumeToken.approximateByteSize()===0||N.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=Q0?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(v,S,f)&&l.push(t.hi.updateTargetData(i,S))}));let u=Pt(),d=X();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),l.push(ew(i,o,e.documentUpdates).next((f=>{u=f.Ls,d=f.ks}))),!s.isEqual(K.min())){const f=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));l.push(f)}return k.waitFor(l).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function ew(n,e,t){let s=X(),r=X();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let o=Pt();return t.forEach(((l,u)=>{const d=i.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(K.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):$(Qo,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)})),{Ls:o,ks:r}}))}function tw(n,e){const t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Oo),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function nw(n,e){const t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,k.resolve(r)):t.hi.allocateTargetId(s).next((o=>(r=new zt(e,o,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function uo(n,e,t){const s=Q(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!os(o))throw o;$(Qo,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function Mu(n,e,t){const s=Q(n);let r=K.min(),i=X();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,d,f){const g=Q(u),v=g.Ms.get(f);return v!==void 0?k.resolve(g.Fs.get(v)):g.hi.getTargetData(d,f)})(s,o,ct(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,t?r:K.min(),t?i:X()))).next((l=>(sw(s,zy(e),l),{documents:l,qs:i})))))}function sw(n,e,t){let s=n.xs.get(e)||K.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}class Ou{constructor(){this.activeTargetIds=Qy()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class rw{constructor(){this.Fo=new Ou,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Ou,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class iw{xo(e){}shutdown(){}}/**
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
 */const xu="ConnectivityMonitor";class Lu{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){$(xu,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){$(xu,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let jr=null;function ho(){return jr===null?jr=(function(){return 268435456+Math.round(2147483648*Math.random())})():jr++,"0x"+jr.toString(16)}/**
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
 */const La="RestConnection",aw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class ow{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===hi?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){const o=ho(),l=this.Go(e,t.toUriEncodedString());$(La,`Sending RPC '${e}' ${o}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);const{host:d}=new URL(l),f=ss(d);return this.jo(e,l,u,s,f).then((g=>($(La,`Received RPC '${e}' ${o}: `,g),g)),(g=>{throw Qt(La,`RPC '${e}' ${o} failed with error: `,g,"url: ",l,"request:",s),g}))}Jo(e,t,s,r,i,o){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+is})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){const s=aw[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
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
 */class lw{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Oe="WebChannelConnection";class cw extends ow{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){const o=ho();return new Promise(((l,u)=>{const d=new cd;d.setWithCredentials(!0),d.listenOnce(ud.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Qr.NO_ERROR:const g=d.getResponseJson();$(Oe,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(g)),l(g);break;case Qr.TIMEOUT:$(Oe,`RPC '${e}' ${o} timed out`),u(new L(C.DEADLINE_EXCEEDED,"Request time out"));break;case Qr.HTTP_ERROR:const v=d.getStatus();if($(Oe,`RPC '${e}' ${o} failed with status:`,v,"response text:",d.getResponseText()),v>0){let S=d.getResponseJson();Array.isArray(S)&&(S=S[0]);const P=S==null?void 0:S.error;if(P&&P.status&&P.message){const V=(function(F){const H=F.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(H)>=0?H:C.UNKNOWN})(P.status);u(new L(V,P.message))}else u(new L(C.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new L(C.UNAVAILABLE,"Connection failed."));break;default:z(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{$(Oe,`RPC '${e}' ${o} completed.`)}}));const f=JSON.stringify(r);$(Oe,`RPC '${e}' ${o} sending request:`,r),d.send(t,"POST",f,s,15)}))}P_(e,t,s){const r=ho(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=fd(),l=dd(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const f=i.join("");$(Oe,`Creating RPC '${e}' stream ${r}: ${f}`,u);const g=o.createWebChannel(f,u);this.T_(g);let v=!1,S=!1;const P=new lw({Ho:N=>{S?$(Oe,`Not sending because RPC '${e}' stream ${r} is closed:`,N):(v||($(Oe,`Opening RPC '${e}' stream ${r} transport.`),g.open(),v=!0),$(Oe,`RPC '${e}' stream ${r} sending:`,N),g.send(N))},Yo:()=>g.close()}),V=(N,F,H)=>{N.listen(F,(G=>{try{H(G)}catch(ce){setTimeout((()=>{throw ce}),0)}}))};return V(g,Ms.EventType.OPEN,(()=>{S||($(Oe,`RPC '${e}' stream ${r} transport opened.`),P.s_())})),V(g,Ms.EventType.CLOSE,(()=>{S||(S=!0,$(Oe,`RPC '${e}' stream ${r} transport closed`),P.__(),this.I_(g))})),V(g,Ms.EventType.ERROR,(N=>{S||(S=!0,Qt(Oe,`RPC '${e}' stream ${r} transport errored. Name:`,N.name,"Message:",N.message),P.__(new L(C.UNAVAILABLE,"The operation could not be completed")))})),V(g,Ms.EventType.MESSAGE,(N=>{var F;if(!S){const H=N.data[0];se(!!H,16349);const G=H,ce=(G==null?void 0:G.error)||((F=G[0])===null||F===void 0?void 0:F.error);if(ce){$(Oe,`RPC '${e}' stream ${r} received error:`,ce);const ze=ce.status;let ie=(function(w){const E=we[w];if(E!==void 0)return Kd(E)})(ze),b=ce.message;ie===void 0&&(ie=C.INTERNAL,b="Unknown error status: "+ze+" with message "+ce.message),S=!0,P.__(new L(ie,b)),g.close()}else $(Oe,`RPC '${e}' stream ${r} received:`,H),P.a_(H)}})),V(l,hd.STAT_EVENT,(N=>{N.stat===Za.PROXY?$(Oe,`RPC '${e}' stream ${r} detected buffering proxy`):N.stat===Za.NOPROXY&&$(Oe,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{P.o_()}),0),P}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function $a(){return typeof document<"u"?document:null}/**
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
 */function zi(n){return new f0(n,!0)}/**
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
 */class cf{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&$("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const $u="PersistentStream";class uf{constructor(e,t,s,r,i,o,l,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new cf(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===C.RESOURCE_EXHAUSTED?(Rt(t.toString()),Rt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{const r=new L(C.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return $($u,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():($($u,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class uw extends uf{constructor(e,t,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=g0(this.serializer,e),s=(function(i){if(!("targetChange"in i))return K.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?K.min():o.readTime?ut(o.readTime):K.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=co(this.serializer),t.addTarget=(function(i,o){let l;const u=o.target;if(l=ro(u)?{documents:y0(i,u)}:{query:w0(i,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Yd(i,o.resumeToken);const d=ao(i,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(K.min())>0){l.readTime=vi(i,o.snapshotVersion.toTimestamp());const d=ao(i,o.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const s=b0(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=co(this.serializer),t.removeTarget=e,this.k_(t)}}class hw extends uf{constructor(e,t,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return se(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,se(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){se(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=_0(e.writeResults,e.commitTime),s=ut(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=co(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>v0(this.serializer,s)))};this.k_(t)}}/**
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
 */class dw{}class fw extends dw{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,oo(t,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new L(C.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Jo(e,oo(t,s),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new L(C.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class pw{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Rt(t),this._a=!1):$("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const bn="RemoteStore";class mw{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{Pn(this)&&($(bn,"Restarting streams for network reachability change."),await(async function(u){const d=Q(u);d.Ia.add(4),await pr(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Bi(d)})(this))}))})),this.Aa=new pw(s,r)}}async function Bi(n){if(Pn(n))for(const e of n.da)await e(!0)}async function pr(n){for(const e of n.da)await e(!1)}function hf(n,e){const t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Zo(t)?Xo(t):ls(t).x_()&&Yo(t,e))}function Jo(n,e){const t=Q(n),s=ls(t);t.Ta.delete(e),s.x_()&&df(t,e),t.Ta.size===0&&(s.x_()?s.B_():Pn(t)&&t.Aa.set("Unknown"))}function Yo(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(K.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ls(n).H_(e)}function df(n,e){n.Ra.$e(e),ls(n).Y_(e)}function Xo(n){n.Ra=new c0({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ls(n).start(),n.Aa.aa()}function Zo(n){return Pn(n)&&!ls(n).M_()&&n.Ta.size>0}function Pn(n){return Q(n).Ia.size===0}function ff(n){n.Ra=void 0}async function gw(n){n.Aa.set("Online")}async function vw(n){n.Ta.forEach(((e,t)=>{Yo(n,e)}))}async function _w(n,e){ff(n),Zo(n)?(n.Aa.la(e),Xo(n)):n.Aa.set("Unknown")}async function yw(n,e,t){if(n.Aa.set("Online"),e instanceof Jd&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds)r.Ta.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ta.delete(l),r.Ra.removeTarget(l))})(n,e)}catch(s){$(bn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await yi(n,s)}else if(e instanceof Zr?n.Ra.Ye(e):e instanceof Qd?n.Ra.it(e):n.Ra.et(e),!t.isEqual(K.min()))try{const s=await lf(n.localStore);t.compareTo(s)>=0&&await(function(i,o){const l=i.Ra.Pt(o);return l.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const f=i.Ta.get(d);f&&i.Ta.set(d,f.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,d)=>{const f=i.Ta.get(u);if(!f)return;i.Ta.set(u,f.withResumeToken(ke.EMPTY_BYTE_STRING,f.snapshotVersion)),df(i,u);const g=new zt(f.target,u,d,f.sequenceNumber);Yo(i,g)})),i.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){$(bn,"Failed to raise snapshot:",s),await yi(n,s)}}async function yi(n,e,t){if(!os(e))throw e;n.Ia.add(1),await pr(n),n.Aa.set("Offline"),t||(t=()=>lf(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{$(bn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Bi(n)}))}function pf(n,e){return e().catch((t=>yi(n,t,e)))}async function Hi(n){const e=Q(n),t=en(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Oo;for(;ww(e);)try{const r=await tw(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,Ew(e,r)}catch(r){await yi(e,r)}mf(e)&&gf(e)}function ww(n){return Pn(n)&&n.Pa.length<10}function Ew(n,e){n.Pa.push(e);const t=en(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function mf(n){return Pn(n)&&!en(n).M_()&&n.Pa.length>0}function gf(n){en(n).start()}async function bw(n){en(n).na()}async function Tw(n){const e=en(n);for(const t of n.Pa)e.X_(t.mutations)}async function Iw(n,e,t){const s=n.Pa.shift(),r=zo.from(s,e,t);await pf(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await Hi(n)}async function Aw(n,e){e&&en(n).Z_&&await(async function(s,r){if((function(o){return o0(o)&&o!==C.ABORTED})(r.code)){const i=s.Pa.shift();en(s).N_(),await pf(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await Hi(s)}})(n,e),mf(n)&&gf(n)}async function Fu(n,e){const t=Q(n);t.asyncQueue.verifyOperationInProgress(),$(bn,"RemoteStore received new credentials");const s=Pn(t);t.Ia.add(3),await pr(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Bi(t)}async function Sw(n,e){const t=Q(n);e?(t.Ia.delete(2),await Bi(t)):e||(t.Ia.add(2),await pr(t),t.Aa.set("Unknown"))}function ls(n){return n.Va||(n.Va=(function(t,s,r){const i=Q(t);return i.ia(),new uw(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:gw.bind(null,n),e_:vw.bind(null,n),n_:_w.bind(null,n),J_:yw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Zo(n)?Xo(n):n.Aa.set("Unknown")):(await n.Va.stop(),ff(n))}))),n.Va}function en(n){return n.ma||(n.ma=(function(t,s,r){const i=Q(t);return i.ia(),new hw(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:bw.bind(null,n),n_:Aw.bind(null,n),ea:Tw.bind(null,n),ta:Iw.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Hi(n)):(await n.ma.stop(),n.Pa.length>0&&($(bn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class el{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new bt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){const o=Date.now()+s,l=new el(e,t,o,r,i);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(C.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function tl(n,e){if(Rt("AsyncQueue",`${e}: ${n}`),os(n))return new L(C.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class zn{static emptySet(e){return new zn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||j.comparator(t.key,s.key):(t,s)=>j.comparator(t.key,s.key),this.keyedMap=Os(),this.sortedSet=new fe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof zn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const s=new zn;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}}/**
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
 */class Uu{constructor(){this.fa=new fe(j.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):z(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Xn{constructor(e,t,s,r,i,o,l,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){const o=[];return t.forEach((l=>{o.push({type:0,doc:l})})),new Xn(e,t,zn.emptySet(t),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Li(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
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
 */class Rw{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class Pw{constructor(){this.queries=ju(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const r=Q(t),i=r.queries;r.queries=ju(),i.forEach(((o,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new L(C.ABORTED,"Firestore shutting down"))}}function ju(){return new Rn((n=>xd(n)),Li)}async function vf(n,e){const t=Q(n);let s=3;const r=e.query;let i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new Rw,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){const l=tl(o,`Initialization of query '${Ln(e.query)}' failed`);return void e.onError(l)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&nl(t)}async function _f(n,e){const t=Q(n),s=e.query;let r=3;const i=t.queries.get(s);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function Cw(n,e){const t=Q(n);let s=!1;for(const r of e){const i=r.query,o=t.queries.get(i);if(o){for(const l of o.wa)l.Ca(r)&&(s=!0);o.ya=r}}s&&nl(t)}function kw(n,e,t){const s=Q(n),r=s.queries.get(e);if(r)for(const i of r.wa)i.onError(t);s.queries.delete(e)}function nl(n){n.Da.forEach((e=>{e.next()}))}var fo,qu;(qu=fo||(fo={})).Fa="default",qu.Cache="cache";class yf{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Xn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Xn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==fo.Cache}}/**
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
 */class wf{constructor(e){this.key=e}}class Ef{constructor(e){this.key=e}}class Dw{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=X(),this.mutatedKeys=X(),this.Xa=Ld(e),this.eu=new zn(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new Uu,r=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,o=r,l=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,g)=>{const v=r.get(f),S=$i(this.query,g)?g:null,P=!!v&&this.mutatedKeys.has(v.key),V=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations);let N=!1;v&&S?v.data.isEqual(S.data)?P!==V&&(s.track({type:3,doc:S}),N=!0):this.iu(v,S)||(s.track({type:2,doc:S}),N=!0,(u&&this.Xa(S,u)>0||d&&this.Xa(S,d)<0)&&(l=!0)):!v&&S?(s.track({type:0,doc:S}),N=!0):v&&!S&&(s.track({type:1,doc:v}),N=!0,(u||d)&&(l=!0)),N&&(S?(o=o.add(S),i=V?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),s.track({type:1,doc:f})}return{eu:o,ru:s,Ds:l,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((f,g)=>(function(S,P){const V=N=>{switch(N){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return z(20277,{At:N})}};return V(S)-V(P)})(f.type,g.type)||this.Xa(f.doc,g.doc))),this.su(s),r=r!=null&&r;const l=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,o.length!==0||d?{snapshot:new Xn(this.query,e.eu,i,o,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Uu,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=X(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Ef(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new wf(s))})),t}uu(e){this.Ha=e.qs,this.Za=X();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Xn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const sl="SyncEngine";class Nw{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class Vw{constructor(e){this.key=e,this.lu=!1}}class Mw{constructor(e,t,s,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new Rn((l=>xd(l)),Li),this.Tu=new Map,this.Iu=new Set,this.du=new fe(j.comparator),this.Eu=new Map,this.Au=new Go,this.Ru={},this.Vu=new Map,this.mu=Yn.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function Ow(n,e,t=!0){const s=Rf(n);let r;const i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await bf(s,e,t,!0),r}async function xw(n,e){const t=Rf(n);await bf(t,e,!0,!1)}async function bf(n,e,t,s){const r=await nw(n.localStore,ct(e)),i=r.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let l;return s&&(l=await Lw(n,e,i,o==="current",r.resumeToken)),n.isPrimaryClient&&t&&hf(n.remoteStore,r),l}async function Lw(n,e,t,s,r){n.gu=(g,v,S)=>(async function(V,N,F,H){let G=N.view.nu(F);G.Ds&&(G=await Mu(V.localStore,N.query,!1).then((({documents:b})=>N.view.nu(b,G))));const ce=H&&H.targetChanges.get(N.targetId),ze=H&&H.targetMismatches.get(N.targetId)!=null,ie=N.view.applyChanges(G,V.isPrimaryClient,ce,ze);return Bu(V,N.targetId,ie._u),ie.snapshot})(n,g,v,S);const i=await Mu(n.localStore,e,!0),o=new Dw(e,i.qs),l=o.nu(i.documents),u=fr.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=o.applyChanges(l,n.isPrimaryClient,u);Bu(n,t,d._u);const f=new Nw(e,t,o);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function $w(n,e,t){const s=Q(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!Li(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await uo(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&Jo(s.remoteStore,r.targetId),po(s,r.targetId)})).catch(as)):(po(s,r.targetId),await uo(s.localStore,r.targetId,!0))}async function Fw(n,e){const t=Q(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),Jo(t.remoteStore,s.targetId))}async function Uw(n,e,t){const s=Ww(n);try{const r=await(function(o,l){const u=Q(o),d=he.now(),f=l.reduce(((S,P)=>S.add(P.key)),X());let g,v;return u.persistence.runTransaction("Locally write mutations","readwrite",(S=>{let P=Pt(),V=X();return u.Os.getEntries(S,f).next((N=>{P=N,P.forEach(((F,H)=>{H.isValidDocument()||(V=V.add(F))}))})).next((()=>u.localDocuments.getOverlayedDocuments(S,P))).next((N=>{g=N;const F=[];for(const H of l){const G=n0(H,g.get(H.key).overlayedDocument);G!=null&&F.push(new rn(H.key,G,Pd(G.value.mapValue),We.exists(!0)))}return u.mutationQueue.addMutationBatch(S,d,F,l)})).next((N=>{v=N;const F=N.applyToLocalDocumentSet(g,V);return u.documentOverlayCache.saveOverlays(S,N.batchId,F)}))})).then((()=>({batchId:v.batchId,changes:Fd(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let d=o.Ru[o.currentUser.toKey()];d||(d=new fe(J)),d=d.insert(l,u),o.Ru[o.currentUser.toKey()]=d})(s,r.batchId,t),await mr(s,r.changes),await Hi(s.remoteStore)}catch(r){const i=tl(r,"Failed to persist write");t.reject(i)}}async function Tf(n,e){const t=Q(n);try{const s=await Z0(t.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=t.Eu.get(i);o&&(se(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?se(o.lu,14607):r.removedDocuments.size>0&&(se(o.lu,42227),o.lu=!1))})),await mr(t,s,e)}catch(s){await as(s)}}function zu(n,e,t){const s=Q(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const r=[];s.Pu.forEach(((i,o)=>{const l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){const u=Q(o);u.onlineState=l;let d=!1;u.queries.forEach(((f,g)=>{for(const v of g.wa)v.va(l)&&(d=!0)})),d&&nl(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function jw(n,e,t){const s=Q(n);s.sharedClientState.updateQueryState(e,"rejected",t);const r=s.Eu.get(e),i=r&&r.key;if(i){let o=new fe(j.comparator);o=o.insert(i,Le.newNoDocument(i,K.min()));const l=X().add(i),u=new qi(K.min(),new Map,new fe(J),o,l);await Tf(s,u),s.du=s.du.remove(i),s.Eu.delete(e),rl(s)}else await uo(s.localStore,e,!1).then((()=>po(s,e,t))).catch(as)}async function qw(n,e){const t=Q(n),s=e.batch.batchId;try{const r=await X0(t.localStore,e);Af(t,s,null),If(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await mr(t,r)}catch(r){await as(r)}}async function zw(n,e,t){const s=Q(n);try{const r=await(function(o,l){const u=Q(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return u.mutationQueue.lookupMutationBatch(d,l).next((g=>(se(g!==null,37113),f=g.keys(),u.mutationQueue.removeMutationBatch(d,g)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>u.localDocuments.getDocuments(d,f)))}))})(s.localStore,e);Af(s,e,t),If(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await mr(s,r)}catch(r){await as(r)}}function If(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Af(n,e,t){const s=Q(n);let r=s.Ru[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function po(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Sf(n,s)}))}function Sf(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Jo(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),rl(n))}function Bu(n,e,t){for(const s of t)s instanceof wf?(n.Au.addReference(s.key,e),Bw(n,s)):s instanceof Ef?($(sl,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Sf(n,s.key)):z(19791,{yu:s})}function Bw(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||($(sl,"New document in limbo: "+t),n.Iu.add(s),rl(n))}function rl(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new j(oe.fromString(e)),s=n.mu.next();n.Eu.set(s,new Vw(t)),n.du=n.du.insert(t,s),hf(n.remoteStore,new zt(ct(Uo(t.path)),s,"TargetPurposeLimboResolution",Mi.ue))}}async function mr(n,e,t){const s=Q(n),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{o.push(s.gu(u,e,t).then((d=>{var f;if((d||t)&&s.isPrimaryClient){const g=d?!d.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;s.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(d){r.push(d);const g=Ko.Es(u.targetId,d);i.push(g)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(u,d){const f=Q(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>k.forEach(d,(v=>k.forEach(v.Is,(S=>f.persistence.referenceDelegate.addReference(g,v.targetId,S))).next((()=>k.forEach(v.ds,(S=>f.persistence.referenceDelegate.removeReference(g,v.targetId,S)))))))))}catch(g){if(!os(g))throw g;$(Qo,"Failed to update sequence numbers: "+g)}for(const g of d){const v=g.targetId;if(!g.fromCache){const S=f.Fs.get(v),P=S.snapshotVersion,V=S.withLastLimboFreeSnapshotVersion(P);f.Fs=f.Fs.insert(v,V)}}})(s.localStore,i))}async function Hw(n,e){const t=Q(n);if(!t.currentUser.isEqual(e)){$(sl,"User change. New user:",e.toKey());const s=await of(t.localStore,e);t.currentUser=e,(function(i,o){i.Vu.forEach((l=>{l.forEach((u=>{u.reject(new L(C.CANCELLED,o))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await mr(t,s.Bs)}}function Gw(n,e){const t=Q(n),s=t.Eu.get(e);if(s&&s.lu)return X().add(s.key);{let r=X();const i=t.Tu.get(e);if(!i)return r;for(const o of i){const l=t.Pu.get(o);r=r.unionWith(l.view.tu)}return r}}function Rf(n){const e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Tf.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Gw.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=jw.bind(null,e),e.hu.J_=Cw.bind(null,e.eventManager),e.hu.pu=kw.bind(null,e.eventManager),e}function Ww(n){const e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=qw.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=zw.bind(null,e),e}class wi{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=zi(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Y0(this.persistence,new K0,e.initialUser,this.serializer)}Du(e){return new af(Wo.Vi,this.serializer)}bu(e){return new rw}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}wi.provider={build:()=>new wi};class Kw extends wi{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){se(this.persistence.referenceDelegate instanceof _i,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new V0(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?Be.withCacheSize(this.cacheSizeBytes):Be.DEFAULT;return new af((s=>_i.Vi(s,t)),this.serializer)}}class mo{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>zu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=Hw.bind(null,this.syncEngine),await Sw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Pw})()}createDatastore(e){const t=zi(e.databaseInfo.databaseId),s=(function(i){return new cw(i)})(e.databaseInfo);return(function(i,o,l,u){return new fw(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,o,l){return new mw(s,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>zu(this.syncEngine,t,0)),(function(){return Lu.C()?new Lu:new iw})())}createSyncEngine(e,t){return(function(r,i,o,l,u,d,f){const g=new Mw(r,i,o,l,u,d);return f&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){const i=Q(r);$(bn,"RemoteStore shutting down."),i.Ia.add(5),await pr(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}mo.provider={build:()=>new mo};/**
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
 */class Pf{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Rt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */const tn="FirestoreClient";class Qw{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=xe.UNAUTHENTICATED,this.clientId=Mo.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{$(tn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>($(tn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new bt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=tl(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function Fa(n,e){n.asyncQueue.verifyOperationInProgress(),$(tn,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await of(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Qt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{$("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Qt("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function Hu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Jw(n);$(tn,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Fu(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Fu(e.remoteStore,r))),n._onlineComponents=e}async function Jw(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){$(tn,"Using user provided OfflineComponentProvider");try{await Fa(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===C.FAILED_PRECONDITION||r.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Qt("Error using user provided cache. Falling back to memory cache: "+t),await Fa(n,new wi)}}else $(tn,"Using default OfflineComponentProvider"),await Fa(n,new Kw(void 0));return n._offlineComponents}async function Cf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?($(tn,"Using user provided OnlineComponentProvider"),await Hu(n,n._uninitializedComponentsProvider._online)):($(tn,"Using default OnlineComponentProvider"),await Hu(n,new mo))),n._onlineComponents}function Yw(n){return Cf(n).then((e=>e.syncEngine))}async function kf(n){const e=await Cf(n),t=e.eventManager;return t.onListen=Ow.bind(null,e.syncEngine),t.onUnlisten=$w.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=xw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Fw.bind(null,e.syncEngine),t}function Xw(n,e,t={}){const s=new bt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const f=new Pf({next:v=>{f.Ou(),o.enqueueAndForget((()=>_f(i,g)));const S=v.docs.has(l);!S&&v.fromCache?d.reject(new L(C.UNAVAILABLE,"Failed to get document because the client is offline.")):S&&v.fromCache&&u&&u.source==="server"?d.reject(new L(C.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(v)},error:v=>d.reject(v)}),g=new yf(Uo(l.path),f,{includeMetadataChanges:!0,ka:!0});return vf(i,g)})(await kf(n),n.asyncQueue,e,t,s))),s.promise}function Zw(n,e,t={}){const s=new bt;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const f=new Pf({next:v=>{f.Ou(),o.enqueueAndForget((()=>_f(i,g))),v.fromCache&&u.source==="server"?d.reject(new L(C.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(v)},error:v=>d.reject(v)}),g=new yf(l,f,{includeMetadataChanges:!0,ka:!0});return vf(i,g)})(await kf(n),n.asyncQueue,e,t,s))),s.promise}/**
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
 */function Df(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const Gu=new Map;/**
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
 */const Nf="firestore.googleapis.com",Wu=!0;class Ku{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new L(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Nf,this.ssl=Wu}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Wu;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=rf;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<D0)throw new L(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}my("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Df((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Gi{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ku({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ku(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new ay;switch(s.type){case"firstParty":return new uy(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new L(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=Gu.get(t);s&&($("ComponentProvider","Removing Datastore"),Gu.delete(t),s.terminate())})(this),Promise.resolve()}}function eE(n,e,t,s={}){var r;n=st(n,Gi);const i=ss(e),o=n._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(vh(`https://${u}`),_h("Firestore",!0)),o.host!==Nf&&o.host!==u&&Qt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:u,ssl:i,emulatorOptions:s});if(!It(d,l)&&(n._setSettings(d),s.mockUserToken)){let f,g;if(typeof s.mockUserToken=="string")f=s.mockUserToken,g=xe.MOCK_USER;else{f=um(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);const v=s.mockUserToken.sub||s.mockUserToken.user_id;if(!v)throw new L(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new xe(v)}n._authCredentials=new oy(new md(f,g))}}/**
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
 */class Cn{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new Cn(this.firestore,e,this._query)}}class _e{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Kt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new _e(this.firestore,e,this._key)}toJSON(){return{type:_e._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(ur(t,_e._jsonSchema))return new _e(e,s||null,new j(oe.fromString(t.referencePath)))}}_e._jsonSchemaVersion="firestore/documentReference/1.0",_e._jsonSchema={type:be("string",_e._jsonSchemaVersion),referencePath:be("string")};class Kt extends Cn{constructor(e,t,s){super(e,t,Uo(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new _e(this.firestore,null,new j(e))}withConverter(e){return new Kt(this.firestore,e,this._path)}}function tr(n,e,...t){if(n=le(n),vd("collection","path",e),n instanceof Gi){const s=oe.fromString(e,...t);return ou(s),new Kt(n,null,s)}{if(!(n instanceof _e||n instanceof Kt))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(oe.fromString(e,...t));return ou(s),new Kt(n.firestore,null,s)}}function $e(n,e,...t){if(n=le(n),arguments.length===1&&(e=Mo.newId()),vd("doc","path",e),n instanceof Gi){const s=oe.fromString(e,...t);return au(s),new _e(n,null,new j(s))}{if(!(n instanceof _e||n instanceof Kt))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(oe.fromString(e,...t));return au(s),new _e(n.firestore,n instanceof Kt?n.converter:null,new j(s))}}/**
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
 */const Qu="AsyncQueue";class Ju{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new cf(this,"async_queue_retry"),this.oc=()=>{const s=$a();s&&$(Qu,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=$a();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=$a();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new bt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!os(e))throw e;$(Qu,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,Rt("INTERNAL UNHANDLED ERROR: ",Yu(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const r=el.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&z(47125,{hc:Yu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Yu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class kn extends Gi{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new Ju,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Ju(e),this._firestoreClient=void 0,await e}}}function tE(n,e){const t=typeof n=="object"?n:bh(),s=typeof n=="string"?n:hi,r=Eo(t,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=lm("firestore");i&&eE(r,...i)}return r}function Wi(n){if(n._terminated)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||nE(n),n._firestoreClient}function nE(n){var e,t,s;const r=n._freezeSettings(),i=(function(l,u,d,f){return new Ry(l,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Df(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new Qw(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}})(n._componentsProvider))}/**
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
 */class Je{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Je(ke.fromBase64String(e))}catch(t){throw new L(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Je(ke.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Je._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ur(e,Je._jsonSchema))return Je.fromBase64String(e.bytes)}}Je._jsonSchemaVersion="firestore/bytes/1.0",Je._jsonSchema={type:be("string",Je._jsonSchemaVersion),bytes:be("string")};/**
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
 */class gr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ce(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class cs{constructor(e){this._methodName=e}}/**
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
 */class ht{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ht._jsonSchemaVersion}}static fromJSON(e){if(ur(e,ht._jsonSchema))return new ht(e.latitude,e.longitude)}}ht._jsonSchemaVersion="firestore/geoPoint/1.0",ht._jsonSchema={type:be("string",ht._jsonSchemaVersion),latitude:be("number"),longitude:be("number")};/**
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
 */class dt{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:dt._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ur(e,dt._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new dt(e.vectorValues);throw new L(C.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}dt._jsonSchemaVersion="firestore/vectorValue/1.0",dt._jsonSchema={type:be("string",dt._jsonSchemaVersion),vectorValues:be("object")};/**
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
 */const sE=/^__.*__$/;class rE{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new rn(e,this.data,this.fieldMask,t,this.fieldTransforms):new dr(e,this.data,t,this.fieldTransforms)}}class Vf{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new rn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Mf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw z(40011,{Ec:n})}}class Ki{constructor(e,t,s,r,i,o){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new Ki(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Ei(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Mf(this.Ec)&&sE.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class iE{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||zi(e)}Dc(e,t,s,r=!1){return new Ki({Ec:e,methodName:t,bc:s,path:Ce.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Qi(n){const e=n._freezeSettings(),t=zi(n._databaseId);return new iE(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Of(n,e,t,s,r,i={}){const o=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);ll("Data must be an object, but it was:",o,s);const l=Ff(s,o);let u,d;if(i.merge)u=new Qe(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const v=go(e,g,t);if(!o.contains(v))throw new L(C.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);jf(f,v)||f.push(v)}u=new Qe(f),d=o.fieldTransforms.filter((g=>u.covers(g.field)))}else u=null,d=o.fieldTransforms;return new rE(new Ge(l),u,d)}class Ji extends cs{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Ji}}function xf(n,e,t){return new Ki({Ec:3,bc:e.settings.bc,methodName:n._methodName,mc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class il extends cs{_toFieldTransform(e){return new qo(e.path,new er)}isEqual(e){return e instanceof il}}class al extends cs{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=xf(this,e,!0),s=this.vc.map((i=>Dn(i,t))),r=new Qn(s);return new qo(e.path,r)}isEqual(e){return e instanceof al&&It(this.vc,e.vc)}}class ol extends cs{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=xf(this,e,!0),s=this.vc.map((i=>Dn(i,t))),r=new Jn(s);return new qo(e.path,r)}isEqual(e){return e instanceof ol&&It(this.vc,e.vc)}}function Lf(n,e,t,s){const r=n.Dc(1,e,t);ll("Data must be an object, but it was:",r,s);const i=[],o=Ge.empty();sn(s,((u,d)=>{const f=cl(e,u,t);d=le(d);const g=r.gc(f);if(d instanceof Ji)i.push(f);else{const v=Dn(d,g);v!=null&&(i.push(f),o.set(f,v))}}));const l=new Qe(i);return new Vf(o,l,r.fieldTransforms)}function $f(n,e,t,s,r,i){const o=n.Dc(1,e,t),l=[go(e,s,t)],u=[r];if(i.length%2!=0)throw new L(C.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let v=0;v<i.length;v+=2)l.push(go(e,i[v])),u.push(i[v+1]);const d=[],f=Ge.empty();for(let v=l.length-1;v>=0;--v)if(!jf(d,l[v])){const S=l[v];let P=u[v];P=le(P);const V=o.gc(S);if(P instanceof Ji)d.push(S);else{const N=Dn(P,V);N!=null&&(d.push(S),f.set(S,N))}}const g=new Qe(d);return new Vf(f,g,o.fieldTransforms)}function aE(n,e,t,s=!1){return Dn(t,n.Dc(s?4:3,e))}function Dn(n,e){if(Uf(n=le(n)))return ll("Unsupported field value:",e,n),Ff(n,e);if(n instanceof cs)return(function(s,r){if(!Mf(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){const i=[];let o=0;for(const l of s){let u=Dn(l,r.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=le(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Jy(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=he.fromDate(s);return{timestampValue:vi(r.serializer,i)}}if(s instanceof he){const i=new he(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:vi(r.serializer,i)}}if(s instanceof ht)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Je)return{bytesValue:Yd(r.serializer,s._byteString)};if(s instanceof _e){const i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Ho(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof dt)return(function(o,l){return{mapValue:{fields:{[Sd]:{stringValue:Rd},[di]:{arrayValue:{values:o.toArray().map((d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return jo(l.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Vi(s)}`)})(n,e)}function Ff(n,e){const t={};return wd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):sn(n,((s,r)=>{const i=Dn(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Uf(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof he||n instanceof ht||n instanceof Je||n instanceof _e||n instanceof cs||n instanceof dt)}function ll(n,e,t){if(!Uf(t)||!_d(t)){const s=Vi(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function go(n,e,t){if((e=le(e))instanceof gr)return e._internalPath;if(typeof e=="string")return cl(n,e);throw Ei("Field path arguments must be of type string or ",n,!1,void 0,t)}const oE=new RegExp("[~\\*/\\[\\]]");function cl(n,e,t){if(e.search(oE)>=0)throw Ei(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new gr(...e.split("."))._internalPath}catch{throw Ei(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ei(n,e,t,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${s}`),o&&(u+=` in document ${r}`),u+=")"),new L(C.INVALID_ARGUMENT,l+n+u)}function jf(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class qf{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new _e(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new lE(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(ul("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class lE extends qf{data(){return super.data()}}function ul(n,e){return typeof e=="string"?cl(n,e):e instanceof gr?e._internalPath:e._delegate._internalPath}/**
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
 */function cE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new L(C.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class hl{}class zf extends hl{}function nr(n,e,...t){let s=[];e instanceof hl&&s.push(e),s=s.concat(t),(function(i){const o=i.filter((u=>u instanceof dl)).length,l=i.filter((u=>u instanceof Yi)).length;if(o>1||o>0&&l>0)throw new L(C.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const r of s)n=r._apply(n);return n}class Yi extends zf{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new Yi(e,t,s)}_apply(e){const t=this._parse(e);return Hf(e._query,t),new Cn(e.firestore,e.converter,io(e._query,t))}_parse(e){const t=Qi(e.firestore);return(function(i,o,l,u,d,f,g){let v;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new L(C.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){Zu(g,f);const P=[];for(const V of g)P.push(Xu(u,i,V));v={arrayValue:{values:P}}}else v=Xu(u,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||Zu(g,f),v=aE(l,o,g,f==="in"||f==="not-in");return Ee.create(d,f,v)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Zn(n,e,t){const s=e,r=ul("where",n);return Yi._create(r,s,t)}class dl extends hl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new dl(e,t)}_parse(e){const t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:rt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let o=r;const l=i.getFlattenedFilters();for(const u of l)Hf(o,u),o=io(o,u)})(e._query,t),new Cn(e.firestore,e.converter,io(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class fl extends zf{constructor(e,t,s){super(),this.type=e,this._limit=t,this._limitType=s}static _create(e,t,s){return new fl(e,t,s)}_apply(e){return new Cn(e.firestore,e.converter,mi(e._query,this._limit,this._limitType))}}function Bf(n){return gy("limit",n),fl._create("limit",n,"F")}function Xu(n,e,t){if(typeof(t=le(t))=="string"){if(t==="")throw new L(C.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Od(e)&&t.indexOf("/")!==-1)throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const s=e.path.child(oe.fromString(t));if(!j.isDocumentKey(s))throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return mu(n,new j(s))}if(t instanceof _e)return mu(n,t._key);throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Vi(t)}.`)}function Zu(n,e){if(!Array.isArray(n)||n.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Hf(n,e){const t=(function(r,i){for(const o of r)for(const l of o.getFlattenedFilters())if(i.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new L(C.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(C.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class uE{convertValue(e,t="none"){switch(Zt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ve(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Xt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return sn(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;const i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[di].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>ve(o.doubleValue)));return new dt(i)}convertGeoPoint(e){return new ht(ve(e.latitude),ve(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=xi(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Ys(e));default:return null}}convertTimestamp(e){const t=Yt(e);return new he(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=oe.fromString(e);se(sf(s),9688,{name:e});const r=new Xs(s.get(1),s.get(3)),i=new j(s.popFirst(5));return r.isEqual(t)||Rt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function Gf(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}class Ls{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class mn extends qf{constructor(e,t,s,r,i,o){super(e,t,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new ei(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(ul("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=mn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}mn._jsonSchemaVersion="firestore/documentSnapshot/1.0",mn._jsonSchema={type:be("string",mn._jsonSchemaVersion),bundleSource:be("string","DocumentSnapshot"),bundleName:be("string"),bundle:be("string")};class ei extends mn{data(e={}){return super.data(e)}}class Bn{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Ls(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new ei(this._firestore,this._userDataWriter,s.key,s,new Ls(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(C.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{const u=new ei(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Ls(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{const u=new ei(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Ls(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let d=-1,f=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),f=o.indexOf(l.doc.key)),{type:hE(l.type),doc:u,oldIndex:d,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Bn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Mo.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function hE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return z(61501,{type:n})}}/**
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
 */function Xi(n){n=st(n,_e);const e=st(n.firestore,kn);return Xw(Wi(e),n._key).then((t=>dE(e,n,t)))}Bn._jsonSchemaVersion="firestore/querySnapshot/1.0",Bn._jsonSchema={type:be("string",Bn._jsonSchemaVersion),bundleSource:be("string","QuerySnapshot"),bundleName:be("string"),bundle:be("string")};class Wf extends uE{constructor(e){super(),this.firestore=e}convertBytes(e){return new Je(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new _e(this.firestore,null,t)}}function sr(n){n=st(n,Cn);const e=st(n.firestore,kn),t=Wi(e),s=new Wf(e);return cE(n._query),Zw(t,n._query).then((r=>new Bn(e,s,n,r)))}function Zi(n,e,t){n=st(n,_e);const s=st(n.firestore,kn),r=Gf(n.converter,e,t);return ea(s,[Of(Qi(s),"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,We.none())])}function Kf(n,e,t,...s){n=st(n,_e);const r=st(n.firestore,kn),i=Qi(r);let o;return o=typeof(e=le(e))=="string"||e instanceof gr?$f(i,"updateDoc",n._key,e,t,s):Lf(i,"updateDoc",n._key,e),ea(r,[o.toMutation(n._key,We.exists(!0))])}function pn(n){return ea(st(n.firestore,kn),[new ji(n._key,We.none())])}function ea(n,e){return(function(s,r){const i=new bt;return s.asyncQueue.enqueueAndForget((async()=>Uw(await Yw(s),r,i))),i.promise})(Wi(n),e)}function dE(n,e,t){const s=t.docs.get(e._key),r=new Wf(n);return new mn(n,r,e._key,s,new Ls(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */class fE{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Qi(e)}set(e,t,s){this._verifyNotCommitted();const r=Ua(e,this._firestore),i=Gf(r.converter,t,s),o=Of(this._dataReader,"WriteBatch.set",r._key,i,r.converter!==null,s);return this._mutations.push(o.toMutation(r._key,We.none())),this}update(e,t,s,...r){this._verifyNotCommitted();const i=Ua(e,this._firestore);let o;return o=typeof(t=le(t))=="string"||t instanceof gr?$f(this._dataReader,"WriteBatch.update",i._key,t,s,r):Lf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,We.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Ua(e,this._firestore);return this._mutations=this._mutations.concat(new ji(t._key,We.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new L(C.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ua(n,e){if((n=le(n)).firestore!==e)throw new L(C.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function us(){return new il("serverTimestamp")}function pE(...n){return new al("arrayUnion",n)}function mE(...n){return new ol("arrayRemove",n)}/**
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
 */function gE(n){return Wi(n=st(n,kn)),new fE(n,(e=>ea(n,e)))}(function(e,t=!0){(function(r){is=r})(rs),Hn(new vn("firestore",((s,{instanceIdentifier:r,options:i})=>{const o=s.getProvider("app").getImmediate(),l=new kn(new ly(s.getProvider("auth-internal")),new hy(o,s.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new L(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Xs(d.options.projectId,f)})(o,r),o);return i=Object.assign({useFetchStreams:t},i),l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),Gt(tu,nu,e),Gt(tu,nu,"esm2017")})();var vE="firebase",_E="11.10.0";/**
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
 */Gt(vE,_E,"app");const Qf={apiKey:"AIzaSyDYIuvL1DfwD6ZpZjWszqmplZx7t6l-OI8",authDomain:"appflora-89bd7.firebaseapp.com",projectId:"appflora-89bd7",storageBucket:"appflora-89bd7.firebasestorage.app",messagingSenderId:"820942688833",appId:"1:820942688833:web:00d44dcd3e64a541156cc0"},eh=Object.entries(Qf).filter(([,n])=>!n).map(([n])=>n);if(eh.length)throw new Error(`Configuração Firebase em falta: ${eh.join(", ")}`);const pl=Eh(Qf),Te=ry(pl),ge=tE(pl),yE="modulepreload",wE=function(n,e){return new URL(n,e).href},th={},EE=function(e,t,s){let r=Promise.resolve();if(t&&t.length>0){let o=function(f){return Promise.all(f.map(g=>Promise.resolve(g).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};const l=document.getElementsByTagName("link"),u=document.querySelector("meta[property=csp-nonce]"),d=(u==null?void 0:u.nonce)||(u==null?void 0:u.getAttribute("nonce"));r=o(t.map(f=>{if(f=wE(f,s),f in th)return;th[f]=!0;const g=f.endsWith(".css"),v=g?'[rel="stylesheet"]':"";if(!!s)for(let V=l.length-1;V>=0;V--){const N=l[V];if(N.href===f&&(!g||N.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${f}"]${v}`))return;const P=document.createElement("link");if(P.rel=g?"stylesheet":yE,g||(P.as="script"),P.crossOrigin="",P.href=f,d&&P.setAttribute("nonce",d),document.head.appendChild(P),g)return new Promise((V,N)=>{P.addEventListener("load",V),P.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${f}`)))})}))}function i(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return r.then(o=>{for(const l of o||[])l.status==="rejected"&&i(l.reason);return e().catch(i)})},nh=["gemini-3.5-flash","gemini-3.5-flash-lite","gemini-flash-latest"],bE=6e4;let Ds=null,Jf=null,qr=null;async function TE(){return Ds||(Ds=await EE(()=>import("./index.esm-9_mYuwVX.js"),[],import.meta.url),Jf=Ds.getAI(pl,{backend:new Ds.GoogleAIBackend})),Ds}const IE=n=>{const e=/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(n||"");if(!e)throw Object.assign(new Error("Foto inválida"),{code:"ai/bad-image"});return{inlineData:{mimeType:e[1],data:e[2]}}},AE=n=>{const e=String(n&&(n.message||n));return/config not found|app.?check|PERMISSION_DENIED|\[403/i.test(e)?!1:/\[404|is not found|is not supported|no longer available|deprecated|overloaded|UNAVAILABLE|\[503|\[500|\[429|timeout/i.test(e)},SE=n=>Promise.race([n,new Promise((e,t)=>setTimeout(()=>t(new Error("timeout")),bE))]);async function Yf(n,e,t){const s=await TE(),r=t(s.Schema),i=qr?[qr].concat(nh.filter(l=>l!==qr)):nh;let o;for(const l of i)try{const u=s.getGenerativeModel(Jf,{model:l,generationConfig:{responseMimeType:"application/json",responseSchema:r,temperature:.2}}),d=await SE(u.generateContent([n,IE(e)]));return qr=l,JSON.parse(d.response.text())}catch(u){if(o=u,!AE(u))break}throw o}function RE(n){const e=(n&&(n.code||""))+" "+(n&&n.message||"");return/bad-image/.test(e)?"Não consegui ler a foto. Experimenta outra.":/app.?check/i.test(e)?"O pedido foi bloqueado pelo App Check do Firebase.":/overloaded|UNAVAILABLE|\[503/i.test(e)?"O Gemini está sobrecarregado neste momento. Tenta daqui a pouco.":/quota|\[429|RESOURCE_EXHAUSTED/i.test(e)?"Limite de pedidos à IA atingido. Tenta daqui a um minuto.":/timeout/i.test(e)?"A IA demorou demasiado a responder. Tenta novamente.":/config not found|api-not-enabled|has not been used|PERMISSION_DENIED|\[403/i.test(e)?"A IA ainda não está ativada no projeto Firebase (AI Logic).":/network|fetch|Failed to fetch|offline/i.test(e)||!navigator.onLine?"Sem ligação à internet.":/SAFETY|blocked/i.test(e)?"A IA recusou analisar esta foto. Experimenta outra.":"A análise falhou. Tenta novamente."}function PE(n,e){const t=`És um especialista em plantas de interior. Analisa a foto e faz um diagnóstico do estado desta planta.
Contexto dado pelo utilizador (pode estar errado): espécie registada "${e.especie}", nome "${e.nome}", rega a cada ${e.freq} dias com ${e.ml} ml, última rega há ${e.diasDesdeRega} dias${e.notas?`, notas: "${e.notas}"`:""}.
Observa folhas (cor, manchas, pontas secas, amarelecimento, queda), caules, substrato visível e pragas (cochonilha, ácaros, mosca-do-substrato, tripes).
Escreve tudo em português de Portugal, de forma curta e prática. Não inventes problemas que não se vejam: se a planta parece saudável, diz isso.
Se a foto não mostrar uma planta, usa estado "sem_planta".`;return Yf(t,n,s=>s.object({properties:{estado:s.enumString({enum:["saudavel","atencao","critico","sem_planta"],description:"Estado geral"}),resumo:s.string({description:"Uma ou duas frases sobre o estado da planta"}),planta_vista:s.string({description:"Que planta parece ser, nome comum"}),problemas:s.array({items:s.object({properties:{nome:s.string({description:"Problema observado"}),causa:s.string({description:"Causa provável"}),gravidade:s.enumString({enum:["baixa","media","alta"]})}})}),cuidados:s.array({items:s.string({description:"Ação concreta a fazer"})}),rega:s.string({description:"Recomendação de rega para esta planta agora"}),confianca:s.number({description:"Confiança do diagnóstico, 0 a 1"})}}))}function CE(n,e){const t=e.map(r=>r.k),s=`És um botânico. Identifica a planta da foto.
Escolhe em "chave" a ficha do catálogo que melhor corresponde à espécie (ou "outra" se nenhuma corresponder):
${e.map(r=>`${r.k}: ${r.n}`).join(`
`)}
Responde em português de Portugal. Se a foto não mostrar uma planta, e_planta = false.`;return Yf(s,n,r=>r.object({properties:{e_planta:r.boolean(),nome_comum:r.string({description:"Nome comum em português"}),nome_cientifico:r.string(),chave:r.enumString({enum:t,description:"Ficha do catálogo"}),confianca:r.number({description:"Confiança da identificação, 0 a 1"}),alternativas:r.array({maxItems:3,items:r.object({properties:{nome:r.string(),chave:r.enumString({enum:t})}})}),rega_dias:r.integer({description:"Intervalo típico entre regas, em dias, em interior"}),rega_ml:r.integer({description:"Água típica por rega num vaso médio, em ml"}),dica:r.string({description:"Uma dica curta de cuidados"})}}))}(function(){function n(e){const t=document.getElementById("app");if(!t||t.dataset.fatal)return;t.dataset.fatal="1",document.body.classList.remove("authed"),t.innerHTML='<div style="max-width:520px;margin:10vh auto;padding:24px;font-family:system-ui,sans-serif;color:#14221a"><h1 style="font-size:24px;margin:0 0 8px">A app não conseguiu abrir</h1><p style="color:#617268;margin:0 0 16px">Houve um erro ao arrancar. Os teus dados guardados neste browser não foram apagados.</p><pre style="white-space:pre-wrap;background:#e8f0e9;padding:12px;border-radius:12px;font-size:13px"></pre><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="fx-r" style="padding:12px 18px;border:0;border-radius:999px;background:#2a6b49;color:#fff;font:inherit;cursor:pointer">Tentar de novo</button><button id="fx-d" style="padding:12px 18px;border:0;border-radius:999px;background:#d8efe0;color:#2a6b49;font:inherit;cursor:pointer">Descarregar cópia dos dados</button><button id="fx-x" style="padding:12px 18px;border:0;border-radius:999px;background:#fbeccf;color:#a85f0e;font:inherit;cursor:pointer">Repor dados deste browser</button></div></div>',t.querySelector("pre").textContent=String(e);const s=r=>document.getElementById(r);s("fx-r").onclick=()=>location.reload(),s("fx-d").onclick=()=>{const r={};for(let l=0;l<localStorage.length;l++){const u=localStorage.key(l);r[u]=localStorage.getItem(u)}const i=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),o=document.createElement("a");o.href=i,o.download="floracabinet-dados-brutos.json",document.body.appendChild(o),o.click(),o.remove()},s("fx-x").onclick=()=>{if(confirm("Apagar os dados guardados deste browser (plantas, contas e sessão) e recomeçar?")){const r=[];for(let i=0;i<localStorage.length;i++)r.push(localStorage.key(i));r.forEach(i=>{/^fc/.test(i)&&localStorage.removeItem(i)}),location.reload()}}}window.addEventListener("error",e=>{window.__fcReady||n((e.message||"Erro")+(e.filename?" ("+e.filename.split("/").pop()+":"+e.lineno+")":""))})})();const kE={edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",x:"M6 6l12 12M18 6L6 18",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",eyeoff:"M3 3l18 18M10.600 6.200A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.200 3.900M6.600 6.600C3.600 8.400 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1M9.900 9.900a3 3 0 004.200 4.200",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",moon:"M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z",lock:"M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",info:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01",trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500V16h8v-2.500A6 6 0 0012 3z",out:"M9 4H5v16h4M16 8l4 4-4 4M20 12H9",img:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",home:"M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",box:"M3 4h18v4H3zM5 8v12h14V8M10 12h4",plant:"M4 4h16v16H4zM12 17v-6M12 11c0-3 2-4 4-4 0 3-2 4-4 4zM12 13c0-2-1.500-3-3.500-3 0 2.500 1.500 3 3.500 3z",sl:"M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6",scan:"M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 8h3v3H8zM13 13h3v3h-3z",bell:"M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4",drop:"M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z",ok:"M5 12l5 5 9-10",clock:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",wind:"M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7",th:"M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v6",cam:"M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",back:"M19 12H5M11 6l-6 6 6 6",heart:"M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z",gear:"M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1.500-3-2 .5-1.500-1.500.5-2-3-1.500L12 5 10 3.500 7 5l.5 2L6 8.500l-2-.5L2.500 11l2 1v1l-2 1L4 17l2-.5L7.500 18l-.5 2 3 1.500L12 20l2 1.500 3-1.500-.5-2 1.500-1.500 2 .5L21 14l-2-1z",plus:"M12 5v14M5 12h14",hist:"M3 12a9 9 0 109-9 9 9 0 00-7 3.500L3 8M3 3v5h5M12 8v4l3 2",refresh:"M20 11a8 8 0 10-2.5 5.6M20 4v7h-7",leaf:"M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8",flask:"M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3",up:"M12 19V5M6 11l6-6 6 6",dn:"M12 5v14M6 13l6 6 6-6",lay:"M4 5h16v14H4zM9 5v14M15 5v14",fan:"M12 12m-1 0a1 1 0 102 0 1 1 0 10-2 0M12 11C9 6 11 3 14 4c2 1 1 5-2 7zM13 12c5-3 8-1 7 2-1 2-5 1-7-2zM12 13c3 5 1 8-2 7-2-1-1-5 2-7zM11 12C6 15 3 13 4 10c1-2 5-1 7 2z",bm:"M6 3h12v18l-6-4-6 4zM12 8v4M10 10h4",tag:"M12 3l1.500 5 5 1.500-5 1.500L12 16l-1.500-5-5-1.500 5-1.500z",bad:"M5 19L19 5M7 5l12 12-2 2L5 7z",cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",cl:"M15 6l-6 6 6 6",cr:"M9 6l6 6-6 6",users:"M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 3.5a4 4 0 010 7.5M18 14a6 6 0 014 7",send:"M4 12l16-8-6 16-3-7z",spark:"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",at:"M16 12a4 4 0 10-1.2 2.8M16 8v5a2.5 2.5 0 005 0v-1a9 9 0 10-3.5 7.1"},D=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${kE[n]}"/></svg>`,O=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),tt={monstera:'<path d="M50 92C18 82 6 54 20 30 28 17 42 12 50 15c8-3 22 2 30 15 14 24 2 52-30 62z" fill="#3f8a5c"/><path d="M50 92V22M50 42l-20 7M50 42l20 7M50 60l-22 8M50 60l22 8" stroke="#e6f2e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',alocasia:'<path d="M50 8C72 30 82 62 50 94 18 62 28 30 50 8z" fill="#2f5d45"/><path d="M50 14V90M50 40l-15 14M50 40l15 14M50 62l-10 10M50 62l10 10" stroke="#d3e5d7" stroke-width="2.5" fill="none" stroke-linecap="round"/>',philo:'<path d="M50 92C20 72 6 50 18 30c10-14 26-8 32 6 6-14 22-20 32-6 12 20-2 42-32 62z" fill="#4d8f5f"/><path d="M50 92V38M50 58l-15-11M50 58l15-11" stroke="#e1efdc" stroke-width="3" fill="none" stroke-linecap="round"/>'},$s=n=>Object.assign({steps:["Toca no substrato: se os primeiros centímetros estiverem secos, é altura de regar.","Rega devagar e de forma uniforme, até escorrer pelos furos de drenagem.","Deixa escorrer 15 minutos e despeja a água do prato.","Evita molhar as folhas ao fim do dia, para prevenir fungos."],sede:["Folhas a enrolar ou murchas","Substrato a afastar-se do vaso","Pontas castanhas e secas"],exc:["Folhas amarelas e moles","Cheiro a mofo no substrato","Pequenos mosquitos no vaso"],tox:"Tóxica para animais e crianças se ingerida (oxalato de cálcio). Mantém fora do seu alcance."},n),zr={1:$s({luz:"Luz brilhante indireta, sem sol direto",temp:"18–27°C",hum:"60–80%",freq:"A cada 5–7 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite, fibra de coco e turfa",fert:"NPK 10-10-10 a 25%, de 2 em 2 semanas na primavera e verão",dicas:["No inverno pode entrar em dormência: reduz a rega e não entres em pânico se perder folhas.","Gosta de humidade alta: agrupa plantas ou usa o humidificador.","Limpa as folhas com um pano húmido."],probs:["Pontas secas: humidade baixa","Folhas amarelas: excesso de rega","Teias finas: ácaros, isola e limpa a planta"]}),2:$s({luz:"Luz brilhante indireta; tolera luz média",temp:"18–30°C",hum:"50–70%",freq:"A cada 7–10 dias",agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:"Quando os 3–5 cm de topo estiverem secos",subs:"Mistura arejada com casca de pinheiro, perlite e composto",fert:"Fertilizante equilibrado diluído, de 3 em 3 semanas na época de crescimento",dicas:["Dá-lhe um tutor de musgo para folhas maiores e mais fendidas.","Roda o vaso para um crescimento uniforme.","Limpa o pó das folhas para melhorar a luz captada."],probs:["Folhas sem fendas: pouca luz","Pontas castanhas: ar seco","Folhas caídas: sede ou excesso de rega"]}),3:$s({luz:"Luz média a brilhante indireta",temp:"18–28°C",hum:"60–80%",freq:"A cada 4–6 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Fibra de coco, casca de pinheiro, perlite e carvão hortícola",fert:"Fertilizante diluído a 25% de 2 em 2 semanas",dicas:["Gosta de trepar: usa um tutor de musgo para folhas maiores.","Borrifar ajuda, mas não substitui a humidade do ar.","As folhas novas saem aveludadas: evita tocar-lhes."],probs:["Folhas pequenas: falta de apoio ou luz","Bordos castanhos: ar seco","Amarelecimento: excesso de rega"]}),4:$s({luz:"Luz brilhante indireta; sol direto queima as áreas claras",temp:"20–28°C",hum:"60–70%",freq:"A cada 6–8 dias",agua:"Desmineralizada com pH 6.0–6.5",teste:"Quando os 3–4 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite e fibra de coco",fert:"NPK 10-10-10 a 25% de 2 em 2 semanas na época de crescimento",dicas:["Se as folhas ficarem mais verdes, aumenta a luz indireta.","Corta folhas totalmente brancas: não fazem fotossíntese.","Mantém o ar a circular para evitar fungos."],probs:["Manchas castanhas: sol direto","Folhas verdes: pouca luz","Pontas secas: humidade baixa"]})},DE=()=>{const n=new Date().getHours();return n<12?"Bom dia":n<20?"Boa tarde":"Boa noite"},sh=["Roda os vasos um quarto de volta por semana para crescerem de forma uniforme.","Água à temperatura ambiente evita choques nas raízes.","Limpa as folhas grandes com um pano húmido: respiram melhor.","Em dias quentes, verifica o substrato mais cedo.","Folhas novas pequenas? Aumenta a luz indireta.","Nunca deixes água parada no prato do vaso.","Fertiliza só na época de crescimento: primavera e verão."],NE=n=>{const t=+(2*Math.PI*34).toFixed(1);return`<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" class="rt"/><circle cx="42" cy="42" r="34" class="rf" style="--c:${t}" stroke-dasharray="${t}" stroke-dashoffset="${(t*(1-n/100)).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" class="rn">${Math.round(n)}%</text></svg>`},bi=(n,e,t,s)=>`<label class="field"><span>${e}</span><div class="pw"><input id="${n}" type="password" placeholder="${t}" autocomplete="${s}" required><button type="button" class="eye" data-a="eye" data-t="${n}" aria-label="Mostrar palavra-passe">${D("eye")}</button></div></label>`;function VE(n){const e=n.getBoundingClientRect(),t=document.createElement("div");t.className="splash",t.style.left=e.left+e.width/2+"px",t.style.top=e.top+e.height/2+"px",t.innerHTML=Array.from({length:8},(s,r)=>`<i style="--a:${r*45}deg;--d:${34+r%3*14}px"></i>`).join(""),document.body.appendChild(t),setTimeout(()=>t.remove(),900)}function ME(n,e,t){const s=new Image;s.onload=()=>{const r=Math.min(1,e/Math.max(s.width,s.height)),i=document.createElement("canvas");i.width=Math.round(s.width*r),i.height=Math.round(s.height*r),i.getContext("2d").drawImage(s,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.82))},s.src=n}function OE(){const n={login:["Entrar","Que bom ver-te de novo","Entra para acompanhar o armário e o cuidado das plantas."],signup:["Criar conta","Criar conta","Configura o teu perfil e começa a cuidar do teu ecossistema."],recover:["Recuperar","Recuperar palavra-passe","Recebe um link de redefinição no teu e-mail."]},e=m.authView in n?m.authView:"login",t=n[e];return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${tt.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${tt.philo}</svg><svg class="deco a3" viewBox="0 0 100 100">${tt.alocasia}</svg><h2>O teu pequeno jardim interior, sempre cuidado.</h2><p>Acompanha a rega, a luz e a saúde de cada planta num só lugar.</p></div><div class="auth-pane"><div class="auth-card"><button class="ib auth-theme" data-a="theme-cycle" aria-label="Alternar tema claro/escuro">${D(rp()?"sun":"moon")}</button>
 <div class="auth-brand"><div class="brand-mark">${D("plant")}</div><div><div class="lbl auth-kicker">FloraCabinet</div><div class="auth-title">${t[1]}</div></div></div><p class="auth-subtitle">${t[2]}</p>
 <div class="auth-tabs">${Object.keys(n).map(s=>`<button class="auth-tab ${e===s?"active":""}" data-a="auth-mode" data-v="${s}">${n[s][0]}</button>`).join("")}</div>
 ${e==="login"?`<form class="auth-form" id="login-form"><label class="field"><span>E-mail</span><input id="login-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${bi("login-password","Palavra-passe","••••••••","current-password")}<button class="btn w auth-btn" type="submit" data-a="auth-login">${D("ok")}Entrar</button></form>`:""}
 ${e==="signup"?`<form class="auth-form" id="signup-form"><label class="field"><span>Nome</span><input id="signup-name" type="text" placeholder="Sofia Silva" autocomplete="name" required></label><label class="field"><span>E-mail</span><input id="signup-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${bi("signup-password","Palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn w auth-btn" type="submit" data-a="auth-signup">${D("plant")}Criar conta</button></form>`:""}
 ${e==="recover"?`<form class="auth-form" id="recover-form"><label class="field"><span>E-mail</span><input id="recover-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label><button class="btn soft w auth-btn" type="submit" data-a="auth-recover">${D("drop")}Enviar link de recuperação</button></form>`:""}
 ${e!=="recover"?`<div class="auth-or"><span>ou</span></div><button class="btn ghost w auth-google" type="button" data-a="auth-google"><svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:#4285F4;stroke:none" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path style="fill:#34A853;stroke:none" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0012 23z"/><path style="fill:#FBBC05;stroke:none" d="M5.8 14.2a6.6 6.6 0 010-4.4V7H2.1a11 11 0 000 10z"/><path style="fill:#EA4335;stroke:none" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 002.1 7l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>${e==="signup"?"Criar conta com Google":"Continuar com Google"}</button>`:""}
 <div class="auth-foot"><span>${e==="login"?"Ainda não tens conta?":"Já tens conta?"}</span><button class="inline-action" data-a="auth-mode" data-v="${e==="login"?"signup":"login"}">${e==="login"?"Criar conta":"Entrar agora"}</button></div></div></div></div>`}const ml=()=>O((m.sessionUser&&m.sessionUser.name||"?").trim().charAt(0).toUpperCase()),Tn=n=>String(n||"").trim().toLowerCase(),ft=n=>{const e=n||new Date;return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},de=()=>ft(),Et=(n,e)=>{const[t,s,r]=n.split("-").map(Number);return ft(new Date(t,s-1,r+e))},es=(n,e)=>{const t=s=>{const[r,i,o]=s.split("-").map(Number);return Date.UTC(r,i-1,o)};return Math.round((t(e)-t(n))/864e5)},ja=n=>{if(!n)return"—";const[e,t,s]=n.split("-");return s+"/"+t+"/"+e},vo=n=>{const e=Math.round((Date.now()-n)/6e4);if(e<1)return"Agora";if(e<60)return"Há "+e+" min";const t=Math.round(e/60);if(t<24)return"Há "+t+" h";const s=Math.round(t/24);return s===1?"Ontem":"Há "+s+" dias"},xE=n=>{const[e,t,s]=n.split("-").map(Number);return n===de()?Date.now():new Date(e,t-1,s,12).getTime()},LE=(n,e,t,s,r,i,o)=>$s({luz:n,temp:e,hum:t,freq:s,agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:r,subs:i,fert:"Fertilizante diluído a 50%, uma vez por mês na época de crescimento",dicas:[o,"Roda o vaso para um crescimento uniforme.","Verifica sempre o substrato antes de regar."],probs:["Folhas amarelas: excesso de rega","Pontas secas: ar seco ou pouca água","Crescimento fraco: pouca luz"]}),ee=["Folhagem tropical","Árvores e arbustos","Suculentas e cactos","Fetos e trepadeiras","Aromáticas","Flores","Outra"],re=(n,e,t,s,r,i,o,l,u,d,f,g,v)=>({n,cat:e,w:t,art:s,freq:r,ml:i,care:LE(o,l,u,d,f,g,v)}),ne={alocasia:{n:"Alocasia Frydek",cat:ee[0],w:"Alocasia_micholitziana",art:"alocasia",freq:6,ml:150,care:zr[1]},alocasia_z:re("Alocasia Zebrina",ee[0],"Alocasia_zebrina","alocasia",6,150,"Luz brilhante indireta","18–27°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro e perlite","Folhas amarelas no inverno são normais: reduz a rega."),monstera:{n:"Monstera deliciosa",cat:ee[0],w:"Monstera_deliciosa",art:"monstera",freq:8,ml:250,care:zr[2]},monstera_a:re("Monstera adansonii (queijo-suíço)",ee[0],"Monstera_adansonii","monstera",7,200,"Luz brilhante indireta","18–28°C","50–70%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Arejado, com casca de pinheiro","Dá-lhe um tutor para trepar e ter folhas maiores."),thai:{n:"Monstera Thai Constellation",cat:ee[0],w:"Monstera_deliciosa",art:"monstera",freq:7,ml:150,care:zr[4]},philo:{n:"Philodendron melanochrysum",cat:ee[0],w:"Philodendron_melanochrysum",art:"philo",freq:5,ml:0,care:zr[3]},filodendro:re("Filodendro-coração (P. hederaceum)",ee[0],"Philodendron_hederaceum","philo",7,200,"Luz indireta; tolera pouca luz","16–28°C","40–60%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Universal com perlite","Propaga-se facilmente em água."),calathea:re("Calateia (Calathea)",ee[0],"Calathea","monstera",5,200,"Luz indireta suave","18–26°C","60–80%","A cada 4–6 dias","Mantém o substrato ligeiramente húmido","Rico e arejado","Usa água sem calcário: é muito sensível."),peperomia:re("Peperomia",ee[0],"Peperomia","herb",10,100,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando metade do substrato estiver seco","Leve e muito arejado","As folhas carnudas guardam água: evita o excesso."),pilea:re("Pilea (planta-do-dinheiro)",ee[0],"Pilea_peperomioides","herb",7,120,"Luz brilhante indireta","15–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal e drenante","Roda o vaso para crescer direita."),zamio:re("Zamioculca",ee[0],"Zamioculcas","monstera",14,150,"Luz indireta; tolera pouca luz","18–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver seco em profundidade","Arejado e drenante","Guarda água nos rizomas: prefere secura."),tradescantia:re("Tradescância",ee[0],"Tradescantia_zebrina","herb",6,150,"Luz brilhante indireta","12–27°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e leve","Corta as pontas para ficar mais cheia."),espada:re("Espada-de-São-Jorge",ee[0],"Dracaena_trifasciata","alocasia",14,150,"Pouca a muita luz","15–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver totalmente seco","Drenante, com areia grossa","Rega pouco: apodrece com excesso de água."),dracena:re("Dracena (Dracaena)",ee[0],"Dracaena_fragrans","alocasia",10,200,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","É sensível ao flúor: usa água da chuva se puderes."),paz:re("Lírio-da-paz (Spathiphyllum)",ee[0],"Spathiphyllum","monstera",5,250,"Luz indireta; tolera pouca luz","18–27°C","50–70%","A cada 4–6 dias","Quando o topo estiver seco ou as folhas descaírem ligeiramente","Rico em matéria orgânica, bem drenado","Descai quando tem sede e recupera depois da rega."),clorofito:re("Planta-aranha (Chlorophytum)",ee[0],"Chlorophytum_comosum","herb",7,200,"Luz indireta","13–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal com perlite","Pontas castanhas costumam vir do calcário da água."),ficus_l:re("Figueira-lira (Ficus lyrata)",ee[1],"Ficus_lyrata","monstera",7,300,"Luz brilhante indireta","18–27°C","40–60%","A cada 6–8 dias","Quando os 3–5 cm de topo estiverem secos","Arejado, com casca de pinheiro e perlite","Não a mudes de sítio com frequência: perde folhas."),ficus_e:re("Seringueira (Ficus elastica)",ee[1],"Ficus_elastica","monstera",8,300,"Luz brilhante indireta","16–28°C","40–60%","A cada 7–10 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","Limpa as folhas largas com um pano húmido."),suculenta:re("Suculenta (Echeveria)",ee[2],"Echeveria","succ",14,60,"Muita luz, algum sol direto","10–30°C","20–40%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante: areia, perlite e terra de cacto","No inverno rega ainda menos."),aloe:re("Aloé vera",ee[2],"Aloe_vera","succ",14,100,"Muita luz","13–27°C","30–50%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante (terra de cacto)","Rega pouco no inverno."),cacto:re("Cacto",ee[2],"Cactaceae","cactus",21,50,"Sol direto ou muita luz","10–35°C","10–40%","A cada 3 semanas","Quando o substrato estiver seco em profundidade","Muito drenante, com areia","No inverno quase não precisa de água."),samamb:re("Samambaia",ee[3],"Nephrolepis_exaltata","fern",3,200,"Luz indireta, sem sol direto","16–24°C","60–80%","A cada 3–4 dias","Mantém o substrato ligeiramente húmido","Rico em matéria orgânica","Borrifa e agrupa com outras plantas."),jiboia:re("Jiboia (Epipremnum)",ee[3],"Epipremnum_aureum","philo",7,200,"Luz indireta; tolera pouca luz","16–30°C","40–60%","A cada 7–10 dias","Quando os 3 cm de topo estiverem secos","Substrato universal com perlite","Corta as pontas para ficar mais densa."),hera:re("Hera (Hedera helix)",ee[3],"Hedera_helix","fern",6,150,"Luz indireta","10–24°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e drenante","Prefere ambientes frescos."),manjericao:re("Manjericão",ee[4],"Basil","herb",3,150,"Muita luz, algum sol","18–30°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e bem drenado","Colhe as pontas para ramificar mais."),cannabis:re("Cannabis (Cannabis sativa)",ee[4],"Cannabis_sativa","herb",3,300,"Muita luz, sol direto","20–28°C","40–60%","A cada 2–3 dias","Quando os 2–3 cm de topo estiverem secos","Leve e muito drenante, com perlite","Rega bem e deixa escorrer: o excesso de água apodrece as raízes."),hortela:re("Hortelã",ee[4],"Mentha","herb",3,200,"Luz brilhante, sol da manhã","10–25°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e húmido, mas drenante","Planta num vaso só dela: espalha-se muito."),orquidea:re("Orquídea (Phalaenopsis)",ee[5],"Phalaenopsis","herb",7,100,"Luz brilhante indireta","18–28°C","50–70%","A cada 7–10 dias","Quando as raízes ficarem prateadas","Casca de pinheiro grossa","Rega por imersão 10–15 min e deixa escorrer bem."),begonia:re("Begónia",ee[5],"Begonia","herb",5,150,"Luz brilhante indireta","16–24°C","50–70%","A cada 4–6 dias","Quando os 2 cm de topo estiverem secos","Leve e drenante","Evita molhar as folhas."),anturio:re("Antúrio (Anthurium)",ee[5],"Anthurium","monstera",6,150,"Luz brilhante indireta","18–28°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro","Humidade alta mantém as flores durante mais tempo."),bromelia:re("Bromélia (Guzmania)",ee[5],"Guzmania","succ",7,100,"Luz brilhante indireta","18–27°C","50–70%","A cada 7 dias",'Mantém um pouco de água no "copo" central',"Muito leve e arejado","Renova a água do centro para não apodrecer."),outra:re("Outra planta",ee[6],"","monstera",7,150,"Luz indireta","18–27°C","40–60%","Conforme o substrato","Quando os primeiros centímetros estiverem secos","Substrato universal arejado","Observa a planta e ajusta a rega à estação.")};Object.assign(tt,{succ:'<path d="M50 88C34 74 30 52 50 36c20 16 16 38 0 52z" fill="#5aa070"/><path d="M50 88C28 82 16 62 24 46c14 2 26 16 26 42z" fill="#4a8f62"/><path d="M50 88C72 82 84 62 76 46c-14 2-26 16-26 42z" fill="#4a8f62"/><path d="M50 90C30 90 12 80 8 66c14-2 32 6 42 24z" fill="#3f8556"/><path d="M50 90c20 0 38-10 42-24-14-2-32 6-42 24z" fill="#3f8556"/>',cactus:'<path d="M42 92V40a8 8 0 0116 0v52z" fill="#4d9a63"/><path d="M42 68H32a8 8 0 01-8-8V48a6 6 0 0112 0v10h6z" fill="#4d9a63"/><path d="M58 60h8a8 8 0 008-8V40a6 6 0 00-12 0v10h-4z" fill="#4d9a63"/><path d="M50 34v54" stroke="#2f6b45" stroke-width="2" fill="none"/>',fern:'<g stroke="#3f8a5c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M50 90V12M50 86c-14-4-24-14-28-26M50 86c14-4 24-14 28-26M50 68c-12-4-20-12-24-22M50 68c12-4 20-12 24-22M50 50c-10-3-16-10-20-18M50 50c10-3 16-10 20-18M50 32c-6-2-10-6-12-12M50 32c6-2 10-6 12-12"/></g>',herb:'<path d="M50 92V52" stroke="#3f8a5c" stroke-width="3" fill="none"/><path d="M50 58C34 58 22 46 22 30c16 0 28 10 28 28z" fill="#5aa070"/><path d="M50 58c16 0 28-12 28-28-16 0-28 10-28 28z" fill="#4d9a63"/><path d="M50 42C42 36 40 24 50 14c10 10 8 22 0 28z" fill="#6bb27c"/>'});const $E={alocasia:"img/alocasia-frydek.jpg",monstera:"https://commons.wikimedia.org/wiki/Special:FilePath/Monstera_deliciosa2.jpg?width=700",philo:"https://commons.wikimedia.org/wiki/Special:FilePath/Philodendron_melanochrysum_10zz.jpg?width=700",thai:"img/monstera-thai-constellation.jpg"},Ti={prateleira:["lay","Prateleira"],sala:["home","Sala"],varanda:["sun","Varanda"],estufa:["leaf","Estufa"],outro:["box","Outro"]},Xf={water:"drop",fert:"flask",spray:"wind",prune:"bad",repot:"plant",leaf:"leaf",note:"bm",diag:"info"},gl=[["water","Rega"],["fert","Fertilização"],["spray","Pulverização"],["prune","Poda"],["repot","Transplante / substrato"],["leaf","Nova folha"],["note","Nota"]],Br=(()=>{try{return JSON.parse(localStorage.getItem("fc_wimg")||"{}")}catch{return{}}})(),qa={};function Zf(n){const e=JSON.parse(n.dataset.f||"[]");e.length?(n.dataset.f=JSON.stringify(e.slice(1)),n.src=e[0]):(n.remove(),vl())}window.imgFail=Zf;function vl(){!document.querySelectorAll||typeof fetch>"u"||document.querySelectorAll(".ph[data-w]").forEach(n=>{const e=n.dataset.w;if(!e||n.querySelector("img"))return;const t=s=>{if(!s||n.querySelector("img"))return;const r=document.createElement("img");r.alt=n.dataset.alt||"",r.loading="lazy",r.src=s.u,r.dataset.f=JSON.stringify(s.s&&s.s!==s.u?[s.s]:[]),r.onerror=function(){Zf(this)},n.appendChild(r)};if(Br[e]!==void 0){t(Br[e]);return}qa[e]||(qa[e]=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(e)).then(s=>s.ok?s.json():null).then(s=>{if(!s)return null;const r=s.thumbnail&&s.thumbnail.source,i=r?{u:r.replace(/\/\d+px-/,"/640px-"),s:r}:null;Br[e]=i;try{localStorage.setItem("fc_wimg",JSON.stringify(Br))}catch{}return i}).catch(()=>null)),qa[e].then(t)})}const ts=(n,e="")=>{const t=ne[n.sp]||ne.outra,s=m.photos[n.id]||$E[n.sp];return`<div class="ph ${e}" data-w="${t.w||""}" data-alt="${O(n.n)}"><svg viewBox="0 0 100 100" aria-hidden="true">${tt[t.art]||tt.monstera}</svg>${s?`<img src="${s}" alt="${O(n.n)}" loading="lazy" onerror="imgFail(this)">`:""}</div>`},ep=["theme","notifDay"],hs=["plants","shelves","waters","streak","lastDay","avatar","photos","remind","tips"],tp=["plants","shelves","waters","streak","lastDay","remind","tips"],In=n=>"fc_u_"+Tn(n),gn=()=>({plants:[],shelves:[{id:"s1",n:"Sala",type:"sala",d:""}],waters:0,streak:0,lastDay:null,avatar:null,photos:{},remind:!0,tips:!0});function FE(){const n=de(),e=t=>Date.now()-t*864e5;return Object.assign(gn(),{shelves:[{id:"s1",n:"Prateleira 1 – Superior",type:"prateleira",d:"Monsteras e filodendros"},{id:"s2",n:"Prateleira 2 – Central",type:"prateleira",d:"Alocasias e begónias"},{id:"s3",n:"Prateleira 3 – Inferior",type:"prateleira",d:"Propagações e musgos"}],plants:[{id:1,n:"Alocasia Frydek",sp:"alocasia",shelf:"s1",ml:150,freq:6,last0:Et(n,-6),note:"Substrato seco à superfície",h:[]},{id:2,n:"Monstera Deliciosa",sp:"monstera",shelf:"s2",ml:250,freq:8,last0:Et(n,-6),h:[]},{id:3,n:"Philodendron Melanochrysum",sp:"philo",shelf:"s3",ml:0,freq:5,last0:Et(n,-2),h:[]},{id:4,n:"Monstera Thai Constellation",sp:"thai",shelf:"s1",ml:150,freq:7,last0:Et(n,-4),fav:!0,hum:76,temp:24,soil:58,readAt:Date.now(),h:[{id:"a1",k:"water",t:"Rega leve (150ml)",d:"Água desmineralizada + pH 6.2",ts:e(4)},{id:"a2",k:"leaf",t:"Nova folha detetada",d:"Comprovada fenestração precoce",ts:e(5)},{id:"a3",k:"fert",t:"Fertilização suave",d:"Solução NPK 10-10-10 a 25%",ts:e(12)}]}]})}let m=Object.assign({tab:"home",plant:null,ptab:"resumo",hist:!1,q:"",f:"all",m:null,sym:[],sp:null,photo:null,hf:"all",pop:!1,swap:!1,theme:"auto",loggedIn:!1,sessionUser:null,authView:"login",notifDay:null},gn()),He=!0,Ii=null,Fs=null;const Pe=n=>m.plants.find(e=>String(e.id)===String(n)),An=n=>n.ml?n.ml+"ml":"borrifar",Sn=n=>(m.shelves.find(e=>e.id===n.shelf)||{n:"Sem espaço"}).n;function ta(n){const e=t=>n.h.filter(s=>s.k===t).map(s=>ft(new Date(s.ts))).sort();n.last=[n.last0,...e("water")].filter(Boolean).sort().pop(),n.lastFert=e("fert").pop()||null,n.lastRepot=e("repot").pop()||null}const na=n=>n.freq-es(n.last,de()),Nt=()=>m.plants.forEach(n=>{n.days=na(n)});function ns(n,e,t,s,r){n.h.unshift({id:"h"+Date.now()+Math.random().toString(36).slice(2,6),k:e,t,d:s||"",ts:r||Date.now()}),n.h.sort((i,o)=>o.ts-i.ts),ta(n),n.days=na(n)}function Ai(){const n=de(),e={1:"alocasia",2:"monstera",3:"philo",4:"thai"},t=i=>i&&typeof i=="object";m.shelves=(Array.isArray(m.shelves)?m.shelves:[]).filter(t).map((i,o)=>({id:String(i.id||"s"+(o+1)),n:String(i.n||"Espaço"),type:i.type||"prateleira",d:String(i.d||"")})),m.photos=t(m.photos)?m.photos:{},m.plants=(Array.isArray(m.plants)?m.plants:[]).filter(t),m.waters=+m.waters||0,m.streak=+m.streak||0,m.remind=m.remind!==!1,m.tips=m.tips!==!1;const s=i=>{if(m.shelves.some(l=>l.id===i))return i;const o=/Superior/.test(i||"")?0:/Central/.test(i||"")?1:/Base|Inferior/.test(i||"")?2:-1;return(o>=0&&m.shelves[o]?m.shelves[o]:m.shelves[0]||{}).id||""},r={};m.plants.forEach((i,o)=>{for(i.id=+i.id||Date.now()+o;r[i.id];)i.id++;r[i.id]=1,i.n=String(i.n||"Planta"),i.sp=ne[i.sp]?i.sp:e[i.id]||"outra";const l=ne[i.sp];if(i.freq=+i.freq>0?+i.freq:l.freq,i.ml==null||isNaN(+i.ml)){const d=/(\d+)\s*ml/i.exec(i.how||"");i.ml=d?+d[1]:i.how?0:l.ml}else i.ml=+i.ml;i.shelf=s(i.shelf);const u=i.days!=null&&!isNaN(+i.days)?+i.days:null;/^\d{4}-\d{2}-\d{2}$/.test(i.last0||"")||(i.last0=u!=null?Et(n,-(i.freq-u)):n),i.h=(Array.isArray(i.h)?i.h:[]).filter(t).map((d,f)=>{if(d.k&&+d.ts>0)return d;const g=d.k||(d.i==="drop"?"water":d.i==="flask"?"fert":d.i==="leaf"?"leaf":"note");let v=+d.ts>0?+d.ts:Date.now();const S=String(d.w||"");if(!(+d.ts>0))if(/Ontem/.test(S))v-=864e5;else{const P=/(\d+)\s*dias/.exec(S);P&&(v-=P[1]*864e5)}return{id:String(d.id||"h"+i.id+"_"+f),k:g,t:String(d.t||"Registo"),d:String(d.d||""),ts:v}}),i.tasks=(Array.isArray(i.tasks)?i.tasks:[]).filter(t),i.fav=!!i.fav,delete i.how,ta(i),i.days=na(i)})}function UE(n){let e=null,t=null;try{t=localStorage.getItem(In(n)),e=JSON.parse(t||"null")}catch{e=null}if(t&&!(e&&typeof e=="object")){try{localStorage.setItem("fc_bak_"+Date.now(),t)}catch{}e=null}const s=!!(e&&typeof e=="object");(!e||typeof e!="object")&&(e=!t&&/^sofia@flora\.com$/i.test(String(n).trim())?FE():gn());const r=gn();hs.forEach(i=>{m[i]=e[i]!==void 0&&e[i]!==null?e[i]:r[i]});try{Ai()}catch{try{localStorage.setItem("fc_bak_"+Date.now(),JSON.stringify(e))}catch{}Object.assign(m,gn()),Ai()}return s}try{const n=JSON.parse(localStorage.getItem("fc")||"null");if(n){const e=n.sessionUser&&n.sessionUser.email||"sofia@flora.com";if(n.plants&&!localStorage.getItem(In(e))){const t={};if(hs.forEach(s=>{n[s]!==void 0&&(t[s]=n[s])}),n.fav&&t.plants){const s=t.plants.find(r=>r.id===4);s&&(s.fav=!0)}localStorage.setItem(In(e),JSON.stringify(t))}localStorage.setItem("fc_s",JSON.stringify({loggedIn:n.loggedIn,sessionUser:n.sessionUser,theme:n.theme||"auto"})),localStorage.removeItem("fc")}}catch{}try{const n=JSON.parse(localStorage.getItem("fc_s")||"null");n&&ep.forEach(e=>{n[e]!==void 0&&(m[e]=n[e])})}catch{}try{localStorage.removeItem("fc_accounts")}catch(n){console.error("Não foi possível remover contas locais antigas.",n)}let Tt=!1,Si;const Gs=()=>{try{const n={};if(ep.forEach(e=>n[e]=m[e]),localStorage.setItem("fc_s",JSON.stringify(n)),m.loggedIn&&m.sessionUser){const e={};hs.forEach(t=>e[t]=m[t]),localStorage.setItem(In(m.sessionUser.email),JSON.stringify(e))}}catch{U("Sem espaço para guardar. Exporta um backup e reduz as fotos.")}sp()},B=n=>document.querySelector(n);let rh;function U(n,e){const t=B("#toast");t&&(Ii=e||null,t.innerHTML=`<span>${O(n)}</span>${e?'<button data-a="undo">Desfazer</button>':""}`,t.classList.add("on"),clearTimeout(rh),rh=setTimeout(()=>{t.classList.remove("on"),Ii=null},e?5500:2600))}function ye(n,e){console.error(n,e),U({"auth/email-already-in-use":"Este e-mail já está associado a uma conta.","auth/invalid-email":"O endereço de e-mail não é válido.","auth/invalid-credential":"E-mail ou palavra-passe inválidos.","auth/weak-password":"A palavra-passe deve ter pelo menos 6 caracteres.","auth/too-many-requests":"Demasiadas tentativas. Tenta novamente mais tarde.","auth/network-request-failed":"Sem ligação à internet. Verifica a tua ligação.","auth/operation-not-allowed":"Ativa o fornecedor E-mail/palavra-passe na Firebase Console.","auth/popup-blocked":"O browser bloqueou a janela da Google. Permite pop-ups para este site e tenta de novo.","auth/unauthorized-domain":"Este domínio não está autorizado na Firebase Console (Authentication → Domínios autorizados).","auth/account-exists-with-different-credential":"Já existe uma conta com este e-mail. Entra com e-mail e palavra-passe.","auth/user-mismatch":"Escolhe a mesma conta Google com que entraste.","auth/requires-recent-login":"Por segurança, termina sessão e volta a entrar antes de repetir.","permission-denied":"O Firestore recusou o acesso. Confirma que publicaste as regras de segurança."}[e&&e.code]||`${n} Tenta novamente.`)}function np(){const n={};return tp.forEach(e=>n[e]=m[e]),JSON.parse(JSON.stringify(n))}function sp(){!Tt||!Te.currentUser||!m.loggedIn||(clearTimeout(Si),Si=setTimeout(async()=>{const n=Te.currentUser;if(!(!Tt||!n||!m.loggedIn))try{await Zi($e(ge,"users",n.uid),{state:np(),updatedAt:us()})}catch(e){ye("Não foi possível sincronizar com o Firestore. Os dados continuam guardados neste dispositivo.",e)}},700))}function jE(n){const e=gn();tp.forEach(t=>{m[t]=n[t]!==void 0?n[t]:e[t]}),Ai()}function qE(){const n=document.documentElement;m.theme==="auto"?n.removeAttribute("data-theme"):n.setAttribute("data-theme",m.theme)}const rp=()=>m.theme==="dark"||m.theme==="auto"&&!!window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;function _l(){const n=[];m.plants.forEach(t=>{const s=na(t);s<0?n.push({k:"over",p:t,t:"Rega atrasada há "+-s+(s===-1?" dia":" dias")}):s===0&&n.push({k:"today",p:t,t:"Regar hoje"}),t.lastFert&&es(t.lastFert,de())>=14&&n.push({k:"fert",p:t,t:"Última fertilização há "+es(t.lastFert,de())+" dias"}),(t.tasks||[]).filter(r=>!r.done).forEach(r=>n.push({k:"task",p:t,t:r.t,id:r.id}))});const e={over:0,today:1,task:2,fert:3};return n.sort((t,s)=>e[t.k]-e[s.k])}function sa(){if(!m.loggedIn||!m.remind||!("Notification"in window)||Notification.permission!=="granted")return;const n=de();if(m.notifDay===n)return;const e=_l().filter(t=>t.k!=="fert");if(e.length){m.notifDay=n,Gs();try{new Notification("FloraCabinet",{body:e.length+(e.length===1?" tarefa pendente: ":" tarefas pendentes: ")+e.slice(0,3).map(t=>t.p.n).join(", ")})}catch{}}}const ds=n=>{const e=_l().length;return`<div class="top hd"><div class="brand">${D("plant")}${n||"FloraCabinet"}</div><div class="row" style="gap:4px"><button class="ib" data-a="bell" aria-label="Alertas${e?" ("+e+")":""}">${D("bell")}${e?`<i class="bdg">${e}</i>`:""}</button><button class="ib av" data-a="tab" data-v="perfil" aria-label="Perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${ml()}</span>`}</button></div></div>`},ih=(n,e,t)=>`<button class="tog" role="switch" aria-checked="${e}" aria-label="${t}" data-a="${n}"></button>`,yl=n=>n<0?`Atrasada ${-n} d`:n===0?"Hoje":n===1?"Amanhã":`Em ${n} dias`,ah=n=>Math.max(6,Math.min(100,Math.round(100*(n.freq-n.days)/n.freq))),zE=`<svg class="deco d1" viewBox="0 0 100 100" aria-hidden="true">${tt.monstera}</svg><svg class="deco d2" viewBox="0 0 100 100" aria-hidden="true">${tt.philo}</svg><svg class="deco d3" viewBox="0 0 100 100" aria-hidden="true">${tt.alocasia}</svg>`,wl=`<button class="btn sm" data-a="plant-new">${D("plus")}Adicionar planta</button>`;function ip(){Nt();const n=m.plants.length,e=m.plants.filter(v=>v.days<=0).sort((v,S)=>v.days-S.days),t=e.filter(v=>v.days<0).length,s=m.plants.filter(v=>v.days>0).sort((v,S)=>v.days-S.days),r=n-e.length,i=n?r/n*100:100,o=new Date().getHours(),l=o<12?"am":o<19?"pm":"nt",u=O((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]||""),d=new Date().toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),f=n?e.length?(e.length==1?"Uma planta precisa":e.length+" plantas precisam")+" da tua atenção.":"Nenhuma planta precisa de rega hoje.":"Começa por adicionar a tua primeira planta.",g=[["water-all","drop","Regar tudo",e.length?e.length+" pendente"+(e.length>1?"s":""):"Tudo em dia",""],["plant-new","plus","Nova planta","Adicionar ao armário",""],["tab","plant","Plantas",n+" no armário","plantas"],["tab","box","Armário",m.shelves.length+" espaço"+(m.shelves.length==1?"":"s"),"armario"]];return ds()+`<section class="hb ${l}">${zE}<span class="hb-art">${D(l==="nt"?"moon":"sun")}</span><div><div class="hb-k">${d}</div><h1>${DE()}${u?", "+u:""}</h1><p>${f}</p><div class="hb-chips"><span class="chip">${D("plant")}${n} planta${n==1?"":"s"}</span><span class="chip">${D("drop")}${e.length?e.length+" por regar":"Tudo regado"}</span>${t?`<span class="chip">${D("info")}${t} atrasada${t>1?"s":""}</span>`:""}</div></div><div class="hb-ring">${NE(i)}<span>em dia</span></div></section>
 <div class="qa">${g.map(v=>`<button class="qt" data-a="${v[0]}"${v[4]?` data-v="${v[4]}"`:""}><span class="qi">${D(v[1])}</span><b>${v[2]}</b><small>${v[3]}</small></button>`).join("")}</div>
 ${n?`<div class="cols"><div>
 <div class="sec"><h2>Foco do Dia: Rega</h2><span class="tag">${e.length} pendente${e.length==1?"":"s"}</span></div>
 ${e.map(v=>`<div class="card feat">${ts(v,"wide")}<div class="fb"><div class="row sp"><div class="lbl">${O(Sn(v))}</div>${v.days<0?`<span class="tag late">Atrasada ${-v.days} d</span>`:""}</div><div class="name big">${O(v.n)}</div><p class="sub">${O(v.note||"Rega programada")} · ${An(v)} recomendados</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn water grow" data-a="water" data-id="${v.id}">${D("drop")}Marcar regada</button><button class="btn ghost" data-a="open" data-id="${v.id}" data-tab="rega">${D("info")}Como regar</button></div></div></div>`).join("")||`<div class="card empty"><span class="circ ct">${D("ok")}</span><b>Tudo regado!</b><span>As tuas plantas agradecem. Volta amanhã.</span></div>`}
 </div><div>
 <div class="sec"><h2>O teu progresso</h2></div><div class="card"><div class="stats"><div><b class="cnt" data-n="${n}">${n}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="sec" style="margin-top:8px"><h2>A seguir nos próximos dias</h2></div>
 <div class="card list">${s.slice(0,6).map(v=>`<button class="it" data-a="open" data-id="${v.id}">${ts(v,"thumb")}<span class="grow"><div class="name">${O(v.n)}</div><div class="sub sm">${O(Sn(v))} · ${An(v)}</div></span><span class="chip">${yl(v.days)}</span></button>`).join("")||'<div class="empty">Sem regas agendadas.</div>'}</div>
 ${m.tips?`<div class="card tip"><span class="circ ct">${D("bulb")}</span><div><div class="lbl">Dica do dia</div><p>${sh[new Date().getDate()%sh.length]}</p></div></div>`:""}
 </div></div>`:`<div class="card empty" style="margin-top:20px"><span class="circ ct">${D("plant")}</span><b>O teu armário está vazio</b><span>Adiciona uma planta com a espécie, o espaço e a frequência de rega.</span>${wl}</div>`}`}function BE(){Nt();const n=e=>{const t=m.plants.filter(f=>f.shelf===e.id),s=t.filter(f=>f.days<0).length,r=t.filter(f=>f.days===0).length,i=t.filter(f=>f.hum!=null),o=i.length?Math.round(i.reduce((f,g)=>f+g.hum,0)/i.length):null,l=t.filter(f=>f.days>0).sort((f,g)=>f.days-g.days)[0],u=Ti[e.type]||Ti.outro,d=s?`<span class="chip warn">${D("info")}${s} atrasada${s>1?"s":""}</span>`:r?`<span class="chip" style="color:var(--wa)">${D("drop")}${r} a regar hoje</span>`:t.length?'<span class="chip">Tudo em dia</span>':"";return`<div class="card shelf"><div class="row"><span class="circ ct">${D(u[0])}</span><span class="grow"><div class="name">${O(e.n)}</div><div class="sub sm">${O(e.d||u[1])}</div></span><button class="ib" data-a="shelf-edit" data-id="${e.id}" aria-label="Editar espaço">${D("edit")}</button></div>
  <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><span class="tag">${t.length} planta${t.length==1?"":"s"}</span>${d}</div>
  ${t.length?`<div class="sub sm" style="margin-top:12px">${l?"Próxima rega: "+O(l.n)+" ("+yl(l.days).toLowerCase()+")":""}${o!=null?`<br>Humidade (leituras manuais): ${o}%`:""}</div><div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">${t.map(f=>`<button data-a="open" data-id="${f.id}" aria-label="${O(f.n)}">${ts(f,"thumb")}</button>`).join("")}</div>`:'<p class="sub sm" style="margin-top:14px">Ainda sem plantas neste espaço.</p>'}<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn soft sm" data-a="plant-new" data-shelf="${e.id}">${D("plus")}Adicionar planta</button>${t.length?`<button class="btn ghost sm" data-a="filter" data-v="${e.id}">Ver plantas →</button>`:""}</div></div>`};return ds()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>O teu armário</h1><p class="sub">${m.shelves.length} espaço${m.shelves.length==1?"":"s"} · ${m.plants.length} planta${m.plants.length==1?"":"s"}</p></div><button class="btn sm" data-a="shelf-new">${D("plus")}Novo espaço</button></div><div class="shelves" style="margin-top:22px">${m.shelves.map(n).join("")||`<div class="card empty"><span class="circ ct">${D("box")}</span><b>Sem espaços</b><span>Cria uma prateleira ou zona (Sala, Varanda, Estufa…).</span></div>`}</div>`}const ap=()=>{const n=(m.q||"").toLowerCase().trim(),e=m.f||"all";return m.plants.filter(t=>(!n||(t.n+" "+Sn(t)+" "+(ne[t.sp]||ne.outra).n).toLowerCase().includes(n))&&(e==="all"||(e==="rega"?t.days<=0:e==="fav"?t.fav:t.shelf===e))).sort((t,s)=>s.fav-t.fav||t.n.localeCompare(s.n))},HE=n=>`<article class="pc"><button class="pcb" data-a="open" data-id="${n.id}">${ts(n,"sq")}<div class="name">${O(n.n)}${n.fav?` <span class="fv">${D("heart")}</span>`:""}</div><div class="sub sm">${O(Sn(n))} · ${yl(n.days)}</div></button>${n.days<=0?`<button class="qw" data-a="water" data-id="${n.id}" aria-label="Marcar ${O(n.n)} como regada" title="Marcar regada">${D("drop")}</button>`:""}</article>`,op=()=>{Nt();const n=ap();return n.length?n.map(HE).join(""):`<div class="none">${D("search")}<b>${m.plants.length?"Nenhuma planta encontrada":"Ainda não tens plantas"}</b>${m.plants.length?'<button class="btn soft sm" data-a="clear">Limpar filtros</button>':wl}</div>`};function GE(){if(m.plant){const t=Pe(m.plant);if(t)return KE(t);m.plant=null}Nt();const n=m.plants.filter(t=>t.days<=0).length,e=[["all","Todas"],["rega","Regar hoje"],["fav","Favoritas"]].concat(m.shelves.map(t=>[t.id,t.n]));return ds()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>Plantas</h1><p class="sub" id="pcount">${m.plants.length} plantas · ${n} a precisar de rega</p></div>${wl}</div><label class="search">${D("search")}<input id="psearch" type="search" placeholder="Procurar planta, espécie ou espaço…" value="${O(m.q||"")}" autocomplete="off" aria-label="Procurar plantas"></label><div class="chips">${e.map(t=>`<button data-a="fil" data-v="${t[0]}" aria-pressed="${(m.f||"all")===t[0]}">${O(t[1])}</button>`).join("")}</div><div class="grid" id="pgrid">${op()}</div>`}const WE=[["all","Tudo"],["water","Regas"],["fert","Fertilização"],["other","Outros"]];function KE(n){Nt();const e=ne[n.sp]||ne.outra,t=e.care,s=m.ptab||"resumo",r=n.days<0,i=(f,g,v)=>`<div class="it"><span class="circ">${D(f)}</span><span class="grow"><div class="sub sm">${g}</div><div>${v}</div></span></div>`,o=f=>`<ul class="ul">${f.map(g=>`<li>${O(g)}</li>`).join("")}</ul>`,l=f=>f.map(g=>`<div class="it"><span class="circ">${D(Xf[g.k]||"bm")}</span><span class="grow"><div class="name" style="font-size:16px">${O(g.t)}</div><div class="sub sm">${O(g.d)}</div></span><span class="chip">${vo(g.ts)}</span><button class="ib sm-ib" data-a="hdel" data-pid="${n.id}" data-id="${g.id}" aria-label="Apagar registo">${D("trash")}</button></div>`).join("")||'<div class="empty">Sem registos.</div>',u=n.tasks.filter(f=>!f.done);let d="";if(s==="resumo")d=`<div class="sec" style="margin-top:20px"><h2>Leituras manuais</h2><button class="lbl" data-a="read-edit" data-id="${n.id}">Atualizar</button></div>
 <p class="sub sm" style="margin:-4px 0 12px">Sem sensores ligados: estes valores são os que registas${n.readAt?" (atualizado "+vo(n.readAt).toLowerCase()+")":""}.</p>
 <div class="m"><div class="card"><small>Humidade do ar</small><b>${n.hum!=null?n.hum+"%":"—"}</b><div class="bar"><i style="width:${n.hum||0}%"></i></div><span>Ideal ${t.hum}</span></div><div class="card"><small>Temperatura</small><b>${n.temp!=null?n.temp+"°C":"—"}</b><div class="bar"><i style="width:${n.temp!=null?Math.min(100,n.temp*3):0}%"></i></div><span>Ideal ${t.temp}</span></div><div class="card"><small>Solo</small><b>${n.soil!=null?n.soil+"%":"—"}</b><div class="bar"><i style="width:${n.soil||0}%"></i></div><span>${n.soil==null?"Sem leitura":n.soil<30?"Seco":n.soil>80?"Encharcado":"Humidade ok"}</span></div><div class="card"><small>Última rega</small><b>${n.days<=n.freq?es(n.last,de())+" d":"—"}</b><div class="bar"><i style="width:${ah(n)}%"></i></div><span>${ja(n.last)}</span></div></div>
 <div class="sec"><h2>Próximas ações</h2></div><div class="card list">${i("drop","Próxima rega",(r?"Atrasada "+-n.days+(n.days===-1?" dia":" dias"):n.days===0?"Hoje":"Em "+n.days+(n.days===1?" dia":" dias"))+" · a cada "+n.freq+" dias")}${n.lastFert?i("flask","Fertilização","Última há "+es(n.lastFert,de())+" dias · sugerida a cada 14 dias"):""}${n.note?i("bm","Notas",O(n.note)):""}</div>
 ${u.length?`<div class="sec"><h2>Tarefas</h2></div><div class="card list">${u.map(f=>`<div class="it"><span class="circ ct">${D("ok")}</span><span class="grow">${O(f.t)}</span><button class="btn sm soft" data-a="task-done" data-pid="${n.id}" data-id="${f.id}">Feito</button></div>`).join("")}</div>`:""}
 <button class="btn w" data-a="log-open" data-pid="${n.id}">${D("plus")}Registar cuidado</button>`;else if(s==="rega")d=`<div class="sec" style="margin-top:20px"><h2>Plano de rega</h2></div><div class="card list">${i("clock","Frequência","A cada "+n.freq+' dias <span class="sub sm">(recomendado: '+t.freq.replace("A cada ","").toLowerCase()+")</span>")}${i("drop","Quantidade",An(n)+" por rega")}${i("flask","Tipo de água",t.agua)}${i("ok","Quando regar",t.teste)}</div>
 <div class="sec"><h2>Como regar</h2></div><div class="card"><ol class="steps">${t.steps.map(f=>`<li>${f}</li>`).join("")}</ol></div>
 <div class="two"><div class="card"><div class="lbl">Sinais de sede</div>${o(t.sede)}</div><div class="card"><div class="lbl">Sinais de excesso</div>${o(t.exc)}</div></div>`;else if(s==="cuidados")d=`<div class="sec" style="margin-top:20px"><h2>Cuidados</h2><span class="sub sm">Indicações gerais da espécie</span></div><div class="card list">${i("sun","Luz",t.luz)}${i("th","Temperatura",t.temp)}${i("drop","Humidade do ar",t.hum)}${i("plant","Substrato",t.subs)}${i("flask","Fertilização",t.fert+(n.lastFert?'<br><span class="sub sm">Última: '+ja(n.lastFert)+"</span>":""))}${n.lastRepot?i("plant","Último transplante",ja(n.lastRepot)):""}${i("info","Toxicidade",t.tox)}</div>
 <div class="sec"><h2>Dicas</h2></div><div class="card">${o(t.dicas)}</div><div class="sec"><h2>Problemas comuns</h2></div><div class="card">${o(t.probs)}</div>`;else{const f=m.hf||"all",g=n.h.filter(v=>f==="all"||(f==="other"?v.k!=="water"&&v.k!=="fert":v.k===f));d=`<div class="sec" style="margin-top:20px"><h2>Histórico</h2><span class="sub sm">${g.length} de ${n.h.length} registos</span></div><div class="chips" style="padding-top:0">${WE.map(v=>`<button data-a="hf" data-v="${v[0]}" aria-pressed="${f===v[0]}">${v[1]}</button>`).join("")}</div><div class="card list">${l(g)}</div><button class="btn w" data-a="log-open" data-pid="${n.id}">${D("plus")}Registar cuidado</button>`}return`<div class="top"><button class="ib" data-a="back" aria-label="Voltar">${D("back")}</button><div class="name" style="font-size:17px;text-align:center">${O(n.n)}</div><div class="row" style="gap:2px"><button class="ib" data-a="plant-edit" data-id="${n.id}" aria-label="Editar planta">${D("edit")}</button><button class="ib fav ${n.fav?"on":""} ${m.pop?"pop":""}" data-a="fav" data-id="${n.id}" aria-label="Favorita" aria-pressed="${!!n.fav}" style="color:${n.fav?"var(--pr)":"var(--mu)"}">${D("heart")}</button></div></div>
 <div class="dgrid"><div class="dl">${ts(n,"hero")}<div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="photo" data-src="cam" data-for="${n.id}">${D("cam")}Tirar foto</button><button class="btn ghost grow sm" data-a="photo" data-for="${n.id}">${D("img")}Galeria</button></div>
 <button class="btn ai w" data-a="ai-diag" data-id="${n.id}" style="margin-top:10px">${D("spark")}Diagnóstico com IA</button>
 <div class="card water"><div class="row"><span class="circ ct">${D("drop")}</span><div class="grow"><div class="sub sm">Próxima rega</div><div class="name big" style="margin:0">${r?"Atrasada "+-n.days+" d":n.days===0?"Hoje":"Em "+n.days+" dias"}</div></div><button class="btn sm water" data-a="water" data-id="${n.id}">Regada</button></div><div class="bar" style="margin-top:14px"><i style="width:${ah(n)}%"></i></div><div class="sub sm" style="margin-top:8px">${O(Sn(n))} · ${An(n)} a cada ${n.freq} dias</div></div></div>
 <div class="dr"><div class="seg tabs">${[["resumo","Resumo"],["rega","Rega"],["cuidados","Cuidados"],["hist","Histórico"]].map(f=>`<button data-a="ptab" data-v="${f[0]}" aria-pressed="${s===f[0]}">${f[1]}</button>`).join("")}</div><div class="tb ${m.swap?"swap":""}">${d}</div></div></div>`}function QE(){const n=m.sessionUser||{name:"",email:""};return ds("Perfil")+`<div class="avw"><button class="avatar" data-a="avatar" aria-label="Alterar foto de perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${ml()}</span>`}<i>${D("cam")}</i></button><div class="name big" style="margin:10px 0 0">${O(n.name)}</div>${x.profile?`<div class="lbl" style="margin-top:2px">@${O(x.profile.username)}</div>`:""}<div class="sub">${O(n.email)}</div></div>
 <div class="card"><div class="stats"><div><b class="cnt" data-n="${m.plants.length}">${m.plants.length}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="pgrid"><div>
 <div class="sec"><h2>Dados pessoais</h2></div><div class="card form"><label class="field"><span>Nome</span><input id="pf-name" value="${O(n.name)}" autocomplete="name"></label>${x.profile?`<label class="field"><span>Nome de utilizador</span><input id="pf-user" value="${O(x.profile.username)}" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label>`:""}<label class="field"><span>E-mail</span><input id="pf-email" type="email" value="${O(n.email)}" autocomplete="email"></label><button class="btn w" data-a="save-profile">${D("ok")}Guardar alterações</button></div>
 <div class="sec"><h2>Segurança</h2></div><div class="card form">${bi("pf-old","Palavra-passe atual","••••••••","current-password")}${bi("pf-new","Nova palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn soft w" data-a="save-pw">${D("lock")}Alterar palavra-passe</button></div>
 <div class="sec"><h2>Backup dos dados</h2></div><div class="card form"><p class="sub sm">Os dados ficam neste browser, ligados a esta conta. Exporta um backup regularmente: se limparem os dados do browser, perdes tudo.</p><button class="btn soft w" data-a="export-json">${D("bm")}Exportar backup (JSON)</button><div class="two"><button class="btn ghost" data-a="export-csv">Plantas (CSV)</button><button class="btn ghost" data-a="export-hist">Histórico (CSV)</button></div><button class="btn ghost w" data-a="import-pick">${D("plus")}Importar backup…</button></div>
 </div><div>
 <div class="sec"><h2>Aparência</h2></div><div class="card"><div class="seg" style="margin:0">${[["auto","Sistema"],["light","Claro"],["dark","Escuro"]].map(e=>`<button data-a="theme" data-v="${e[0]}" aria-pressed="${m.theme===e[0]}">${e[1]}</button>`).join("")}</div></div>
 <div class="sec"><h2>Notificações</h2></div><div class="card list"><div class="it"><span class="circ">${D("drop")}</span><span class="grow"><div class="name" style="font-size:16px">Lembretes de rega</div><div class="sub sm">Avisos do browser sobre regas e tarefas. Só funcionam com a app aberta.</div></span>${ih("remind",m.remind,"Lembretes de rega")}</div><div class="it"><span class="circ">${D("bulb")}</span><span class="grow"><div class="name" style="font-size:16px">Dica do dia</div><div class="sub sm">Mostrada no ecrã inicial</div></span>${ih("tips",m.tips,"Dica do dia")}</div></div>
 <div class="sec"><h2>Sessão</h2></div><button class="btn ghost w" data-a="logout">${D("out")}Terminar sessão</button><button class="btn danger w" data-a="delete-acc" style="margin-top:10px">${D("trash")}Eliminar conta</button>
 </div></div>`}const lp=(n,e)=>(n=(n||"").toLowerCase().trim(),ee.map(s=>{const r=Object.keys(ne).filter(i=>ne[i].cat===s&&(!n||ne[i].n.toLowerCase().includes(n))).sort((i,o)=>ne[i].n.localeCompare(ne[o].n));return r.length?`<optgroup label="${s}">${r.map(i=>`<option value="${i}" ${i===e?"selected":""}>${ne[i].n}</option>`).join("")}</optgroup>`:""}).join("")||"<option disabled>Sem resultados</option>"),hn=n=>`<div class="mwrap"><div class="mback" data-a="mx"></div><div class="msheet" role="dialog" aria-modal="true">${n}</div></div>`,dn=n=>`<div class="row sp" style="margin-bottom:6px"><div class="name big" style="margin:0">${n}</div><button class="ib" data-a="mx" aria-label="Fechar">${D("x")}</button></div>`;let W={photo:null,res:null,err:"",busy:!1,run:0,saved:!1,tasked:!1};const oh=n=>{W={photo:n||null,res:null,err:"",busy:!1,run:W.run+1,saved:!1,tasked:!1}},lh=n=>Math.round(Math.max(0,Math.min(1,+n||0))*100),ch=(n,e,t,s)=>(n=Math.round(+n),Number.isFinite(n)?Math.max(e,Math.min(t,n)):s),Ri={saudavel:["Saudável","ok"],atencao:["Precisa de atenção","warn"],critico:["Estado crítico","bad"],sem_planta:["Sem planta na foto","warn"]},JE={baixa:"Ligeiro",media:"Moderado",alta:"Grave"};async function cp(){const n=m.m;if(!n||n.k!=="ai"||!W.photo||W.busy)return;const e=++W.run;W.busy=!0,W.err="",W.res=null,W.saved=W.tasked=!1,me();try{let t;if(n.mode==="diag"){const s=Pe(n.pid);if(!s)throw new Error("planta");const r=ne[s.sp]||ne.outra;t=await PE(W.photo,{especie:r.n,nome:s.n,freq:s.freq,ml:s.ml,diasDesdeRega:es(s.last,de()),notas:s.note||""})}else t=await CE(W.photo,Object.keys(ne).map(s=>({k:s,n:ne[s].n})));if(e!==W.run)return;W.res=t||{}}catch(t){if(e!==W.run)return;console.warn("IA:",t),W.err=RE(t)}W.busy=!1,m.m&&m.m.k==="ai"&&me()}function YE(n){const e=n.mode==="diag",t=e?Pe(n.pid):null,s=W.res,r=o=>`<ul class="ul">${o.map(l=>`<li>${O(l)}</li>`).join("")}</ul>`;let i="";if(s&&e){const o=Ri[s.estado]||Ri.atencao,l=Array.isArray(s.problemas)?s.problemas.filter(d=>d&&d.nome):[],u=Array.isArray(s.cuidados)?s.cuidados.filter(Boolean):[];i=`<div class="ai-res"><div class="row sp"><span class="ai-st ${o[1]}">${o[0]}</span><span class="sub sm">Confiança ${lh(s.confianca)}%</span></div>
  ${s.planta_vista?`<div class="sub sm" style="margin-top:8px">Parece: ${O(s.planta_vista)}</div>`:""}<p style="margin:8px 0 0">${O(s.resumo||"")}</p>
  ${l.length?`<div class="lbl" style="margin-top:14px">Problemas</div><div class="list">${l.map(d=>`<div class="it"><span class="grow"><div style="font-weight:600">${O(d.nome)}</div><div class="sub sm">${O(d.causa||"")}</div></span><span class="chip g-${O(d.gravidade||"media")}">${JE[d.gravidade]||"Moderado"}</span></div>`).join("")}</div>`:""}
  ${u.length?`<div class="lbl" style="margin-top:14px">Cuidados a ter</div>${r(u)}`:""}
  ${s.rega?`<div class="lbl" style="margin-top:14px">Rega</div><p class="sub" style="margin:4px 0 0">${O(s.rega)}</p>`:""}
  ${s.estado!=="sem_planta"?`<div class="two" style="margin-top:16px"><button class="btn soft" data-a="ai-save" ${W.saved?"disabled":""}>${D("bm")}${W.saved?"Guardado":"Guardar no histórico"}</button>${u.length?`<button class="btn ghost" data-a="ai-tasks" ${W.tasked?"disabled":""}>${D("ok")}${W.tasked?"Tarefas criadas":"Criar tarefas"}</button>`:""}</div>`:""}</div>`}else if(s&&!e)if(s.e_planta===!1)i='<div class="ai-res"><span class="ai-st warn">Sem planta na foto</span><p class="sub" style="margin:8px 0 0">Não encontrei uma planta nesta foto. Experimenta outra, com a planta bem visível.</p></div>';else{const o=s.chave in ne?s.chave:"outra",l=(Array.isArray(s.alternativas)?s.alternativas:[]).filter(u=>u&&u.nome&&u.chave in ne&&u.chave!==o).slice(0,3);i=`<div class="ai-res"><div class="row sp"><div class="name big" style="margin:0">${O(s.nome_comum||"Planta")}</div><span class="sub sm">Confiança ${lh(s.confianca)}%</span></div>
   ${s.nome_cientifico?`<div class="sub"><i>${O(s.nome_cientifico)}</i></div>`:""}
   <div class="sub sm" style="margin-top:10px">Ficha de cuidados: <b>${O(ne[o].n)}</b>${o==="outra"?" (não está no catálogo: os cuidados vêm da IA)":""}</div>
   ${s.dica?`<p class="sub" style="margin:10px 0 0">${O(s.dica)}</p>`:""}
   <button class="btn w" data-a="ai-use" data-v="${o}" style="margin-top:14px">${D("plus")}Adicionar esta planta</button>
   ${l.length?`<div class="lbl" style="margin-top:14px">Não é esta? Talvez seja:</div><div class="chips" style="padding:6px 0 0">${l.map(u=>`<button data-a="ai-use" data-v="${u.chave}" data-n="${O(u.nome)}">${O(u.nome)}</button>`).join("")}</div>`:""}</div>`}return hn(`${dn(e?"Diagnóstico com IA":"Identificar planta")}
 <p class="sub sm" style="margin:0 0 12px">${e?O(t?t.n:"")+" · tira uma foto nítida da planta e das folhas com problemas.":"Tira uma foto da planta inteira, com as folhas bem visíveis."}</p>
 <div class="ai-ph ${W.busy?"busy":""}">${W.photo?`<img src="${W.photo}" alt="Foto a analisar">`:`<span>${D("spark")}</span>`}${W.busy?'<i class="scan"></i>':""}</div>
 <div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="ai-pick" data-src="cam" ${W.busy?"disabled":""}>${D("cam")}Tirar foto</button><button class="btn ghost grow sm" data-a="ai-pick" ${W.busy?"disabled":""}>${D("img")}Galeria</button></div>
 ${W.busy?'<p class="sub ai-busy">A analisar com o Gemini…</p>':""}
 ${W.err?`<div class="ai-err">${O(W.err)}</div>`:""}
 ${W.photo&&!W.busy&&!s?`<button class="btn ai w" data-a="ai-run" style="margin-top:12px">${D("spark")}${W.err?"Tentar novamente":e?"Analisar esta foto":"Identificar"}</button>`:""}
 ${i}
 <p class="sub sm ai-note">Resultados gerados por IA (Gemini). Podem conter erros: confirma antes de tomar decisões importantes.</p>`)}function XE(){const n=m.m;if(!n)return"";if(n.k==="dlg")return hn(`${dn(O(n.title||"Confirmar"))}<p class="sub" style="margin:8px 0 18px">${O(n.msg)}</p><div class="row" style="gap:10px"><button class="btn ghost grow" data-a="mx">Cancelar</button><button class="btn danger grow" data-a="dlg-ok">${O(n.ok||"Confirmar")}</button></div>`);if(n.k==="ai")return YE(n);if(n.k==="plant"){const e=n.id?Pe(n.id):null,t=e?e.sp:n.sp||"monstera",s=ne[t]||ne.outra,r=!e&&n.ai,i=r?{n:r.n||s.n,ml:t==="outra"&&r.ml!=null?r.ml:s.ml,freq:t==="outra"&&r.freq?r.freq:s.freq}:s;return hn(`${dn(e?"Editar planta":"Nova planta")}<div class="form" style="margin-top:12px">
  ${e?"":r?`<div class="ai-pick">${r.photo?`<img src="${r.photo}" alt="">`:""}<div class="grow"><div class="lbl">Identificada pela IA</div><div class="sub sm">${O(r.n||"")}${r.sci?" · <i>"+O(r.sci)+"</i>":""}</div></div></div>`:`<button class="btn ai w" data-a="ai-ident">${D("spark")}Identificar por foto com IA</button>`}
  <div class="field"><span>Espécie / ficha de cuidados</span><input id="f-q" class="fld" type="search" placeholder="Procurar espécie (ex.: monstera, cacto, manjericão)…" autocomplete="off"><select id="f-sp" class="fld spl" size="5" aria-label="Espécie">${lp("",t)}</select></div>
  <label class="field"><span>Nome</span><input id="f-n" class="fld" maxlength="40" value="${O(e?e.n:i.n)}"></label>
  <label class="field"><span>Espaço</span><select id="f-sh" class="fld">${m.shelves.map(o=>`<option value="${o.id}" ${(e?e.shelf:n.shelf||m.shelves[0].id)===o.id?"selected":""}>${O(o.n)}</option>`).join("")}</select></label>
  <div class="two"><label class="field"><span>Água por rega (ml)</span><input id="f-ml" class="fld" type="number" min="0" max="2000" value="${e?e.ml:i.ml}"></label><label class="field"><span>Frequência (dias)</span><input id="f-fr" class="fld" type="number" min="1" max="90" value="${e?e.freq:i.freq}"></label></div>
  <p class="sub sm" style="margin-top:-4px">0 ml = borrifar. A próxima rega é calculada a partir da última rega e desta frequência.</p>
  ${e?"":`<label class="field"><span>Última rega</span><input id="f-last" class="fld" type="date" max="${de()}" value="${de()}"></label>`}
  <label class="field"><span>Notas</span><input id="f-note" class="fld" maxlength="120" value="${O(e&&e.note||"")}" placeholder="Ex.: perto da janela, substrato novo…"></label>
  <button class="btn w" data-a="plant-save" data-id="${e?e.id:""}">${D("ok")}${e?"Guardar alterações":"Adicionar planta"}</button>${e?`<button class="btn danger w" data-a="plant-del" data-id="${e.id}">${D("trash")}Apagar planta</button>`:""}</div>`)}if(n.k==="shelf"){const e=n.id?m.shelves.find(t=>t.id===n.id):null;return hn(`${dn(e?"Editar espaço":"Novo espaço")}<div class="form" style="margin-top:12px">
  <label class="field"><span>Nome</span><input id="s-n" class="fld" maxlength="40" value="${O(e?e.n:"")}" placeholder="Ex.: Varanda, Estufa, Sala…"></label>
  <label class="field"><span>Tipo</span><select id="s-t" class="fld">${Object.keys(Ti).map(t=>`<option value="${t}" ${(e?e.type:"sala")===t?"selected":""}>${Ti[t][1]}</option>`).join("")}</select></label>
  <label class="field"><span>Descrição</span><input id="s-d" class="fld" maxlength="80" value="${O(e?e.d:"")}" placeholder="Opcional"></label>
  <button class="btn w" data-a="shelf-save" data-id="${e?e.id:""}">${D("ok")}${e?"Guardar alterações":"Criar espaço"}</button>${e?`<button class="btn danger w" data-a="shelf-del" data-id="${e.id}">${D("trash")}Apagar espaço</button>`:""}</div>`)}if(n.k==="log"){const e=Pe(n.pid);return e?hn(`${dn("Registar cuidado")}<p class="sub sm">${O(e.n)}</p><div class="tiles">${gl.map(t=>`<button class="tl" data-a="pick" data-v="${t[0]}" aria-pressed="${(n.t||"water")===t[0]}">${D(Xf[t[0]])}${t[1]}</button>`).join("")}</div><div class="form"><label class="field"><span>Data</span><input id="lg-d" class="fld" type="date" max="${de()}" value="${de()}"></label><label class="field"><span>Nota (opcional)</span><input id="lg-n" class="fld" maxlength="80" placeholder="Ex.: adubo líquido, vaso novo…"></label><p class="sub sm" style="margin-top:-4px">Rega e fertilização atualizam o calendário.</p><button class="btn w" data-a="log-save" data-id="${e.id}">${D("ok")}Guardar registo</button></div>`):""}if(n.k==="read"){const e=Pe(n.pid);if(!e)return"";const t=s=>s??"";return hn(`${dn("Atualizar leituras")}<p class="sub sm">${O(e.n)} · valores introduzidos por ti (sem sensores). Deixa vazio para limpar.</p><div class="form" style="margin-top:12px"><div class="two"><label class="field"><span>Humidade do ar (%)</span><input id="r-h" class="fld" type="number" min="0" max="100" value="${t(e.hum)}"></label><label class="field"><span>Temperatura (°C)</span><input id="r-t" class="fld" type="number" min="-10" max="60" step="0.5" value="${t(e.temp)}"></label></div><label class="field"><span>Humidade do solo (%)</span><input id="r-s" class="fld" type="number" min="0" max="100" value="${t(e.soil)}"></label><button class="btn w" data-a="read-save" data-id="${e.id}">${D("ok")}Guardar leituras</button></div>`)}if(n.k==="alerts"){const e=_l();return hn(`${dn("Alertas")}${e.length?`<div class="alist">${e.map(t=>`<div class="al"><span class="circ ${t.k==="over"?"warnc":"ct"}">${D(t.k==="task"?"ok":t.k==="fert"?"flask":"drop")}</span><span class="grow"><button class="aln" data-a="open" data-id="${t.p.id}">${O(t.p.n)}</button><div class="sub sm">${O(t.t)}</div></span>${t.k==="task"?`<button class="btn sm soft" data-a="task-done" data-pid="${t.p.id}" data-id="${t.id}">Feito</button>`:t.k==="fert"?`<button class="btn sm soft" data-a="log-open" data-pid="${t.p.id}" data-t="fert">Registar</button>`:`<button class="btn sm water" data-a="water" data-id="${t.p.id}">Regada</button>`}</div>`).join("")}</div>`:`<div class="empty"><span class="circ ct">${D("ok")}</span><b>Sem alertas</b><span>Está tudo em dia.</span></div>`}<p class="sub sm" style="margin-top:14px">${m.remind?"Avisos do browser ativos (só com a app aberta).":"Lembretes desativados no Perfil."}</p>`)}return""}function uh(n,e){const t=m.waters,s=m.streak,r=m.lastDay,i=[];e&&VE(e),n.forEach(l=>{ns(l,"water","Rega ("+An(l)+")","Marcada na app"),i.push([l,l.h[0].id]),m.waters++});const o=de();m.lastDay!==o&&(m.streak++,m.lastDay=o),Nt(),m.plants.every(l=>l.days>0)&&Db(),U(n.length>1?n.length+" plantas regadas ✓":n[0].n+" regada ✓",()=>{i.forEach(([l,u])=>{l.h=l.h.filter(d=>d.id!==u),ta(l)}),m.waters=t,m.streak=s,m.lastDay=r})}function ZE(n){const e=B("#f-n").value.trim(),t=B("#f-sp").value||m.m&&m.m.sp||"outra",s=B("#f-sh").value,r=Math.round(+B("#f-ml").value),i=Math.round(+B("#f-fr").value),o=B("#f-note").value.trim();if(!e)return U("Dá um nome à planta"),!1;if(!(i>=1&&i<=90))return U("A frequência deve estar entre 1 e 90 dias"),!1;if(!(r>=0&&r<=2e3))return U("A água deve estar entre 0 e 2000 ml"),!1;if(n)Object.assign(Pe(n),{n:e,sp:t,shelf:s,ml:r,freq:i,note:o});else{let l=B("#f-last")&&B("#f-last").value||de();l>de()&&(l=de());const u=m.plants.reduce((g,v)=>Math.max(g,+v.id||0),0)+1,d={id:u,n:e,sp:t,shelf:s,ml:r,freq:i,last0:l,note:o,fav:!1,h:[],tasks:[]};m.plants.push(d),ns(d,"note","Planta adicionada","Ficha: "+ne[t].n);const f=m.m&&m.m.ai;f&&(f.photo&&(m.photos[u]=f.photo),f.tip&&ns(d,"note","Identificada pela IA",(f.sci?f.sci+". ":"")+f.tip)),m.plant=u,m.tab="plantas",m.ptab="resumo",He=!0}return m.m=null,U(n?"Planta atualizada ✓":"Planta adicionada ✓"),!0}function eb(n){const e=B("#s-n").value.trim(),t=B("#s-t").value,s=B("#s-d").value.trim();return e?(n?Object.assign(m.shelves.find(r=>r.id===n),{n:e,type:t,d:s}):m.shelves.push({id:"s"+Date.now().toString(36),n:e,type:t,d:s}),m.m=null,U(n?"Espaço atualizado ✓":"Espaço criado ✓"),!0):(U("Dá um nome ao espaço"),!1)}function tb(n){const e=Pe(n),t=m.m.t||"water",s=B("#lg-d").value||de(),r=B("#lg-n").value.trim();if(s>de())return U("A data não pode ser futura"),!1;const i=(gl.find(o=>o[0]===t)||[])[1]||"Registo";return ns(e,t,t==="water"?"Rega ("+An(e)+")":i,r||(t==="water"?"Registada manualmente":""),xE(s)),t==="water"&&m.waters++,m.m=null,U("Cuidado registado ✓"),!0}function nb(n){const e=Pe(n),t=o=>{const l=B(o).value.trim();return l===""?null:+l},s=t("#r-h"),r=t("#r-t"),i=t("#r-s");return s!=null&&!(s>=0&&s<=100)||i!=null&&!(i>=0&&i<=100)||r!=null&&!(r>=-10&&r<=60)?(U("Há valores fora do intervalo"),!1):(e.hum=s,e.temp=r,e.soil=i,e.readAt=Date.now(),m.m=null,U("Leituras atualizadas ✓"),!0)}function sb(){const n=m.m;if(!(!n||n.k!=="dlg")){if(m.m=null,n.act==="del-plant"){const e=m.plants.findIndex(t=>String(t.id)===String(n.arg));e>=0&&(delete m.photos[m.plants[e].id],m.plants.splice(e,1),m.plant=null,U("Planta apagada"))}else if(n.act==="del-shelf")m.shelves=m.shelves.filter(e=>e.id!==n.arg),U("Espaço apagado");else if(n.act==="del-hist"){const[e,t]=n.arg.split("|"),s=Pe(e);s&&(s.h=s.h.filter(r=>r.id!==t),ta(s),U("Registo apagado"))}else if(n.act==="del-acc"){gb();return}else if(n.act==="del-post")Tb(n.arg);else if(n.act==="unfriend")_o(n.arg,"Amigo removido");else if(n.act==="import"&&Fs){const e=gn();hs.forEach(t=>{m[t]=Fs[t]!==void 0?Fs[t]:e[t]}),Ai(),Fs=null,U("Backup importado ✓")}}}function El(n,e,t){const s=new Blob([e],{type:t}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1500)}const rb=n=>'"'+String(n??"").replace(/"/g,'""')+'"',up=n=>"\uFEFF"+n.map(e=>e.map(rb).join(";")).join(`\r
`);function ib(){const n={};hs.forEach(e=>n[e]=m[e]),El("floracabinet-backup-"+de()+".json",JSON.stringify({app:"FloraCabinet",v:2,exported:new Date().toISOString(),user:m.sessionUser&&m.sessionUser.email,data:n},null,1),"application/json"),U("Backup exportado ✓")}function ab(){Nt(),El("plantas-"+de()+".csv",up([["nome","espécie","espaço","água_ml","frequência_dias","última_rega","próxima_rega","favorita","notas"]].concat(m.plants.map(n=>[n.n,(ne[n.sp]||ne.outra).n,Sn(n),n.ml,n.freq,n.last,Et(n.last,n.freq),n.fav?"sim":"não",n.note||""]))),"text/csv"),U("Plantas exportadas ✓")}function ob(){const n=[["planta","data","tipo","título","descrição"]];m.plants.forEach(e=>e.h.forEach(t=>n.push([e.n,ft(new Date(t.ts)),t.k==="diag"?"Diagnóstico":(gl.find(s=>s[0]===t.k)||[0,t.k])[1],t.t,t.d]))),El("historico-"+de()+".csv",up(n),"text/csv"),U("Histórico exportado ✓")}const fs=document.createElement("input");fs.type="file";fs.accept=".json,application/json";fs.hidden=!0;document.body.appendChild(fs);fs.addEventListener("change",n=>{const e=n.target.files[0];if(!e)return;const t=new FileReader;t.onload=()=>{try{const s=JSON.parse(t.result),r=s.data||s;if(!r||!Array.isArray(r.plants))throw 0;Fs=r,m.m={k:"dlg",title:"Importar backup",msg:"Substituir os dados atuais por este backup ("+r.plants.length+" plantas)?",ok:"Importar",act:"import"},me()}catch{U("Ficheiro de backup inválido")}},t.readAsText(e),n.target.value=""});async function lb(n){Tt=!1;const e=Tn(n.email);B("#app").textContent="A carregar os teus dados…",UE(e),m.loggedIn=!0,m.sessionUser={name:n.displayName||e.split("@")[0],email:e};try{const t=await Xi($e(ge,"users",n.uid));t.exists()&&jE(t.data().state||{}),Tt=!0}catch(t){ye("Não foi possível carregar os dados do Firestore. Foram mantidos os dados deste dispositivo.",t)}await mp(n),m.tab="home",m.plant=null,m.m=null,m.authView="login",He=!0,me(),sa(),x.profile&&nt()}async function cb(){const n=Tn(B("#login-email").value),e=B("#login-password").value;try{await $v(Te,n,e)}catch(t){ye("Não foi possível iniciar sessão.",t)}}async function ub(){const n=B("#signup-name").value.trim(),e=Tn(B("#signup-email").value),t=B("#signup-password").value;if(!n||!/^\S+@\S+\.\S+$/.test(e)||t.length<6){U("Preenche tudo (palavra-passe com 6+ caracteres)");return}let s;try{s=await Lv(Te,e,t)}catch(r){ye("Não foi possível criar a conta.",r);return}try{await Jh(s.user,{displayName:n})}catch(r){ye("A conta foi criada, mas não foi possível guardar o nome do perfil.",r);return}Te.currentUser&&Te.currentUser.uid===s.user.uid&&m.loggedIn&&(m.sessionUser.name=n,me()),U("Conta criada com sucesso")}const bl=new _t;bl.setCustomParameters({prompt:"select_account"});const hp=n=>!!n&&n.providerData.some(e=>e.providerId==="google.com")&&!n.providerData.some(e=>e.providerId==="password");async function hb(){try{await d_(Te,bl)}catch(n){if(n&&(n.code==="auth/popup-closed-by-user"||n.code==="auth/cancelled-popup-request"))return;ye("Não foi possível entrar com a Google.",n)}}async function db(){const n=Tn(B("#recover-email").value);if(!n){U("Indica o e-mail");return}try{await xv(Te,n),U("Link de recuperação enviado para "+n),m.authView="login",me()}catch(e){ye("Não foi possível enviar o link de recuperação.",e)}}async function fb(){const n=Te.currentUser,e=B("#pf-old").value,t=B("#pf-new").value;if(!n){U("Inicia sessão novamente para alterar a palavra-passe.");return}if(hp(n)){U("Entraste com a Google: a palavra-passe é gerida na tua conta Google.");return}if(t.length<6){U("A nova palavra-passe precisa de 6+ caracteres");return}try{await Kh(n,nn.credential(n.email,e)),await jv(n,t),B("#pf-old").value="",B("#pf-new").value="",U("Palavra-passe alterada ✓")}catch(s){ye("Não foi possível alterar a palavra-passe.",s)}}async function pb(){const n=Te.currentUser,e=B("#pf-name").value.trim(),t=Tn(B("#pf-email").value),s=B("#pf-user")?B("#pf-user").value:null;if(!n||!e||!/^\S+@\S+\.\S+$/.test(t)){U("Nome e e-mail válidos, por favor");return}if(s!=null&&!dp.test(s.trim().toLowerCase().replace(/^@/,""))){U("Nome de utilizador: 3 a 20 caracteres (letras minúsculas, números, _ ou .)");return}const r=Tn(m.sessionUser.email);try{if(await Jh(n,{displayName:e}),t!==r&&await Uv(n,t),t!==r){const i={};hs.forEach(o=>i[o]=m[o]),localStorage.setItem(In(t),JSON.stringify(i)),localStorage.removeItem(In(r))}if(m.sessionUser={name:e,email:t},x.profile&&s!=null&&!await gp(s,e!==x.profile.name)){me();return}U("Perfil atualizado ✓"),me()}catch(i){ye("Não foi possível atualizar o perfil.",i)}}async function mb(){Gs();try{Tt&&Te.currentUser&&await Zi($e(ge,"users",Te.currentUser.uid),{state:np(),updatedAt:us()}),await Hv(Te)}catch(n){ye("Não foi possível terminar sessão.",n)}}async function gb(){const n=Te.currentUser,e=hp(n),t=e?null:prompt("Confirma a tua palavra-passe para eliminar a conta.");if(!n||!e&&!t){U("Eliminação cancelada");return}Tt=!1,clearTimeout(Si);try{e?await f_(n,bl):await Kh(n,nn.credential(n.email,t));try{await Ib(n.uid)}catch(s){console.error("Não foi possível apagar todos os dados sociais.",s)}await pn($e(ge,"users",n.uid)),await Gv(n);try{localStorage.removeItem(In(m.sessionUser.email))}catch(s){console.error("Não foi possível limpar os dados locais da conta.",s)}U("Conta eliminada")}catch(s){Tt=!!Te.currentUser,ye("Não foi possível eliminar a conta.",s),Tt&&sp()}}const x={profile:null,needUser:!1,links:[],posts:[],results:null,q:"",draft:"",photo:null,view:"feed",busy:!1,ready:!1,err:null},dp=/^[a-z0-9_.]{3,20}$/,Vt=()=>Te.currentUser&&Te.currentUser.uid,fp=(n,e)=>[n,e].sort().join("_"),vb=()=>String(9e15-Date.now()).padStart(16,"0")+Math.random().toString(36).slice(2,8),_b=n=>n&&typeof n.toMillis=="function"?n.toMillis():Date.now(),Ws=n=>{const e=Vt();return n.from===e?{uid:n.to,username:n.toUser,name:n.toName}:{uid:n.from,username:n.fromUser,name:n.fromName}},Tl=()=>{const n=Vt();return{acc:x.links.filter(e=>e.status==="accepted"),inc:x.links.filter(e=>e.status==="pending"&&e.to===n),out:x.links.filter(e=>e.status==="pending"&&e.from===n)}},za=n=>`<span class="pav" aria-hidden="true">${O((n||"?").trim().charAt(0).toUpperCase())}</span>`;function pp(){Object.assign(x,{profile:null,needUser:!1,links:[],posts:[],results:null,q:"",draft:"",photo:null,view:"feed",busy:!1,ready:!1,err:null})}async function mp(n){pp();try{const e=await Xi($e(ge,"profiles",n.uid));e.exists()?x.profile=e.data():x.needUser=!0}catch(e){x.err=e,console.error("Não foi possível carregar o perfil social.",e)}}async function gp(n,e){const t=String(n||"").trim().toLowerCase().replace(/^@/,""),s=Vt();if(!dp.test(t))return U("Usa 3 a 20 caracteres: letras minúsculas, números, _ ou ."),!1;if(!s)return!1;const r=x.profile&&x.profile.username;if(r===t&&!e)return!0;try{const i=$e(ge,"usernames",t),o=await Xi(i);if(o.exists()&&o.data().uid!==s)return U("O nome @"+t+" já está em uso"),!1;const l=String(m.sessionUser&&m.sessionUser.name||t).slice(0,60),u=gE(ge);return u.set(i,{uid:s}),u.set($e(ge,"profiles",s),{username:t,name:l,updatedAt:us()}),r&&r!==t&&u.delete($e(ge,"usernames",r)),await u.commit(),x.profile={username:t,name:l},x.needUser=!1,x.err=null,!0}catch(i){return ye("Não foi possível guardar o nome de utilizador.",i),!1}}async function nt(){const n=Vt();if(!(!n||!x.profile||x.busy)){x.busy=!0;try{const e=await sr(nr(tr(ge,"friendships"),Zn("users","array-contains",n)));x.links=e.docs.map(s=>Object.assign({id:s.id},s.data()));const t=await sr(nr(tr(ge,"posts"),Zn("audience","array-contains",n),Bf(50)));x.posts=t.docs.map(s=>Object.assign({id:s.id},s.data())).sort((s,r)=>s.id<r.id?-1:1),x.err=null}catch(e){x.err=e,console.error("Não foi possível carregar o social.",e)}x.busy=!1,x.ready=!0,m.tab==="social"&&!m.m?me():ra()}}async function yb(){const n=String(x.q||"").trim().toLowerCase().replace(/^@/,"");if(n.length<2){U("Escreve pelo menos 2 letras do nome de utilizador");return}try{const e=await sr(nr(tr(ge,"profiles"),Zn("username",">=",n),Zn("username","<=",n+""),Bf(10)));x.results=e.docs.filter(t=>t.id!==Vt()).map(t=>Object.assign({uid:t.id},t.data()))}catch(e){ye("Não foi possível pesquisar.",e);return}me()}async function wb(n){const e=Vt(),t=(x.results||[]).find(i=>i.uid===n);if(!e||!t)return;const s=fp(e,n),r=x.links.find(i=>i.id===s);if(r){if(r.status==="pending"&&r.to===e)return vp(s);U(r.status==="accepted"?"Já são amigos":"Pedido já enviado");return}try{await Zi($e(ge,"friendships",s),{users:[e,n].sort(),from:e,to:n,status:"pending",fromUser:x.profile.username,fromName:x.profile.name,toUser:t.username,toName:t.name,createdAt:us()}),U("Pedido enviado a @"+t.username)}catch(i){ye("Não foi possível enviar o pedido (pode já existir um pedido desta pessoa).",i)}await nt()}async function vp(n){try{await Kf($e(ge,"friendships",n),{status:"accepted",acceptedAt:us()}),U("Pedido aceite ✓")}catch(e){ye("Não foi possível aceitar o pedido.",e)}await nt()}async function _o(n,e){try{await pn($e(ge,"friendships",n)),U(e)}catch(t){ye("Não foi possível concluir a ação.",t)}await nt()}async function Eb(){const n=String(x.draft||"").trim(),e=x.photo||"",t=Vt();if(!n&&!e){U("Escreve algo ou adiciona uma foto");return}if(!t||!x.profile)return;const s=Tl().acc.map(r=>Ws(r).uid);try{await Zi($e(ge,"posts",vb()),{uid:t,username:x.profile.username,name:x.profile.name,text:n.slice(0,1e3),photo:e,audience:[t].concat(s).slice(0,100),likes:[],createdAt:us()}),x.draft="",x.photo=null,U("Publicado ✓")}catch(r){ye("Não foi possível publicar.",r);return}await nt()}async function bb(n){const e=x.posts.find(r=>r.id===n),t=Vt();if(!e||!t)return;const s=(e.likes||[]).includes(t);e.likes=s?e.likes.filter(r=>r!==t):(e.likes||[]).concat(t),me();try{await Kf($e(ge,"posts",n),{likes:s?mE(t):pE(t)})}catch(r){ye("Não foi possível registar o gosto.",r),await nt()}}async function Tb(n){try{await pn($e(ge,"posts",n)),U("Post apagado")}catch(e){ye("Não foi possível apagar o post.",e)}await nt()}async function Ib(n){const e=await sr(nr(tr(ge,"posts"),Zn("audience","array-contains",n)));for(const r of e.docs)r.data().uid===n&&await pn(r.ref);const t=await sr(nr(tr(ge,"friendships"),Zn("users","array-contains",n)));for(const r of t.docs)await pn(r.ref);const s=await Xi($e(ge,"profiles",n));if(s.exists()){const r=s.data().username;await pn(s.ref),r&&await pn($e(ge,"usernames",r)).catch(()=>{})}}function Ab(){const n=O((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]),e=O((m.sessionUser&&m.sessionUser.email||"").split("@")[0].toLowerCase().replace(/[^a-z0-9_.]/g,"").slice(0,20));return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${tt.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${tt.philo}</svg><h2>Partilha o teu jardim com os teus amigos.</h2><p>O nome de utilizador é a forma como os teus amigos te encontram.</p></div><div class="auth-pane"><div class="auth-card">
 <div class="auth-brand"><div class="brand-mark">${D("at")}</div><div><div class="lbl auth-kicker">Só falta um passo${n?", "+n:""}</div><div class="auth-title">Escolhe o teu nome de utilizador</div></div></div>
 <p class="auth-subtitle">3 a 20 caracteres: letras minúsculas, números, _ ou ponto. Podes mudá-lo depois no Perfil.</p>
 <form class="auth-form" id="username-form"><label class="field"><span>Nome de utilizador</span><span class="unf"><b>@</b><input id="un-input" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ex.: ${e||"jardim.da.sofia"}" value="${e}" required></span></label><button class="btn w auth-btn" type="submit" data-a="auth-username">${D("ok")}Continuar</button></form>
 <div class="auth-foot"><span>Não és tu?</span><button class="inline-action" data-a="logout">Terminar sessão</button></div></div></div></div>`}function Sb(){const n=Vt(),e=ds("Social")+`<div class="row sp"><h1>Social</h1><button class="ib" data-a="soc-refresh" aria-label="Atualizar">${D("refresh")}</button></div>`;if(x.err&&!x.profile){const g=x.err.code==="permission-denied";return e+`<div class="card empty"><span class="circ warnc">${D("info")}</span><b>${g?"O social ainda não está ativo":"Não foi possível carregar o social"}</b><span>${g?"As regras do Firestore para amigos e posts ainda não foram publicadas.":"Verifica a ligação à internet e tenta outra vez."}</span><button class="btn sm" data-a="soc-retry">${D("refresh")}Tentar de novo</button></div>`}if(!x.profile)return e+`<div class="card empty"><span class="circ ct">${D("users")}</span><b>A carregar…</b></div>`;!x.ready&&!x.busy&&setTimeout(nt);const{acc:t,inc:s,out:r}=Tl(),i=`<div class="seg soc-tabs"><button data-a="soc-view" data-v="feed" aria-pressed="${x.view==="feed"}">Feed</button><button data-a="soc-view" data-v="amigos" aria-pressed="${x.view==="amigos"}">Amigos${s.length?` <i class="sbdg">${s.length}</i>`:""}</button></div>`,o=x.err?`<div class="card empty"><span class="circ warnc">${D("info")}</span><b>Não foi possível atualizar</b><span>${x.err.code==="permission-denied"?"As regras do Firestore para amigos e posts ainda não foram publicadas.":"Verifica a ligação e tenta outra vez."}</span></div>`:"",l=x.ready?"":`<div class="card empty"><span class="circ ct">${D("refresh")}</span><b>A carregar…</b></div>`;if(x.view==="amigos"){const g=P=>{const V=x.links.find(N=>N.id===fp(n,P));return V?V.status==="accepted"?`<span class="chip">${D("ok")}Amigos</span>`:V.to===n?`<button class="btn sm" data-a="soc-accept" data-id="${V.id}">Aceitar</button>`:`<span class="chip">${D("clock")}Pedido enviado</span>`:`<button class="btn sm" data-a="soc-add" data-id="${P}">${D("plus")}Adicionar</button>`},v=(P,V)=>`<div class="it">${za(P.name)}<span class="grow"><div class="name">${O(P.name)}</div><div class="sub sm">@${O(P.username)}</div></span>${V}</div>`,S=x.results==null?"":`<div class="card list">${x.results.map(P=>v(P,g(P.uid))).join("")||`<div class="empty">Ninguém encontrado com @${O(x.q.replace(/^@/,""))}…</div>`}</div>`;return e+i+o+`<div class="cols soc-cols"><div>
  <div class="sec"><h2>Adicionar amigos</h2></div>
  <form class="soc-search" id="soc-search"><span class="search">${D("search")}<input id="soc-q" type="search" value="${O(x.q)}" placeholder="Procurar por nome de utilizador…" autocapitalize="none" spellcheck="false" autocomplete="off"></span><button class="btn" type="submit" data-a="soc-search">Procurar</button></form>
  ${S}
  ${s.length?`<div class="sec"><h2>Pedidos recebidos</h2><span class="tag">${s.length}</span></div><div class="card list">${s.map(P=>v(Ws(P),`<div class="row" style="gap:6px"><button class="btn sm" data-a="soc-accept" data-id="${P.id}">Aceitar</button><button class="btn ghost sm" data-a="soc-decline" data-id="${P.id}">Recusar</button></div>`)).join("")}</div>`:""}
  ${r.length?`<div class="sec"><h2>Pedidos enviados</h2></div><div class="card list">${r.map(P=>v(Ws(P),`<button class="btn ghost sm" data-a="soc-cancel" data-id="${P.id}">Cancelar</button>`)).join("")}</div>`:""}
  </div><div>
  <div class="sec"><h2>Os teus amigos</h2><span class="tag">${t.length}</span></div>
  ${l||`<div class="card list">${t.map(P=>v(Ws(P),`<button class="ib sm-ib" data-a="soc-unfriend" data-id="${P.id}" aria-label="Remover amigo">${D("x")}</button>`)).join("")||`<div class="empty"><span class="circ ct">${D("users")}</span><b>Ainda sem amigos</b><span>Procura o nome de utilizador de alguém para enviares um pedido.</span></div>`}</div>`}
  <p class="sub sm" style="margin-top:8px">O teu nome de utilizador é <b>@${O(x.profile.username)}</b>. Partilha-o para te encontrarem.</p>
  </div></div>`}const u=g=>/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(g||""),d=g=>{const v=g.uid===n,S=(g.likes||[]).includes(n),P=(g.likes||[]).length;return`<article class="card post"><div class="row">${za(g.name)}<span class="grow"><b>${O(g.name)}</b><div class="sub sm">@${O(g.username)} · ${vo(_b(g.createdAt))}</div></span>${v?`<button class="ib sm-ib" data-a="soc-delpost" data-id="${O(g.id)}" aria-label="Apagar post">${D("trash")}</button>`:""}</div>
  ${g.text?`<p class="ptx">${O(g.text)}</p>`:""}${u(g.photo)?`<img class="pimg" src="${g.photo}" alt="Foto de ${O(g.name)}" loading="lazy">`:""}
  <div class="pact"><button class="lk${S?" on":""}" data-a="soc-like" data-id="${O(g.id)}" aria-pressed="${S}" aria-label="Gosto">${D("heart")}<span>${P||""}</span></button></div></article>`},f=`<div class="card composer"><div class="row" style="align-items:flex-start">${za(x.profile.name)}<textarea id="soc-draft" maxlength="1000" rows="3" placeholder="Partilha algo sobre as tuas plantas…">${O(x.draft)}</textarea></div>
  ${x.photo?`<div class="cph"><img src="${x.photo}" alt="Pré-visualização"><button class="ib sm-ib" data-a="soc-nophoto" aria-label="Remover foto">${D("x")}</button></div>`:""}
  <div class="row sp" style="margin-top:12px"><button class="btn ghost sm" data-a="soc-photo">${D("img")}Foto</button><span class="sub sm grow" style="text-align:right">${t.length?"Visível para ti e para "+t.length+(t.length===1?" amigo":" amigos"):"Só tu vês, até adicionares amigos"}</span><button class="btn sm" data-a="soc-post">${D("send")}Publicar</button></div></div>`;return e+i+o+`<div class="feed">${f}${l||x.posts.map(d).join("")||`<div class="card empty"><span class="circ ct">${D("leaf")}</span><b>O feed está vazio</b><span>${t.length?"Ainda ninguém publicou. Sê o primeiro!":"Adiciona amigos no separador Amigos para veres as publicações deles."}</span></div>`}</div>`}function Rb(n,e){const t=de(),s=ft(new Date(n,e,1)),r=ft(new Date(n,e+1,0)),i={},o=(l,u,d)=>{l<s||l>r||(i[l]=i[l]||[]).push({p:u,k:d})};return m.plants.forEach(l=>{const u=new Set(l.h.filter(g=>g.k==="water").map(g=>ft(new Date(g.ts))));u.forEach(g=>o(g,l,"done"));const d=Et(l.last,l.freq);d<t&&o(d,l,"late");let f=d<t?t:d;for(f===t&&u.has(t)&&(f=Et(t,l.freq));f<=r;f=Et(f,l.freq))o(f,l,f===t?"today":"plan")}),i}function Pb(){Nt();const n=new Date,e=+m.calM||0,t=new Date(n.getFullYear(),n.getMonth()+e,1),s=t.getFullYear(),r=t.getMonth(),i=de(),o=Rb(s,r),l=new Date(s,r+1,0).getDate(),u=(t.getDay()+6)%7,d=m.calD&&m.calD.slice(0,7)===ft(t).slice(0,7)?m.calD:e===0?i:ft(t),f=t.toLocaleDateString("pt-PT",{month:"long",year:"numeric"}),g=f.charAt(0).toUpperCase()+f.slice(1),v=Object.keys(o).filter(F=>o[F].some(H=>H.k!=="done")&&F>=i).length,S=[];for(let F=0;F<u;F++)S.push('<span class="cd pad"></span>');for(let F=1;F<=l;F++){const H=ft(new Date(s,r,F)),G=o[H]||[],ce=G.some(ie=>ie.k==="late")?"late":G.some(ie=>ie.k==="today")?"today":G.some(ie=>ie.k==="plan")?"plan":G.length?"done":"",ze=F+" de "+t.toLocaleDateString("pt-PT",{month:"long"})+(G.length?": "+G.length+(G.length===1?" rega":" regas"):"");S.push(`<button class="cd ${ce}${H===i?" now":""}" data-a="cal-day" data-v="${H}" aria-pressed="${H===d}" aria-label="${ze}"><b>${F}</b>${G.length?`<i>${D("drop")}${G.length>1?G.length:""}</i>`:""}</button>`)}const P=o[d]||[],V=new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),N=F=>F.k==="done"?`<span class="chip">${D("ok")}Regada</span>`:F.k==="late"?'<span class="tag late">Atrasada</span>':F.k==="today"?`<button class="btn water sm" data-a="water" data-id="${F.p.id}">${D("drop")}Regar</button>`:'<span class="tag">Prevista</span>';return ds("Calendário")+`<h1>Calendário de rega</h1><p class="sub">${m.plants.length?v+(v===1?" dia com rega":" dias com rega")+" por fazer neste mês.":"Adiciona plantas para veres aqui os dias de rega."}</p>
 <div class="cols cal-cols"><div class="card cal">
  <div class="row sp cal-h"><button class="ib sm-ib" data-a="cal-m" data-v="-1" aria-label="Mês anterior">${D("cl")}</button><h2>${g}</h2><button class="ib sm-ib" data-a="cal-m" data-v="1" aria-label="Mês seguinte">${D("cr")}</button></div>
  <div class="cal-g cal-w">${["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(F=>`<span>${F}</span>`).join("")}</div>
  <div class="cal-g">${S.join("")}</div>
  <div class="cal-k"><span><i class="k plan"></i>Prevista</span><span><i class="k today"></i>Hoje</span><span><i class="k late"></i>Atrasada</span><span><i class="k done"></i>Regada</span>${e?'<button class="inline-action" data-a="cal-m" data-v="0">Voltar a hoje</button>':""}</div>
 </div><div>
  <div class="sec" style="margin-top:0"><h2>${V.charAt(0).toUpperCase()+V.slice(1)}</h2>${P.length?`<span class="tag">${P.length} planta${P.length===1?"":"s"}</span>`:""}</div>
  <div class="card list">${P.map(F=>`<div class="it"><button class="row grow" data-a="open" data-id="${F.p.id}" data-tab="rega" style="gap:14px">${ts(F.p,"thumb")}<span class="grow"><div class="name">${O(F.p.n)}</div><div class="sub sm">${O(Sn(F.p))} · ${An(F.p)}</div></span></button>${N(F)}</div>`).join("")||`<div class="empty"><span class="circ ct">${D("cal")}</span><b>Sem regas neste dia</b></div>`}</div>
 </div></div>`}const Cb={home:ip,armario:BE,plantas:GE,calendario:Pb,social:Sb,perfil:QE},kb=[["home","home","Início"],["armario","box","Armário"],["plantas","plant","Plantas"],["calendario","cal","Calendário"],["social","users","Social"],["perfil","user","Perfil"]];function Db(){const n=document.createElement("div");n.className="confetti";const e=["#2e6b4b","#7fd9a4","#f4c95d","#6cb7ff","#ff9f80"];n.innerHTML=Array.from({length:40},(t,s)=>`<i style="left:${Math.random()*100}%;background:${e[s%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720)}deg"></i>`).join(""),document.body.appendChild(n),setTimeout(()=>n.remove(),2500)}function Nb(n,e){if(!n.appendChild||!n.getBoundingClientRect||e.clientX==null)return;const t=n.getBoundingClientRect(),s=document.createElement("span"),r=Math.max(t.width,t.height);s.className="rip",s.style.cssText=`width:${r}px;height:${r}px;left:${e.clientX-t.left-r/2}px;top:${e.clientY-t.top-r/2}px`,n.appendChild(s),setTimeout(()=>s.remove(),600)}function Vb(){!document.querySelectorAll||typeof requestAnimationFrame>"u"||document.querySelectorAll(".cnt").forEach(n=>{const e=+n.dataset.n;if(!e)return;const t=performance.now(),s=r=>{const i=Math.min(1,(r-t)/800);n.textContent=Math.round(e*(1-Math.pow(1-i,3))),i<1&&requestAnimationFrame(s)};n.textContent="0",requestAnimationFrame(s)})}function Mb(){B("#nav").innerHTML=`<div class="nbrand">${D("plant")}<span>FloraCabinet</span></div><div class="nlist"><i class="nind"></i>${kb.map(n=>`<button data-a="tab" data-v="${n[0]}">${D(n[1])}<span>${n[2]}</span></button>`).join("")}</div><button class="nuser" data-a="tab" data-v="perfil"><span class="av"></span><span class="nu"><b></b><small></small></span></button>`}function ra(){const n=B("#nav");if(!n||!n.querySelector)return;let e=null;n.querySelectorAll(".nlist>button").forEach(d=>{d.dataset.v===m.tab?(d.setAttribute("aria-current","page"),e=d):d.removeAttribute("aria-current")});const t=n.querySelector('.nlist>button[data-v="social"]'),s=m.loggedIn?Tl().inc.length:0;if(t){let d=t.querySelector(".bdg");s?(d||(d=document.createElement("i"),d.className="bdg",t.appendChild(d)),d.textContent=s):d&&d.remove()}const r=n.querySelector(".nind");e&&r&&e.offsetWidth&&(r.style.cssText=`width:${e.offsetWidth}px;height:${e.offsetHeight}px;transform:translate(${e.offsetLeft}px,${e.offsetTop}px)`);const i=m.sessionUser||{},o=n.querySelector(".nuser .av"),l=n.querySelector(".nu b"),u=n.querySelector(".nu small");o&&(o.innerHTML=m.avatar?`<img src="${m.avatar}" alt="">`:ml()),l&&(l.textContent=i.name||""),u&&(u.textContent=i.email||"")}function me(){qE();const n=B("#app"),e=He;if(n.className=e?"enter":"",document.body.classList.toggle("authed",!!m.loggedIn),!m.loggedIn){n.innerHTML=OE(),He=!1,Gs();return}if(x.needUser){document.body.classList.remove("authed"),n.innerHTML=Ab(),He=!1,Gs();return}Nt(),n.innerHTML=(Cb[m.tab]||ip)()+XE(),m.pop=!1,m.swap=!1,ra(),vl(),e&&Vb(),He=!1,Gs()}document.addEventListener("click",n=>{const e=n.target.closest("[data-a]");if(!e)return;const t=e.dataset.a,s=e.dataset.v,r=e.dataset.id,i=e.dataset.pid;t.startsWith("auth-")&&n.preventDefault();const o=n.target.closest(".btn,#nav button");if(o&&Nb(o,n),t==="undo"){const l=Ii;Ii=null,B("#toast").classList.remove("on"),l&&l(),me();return}if(t==="eye"){const l=document.getElementById(e.dataset.t),u=l.type==="password";l.type=u?"text":"password",e.innerHTML=D(u?"eyeoff":"eye"),e.setAttribute("aria-label",u?"Esconder palavra-passe":"Mostrar palavra-passe");return}if(t==="theme-cycle"){m.theme=rp()?"light":"dark",me();return}if(t==="auth-mode"){m.authView=s,He=!0,me();return}if(t==="auth-login"){cb();return}if(t==="auth-signup"){ub();return}if(t==="auth-google"){hb();return}if(t==="auth-username"){const l=B("#un-input");e.disabled=!0,gp(l&&l.value).then(u=>{e.disabled=!1,u&&(U("Olá, @"+x.profile.username+"!"),m.tab="home",He=!0,me())});return}if(t==="auth-recover"){db();return}if(t==="logout"){mb();return}if(m.loggedIn){if(t==="tab")m.tab=s,m.plant=null,m.m=null,He=!0,scrollTo(0,0),s==="social"&&x.profile&&nt();else if(t==="soc-view")x.view=s,He=!0;else if(t==="soc-refresh"||t==="soc-retry"){if(t==="soc-retry"&&!x.profile&&Te.currentUser){mp(Te.currentUser).then(()=>{me(),nt()});return}nt();return}else if(t==="soc-search"){n.preventDefault();const l=B("#soc-q");x.q=l?l.value:"",yb();return}else if(t==="soc-add"){e.disabled=!0,wb(r);return}else if(t==="soc-accept"){e.disabled=!0,vp(r);return}else if(t==="soc-decline"){e.disabled=!0,_o(r,"Pedido recusado");return}else if(t==="soc-cancel"){e.disabled=!0,_o(r,"Pedido cancelado");return}else if(t==="soc-unfriend"){const l=x.links.find(u=>u.id===r);m.m={k:"dlg",title:"Remover amigo",msg:"Remover @"+(l?Ws(l).username:"")+" dos teus amigos? Deixam de ver as publicações novas um do outro.",ok:"Remover",act:"unfriend",arg:r}}else if(t==="soc-photo"){window._for="post",B("#file").click();return}else if(t==="soc-nophoto")x.photo=null;else if(t==="soc-post"){e.disabled=!0,Eb().finally(()=>{e.disabled=!1});return}else if(t==="soc-like"){bb(r);return}else if(t==="soc-delpost")m.m={k:"dlg",title:"Apagar post",msg:"Apagar esta publicação? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-post",arg:r};else if(t==="water")uh([Pe(r)],e);else if(t==="water-all"){const l=m.plants.filter(u=>u.days<=0);l.length?uh(l,e):U("Todas as plantas estão em dia ✓")}else if(t==="open")m.tab="plantas",m.plant=+r,m.ptab=e.dataset.tab||"resumo",m.hf="all",m.m=null,He=!0,scrollTo(0,0);else if(t==="back")m.plant=null,He=!0;else if(t==="cal-m")m.calM=+s==0?0:(+m.calM||0)+ +s,m.calD=null;else if(t==="cal-day")m.calD=s;else if(t==="ptab")m.ptab=s,m.swap=!0;else if(t==="hf")m.hf=s;else if(t==="fav"){const l=Pe(r);l.fav=!l.fav,m.pop=l.fav}else if(t==="filter")m.tab="plantas",m.plant=null,m.f=s,m.q="",He=!0,scrollTo(0,0);else if(t==="fil")m.f=s;else if(t==="clear")m.f="all",m.q="";else if(t==="bell")m.m={k:"alerts"};else if(t==="mx")m.m=null;else if(t==="dlg-ok")sb();else if(t==="plant-new")m.shelves.length?m.m={k:"plant",shelf:e.dataset.shelf||"",sp:"monstera"}:(U("Cria primeiro um espaço para as plantas"),m.m={k:"shelf"});else if(t==="plant-edit")m.m={k:"plant",id:r,sp:(Pe(r)||{}).sp};else if(t==="plant-save"){if(!ZE(r))return}else if(t==="plant-del"){const l=Pe(r);m.m={k:"dlg",title:"Apagar planta",msg:"Apagar «"+l.n+"» e todo o seu histórico? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-plant",arg:r}}else if(t==="shelf-new")m.m={k:"shelf"};else if(t==="shelf-edit")m.m={k:"shelf",id:r};else if(t==="shelf-save"){if(!eb(r))return}else if(t==="shelf-del"){const l=m.shelves.find(d=>d.id===r),u=m.plants.filter(d=>d.shelf===r).length;if(u){U("Move ou apaga primeiro as "+u+" planta"+(u>1?"s":"")+" deste espaço");return}m.m={k:"dlg",title:"Apagar espaço",msg:"Apagar o espaço «"+l.n+"»?",ok:"Apagar",act:"del-shelf",arg:r}}else if(t==="log-open")m.m={k:"log",pid:+i,t:e.dataset.t||"water"};else if(t==="pick"){m.m.t=s,document.querySelectorAll(".tl").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.v===s)));return}else if(t==="log-save"){if(!tb(r))return}else if(t==="read-edit")m.m={k:"read",pid:+r};else if(t==="read-save"){if(!nb(r))return}else if(t==="hdel")m.m={k:"dlg",title:"Apagar registo",msg:"Apagar este registo do histórico?",ok:"Apagar",act:"del-hist",arg:i+"|"+r};else if(t==="task-done"){const l=Pe(i),u=l&&l.tasks.find(d=>d.id===r);u&&(u.done=!0,ns(l,"note","Tarefa concluída",u.t),U("Tarefa concluída ✓"))}else if(t==="ai-diag"){const l=m.photos[+r];oh(typeof l=="string"&&l.startsWith("data:image/")?l:null),m.m={k:"ai",mode:"diag",pid:+r}}else if(t==="ai-ident")oh(null),m.m={k:"ai",mode:"ident",shelf:m.m&&m.m.shelf||""};else if(t==="ai-pick"){if(W.busy)return;window._for="ai",B(e.dataset.src==="cam"?"#cam":"#file").click();return}else if(t==="ai-run"){cp();return}else if(t==="ai-use"){const l=W.res||{},u=s in ne?s:"outra";m.m={k:"plant",shelf:m.m&&m.m.shelf||"",sp:u,ai:{n:(e.dataset.n||l.nome_comum||ne[u].n).slice(0,40),sci:e.dataset.n?"":l.nome_cientifico||"",photo:W.photo,freq:ch(l.rega_dias,1,90,7),ml:ch(l.rega_ml,0,2e3,150),tip:e.dataset.n?"":l.dica||""}}}else if(t==="ai-save"){const l=m.m&&Pe(m.m.pid),u=W.res;if(!l||!u||W.saved)return;const d=(Ri[u.estado]||Ri.atencao)[0],f=(u.cuidados||[]).filter(Boolean);ns(l,"note","Diagnóstico IA: "+d,(u.resumo||"")+(f.length?" Cuidados: "+f.join("; ")+".":"")),W.saved=!0,U("Diagnóstico guardado no histórico ✓")}else if(t==="ai-tasks"){const l=m.m&&Pe(m.m.pid),u=W.res;if(!l||!u||W.tasked)return;const d=(u.cuidados||[]).filter(Boolean).slice(0,5);l.tasks=(l.tasks||[]).concat(d.map((f,g)=>({id:"t"+Date.now()+g,t:String(f).slice(0,140),done:!1}))),W.tasked=!0,U(d.length+(d.length===1?" tarefa criada":" tarefas criadas")+" ✓")}else if(t==="photo"){window._for=e.dataset.for,B(e.dataset.src==="cam"?"#cam":"#file").click();return}else if(t==="avatar"){window._for="avatar",B("#file").click();return}else if(t==="theme")m.theme=s;else if(t==="remind")m.remind=!m.remind,m.remind&&"Notification"in window&&(Notification.permission==="default"?Notification.requestPermission().then(l=>{U(l==="granted"?"Notificações do browser ativadas":"Sem permissão do browser: os alertas ficam só na app"),sa()}):Notification.permission==="denied"&&U("Notificações bloqueadas no browser: os alertas ficam só na app"));else if(t==="tips")m.tips=!m.tips;else if(t==="save-profile"){pb();return}else if(t==="save-pw"){fb();return}else if(t==="export-json"){ib();return}else if(t==="export-csv"){ab();return}else if(t==="export-hist"){ob();return}else if(t==="import-pick"){fs.click();return}else t==="delete-acc"&&(m.m={k:"dlg",title:"Eliminar conta",msg:"Eliminar a conta Firebase e os dados sincronizados? Exporta um backup antes, se precisares.",ok:"Eliminar",act:"del-acc"});me()}});document.addEventListener("submit",n=>{const e=n.target;if(!e||!e.matches(".auth-form,#soc-search"))return;n.preventDefault();const t=e.querySelector("button[data-a]");t&&t.click()});function _p(n){const e=n.target.files[0];if(!e)return;const t=window._for,s=new FileReader;s.onload=()=>{ME(s.result,t==="avatar"?256:900,r=>{if(t==="post"){if(r.length>78e4){U("A foto é demasiado grande. Experimenta outra.");return}x.photo=r,me();return}if(t==="ai"){if(!m.m||m.m.k!=="ai")return;W.photo=r,W.res=null,W.err="",cp();return}t==="avatar"?(m.avatar=r,U("Foto de perfil atualizada")):(m.photos[+t]=r,U("Foto guardada")),me()})},s.readAsDataURL(e),n.target.value=""}B("#file").addEventListener("change",_p);B("#cam").addEventListener("change",_p);document.addEventListener("input",n=>{if(n.target.id==="f-q"){const e=B("#f-sp"),t=e.value||m.m&&m.m.sp||"";e.innerHTML=lp(n.target.value,t),!e.value&&e.options.length&&!e.options[0].disabled&&(e.selectedIndex=0,e.dispatchEvent(new Event("change",{bubbles:!0})))}if(n.target.id==="soc-draft"&&(x.draft=n.target.value),n.target.id==="soc-q"&&(x.q=n.target.value),n.target.id==="psearch"){m.q=n.target.value;const e=B("#pgrid");e&&(e.innerHTML=op(),vl());const t=B("#pcount");t&&(t.textContent=ap().length+" de "+m.plants.length+" plantas")}});document.addEventListener("change",n=>{const e=n.target;if(e.id==="f-sp"&&m.m&&m.m.k==="plant"&&(m.m.sp=e.value),e.id==="f-sp"&&m.m&&m.m.k==="plant"&&!m.m.id){const t=ne[e.value],s=B("#f-n");s&&(!s.value.trim()||Object.values(ne).some(r=>r.n===s.value))&&(s.value=t.n),B("#f-ml").value=t.ml,B("#f-fr").value=t.freq}});document.addEventListener("keydown",n=>{n.key==="Escape"&&m.m&&(m.m=null,me())});document.addEventListener("visibilitychange",()=>{document.hidden||(me(),sa())});window.addEventListener("resize",ra);window.addEventListener("load",ra);setInterval(sa,1800*1e3);Mb();window.__fcReady=!0;Bv(Te,n=>{if(n){lb(n).catch(e=>ye("Não foi possível iniciar a sessão.",e));return}Tt=!1,clearTimeout(Si),pp(),m.loggedIn=!1,m.sessionUser=null,m.authView="login",m.m=null,He=!0,me()},n=>ye("Não foi possível verificar a sessão Firebase.",n));export{vn as C,Ct as F,yo as L,qe as _,Eo as a,bh as b,Ob as c,Qa as d,Hn as e,le as g,Gt as r};
