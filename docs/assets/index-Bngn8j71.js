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
 */const jp=()=>{};var vc={};/**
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
 */const eh=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},zp=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){const i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){const i=n[t++],o=n[t++],l=n[t++],u=((r&7)<<18|(i&63)<<12|(o&63)<<6|l&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{const i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},th={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){const i=n[r],o=r+1<n.length,l=o?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,f=i>>2,g=(i&3)<<4|l>>4;let _=(l&15)<<2|d>>6,R=d&63;u||(R=64,o||(_=64)),s.push(t[f],t[g],t[_],t[R])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(eh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):zp(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){const i=t[n.charAt(r++)],l=r<n.length?t[n.charAt(r)]:0;++r;const d=r<n.length?t[n.charAt(r)]:64;++r;const g=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||l==null||d==null||g==null)throw new qp;const _=i<<2|l>>4;if(s.push(_),d!==64){const R=l<<4&240|d>>2;if(s.push(R),g!==64){const C=d<<6&192|g;s.push(C)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class qp extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Bp=function(n){const e=eh(n);return th.encodeByteArray(e,!0)},Yr=function(n){return Bp(n).replace(/\./g,"")},nh=function(n){try{return th.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Hp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Wp=()=>Hp().__FIREBASE_DEFAULTS__,Gp=()=>{if(typeof process>"u"||typeof vc>"u")return;const n=vc.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Kp=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&nh(n[1]);return e&&JSON.parse(e)},bi=()=>{try{return jp()||Wp()||Gp()||Kp()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},sh=n=>{var e,t;return(t=(e=bi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Qp=n=>{const e=sh(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},rh=()=>{var n;return(n=bi())===null||n===void 0?void 0:n.config},ih=n=>{var e;return(e=bi())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Jp{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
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
 */function es(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ah(n){return(await fetch(n,{credentials:"include"})).ok}/**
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
 */function Yp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Yr(JSON.stringify(t)),Yr(JSON.stringify(o)),""].join(".")}const xs={};function Xp(){const n={prod:[],emulator:[]};for(const e of Object.keys(xs))xs[e]?n.emulator.push(e):n.prod.push(e);return n}function Zp(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}let yc=!1;function oh(n,e){if(typeof window>"u"||typeof document>"u"||!es(window.location.host)||xs[n]===e||xs[n]||yc)return;xs[n]=e;function t(_){return`__firebase__banner__${_}`}const s="__firebase__banner",i=Xp().prod.length>0;function o(){const _=document.getElementById(s);_&&_.remove()}function l(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,R){_.setAttribute("width","24"),_.setAttribute("id",R),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function d(){const _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{yc=!0,o()},_}function f(_,R){_.setAttribute("id",R),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function g(){const _=Zp(s),R=t("text"),C=document.getElementById(R)||document.createElement("span"),x=t("learnmore"),N=document.getElementById(x)||document.createElement("a"),F=t("preprendIcon"),B=document.getElementById(F)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){const H=_.element;l(H),f(N,x);const oe=d();u(B,F),H.append(B,C,N,oe),document.body.appendChild(H)}i?(C.innerText="Preview backend disconnected.",B.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(B.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,C.innerText="Preview backend running in this workspace."),C.setAttribute("id",R)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}/**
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
 */function Le(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function em(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Le())}function tm(){var n;const e=(n=bi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function nm(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function sm(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function rm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function im(){const n=Le();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function am(){return!tm()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function om(){try{return typeof indexedDB=="object"}catch{return!1}}function lm(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const cm="FirebaseError";class Pt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=cm,Object.setPrototypeOf(this,Pt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,tr.prototype.create)}}class tr{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?um(i,s):"Error",l=`${this.serviceName}: ${o} (${r}).`;return new Pt(r,l,s)}}function um(n,e){return n.replace(hm,(t,s)=>{const r=e[s];return r!=null?String(r):`<${s}?>`})}const hm=/\{\$([^}]+)}/g;function dm(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function bt(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const r of t){if(!s.includes(r))return!1;const i=n[r],o=e[r];if(wc(i)&&wc(o)){if(!bt(i,o))return!1}else if(i!==o)return!1}for(const r of s)if(!t.includes(r))return!1;return!0}function wc(n){return n!==null&&typeof n=="object"}/**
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
 */function nr(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Ps(n){const e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){const[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Cs(n){const e=n.indexOf("?");if(!e)return"";const t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function fm(n,e){const t=new pm(n,e);return t.subscribe.bind(t)}class pm{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");mm(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Aa),r.error===void 0&&(r.error=Aa),r.complete===void 0&&(r.complete=Aa);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function mm(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Aa(){}/**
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
 */function ae(n){return n&&n._delegate?n._delegate:n}class pn{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const cn="[DEFAULT]";/**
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
 */class gm{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new Jp;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const s=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(vm(e))try{this.getOrInitializeService({instanceIdentifier:cn})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const r=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=cn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=cn){return this.instances.has(e)}getOptions(e=cn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[i,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(i);s===l&&o.resolve(r)}return r}onInit(e,t){var s;const r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);const o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:_m(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=cn){return this.component?this.component.multipleInstances?e:cn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function _m(n){return n===cn?void 0:n}function vm(n){return n.instantiationMode==="EAGER"}/**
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
 */class ym{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new gm(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var J;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(J||(J={}));const wm={debug:J.DEBUG,verbose:J.VERBOSE,info:J.INFO,warn:J.WARN,error:J.ERROR,silent:J.SILENT},Em=J.INFO,Tm={[J.DEBUG]:"log",[J.VERBOSE]:"log",[J.INFO]:"info",[J.WARN]:"warn",[J.ERROR]:"error"},bm=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),r=Tm[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class po{constructor(e){this.name=e,this._logLevel=Em,this._logHandler=bm,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in J))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?wm[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,J.DEBUG,...e),this._logHandler(this,J.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,J.VERBOSE,...e),this._logHandler(this,J.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,J.INFO,...e),this._logHandler(this,J.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,J.WARN,...e),this._logHandler(this,J.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,J.ERROR,...e),this._logHandler(this,J.ERROR,...e)}}const Im=(n,e)=>e.some(t=>n instanceof t);let Ec,Tc;function Am(){return Ec||(Ec=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Sm(){return Tc||(Tc=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const lh=new WeakMap,Ua=new WeakMap,ch=new WeakMap,Sa=new WeakMap,mo=new WeakMap;function Rm(n){const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(qt(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&lh.set(t,n)}).catch(()=>{}),mo.set(e,n),e}function Pm(n){if(Ua.has(n))return;const e=new Promise((t,s)=>{const r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Ua.set(n,e)}let ja={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ua.get(n);if(e==="objectStoreNames")return n.objectStoreNames||ch.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return qt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Cm(n){ja=n(ja)}function km(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call(Ra(this),e,...t);return ch.set(s,e.sort?e.sort():[e]),qt(s)}:Sm().includes(n)?function(...e){return n.apply(Ra(this),e),qt(lh.get(this))}:function(...e){return qt(n.apply(Ra(this),e))}}function Dm(n){return typeof n=="function"?km(n):(n instanceof IDBTransaction&&Pm(n),Im(n,Am())?new Proxy(n,ja):n)}function qt(n){if(n instanceof IDBRequest)return Rm(n);if(Sa.has(n))return Sa.get(n);const e=Dm(n);return e!==n&&(Sa.set(n,e),mo.set(e,n)),e}const Ra=n=>mo.get(n);function Nm(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){const o=indexedDB.open(n,e),l=qt(o);return s&&o.addEventListener("upgradeneeded",u=>{s(qt(o.result),u.oldVersion,u.newVersion,qt(o.transaction),u)}),t&&o.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),l.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const Vm=["get","getKey","getAll","getAllKeys","count"],Mm=["put","add","delete","clear"],Pa=new Map;function bc(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Pa.get(e))return Pa.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,r=Mm.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Vm.includes(t)))return;const i=async function(o,...l){const u=this.transaction(o,r?"readwrite":"readonly");let d=u.store;return s&&(d=d.index(l.shift())),(await Promise.all([d[t](...l),r&&u.done]))[0]};return Pa.set(e,i),i}Cm(n=>({...n,get:(e,t,s)=>bc(e,t)||n.get(e,t,s),has:(e,t)=>!!bc(e,t)||n.has(e,t)}));/**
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
 */class Om{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(xm(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function xm(n){const e=n.getComponent();return(e==null?void 0:e.type)==="VERSION"}const za="@firebase/app",Ic="0.13.2";/**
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
 */const It=new po("@firebase/app"),Lm="@firebase/app-compat",$m="@firebase/analytics-compat",Fm="@firebase/analytics",Um="@firebase/app-check-compat",jm="@firebase/app-check",zm="@firebase/auth",qm="@firebase/auth-compat",Bm="@firebase/database",Hm="@firebase/data-connect",Wm="@firebase/database-compat",Gm="@firebase/functions",Km="@firebase/functions-compat",Qm="@firebase/installations",Jm="@firebase/installations-compat",Ym="@firebase/messaging",Xm="@firebase/messaging-compat",Zm="@firebase/performance",eg="@firebase/performance-compat",tg="@firebase/remote-config",ng="@firebase/remote-config-compat",sg="@firebase/storage",rg="@firebase/storage-compat",ig="@firebase/firestore",ag="@firebase/ai",og="@firebase/firestore-compat",lg="firebase",cg="11.10.0";/**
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
 */const qa="[DEFAULT]",ug={[za]:"fire-core",[Lm]:"fire-core-compat",[Fm]:"fire-analytics",[$m]:"fire-analytics-compat",[jm]:"fire-app-check",[Um]:"fire-app-check-compat",[zm]:"fire-auth",[qm]:"fire-auth-compat",[Bm]:"fire-rtdb",[Hm]:"fire-data-connect",[Wm]:"fire-rtdb-compat",[Gm]:"fire-fn",[Km]:"fire-fn-compat",[Qm]:"fire-iid",[Jm]:"fire-iid-compat",[Ym]:"fire-fcm",[Xm]:"fire-fcm-compat",[Zm]:"fire-perf",[eg]:"fire-perf-compat",[tg]:"fire-rc",[ng]:"fire-rc-compat",[sg]:"fire-gcs",[rg]:"fire-gcs-compat",[ig]:"fire-fst",[og]:"fire-fst-compat",[ag]:"fire-vertex","fire-js":"fire-js",[lg]:"fire-js-all"};/**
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
 */const Xr=new Map,hg=new Map,Ba=new Map;function Ac(n,e){try{n.container.addComponent(e)}catch(t){It.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Bn(n){const e=n.name;if(Ba.has(e))return It.debug(`There were multiple attempts to register component ${e}.`),!1;Ba.set(e,n);for(const t of Xr.values())Ac(t,n);for(const t of hg.values())Ac(t,n);return!0}function go(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ue(n){return n==null?!1:n.settings!==void 0}/**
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
 */const dg={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Bt=new tr("app","Firebase",dg);/**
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
 */class fg{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new pn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Bt.create("app-deleted",{appName:this._name})}}/**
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
 */const ts=cg;function uh(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s=Object.assign({name:qa,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Bt.create("bad-app-name",{appName:String(r)});if(t||(t=rh()),!t)throw Bt.create("no-options");const i=Xr.get(r);if(i){if(bt(t,i.options)&&bt(s,i.config))return i;throw Bt.create("duplicate-app",{appName:r})}const o=new ym(r);for(const u of Ba.values())o.addComponent(u);const l=new fg(t,s,o);return Xr.set(r,l),l}function hh(n=qa){const e=Xr.get(n);if(!e&&n===qa&&rh())return uh();if(!e)throw Bt.create("no-app",{appName:n});return e}function Ht(n,e,t){var s;let r=(s=ug[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);const i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const l=[`Unable to register library "${r}" with version "${e}":`];i&&l.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),It.warn(l.join(" "));return}Bn(new pn(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const pg="firebase-heartbeat-database",mg=1,Bs="firebase-heartbeat-store";let Ca=null;function dh(){return Ca||(Ca=Nm(pg,mg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Bs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Bt.create("idb-open",{originalErrorMessage:n.message})})),Ca}async function gg(n){try{const t=(await dh()).transaction(Bs),s=await t.objectStore(Bs).get(fh(n));return await t.done,s}catch(e){if(e instanceof Pt)It.warn(e.message);else{const t=Bt.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});It.warn(t.message)}}}async function Sc(n,e){try{const s=(await dh()).transaction(Bs,"readwrite");await s.objectStore(Bs).put(e,fh(n)),await s.done}catch(t){if(t instanceof Pt)It.warn(t.message);else{const s=Bt.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});It.warn(s.message)}}}function fh(n){return`${n.name}!${n.options.appId}`}/**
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
 */const _g=1024,vg=30;class yg{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Eg(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{const r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Rc();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>vg){const o=Tg(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){It.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Rc(),{heartbeatsToSend:s,unsentEntries:r}=wg(this._heartbeatsCache.heartbeats),i=Yr(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return It.warn(t),""}}}function Rc(){return new Date().toISOString().substring(0,10)}function wg(n,e=_g){const t=[];let s=n.slice();for(const r of n){const i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Pc(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Pc(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Eg{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return om()?lm().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await gg(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Sc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const r=await this.read();return Sc(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Pc(n){return Yr(JSON.stringify({version:2,heartbeats:n})).length}function Tg(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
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
 */function bg(n){Bn(new pn("platform-logger",e=>new Om(e),"PRIVATE")),Bn(new pn("heartbeat",e=>new yg(e),"PRIVATE")),Ht(za,Ic,n),Ht(za,Ic,"esm2017"),Ht("fire-js","")}bg("");function _o(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function ph(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Ig=ph,mh=new tr("auth","Firebase",ph());/**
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
 */const Zr=new po("@firebase/auth");function Ag(n,...e){Zr.logLevel<=J.WARN&&Zr.warn(`Auth (${ts}): ${n}`,...e)}function jr(n,...e){Zr.logLevel<=J.ERROR&&Zr.error(`Auth (${ts}): ${n}`,...e)}/**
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
 */function Ye(n,...e){throw yo(n,...e)}function Je(n,...e){return yo(n,...e)}function vo(n,e,t){const s=Object.assign(Object.assign({},Ig()),{[e]:t});return new tr("auth","Firebase",s).create(e,{appName:n.name})}function at(n){return vo(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function gh(n,e,t){const s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&Ye(n,"argument-error"),vo(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function yo(n,...e){if(typeof n!="string"){const t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return mh.create(n,...e)}function z(n,e,...t){if(!n)throw yo(e,...t)}function vt(n){const e="INTERNAL ASSERTION FAILED: "+n;throw jr(e),new Error(e)}function At(n,e){n||vt(e)}/**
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
 */function Ha(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Sg(){return Cc()==="http:"||Cc()==="https:"}function Cc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function Rg(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Sg()||sm()||"connection"in navigator)?navigator.onLine:!0}function Pg(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class sr{constructor(e,t){this.shortDelay=e,this.longDelay=t,At(t>e,"Short delay should be less than long delay!"),this.isMobile=em()||rm()}get(){return Rg()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function wo(n,e){At(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class _h{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;vt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;vt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;vt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Cg={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const kg=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Dg=new sr(3e4,6e4);function Ct(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function rt(n,e,t,s,r={}){return vh(n,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});const l=nr(Object.assign({key:n.config.apiKey},o)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:u},i);return nm()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&es(n.emulatorConfig.host)&&(d.credentials="include"),_h.fetch()(await yh(n,n.config.apiHost,t,l),d)})}async function vh(n,e,t){n._canInitEmulator=!1;const s=Object.assign(Object.assign({},Cg),e);try{const r=new Vg(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Vr(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const l=i.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Vr(n,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw Vr(n,"email-already-in-use",o);if(u==="USER_DISABLED")throw Vr(n,"user-disabled",o);const f=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw vo(n,f,d);Ye(n,f)}}catch(r){if(r instanceof Pt)throw r;Ye(n,"network-request-failed",{message:String(r)})}}async function rr(n,e,t,s,r={}){const i=await rt(n,e,t,s,r);return"mfaPendingCredential"in i&&Ye(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function yh(n,e,t,s){const r=`${e}${t}?${s}`,i=n,o=i.config.emulator?wo(n.config,r):`${n.config.apiScheme}://${r}`;return kg.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Ng(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Vg{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Je(this.auth,"network-request-failed")),Dg.get())})}}function Vr(n,e,t){const s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);const r=Je(n,e,s);return r.customData._tokenResponse=t,r}function kc(n){return n!==void 0&&n.enterprise!==void 0}class Mg{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Ng(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function Og(n,e){return rt(n,"GET","/v2/recaptchaConfig",Ct(n,e))}/**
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
 */async function xg(n,e){return rt(n,"POST","/v1/accounts:delete",e)}async function ei(n,e){return rt(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ls(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Lg(n,e=!1){const t=ae(n),s=await t.getIdToken(e),r=Eo(s);z(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");const i=typeof r.firebase=="object"?r.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:r,token:s,authTime:Ls(ka(r.auth_time)),issuedAtTime:Ls(ka(r.iat)),expirationTime:Ls(ka(r.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function ka(n){return Number(n)*1e3}function Eo(n){const[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return jr("JWT malformed, contained fewer than 3 sections"),null;try{const r=nh(t);return r?JSON.parse(r):(jr("Failed to decode base64 JWT payload"),null)}catch(r){return jr("Caught error parsing JWT payload as JSON",r==null?void 0:r.toString()),null}}function Dc(n){const e=Eo(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function mn(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Pt&&$g(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function $g({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class Fg{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;const r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Wa{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ls(this.lastLoginAt),this.creationTime=Ls(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function ti(n){var e;const t=n.auth,s=await n.getIdToken(),r=await mn(n,ei(t,{idToken:s}));z(r==null?void 0:r.users.length,t,"internal-error");const i=r.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?wh(i.providerUserInfo):[],l=jg(n.providerData,o),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!(l!=null&&l.length),f=u?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:l,metadata:new Wa(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function Ug(n){const e=ae(n);await ti(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function jg(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function wh(n){return n.map(e=>{var{providerId:t}=e,s=_o(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}/**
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
 */async function zg(n,e){const t=await vh(n,{},async()=>{const s=nr({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,o=await yh(n,r,"/v1/token",`key=${i}`),l=await n._getAdditionalHeaders();l["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:l,body:s};return n.emulatorConfig&&es(n.emulatorConfig.host)&&(u.credentials="include"),_h.fetch()(o,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function qg(n,e){return rt(n,"POST","/v2/accounts:revokeToken",Ct(n,e))}/**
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
 */class Fn{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Dc(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");const t=Dc(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:s,refreshToken:r,expiresIn:i}=await zg(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){const{refreshToken:s,accessToken:r,expirationTime:i}=t,o=new Fn;return s&&(z(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(z(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(z(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Fn,this.toJSON())}_performRefresh(){return vt("not implemented")}}/**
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
 */function Lt(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class Ze{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=_o(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Fg(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Wa(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await mn(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Lg(this,e)}reload(){return Ug(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ze(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await ti(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ue(this.auth.app))return Promise.reject(at(this.auth));const e=await this.getIdToken();return await mn(this,xg(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,o,l,u,d,f;const g=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(r=t.email)!==null&&r!==void 0?r:void 0,R=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,C=(o=t.photoURL)!==null&&o!==void 0?o:void 0,x=(l=t.tenantId)!==null&&l!==void 0?l:void 0,N=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,F=(d=t.createdAt)!==null&&d!==void 0?d:void 0,B=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:H,emailVerified:oe,isAnonymous:je,providerData:se,stsTokenManager:T}=t;z(H&&T,e,"internal-error");const v=Fn.fromJSON(this.name,T);z(typeof H=="string",e,"internal-error"),Lt(g,e.name),Lt(_,e.name),z(typeof oe=="boolean",e,"internal-error"),z(typeof je=="boolean",e,"internal-error"),Lt(R,e.name),Lt(C,e.name),Lt(x,e.name),Lt(N,e.name),Lt(F,e.name),Lt(B,e.name);const w=new Ze({uid:H,auth:e,email:_,emailVerified:oe,displayName:g,isAnonymous:je,photoURL:C,phoneNumber:R,tenantId:x,stsTokenManager:v,createdAt:F,lastLoginAt:B});return se&&Array.isArray(se)&&(w.providerData=se.map(E=>Object.assign({},E))),N&&(w._redirectEventId=N),w}static async _fromIdTokenResponse(e,t,s=!1){const r=new Fn;r.updateFromServerResponse(t);const i=new Ze({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await ti(i),i}static async _fromGetAccountInfoResponse(e,t,s){const r=t.users[0];z(r.localId!==void 0,"internal-error");const i=r.providerUserInfo!==void 0?wh(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!(i!=null&&i.length),l=new Fn;l.updateFromIdToken(s);const u=new Ze({uid:r.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new Wa(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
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
 */const Nc=new Map;function yt(n){At(n instanceof Function,"Expected a class definition");let e=Nc.get(n);return e?(At(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Nc.set(n,e),e)}/**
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
 */class Eh{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Eh.type="NONE";const Vc=Eh;/**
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
 */function zr(n,e,t){return`firebase:${n}:${e}:${t}`}class Un{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;const{config:r,name:i}=this.auth;this.fullUserKey=zr(this.userKey,r.apiKey,i),this.fullPersistenceKey=zr("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await ei(this.auth,{idToken:e}).catch(()=>{});return t?Ze._fromGetAccountInfoResponse(this.auth,t,e):null}return Ze._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new Un(yt(Vc),e,s);const r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=r[0]||yt(Vc);const o=zr(s,e.config.apiKey,e.name);let l=null;for(const d of t)try{const f=await d._get(o);if(f){let g;if(typeof f=="string"){const _=await ei(e,{idToken:f}).catch(()=>{});if(!_)break;g=await Ze._fromGetAccountInfoResponse(e,_,f)}else g=Ze._fromJSON(e,f);d!==i&&(l=g),i=d;break}}catch{}const u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new Un(i,e,s):(i=u[0],l&&await i._set(o,l.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Un(i,e,s))}}/**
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
 */function Mc(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ah(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Th(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Rh(e))return"Blackberry";if(Ph(e))return"Webos";if(bh(e))return"Safari";if((e.includes("chrome/")||Ih(e))&&!e.includes("edge/"))return"Chrome";if(Sh(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Th(n=Le()){return/firefox\//i.test(n)}function bh(n=Le()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Ih(n=Le()){return/crios\//i.test(n)}function Ah(n=Le()){return/iemobile/i.test(n)}function Sh(n=Le()){return/android/i.test(n)}function Rh(n=Le()){return/blackberry/i.test(n)}function Ph(n=Le()){return/webos/i.test(n)}function To(n=Le()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Bg(n=Le()){var e;return To(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Hg(){return im()&&document.documentMode===10}function Ch(n=Le()){return To(n)||Sh(n)||Ph(n)||Rh(n)||/windows phone/i.test(n)||Ah(n)}/**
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
 */function kh(n,e=[]){let t;switch(n){case"Browser":t=Mc(Le());break;case"Worker":t=`${Mc(Le())}-${n}`;break;default:t=n}const s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ts}/${s}`}/**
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
 */class Wg{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const s=i=>new Promise((o,l)=>{try{const u=e(i);o(u)}catch(u){l(u)}});s.onAbort=t,this.queue.push(s);const r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(const r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Gg(n,e={}){return rt(n,"GET","/v2/passwordPolicy",Ct(n,e))}/**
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
 */const Kg=6;class Qg{constructor(e){var t,s,r,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:Kg,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,t){const s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class Jg{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Oc(this),this.idTokenSubscription=new Oc(this),this.beforeStateQueue=new Wg(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=mh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=yt(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await Un.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await ei(this,{idToken:e}),s=await Ze._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ue(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const s=await this.assertedPersistence.getCurrentUser();let r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,l=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ti(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Pg()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ue(this.app))return Promise.reject(at(this));const t=e?ae(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ue(this.app)?Promise.reject(at(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ue(this.app)?Promise.reject(at(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(yt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Gg(this),t=new Qg(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new tr("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await qg(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&yt(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await Un.create(this,[yt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(l,this,"internal-error"),l.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const u=e.addObserver(t,s,r);return()=>{o=!0,u()}}else{const u=e.addObserver(t);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=kh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);const r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Ue(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&Ag(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function kt(n){return ae(n)}class Oc{constructor(e){this.auth=e,this.observer=null,this.addObserver=fm(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Ii={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Yg(n){Ii=n}function Dh(n){return Ii.loadJS(n)}function Xg(){return Ii.recaptchaEnterpriseScript}function Zg(){return Ii.gapiScript}function e_(n){return`__${n}${Math.floor(Math.random()*1e6)}`}class t_{constructor(){this.enterprise=new n_}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class n_{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const s_="recaptcha-enterprise",Nh="NO_RECAPTCHA";class r_{constructor(e){this.type=s_,this.auth=kt(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,l)=>{Og(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new Mg(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function r(i,o,l){const u=window.grecaptcha;kc(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(Nh)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new t_().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{s(this.auth).then(l=>{if(!t&&kc(window.grecaptcha))r(l,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Xg();u.length!==0&&(u+=l),Dh(u).then(()=>{r(l,i,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function xc(n,e,t,s=!1,r=!1){const i=new r_(n);let o;if(r)o=Nh;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}const l=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in l){const u=l.phoneEnrollmentInfo.phoneNumber,d=l.phoneEnrollmentInfo.recaptchaToken;Object.assign(l,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in l){const u=l.phoneSignInInfo.recaptchaToken;Object.assign(l,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return l}return s?Object.assign(l,{captchaResp:o}):Object.assign(l,{captchaResponse:o}),Object.assign(l,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(l,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),l}async function ni(n,e,t,s,r){var i;if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await xc(n,e,t,t==="getOobCode");return s(n,o)}else return s(n,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const l=await xc(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(o)})}/**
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
 */function i_(n,e){const t=go(n,"auth");if(t.isInitialized()){const r=t.getImmediate(),i=t.getOptions();if(bt(i,e??{}))return r;Ye(r,"already-initialized")}return t.initialize({options:e})}function a_(n,e){const t=(e==null?void 0:e.persistence)||[],s=(Array.isArray(t)?t:[t]).map(yt);e!=null&&e.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function o_(n,e,t){const s=kt(n);z(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const r=!1,i=Vh(e),{host:o,port:l}=l_(e),u=l===null?"":`:${l}`,d={url:`${i}//${o}${u}/`},f=Object.freeze({host:o,port:l,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){z(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),z(bt(d,s.config.emulator)&&bt(f,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=f,s.settings.appVerificationDisabledForTesting=!0,es(o)?(ah(`${i}//${o}${u}`),oh("Auth",!0)):c_()}function Vh(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function l_(n){const e=Vh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){const i=r[1];return{host:i,port:Lc(s.substr(i.length+1))}}else{const[i,o]=s.split(":");return{host:i,port:Lc(o)}}}function Lc(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function c_(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class bo{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return vt("not implemented")}_getIdTokenResponse(e){return vt("not implemented")}_linkToIdToken(e,t){return vt("not implemented")}_getReauthenticationResolver(e){return vt("not implemented")}}async function u_(n,e){return rt(n,"POST","/v1/accounts:update",e)}async function h_(n,e){return rt(n,"POST","/v1/accounts:signUp",e)}/**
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
 */async function d_(n,e){return rr(n,"POST","/v1/accounts:signInWithPassword",Ct(n,e))}async function f_(n,e){return rt(n,"POST","/v1/accounts:sendOobCode",Ct(n,e))}async function p_(n,e){return f_(n,e)}/**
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
 */async function m_(n,e){return rr(n,"POST","/v1/accounts:signInWithEmailLink",Ct(n,e))}async function g_(n,e){return rr(n,"POST","/v1/accounts:signInWithEmailLink",Ct(n,e))}/**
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
 */class Hs extends bo{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new Hs(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new Hs(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ni(e,t,"signInWithPassword",d_);case"emailLink":return m_(e,{email:this._email,oobCode:this._password});default:Ye(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return ni(e,s,"signUpPassword",h_);case"emailLink":return g_(e,{idToken:t,email:this._email,oobCode:this._password});default:Ye(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function jn(n,e){return rr(n,"POST","/v1/accounts:signInWithIdp",Ct(n,e))}/**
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
 */const __="http://localhost";class gn extends bo{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new gn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ye("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=_o(t,["providerId","signInMethod"]);if(!s||!r)return null;const o=new gn(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return jn(e,t)}_linkToIdToken(e,t){const s=this.buildRequest();return s.idToken=t,jn(e,s)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,jn(e,t)}buildRequest(){const e={requestUri:__,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=nr(t)}return e}}/**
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
 */function v_(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function y_(n){const e=Ps(Cs(n)).link,t=e?Ps(Cs(e)).deep_link_id:null,s=Ps(Cs(n)).deep_link_id;return(s?Ps(Cs(s)).link:null)||s||t||e||n}class Io{constructor(e){var t,s,r,i,o,l;const u=Ps(Cs(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(s=u.oobCode)!==null&&s!==void 0?s:null,g=v_((r=u.mode)!==null&&r!==void 0?r:null);z(d&&f&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=f,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=u.lang)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const t=y_(e);try{return new Io(t)}catch{return null}}}/**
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
 */class tn{constructor(){this.providerId=tn.PROVIDER_ID}static credential(e,t){return Hs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const s=Io.parseLink(t);return z(s,"argument-error"),Hs._fromEmailAndCode(e,s.code,s.tenantId)}}tn.PROVIDER_ID="password";tn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";tn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Ai{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class ir extends Ai{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class $t extends ir{constructor(){super("facebook.com")}static credential(e){return gn._fromParams({providerId:$t.PROVIDER_ID,signInMethod:$t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $t.credentialFromTaggedObject(e)}static credentialFromError(e){return $t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $t.credential(e.oauthAccessToken)}catch{return null}}}$t.FACEBOOK_SIGN_IN_METHOD="facebook.com";$t.PROVIDER_ID="facebook.com";/**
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
 */class _t extends ir{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return gn._fromParams({providerId:_t.PROVIDER_ID,signInMethod:_t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return _t.credentialFromTaggedObject(e)}static credentialFromError(e){return _t.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return _t.credential(t,s)}catch{return null}}}_t.GOOGLE_SIGN_IN_METHOD="google.com";_t.PROVIDER_ID="google.com";/**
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
 */class Ft extends ir{constructor(){super("github.com")}static credential(e){return gn._fromParams({providerId:Ft.PROVIDER_ID,signInMethod:Ft.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ft.credentialFromTaggedObject(e)}static credentialFromError(e){return Ft.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ft.credential(e.oauthAccessToken)}catch{return null}}}Ft.GITHUB_SIGN_IN_METHOD="github.com";Ft.PROVIDER_ID="github.com";/**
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
 */class Ut extends ir{constructor(){super("twitter.com")}static credential(e,t){return gn._fromParams({providerId:Ut.PROVIDER_ID,signInMethod:Ut.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Ut.credentialFromTaggedObject(e)}static credentialFromError(e){return Ut.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return Ut.credential(t,s)}catch{return null}}}Ut.TWITTER_SIGN_IN_METHOD="twitter.com";Ut.PROVIDER_ID="twitter.com";/**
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
 */async function w_(n,e){return rr(n,"POST","/v1/accounts:signUp",Ct(n,e))}/**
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
 */class _n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){const i=await Ze._fromIdTokenResponse(e,s,r),o=$c(s);return new _n({user:i,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);const r=$c(s);return new _n({user:e,providerId:r,_tokenResponse:s,operationType:t})}}function $c(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class si extends Pt{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,si.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new si(e,t,s,r)}}function Mh(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?si._fromErrorAndOperation(n,i,e,s):i})}async function E_(n,e,t=!1){const s=await mn(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return _n._forOperation(n,"link",s)}/**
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
 */async function Oh(n,e,t=!1){const{auth:s}=n;if(Ue(s.app))return Promise.reject(at(s));const r="reauthenticate";try{const i=await mn(n,Mh(s,r,e,n),t);z(i.idToken,s,"internal-error");const o=Eo(i.idToken);z(o,s,"internal-error");const{sub:l}=o;return z(n.uid===l,s,"user-mismatch"),_n._forOperation(n,r,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Ye(s,"user-mismatch"),i}}/**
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
 */async function xh(n,e,t=!1){if(Ue(n.app))return Promise.reject(at(n));const s="signIn",r=await Mh(n,s,e),i=await _n._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}async function T_(n,e){return xh(kt(n),e)}async function Lh(n,e){return Oh(ae(n),e)}/**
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
 */async function $h(n){const e=kt(n);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function b_(n,e,t){const s=kt(n);await ni(s,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",p_)}async function I_(n,e,t){if(Ue(n.app))return Promise.reject(at(n));const s=kt(n),o=await ni(s,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",w_).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&$h(n),u}),l=await _n._fromIdTokenResponse(s,"signIn",o);return await s._updateCurrentUser(l.user),l}function A_(n,e,t){return Ue(n.app)?Promise.reject(at(n)):T_(ae(n),tn.credential(e,t)).catch(async s=>{throw s.code==="auth/password-does-not-meet-requirements"&&$h(n),s})}/**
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
 */async function S_(n,e){return rt(n,"POST","/v1/accounts:update",e)}/**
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
 */async function Fh(n,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const s=ae(n),i={idToken:await s.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},o=await mn(s,S_(s.auth,i));s.displayName=o.displayName||null,s.photoURL=o.photoUrl||null;const l=s.providerData.find(({providerId:u})=>u==="password");l&&(l.displayName=s.displayName,l.photoURL=s.photoURL),await s._updateTokensIfNecessary(o)}function R_(n,e){const t=ae(n);return Ue(t.auth.app)?Promise.reject(at(t.auth)):Uh(t,e,null)}function P_(n,e){return Uh(ae(n),null,e)}async function Uh(n,e,t){const{auth:s}=n,i={idToken:await n.getIdToken(),returnSecureToken:!0};e&&(i.email=e),t&&(i.password=t);const o=await mn(n,u_(s,i));await n._updateTokensIfNecessary(o,!0)}function C_(n,e,t,s){return ae(n).onIdTokenChanged(e,t,s)}function k_(n,e,t){return ae(n).beforeAuthStateChanged(e,t)}function D_(n,e,t,s){return ae(n).onAuthStateChanged(e,t,s)}function N_(n){return ae(n).signOut()}async function V_(n){return ae(n).delete()}const ri="__sak";/**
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
 */class jh{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ri,"1"),this.storage.removeItem(ri),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const M_=1e3,O_=10;class zh extends jh{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Ch(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const s=e.key;t?this.detachListener():this.stopPolling();const r=()=>{const o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);Hg()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,O_):r()}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},M_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}zh.type="LOCAL";const x_=zh;/**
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
 */class qh extends jh{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}qh.type="SESSION";const Bh=qh;/**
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
 */function L_(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Si{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;const s=new Si(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:s,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!(o!=null&&o.size))return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});const l=Array.from(o).map(async d=>d(t.origin,i)),u=await L_(l);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Si.receivers=[];/**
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
 */function Ao(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class $_{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){const r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((l,u)=>{const d=Ao("",20);r.port1.start();const f=setTimeout(()=>{u(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(g){const _=g;if(_.data.eventId===d)switch(_.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),l(_.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function ot(){return window}function F_(n){ot().location.href=n}/**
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
 */function Hh(){return typeof ot().WorkerGlobalScope<"u"&&typeof ot().importScripts=="function"}async function U_(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function j_(){var n;return((n=navigator==null?void 0:navigator.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function z_(){return Hh()?self:null}/**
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
 */const Wh="firebaseLocalStorageDb",q_=1,ii="firebaseLocalStorage",Gh="fbase_key";class ar{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Ri(n,e){return n.transaction([ii],e?"readwrite":"readonly").objectStore(ii)}function B_(){const n=indexedDB.deleteDatabase(Wh);return new ar(n).toPromise()}function Ga(){const n=indexedDB.open(Wh,q_);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const s=n.result;try{s.createObjectStore(ii,{keyPath:Gh})}catch(r){t(r)}}),n.addEventListener("success",async()=>{const s=n.result;s.objectStoreNames.contains(ii)?e(s):(s.close(),await B_(),e(await Ga()))})})}async function Fc(n,e,t){const s=Ri(n,!0).put({[Gh]:e,value:t});return new ar(s).toPromise()}async function H_(n,e){const t=Ri(n,!1).get(e),s=await new ar(t).toPromise();return s===void 0?null:s.value}function Uc(n,e){const t=Ri(n,!0).delete(e);return new ar(t).toPromise()}const W_=800,G_=3;class Kh{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ga(),this.db)}async _withRetries(e){let t=0;for(;;)try{const s=await this._openDb();return await e(s)}catch(s){if(t++>G_)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Hh()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Si._getInstance(z_()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await U_(),!this.activeServiceWorker)return;this.sender=new $_(this.activeServiceWorker);const s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||j_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ga();return await Fc(e,ri,"1"),await Uc(e,ri),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>Fc(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(s=>H_(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Uc(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(r=>{const i=Ri(r,!1).getAll();return new ar(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],s=new Set;if(e.length!==0)for(const{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;const s=this.listeners[e];if(s)for(const r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),W_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Kh.type="LOCAL";const K_=Kh;new sr(3e4,6e4);/**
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
 */function So(n,e){return e?yt(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Ro extends bo{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return jn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return jn(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function Q_(n){return xh(n.auth,new Ro(n),n.bypassAuthState)}function J_(n){const{auth:e,user:t}=n;return z(t,e,"internal-error"),Oh(t,new Ro(n),n.bypassAuthState)}async function Y_(n){const{auth:e,user:t}=n;return z(t,e,"internal-error"),E_(t,new Ro(n),n.bypassAuthState)}/**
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
 */class Qh{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Q_;case"linkViaPopup":case"linkViaRedirect":return Y_;case"reauthViaPopup":case"reauthViaRedirect":return J_;default:Ye(this.auth,"internal-error")}}resolve(e){At(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){At(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const X_=new sr(2e3,1e4);async function Z_(n,e,t){if(Ue(n.app))return Promise.reject(Je(n,"operation-not-supported-in-this-environment"));const s=kt(n);gh(n,e,Ai);const r=So(s,t);return new jt(s,"signInViaPopup",e,r).executeNotNull()}async function ev(n,e,t){const s=ae(n);if(Ue(s.auth.app))return Promise.reject(Je(s.auth,"operation-not-supported-in-this-environment"));gh(s.auth,e,Ai);const r=So(s.auth,t);return new jt(s.auth,"reauthViaPopup",e,r,s).executeNotNull()}class jt extends Qh{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,jt.currentPopupAction&&jt.currentPopupAction.cancel(),jt.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){At(this.filter.length===1,"Popup operations only handle one event");const e=Ao();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Je(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Je(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,jt.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Je(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,X_.get())};e()}}jt.currentPopupAction=null;/**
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
 */const tv="pendingRedirect",qr=new Map;class nv extends Qh{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=qr.get(this.auth._key());if(!e){try{const s=await sv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}qr.set(this.auth._key(),e)}return this.bypassAuthState||qr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function sv(n,e){const t=av(e),s=iv(n);if(!await s._isAvailable())return!1;const r=await s._get(t)==="true";return await s._remove(t),r}function rv(n,e){qr.set(n._key(),e)}function iv(n){return yt(n._redirectPersistence)}function av(n){return zr(tv,n.config.apiKey,n.name)}async function ov(n,e,t=!1){if(Ue(n.app))return Promise.reject(at(n));const s=kt(n),r=So(s,e),o=await new nv(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const lv=600*1e3;class cv{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!uv(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Jh(e)){const r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Je(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=lv&&this.cachedEventUids.clear(),this.cachedEventUids.has(jc(e))}saveEventToCache(e){this.cachedEventUids.add(jc(e)),this.lastProcessedEventTime=Date.now()}}function jc(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Jh({type:n,error:e}){return n==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function uv(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Jh(n);default:return!1}}/**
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
 */async function hv(n,e={}){return rt(n,"GET","/v1/projects",e)}/**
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
 */const dv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,fv=/^https?/;async function pv(n){if(n.config.emulator)return;const{authorizedDomains:e}=await hv(n);for(const t of e)try{if(mv(t))return}catch{}Ye(n,"unauthorized-domain")}function mv(n){const e=Ha(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!fv.test(t))return!1;if(dv.test(n))return s===n;const r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}/**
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
 */const gv=new sr(3e4,6e4);function zc(){const n=ot().___jsl;if(n!=null&&n.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function _v(n){return new Promise((e,t)=>{var s,r,i;function o(){zc(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{zc(),t(Je(n,"network-request-failed"))},timeout:gv.get()})}if(!((r=(s=ot().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=ot().gapi)===null||i===void 0)&&i.load)o();else{const l=e_("iframefcb");return ot()[l]=()=>{gapi.load?o():t(Je(n,"network-request-failed"))},Dh(`${Zg()}?onload=${l}`).catch(u=>t(u))}}).catch(e=>{throw Br=null,e})}let Br=null;function vv(n){return Br=Br||_v(n),Br}/**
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
 */const yv=new sr(5e3,15e3),wv="__/auth/iframe",Ev="emulator/auth/iframe",Tv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},bv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Iv(n){const e=n.config;z(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?wo(e,Ev):`https://${n.config.authDomain}/${wv}`,s={apiKey:e.apiKey,appName:n.name,v:ts},r=bv.get(n.config.apiHost);r&&(s.eid=r);const i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${nr(s).slice(1)}`}async function Av(n){const e=await vv(n),t=ot().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:Iv(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Tv,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});const o=Je(n,"network-request-failed"),l=ot().setTimeout(()=>{i(o)},yv.get());function u(){ot().clearTimeout(l),r(s)}s.ping(u).then(u,()=>{i(o)})}))}/**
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
 */const Sv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Rv=500,Pv=600,Cv="_blank",kv="http://localhost";class qc{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Dv(n,e,t,s=Rv,r=Pv){const i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let l="";const u=Object.assign(Object.assign({},Sv),{width:s.toString(),height:r.toString(),top:i,left:o}),d=Le().toLowerCase();t&&(l=Ih(d)?Cv:t),Th(d)&&(e=e||kv,u.scrollbars="yes");const f=Object.entries(u).reduce((_,[R,C])=>`${_}${R}=${C},`,"");if(Bg(d)&&l!=="_self")return Nv(e||"",l),new qc(null);const g=window.open(e||"",l,f);z(g,n,"popup-blocked");try{g.focus()}catch{}return new qc(g)}function Nv(n,e){const t=document.createElement("a");t.href=n,t.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}/**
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
 */const Vv="__/auth/handler",Mv="emulator/auth/handler",Ov=encodeURIComponent("fac");async function Bc(n,e,t,s,r,i){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:ts,eventId:r};if(e instanceof Ai){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",dm(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))o[f]=g}if(e instanceof ir){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);const l=o;for(const f of Object.keys(l))l[f]===void 0&&delete l[f];const u=await n._getAppCheckToken(),d=u?`#${Ov}=${encodeURIComponent(u)}`:"";return`${xv(n)}?${nr(l).slice(1)}${d}`}function xv({config:n}){return n.emulator?wo(n,Mv):`https://${n.authDomain}/${Vv}`}/**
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
 */const Da="webStorageSupport";class Lv{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Bh,this._completeRedirectFn=ov,this._overrideRedirectResult=rv}async _openPopup(e,t,s,r){var i;At((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Bc(e,t,s,Ha(),r);return Dv(e,o,Ao())}async _openRedirect(e,t,s,r){await this._originValidation(e);const i=await Bc(e,t,s,Ha(),r);return F_(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(At(i,"If manager is not set, promise should be"),i)}const s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){const t=await Av(e),s=new cv(e);return t.register("authEvent",r=>(z(r==null?void 0:r.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Da,{type:Da},r=>{var i;const o=(i=r==null?void 0:r[0])===null||i===void 0?void 0:i[Da];o!==void 0&&t(!!o),Ye(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=pv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Ch()||bh()||To()}}const $v=Lv;var Hc="@firebase/auth",Wc="1.10.8";/**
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
 */class Fv{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function Uv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function jv(n){Bn(new pn("auth",(e,{options:t})=>{const s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=s.options;z(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const u={apiKey:o,authDomain:l,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:kh(n)},d=new Jg(s,r,i,u);return a_(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Bn(new pn("auth-internal",e=>{const t=kt(e.getProvider("auth").getImmediate());return(s=>new Fv(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ht(Hc,Wc,Uv(n)),Ht(Hc,Wc,"esm2017")}/**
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
 */const zv=300,qv=ih("authIdTokenMaxAge")||zv;let Gc=null;const Bv=n=>async e=>{const t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>qv)return;const r=t==null?void 0:t.token;Gc!==r&&(Gc=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function Hv(n=hh()){const e=go(n,"auth");if(e.isInitialized())return e.getImmediate();const t=i_(n,{popupRedirectResolver:$v,persistence:[K_,x_,Bh]}),s=ih("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(s,location.origin);if(location.origin===i.origin){const o=Bv(i.toString());k_(t,o,()=>o(t.currentUser)),C_(t,l=>o(l))}}const r=sh("auth");return r&&o_(t,`http://${r}`),t}function Wv(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}Yg({loadJS(n){return new Promise((e,t)=>{const s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{const i=Je("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",Wv().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});jv("Browser");var Kc=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Wt,Yh;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,v){function w(){}w.prototype=v.prototype,T.D=v.prototype,T.prototype=new w,T.prototype.constructor=T,T.C=function(E,b,A){for(var y=Array(arguments.length-2),pt=2;pt<arguments.length;pt++)y[pt-2]=arguments[pt];return v.prototype[b].apply(E,y)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(T,v,w){w||(w=0);var E=Array(16);if(typeof v=="string")for(var b=0;16>b;++b)E[b]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(b=0;16>b;++b)E[b]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=T.g[0],w=T.g[1],b=T.g[2];var A=T.g[3],y=v+(A^w&(b^A))+E[0]+3614090360&4294967295;v=w+(y<<7&4294967295|y>>>25),y=A+(b^v&(w^b))+E[1]+3905402710&4294967295,A=v+(y<<12&4294967295|y>>>20),y=b+(w^A&(v^w))+E[2]+606105819&4294967295,b=A+(y<<17&4294967295|y>>>15),y=w+(v^b&(A^v))+E[3]+3250441966&4294967295,w=b+(y<<22&4294967295|y>>>10),y=v+(A^w&(b^A))+E[4]+4118548399&4294967295,v=w+(y<<7&4294967295|y>>>25),y=A+(b^v&(w^b))+E[5]+1200080426&4294967295,A=v+(y<<12&4294967295|y>>>20),y=b+(w^A&(v^w))+E[6]+2821735955&4294967295,b=A+(y<<17&4294967295|y>>>15),y=w+(v^b&(A^v))+E[7]+4249261313&4294967295,w=b+(y<<22&4294967295|y>>>10),y=v+(A^w&(b^A))+E[8]+1770035416&4294967295,v=w+(y<<7&4294967295|y>>>25),y=A+(b^v&(w^b))+E[9]+2336552879&4294967295,A=v+(y<<12&4294967295|y>>>20),y=b+(w^A&(v^w))+E[10]+4294925233&4294967295,b=A+(y<<17&4294967295|y>>>15),y=w+(v^b&(A^v))+E[11]+2304563134&4294967295,w=b+(y<<22&4294967295|y>>>10),y=v+(A^w&(b^A))+E[12]+1804603682&4294967295,v=w+(y<<7&4294967295|y>>>25),y=A+(b^v&(w^b))+E[13]+4254626195&4294967295,A=v+(y<<12&4294967295|y>>>20),y=b+(w^A&(v^w))+E[14]+2792965006&4294967295,b=A+(y<<17&4294967295|y>>>15),y=w+(v^b&(A^v))+E[15]+1236535329&4294967295,w=b+(y<<22&4294967295|y>>>10),y=v+(b^A&(w^b))+E[1]+4129170786&4294967295,v=w+(y<<5&4294967295|y>>>27),y=A+(w^b&(v^w))+E[6]+3225465664&4294967295,A=v+(y<<9&4294967295|y>>>23),y=b+(v^w&(A^v))+E[11]+643717713&4294967295,b=A+(y<<14&4294967295|y>>>18),y=w+(A^v&(b^A))+E[0]+3921069994&4294967295,w=b+(y<<20&4294967295|y>>>12),y=v+(b^A&(w^b))+E[5]+3593408605&4294967295,v=w+(y<<5&4294967295|y>>>27),y=A+(w^b&(v^w))+E[10]+38016083&4294967295,A=v+(y<<9&4294967295|y>>>23),y=b+(v^w&(A^v))+E[15]+3634488961&4294967295,b=A+(y<<14&4294967295|y>>>18),y=w+(A^v&(b^A))+E[4]+3889429448&4294967295,w=b+(y<<20&4294967295|y>>>12),y=v+(b^A&(w^b))+E[9]+568446438&4294967295,v=w+(y<<5&4294967295|y>>>27),y=A+(w^b&(v^w))+E[14]+3275163606&4294967295,A=v+(y<<9&4294967295|y>>>23),y=b+(v^w&(A^v))+E[3]+4107603335&4294967295,b=A+(y<<14&4294967295|y>>>18),y=w+(A^v&(b^A))+E[8]+1163531501&4294967295,w=b+(y<<20&4294967295|y>>>12),y=v+(b^A&(w^b))+E[13]+2850285829&4294967295,v=w+(y<<5&4294967295|y>>>27),y=A+(w^b&(v^w))+E[2]+4243563512&4294967295,A=v+(y<<9&4294967295|y>>>23),y=b+(v^w&(A^v))+E[7]+1735328473&4294967295,b=A+(y<<14&4294967295|y>>>18),y=w+(A^v&(b^A))+E[12]+2368359562&4294967295,w=b+(y<<20&4294967295|y>>>12),y=v+(w^b^A)+E[5]+4294588738&4294967295,v=w+(y<<4&4294967295|y>>>28),y=A+(v^w^b)+E[8]+2272392833&4294967295,A=v+(y<<11&4294967295|y>>>21),y=b+(A^v^w)+E[11]+1839030562&4294967295,b=A+(y<<16&4294967295|y>>>16),y=w+(b^A^v)+E[14]+4259657740&4294967295,w=b+(y<<23&4294967295|y>>>9),y=v+(w^b^A)+E[1]+2763975236&4294967295,v=w+(y<<4&4294967295|y>>>28),y=A+(v^w^b)+E[4]+1272893353&4294967295,A=v+(y<<11&4294967295|y>>>21),y=b+(A^v^w)+E[7]+4139469664&4294967295,b=A+(y<<16&4294967295|y>>>16),y=w+(b^A^v)+E[10]+3200236656&4294967295,w=b+(y<<23&4294967295|y>>>9),y=v+(w^b^A)+E[13]+681279174&4294967295,v=w+(y<<4&4294967295|y>>>28),y=A+(v^w^b)+E[0]+3936430074&4294967295,A=v+(y<<11&4294967295|y>>>21),y=b+(A^v^w)+E[3]+3572445317&4294967295,b=A+(y<<16&4294967295|y>>>16),y=w+(b^A^v)+E[6]+76029189&4294967295,w=b+(y<<23&4294967295|y>>>9),y=v+(w^b^A)+E[9]+3654602809&4294967295,v=w+(y<<4&4294967295|y>>>28),y=A+(v^w^b)+E[12]+3873151461&4294967295,A=v+(y<<11&4294967295|y>>>21),y=b+(A^v^w)+E[15]+530742520&4294967295,b=A+(y<<16&4294967295|y>>>16),y=w+(b^A^v)+E[2]+3299628645&4294967295,w=b+(y<<23&4294967295|y>>>9),y=v+(b^(w|~A))+E[0]+4096336452&4294967295,v=w+(y<<6&4294967295|y>>>26),y=A+(w^(v|~b))+E[7]+1126891415&4294967295,A=v+(y<<10&4294967295|y>>>22),y=b+(v^(A|~w))+E[14]+2878612391&4294967295,b=A+(y<<15&4294967295|y>>>17),y=w+(A^(b|~v))+E[5]+4237533241&4294967295,w=b+(y<<21&4294967295|y>>>11),y=v+(b^(w|~A))+E[12]+1700485571&4294967295,v=w+(y<<6&4294967295|y>>>26),y=A+(w^(v|~b))+E[3]+2399980690&4294967295,A=v+(y<<10&4294967295|y>>>22),y=b+(v^(A|~w))+E[10]+4293915773&4294967295,b=A+(y<<15&4294967295|y>>>17),y=w+(A^(b|~v))+E[1]+2240044497&4294967295,w=b+(y<<21&4294967295|y>>>11),y=v+(b^(w|~A))+E[8]+1873313359&4294967295,v=w+(y<<6&4294967295|y>>>26),y=A+(w^(v|~b))+E[15]+4264355552&4294967295,A=v+(y<<10&4294967295|y>>>22),y=b+(v^(A|~w))+E[6]+2734768916&4294967295,b=A+(y<<15&4294967295|y>>>17),y=w+(A^(b|~v))+E[13]+1309151649&4294967295,w=b+(y<<21&4294967295|y>>>11),y=v+(b^(w|~A))+E[4]+4149444226&4294967295,v=w+(y<<6&4294967295|y>>>26),y=A+(w^(v|~b))+E[11]+3174756917&4294967295,A=v+(y<<10&4294967295|y>>>22),y=b+(v^(A|~w))+E[2]+718787259&4294967295,b=A+(y<<15&4294967295|y>>>17),y=w+(A^(b|~v))+E[9]+3951481745&4294967295,T.g[0]=T.g[0]+v&4294967295,T.g[1]=T.g[1]+(b+(y<<21&4294967295|y>>>11))&4294967295,T.g[2]=T.g[2]+b&4294967295,T.g[3]=T.g[3]+A&4294967295}s.prototype.u=function(T,v){v===void 0&&(v=T.length);for(var w=v-this.blockSize,E=this.B,b=this.h,A=0;A<v;){if(b==0)for(;A<=w;)r(this,T,A),A+=this.blockSize;if(typeof T=="string"){for(;A<v;)if(E[b++]=T.charCodeAt(A++),b==this.blockSize){r(this,E),b=0;break}}else for(;A<v;)if(E[b++]=T[A++],b==this.blockSize){r(this,E),b=0;break}}this.h=b,this.o+=v},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var v=1;v<T.length-8;++v)T[v]=0;var w=8*this.o;for(v=T.length-8;v<T.length;++v)T[v]=w&255,w/=256;for(this.u(T),T=Array(16),v=w=0;4>v;++v)for(var E=0;32>E;E+=8)T[w++]=this.g[v]>>>E&255;return T};function i(T,v){var w=l;return Object.prototype.hasOwnProperty.call(w,T)?w[T]:w[T]=v(T)}function o(T,v){this.h=v;for(var w=[],E=!0,b=T.length-1;0<=b;b--){var A=T[b]|0;E&&A==v||(w[b]=A,E=!1)}this.g=w}var l={};function u(T){return-128<=T&&128>T?i(T,function(v){return new o([v|0],0>v?-1:0)}):new o([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return g;if(0>T)return N(d(-T));for(var v=[],w=1,E=0;T>=w;E++)v[E]=T/w|0,w*=4294967296;return new o(v,0)}function f(T,v){if(T.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(T.charAt(0)=="-")return N(f(T.substring(1),v));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(v,8)),E=g,b=0;b<T.length;b+=8){var A=Math.min(8,T.length-b),y=parseInt(T.substring(b,b+A),v);8>A?(A=d(Math.pow(v,A)),E=E.j(A).add(d(y))):(E=E.j(w),E=E.add(d(y)))}return E}var g=u(0),_=u(1),R=u(16777216);n=o.prototype,n.m=function(){if(x(this))return-N(this).m();for(var T=0,v=1,w=0;w<this.g.length;w++){var E=this.i(w);T+=(0<=E?E:4294967296+E)*v,v*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(C(this))return"0";if(x(this))return"-"+N(this).toString(T);for(var v=d(Math.pow(T,6)),w=this,E="";;){var b=oe(w,v).g;w=F(w,b.j(v));var A=((0<w.g.length?w.g[0]:w.h)>>>0).toString(T);if(w=b,C(w))return A+E;for(;6>A.length;)A="0"+A;E=A+E}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function C(T){if(T.h!=0)return!1;for(var v=0;v<T.g.length;v++)if(T.g[v]!=0)return!1;return!0}function x(T){return T.h==-1}n.l=function(T){return T=F(this,T),x(T)?-1:C(T)?0:1};function N(T){for(var v=T.g.length,w=[],E=0;E<v;E++)w[E]=~T.g[E];return new o(w,~T.h).add(_)}n.abs=function(){return x(this)?N(this):this},n.add=function(T){for(var v=Math.max(this.g.length,T.g.length),w=[],E=0,b=0;b<=v;b++){var A=E+(this.i(b)&65535)+(T.i(b)&65535),y=(A>>>16)+(this.i(b)>>>16)+(T.i(b)>>>16);E=y>>>16,A&=65535,y&=65535,w[b]=y<<16|A}return new o(w,w[w.length-1]&-2147483648?-1:0)};function F(T,v){return T.add(N(v))}n.j=function(T){if(C(this)||C(T))return g;if(x(this))return x(T)?N(this).j(N(T)):N(N(this).j(T));if(x(T))return N(this.j(N(T)));if(0>this.l(R)&&0>T.l(R))return d(this.m()*T.m());for(var v=this.g.length+T.g.length,w=[],E=0;E<2*v;E++)w[E]=0;for(E=0;E<this.g.length;E++)for(var b=0;b<T.g.length;b++){var A=this.i(E)>>>16,y=this.i(E)&65535,pt=T.i(b)>>>16,hs=T.i(b)&65535;w[2*E+2*b]+=y*hs,B(w,2*E+2*b),w[2*E+2*b+1]+=A*hs,B(w,2*E+2*b+1),w[2*E+2*b+1]+=y*pt,B(w,2*E+2*b+1),w[2*E+2*b+2]+=A*pt,B(w,2*E+2*b+2)}for(E=0;E<v;E++)w[E]=w[2*E+1]<<16|w[2*E];for(E=v;E<2*v;E++)w[E]=0;return new o(w,0)};function B(T,v){for(;(T[v]&65535)!=T[v];)T[v+1]+=T[v]>>>16,T[v]&=65535,v++}function H(T,v){this.g=T,this.h=v}function oe(T,v){if(C(v))throw Error("division by zero");if(C(T))return new H(g,g);if(x(T))return v=oe(N(T),v),new H(N(v.g),N(v.h));if(x(v))return v=oe(T,N(v)),new H(N(v.g),v.h);if(30<T.g.length){if(x(T)||x(v))throw Error("slowDivide_ only works with positive integers.");for(var w=_,E=v;0>=E.l(T);)w=je(w),E=je(E);var b=se(w,1),A=se(E,1);for(E=se(E,2),w=se(w,2);!C(E);){var y=A.add(E);0>=y.l(T)&&(b=b.add(w),A=y),E=se(E,1),w=se(w,1)}return v=F(T,b.j(v)),new H(b,v)}for(b=g;0<=T.l(v);){for(w=Math.max(1,Math.floor(T.m()/v.m())),E=Math.ceil(Math.log(w)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),A=d(w),y=A.j(v);x(y)||0<y.l(T);)w-=E,A=d(w),y=A.j(v);C(A)&&(A=_),b=b.add(A),T=F(T,y)}return new H(b,T)}n.A=function(T){return oe(this,T).h},n.and=function(T){for(var v=Math.max(this.g.length,T.g.length),w=[],E=0;E<v;E++)w[E]=this.i(E)&T.i(E);return new o(w,this.h&T.h)},n.or=function(T){for(var v=Math.max(this.g.length,T.g.length),w=[],E=0;E<v;E++)w[E]=this.i(E)|T.i(E);return new o(w,this.h|T.h)},n.xor=function(T){for(var v=Math.max(this.g.length,T.g.length),w=[],E=0;E<v;E++)w[E]=this.i(E)^T.i(E);return new o(w,this.h^T.h)};function je(T){for(var v=T.g.length+1,w=[],E=0;E<v;E++)w[E]=T.i(E)<<1|T.i(E-1)>>>31;return new o(w,T.h)}function se(T,v){var w=v>>5;v%=32;for(var E=T.g.length-w,b=[],A=0;A<E;A++)b[A]=0<v?T.i(A+w)>>>v|T.i(A+w+1)<<32-v:T.i(A+w);return new o(b,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,Yh=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,Wt=o}).apply(typeof Kc<"u"?Kc:typeof self<"u"?self:typeof window<"u"?window:{});var Mr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Xh,ks,Zh,Hr,Ka,ed,td,nd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,c,h){return a==Array.prototype||a==Object.prototype||(a[c]=h.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Mr=="object"&&Mr];for(var c=0;c<a.length;++c){var h=a[c];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(a,c){if(c)e:{var h=s;a=a.split(".");for(var p=0;p<a.length-1;p++){var I=a[p];if(!(I in h))break e;h=h[I]}a=a[a.length-1],p=h[a],c=c(p),c!=p&&c!=null&&e(h,a,{configurable:!0,writable:!0,value:c})}}function i(a,c){a instanceof String&&(a+="");var h=0,p=!1,I={next:function(){if(!p&&h<a.length){var S=h++;return{value:c(S,a[S]),done:!1}}return p=!0,{done:!0,value:void 0}}};return I[Symbol.iterator]=function(){return I},I}r("Array.prototype.values",function(a){return a||function(){return i(this,function(c,h){return h})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var c=typeof a;return c=c!="object"?c:a?Array.isArray(a)?"array":c:"null",c=="array"||c=="object"&&typeof a.length=="number"}function d(a){var c=typeof a;return c=="object"&&a!=null||c=="function"}function f(a,c,h){return a.call.apply(a.bind,arguments)}function g(a,c,h){if(!a)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var I=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(I,p),a.apply(c,I)}}return function(){return a.apply(c,arguments)}}function _(a,c,h){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,_.apply(null,arguments)}function R(a,c){var h=Array.prototype.slice.call(arguments,1);return function(){var p=h.slice();return p.push.apply(p,arguments),a.apply(this,p)}}function C(a,c){function h(){}h.prototype=c.prototype,a.aa=c.prototype,a.prototype=new h,a.prototype.constructor=a,a.Qb=function(p,I,S){for(var V=Array(arguments.length-2),re=2;re<arguments.length;re++)V[re-2]=arguments[re];return c.prototype[I].apply(p,V)}}function x(a){const c=a.length;if(0<c){const h=Array(c);for(let p=0;p<c;p++)h[p]=a[p];return h}return[]}function N(a,c){for(let h=1;h<arguments.length;h++){const p=arguments[h];if(u(p)){const I=a.length||0,S=p.length||0;a.length=I+S;for(let V=0;V<S;V++)a[I+V]=p[V]}else a.push(p)}}class F{constructor(c,h){this.i=c,this.j=h,this.h=0,this.g=null}get(){let c;return 0<this.h?(this.h--,c=this.g,this.g=c.next,c.next=null):c=this.i(),c}}function B(a){return/^[\s\xa0]*$/.test(a)}function H(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function oe(a){return oe[" "](a),a}oe[" "]=function(){};var je=H().indexOf("Gecko")!=-1&&!(H().toLowerCase().indexOf("webkit")!=-1&&H().indexOf("Edge")==-1)&&!(H().indexOf("Trident")!=-1||H().indexOf("MSIE")!=-1)&&H().indexOf("Edge")==-1;function se(a,c,h){for(const p in a)c.call(h,a[p],p,a)}function T(a,c){for(const h in a)c.call(void 0,a[h],h,a)}function v(a){const c={};for(const h in a)c[h]=a[h];return c}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(a,c){let h,p;for(let I=1;I<arguments.length;I++){p=arguments[I];for(h in p)a[h]=p[h];for(let S=0;S<w.length;S++)h=w[S],Object.prototype.hasOwnProperty.call(p,h)&&(a[h]=p[h])}}function b(a){var c=1;a=a.split(":");const h=[];for(;0<c&&a.length;)h.push(a.shift()),c--;return a.length&&h.push(a.join(":")),h}function A(a){l.setTimeout(()=>{throw a},0)}function y(){var a=ta;let c=null;return a.g&&(c=a.g,a.g=a.g.next,a.g||(a.h=null),c.next=null),c}class pt{constructor(){this.h=this.g=null}add(c,h){const p=hs.get();p.set(c,h),this.h?this.h.next=p:this.g=p,this.h=p}}var hs=new F(()=>new ap,a=>a.reset());class ap{constructor(){this.next=this.g=this.h=null}set(c,h){this.h=c,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let ds,fs=!1,ta=new pt,vl=()=>{const a=l.Promise.resolve(void 0);ds=()=>{a.then(op)}};var op=()=>{for(var a;a=y();){try{a.h.call(a.g)}catch(h){A(h)}var c=hs;c.j(a),100>c.h&&(c.h++,a.next=c.g,c.g=a)}fs=!1};function Vt(){this.s=this.s,this.C=this.C}Vt.prototype.s=!1,Vt.prototype.ma=function(){this.s||(this.s=!0,this.N())},Vt.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ce(a,c){this.type=a,this.g=this.target=c,this.defaultPrevented=!1}Ce.prototype.h=function(){this.defaultPrevented=!0};var lp=(function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,c=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const h=()=>{};l.addEventListener("test",h,c),l.removeEventListener("test",h,c)}catch{}return a})();function ps(a,c){if(Ce.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var h=this.type=a.type,p=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=c,c=a.relatedTarget){if(je){e:{try{oe(c.nodeName);var I=!0;break e}catch{}I=!1}I||(c=null)}}else h=="mouseover"?c=a.fromElement:h=="mouseout"&&(c=a.toElement);this.relatedTarget=c,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:cp[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&ps.aa.h.call(this)}}C(ps,Ce);var cp={2:"touch",3:"pen",4:"mouse"};ps.prototype.h=function(){ps.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var pr="closure_listenable_"+(1e6*Math.random()|0),up=0;function hp(a,c,h,p,I){this.listener=a,this.proxy=null,this.src=c,this.type=h,this.capture=!!p,this.ha=I,this.key=++up,this.da=this.fa=!1}function mr(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function gr(a){this.src=a,this.g={},this.h=0}gr.prototype.add=function(a,c,h,p,I){var S=a.toString();a=this.g[S],a||(a=this.g[S]=[],this.h++);var V=sa(a,c,p,I);return-1<V?(c=a[V],h||(c.fa=!1)):(c=new hp(c,this.src,S,!!p,I),c.fa=h,a.push(c)),c};function na(a,c){var h=c.type;if(h in a.g){var p=a.g[h],I=Array.prototype.indexOf.call(p,c,void 0),S;(S=0<=I)&&Array.prototype.splice.call(p,I,1),S&&(mr(c),a.g[h].length==0&&(delete a.g[h],a.h--))}}function sa(a,c,h,p){for(var I=0;I<a.length;++I){var S=a[I];if(!S.da&&S.listener==c&&S.capture==!!h&&S.ha==p)return I}return-1}var ra="closure_lm_"+(1e6*Math.random()|0),ia={};function yl(a,c,h,p,I){if(Array.isArray(c)){for(var S=0;S<c.length;S++)yl(a,c[S],h,p,I);return null}return h=Tl(h),a&&a[pr]?a.K(c,h,d(p)?!!p.capture:!1,I):dp(a,c,h,!1,p,I)}function dp(a,c,h,p,I,S){if(!c)throw Error("Invalid event type");var V=d(I)?!!I.capture:!!I,re=oa(a);if(re||(a[ra]=re=new gr(a)),h=re.add(c,h,p,V,S),h.proxy)return h;if(p=fp(),h.proxy=p,p.src=a,p.listener=h,a.addEventListener)lp||(I=V),I===void 0&&(I=!1),a.addEventListener(c.toString(),p,I);else if(a.attachEvent)a.attachEvent(El(c.toString()),p);else if(a.addListener&&a.removeListener)a.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return h}function fp(){function a(h){return c.call(a.src,a.listener,h)}const c=pp;return a}function wl(a,c,h,p,I){if(Array.isArray(c))for(var S=0;S<c.length;S++)wl(a,c[S],h,p,I);else p=d(p)?!!p.capture:!!p,h=Tl(h),a&&a[pr]?(a=a.i,c=String(c).toString(),c in a.g&&(S=a.g[c],h=sa(S,h,p,I),-1<h&&(mr(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete a.g[c],a.h--)))):a&&(a=oa(a))&&(c=a.g[c.toString()],a=-1,c&&(a=sa(c,h,p,I)),(h=-1<a?c[a]:null)&&aa(h))}function aa(a){if(typeof a!="number"&&a&&!a.da){var c=a.src;if(c&&c[pr])na(c.i,a);else{var h=a.type,p=a.proxy;c.removeEventListener?c.removeEventListener(h,p,a.capture):c.detachEvent?c.detachEvent(El(h),p):c.addListener&&c.removeListener&&c.removeListener(p),(h=oa(c))?(na(h,a),h.h==0&&(h.src=null,c[ra]=null)):mr(a)}}}function El(a){return a in ia?ia[a]:ia[a]="on"+a}function pp(a,c){if(a.da)a=!0;else{c=new ps(c,this);var h=a.listener,p=a.ha||a.src;a.fa&&aa(a),a=h.call(p,c)}return a}function oa(a){return a=a[ra],a instanceof gr?a:null}var la="__closure_events_fn_"+(1e9*Math.random()>>>0);function Tl(a){return typeof a=="function"?a:(a[la]||(a[la]=function(c){return a.handleEvent(c)}),a[la])}function ke(){Vt.call(this),this.i=new gr(this),this.M=this,this.F=null}C(ke,Vt),ke.prototype[pr]=!0,ke.prototype.removeEventListener=function(a,c,h,p){wl(this,a,c,h,p)};function $e(a,c){var h,p=a.F;if(p)for(h=[];p;p=p.F)h.push(p);if(a=a.M,p=c.type||c,typeof c=="string")c=new Ce(c,a);else if(c instanceof Ce)c.target=c.target||a;else{var I=c;c=new Ce(p,a),E(c,I)}if(I=!0,h)for(var S=h.length-1;0<=S;S--){var V=c.g=h[S];I=_r(V,p,!0,c)&&I}if(V=c.g=a,I=_r(V,p,!0,c)&&I,I=_r(V,p,!1,c)&&I,h)for(S=0;S<h.length;S++)V=c.g=h[S],I=_r(V,p,!1,c)&&I}ke.prototype.N=function(){if(ke.aa.N.call(this),this.i){var a=this.i,c;for(c in a.g){for(var h=a.g[c],p=0;p<h.length;p++)mr(h[p]);delete a.g[c],a.h--}}this.F=null},ke.prototype.K=function(a,c,h,p){return this.i.add(String(a),c,!1,h,p)},ke.prototype.L=function(a,c,h,p){return this.i.add(String(a),c,!0,h,p)};function _r(a,c,h,p){if(c=a.i.g[String(c)],!c)return!0;c=c.concat();for(var I=!0,S=0;S<c.length;++S){var V=c[S];if(V&&!V.da&&V.capture==h){var re=V.listener,Ae=V.ha||V.src;V.fa&&na(a.i,V),I=re.call(Ae,p)!==!1&&I}}return I&&!p.defaultPrevented}function bl(a,c,h){if(typeof a=="function")h&&(a=_(a,h));else if(a&&typeof a.handleEvent=="function")a=_(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(c)?-1:l.setTimeout(a,c||0)}function Il(a){a.g=bl(()=>{a.g=null,a.i&&(a.i=!1,Il(a))},a.l);const c=a.h;a.h=null,a.m.apply(null,c)}class mp extends Vt{constructor(c,h){super(),this.m=c,this.l=h,this.h=null,this.i=!1,this.g=null}j(c){this.h=arguments,this.g?this.i=!0:Il(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ms(a){Vt.call(this),this.h=a,this.g={}}C(ms,Vt);var Al=[];function Sl(a){se(a.g,function(c,h){this.g.hasOwnProperty(h)&&aa(c)},a),a.g={}}ms.prototype.N=function(){ms.aa.N.call(this),Sl(this)},ms.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ca=l.JSON.stringify,gp=l.JSON.parse,_p=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function ua(){}ua.prototype.h=null;function Rl(a){return a.h||(a.h=a.i())}function Pl(){}var gs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ha(){Ce.call(this,"d")}C(ha,Ce);function da(){Ce.call(this,"c")}C(da,Ce);var rn={},Cl=null;function vr(){return Cl=Cl||new ke}rn.La="serverreachability";function kl(a){Ce.call(this,rn.La,a)}C(kl,Ce);function _s(a){const c=vr();$e(c,new kl(c))}rn.STAT_EVENT="statevent";function Dl(a,c){Ce.call(this,rn.STAT_EVENT,a),this.stat=c}C(Dl,Ce);function Fe(a){const c=vr();$e(c,new Dl(c,a))}rn.Ma="timingevent";function Nl(a,c){Ce.call(this,rn.Ma,a),this.size=c}C(Nl,Ce);function vs(a,c){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},c)}function ys(){this.g=!0}ys.prototype.xa=function(){this.g=!1};function vp(a,c,h,p,I,S){a.info(function(){if(a.g)if(S)for(var V="",re=S.split("&"),Ae=0;Ae<re.length;Ae++){var ee=re[Ae].split("=");if(1<ee.length){var De=ee[0];ee=ee[1];var Ne=De.split("_");V=2<=Ne.length&&Ne[1]=="type"?V+(De+"="+ee+"&"):V+(De+"=redacted&")}}else V=null;else V=S;return"XMLHTTP REQ ("+p+") [attempt "+I+"]: "+c+`
`+h+`
`+V})}function yp(a,c,h,p,I,S,V){a.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+I+"]: "+c+`
`+h+`
`+S+" "+V})}function Cn(a,c,h,p){a.info(function(){return"XMLHTTP TEXT ("+c+"): "+Ep(a,h)+(p?" "+p:"")})}function wp(a,c){a.info(function(){return"TIMEOUT: "+c})}ys.prototype.info=function(){};function Ep(a,c){if(!a.g)return c;if(!c)return null;try{var h=JSON.parse(c);if(h){for(a=0;a<h.length;a++)if(Array.isArray(h[a])){var p=h[a];if(!(2>p.length)){var I=p[1];if(Array.isArray(I)&&!(1>I.length)){var S=I[0];if(S!="noop"&&S!="stop"&&S!="close")for(var V=1;V<I.length;V++)I[V]=""}}}}return ca(h)}catch{return c}}var yr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Vl={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},fa;function wr(){}C(wr,ua),wr.prototype.g=function(){return new XMLHttpRequest},wr.prototype.i=function(){return{}},fa=new wr;function Mt(a,c,h,p){this.j=a,this.i=c,this.l=h,this.R=p||1,this.U=new ms(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Ml}function Ml(){this.i=null,this.g="",this.h=!1}var Ol={},pa={};function ma(a,c,h){a.L=1,a.v=Ir(mt(c)),a.m=h,a.P=!0,xl(a,null)}function xl(a,c){a.F=Date.now(),Er(a),a.A=mt(a.v);var h=a.A,p=a.R;Array.isArray(p)||(p=[String(p)]),Jl(h.i,"t",p),a.C=0,h=a.j.J,a.h=new Ml,a.g=pc(a.j,h?c:null,!a.m),0<a.O&&(a.M=new mp(_(a.Y,a,a.g),a.O)),c=a.U,h=a.g,p=a.ca;var I="readystatechange";Array.isArray(I)||(I&&(Al[0]=I.toString()),I=Al);for(var S=0;S<I.length;S++){var V=yl(h,I[S],p||c.handleEvent,!1,c.h||c);if(!V)break;c.g[V.key]=V}c=a.H?v(a.H):{},a.m?(a.u||(a.u="POST"),c["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,c)):(a.u="GET",a.g.ea(a.A,a.u,null,c)),_s(),vp(a.i,a.u,a.A,a.l,a.R,a.m)}Mt.prototype.ca=function(a){a=a.target;const c=this.M;c&&gt(a)==3?c.j():this.Y(a)},Mt.prototype.Y=function(a){try{if(a==this.g)e:{const Ne=gt(this.g);var c=this.g.Ba();const Nn=this.g.Z();if(!(3>Ne)&&(Ne!=3||this.g&&(this.h.h||this.g.oa()||sc(this.g)))){this.J||Ne!=4||c==7||(c==8||0>=Nn?_s(3):_s(2)),ga(this);var h=this.g.Z();this.X=h;t:if(Ll(this)){var p=sc(this.g);a="";var I=p.length,S=gt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){an(this),ws(this);var V="";break t}this.h.i=new l.TextDecoder}for(c=0;c<I;c++)this.h.h=!0,a+=this.h.i.decode(p[c],{stream:!(S&&c==I-1)});p.length=0,this.h.g+=a,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,yp(this.i,this.u,this.A,this.l,this.R,Ne,h),this.o){if(this.T&&!this.K){t:{if(this.g){var re,Ae=this.g;if((re=Ae.g?Ae.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!B(re)){var ee=re;break t}}ee=null}if(h=ee)Cn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,_a(this,h);else{this.o=!1,this.s=3,Fe(12),an(this),ws(this);break e}}if(this.P){h=!0;let Xe;for(;!this.J&&this.C<V.length;)if(Xe=Tp(this,V),Xe==pa){Ne==4&&(this.s=4,Fe(14),h=!1),Cn(this.i,this.l,null,"[Incomplete Response]");break}else if(Xe==Ol){this.s=4,Fe(15),Cn(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else Cn(this.i,this.l,Xe,null),_a(this,Xe);if(Ll(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ne!=4||V.length!=0||this.h.h||(this.s=1,Fe(16),h=!1),this.o=this.o&&h,!h)Cn(this.i,this.l,V,"[Invalid Chunked Response]"),an(this),ws(this);else if(0<V.length&&!this.W){this.W=!0;var De=this.j;De.g==this&&De.ba&&!De.M&&(De.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),ba(De),De.M=!0,Fe(11))}}else Cn(this.i,this.l,V,null),_a(this,V);Ne==4&&an(this),this.o&&!this.J&&(Ne==4?uc(this.j,this):(this.o=!1,Er(this)))}else Fp(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,Fe(12)):(this.s=0,Fe(13)),an(this),ws(this)}}}catch{}finally{}};function Ll(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Tp(a,c){var h=a.C,p=c.indexOf(`
`,h);return p==-1?pa:(h=Number(c.substring(h,p)),isNaN(h)?Ol:(p+=1,p+h>c.length?pa:(c=c.slice(p,p+h),a.C=p+h,c)))}Mt.prototype.cancel=function(){this.J=!0,an(this)};function Er(a){a.S=Date.now()+a.I,$l(a,a.I)}function $l(a,c){if(a.B!=null)throw Error("WatchDog timer not null");a.B=vs(_(a.ba,a),c)}function ga(a){a.B&&(l.clearTimeout(a.B),a.B=null)}Mt.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(wp(this.i,this.A),this.L!=2&&(_s(),Fe(17)),an(this),this.s=2,ws(this)):$l(this,this.S-a)};function ws(a){a.j.G==0||a.J||uc(a.j,a)}function an(a){ga(a);var c=a.M;c&&typeof c.ma=="function"&&c.ma(),a.M=null,Sl(a.U),a.g&&(c=a.g,a.g=null,c.abort(),c.ma())}function _a(a,c){try{var h=a.j;if(h.G!=0&&(h.g==a||va(h.h,a))){if(!a.K&&va(h.h,a)&&h.G==3){try{var p=h.Da.g.parse(c)}catch{p=null}if(Array.isArray(p)&&p.length==3){var I=p;if(I[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<a.F)kr(h),Pr(h);else break e;Ta(h),Fe(18)}}else h.za=I[1],0<h.za-h.T&&37500>I[2]&&h.F&&h.v==0&&!h.C&&(h.C=vs(_(h.Za,h),6e3));if(1>=jl(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else ln(h,11)}else if((a.K||h.g==a)&&kr(h),!B(c))for(I=h.Da.g.parse(c),c=0;c<I.length;c++){let ee=I[c];if(h.T=ee[0],ee=ee[1],h.G==2)if(ee[0]=="c"){h.K=ee[1],h.ia=ee[2];const De=ee[3];De!=null&&(h.la=De,h.j.info("VER="+h.la));const Ne=ee[4];Ne!=null&&(h.Aa=Ne,h.j.info("SVER="+h.Aa));const Nn=ee[5];Nn!=null&&typeof Nn=="number"&&0<Nn&&(p=1.5*Nn,h.L=p,h.j.info("backChannelRequestTimeoutMs_="+p)),p=h;const Xe=a.g;if(Xe){const Nr=Xe.g?Xe.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Nr){var S=p.h;S.g||Nr.indexOf("spdy")==-1&&Nr.indexOf("quic")==-1&&Nr.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(ya(S,S.h),S.h=null))}if(p.D){const Ia=Xe.g?Xe.g.getResponseHeader("X-HTTP-Session-Id"):null;Ia&&(p.ya=Ia,le(p.I,p.D,Ia))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-a.F,h.j.info("Handshake RTT: "+h.R+"ms")),p=h;var V=a;if(p.qa=fc(p,p.J?p.ia:null,p.W),V.K){zl(p.h,V);var re=V,Ae=p.L;Ae&&(re.I=Ae),re.B&&(ga(re),Er(re)),p.g=V}else lc(p);0<h.i.length&&Cr(h)}else ee[0]!="stop"&&ee[0]!="close"||ln(h,7);else h.G==3&&(ee[0]=="stop"||ee[0]=="close"?ee[0]=="stop"?ln(h,7):Ea(h):ee[0]!="noop"&&h.l&&h.l.ta(ee),h.v=0)}}_s(4)}catch{}}var bp=class{constructor(a,c){this.g=a,this.map=c}};function Fl(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Ul(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function jl(a){return a.h?1:a.g?a.g.size:0}function va(a,c){return a.h?a.h==c:a.g?a.g.has(c):!1}function ya(a,c){a.g?a.g.add(c):a.h=c}function zl(a,c){a.h&&a.h==c?a.h=null:a.g&&a.g.has(c)&&a.g.delete(c)}Fl.prototype.cancel=function(){if(this.i=ql(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function ql(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let c=a.i;for(const h of a.g.values())c=c.concat(h.D);return c}return x(a.i)}function Ip(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var c=[],h=a.length,p=0;p<h;p++)c.push(a[p]);return c}c=[],h=0;for(p in a)c[h++]=a[p];return c}function Ap(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var c=[];a=a.length;for(var h=0;h<a;h++)c.push(h);return c}c=[],h=0;for(const p in a)c[h++]=p;return c}}}function Bl(a,c){if(a.forEach&&typeof a.forEach=="function")a.forEach(c,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,c,void 0);else for(var h=Ap(a),p=Ip(a),I=p.length,S=0;S<I;S++)c.call(void 0,p[S],h&&h[S],a)}var Hl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sp(a,c){if(a){a=a.split("&");for(var h=0;h<a.length;h++){var p=a[h].indexOf("="),I=null;if(0<=p){var S=a[h].substring(0,p);I=a[h].substring(p+1)}else S=a[h];c(S,I?decodeURIComponent(I.replace(/\+/g," ")):"")}}}function on(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof on){this.h=a.h,Tr(this,a.j),this.o=a.o,this.g=a.g,br(this,a.s),this.l=a.l;var c=a.i,h=new bs;h.i=c.i,c.g&&(h.g=new Map(c.g),h.h=c.h),Wl(this,h),this.m=a.m}else a&&(c=String(a).match(Hl))?(this.h=!1,Tr(this,c[1]||"",!0),this.o=Es(c[2]||""),this.g=Es(c[3]||"",!0),br(this,c[4]),this.l=Es(c[5]||"",!0),Wl(this,c[6]||"",!0),this.m=Es(c[7]||"")):(this.h=!1,this.i=new bs(null,this.h))}on.prototype.toString=function(){var a=[],c=this.j;c&&a.push(Ts(c,Gl,!0),":");var h=this.g;return(h||c=="file")&&(a.push("//"),(c=this.o)&&a.push(Ts(c,Gl,!0),"@"),a.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&a.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&a.push("/"),a.push(Ts(h,h.charAt(0)=="/"?Cp:Pp,!0))),(h=this.i.toString())&&a.push("?",h),(h=this.m)&&a.push("#",Ts(h,Dp)),a.join("")};function mt(a){return new on(a)}function Tr(a,c,h){a.j=h?Es(c,!0):c,a.j&&(a.j=a.j.replace(/:$/,""))}function br(a,c){if(c){if(c=Number(c),isNaN(c)||0>c)throw Error("Bad port number "+c);a.s=c}else a.s=null}function Wl(a,c,h){c instanceof bs?(a.i=c,Np(a.i,a.h)):(h||(c=Ts(c,kp)),a.i=new bs(c,a.h))}function le(a,c,h){a.i.set(c,h)}function Ir(a){return le(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Es(a,c){return a?c?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Ts(a,c,h){return typeof a=="string"?(a=encodeURI(a).replace(c,Rp),h&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Rp(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Gl=/[#\/\?@]/g,Pp=/[#\?:]/g,Cp=/[#\?]/g,kp=/[#\?@]/g,Dp=/#/g;function bs(a,c){this.h=this.g=null,this.i=a||null,this.j=!!c}function Ot(a){a.g||(a.g=new Map,a.h=0,a.i&&Sp(a.i,function(c,h){a.add(decodeURIComponent(c.replace(/\+/g," ")),h)}))}n=bs.prototype,n.add=function(a,c){Ot(this),this.i=null,a=kn(this,a);var h=this.g.get(a);return h||this.g.set(a,h=[]),h.push(c),this.h+=1,this};function Kl(a,c){Ot(a),c=kn(a,c),a.g.has(c)&&(a.i=null,a.h-=a.g.get(c).length,a.g.delete(c))}function Ql(a,c){return Ot(a),c=kn(a,c),a.g.has(c)}n.forEach=function(a,c){Ot(this),this.g.forEach(function(h,p){h.forEach(function(I){a.call(c,I,p,this)},this)},this)},n.na=function(){Ot(this);const a=Array.from(this.g.values()),c=Array.from(this.g.keys()),h=[];for(let p=0;p<c.length;p++){const I=a[p];for(let S=0;S<I.length;S++)h.push(c[p])}return h},n.V=function(a){Ot(this);let c=[];if(typeof a=="string")Ql(this,a)&&(c=c.concat(this.g.get(kn(this,a))));else{a=Array.from(this.g.values());for(let h=0;h<a.length;h++)c=c.concat(a[h])}return c},n.set=function(a,c){return Ot(this),this.i=null,a=kn(this,a),Ql(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[c]),this.h+=1,this},n.get=function(a,c){return a?(a=this.V(a),0<a.length?String(a[0]):c):c};function Jl(a,c,h){Kl(a,c),0<h.length&&(a.i=null,a.g.set(kn(a,c),x(h)),a.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],c=Array.from(this.g.keys());for(var h=0;h<c.length;h++){var p=c[h];const S=encodeURIComponent(String(p)),V=this.V(p);for(p=0;p<V.length;p++){var I=S;V[p]!==""&&(I+="="+encodeURIComponent(String(V[p]))),a.push(I)}}return this.i=a.join("&")};function kn(a,c){return c=String(c),a.j&&(c=c.toLowerCase()),c}function Np(a,c){c&&!a.j&&(Ot(a),a.i=null,a.g.forEach(function(h,p){var I=p.toLowerCase();p!=I&&(Kl(this,p),Jl(this,I,h))},a)),a.j=c}function Vp(a,c){const h=new ys;if(l.Image){const p=new Image;p.onload=R(xt,h,"TestLoadImage: loaded",!0,c,p),p.onerror=R(xt,h,"TestLoadImage: error",!1,c,p),p.onabort=R(xt,h,"TestLoadImage: abort",!1,c,p),p.ontimeout=R(xt,h,"TestLoadImage: timeout",!1,c,p),l.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=a}else c(!1)}function Mp(a,c){const h=new ys,p=new AbortController,I=setTimeout(()=>{p.abort(),xt(h,"TestPingServer: timeout",!1,c)},1e4);fetch(a,{signal:p.signal}).then(S=>{clearTimeout(I),S.ok?xt(h,"TestPingServer: ok",!0,c):xt(h,"TestPingServer: server error",!1,c)}).catch(()=>{clearTimeout(I),xt(h,"TestPingServer: error",!1,c)})}function xt(a,c,h,p,I){try{I&&(I.onload=null,I.onerror=null,I.onabort=null,I.ontimeout=null),p(h)}catch{}}function Op(){this.g=new _p}function xp(a,c,h){const p=h||"";try{Bl(a,function(I,S){let V=I;d(I)&&(V=ca(I)),c.push(p+S+"="+encodeURIComponent(V))})}catch(I){throw c.push(p+"type="+encodeURIComponent("_badmap")),I}}function Ar(a){this.l=a.Ub||null,this.j=a.eb||!1}C(Ar,ua),Ar.prototype.g=function(){return new Sr(this.l,this.j)},Ar.prototype.i=(function(a){return function(){return a}})({});function Sr(a,c){ke.call(this),this.D=a,this.o=c,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}C(Sr,ke),n=Sr.prototype,n.open=function(a,c){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=c,this.readyState=1,As(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const c={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(c.body=a),(this.D||l).fetch(new Request(this.A,c)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Is(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,As(this)),this.g&&(this.readyState=3,As(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Yl(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Yl(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var c=a.value?a.value:new Uint8Array(0);(c=this.v.decode(c,{stream:!a.done}))&&(this.response=this.responseText+=c)}a.done?Is(this):As(this),this.readyState==3&&Yl(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Is(this))},n.Qa=function(a){this.g&&(this.response=a,Is(this))},n.ga=function(){this.g&&Is(this)};function Is(a){a.readyState=4,a.l=null,a.j=null,a.v=null,As(a)}n.setRequestHeader=function(a,c){this.u.append(a,c)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],c=this.h.entries();for(var h=c.next();!h.done;)h=h.value,a.push(h[0]+": "+h[1]),h=c.next();return a.join(`\r
`)};function As(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Sr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Xl(a){let c="";return se(a,function(h,p){c+=p,c+=":",c+=h,c+=`\r
`}),c}function wa(a,c,h){e:{for(p in h){var p=!1;break e}p=!0}p||(h=Xl(h),typeof a=="string"?h!=null&&encodeURIComponent(String(h)):le(a,c,h))}function de(a){ke.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}C(de,ke);var Lp=/^https?$/i,$p=["POST","PUT"];n=de.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,c,h,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);c=c?c.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():fa.g(),this.v=this.o?Rl(this.o):Rl(fa),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(c,String(a),!0),this.B=!1}catch(S){Zl(this,S);return}if(a=h||"",h=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var I in p)h.set(I,p[I]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(const S of p.keys())h.set(S,p.get(S));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),I=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call($p,c,void 0))||p||I||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[S,V]of h)this.g.setRequestHeader(S,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{nc(this),this.u=!0,this.g.send(a),this.u=!1}catch(S){Zl(this,S)}};function Zl(a,c){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=c,a.m=5,ec(a),Rr(a)}function ec(a){a.A||(a.A=!0,$e(a,"complete"),$e(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,$e(this,"complete"),$e(this,"abort"),Rr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Rr(this,!0)),de.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?tc(this):this.bb())},n.bb=function(){tc(this)};function tc(a){if(a.h&&typeof o<"u"&&(!a.v[1]||gt(a)!=4||a.Z()!=2)){if(a.u&&gt(a)==4)bl(a.Ea,0,a);else if($e(a,"readystatechange"),gt(a)==4){a.h=!1;try{const V=a.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var c=!0;break e;default:c=!1}var h;if(!(h=c)){var p;if(p=V===0){var I=String(a.D).match(Hl)[1]||null;!I&&l.self&&l.self.location&&(I=l.self.location.protocol.slice(0,-1)),p=!Lp.test(I?I.toLowerCase():"")}h=p}if(h)$e(a,"complete"),$e(a,"success");else{a.m=6;try{var S=2<gt(a)?a.g.statusText:""}catch{S=""}a.l=S+" ["+a.Z()+"]",ec(a)}}finally{Rr(a)}}}}function Rr(a,c){if(a.g){nc(a);const h=a.g,p=a.v[0]?()=>{}:null;a.g=null,a.v=null,c||$e(a,"ready");try{h.onreadystatechange=p}catch{}}}function nc(a){a.I&&(l.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function gt(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<gt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var c=this.g.responseText;return a&&c.indexOf(a)==0&&(c=c.substring(a.length)),gp(c)}};function sc(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Fp(a){const c={};a=(a.g&&2<=gt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<a.length;p++){if(B(a[p]))continue;var h=b(a[p]);const I=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();const S=c[I]||[];c[I]=S,S.push(h)}T(c,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ss(a,c,h){return h&&h.internalChannelParams&&h.internalChannelParams[a]||c}function rc(a){this.Aa=0,this.i=[],this.j=new ys,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ss("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ss("baseRetryDelayMs",5e3,a),this.cb=Ss("retryDelaySeedMs",1e4,a),this.Wa=Ss("forwardChannelMaxRetries",2,a),this.wa=Ss("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Fl(a&&a.concurrentRequestLimit),this.Da=new Op,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=rc.prototype,n.la=8,n.G=1,n.connect=function(a,c,h,p){Fe(0),this.W=a,this.H=c||{},h&&p!==void 0&&(this.H.OSID=h,this.H.OAID=p),this.F=this.X,this.I=fc(this,null,this.W),Cr(this)};function Ea(a){if(ic(a),a.G==3){var c=a.U++,h=mt(a.I);if(le(h,"SID",a.K),le(h,"RID",c),le(h,"TYPE","terminate"),Rs(a,h),c=new Mt(a,a.j,c),c.L=2,c.v=Ir(mt(h)),h=!1,l.navigator&&l.navigator.sendBeacon)try{h=l.navigator.sendBeacon(c.v.toString(),"")}catch{}!h&&l.Image&&(new Image().src=c.v,h=!0),h||(c.g=pc(c.j,null),c.g.ea(c.v)),c.F=Date.now(),Er(c)}dc(a)}function Pr(a){a.g&&(ba(a),a.g.cancel(),a.g=null)}function ic(a){Pr(a),a.u&&(l.clearTimeout(a.u),a.u=null),kr(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function Cr(a){if(!Ul(a.h)&&!a.s){a.s=!0;var c=a.Ga;ds||vl(),fs||(ds(),fs=!0),ta.add(c,a),a.B=0}}function Up(a,c){return jl(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=c.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=vs(_(a.Ga,a,c),hc(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const I=new Mt(this,this.j,a);let S=this.o;if(this.S&&(S?(S=v(S),E(S,this.S)):S=this.S),this.m!==null||this.O||(I.H=S,S=null),this.P)e:{for(var c=0,h=0;h<this.i.length;h++){t:{var p=this.i[h];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(c+=p,4096<c){c=h;break e}if(c===4096||h===this.i.length-1){c=h+1;break e}}c=1e3}else c=1e3;c=oc(this,I,c),h=mt(this.I),le(h,"RID",a),le(h,"CVER",22),this.D&&le(h,"X-HTTP-Session-Id",this.D),Rs(this,h),S&&(this.O?c="headers="+encodeURIComponent(String(Xl(S)))+"&"+c:this.m&&wa(h,this.m,S)),ya(this.h,I),this.Ua&&le(h,"TYPE","init"),this.P?(le(h,"$req",c),le(h,"SID","null"),I.T=!0,ma(I,h,null)):ma(I,h,c),this.G=2}}else this.G==3&&(a?ac(this,a):this.i.length==0||Ul(this.h)||ac(this))};function ac(a,c){var h;c?h=c.l:h=a.U++;const p=mt(a.I);le(p,"SID",a.K),le(p,"RID",h),le(p,"AID",a.T),Rs(a,p),a.m&&a.o&&wa(p,a.m,a.o),h=new Mt(a,a.j,h,a.B+1),a.m===null&&(h.H=a.o),c&&(a.i=c.D.concat(a.i)),c=oc(a,h,1e3),h.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),ya(a.h,h),ma(h,p,c)}function Rs(a,c){a.H&&se(a.H,function(h,p){le(c,p,h)}),a.l&&Bl({},function(h,p){le(c,p,h)})}function oc(a,c,h){h=Math.min(a.i.length,h);var p=a.l?_(a.l.Na,a.l,a):null;e:{var I=a.i;let S=-1;for(;;){const V=["count="+h];S==-1?0<h?(S=I[0].g,V.push("ofs="+S)):S=0:V.push("ofs="+S);let re=!0;for(let Ae=0;Ae<h;Ae++){let ee=I[Ae].g;const De=I[Ae].map;if(ee-=S,0>ee)S=Math.max(0,I[Ae].g-100),re=!1;else try{xp(De,V,"req"+ee+"_")}catch{p&&p(De)}}if(re){p=V.join("&");break e}}}return a=a.i.splice(0,h),c.D=a,p}function lc(a){if(!a.g&&!a.u){a.Y=1;var c=a.Fa;ds||vl(),fs||(ds(),fs=!0),ta.add(c,a),a.v=0}}function Ta(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=vs(_(a.Fa,a),hc(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,cc(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=vs(_(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Fe(10),Pr(this),cc(this))};function ba(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function cc(a){a.g=new Mt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var c=mt(a.qa);le(c,"RID","rpc"),le(c,"SID",a.K),le(c,"AID",a.T),le(c,"CI",a.F?"0":"1"),!a.F&&a.ja&&le(c,"TO",a.ja),le(c,"TYPE","xmlhttp"),Rs(a,c),a.m&&a.o&&wa(c,a.m,a.o),a.L&&(a.g.I=a.L);var h=a.g;a=a.ia,h.L=1,h.v=Ir(mt(c)),h.m=null,h.P=!0,xl(h,a)}n.Za=function(){this.C!=null&&(this.C=null,Pr(this),Ta(this),Fe(19))};function kr(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function uc(a,c){var h=null;if(a.g==c){kr(a),ba(a),a.g=null;var p=2}else if(va(a.h,c))h=c.D,zl(a.h,c),p=1;else return;if(a.G!=0){if(c.o)if(p==1){h=c.m?c.m.length:0,c=Date.now()-c.F;var I=a.B;p=vr(),$e(p,new Nl(p,h)),Cr(a)}else lc(a);else if(I=c.s,I==3||I==0&&0<c.X||!(p==1&&Up(a,c)||p==2&&Ta(a)))switch(h&&0<h.length&&(c=a.h,c.i=c.i.concat(h)),I){case 1:ln(a,5);break;case 4:ln(a,10);break;case 3:ln(a,6);break;default:ln(a,2)}}}function hc(a,c){let h=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(h*=2),h*c}function ln(a,c){if(a.j.info("Error code "+c),c==2){var h=_(a.fb,a),p=a.Xa;const I=!p;p=new on(p||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||Tr(p,"https"),Ir(p),I?Vp(p.toString(),h):Mp(p.toString(),h)}else Fe(2);a.G=0,a.l&&a.l.sa(c),dc(a),ic(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Fe(2)):(this.j.info("Failed to ping google.com"),Fe(1))};function dc(a){if(a.G=0,a.ka=[],a.l){const c=ql(a.h);(c.length!=0||a.i.length!=0)&&(N(a.ka,c),N(a.ka,a.i),a.h.i.length=0,x(a.i),a.i.length=0),a.l.ra()}}function fc(a,c,h){var p=h instanceof on?mt(h):new on(h);if(p.g!="")c&&(p.g=c+"."+p.g),br(p,p.s);else{var I=l.location;p=I.protocol,c=c?c+"."+I.hostname:I.hostname,I=+I.port;var S=new on(null);p&&Tr(S,p),c&&(S.g=c),I&&br(S,I),h&&(S.l=h),p=S}return h=a.D,c=a.ya,h&&c&&le(p,h,c),le(p,"VER",a.la),Rs(a,p),p}function pc(a,c,h){if(c&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return c=a.Ca&&!a.pa?new de(new Ar({eb:h})):new de(a.pa),c.Ha(a.J),c}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function mc(){}n=mc.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Dr(){}Dr.prototype.g=function(a,c){return new We(a,c)};function We(a,c){ke.call(this),this.g=new rc(c),this.l=a,this.h=c&&c.messageUrlParams||null,a=c&&c.messageHeaders||null,c&&c.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=c&&c.initMessageHeaders||null,c&&c.messageContentType&&(a?a["X-WebChannel-Content-Type"]=c.messageContentType:a={"X-WebChannel-Content-Type":c.messageContentType}),c&&c.va&&(a?a["X-WebChannel-Client-Profile"]=c.va:a={"X-WebChannel-Client-Profile":c.va}),this.g.S=a,(a=c&&c.Sb)&&!B(a)&&(this.g.m=a),this.v=c&&c.supportsCrossDomainXhr||!1,this.u=c&&c.sendRawJson||!1,(c=c&&c.httpSessionIdParam)&&!B(c)&&(this.g.D=c,a=this.h,a!==null&&c in a&&(a=this.h,c in a&&delete a[c])),this.j=new Dn(this)}C(We,ke),We.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},We.prototype.close=function(){Ea(this.g)},We.prototype.o=function(a){var c=this.g;if(typeof a=="string"){var h={};h.__data__=a,a=h}else this.u&&(h={},h.__data__=ca(a),a=h);c.i.push(new bp(c.Ya++,a)),c.G==3&&Cr(c)},We.prototype.N=function(){this.g.l=null,delete this.j,Ea(this.g),delete this.g,We.aa.N.call(this)};function gc(a){ha.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var c=a.__sm__;if(c){e:{for(const h in c){a=h;break e}a=void 0}(this.i=a)&&(a=this.i,c=c!==null&&a in c?c[a]:void 0),this.data=c}else this.data=a}C(gc,ha);function _c(){da.call(this),this.status=1}C(_c,da);function Dn(a){this.g=a}C(Dn,mc),Dn.prototype.ua=function(){$e(this.g,"a")},Dn.prototype.ta=function(a){$e(this.g,new gc(a))},Dn.prototype.sa=function(a){$e(this.g,new _c)},Dn.prototype.ra=function(){$e(this.g,"b")},Dr.prototype.createWebChannel=Dr.prototype.g,We.prototype.send=We.prototype.o,We.prototype.open=We.prototype.m,We.prototype.close=We.prototype.close,nd=function(){return new Dr},td=function(){return vr()},ed=rn,Ka={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},yr.NO_ERROR=0,yr.TIMEOUT=8,yr.HTTP_ERROR=6,Hr=yr,Vl.COMPLETE="complete",Zh=Vl,Pl.EventType=gs,gs.OPEN="a",gs.CLOSE="b",gs.ERROR="c",gs.MESSAGE="d",ke.prototype.listen=ke.prototype.K,ks=Pl,de.prototype.listenOnce=de.prototype.L,de.prototype.getLastError=de.prototype.Ka,de.prototype.getLastErrorCode=de.prototype.Ba,de.prototype.getStatus=de.prototype.Z,de.prototype.getResponseJson=de.prototype.Oa,de.prototype.getResponseText=de.prototype.oa,de.prototype.send=de.prototype.ea,de.prototype.setWithCredentials=de.prototype.Ha,Xh=de}).apply(typeof Mr<"u"?Mr:typeof self<"u"?self:typeof window<"u"?window:{});const Qc="@firebase/firestore",Jc="4.8.0";/**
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
 */class Me{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Me.UNAUTHENTICATED=new Me(null),Me.GOOGLE_CREDENTIALS=new Me("google-credentials-uid"),Me.FIRST_PARTY=new Me("first-party-uid"),Me.MOCK_USER=new Me("mock-user");/**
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
 */let ns="11.10.0";/**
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
 */const vn=new po("@firebase/firestore");function On(){return vn.logLevel}function L(n,...e){if(vn.logLevel<=J.DEBUG){const t=e.map(Po);vn.debug(`Firestore (${ns}): ${n}`,...t)}}function St(n,...e){if(vn.logLevel<=J.ERROR){const t=e.map(Po);vn.error(`Firestore (${ns}): ${n}`,...t)}}function Kt(n,...e){if(vn.logLevel<=J.WARN){const t=e.map(Po);vn.warn(`Firestore (${ns}): ${n}`,...t)}}function Po(n){if(typeof n=="string")return n;try{/**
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
 */function q(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,sd(n,s,t)}function sd(n,e,t){let s=`FIRESTORE (${ns}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw St(s),new Error(s)}function te(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||sd(e,r,s)}function K(n,e){return n}/**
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
 */const P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class O extends Pt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Et{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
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
 */class rd{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Gv{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Me.UNAUTHENTICATED)))}shutdown(){}}class Kv{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class Qv{constructor(e){this.t=e,this.currentUser=Me.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){te(this.o===void 0,42304);let s=this.i;const r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve();let i=new Et;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Et,e.enqueueRetryable((()=>r(this.currentUser)))};const o=()=>{const u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},l=u=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((u=>l(u))),setTimeout((()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Et)}}),0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(te(typeof s.accessToken=="string",31837,{l:s}),new rd(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return te(e===null||typeof e=="string",2055,{h:e}),new Me(e)}}class Jv{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Me.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Yv{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Jv(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Me.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class Yc{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Xv{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ue(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){te(this.o===void 0,3512);const s=i=>{i.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,L("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};const r=i=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?r(i):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Yc(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(te(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Yc(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function Zv(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}/**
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
 */function id(){return new TextEncoder}/**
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
 */class Co{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let s="";for(;s.length<20;){const r=Zv(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}}function Q(n,e){return n<e?-1:n>e?1:0}function Qa(n,e){let t=0;for(;t<n.length&&t<e.length;){const s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return Q(s,r);{const i=id(),o=ey(i.encode(Xc(n,t)),i.encode(Xc(e,t)));return o!==0?o:Q(s,r)}}t+=s>65535?2:1}return Q(n.length,e.length)}function Xc(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function ey(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Q(n[t],e[t]);return Q(n.length,e.length)}function Hn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}/**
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
 */const Zc="__name__";class it{constructor(e,t,s){t===void 0?t=0:t>e.length&&q(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&q(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return it.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof it?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const s=Math.min(e.length,t.length);for(let r=0;r<s;r++){const i=it.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return Q(e.length,t.length)}static compareSegments(e,t){const s=it.isNumericId(e),r=it.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?it.extractNumericId(e).compare(it.extractNumericId(t)):Qa(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Wt.fromString(e.substring(4,e.length-2))}}class ie extends it{construct(e,t,s){return new ie(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const s of e){if(s.indexOf("//")>=0)throw new O(P.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new ie(t)}static emptyPath(){return new ie([])}}const ty=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Re extends it{construct(e,t,s){return new Re(e,t,s)}static isValidIdentifier(e){return ty.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Re.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Zc}static keyField(){return new Re([Zc])}static fromServerFormat(e){const t=[];let s="",r=0;const i=()=>{if(s.length===0)throw new O(P.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""};let o=!1;for(;r<e.length;){const l=e[r];if(l==="\\"){if(r+1===e.length)throw new O(P.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new O(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else l==="`"?(o=!o,r++):l!=="."||o?(s+=l,r++):(i(),r++)}if(i(),o)throw new O(P.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Re(t)}static emptyPath(){return new Re([])}}/**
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
 */class U{constructor(e){this.path=e}static fromPath(e){return new U(ie.fromString(e))}static fromName(e){return new U(ie.fromString(e).popFirst(5))}static empty(){return new U(ie.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ie.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ie.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new U(new ie(e.slice()))}}/**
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
 */function ad(n,e,t){if(!t)throw new O(P.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function ny(n,e,t,s){if(e===!0&&s===!0)throw new O(P.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function eu(n){if(!U.isDocumentKey(n))throw new O(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function tu(n){if(U.isDocumentKey(n))throw new O(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function od(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Pi(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":q(12329,{type:typeof n})}function nt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new O(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Pi(n);throw new O(P.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function sy(n,e){if(e<=0)throw new O(P.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}/**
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
 */function Ee(n,e){const t={typeString:n};return e&&(t.value=e),t}function or(n,e){if(!od(n))throw new O(P.INVALID_ARGUMENT,"JSON must be an object");let t;for(const s in e)if(e[s]){const r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}const o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new O(P.INVALID_ARGUMENT,t);return!0}/**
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
 */const nu=-62135596800,su=1e6;class ce{static now(){return ce.fromMillis(Date.now())}static fromDate(e){return ce.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*su);return new ce(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new O(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new O(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<nu)throw new O(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new O(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/su}_compareTo(e){return this.seconds===e.seconds?Q(this.nanoseconds,e.nanoseconds):Q(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ce._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(or(e,ce._jsonSchema))return new ce(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-nu;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ce._jsonSchemaVersion="firestore/timestamp/1.0",ce._jsonSchema={type:Ee("string",ce._jsonSchemaVersion),seconds:Ee("number"),nanoseconds:Ee("number")};/**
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
 */class G{static fromTimestamp(e){return new G(e)}static min(){return new G(new ce(0,0))}static max(){return new G(new ce(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ws=-1;function ry(n,e){const t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=G.fromTimestamp(s===1e9?new ce(t+1,0):new ce(t,s));return new Qt(r,U.empty(),e)}function iy(n){return new Qt(n.readTime,n.key,Ws)}class Qt{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new Qt(G.min(),U.empty(),Ws)}static max(){return new Qt(G.max(),U.empty(),Ws)}}function ay(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(n.documentKey,e.documentKey),t!==0?t:Q(n.largestBatchId,e.largestBatchId))}/**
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
 */const oy="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class ly{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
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
 */async function ss(n){if(n.code!==P.FAILED_PRECONDITION||n.message!==oy)throw n;L("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class k{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&q(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new k(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof k?t:k.resolve(t)}catch(t){return k.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):k.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):k.reject(t)}static resolve(e){return new k(((t,s)=>{t(e)}))}static reject(e){return new k(((t,s)=>{s(e)}))}static waitFor(e){return new k(((t,s)=>{let r=0,i=0,o=!1;e.forEach((l=>{++r,l.next((()=>{++i,o&&i===r&&t()}),(u=>s(u)))})),o=!0,i===r&&t()}))}static or(e){let t=k.resolve(!1);for(const s of e)t=t.next((r=>r?k.resolve(r):s()));return t}static forEach(e,t){const s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new k(((s,r)=>{const i=e.length,o=new Array(i);let l=0;for(let u=0;u<i;u++){const d=u;t(e[d]).next((f=>{o[d]=f,++l,l===i&&s(o)}),(f=>r(f)))}}))}static doWhile(e,t){return new k(((s,r)=>{const i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}}function cy(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function rs(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Ci{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}Ci.ue=-1;/**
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
 */const ko=-1;function ki(n){return n==null}function ai(n){return n===0&&1/n==-1/0}function uy(n){return typeof n=="number"&&Number.isInteger(n)&&!ai(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */const ld="";function hy(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=ru(e)),e=dy(n.get(t),e);return ru(e)}function dy(n,e){let t=e;const s=n.length;for(let r=0;r<s;r++){const i=n.charAt(r);switch(i){case"\0":t+="";break;case ld:t+="";break;default:t+=i}}return t}function ru(n){return n+ld+""}/**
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
 */function iu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function nn(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function cd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class he{constructor(e,t){this.comparator=e,this.root=t||Se.EMPTY}insert(e,t){return new he(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Se.BLACK,null,null))}remove(e){return new he(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Se.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){const r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){const e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Or(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Or(this.root,e,this.comparator,!1)}getReverseIterator(){return new Or(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Or(this.root,e,this.comparator,!0)}}class Or{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Se{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??Se.RED,this.left=r??Se.EMPTY,this.right=i??Se.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new Se(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this;const i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return Se.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return Se.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Se.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Se.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw q(43730,{key:this.key,value:this.value});if(this.right.isRed())throw q(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw q(27949);return e+(this.isRed()?0:1)}}Se.EMPTY=null,Se.RED=!0,Se.BLACK=!1;Se.EMPTY=new class{constructor(){this.size=0}get key(){throw q(57766)}get value(){throw q(16141)}get color(){throw q(16727)}get left(){throw q(29726)}get right(){throw q(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new Se(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class be{constructor(e){this.comparator=e,this.data=new he(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){const s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){const r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new au(this.data.getIterator())}getIteratorFrom(e){return new au(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof be)||this.size!==e.size)return!1;const t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new be(this.comparator);return t.data=e,t}}class au{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Ke{constructor(e){this.fields=e,e.sort(Re.comparator)}static empty(){return new Ke([])}unionWith(e){let t=new be(Re.comparator);for(const s of this.fields)t=t.add(s);for(const s of e)t=t.add(s);return new Ke(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Hn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}}/**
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
 */class ud extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Pe{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new ud("Invalid base64 string: "+i):i}})(e);return new Pe(t)}static fromUint8Array(e){const t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new Pe(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Q(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Pe.EMPTY_BYTE_STRING=new Pe("");const fy=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Jt(n){if(te(!!n,39018),typeof n=="string"){let e=0;const t=fy.exec(n);if(te(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}const s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:pe(n.seconds),nanos:pe(n.nanos)}}function pe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Yt(n){return typeof n=="string"?Pe.fromBase64String(n):Pe.fromUint8Array(n)}/**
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
 */const hd="server_timestamp",dd="__type__",fd="__previous_value__",pd="__local_write_time__";function Do(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[dd])===null||t===void 0?void 0:t.stringValue)===hd}function Di(n){const e=n.mapValue.fields[fd];return Do(e)?Di(e):e}function Gs(n){const e=Jt(n.mapValue.fields[pd].timestampValue);return new ce(e.seconds,e.nanos)}/**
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
 */class py{constructor(e,t,s,r,i,o,l,u,d,f){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}}const oi="(default)";class Ks{constructor(e,t){this.projectId=e,this.database=t||oi}static empty(){return new Ks("","")}get isDefaultDatabase(){return this.database===oi}isEqual(e){return e instanceof Ks&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const md="__type__",my="__max__",xr={mapValue:{}},gd="__vector__",li="value";function Xt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Do(n)?4:_y(n)?9007199254740991:gy(n)?10:11:q(28295,{value:n})}function ft(n,e){if(n===e)return!0;const t=Xt(n);if(t!==Xt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Gs(n).isEqual(Gs(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;const o=Jt(r.timestampValue),l=Jt(i.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return Yt(r.bytesValue).isEqual(Yt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return pe(r.geoPointValue.latitude)===pe(i.geoPointValue.latitude)&&pe(r.geoPointValue.longitude)===pe(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return pe(r.integerValue)===pe(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){const o=pe(r.doubleValue),l=pe(i.doubleValue);return o===l?ai(o)===ai(l):isNaN(o)&&isNaN(l)}return!1})(n,e);case 9:return Hn(n.arrayValue.values||[],e.arrayValue.values||[],ft);case 10:case 11:return(function(r,i){const o=r.mapValue.fields||{},l=i.mapValue.fields||{};if(iu(o)!==iu(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!ft(o[u],l[u])))return!1;return!0})(n,e);default:return q(52216,{left:n})}}function Qs(n,e){return(n.values||[]).find((t=>ft(t,e)))!==void 0}function Wn(n,e){if(n===e)return 0;const t=Xt(n),s=Xt(e);if(t!==s)return Q(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return Q(n.booleanValue,e.booleanValue);case 2:return(function(i,o){const l=pe(i.integerValue||i.doubleValue),u=pe(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1})(n,e);case 3:return ou(n.timestampValue,e.timestampValue);case 4:return ou(Gs(n),Gs(e));case 5:return Qa(n.stringValue,e.stringValue);case 6:return(function(i,o){const l=Yt(i),u=Yt(o);return l.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){const l=i.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const f=Q(l[d],u[d]);if(f!==0)return f}return Q(l.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){const l=Q(pe(i.latitude),pe(o.latitude));return l!==0?l:Q(pe(i.longitude),pe(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return lu(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var l,u,d,f;const g=i.fields||{},_=o.fields||{},R=(l=g[li])===null||l===void 0?void 0:l.arrayValue,C=(u=_[li])===null||u===void 0?void 0:u.arrayValue,x=Q(((d=R==null?void 0:R.values)===null||d===void 0?void 0:d.length)||0,((f=C==null?void 0:C.values)===null||f===void 0?void 0:f.length)||0);return x!==0?x:lu(R,C)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===xr.mapValue&&o===xr.mapValue)return 0;if(i===xr.mapValue)return 1;if(o===xr.mapValue)return-1;const l=i.fields||{},u=Object.keys(l),d=o.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let g=0;g<u.length&&g<f.length;++g){const _=Qa(u[g],f[g]);if(_!==0)return _;const R=Wn(l[u[g]],d[f[g]]);if(R!==0)return R}return Q(u.length,f.length)})(n.mapValue,e.mapValue);default:throw q(23264,{le:t})}}function ou(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Q(n,e);const t=Jt(n),s=Jt(e),r=Q(t.seconds,s.seconds);return r!==0?r:Q(t.nanos,s.nanos)}function lu(n,e){const t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){const i=Wn(t[r],s[r]);if(i)return i}return Q(t.length,s.length)}function Gn(n){return Ja(n)}function Ja(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){const s=Jt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Yt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return U.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(const i of t.values||[])r?r=!1:s+=",",s+=Ja(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){const s=Object.keys(t.fields||{}).sort();let r="{",i=!0;for(const o of s)i?i=!1:r+=",",r+=`${o}:${Ja(t.fields[o])}`;return r+"}"})(n.mapValue):q(61005,{value:n})}function Wr(n){switch(Xt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Di(n);return e?16+Wr(e):16;case 5:return 2*n.stringValue.length;case 6:return Yt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Wr(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return nn(s.fields,((i,o)=>{r+=i.length+Wr(o)})),r})(n.mapValue);default:throw q(13486,{value:n})}}function cu(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Ya(n){return!!n&&"integerValue"in n}function No(n){return!!n&&"arrayValue"in n}function uu(n){return!!n&&"nullValue"in n}function hu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Gr(n){return!!n&&"mapValue"in n}function gy(n){var e,t;return((t=(((e=n==null?void 0:n.mapValue)===null||e===void 0?void 0:e.fields)||{})[md])===null||t===void 0?void 0:t.stringValue)===gd}function $s(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return nn(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=$s(s))),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=$s(n.arrayValue.values[t]);return e}return Object.assign({},n)}function _y(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===my}/**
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
 */class Be{constructor(e){this.value=e}static empty(){return new Be({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Gr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=$s(t)}setAll(e){let t=Re.emptyPath(),s={},r=[];e.forEach(((o,l)=>{if(!t.isImmediateParentOf(l)){const u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=l.popLast()}o?s[l.lastSegment()]=$s(o):r.push(l.lastSegment())}));const i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){const t=this.field(e.popLast());Gr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ft(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Gr(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){nn(t,((r,i)=>e[r]=i));for(const r of s)delete e[r]}clone(){return new Be($s(this.value))}}function _d(n){const e=[];return nn(n.fields,((t,s)=>{const r=new Re([t]);if(Gr(s)){const i=_d(s.mapValue).fields;if(i.length===0)e.push(r);else for(const o of i)e.push(r.child(o))}else e.push(r)})),new Ke(e)}/**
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
 */class Oe{constructor(e,t,s,r,i,o,l){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=l}static newInvalidDocument(e){return new Oe(e,0,G.min(),G.min(),G.min(),Be.empty(),0)}static newFoundDocument(e,t,s,r){return new Oe(e,1,t,G.min(),s,r,0)}static newNoDocument(e,t){return new Oe(e,2,t,G.min(),G.min(),Be.empty(),0)}static newUnknownDocument(e,t){return new Oe(e,3,t,G.min(),G.min(),Be.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(G.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Be.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Be.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=G.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Oe&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Oe(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class ci{constructor(e,t){this.position=e,this.inclusive=t}}function du(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){const i=e[r],o=n.position[r];if(i.field.isKeyField()?s=U.comparator(U.fromName(o.referenceValue),t.key):s=Wn(o,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function fu(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ft(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class ui{constructor(e,t="asc"){this.field=e,this.dir=t}}function vy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class vd{}class we extends vd{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new wy(e,t,s):t==="array-contains"?new by(e,s):t==="in"?new Iy(e,s):t==="not-in"?new Ay(e,s):t==="array-contains-any"?new Sy(e,s):new we(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Ey(e,s):new Ty(e,s)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Wn(t,this.value)):t!==null&&Xt(this.value)===Xt(t)&&this.matchesComparison(Wn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return q(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class st extends vd{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new st(e,t)}matches(e){return yd(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function yd(n){return n.op==="and"}function wd(n){return yy(n)&&yd(n)}function yy(n){for(const e of n.filters)if(e instanceof st)return!1;return!0}function Xa(n){if(n instanceof we)return n.field.canonicalString()+n.op.toString()+Gn(n.value);if(wd(n))return n.filters.map((e=>Xa(e))).join(",");{const e=n.filters.map((t=>Xa(t))).join(",");return`${n.op}(${e})`}}function Ed(n,e){return n instanceof we?(function(s,r){return r instanceof we&&s.op===r.op&&s.field.isEqual(r.field)&&ft(s.value,r.value)})(n,e):n instanceof st?(function(s,r){return r instanceof st&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,l)=>i&&Ed(o,r.filters[l])),!0):!1})(n,e):void q(19439)}function Td(n){return n instanceof we?(function(t){return`${t.field.canonicalString()} ${t.op} ${Gn(t.value)}`})(n):n instanceof st?(function(t){return t.op.toString()+" {"+t.getFilters().map(Td).join(" ,")+"}"})(n):"Filter"}class wy extends we{constructor(e,t,s){super(e,t,s),this.key=U.fromName(s.referenceValue)}matches(e){const t=U.comparator(e.key,this.key);return this.matchesComparison(t)}}class Ey extends we{constructor(e,t){super(e,"in",t),this.keys=bd("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class Ty extends we{constructor(e,t){super(e,"not-in",t),this.keys=bd("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function bd(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>U.fromName(s.referenceValue)))}class by extends we{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return No(t)&&Qs(t.arrayValue,this.value)}}class Iy extends we{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Qs(this.value.arrayValue,t)}}class Ay extends we{constructor(e,t){super(e,"not-in",t)}matches(e){if(Qs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Qs(this.value.arrayValue,t)}}class Sy extends we{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!No(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Qs(this.value.arrayValue,s)))}}/**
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
 */class Ry{constructor(e,t=null,s=[],r=[],i=null,o=null,l=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=l,this.Pe=null}}function pu(n,e=null,t=[],s=[],r=null,i=null,o=null){return new Ry(n,e,t,s,r,i,o)}function Vo(n){const e=K(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Xa(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),ki(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Gn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Gn(s))).join(",")),e.Pe=t}return e.Pe}function Mo(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!vy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Ed(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!fu(n.startAt,e.startAt)&&fu(n.endAt,e.endAt)}function Za(n){return U.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class lr{constructor(e,t=null,s=[],r=[],i=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=l,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function Py(n,e,t,s,r,i,o,l){return new lr(n,e,t,s,r,i,o,l)}function Oo(n){return new lr(n)}function mu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Id(n){return n.collectionGroup!==null}function Fs(n){const e=K(n);if(e.Te===null){e.Te=[];const t=new Set;for(const i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());const s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new be(Re.comparator);return o.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(l=l.add(d.field))}))})),l})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new ui(i,s))})),t.has(Re.keyField().canonicalString())||e.Te.push(new ui(Re.keyField(),s))}return e.Te}function lt(n){const e=K(n);return e.Ie||(e.Ie=Cy(e,Fs(n))),e.Ie}function Cy(n,e){if(n.limitType==="F")return pu(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{const i=r.dir==="desc"?"asc":"desc";return new ui(r.field,i)}));const t=n.endAt?new ci(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new ci(n.startAt.position,n.startAt.inclusive):null;return pu(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function eo(n,e){const t=n.filters.concat([e]);return new lr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function hi(n,e,t){return new lr(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ni(n,e){return Mo(lt(n),lt(e))&&n.limitType===e.limitType}function Ad(n){return`${Vo(lt(n))}|lt:${n.limitType}`}function xn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>Td(r))).join(", ")}]`),ki(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Gn(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Gn(r))).join(",")),`Target(${s})`})(lt(n))}; limitType=${n.limitType})`}function Vi(n,e){return e.isFoundDocument()&&(function(s,r){const i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):U.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(const i of Fs(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(const i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(o,l,u){const d=du(o,l,u);return o.inclusive?d<=0:d<0})(s.startAt,Fs(s),r)||s.endAt&&!(function(o,l,u){const d=du(o,l,u);return o.inclusive?d>=0:d>0})(s.endAt,Fs(s),r))})(n,e)}function ky(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Sd(n){return(e,t)=>{let s=!1;for(const r of Fs(n)){const i=Dy(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function Dy(n,e,t){const s=n.field.isKeyField()?U.comparator(e.key,t.key):(function(i,o,l){const u=o.data.field(i),d=l.data.field(i);return u!==null&&d!==null?Wn(u,d):q(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return q(19790,{direction:n.dir})}}/**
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
 */class In{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(const[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){nn(this.inner,((t,s)=>{for(const[r,i]of s)e(r,i)}))}isEmpty(){return cd(this.inner)}size(){return this.innerSize}}/**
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
 */const Ny=new he(U.comparator);function Rt(){return Ny}const Rd=new he(U.comparator);function Ds(...n){let e=Rd;for(const t of n)e=e.insert(t.key,t);return e}function Pd(n){let e=Rd;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function un(){return Us()}function Cd(){return Us()}function Us(){return new In((n=>n.toString()),((n,e)=>n.isEqual(e)))}const Vy=new he(U.comparator),My=new be(U.comparator);function Y(...n){let e=My;for(const t of n)e=e.add(t);return e}const Oy=new be(Q);function xy(){return Oy}/**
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
 */function xo(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ai(e)?"-0":e}}function kd(n){return{integerValue:""+n}}function Ly(n,e){return uy(e)?kd(e):xo(n,e)}/**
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
 */class Mi{constructor(){this._=void 0}}function $y(n,e,t){return n instanceof Js?(function(r,i){const o={fields:{[dd]:{stringValue:hd},[pd]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Do(i)&&(i=Di(i)),i&&(o.fields[fd]=i),{mapValue:o}})(t,e):n instanceof Kn?Nd(n,e):n instanceof Qn?Vd(n,e):(function(r,i){const o=Dd(r,i),l=gu(o)+gu(r.Ee);return Ya(o)&&Ya(r.Ee)?kd(l):xo(r.serializer,l)})(n,e)}function Fy(n,e,t){return n instanceof Kn?Nd(n,e):n instanceof Qn?Vd(n,e):t}function Dd(n,e){return n instanceof di?(function(s){return Ya(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}class Js extends Mi{}class Kn extends Mi{constructor(e){super(),this.elements=e}}function Nd(n,e){const t=Md(e);for(const s of n.elements)t.some((r=>ft(r,s)))||t.push(s);return{arrayValue:{values:t}}}class Qn extends Mi{constructor(e){super(),this.elements=e}}function Vd(n,e){let t=Md(e);for(const s of n.elements)t=t.filter((r=>!ft(r,s)));return{arrayValue:{values:t}}}class di extends Mi{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function gu(n){return pe(n.integerValue||n.doubleValue)}function Md(n){return No(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}/**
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
 */class Lo{constructor(e,t){this.field=e,this.transform=t}}function Uy(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof Kn&&r instanceof Kn||s instanceof Qn&&r instanceof Qn?Hn(s.elements,r.elements,ft):s instanceof di&&r instanceof di?ft(s.Ee,r.Ee):s instanceof Js&&r instanceof Js})(n.transform,e.transform)}class jy{constructor(e,t){this.version=e,this.transformResults=t}}class He{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new He}static exists(e){return new He(void 0,e)}static updateTime(e){return new He(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Kr(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Oi{}function Od(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new xi(n.key,He.none()):new cr(n.key,n.data,He.none());{const t=n.data,s=Be.empty();let r=new be(Re.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new sn(n.key,s,new Ke(r.toArray()),He.none())}}function zy(n,e,t){n instanceof cr?(function(r,i,o){const l=r.value.clone(),u=vu(r.fieldTransforms,i,o.transformResults);l.setAll(u),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):n instanceof sn?(function(r,i,o){if(!Kr(r.precondition,i))return void i.convertToUnknownDocument(o.version);const l=vu(r.fieldTransforms,i,o.transformResults),u=i.data;u.setAll(xd(r)),u.setAll(l),i.convertToFoundDocument(o.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function js(n,e,t,s){return n instanceof cr?(function(i,o,l,u){if(!Kr(i.precondition,o))return l;const d=i.value.clone(),f=yu(i.fieldTransforms,u,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof sn?(function(i,o,l,u){if(!Kr(i.precondition,o))return l;const d=yu(i.fieldTransforms,u,o),f=o.data;return f.setAll(xd(i)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),l===null?null:l.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(i,o,l){return Kr(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l})(n,e,t)}function qy(n,e){let t=null;for(const s of n.fieldTransforms){const r=e.data.field(s.field),i=Dd(s.transform,r||null);i!=null&&(t===null&&(t=Be.empty()),t.set(s.field,i))}return t||null}function _u(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Hn(s,r,((i,o)=>Uy(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class cr extends Oi{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}}class sn extends Oi{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function xd(n){const e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const s=n.data.field(t);e.set(t,s)}})),e}function vu(n,e,t){const s=new Map;te(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){const i=n[r],o=i.transform,l=e.data.field(i.field);s.set(i.field,Fy(o,l,t[r]))}return s}function yu(n,e,t){const s=new Map;for(const r of n){const i=r.transform,o=t.data.field(r.field);s.set(r.field,$y(i,o,e))}return s}class xi extends Oi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class By extends Oi{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Hy{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){const s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){const i=this.mutations[r];i.key.isEqual(e.key)&&zy(i,e,s[r])}}applyToLocalView(e,t){for(const s of this.baseMutations)s.key.isEqual(e.key)&&(t=js(s,e,t,this.localWriteTime));for(const s of this.mutations)s.key.isEqual(e.key)&&(t=js(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const s=Cd();return this.mutations.forEach((r=>{const i=e.get(r.key),o=i.overlayedDocument;let l=this.applyToLocalView(o,i.mutatedFields);l=t.has(r.key)?null:l;const u=Od(o,l);u!==null&&s.set(r.key,u),o.isValidDocument()||o.convertToNoDocument(G.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Y())}isEqual(e){return this.batchId===e.batchId&&Hn(this.mutations,e.mutations,((t,s)=>_u(t,s)))&&Hn(this.baseMutations,e.baseMutations,((t,s)=>_u(t,s)))}}class $o{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){te(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Vy})();const i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new $o(e,t,s,r)}}/**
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
 */class Wy{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class Gy{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var _e,X;function Ky(n){switch(n){case P.OK:return q(64938);case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0;default:return q(15467,{code:n})}}function Ld(n){if(n===void 0)return St("GRPC error has no .code"),P.UNKNOWN;switch(n){case _e.OK:return P.OK;case _e.CANCELLED:return P.CANCELLED;case _e.UNKNOWN:return P.UNKNOWN;case _e.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case _e.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case _e.INTERNAL:return P.INTERNAL;case _e.UNAVAILABLE:return P.UNAVAILABLE;case _e.UNAUTHENTICATED:return P.UNAUTHENTICATED;case _e.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case _e.NOT_FOUND:return P.NOT_FOUND;case _e.ALREADY_EXISTS:return P.ALREADY_EXISTS;case _e.PERMISSION_DENIED:return P.PERMISSION_DENIED;case _e.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case _e.ABORTED:return P.ABORTED;case _e.OUT_OF_RANGE:return P.OUT_OF_RANGE;case _e.UNIMPLEMENTED:return P.UNIMPLEMENTED;case _e.DATA_LOSS:return P.DATA_LOSS;default:return q(39323,{code:n})}}(X=_e||(_e={}))[X.OK=0]="OK",X[X.CANCELLED=1]="CANCELLED",X[X.UNKNOWN=2]="UNKNOWN",X[X.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",X[X.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",X[X.NOT_FOUND=5]="NOT_FOUND",X[X.ALREADY_EXISTS=6]="ALREADY_EXISTS",X[X.PERMISSION_DENIED=7]="PERMISSION_DENIED",X[X.UNAUTHENTICATED=16]="UNAUTHENTICATED",X[X.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",X[X.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",X[X.ABORTED=10]="ABORTED",X[X.OUT_OF_RANGE=11]="OUT_OF_RANGE",X[X.UNIMPLEMENTED=12]="UNIMPLEMENTED",X[X.INTERNAL=13]="INTERNAL",X[X.UNAVAILABLE=14]="UNAVAILABLE",X[X.DATA_LOSS=15]="DATA_LOSS";/**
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
 */const Qy=new Wt([4294967295,4294967295],0);function wu(n){const e=id().encode(n),t=new Yh;return t.update(e),new Uint8Array(t.digest())}function Eu(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Wt([t,s],0),new Wt([r,i],0)]}class Fo{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new Ns(`Invalid padding: ${t}`);if(s<0)throw new Ns(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new Ns(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new Ns(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=Wt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(Wt.fromNumber(s)));return r.compare(Qy)===1&&(r=new Wt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=wu(e),[s,r]=Eu(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,t,s){const r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Fo(i,r,t);return s.forEach((l=>o.insert(l))),o}insert(e){if(this.fe===0)return;const t=wu(e),[s,r]=Eu(t);for(let i=0;i<this.hashCount;i++){const o=this.pe(s,r,i);this.we(o)}}we(e){const t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}}class Ns extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Li{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){const r=new Map;return r.set(e,ur.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new Li(G.min(),r,new he(Q),Rt(),Y())}}class ur{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new ur(s,t,Y(),Y(),Y())}}/**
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
 */class Qr{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}}class $d{constructor(e,t){this.targetId=e,this.De=t}}class Fd{constructor(e,t,s=Pe.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}}class Tu{constructor(){this.ve=0,this.Ce=bu(),this.Fe=Pe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Y(),t=Y(),s=Y();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:q(38017,{changeType:i})}})),new ur(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=bu()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,te(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class Jy{constructor(e){this.We=e,this.Ge=new Map,this.ze=Rt(),this.je=Lr(),this.Je=Lr(),this.He=new he(Q)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:q(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){const t=e.targetId,s=e.De.count,r=this.st(t);if(r){const i=r.target;if(Za(i))if(s===0){const o=new U(i.path);this.Xe(t,o,Oe.newNoDocument(o,G.min()))}else te(s===1,20013,{expectedCount:s});else{const o=this.ot(t);if(o!==s){const l=this._t(e),u=l?this.ut(l,e,o):1;if(u!==0){this.rt(t);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t;let o,l;try{o=Yt(s).toUint8Array()}catch(u){if(u instanceof ud)return Kt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new Fo(o,r,i)}catch(u){return Kt(u instanceof Ns?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.fe===0?null:l}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){const s=this.We.getRemoteKeysForTarget(t);let r=0;return s.forEach((i=>{const o=this.We.lt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(l)||(this.Xe(t,i,null),r++)})),r}Pt(e){const t=new Map;this.Ge.forEach(((i,o)=>{const l=this.st(o);if(l){if(i.current&&Za(l.target)){const u=new U(l.target.path);this.Tt(u).has(o)||this.It(o,u)||this.Xe(o,u,Oe.newNoDocument(u,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let s=Y();this.Je.forEach(((i,o)=>{let l=!0;o.forEachWhile((u=>{const d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)})),l&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));const r=new Li(e,t,this.He,this.ze,s);return this.ze=Rt(),this.je=Lr(),this.Je=Lr(),this.He=new he(Q),r}Ze(e,t){if(!this.nt(e))return;const s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;const r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Tu,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new be(Q),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new be(Q),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Tu),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Lr(){return new he(U.comparator)}function bu(){return new he(U.comparator)}const Yy={asc:"ASCENDING",desc:"DESCENDING"},Xy={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Zy={and:"AND",or:"OR"};class e0{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function to(n,e){return n.useProto3Json||ki(e)?e:{value:e}}function fi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Ud(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function t0(n,e){return fi(n,e.toTimestamp())}function ct(n){return te(!!n,49232),G.fromTimestamp((function(t){const s=Jt(t);return new ce(s.seconds,s.nanos)})(n))}function Uo(n,e){return no(n,e).canonicalString()}function no(n,e){const t=(function(r){return new ie(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function jd(n){const e=ie.fromString(n);return te(Wd(e),10190,{key:e.toString()}),e}function so(n,e){return Uo(n.databaseId,e.path)}function Na(n,e){const t=jd(e);if(t.get(1)!==n.databaseId.projectId)throw new O(P.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new O(P.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new U(qd(t))}function zd(n,e){return Uo(n.databaseId,e)}function n0(n){const e=jd(n);return e.length===4?ie.emptyPath():qd(e)}function ro(n){return new ie(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function qd(n){return te(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Iu(n,e,t){return{name:so(n,e),fields:t.value.mapValue.fields}}function s0(n,e){let t;if("targetChange"in e){e.targetChange;const s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:q(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(te(f===void 0||typeof f=="string",58123),Pe.fromBase64String(f||"")):(te(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Pe.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&(function(d){const f=d.code===void 0?P.UNKNOWN:Ld(d.code);return new O(f,d.message||"")})(o);t=new Fd(s,r,i,l||null)}else if("documentChange"in e){e.documentChange;const s=e.documentChange;s.document,s.document.name,s.document.updateTime;const r=Na(n,s.document.name),i=ct(s.document.updateTime),o=s.document.createTime?ct(s.document.createTime):G.min(),l=new Be({mapValue:{fields:s.document.fields}}),u=Oe.newFoundDocument(r,i,o,l),d=s.targetIds||[],f=s.removedTargetIds||[];t=new Qr(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;const s=e.documentDelete;s.document;const r=Na(n,s.document),i=s.readTime?ct(s.readTime):G.min(),o=Oe.newNoDocument(r,i),l=s.removedTargetIds||[];t=new Qr([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const s=e.documentRemove;s.document;const r=Na(n,s.document),i=s.removedTargetIds||[];t=new Qr([],i,r,null)}else{if(!("filter"in e))return q(11601,{At:e});{e.filter;const s=e.filter;s.targetId;const{count:r=0,unchangedNames:i}=s,o=new Gy(r,i),l=s.targetId;t=new $d(l,o)}}return t}function r0(n,e){let t;if(e instanceof cr)t={update:Iu(n,e.key,e.value)};else if(e instanceof xi)t={delete:so(n,e.key)};else if(e instanceof sn)t={update:Iu(n,e.key,e.data),updateMask:f0(e.fieldMask)};else{if(!(e instanceof By))return q(16599,{Rt:e.type});t={verify:so(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){const l=o.transform;if(l instanceof Js)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof Kn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof Qn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof di)return{fieldPath:o.field.canonicalString(),increment:l.Ee};throw q(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:t0(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:q(27497)})(n,e.precondition)),t}function i0(n,e){return n&&n.length>0?(te(e!==void 0,14353),n.map((t=>(function(r,i){let o=r.updateTime?ct(r.updateTime):ct(i);return o.isEqual(G.min())&&(o=ct(i)),new jy(o,r.transformResults||[])})(t,e)))):[]}function a0(n,e){return{documents:[zd(n,e.path)]}}function o0(n,e){const t={structuredQuery:{}},s=e.path;let r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=zd(n,r);const i=(function(d){if(d.length!==0)return Hd(st.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(d){if(d.length!==0)return d.map((f=>(function(_){return{field:Ln(_.field),direction:u0(_.dir)}})(f)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const l=to(n,e.limit);return l!==null&&(t.structuredQuery.limit=l),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function l0(n){let e=n0(n.parent);const t=n.structuredQuery,s=t.from?t.from.length:0;let r=null;if(s>0){te(s===1,65062);const f=t.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(g){const _=Bd(g);return _ instanceof st&&wd(_)?_.getFilters():[_]})(t.where));let o=[];t.orderBy&&(o=(function(g){return g.map((_=>(function(C){return new ui($n(C.field),(function(N){switch(N){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(C.direction))})(_)))})(t.orderBy));let l=null;t.limit&&(l=(function(g){let _;return _=typeof g=="object"?g.value:g,ki(_)?null:_})(t.limit));let u=null;t.startAt&&(u=(function(g){const _=!!g.before,R=g.values||[];return new ci(R,_)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){const _=!g.before,R=g.values||[];return new ci(R,_)})(t.endAt)),Py(e,r,o,i,l,"F",u,d)}function c0(n,e){const t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return q(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Bd(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const s=$n(t.unaryFilter.field);return we.create(s,"==",{doubleValue:NaN});case"IS_NULL":const r=$n(t.unaryFilter.field);return we.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=$n(t.unaryFilter.field);return we.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=$n(t.unaryFilter.field);return we.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return q(61313);default:return q(60726)}})(n):n.fieldFilter!==void 0?(function(t){return we.create($n(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return q(58110);default:return q(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return st.create(t.compositeFilter.filters.map((s=>Bd(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return q(1026)}})(t.compositeFilter.op))})(n):q(30097,{filter:n})}function u0(n){return Yy[n]}function h0(n){return Xy[n]}function d0(n){return Zy[n]}function Ln(n){return{fieldPath:n.canonicalString()}}function $n(n){return Re.fromServerFormat(n.fieldPath)}function Hd(n){return n instanceof we?(function(t){if(t.op==="=="){if(hu(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NAN"}};if(uu(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(hu(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NOT_NAN"}};if(uu(t.value))return{unaryFilter:{field:Ln(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ln(t.field),op:h0(t.op),value:t.value}}})(n):n instanceof st?(function(t){const s=t.getFilters().map((r=>Hd(r)));return s.length===1?s[0]:{compositeFilter:{op:d0(t.op),filters:s}}})(n):q(54877,{filter:n})}function f0(n){const e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Wd(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class zt{constructor(e,t,s,r,i=G.min(),o=G.min(),l=Pe.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new zt(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new zt(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class p0{constructor(e){this.gt=e}}function m0(n){const e=l0({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?hi(e,e.limit,"L"):e}/**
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
 */class g0{constructor(){this.Dn=new _0}addToCollectionParentIndex(e,t){return this.Dn.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(Qt.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(Qt.min())}updateCollectionGroup(e,t,s){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}}class _0{constructor(){this.index={}}add(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new be(ie.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){const t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new be(ie.comparator)).toArray()}}/**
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
 */const Au={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Gd=41943040;class ze{static withCacheSize(e){return new ze(e,ze.DEFAULT_COLLECTION_PERCENTILE,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}}/**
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
 */ze.DEFAULT_COLLECTION_PERCENTILE=10,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ze.DEFAULT=new ze(Gd,ze.DEFAULT_COLLECTION_PERCENTILE,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ze.DISABLED=new ze(-1,0,0);/**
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
 */class Jn{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Jn(0)}static ur(){return new Jn(-1)}}/**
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
 */const Su="LruGarbageCollector",v0=1048576;function Ru([n,e],[t,s]){const r=Q(n,t);return r===0?Q(e,s):r}class y0{constructor(e){this.Tr=e,this.buffer=new be(Ru),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const s=this.buffer.last();Ru(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}}class w0{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){L(Su,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){rs(t)?L(Su,"Ignoring IndexedDB error during garbage collection: ",t):await ss(t)}await this.Rr(3e5)}))}}class E0{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return k.resolve(Ci.ue);const s=new y0(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(Au)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Au):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,o,l,u,d;const f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),r=this.params.maximumSequenceNumbersToCollect):r=g,o=Date.now(),this.nthSequenceNumber(e,r)))).next((g=>(s=g,l=Date.now(),this.removeTargets(e,s,t)))).next((g=>(i=g,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(d=Date.now(),On()<=J.DEBUG&&L("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-f}ms
	Determined least recently used ${r} in `+(l-o)+`ms
	Removed ${i} targets in `+(u-l)+`ms
	Removed ${g} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:g}))))}}function T0(n,e){return new E0(n,e)}/**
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
 */class b0{constructor(){this.changes=new In((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Oe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const s=this.changes.get(t);return s!==void 0?k.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class I0{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class A0{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&js(s.mutation,r,Ke.empty(),ce.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,Y()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=Y()){const r=un();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let o=Ds();return i.forEach(((l,u)=>{o=o.insert(l,u.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){const s=un();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,Y())))}populateOverlays(e,t,s){const r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,l)=>{t.set(o,l)}))}))}computeViews(e,t,s,r){let i=Rt();const o=Us(),l=(function(){return Us()})();return t.forEach(((u,d)=>{const f=s.get(d.key);r.has(d.key)&&(f===void 0||f.mutation instanceof sn)?i=i.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),js(f.mutation,d,f.mutation.getFieldMask(),ce.now())):o.set(d.key,Ke.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,f)=>o.set(d,f))),t.forEach(((d,f)=>{var g;return l.set(d,new I0(f,(g=o.get(d))!==null&&g!==void 0?g:null))})),l)))}recalculateAndSaveOverlays(e,t){const s=Us();let r=new he(((o,l)=>o-l)),i=Y();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(const l of o)l.keys().forEach((u=>{const d=t.get(u);if(d===null)return;let f=s.get(u)||Ke.empty();f=l.applyToLocalView(d,f),s.set(u,f);const g=(r.get(l.batchId)||Y()).add(u);r=r.insert(l.batchId,g)}))})).next((()=>{const o=[],l=r.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,f=u.value,g=Cd();f.forEach((_=>{if(!i.has(_)){const R=Od(t.get(_),s.get(_));R!==null&&g.set(_,R),i=i.add(_)}})),o.push(this.documentOverlayCache.saveOverlays(e,d,g))}return k.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(o){return U.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Id(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{const o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):k.resolve(un());let l=Ws,u=i;return o.next((d=>k.forEach(d,((f,g)=>(l<g.largestBatchId&&(l=g.largestBatchId),i.get(f)?k.resolve():this.remoteDocumentCache.getEntry(e,f).next((_=>{u=u.insert(f,_)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,Y()))).next((f=>({batchId:l,changes:Pd(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next((s=>{let r=Ds();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){const i=t.collectionGroup;let o=Ds();return this.indexManager.getCollectionParents(e,i).next((l=>k.forEach(l,(u=>{const d=(function(g,_){return new lr(_,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((f=>{f.forEach(((g,_)=>{o=o.insert(g,_)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((o=>{i.forEach(((u,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,Oe.newInvalidDocument(f)))}));let l=Ds();return o.forEach(((u,d)=>{const f=i.get(u);f!==void 0&&js(f.mutation,d,Ke.empty(),ce.now()),Vi(t,d)&&(l=l.insert(u,d))})),l}))}}/**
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
 */class S0{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return k.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:ct(r.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:m0(r.bundledQuery),readTime:ct(r.readTime)}})(t)),k.resolve()}}/**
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
 */class R0{constructor(){this.overlays=new he(U.comparator),this.kr=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){const s=un();return k.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),k.resolve()}removeOverlaysForBatchId(e,t,s){const r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),k.resolve()}getOverlaysForCollection(e,t,s){const r=un(),i=t.length+1,o=new U(t.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return k.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new he(((d,f)=>d-f));const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let f=i.get(d.largestBatchId);f===null&&(f=un(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const l=un(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,f)=>l.set(d,f))),!(l.size()>=r)););return k.resolve(l)}wt(e,t,s){const r=this.overlays.get(s.key);if(r!==null){const o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new Wy(t,s));let i=this.kr.get(t);i===void 0&&(i=Y(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}}/**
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
 */class P0{constructor(){this.sessionToken=Pe.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}}/**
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
 */class jo{constructor(){this.qr=new be(Ie.Qr),this.$r=new be(Ie.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const s=new Ie(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new Ie(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){const t=new U(new ie([])),s=new Ie(t,e),r=new Ie(t,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new U(new ie([])),s=new Ie(t,e),r=new Ie(t,e+1);let i=Y();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){const t=new Ie(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}}class Ie{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||Q(e.Hr,t.Hr)}static Ur(e,t){return Q(e.Hr,t.Hr)||U.comparator(e.key,t.key)}}/**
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
 */class C0{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new be(Ie.Qr)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){const i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Hy(i,t,s,r);this.mutationQueue.push(o);for(const l of r)this.Yr=this.Yr.add(new Ie(l.key,i)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const s=t+1,r=this.Xr(s),i=r<0?0:r;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?ko:this.er-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const s=new Ie(t,0),r=new Ie(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{const l=this.Zr(o.Hr);i.push(l)})),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new be(Q);return t.forEach((r=>{const i=new Ie(r,0),o=new Ie(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(l=>{s=s.add(l.Hr)}))})),k.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){const s=t.path,r=s.length+1;let i=s;U.isDocumentKey(i)||(i=i.child(""));const o=new Ie(new U(i),0);let l=new be(Q);return this.Yr.forEachWhile((u=>{const d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(l=l.add(u.Hr)),!0)}),o),k.resolve(this.ei(l))}ei(e){const t=[];return e.forEach((s=>{const r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){te(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return k.forEach(t.mutations,(r=>{const i=new Ie(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){const s=new Ie(t,0),r=this.Yr.firstAfterOrEqual(s);return k.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class k0{constructor(e){this.ni=e,this.docs=(function(){return new he(U.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const s=t.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const s=this.docs.get(t);return k.resolve(s?s.document.mutableCopy():Oe.newInvalidDocument(t))}getEntries(e,t){let s=Rt();return t.forEach((r=>{const i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Oe.newInvalidDocument(r))})),k.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Rt();const o=t.path,l=new U(o.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:f}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||ay(iy(f),s)<=0||(r.has(f.key)||Vi(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return k.resolve(i)}getAllFromCollectionGroup(e,t,s,r){q(9500)}ri(e,t){return k.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new D0(this)}getSize(e){return k.resolve(this.size)}}class D0 extends b0{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),k.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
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
 */class N0{constructor(e){this.persistence=e,this.ii=new In((t=>Vo(t)),Mo),this.lastRemoteSnapshotVersion=G.min(),this.highestTargetId=0,this.si=0,this.oi=new jo,this.targetCount=0,this._i=Jn.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),k.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Jn(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.hr(t),k.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,s){let r=0;const i=[];return this.ii.forEach(((o,l)=>{l.sequenceNumber<=t&&s.get(l.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,l.targetId)),r++)})),k.waitFor(i).next((()=>r))}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){const s=this.ii.get(t)||null;return k.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),k.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);const r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),k.resolve()}getMatchingKeysForTargetId(e,t){const s=this.oi.Jr(t);return k.resolve(s)}containsKey(e,t){return k.resolve(this.oi.containsKey(t))}}/**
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
 */class Kd{constructor(e,t){this.ai={},this.overlays={},this.ui=new Ci(0),this.ci=!1,this.ci=!0,this.li=new P0,this.referenceDelegate=e(this),this.hi=new N0(this),this.indexManager=new g0,this.remoteDocumentCache=(function(r){return new k0(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new p0(t),this.Ti=new S0(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new R0,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new C0(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){L("MemoryPersistence","Starting transaction:",e);const r=new V0(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return k.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}}class V0 extends ly{constructor(e){super(),this.currentSequenceNumber=e}}class zo{constructor(e){this.persistence=e,this.Ai=new jo,this.Ri=null}static Vi(e){return new zo(e)}get mi(){if(this.Ri)return this.Ri;throw q(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),k.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),k.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));const s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.mi,(s=>{const r=U.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,G.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return k.or([()=>k.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class pi{constructor(e,t){this.persistence=e,this.gi=new In((s=>hy(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=T0(this,t)}static Vi(e,t){return new pi(e,t)}Ii(){}di(e){return k.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return k.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?k.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0;const r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,t).next((l=>{l||(s++,i.removeEntry(o,G.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),k.resolve()}removeTarget(e,t){const s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),k.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),k.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),k.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Wr(e.data.value)),t}Sr(e,t,s){return k.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const r=this.gi.get(t);return k.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class qo{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=Y(),r=Y();for(const i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new qo(e,t.fromCache,s,r)}}/**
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
 */class M0{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class O0{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return am()?8:cy(Le())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){const i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;const o=new M0;return this.ws(e,t,o).next((l=>{if(i.result=l,this.Rs)return this.Ss(e,t,o,l.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(On()<=J.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",xn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),k.resolve()):(On()<=J.DEBUG&&L("QueryEngine","Query:",xn(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(On()<=J.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",xn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,lt(t))):k.resolve())}ps(e,t){if(mu(t))return k.resolve(null);let s=lt(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=hi(t,null,"F"),s=lt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{const o=Y(...i);return this.gs.getDocuments(e,o).next((l=>this.indexManager.getMinOffset(e,s).next((u=>{const d=this.bs(t,l);return this.Ds(t,d,o,u.readTime)?this.ps(e,hi(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return mu(t)||r.isEqual(G.min())?k.resolve(null):this.gs.getDocuments(e,s).next((i=>{const o=this.bs(t,i);return this.Ds(t,o,s,r)?k.resolve(null):(On()<=J.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),xn(t)),this.vs(e,o,t,ry(r,Ws)).next((l=>l)))}))}bs(e,t){let s=new be(Sd(e));return t.forEach(((r,i)=>{Vi(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return On()<=J.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",xn(t)),this.gs.getDocumentsMatchingQuery(e,t,Qt.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}}/**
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
 */const Bo="LocalStore",x0=3e8;class L0{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new he(Q),this.Ms=new In((i=>Vo(i)),Mo),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new A0(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function $0(n,e,t,s){return new L0(n,e,t,s)}async function Qd(n,e){const t=K(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{const o=[],l=[];let u=Y();for(const d of r){o.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}for(const d of i){l.push(d.batchId);for(const f of d.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:o,addedBatchIds:l})))}))}))}function F0(n,e){const t=K(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{const r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(l,u,d,f){const g=d.batch,_=g.keys();let R=k.resolve();return _.forEach((C=>{R=R.next((()=>f.getEntry(u,C))).next((x=>{const N=d.docVersions.get(C);te(N!==null,48541),x.version.compareTo(N)<0&&(g.applyToRemoteDocument(x,d),x.isValidDocument()&&(x.setReadTime(d.commitVersion),f.addEntry(x)))}))})),R.next((()=>l.mutationQueue.removeMutationBatch(u,g)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(l){let u=Y();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function Jd(n){const e=K(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function U0(n,e){const t=K(n),s=e.snapshotVersion;let r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{const o=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;const l=[];e.targetChanges.forEach(((f,g)=>{const _=r.get(g);if(!_)return;l.push(t.hi.removeMatchingKeys(i,f.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,g))));let R=_.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?R=R.withResumeToken(Pe.EMPTY_BYTE_STRING,G.min()).withLastLimboFreeSnapshotVersion(G.min()):f.resumeToken.approximateByteSize()>0&&(R=R.withResumeToken(f.resumeToken,s)),r=r.insert(g,R),(function(x,N,F){return x.resumeToken.approximateByteSize()===0||N.snapshotVersion.toMicroseconds()-x.snapshotVersion.toMicroseconds()>=x0?!0:F.addedDocuments.size+F.modifiedDocuments.size+F.removedDocuments.size>0})(_,R,f)&&l.push(t.hi.updateTargetData(i,R))}));let u=Rt(),d=Y();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&l.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),l.push(j0(i,o,e.documentUpdates).next((f=>{u=f.Ls,d=f.ks}))),!s.isEqual(G.min())){const f=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));l.push(f)}return k.waitFor(l).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function j0(n,e,t){let s=Y(),r=Y();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let o=Rt();return t.forEach(((l,u)=>{const d=i.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(l)),u.isNoDocument()&&u.version.isEqual(G.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):L(Bo,"Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)})),{Ls:o,ks:r}}))}function z0(n,e){const t=K(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=ko),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function q0(n,e){const t=K(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,k.resolve(r)):t.hi.allocateTargetId(s).next((o=>(r=new zt(e,o,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{const r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function io(n,e,t){const s=K(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!rs(o))throw o;L(Bo,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function Pu(n,e,t){const s=K(n);let r=G.min(),i=Y();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(u,d,f){const g=K(u),_=g.Ms.get(f);return _!==void 0?k.resolve(g.Fs.get(_)):g.hi.getTargetData(d,f)})(s,o,lt(e)).next((l=>{if(l)return r=l.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,l.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,t?r:G.min(),t?i:Y()))).next((l=>(B0(s,ky(e),l),{documents:l,qs:i})))))}function B0(n,e,t){let s=n.xs.get(e)||G.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}class Cu{constructor(){this.activeTargetIds=xy()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class H0{constructor(){this.Fo=new Cu,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Cu,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class W0{xo(e){}shutdown(){}}/**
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
 */const ku="ConnectivityMonitor";class Du{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){L(ku,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){L(ku,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let $r=null;function ao(){return $r===null?$r=(function(){return 268435456+Math.round(2147483648*Math.random())})():$r++,"0x"+$r.toString(16)}/**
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
 */const Va="RestConnection",G0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class K0{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===oi?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){const o=ao(),l=this.Go(e,t.toUriEncodedString());L(Va,`Sending RPC '${e}' ${o}:`,l,s);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);const{host:d}=new URL(l),f=es(d);return this.jo(e,l,u,s,f).then((g=>(L(Va,`Received RPC '${e}' ${o}: `,g),g)),(g=>{throw Kt(Va,`RPC '${e}' ${o} failed with error: `,g,"url: ",l,"request:",s),g}))}Jo(e,t,s,r,i,o){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ns})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){const s=G0[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}}/**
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
 */class Q0{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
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
 */const Ve="WebChannelConnection";class J0 extends K0{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){const o=ao();return new Promise(((l,u)=>{const d=new Xh;d.setWithCredentials(!0),d.listenOnce(Zh.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Hr.NO_ERROR:const g=d.getResponseJson();L(Ve,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(g)),l(g);break;case Hr.TIMEOUT:L(Ve,`RPC '${e}' ${o} timed out`),u(new O(P.DEADLINE_EXCEEDED,"Request time out"));break;case Hr.HTTP_ERROR:const _=d.getStatus();if(L(Ve,`RPC '${e}' ${o} failed with status:`,_,"response text:",d.getResponseText()),_>0){let R=d.getResponseJson();Array.isArray(R)&&(R=R[0]);const C=R==null?void 0:R.error;if(C&&C.status&&C.message){const x=(function(F){const B=F.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(B)>=0?B:P.UNKNOWN})(C.status);u(new O(x,C.message))}else u(new O(P.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new O(P.UNAVAILABLE,"Connection failed."));break;default:q(9055,{c_:e,streamId:o,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{L(Ve,`RPC '${e}' ${o} completed.`)}}));const f=JSON.stringify(r);L(Ve,`RPC '${e}' ${o} sending request:`,r),d.send(t,"POST",f,s,15)}))}P_(e,t,s){const r=ao(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=nd(),l=td(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;const f=i.join("");L(Ve,`Creating RPC '${e}' stream ${r}: ${f}`,u);const g=o.createWebChannel(f,u);this.T_(g);let _=!1,R=!1;const C=new Q0({Ho:N=>{R?L(Ve,`Not sending because RPC '${e}' stream ${r} is closed:`,N):(_||(L(Ve,`Opening RPC '${e}' stream ${r} transport.`),g.open(),_=!0),L(Ve,`RPC '${e}' stream ${r} sending:`,N),g.send(N))},Yo:()=>g.close()}),x=(N,F,B)=>{N.listen(F,(H=>{try{B(H)}catch(oe){setTimeout((()=>{throw oe}),0)}}))};return x(g,ks.EventType.OPEN,(()=>{R||(L(Ve,`RPC '${e}' stream ${r} transport opened.`),C.s_())})),x(g,ks.EventType.CLOSE,(()=>{R||(R=!0,L(Ve,`RPC '${e}' stream ${r} transport closed`),C.__(),this.I_(g))})),x(g,ks.EventType.ERROR,(N=>{R||(R=!0,Kt(Ve,`RPC '${e}' stream ${r} transport errored. Name:`,N.name,"Message:",N.message),C.__(new O(P.UNAVAILABLE,"The operation could not be completed")))})),x(g,ks.EventType.MESSAGE,(N=>{var F;if(!R){const B=N.data[0];te(!!B,16349);const H=B,oe=(H==null?void 0:H.error)||((F=H[0])===null||F===void 0?void 0:F.error);if(oe){L(Ve,`RPC '${e}' stream ${r} received error:`,oe);const je=oe.status;let se=(function(w){const E=_e[w];if(E!==void 0)return Ld(E)})(je),T=oe.message;se===void 0&&(se=P.INTERNAL,T="Unknown error status: "+je+" with message "+oe.message),R=!0,C.__(new O(se,T)),g.close()}else L(Ve,`RPC '${e}' stream ${r} received:`,B),C.a_(B)}})),x(l,ed.STAT_EVENT,(N=>{N.stat===Ka.PROXY?L(Ve,`RPC '${e}' stream ${r} detected buffering proxy`):N.stat===Ka.NOPROXY&&L(Ve,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{C.o_()}),0),C}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Ma(){return typeof document<"u"?document:null}/**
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
 */function $i(n){return new e0(n,!0)}/**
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
 */class Yd{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&L("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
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
 */const Nu="PersistentStream";class Xd{constructor(e,t,s,r,i,o,l,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Yd(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===P.RESOURCE_EXHAUSTED?(St(t.toString()),St("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===P.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{const r=new O(P.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){const s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return L(Nu,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(L(Nu,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Y0 extends Xd{constructor(e,t,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=s0(this.serializer,e),s=(function(i){if(!("targetChange"in i))return G.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?G.min():o.readTime?ct(o.readTime):G.min()})(e);return this.listener.J_(t,s)}H_(e){const t={};t.database=ro(this.serializer),t.addTarget=(function(i,o){let l;const u=o.target;if(l=Za(u)?{documents:a0(i,u)}:{query:o0(i,u).Vt},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=Ud(i,o.resumeToken);const d=to(i,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(G.min())>0){l.readTime=fi(i,o.snapshotVersion.toTimestamp());const d=to(i,o.expectedCount);d!==null&&(l.expectedCount=d)}return l})(this.serializer,e);const s=c0(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){const t={};t.database=ro(this.serializer),t.removeTarget=e,this.k_(t)}}class X0 extends Xd{constructor(e,t,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return te(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,te(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){te(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=i0(e.writeResults,e.commitTime),s=ct(e.commitTime);return this.listener.ta(s,t)}na(){const e={};e.database=ro(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((s=>r0(this.serializer,s)))};this.k_(t)}}/**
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
 */class Z0{}class ew extends Z0{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new O(P.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,no(t,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new O(P.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,l])=>this.connection.Jo(e,no(t,s),r,o,l,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new O(P.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class tw{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(St(t),this._a=!1):L("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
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
 */const yn="RemoteStore";class nw{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{An(this)&&(L(yn,"Restarting streams for network reachability change."),await(async function(u){const d=K(u);d.Ia.add(4),await hr(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Fi(d)})(this))}))})),this.Aa=new tw(s,r)}}async function Fi(n){if(An(n))for(const e of n.da)await e(!0)}async function hr(n){for(const e of n.da)await e(!1)}function Zd(n,e){const t=K(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Ko(t)?Go(t):is(t).x_()&&Wo(t,e))}function Ho(n,e){const t=K(n),s=is(t);t.Ta.delete(e),s.x_()&&ef(t,e),t.Ta.size===0&&(s.x_()?s.B_():An(t)&&t.Aa.set("Unknown"))}function Wo(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(G.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}is(n).H_(e)}function ef(n,e){n.Ra.$e(e),is(n).Y_(e)}function Go(n){n.Ra=new Jy({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),is(n).start(),n.Aa.aa()}function Ko(n){return An(n)&&!is(n).M_()&&n.Ta.size>0}function An(n){return K(n).Ia.size===0}function tf(n){n.Ra=void 0}async function sw(n){n.Aa.set("Online")}async function rw(n){n.Ta.forEach(((e,t)=>{Wo(n,e)}))}async function iw(n,e){tf(n),Ko(n)?(n.Aa.la(e),Go(n)):n.Aa.set("Unknown")}async function aw(n,e,t){if(n.Aa.set("Online"),e instanceof Fd&&e.state===2&&e.cause)try{await(async function(r,i){const o=i.cause;for(const l of i.targetIds)r.Ta.has(l)&&(await r.remoteSyncer.rejectListen(l,o),r.Ta.delete(l),r.Ra.removeTarget(l))})(n,e)}catch(s){L(yn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await mi(n,s)}else if(e instanceof Qr?n.Ra.Ye(e):e instanceof $d?n.Ra.it(e):n.Ra.et(e),!t.isEqual(G.min()))try{const s=await Jd(n.localStore);t.compareTo(s)>=0&&await(function(i,o){const l=i.Ra.Pt(o);return l.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const f=i.Ta.get(d);f&&i.Ta.set(d,f.withResumeToken(u.resumeToken,o))}})),l.targetMismatches.forEach(((u,d)=>{const f=i.Ta.get(u);if(!f)return;i.Ta.set(u,f.withResumeToken(Pe.EMPTY_BYTE_STRING,f.snapshotVersion)),ef(i,u);const g=new zt(f.target,u,d,f.sequenceNumber);Wo(i,g)})),i.remoteSyncer.applyRemoteEvent(l)})(n,t)}catch(s){L(yn,"Failed to raise snapshot:",s),await mi(n,s)}}async function mi(n,e,t){if(!rs(e))throw e;n.Ia.add(1),await hr(n),n.Aa.set("Offline"),t||(t=()=>Jd(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{L(yn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Fi(n)}))}function nf(n,e){return e().catch((t=>mi(n,t,e)))}async function Ui(n){const e=K(n),t=Zt(e);let s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:ko;for(;ow(e);)try{const r=await z0(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,lw(e,r)}catch(r){await mi(e,r)}sf(e)&&rf(e)}function ow(n){return An(n)&&n.Pa.length<10}function lw(n,e){n.Pa.push(e);const t=Zt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function sf(n){return An(n)&&!Zt(n).M_()&&n.Pa.length>0}function rf(n){Zt(n).start()}async function cw(n){Zt(n).na()}async function uw(n){const e=Zt(n);for(const t of n.Pa)e.X_(t.mutations)}async function hw(n,e,t){const s=n.Pa.shift(),r=$o.from(s,e,t);await nf(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await Ui(n)}async function dw(n,e){e&&Zt(n).Z_&&await(async function(s,r){if((function(o){return Ky(o)&&o!==P.ABORTED})(r.code)){const i=s.Pa.shift();Zt(s).N_(),await nf(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await Ui(s)}})(n,e),sf(n)&&rf(n)}async function Vu(n,e){const t=K(n);t.asyncQueue.verifyOperationInProgress(),L(yn,"RemoteStore received new credentials");const s=An(t);t.Ia.add(3),await hr(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Fi(t)}async function fw(n,e){const t=K(n);e?(t.Ia.delete(2),await Fi(t)):e||(t.Ia.add(2),await hr(t),t.Aa.set("Unknown"))}function is(n){return n.Va||(n.Va=(function(t,s,r){const i=K(t);return i.ia(),new Y0(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:sw.bind(null,n),e_:rw.bind(null,n),n_:iw.bind(null,n),J_:aw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Ko(n)?Go(n):n.Aa.set("Unknown")):(await n.Va.stop(),tf(n))}))),n.Va}function Zt(n){return n.ma||(n.ma=(function(t,s,r){const i=K(t);return i.ia(),new X0(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:cw.bind(null,n),n_:dw.bind(null,n),ea:uw.bind(null,n),ta:hw.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ui(n)):(await n.ma.stop(),n.Pa.length>0&&(L(yn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}/**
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
 */class Qo{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new Et,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){const o=Date.now()+s,l=new Qo(e,t,o,r,i);return l.start(s),l}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new O(P.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Jo(n,e){if(St("AsyncQueue",`${e}: ${n}`),rs(n))return new O(P.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class zn{static emptySet(e){return new zn(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||U.comparator(t.key,s.key):(t,s)=>U.comparator(t.key,s.key),this.keyedMap=Ds(),this.sortedSet=new he(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof zn)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){const r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */class Mu{constructor(){this.fa=new he(U.comparator)}track(e){const t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):q(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}}class Yn{constructor(e,t,s,r,i,o,l,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){const o=[];return t.forEach((l=>{o.push({type:0,doc:l})})),new Yn(e,t,zn.emptySet(t),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ni(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}}/**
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
 */class pw{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class mw{constructor(){this.queries=Ou(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){const r=K(t),i=r.queries;r.queries=Ou(),i.forEach(((o,l)=>{for(const u of l.wa)u.onError(s)}))})(this,new O(P.ABORTED,"Firestore shutting down"))}}function Ou(){return new In((n=>Ad(n)),Ni)}async function af(n,e){const t=K(n);let s=3;const r=e.query;let i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new pw,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){const l=Jo(o,`Initialization of query '${xn(e.query)}' failed`);return void e.onError(l)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Yo(t)}async function of(n,e){const t=K(n),s=e.query;let r=3;const i=t.queries.get(s);if(i){const o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function gw(n,e){const t=K(n);let s=!1;for(const r of e){const i=r.query,o=t.queries.get(i);if(o){for(const l of o.wa)l.Ca(r)&&(s=!0);o.ya=r}}s&&Yo(t)}function _w(n,e,t){const s=K(n),r=s.queries.get(e);if(r)for(const i of r.wa)i.onError(t);s.queries.delete(e)}function Yo(n){n.Da.forEach((e=>{e.next()}))}var oo,xu;(xu=oo||(oo={})).Fa="default",xu.Cache="cache";class lf{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){const s=[];for(const r of e.docChanges)r.type!==3&&s.push(r);e=new Yn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Yn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==oo.Cache}}/**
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
 */class cf{constructor(e){this.key=e}}class uf{constructor(e){this.key=e}}class vw{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Y(),this.mutatedKeys=Y(),this.Xa=Sd(e),this.eu=new zn(this.Xa)}get tu(){return this.Ha}nu(e,t){const s=t?t.ru:new Mu,r=t?t.eu:this.eu;let i=t?t.mutatedKeys:this.mutatedKeys,o=r,l=!1;const u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,g)=>{const _=r.get(f),R=Vi(this.query,g)?g:null,C=!!_&&this.mutatedKeys.has(_.key),x=!!R&&(R.hasLocalMutations||this.mutatedKeys.has(R.key)&&R.hasCommittedMutations);let N=!1;_&&R?_.data.isEqual(R.data)?C!==x&&(s.track({type:3,doc:R}),N=!0):this.iu(_,R)||(s.track({type:2,doc:R}),N=!0,(u&&this.Xa(R,u)>0||d&&this.Xa(R,d)<0)&&(l=!0)):!_&&R?(s.track({type:0,doc:R}),N=!0):_&&!R&&(s.track({type:1,doc:_}),N=!0,(u||d)&&(l=!0)),N&&(R?(o=o.add(R),i=x?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),s.track({type:1,doc:f})}return{eu:o,ru:s,Ds:l,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){const i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const o=e.ru.pa();o.sort(((f,g)=>(function(R,C){const x=N=>{switch(N){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q(20277,{At:N})}};return x(R)-x(C)})(f.type,g.type)||this.Xa(f.doc,g.doc))),this.su(s),r=r!=null&&r;const l=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,o.length!==0||d?{snapshot:new Yn(this.query,e.eu,i,o,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:l}:{_u:l}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Mu,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Y(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));const t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new uf(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new cf(s))})),t}uu(e){this.Ha=e.qs,this.Za=Y();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Yn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const Xo="SyncEngine";class yw{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}}class ww{constructor(e){this.key=e,this.lu=!1}}class Ew{constructor(e,t,s,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new In((l=>Ad(l)),Ni),this.Tu=new Map,this.Iu=new Set,this.du=new he(U.comparator),this.Eu=new Map,this.Au=new jo,this.Ru={},this.Vu=new Map,this.mu=Jn.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function Tw(n,e,t=!0){const s=gf(n);let r;const i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await hf(s,e,t,!0),r}async function bw(n,e){const t=gf(n);await hf(t,e,!0,!1)}async function hf(n,e,t,s){const r=await q0(n.localStore,lt(e)),i=r.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let l;return s&&(l=await Iw(n,e,i,o==="current",r.resumeToken)),n.isPrimaryClient&&t&&Zd(n.remoteStore,r),l}async function Iw(n,e,t,s,r){n.gu=(g,_,R)=>(async function(x,N,F,B){let H=N.view.nu(F);H.Ds&&(H=await Pu(x.localStore,N.query,!1).then((({documents:T})=>N.view.nu(T,H))));const oe=B&&B.targetChanges.get(N.targetId),je=B&&B.targetMismatches.get(N.targetId)!=null,se=N.view.applyChanges(H,x.isPrimaryClient,oe,je);return $u(x,N.targetId,se._u),se.snapshot})(n,g,_,R);const i=await Pu(n.localStore,e,!0),o=new vw(e,i.qs),l=o.nu(i.documents),u=ur.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=o.applyChanges(l,n.isPrimaryClient,u);$u(n,t,d._u);const f=new yw(e,t,o);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function Aw(n,e,t){const s=K(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!Ni(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await io(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&Ho(s.remoteStore,r.targetId),lo(s,r.targetId)})).catch(ss)):(lo(s,r.targetId),await io(s.localStore,r.targetId,!0))}async function Sw(n,e){const t=K(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),Ho(t.remoteStore,s.targetId))}async function Rw(n,e,t){const s=Mw(n);try{const r=await(function(o,l){const u=K(o),d=ce.now(),f=l.reduce(((R,C)=>R.add(C.key)),Y());let g,_;return u.persistence.runTransaction("Locally write mutations","readwrite",(R=>{let C=Rt(),x=Y();return u.Os.getEntries(R,f).next((N=>{C=N,C.forEach(((F,B)=>{B.isValidDocument()||(x=x.add(F))}))})).next((()=>u.localDocuments.getOverlayedDocuments(R,C))).next((N=>{g=N;const F=[];for(const B of l){const H=qy(B,g.get(B.key).overlayedDocument);H!=null&&F.push(new sn(B.key,H,_d(H.value.mapValue),He.exists(!0)))}return u.mutationQueue.addMutationBatch(R,d,F,l)})).next((N=>{_=N;const F=N.applyToLocalDocumentSet(g,x);return u.documentOverlayCache.saveOverlays(R,N.batchId,F)}))})).then((()=>({batchId:_.batchId,changes:Pd(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,l,u){let d=o.Ru[o.currentUser.toKey()];d||(d=new he(Q)),d=d.insert(l,u),o.Ru[o.currentUser.toKey()]=d})(s,r.batchId,t),await dr(s,r.changes),await Ui(s.remoteStore)}catch(r){const i=Jo(r,"Failed to persist write");t.reject(i)}}async function df(n,e){const t=K(n);try{const s=await U0(t.localStore,e);e.targetChanges.forEach(((r,i)=>{const o=t.Eu.get(i);o&&(te(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?te(o.lu,14607):r.removedDocuments.size>0&&(te(o.lu,42227),o.lu=!1))})),await dr(t,s,e)}catch(s){await ss(s)}}function Lu(n,e,t){const s=K(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){const r=[];s.Pu.forEach(((i,o)=>{const l=o.view.va(e);l.snapshot&&r.push(l.snapshot)})),(function(o,l){const u=K(o);u.onlineState=l;let d=!1;u.queries.forEach(((f,g)=>{for(const _ of g.wa)_.va(l)&&(d=!0)})),d&&Yo(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function Pw(n,e,t){const s=K(n);s.sharedClientState.updateQueryState(e,"rejected",t);const r=s.Eu.get(e),i=r&&r.key;if(i){let o=new he(U.comparator);o=o.insert(i,Oe.newNoDocument(i,G.min()));const l=Y().add(i),u=new Li(G.min(),new Map,new he(Q),o,l);await df(s,u),s.du=s.du.remove(i),s.Eu.delete(e),Zo(s)}else await io(s.localStore,e,!1).then((()=>lo(s,e,t))).catch(ss)}async function Cw(n,e){const t=K(n),s=e.batch.batchId;try{const r=await F0(t.localStore,e);pf(t,s,null),ff(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await dr(t,r)}catch(r){await ss(r)}}async function kw(n,e,t){const s=K(n);try{const r=await(function(o,l){const u=K(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return u.mutationQueue.lookupMutationBatch(d,l).next((g=>(te(g!==null,37113),f=g.keys(),u.mutationQueue.removeMutationBatch(d,g)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,l))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>u.localDocuments.getDocuments(d,f)))}))})(s.localStore,e);pf(s,e,t),ff(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await dr(s,r)}catch(r){await ss(r)}}function ff(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function pf(n,e,t){const s=K(n);let r=s.Ru[s.currentUser.toKey()];if(r){const i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function lo(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||mf(n,s)}))}function mf(n,e){n.Iu.delete(e.path.canonicalString());const t=n.du.get(e);t!==null&&(Ho(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Zo(n))}function $u(n,e,t){for(const s of t)s instanceof cf?(n.Au.addReference(s.key,e),Dw(n,s)):s instanceof uf?(L(Xo,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||mf(n,s.key)):q(19791,{yu:s})}function Dw(n,e){const t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(L(Xo,"New document in limbo: "+t),n.Iu.add(s),Zo(n))}function Zo(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){const e=n.Iu.values().next().value;n.Iu.delete(e);const t=new U(ie.fromString(e)),s=n.mu.next();n.Eu.set(s,new ww(t)),n.du=n.du.insert(t,s),Zd(n.remoteStore,new zt(lt(Oo(t.path)),s,"TargetPurposeLimboResolution",Ci.ue))}}async function dr(n,e,t){const s=K(n),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((l,u)=>{o.push(s.gu(u,e,t).then((d=>{var f;if((d||t)&&s.isPrimaryClient){const g=d?!d.fromCache:(f=t==null?void 0:t.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;s.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(d){r.push(d);const g=qo.Es(u.targetId,d);i.push(g)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(u,d){const f=K(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>k.forEach(d,(_=>k.forEach(_.Is,(R=>f.persistence.referenceDelegate.addReference(g,_.targetId,R))).next((()=>k.forEach(_.ds,(R=>f.persistence.referenceDelegate.removeReference(g,_.targetId,R)))))))))}catch(g){if(!rs(g))throw g;L(Bo,"Failed to update sequence numbers: "+g)}for(const g of d){const _=g.targetId;if(!g.fromCache){const R=f.Fs.get(_),C=R.snapshotVersion,x=R.withLastLimboFreeSnapshotVersion(C);f.Fs=f.Fs.insert(_,x)}}})(s.localStore,i))}async function Nw(n,e){const t=K(n);if(!t.currentUser.isEqual(e)){L(Xo,"User change. New user:",e.toKey());const s=await Qd(t.localStore,e);t.currentUser=e,(function(i,o){i.Vu.forEach((l=>{l.forEach((u=>{u.reject(new O(P.CANCELLED,o))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await dr(t,s.Bs)}}function Vw(n,e){const t=K(n),s=t.Eu.get(e);if(s&&s.lu)return Y().add(s.key);{let r=Y();const i=t.Tu.get(e);if(!i)return r;for(const o of i){const l=t.Pu.get(o);r=r.unionWith(l.view.tu)}return r}}function gf(n){const e=K(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=df.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Vw.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Pw.bind(null,e),e.hu.J_=gw.bind(null,e.eventManager),e.hu.pu=_w.bind(null,e.eventManager),e}function Mw(n){const e=K(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Cw.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=kw.bind(null,e),e}class gi{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=$i(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return $0(this.persistence,new O0,e.initialUser,this.serializer)}Du(e){return new Kd(zo.Vi,this.serializer)}bu(e){return new H0}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}gi.provider={build:()=>new gi};class Ow extends gi{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){te(this.persistence.referenceDelegate instanceof pi,46915);const s=this.persistence.referenceDelegate.garbageCollector;return new w0(s,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?ze.withCacheSize(this.cacheSizeBytes):ze.DEFAULT;return new Kd((s=>pi.Vi(s,t)),this.serializer)}}class co{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Lu(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=Nw.bind(null,this.syncEngine),await fw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new mw})()}createDatastore(e){const t=$i(e.databaseInfo.databaseId),s=(function(i){return new J0(i)})(e.databaseInfo);return(function(i,o,l,u){return new ew(i,o,l,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,o,l){return new nw(s,r,i,o,l)})(this.localStore,this.datastore,e.asyncQueue,(t=>Lu(this.syncEngine,t,0)),(function(){return Du.C()?new Du:new W0})())}createSyncEngine(e,t){return(function(r,i,o,l,u,d,f){const g=new Ew(r,i,o,l,u,d);return f&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){const i=K(r);L(yn,"RemoteStore shutting down."),i.Ia.add(5),await hr(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}co.provider={build:()=>new co};/**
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
 */class _f{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):St("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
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
 */const en="FirestoreClient";class xw{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=Me.UNAUTHENTICATED,this.clientId=Co.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{L(en,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>(L(en,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Et;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const s=Jo(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}}async function Oa(n,e){n.asyncQueue.verifyOperationInProgress(),L(en,"Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await Qd(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Kt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{L("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Kt("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function Fu(n,e){n.asyncQueue.verifyOperationInProgress();const t=await Lw(n);L(en,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Vu(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Vu(e.remoteStore,r))),n._onlineComponents=e}async function Lw(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L(en,"Using user provided OfflineComponentProvider");try{await Oa(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===P.FAILED_PRECONDITION||r.code===P.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Kt("Error using user provided cache. Falling back to memory cache: "+t),await Oa(n,new gi)}}else L(en,"Using default OfflineComponentProvider"),await Oa(n,new Ow(void 0));return n._offlineComponents}async function vf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L(en,"Using user provided OnlineComponentProvider"),await Fu(n,n._uninitializedComponentsProvider._online)):(L(en,"Using default OnlineComponentProvider"),await Fu(n,new co))),n._onlineComponents}function $w(n){return vf(n).then((e=>e.syncEngine))}async function yf(n){const e=await vf(n),t=e.eventManager;return t.onListen=Tw.bind(null,e.syncEngine),t.onUnlisten=Aw.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=bw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Sw.bind(null,e.syncEngine),t}function Fw(n,e,t={}){const s=new Et;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const f=new _f({next:_=>{f.Ou(),o.enqueueAndForget((()=>of(i,g)));const R=_.docs.has(l);!R&&_.fromCache?d.reject(new O(P.UNAVAILABLE,"Failed to get document because the client is offline.")):R&&_.fromCache&&u&&u.source==="server"?d.reject(new O(P.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(_)},error:_=>d.reject(_)}),g=new lf(Oo(l.path),f,{includeMetadataChanges:!0,ka:!0});return af(i,g)})(await yf(n),n.asyncQueue,e,t,s))),s.promise}function Uw(n,e,t={}){const s=new Et;return n.asyncQueue.enqueueAndForget((async()=>(function(i,o,l,u,d){const f=new _f({next:_=>{f.Ou(),o.enqueueAndForget((()=>of(i,g))),_.fromCache&&u.source==="server"?d.reject(new O(P.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(_)},error:_=>d.reject(_)}),g=new lf(l,f,{includeMetadataChanges:!0,ka:!0});return af(i,g)})(await yf(n),n.asyncQueue,e,t,s))),s.promise}/**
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
 */function wf(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const Uu=new Map;/**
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
 */const Ef="firestore.googleapis.com",ju=!0;class zu{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new O(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Ef,this.ssl=ju}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:ju;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Gd;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<v0)throw new O(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}ny("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=wf((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new O(P.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class ji{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new zu({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new O(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new O(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new zu(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Gv;switch(s.type){case"firstParty":return new Yv(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new O(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const s=Uu.get(t);s&&(L("ComponentProvider","Removing Datastore"),Uu.delete(t),s.terminate())})(this),Promise.resolve()}}function jw(n,e,t,s={}){var r;n=nt(n,ji);const i=es(e),o=n._getSettings(),l=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(ah(`https://${u}`),oh("Firestore",!0)),o.host!==Ef&&o.host!==u&&Kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const d=Object.assign(Object.assign({},o),{host:u,ssl:i,emulatorOptions:s});if(!bt(d,l)&&(n._setSettings(d),s.mockUserToken)){let f,g;if(typeof s.mockUserToken=="string")f=s.mockUserToken,g=Me.MOCK_USER;else{f=Yp(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);const _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new O(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Me(_)}n._authCredentials=new Kv(new rd(f,g))}}/**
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
 */class Sn{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new Sn(this.firestore,e,this._query)}}class me{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Gt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new me(this.firestore,e,this._key)}toJSON(){return{type:me._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(or(t,me._jsonSchema))return new me(e,s||null,new U(ie.fromString(t.referencePath)))}}me._jsonSchemaVersion="firestore/documentReference/1.0",me._jsonSchema={type:Ee("string",me._jsonSchemaVersion),referencePath:Ee("string")};class Gt extends Sn{constructor(e,t,s){super(e,t,Oo(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new me(this.firestore,null,new U(e))}withConverter(e){return new Gt(this.firestore,e,this._path)}}function Ys(n,e,...t){if(n=ae(n),ad("collection","path",e),n instanceof ji){const s=ie.fromString(e,...t);return tu(s),new Gt(n,null,s)}{if(!(n instanceof me||n instanceof Gt))throw new O(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(ie.fromString(e,...t));return tu(s),new Gt(n.firestore,null,s)}}function xe(n,e,...t){if(n=ae(n),arguments.length===1&&(e=Co.newId()),ad("doc","path",e),n instanceof ji){const s=ie.fromString(e,...t);return eu(s),new me(n,null,new U(s))}{if(!(n instanceof me||n instanceof Gt))throw new O(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const s=n._path.child(ie.fromString(e,...t));return eu(s),new me(n.firestore,n instanceof Gt?n.converter:null,new U(s))}}/**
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
 */const qu="AsyncQueue";class Bu{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Yd(this,"async_queue_retry"),this.oc=()=>{const s=Ma();s&&L(qu,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;const t=Ma();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Ma();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Et;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!rs(e))throw e;L(qu,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,St("INTERNAL UNHANDLED ERROR: ",Hu(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const r=Qo.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&q(47125,{hc:Hu(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function Hu(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}class Rn extends ji{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new Bu,this._persistenceKey=(r==null?void 0:r.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new Bu(e),this._firestoreClient=void 0,await e}}}function zw(n,e){const t=typeof n=="object"?n:hh(),s=typeof n=="string"?n:oi,r=go(t,"firestore").getImmediate({identifier:s});if(!r._initialized){const i=Qp("firestore");i&&jw(r,...i)}return r}function zi(n){if(n._terminated)throw new O(P.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||qw(n),n._firestoreClient}function qw(n){var e,t,s;const r=n._freezeSettings(),i=(function(l,u,d,f){return new py(l,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,wf(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new xw(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}})(n._componentsProvider))}/**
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
 */class Qe{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Qe(Pe.fromBase64String(e))}catch(t){throw new O(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Qe(Pe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Qe._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(or(e,Qe._jsonSchema))return Qe.fromBase64String(e.bytes)}}Qe._jsonSchemaVersion="firestore/bytes/1.0",Qe._jsonSchema={type:Ee("string",Qe._jsonSchemaVersion),bytes:Ee("string")};/**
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
 */class fr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new O(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Re(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class as{constructor(e){this._methodName=e}}/**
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
 */class ut{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new O(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new O(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Q(this._lat,e._lat)||Q(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ut._jsonSchemaVersion}}static fromJSON(e){if(or(e,ut._jsonSchema))return new ut(e.latitude,e.longitude)}}ut._jsonSchemaVersion="firestore/geoPoint/1.0",ut._jsonSchema={type:Ee("string",ut._jsonSchemaVersion),latitude:Ee("number"),longitude:Ee("number")};/**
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
 */class ht{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ht._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(or(e,ht._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new ht(e.vectorValues);throw new O(P.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ht._jsonSchemaVersion="firestore/vectorValue/1.0",ht._jsonSchema={type:Ee("string",ht._jsonSchemaVersion),vectorValues:Ee("object")};/**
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
 */const Bw=/^__.*__$/;class Hw{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new sn(e,this.data,this.fieldMask,t,this.fieldTransforms):new cr(e,this.data,t,this.fieldTransforms)}}class Tf{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new sn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function bf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw q(40011,{Ec:n})}}class qi{constructor(e,t,s,r,i,o){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new qi(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;const s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return _i(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(bf(this.Ec)&&Bw.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class Ww{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||$i(e)}Dc(e,t,s,r=!1){return new qi({Ec:e,methodName:t,bc:s,path:Re.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Bi(n){const e=n._freezeSettings(),t=$i(n._databaseId);return new Ww(n._databaseId,!!e.ignoreUndefinedProperties,t)}function If(n,e,t,s,r,i={}){const o=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);sl("Data must be an object, but it was:",o,s);const l=Pf(s,o);let u,d;if(i.merge)u=new Ke(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const _=uo(e,g,t);if(!o.contains(_))throw new O(P.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);kf(f,_)||f.push(_)}u=new Ke(f),d=o.fieldTransforms.filter((g=>u.covers(g.field)))}else u=null,d=o.fieldTransforms;return new Hw(new Be(l),u,d)}class Hi extends as{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Hi}}function Af(n,e,t){return new qi({Ec:3,bc:e.settings.bc,methodName:n._methodName,mc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class el extends as{_toFieldTransform(e){return new Lo(e.path,new Js)}isEqual(e){return e instanceof el}}class tl extends as{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=Af(this,e,!0),s=this.vc.map((i=>Pn(i,t))),r=new Kn(s);return new Lo(e.path,r)}isEqual(e){return e instanceof tl&&bt(this.vc,e.vc)}}class nl extends as{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=Af(this,e,!0),s=this.vc.map((i=>Pn(i,t))),r=new Qn(s);return new Lo(e.path,r)}isEqual(e){return e instanceof nl&&bt(this.vc,e.vc)}}function Sf(n,e,t,s){const r=n.Dc(1,e,t);sl("Data must be an object, but it was:",r,s);const i=[],o=Be.empty();nn(s,((u,d)=>{const f=rl(e,u,t);d=ae(d);const g=r.gc(f);if(d instanceof Hi)i.push(f);else{const _=Pn(d,g);_!=null&&(i.push(f),o.set(f,_))}}));const l=new Ke(i);return new Tf(o,l,r.fieldTransforms)}function Rf(n,e,t,s,r,i){const o=n.Dc(1,e,t),l=[uo(e,s,t)],u=[r];if(i.length%2!=0)throw new O(P.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<i.length;_+=2)l.push(uo(e,i[_])),u.push(i[_+1]);const d=[],f=Be.empty();for(let _=l.length-1;_>=0;--_)if(!kf(d,l[_])){const R=l[_];let C=u[_];C=ae(C);const x=o.gc(R);if(C instanceof Hi)d.push(R);else{const N=Pn(C,x);N!=null&&(d.push(R),f.set(R,N))}}const g=new Ke(d);return new Tf(f,g,o.fieldTransforms)}function Gw(n,e,t,s=!1){return Pn(t,n.Dc(s?4:3,e))}function Pn(n,e){if(Cf(n=ae(n)))return sl("Unsupported field value:",e,n),Pf(n,e);if(n instanceof as)return(function(s,r){if(!bf(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);const i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){const i=[];let o=0;for(const l of s){let u=Pn(l,r.yc(o));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),o++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=ae(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Ly(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const i=ce.fromDate(s);return{timestampValue:fi(r.serializer,i)}}if(s instanceof ce){const i=new ce(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:fi(r.serializer,i)}}if(s instanceof ut)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Qe)return{bytesValue:Ud(r.serializer,s._byteString)};if(s instanceof me){const i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Uo(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof ht)return(function(o,l){return{mapValue:{fields:{[md]:{stringValue:gd},[li]:{arrayValue:{values:o.toArray().map((d=>{if(typeof d!="number")throw l.wc("VectorValues must only contain numeric values.");return xo(l.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Pi(s)}`)})(n,e)}function Pf(n,e){const t={};return cd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):nn(n,((s,r)=>{const i=Pn(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Cf(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ce||n instanceof ut||n instanceof Qe||n instanceof me||n instanceof as||n instanceof ht)}function sl(n,e,t){if(!Cf(t)||!od(t)){const s=Pi(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function uo(n,e,t){if((e=ae(e))instanceof fr)return e._internalPath;if(typeof e=="string")return rl(n,e);throw _i("Field path arguments must be of type string or ",n,!1,void 0,t)}const Kw=new RegExp("[~\\*/\\[\\]]");function rl(n,e,t){if(e.search(Kw)>=0)throw _i(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new fr(...e.split("."))._internalPath}catch{throw _i(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function _i(n,e,t,s,r){const i=s&&!s.isEmpty(),o=r!==void 0;let l=`Function ${e}() called with invalid data`;t&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(i||o)&&(u+=" (found",i&&(u+=` in field ${s}`),o&&(u+=` in document ${r}`),u+=")"),new O(P.INVALID_ARGUMENT,l+n+u)}function kf(n,e){return n.some((t=>t.isEqual(e)))}/**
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
 */class Df{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new me(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Qw(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(il("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class Qw extends Df{data(){return super.data()}}function il(n,e){return typeof e=="string"?rl(n,e):e instanceof fr?e._internalPath:e._delegate._internalPath}/**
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
 */function Jw(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new O(P.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class al{}class Nf extends al{}function Xs(n,e,...t){let s=[];e instanceof al&&s.push(e),s=s.concat(t),(function(i){const o=i.filter((u=>u instanceof ol)).length,l=i.filter((u=>u instanceof Wi)).length;if(o>1||o>0&&l>0)throw new O(P.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(const r of s)n=r._apply(n);return n}class Wi extends Nf{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new Wi(e,t,s)}_apply(e){const t=this._parse(e);return Mf(e._query,t),new Sn(e.firestore,e.converter,eo(e._query,t))}_parse(e){const t=Bi(e.firestore);return(function(i,o,l,u,d,f,g){let _;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new O(P.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){Gu(g,f);const C=[];for(const x of g)C.push(Wu(u,i,x));_={arrayValue:{values:C}}}else _=Wu(u,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||Gu(g,f),_=Gw(l,o,g,f==="in"||f==="not-in");return we.create(d,f,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Xn(n,e,t){const s=e,r=il("where",n);return Wi._create(r,s,t)}class ol extends al{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new ol(e,t)}_parse(e){const t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:st.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let o=r;const l=i.getFlattenedFilters();for(const u of l)Mf(o,u),o=eo(o,u)})(e._query,t),new Sn(e.firestore,e.converter,eo(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class ll extends Nf{constructor(e,t,s){super(),this.type=e,this._limit=t,this._limitType=s}static _create(e,t,s){return new ll(e,t,s)}_apply(e){return new Sn(e.firestore,e.converter,hi(e._query,this._limit,this._limitType))}}function Vf(n){return sy("limit",n),ll._create("limit",n,"F")}function Wu(n,e,t){if(typeof(t=ae(t))=="string"){if(t==="")throw new O(P.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Id(e)&&t.indexOf("/")!==-1)throw new O(P.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const s=e.path.child(ie.fromString(t));if(!U.isDocumentKey(s))throw new O(P.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return cu(n,new U(s))}if(t instanceof me)return cu(n,t._key);throw new O(P.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Pi(t)}.`)}function Gu(n,e){if(!Array.isArray(n)||n.length===0)throw new O(P.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Mf(n,e){const t=(function(r,i){for(const o of r)for(const l of o.getFlattenedFilters())if(i.indexOf(l.op)>=0)return l.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new O(P.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new O(P.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Yw{convertValue(e,t="none"){switch(Xt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return pe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Yt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw q(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const s={};return nn(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;const i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[li].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>pe(o.doubleValue)));return new ht(i)}convertGeoPoint(e){return new ut(pe(e.latitude),pe(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const s=Di(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Gs(e));default:return null}}convertTimestamp(e){const t=Jt(e);return new ce(t.seconds,t.nanos)}convertDocumentKey(e,t){const s=ie.fromString(e);te(Wd(s),9688,{name:e});const r=new Ks(s.get(1),s.get(3)),i=new U(s.popFirst(5));return r.isEqual(t)||St(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function Of(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}class Vs{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class dn extends Df{constructor(e,t,s,r,i,o){super(e,t,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Jr(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const s=this._document.data.field(il("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new O(P.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=dn._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}dn._jsonSchemaVersion="firestore/documentSnapshot/1.0",dn._jsonSchema={type:Ee("string",dn._jsonSchemaVersion),bundleSource:Ee("string","DocumentSnapshot"),bundleName:Ee("string"),bundle:Ee("string")};class Jr extends dn{data(e={}){return super.data(e)}}class qn{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new Vs(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Jr(this._firestore,this._userDataWriter,s.key,s,new Vs(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new O(P.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((l=>{const u=new Jr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Vs(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((l=>i||l.type!==3)).map((l=>{const u=new Jr(r._firestore,r._userDataWriter,l.doc.key,l.doc,new Vs(r._snapshot.mutatedKeys.has(l.doc.key),r._snapshot.fromCache),r.query.converter);let d=-1,f=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),f=o.indexOf(l.doc.key)),{type:Xw(l.type),doc:u,oldIndex:d,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new O(P.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=qn._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Co.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function Xw(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q(61501,{type:n})}}/**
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
 */function Gi(n){n=nt(n,me);const e=nt(n.firestore,Rn);return Fw(zi(e),n._key).then((t=>Zw(e,n,t)))}qn._jsonSchemaVersion="firestore/querySnapshot/1.0",qn._jsonSchema={type:Ee("string",qn._jsonSchemaVersion),bundleSource:Ee("string","QuerySnapshot"),bundleName:Ee("string"),bundle:Ee("string")};class xf extends Yw{constructor(e){super(),this.firestore=e}convertBytes(e){return new Qe(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new me(this.firestore,null,t)}}function Zs(n){n=nt(n,Sn);const e=nt(n.firestore,Rn),t=zi(e),s=new xf(e);return Jw(n._query),Uw(t,n._query).then((r=>new qn(e,s,n,r)))}function Ki(n,e,t){n=nt(n,me);const s=nt(n.firestore,Rn),r=Of(n.converter,e,t);return Qi(s,[If(Bi(s),"setDoc",n._key,r,n.converter!==null,t).toMutation(n._key,He.none())])}function Lf(n,e,t,...s){n=nt(n,me);const r=nt(n.firestore,Rn),i=Bi(r);let o;return o=typeof(e=ae(e))=="string"||e instanceof fr?Rf(i,"updateDoc",n._key,e,t,s):Sf(i,"updateDoc",n._key,e),Qi(r,[o.toMutation(n._key,He.exists(!0))])}function hn(n){return Qi(nt(n.firestore,Rn),[new xi(n._key,He.none())])}function Qi(n,e){return(function(s,r){const i=new Et;return s.asyncQueue.enqueueAndForget((async()=>Rw(await $w(s),r,i))),i.promise})(zi(n),e)}function Zw(n,e,t){const s=t.docs.get(e._key),r=new xf(n);return new dn(n,r,e._key,s,new Vs(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */class eE{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Bi(e)}set(e,t,s){this._verifyNotCommitted();const r=xa(e,this._firestore),i=Of(r.converter,t,s),o=If(this._dataReader,"WriteBatch.set",r._key,i,r.converter!==null,s);return this._mutations.push(o.toMutation(r._key,He.none())),this}update(e,t,s,...r){this._verifyNotCommitted();const i=xa(e,this._firestore);let o;return o=typeof(t=ae(t))=="string"||t instanceof fr?Rf(this._dataReader,"WriteBatch.update",i._key,t,s,r):Sf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,He.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=xa(e,this._firestore);return this._mutations=this._mutations.concat(new xi(t._key,He.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new O(P.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function xa(n,e){if((n=ae(n)).firestore!==e)throw new O(P.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}function os(){return new el("serverTimestamp")}function tE(...n){return new tl("arrayUnion",n)}function nE(...n){return new nl("arrayRemove",n)}/**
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
 */function sE(n){return zi(n=nt(n,Rn)),new eE(n,(e=>Qi(n,e)))}(function(e,t=!0){(function(r){ns=r})(ts),Bn(new pn("firestore",((s,{instanceIdentifier:r,options:i})=>{const o=s.getProvider("app").getImmediate(),l=new Rn(new Qv(s.getProvider("auth-internal")),new Xv(o,s.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new O(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ks(d.options.projectId,f)})(o,r),o);return i=Object.assign({useFetchStreams:t},i),l._setSettings(i),l}),"PUBLIC").setMultipleInstances(!0)),Ht(Qc,Jc,e),Ht(Qc,Jc,"esm2017")})();var rE="firebase",iE="11.10.0";/**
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
 */Ht(rE,iE,"app");const $f={apiKey:"AIzaSyDYIuvL1DfwD6ZpZjWszqmplZx7t6l-OI8",authDomain:"appflora-89bd7.firebaseapp.com",projectId:"appflora-89bd7",storageBucket:"appflora-89bd7.firebasestorage.app",messagingSenderId:"820942688833",appId:"1:820942688833:web:00d44dcd3e64a541156cc0"},Ku=Object.entries($f).filter(([,n])=>!n).map(([n])=>n);if(Ku.length)throw new Error(`Configuração Firebase em falta: ${Ku.join(", ")}`);const Ff=uh($f),Te=Hv(Ff),fe=zw(Ff);(function(){function n(e){const t=document.getElementById("app");if(!t||t.dataset.fatal)return;t.dataset.fatal="1",document.body.classList.remove("authed"),t.innerHTML='<div style="max-width:520px;margin:10vh auto;padding:24px;font-family:system-ui,sans-serif;color:#14221a"><h1 style="font-size:24px;margin:0 0 8px">A app não conseguiu abrir</h1><p style="color:#617268;margin:0 0 16px">Houve um erro ao arrancar. Os teus dados guardados neste browser não foram apagados.</p><pre style="white-space:pre-wrap;background:#e8f0e9;padding:12px;border-radius:12px;font-size:13px"></pre><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="fx-r" style="padding:12px 18px;border:0;border-radius:999px;background:#2a6b49;color:#fff;font:inherit;cursor:pointer">Tentar de novo</button><button id="fx-d" style="padding:12px 18px;border:0;border-radius:999px;background:#d8efe0;color:#2a6b49;font:inherit;cursor:pointer">Descarregar cópia dos dados</button><button id="fx-x" style="padding:12px 18px;border:0;border-radius:999px;background:#fbeccf;color:#a85f0e;font:inherit;cursor:pointer">Repor dados deste browser</button></div></div>',t.querySelector("pre").textContent=String(e);const s=r=>document.getElementById(r);s("fx-r").onclick=()=>location.reload(),s("fx-d").onclick=()=>{const r={};for(let l=0;l<localStorage.length;l++){const u=localStorage.key(l);r[u]=localStorage.getItem(u)}const i=URL.createObjectURL(new Blob([JSON.stringify(r)],{type:"application/json"})),o=document.createElement("a");o.href=i,o.download="floracabinet-dados-brutos.json",document.body.appendChild(o),o.click(),o.remove()},s("fx-x").onclick=()=>{if(confirm("Apagar os dados guardados deste browser (plantas, contas e sessão) e recomeçar?")){const r=[];for(let i=0;i<localStorage.length;i++)r.push(localStorage.key(i));r.forEach(i=>{/^fc/.test(i)&&localStorage.removeItem(i)}),location.reload()}}}window.addEventListener("error",e=>{window.__fcReady||n((e.message||"Erro")+(e.filename?" ("+e.filename.split("/").pop()+":"+e.lineno+")":""))})})();const aE={edit:"M4 20h4L19 9l-4-4L4 16zM13 7l4 4",search:"M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4",x:"M6 6l12 12M18 6L6 18",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",eyeoff:"M3 3l18 18M10.600 6.200A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.200 3.900M6.600 6.600C3.600 8.400 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1M9.900 9.900a3 3 0 004.200 4.200",user:"M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",moon:"M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z",lock:"M6 11h12v9H6zM8 11V8a4 4 0 018 0v3",info:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01",trash:"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13",bulb:"M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500V16h8v-2.500A6 6 0 0012 3z",out:"M9 4H5v16h4M16 8l4 4-4 4M20 12H9",img:"M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4",home:"M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10",box:"M3 4h18v4H3zM5 8v12h14V8M10 12h4",plant:"M4 4h16v16H4zM12 17v-6M12 11c0-3 2-4 4-4 0 3-2 4-4 4zM12 13c0-2-1.500-3-3.500-3 0 2.500 1.500 3 3.500 3z",sl:"M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6",scan:"M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 8h3v3H8zM13 13h3v3h-3z",bell:"M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4",drop:"M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z",ok:"M5 12l5 5 9-10",clock:"M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2",sun:"M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5",wind:"M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7",th:"M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v6",cam:"M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",back:"M19 12H5M11 6l-6 6 6 6",heart:"M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z",gear:"M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1.500-3-2 .5-1.500-1.500.5-2-3-1.500L12 5 10 3.500 7 5l.5 2L6 8.500l-2-.5L2.500 11l2 1v1l-2 1L4 17l2-.5L7.500 18l-.5 2 3 1.500L12 20l2 1.500 3-1.500-.5-2 1.500-1.500 2 .5L21 14l-2-1z",plus:"M12 5v14M5 12h14",hist:"M3 12a9 9 0 109-9 9 9 0 00-7 3.500L3 8M3 3v5h5M12 8v4l3 2",refresh:"M20 11a8 8 0 10-2.5 5.6M20 4v7h-7",leaf:"M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8",flask:"M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3",up:"M12 19V5M6 11l6-6 6 6",dn:"M12 5v14M6 13l6 6 6-6",lay:"M4 5h16v14H4zM9 5v14M15 5v14",fan:"M12 12m-1 0a1 1 0 102 0 1 1 0 10-2 0M12 11C9 6 11 3 14 4c2 1 1 5-2 7zM13 12c5-3 8-1 7 2-1 2-5 1-7-2zM12 13c3 5 1 8-2 7-2-1-1-5 2-7zM11 12C6 15 3 13 4 10c1-2 5-1 7 2z",bm:"M6 3h12v18l-6-4-6 4zM12 8v4M10 10h4",tag:"M12 3l1.500 5 5 1.500-5 1.500L12 16l-1.500-5-5-1.500 5-1.500z",bad:"M5 19L19 5M7 5l12 12-2 2L5 7z",cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",cl:"M15 6l-6 6 6 6",cr:"M9 6l6 6-6 6",users:"M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 3.5a4 4 0 010 7.5M18 14a6 6 0 014 7",send:"M4 12l16-8-6 16-3-7z",at:"M16 12a4 4 0 10-1.2 2.8M16 8v5a2.5 2.5 0 005 0v-1a9 9 0 10-3.5 7.1"},D=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${aE[n]}"/></svg>`,$=n=>String(n??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),et={monstera:'<path d="M50 92C18 82 6 54 20 30 28 17 42 12 50 15c8-3 22 2 30 15 14 24 2 52-30 62z" fill="#3f8a5c"/><path d="M50 92V22M50 42l-20 7M50 42l20 7M50 60l-22 8M50 60l22 8" stroke="#e6f2e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',alocasia:'<path d="M50 8C72 30 82 62 50 94 18 62 28 30 50 8z" fill="#2f5d45"/><path d="M50 14V90M50 40l-15 14M50 40l15 14M50 62l-10 10M50 62l10 10" stroke="#d3e5d7" stroke-width="2.5" fill="none" stroke-linecap="round"/>',philo:'<path d="M50 92C20 72 6 50 18 30c10-14 26-8 32 6 6-14 22-20 32-6 12 20-2 42-32 62z" fill="#4d8f5f"/><path d="M50 92V38M50 58l-15-11M50 58l15-11" stroke="#e1efdc" stroke-width="3" fill="none" stroke-linecap="round"/>'},Ms=n=>Object.assign({steps:["Toca no substrato: se os primeiros centímetros estiverem secos, é altura de regar.","Rega devagar e de forma uniforme, até escorrer pelos furos de drenagem.","Deixa escorrer 15 minutos e despeja a água do prato.","Evita molhar as folhas ao fim do dia, para prevenir fungos."],sede:["Folhas a enrolar ou murchas","Substrato a afastar-se do vaso","Pontas castanhas e secas"],exc:["Folhas amarelas e moles","Cheiro a mofo no substrato","Pequenos mosquitos no vaso"],tox:"Tóxica para animais e crianças se ingerida (oxalato de cálcio). Mantém fora do seu alcance."},n),Fr={1:Ms({luz:"Luz brilhante indireta, sem sol direto",temp:"18–27°C",hum:"60–80%",freq:"A cada 5–7 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite, fibra de coco e turfa",fert:"NPK 10-10-10 a 25%, de 2 em 2 semanas na primavera e verão",dicas:["No inverno pode entrar em dormência: reduz a rega e não entres em pânico se perder folhas.","Gosta de humidade alta: agrupa plantas ou usa o humidificador.","Limpa as folhas com um pano húmido."],probs:["Pontas secas: humidade baixa","Folhas amarelas: excesso de rega","Teias finas: ácaros, isola e limpa a planta"]}),2:Ms({luz:"Luz brilhante indireta; tolera luz média",temp:"18–30°C",hum:"50–70%",freq:"A cada 7–10 dias",agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:"Quando os 3–5 cm de topo estiverem secos",subs:"Mistura arejada com casca de pinheiro, perlite e composto",fert:"Fertilizante equilibrado diluído, de 3 em 3 semanas na época de crescimento",dicas:["Dá-lhe um tutor de musgo para folhas maiores e mais fendidas.","Roda o vaso para um crescimento uniforme.","Limpa o pó das folhas para melhorar a luz captada."],probs:["Folhas sem fendas: pouca luz","Pontas castanhas: ar seco","Folhas caídas: sede ou excesso de rega"]}),3:Ms({luz:"Luz média a brilhante indireta",temp:"18–28°C",hum:"60–80%",freq:"A cada 4–6 dias",agua:"Desmineralizada ou da chuva, à temperatura ambiente",teste:"Quando os 2–3 cm de topo estiverem secos",subs:"Fibra de coco, casca de pinheiro, perlite e carvão hortícola",fert:"Fertilizante diluído a 25% de 2 em 2 semanas",dicas:["Gosta de trepar: usa um tutor de musgo para folhas maiores.","Borrifar ajuda, mas não substitui a humidade do ar.","As folhas novas saem aveludadas: evita tocar-lhes."],probs:["Folhas pequenas: falta de apoio ou luz","Bordos castanhos: ar seco","Amarelecimento: excesso de rega"]}),4:Ms({luz:"Luz brilhante indireta; sol direto queima as áreas claras",temp:"20–28°C",hum:"60–70%",freq:"A cada 6–8 dias",agua:"Desmineralizada com pH 6.0–6.5",teste:"Quando os 3–4 cm de topo estiverem secos",subs:"Muito arejado: casca de pinheiro, perlite e fibra de coco",fert:"NPK 10-10-10 a 25% de 2 em 2 semanas na época de crescimento",dicas:["Se as folhas ficarem mais verdes, aumenta a luz indireta.","Corta folhas totalmente brancas: não fazem fotossíntese.","Mantém o ar a circular para evitar fungos."],probs:["Manchas castanhas: sol direto","Folhas verdes: pouca luz","Pontas secas: humidade baixa"]})},oE=()=>{const n=new Date().getHours();return n<12?"Bom dia":n<20?"Boa tarde":"Boa noite"},Qu=["Roda os vasos um quarto de volta por semana para crescerem de forma uniforme.","Água à temperatura ambiente evita choques nas raízes.","Limpa as folhas grandes com um pano húmido: respiram melhor.","Em dias quentes, verifica o substrato mais cedo.","Folhas novas pequenas? Aumenta a luz indireta.","Nunca deixes água parada no prato do vaso.","Fertiliza só na época de crescimento: primavera e verão."],lE=n=>{const t=+(2*Math.PI*34).toFixed(1);return`<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" class="rt"/><circle cx="42" cy="42" r="34" class="rf" style="--c:${t}" stroke-dasharray="${t}" stroke-dashoffset="${(t*(1-n/100)).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" class="rn">${Math.round(n)}%</text></svg>`},vi=(n,e,t,s)=>`<label class="field"><span>${e}</span><div class="pw"><input id="${n}" type="password" placeholder="${t}" autocomplete="${s}" required><button type="button" class="eye" data-a="eye" data-t="${n}" aria-label="Mostrar palavra-passe">${D("eye")}</button></div></label>`;function cE(n){const e=n.getBoundingClientRect(),t=document.createElement("div");t.className="splash",t.style.left=e.left+e.width/2+"px",t.style.top=e.top+e.height/2+"px",t.innerHTML=Array.from({length:8},(s,r)=>`<i style="--a:${r*45}deg;--d:${34+r%3*14}px"></i>`).join(""),document.body.appendChild(t),setTimeout(()=>t.remove(),900)}function uE(n,e,t){const s=new Image;s.onload=()=>{const r=Math.min(1,e/Math.max(s.width,s.height)),i=document.createElement("canvas");i.width=Math.round(s.width*r),i.height=Math.round(s.height*r),i.getContext("2d").drawImage(s,0,0,i.width,i.height),t(i.toDataURL("image/jpeg",.82))},s.src=n}function hE(){const n={login:["Entrar","Que bom ver-te de novo","Entra para acompanhar o armário e o cuidado das plantas."],signup:["Criar conta","Criar conta","Configura o teu perfil e começa a cuidar do teu ecossistema."],recover:["Recuperar","Recuperar palavra-passe","Recebe um link de redefinição no teu e-mail."]},e=m.authView in n?m.authView:"login",t=n[e];return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${et.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${et.philo}</svg><svg class="deco a3" viewBox="0 0 100 100">${et.alocasia}</svg><h2>O teu pequeno jardim interior, sempre cuidado.</h2><p>Acompanha a rega, a luz e a saúde de cada planta num só lugar.</p></div><div class="auth-pane"><div class="auth-card"><button class="ib auth-theme" data-a="theme-cycle" aria-label="Alternar tema claro/escuro">${D(Wf()?"sun":"moon")}</button>
 <div class="auth-brand"><div class="brand-mark">${D("plant")}</div><div><div class="lbl auth-kicker">FloraCabinet</div><div class="auth-title">${t[1]}</div></div></div><p class="auth-subtitle">${t[2]}</p>
 <div class="auth-tabs">${Object.keys(n).map(s=>`<button class="auth-tab ${e===s?"active":""}" data-a="auth-mode" data-v="${s}">${n[s][0]}</button>`).join("")}</div>
 ${e==="login"?`<form class="auth-form" id="login-form"><label class="field"><span>E-mail</span><input id="login-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${vi("login-password","Palavra-passe","••••••••","current-password")}<button class="btn w auth-btn" type="submit" data-a="auth-login">${D("ok")}Entrar</button></form>`:""}
 ${e==="signup"?`<form class="auth-form" id="signup-form"><label class="field"><span>Nome</span><input id="signup-name" type="text" placeholder="Sofia Silva" autocomplete="name" required></label><label class="field"><span>E-mail</span><input id="signup-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${vi("signup-password","Palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn w auth-btn" type="submit" data-a="auth-signup">${D("plant")}Criar conta</button></form>`:""}
 ${e==="recover"?`<form class="auth-form" id="recover-form"><label class="field"><span>E-mail</span><input id="recover-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label><button class="btn soft w auth-btn" type="submit" data-a="auth-recover">${D("drop")}Enviar link de recuperação</button></form>`:""}
 ${e!=="recover"?`<div class="auth-or"><span>ou</span></div><button class="btn ghost w auth-google" type="button" data-a="auth-google"><svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:#4285F4;stroke:none" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path style="fill:#34A853;stroke:none" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0012 23z"/><path style="fill:#FBBC05;stroke:none" d="M5.8 14.2a6.6 6.6 0 010-4.4V7H2.1a11 11 0 000 10z"/><path style="fill:#EA4335;stroke:none" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 002.1 7l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>${e==="signup"?"Criar conta com Google":"Continuar com Google"}</button>`:""}
 <div class="auth-foot"><span>${e==="login"?"Ainda não tens conta?":"Já tens conta?"}</span><button class="inline-action" data-a="auth-mode" data-v="${e==="login"?"signup":"login"}">${e==="login"?"Criar conta":"Entrar agora"}</button></div></div></div></div>`}const cl=()=>$((m.sessionUser&&m.sessionUser.name||"?").trim().charAt(0).toUpperCase()),wn=n=>String(n||"").trim().toLowerCase(),dt=n=>{const e=n||new Date;return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},ue=()=>dt(),wt=(n,e)=>{const[t,s,r]=n.split("-").map(Number);return dt(new Date(t,s-1,r+e))},er=(n,e)=>{const t=s=>{const[r,i,o]=s.split("-").map(Number);return Date.UTC(r,i-1,o)};return Math.round((t(e)-t(n))/864e5)},La=n=>{if(!n)return"—";const[e,t,s]=n.split("-");return s+"/"+t+"/"+e},ho=n=>{const e=Math.round((Date.now()-n)/6e4);if(e<1)return"Agora";if(e<60)return"Há "+e+" min";const t=Math.round(e/60);if(t<24)return"Há "+t+" h";const s=Math.round(t/24);return s===1?"Ontem":"Há "+s+" dias"},dE=n=>{const[e,t,s]=n.split("-").map(Number);return n===ue()?Date.now():new Date(e,t-1,s,12).getTime()},fE=(n,e,t,s,r,i,o)=>Ms({luz:n,temp:e,hum:t,freq:s,agua:"Da torneira deixada a repousar 24h, ou da chuva",teste:r,subs:i,fert:"Fertilizante diluído a 50%, uma vez por mês na época de crescimento",dicas:[o,"Roda o vaso para um crescimento uniforme.","Verifica sempre o substrato antes de regar."],probs:["Folhas amarelas: excesso de rega","Pontas secas: ar seco ou pouca água","Crescimento fraco: pouca luz"]}),Z=["Folhagem tropical","Árvores e arbustos","Suculentas e cactos","Fetos e trepadeiras","Aromáticas","Flores","Outra"],ne=(n,e,t,s,r,i,o,l,u,d,f,g,_)=>({n,cat:e,w:t,art:s,freq:r,ml:i,care:fE(o,l,u,d,f,g,_)}),ve={alocasia:{n:"Alocasia Frydek",cat:Z[0],w:"Alocasia_micholitziana",art:"alocasia",freq:6,ml:150,care:Fr[1]},alocasia_z:ne("Alocasia Zebrina",Z[0],"Alocasia_zebrina","alocasia",6,150,"Luz brilhante indireta","18–27°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro e perlite","Folhas amarelas no inverno são normais: reduz a rega."),monstera:{n:"Monstera deliciosa",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:8,ml:250,care:Fr[2]},monstera_a:ne("Monstera adansonii (queijo-suíço)",Z[0],"Monstera_adansonii","monstera",7,200,"Luz brilhante indireta","18–28°C","50–70%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Arejado, com casca de pinheiro","Dá-lhe um tutor para trepar e ter folhas maiores."),thai:{n:"Monstera Thai Constellation",cat:Z[0],w:"Monstera_deliciosa",art:"monstera",freq:7,ml:150,care:Fr[4]},philo:{n:"Philodendron melanochrysum",cat:Z[0],w:"Philodendron_melanochrysum",art:"philo",freq:5,ml:0,care:Fr[3]},filodendro:ne("Filodendro-coração (P. hederaceum)",Z[0],"Philodendron_hederaceum","philo",7,200,"Luz indireta; tolera pouca luz","16–28°C","40–60%","A cada 6–8 dias","Quando os 3 cm de topo estiverem secos","Universal com perlite","Propaga-se facilmente em água."),calathea:ne("Calateia (Calathea)",Z[0],"Calathea","monstera",5,200,"Luz indireta suave","18–26°C","60–80%","A cada 4–6 dias","Mantém o substrato ligeiramente húmido","Rico e arejado","Usa água sem calcário: é muito sensível."),peperomia:ne("Peperomia",Z[0],"Peperomia","herb",10,100,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando metade do substrato estiver seco","Leve e muito arejado","As folhas carnudas guardam água: evita o excesso."),pilea:ne("Pilea (planta-do-dinheiro)",Z[0],"Pilea_peperomioides","herb",7,120,"Luz brilhante indireta","15–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal e drenante","Roda o vaso para crescer direita."),zamio:ne("Zamioculca",Z[0],"Zamioculcas","monstera",14,150,"Luz indireta; tolera pouca luz","18–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver seco em profundidade","Arejado e drenante","Guarda água nos rizomas: prefere secura."),tradescantia:ne("Tradescância",Z[0],"Tradescantia_zebrina","herb",6,150,"Luz brilhante indireta","12–27°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e leve","Corta as pontas para ficar mais cheia."),espada:ne("Espada-de-São-Jorge",Z[0],"Dracaena_trifasciata","alocasia",14,150,"Pouca a muita luz","15–30°C","30–50%","A cada 14–21 dias","Quando o substrato estiver totalmente seco","Drenante, com areia grossa","Rega pouco: apodrece com excesso de água."),dracena:ne("Dracena (Dracaena)",Z[0],"Dracaena_fragrans","alocasia",10,200,"Luz indireta","16–27°C","40–60%","A cada 8–12 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","É sensível ao flúor: usa água da chuva se puderes."),paz:ne("Lírio-da-paz (Spathiphyllum)",Z[0],"Spathiphyllum","monstera",5,250,"Luz indireta; tolera pouca luz","18–27°C","50–70%","A cada 4–6 dias","Quando o topo estiver seco ou as folhas descaírem ligeiramente","Rico em matéria orgânica, bem drenado","Descai quando tem sede e recupera depois da rega."),clorofito:ne("Planta-aranha (Chlorophytum)",Z[0],"Chlorophytum_comosum","herb",7,200,"Luz indireta","13–27°C","40–60%","A cada 6–8 dias","Quando os 2–3 cm de topo estiverem secos","Universal com perlite","Pontas castanhas costumam vir do calcário da água."),ficus_l:ne("Figueira-lira (Ficus lyrata)",Z[1],"Ficus_lyrata","monstera",7,300,"Luz brilhante indireta","18–27°C","40–60%","A cada 6–8 dias","Quando os 3–5 cm de topo estiverem secos","Arejado, com casca de pinheiro e perlite","Não a mudes de sítio com frequência: perde folhas."),ficus_e:ne("Seringueira (Ficus elastica)",Z[1],"Ficus_elastica","monstera",8,300,"Luz brilhante indireta","16–28°C","40–60%","A cada 7–10 dias","Quando os 3–4 cm de topo estiverem secos","Universal e drenante","Limpa as folhas largas com um pano húmido."),suculenta:ne("Suculenta (Echeveria)",Z[2],"Echeveria","succ",14,60,"Muita luz, algum sol direto","10–30°C","20–40%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante: areia, perlite e terra de cacto","No inverno rega ainda menos."),aloe:ne("Aloé vera",Z[2],"Aloe_vera","succ",14,100,"Muita luz","13–27°C","30–50%","A cada 14–21 dias","Quando o substrato estiver completamente seco","Muito drenante (terra de cacto)","Rega pouco no inverno."),cacto:ne("Cacto",Z[2],"Cactaceae","cactus",21,50,"Sol direto ou muita luz","10–35°C","10–40%","A cada 3 semanas","Quando o substrato estiver seco em profundidade","Muito drenante, com areia","No inverno quase não precisa de água."),samamb:ne("Samambaia",Z[3],"Nephrolepis_exaltata","fern",3,200,"Luz indireta, sem sol direto","16–24°C","60–80%","A cada 3–4 dias","Mantém o substrato ligeiramente húmido","Rico em matéria orgânica","Borrifa e agrupa com outras plantas."),jiboia:ne("Jiboia (Epipremnum)",Z[3],"Epipremnum_aureum","philo",7,200,"Luz indireta; tolera pouca luz","16–30°C","40–60%","A cada 7–10 dias","Quando os 3 cm de topo estiverem secos","Substrato universal com perlite","Corta as pontas para ficar mais densa."),hera:ne("Hera (Hedera helix)",Z[3],"Hedera_helix","fern",6,150,"Luz indireta","10–24°C","40–60%","A cada 5–7 dias","Quando os 2 cm de topo estiverem secos","Universal e drenante","Prefere ambientes frescos."),manjericao:ne("Manjericão",Z[4],"Basil","herb",3,150,"Muita luz, algum sol","18–30°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e bem drenado","Colhe as pontas para ramificar mais."),cannabis:ne("Cannabis (Cannabis sativa)",Z[4],"Cannabis_sativa","herb",3,300,"Muita luz, sol direto","20–28°C","40–60%","A cada 2–3 dias","Quando os 2–3 cm de topo estiverem secos","Leve e muito drenante, com perlite","Rega bem e deixa escorrer: o excesso de água apodrece as raízes."),hortela:ne("Hortelã",Z[4],"Mentha","herb",3,200,"Luz brilhante, sol da manhã","10–25°C","40–60%","A cada 2–4 dias","Mantém o substrato ligeiramente húmido","Rico e húmido, mas drenante","Planta num vaso só dela: espalha-se muito."),orquidea:ne("Orquídea (Phalaenopsis)",Z[5],"Phalaenopsis","herb",7,100,"Luz brilhante indireta","18–28°C","50–70%","A cada 7–10 dias","Quando as raízes ficarem prateadas","Casca de pinheiro grossa","Rega por imersão 10–15 min e deixa escorrer bem."),begonia:ne("Begónia",Z[5],"Begonia","herb",5,150,"Luz brilhante indireta","16–24°C","50–70%","A cada 4–6 dias","Quando os 2 cm de topo estiverem secos","Leve e drenante","Evita molhar as folhas."),anturio:ne("Antúrio (Anthurium)",Z[5],"Anthurium","monstera",6,150,"Luz brilhante indireta","18–28°C","60–80%","A cada 5–7 dias","Quando os 2–3 cm de topo estiverem secos","Muito arejado, com casca de pinheiro","Humidade alta mantém as flores durante mais tempo."),bromelia:ne("Bromélia (Guzmania)",Z[5],"Guzmania","succ",7,100,"Luz brilhante indireta","18–27°C","50–70%","A cada 7 dias",'Mantém um pouco de água no "copo" central',"Muito leve e arejado","Renova a água do centro para não apodrecer."),outra:ne("Outra planta",Z[6],"","monstera",7,150,"Luz indireta","18–27°C","40–60%","Conforme o substrato","Quando os primeiros centímetros estiverem secos","Substrato universal arejado","Observa a planta e ajusta a rega à estação.")};Object.assign(et,{succ:'<path d="M50 88C34 74 30 52 50 36c20 16 16 38 0 52z" fill="#5aa070"/><path d="M50 88C28 82 16 62 24 46c14 2 26 16 26 42z" fill="#4a8f62"/><path d="M50 88C72 82 84 62 76 46c-14 2-26 16-26 42z" fill="#4a8f62"/><path d="M50 90C30 90 12 80 8 66c14-2 32 6 42 24z" fill="#3f8556"/><path d="M50 90c20 0 38-10 42-24-14-2-32 6-42 24z" fill="#3f8556"/>',cactus:'<path d="M42 92V40a8 8 0 0116 0v52z" fill="#4d9a63"/><path d="M42 68H32a8 8 0 01-8-8V48a6 6 0 0112 0v10h6z" fill="#4d9a63"/><path d="M58 60h8a8 8 0 008-8V40a6 6 0 00-12 0v10h-4z" fill="#4d9a63"/><path d="M50 34v54" stroke="#2f6b45" stroke-width="2" fill="none"/>',fern:'<g stroke="#3f8a5c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M50 90V12M50 86c-14-4-24-14-28-26M50 86c14-4 24-14 28-26M50 68c-12-4-20-12-24-22M50 68c12-4 20-12 24-22M50 50c-10-3-16-10-20-18M50 50c10-3 16-10 20-18M50 32c-6-2-10-6-12-12M50 32c6-2 10-6 12-12"/></g>',herb:'<path d="M50 92V52" stroke="#3f8a5c" stroke-width="3" fill="none"/><path d="M50 58C34 58 22 46 22 30c16 0 28 10 28 28z" fill="#5aa070"/><path d="M50 58c16 0 28-12 28-28-16 0-28 10-28 28z" fill="#4d9a63"/><path d="M50 42C42 36 40 24 50 14c10 10 8 22 0 28z" fill="#6bb27c"/>'});const pE={alocasia:"img/alocasia-frydek.jpg",monstera:"https://commons.wikimedia.org/wiki/Special:FilePath/Monstera_deliciosa2.jpg?width=700",philo:"https://commons.wikimedia.org/wiki/Special:FilePath/Philodendron_melanochrysum_10zz.jpg?width=700",thai:"img/monstera-thai-constellation.jpg"},yi={prateleira:["lay","Prateleira"],sala:["home","Sala"],varanda:["sun","Varanda"],estufa:["leaf","Estufa"],outro:["box","Outro"]},Uf={water:"drop",fert:"flask",spray:"wind",prune:"bad",repot:"plant",leaf:"leaf",note:"bm",diag:"info"},ul=[["water","Rega"],["fert","Fertilização"],["spray","Pulverização"],["prune","Poda"],["repot","Transplante / substrato"],["leaf","Nova folha"],["note","Nota"]],Ur=(()=>{try{return JSON.parse(localStorage.getItem("fc_wimg")||"{}")}catch{return{}}})(),$a={};function jf(n){const e=JSON.parse(n.dataset.f||"[]");e.length?(n.dataset.f=JSON.stringify(e.slice(1)),n.src=e[0]):(n.remove(),hl())}window.imgFail=jf;function hl(){!document.querySelectorAll||typeof fetch>"u"||document.querySelectorAll(".ph[data-w]").forEach(n=>{const e=n.dataset.w;if(!e||n.querySelector("img"))return;const t=s=>{if(!s||n.querySelector("img"))return;const r=document.createElement("img");r.alt=n.dataset.alt||"",r.loading="lazy",r.src=s.u,r.dataset.f=JSON.stringify(s.s&&s.s!==s.u?[s.s]:[]),r.onerror=function(){jf(this)},n.appendChild(r)};if(Ur[e]!==void 0){t(Ur[e]);return}$a[e]||($a[e]=fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(e)).then(s=>s.ok?s.json():null).then(s=>{if(!s)return null;const r=s.thumbnail&&s.thumbnail.source,i=r?{u:r.replace(/\/\d+px-/,"/640px-"),s:r}:null;Ur[e]=i;try{localStorage.setItem("fc_wimg",JSON.stringify(Ur))}catch{}return i}).catch(()=>null)),$a[e].then(t)})}const Zn=(n,e="")=>{const t=ve[n.sp]||ve.outra,s=m.photos[n.id]||pE[n.sp];return`<div class="ph ${e}" data-w="${t.w||""}" data-alt="${$(n.n)}"><svg viewBox="0 0 100 100" aria-hidden="true">${et[t.art]||et.monstera}</svg>${s?`<img src="${s}" alt="${$(n.n)}" loading="lazy" onerror="imgFail(this)">`:""}</div>`},zf=["theme","notifDay"],ls=["plants","shelves","waters","streak","lastDay","avatar","photos","remind","tips"],qf=["plants","shelves","waters","streak","lastDay","remind","tips"],En=n=>"fc_u_"+wn(n),fn=()=>({plants:[],shelves:[{id:"s1",n:"Sala",type:"sala",d:""}],waters:0,streak:0,lastDay:null,avatar:null,photos:{},remind:!0,tips:!0});function mE(){const n=ue(),e=t=>Date.now()-t*864e5;return Object.assign(fn(),{shelves:[{id:"s1",n:"Prateleira 1 – Superior",type:"prateleira",d:"Monsteras e filodendros"},{id:"s2",n:"Prateleira 2 – Central",type:"prateleira",d:"Alocasias e begónias"},{id:"s3",n:"Prateleira 3 – Inferior",type:"prateleira",d:"Propagações e musgos"}],plants:[{id:1,n:"Alocasia Frydek",sp:"alocasia",shelf:"s1",ml:150,freq:6,last0:wt(n,-6),note:"Substrato seco à superfície",h:[]},{id:2,n:"Monstera Deliciosa",sp:"monstera",shelf:"s2",ml:250,freq:8,last0:wt(n,-6),h:[]},{id:3,n:"Philodendron Melanochrysum",sp:"philo",shelf:"s3",ml:0,freq:5,last0:wt(n,-2),h:[]},{id:4,n:"Monstera Thai Constellation",sp:"thai",shelf:"s1",ml:150,freq:7,last0:wt(n,-4),fav:!0,hum:76,temp:24,soil:58,readAt:Date.now(),h:[{id:"a1",k:"water",t:"Rega leve (150ml)",d:"Água desmineralizada + pH 6.2",ts:e(4)},{id:"a2",k:"leaf",t:"Nova folha detetada",d:"Comprovada fenestração precoce",ts:e(5)},{id:"a3",k:"fert",t:"Fertilização suave",d:"Solução NPK 10-10-10 a 25%",ts:e(12)}]}]})}let m=Object.assign({tab:"home",plant:null,ptab:"resumo",hist:!1,q:"",f:"all",m:null,sym:[],sp:null,photo:null,hf:"all",pop:!1,swap:!1,theme:"auto",loggedIn:!1,sessionUser:null,authView:"login",notifDay:null},fn()),qe=!0,wi=null,Os=null;const Ge=n=>m.plants.find(e=>String(e.id)===String(n)),Tn=n=>n.ml?n.ml+"ml":"borrifar",bn=n=>(m.shelves.find(e=>e.id===n.shelf)||{n:"Sem espaço"}).n;function Ji(n){const e=t=>n.h.filter(s=>s.k===t).map(s=>dt(new Date(s.ts))).sort();n.last=[n.last0,...e("water")].filter(Boolean).sort().pop(),n.lastFert=e("fert").pop()||null,n.lastRepot=e("repot").pop()||null}const Yi=n=>n.freq-er(n.last,ue()),Dt=()=>m.plants.forEach(n=>{n.days=Yi(n)});function Xi(n,e,t,s,r){n.h.unshift({id:"h"+Date.now()+Math.random().toString(36).slice(2,6),k:e,t,d:s||"",ts:r||Date.now()}),n.h.sort((i,o)=>o.ts-i.ts),Ji(n),n.days=Yi(n)}function Ei(){const n=ue(),e={1:"alocasia",2:"monstera",3:"philo",4:"thai"},t=i=>i&&typeof i=="object";m.shelves=(Array.isArray(m.shelves)?m.shelves:[]).filter(t).map((i,o)=>({id:String(i.id||"s"+(o+1)),n:String(i.n||"Espaço"),type:i.type||"prateleira",d:String(i.d||"")})),m.photos=t(m.photos)?m.photos:{},m.plants=(Array.isArray(m.plants)?m.plants:[]).filter(t),m.waters=+m.waters||0,m.streak=+m.streak||0,m.remind=m.remind!==!1,m.tips=m.tips!==!1;const s=i=>{if(m.shelves.some(l=>l.id===i))return i;const o=/Superior/.test(i||"")?0:/Central/.test(i||"")?1:/Base|Inferior/.test(i||"")?2:-1;return(o>=0&&m.shelves[o]?m.shelves[o]:m.shelves[0]||{}).id||""},r={};m.plants.forEach((i,o)=>{for(i.id=+i.id||Date.now()+o;r[i.id];)i.id++;r[i.id]=1,i.n=String(i.n||"Planta"),i.sp=ve[i.sp]?i.sp:e[i.id]||"outra";const l=ve[i.sp];if(i.freq=+i.freq>0?+i.freq:l.freq,i.ml==null||isNaN(+i.ml)){const d=/(\d+)\s*ml/i.exec(i.how||"");i.ml=d?+d[1]:i.how?0:l.ml}else i.ml=+i.ml;i.shelf=s(i.shelf);const u=i.days!=null&&!isNaN(+i.days)?+i.days:null;/^\d{4}-\d{2}-\d{2}$/.test(i.last0||"")||(i.last0=u!=null?wt(n,-(i.freq-u)):n),i.h=(Array.isArray(i.h)?i.h:[]).filter(t).map((d,f)=>{if(d.k&&+d.ts>0)return d;const g=d.k||(d.i==="drop"?"water":d.i==="flask"?"fert":d.i==="leaf"?"leaf":"note");let _=+d.ts>0?+d.ts:Date.now();const R=String(d.w||"");if(!(+d.ts>0))if(/Ontem/.test(R))_-=864e5;else{const C=/(\d+)\s*dias/.exec(R);C&&(_-=C[1]*864e5)}return{id:String(d.id||"h"+i.id+"_"+f),k:g,t:String(d.t||"Registo"),d:String(d.d||""),ts:_}}),i.tasks=(Array.isArray(i.tasks)?i.tasks:[]).filter(t),i.fav=!!i.fav,delete i.how,Ji(i),i.days=Yi(i)})}function gE(n){let e=null,t=null;try{t=localStorage.getItem(En(n)),e=JSON.parse(t||"null")}catch{e=null}if(t&&!(e&&typeof e=="object")){try{localStorage.setItem("fc_bak_"+Date.now(),t)}catch{}e=null}const s=!!(e&&typeof e=="object");(!e||typeof e!="object")&&(e=!t&&/^sofia@flora\.com$/i.test(String(n).trim())?mE():fn());const r=fn();ls.forEach(i=>{m[i]=e[i]!==void 0&&e[i]!==null?e[i]:r[i]});try{Ei()}catch{try{localStorage.setItem("fc_bak_"+Date.now(),JSON.stringify(e))}catch{}Object.assign(m,fn()),Ei()}return s}try{const n=JSON.parse(localStorage.getItem("fc")||"null");if(n){const e=n.sessionUser&&n.sessionUser.email||"sofia@flora.com";if(n.plants&&!localStorage.getItem(En(e))){const t={};if(ls.forEach(s=>{n[s]!==void 0&&(t[s]=n[s])}),n.fav&&t.plants){const s=t.plants.find(r=>r.id===4);s&&(s.fav=!0)}localStorage.setItem(En(e),JSON.stringify(t))}localStorage.setItem("fc_s",JSON.stringify({loggedIn:n.loggedIn,sessionUser:n.sessionUser,theme:n.theme||"auto"})),localStorage.removeItem("fc")}}catch{}try{const n=JSON.parse(localStorage.getItem("fc_s")||"null");n&&zf.forEach(e=>{n[e]!==void 0&&(m[e]=n[e])})}catch{}try{localStorage.removeItem("fc_accounts")}catch(n){console.error("Não foi possível remover contas locais antigas.",n)}let Tt=!1,Ti;const zs=()=>{try{const n={};if(zf.forEach(e=>n[e]=m[e]),localStorage.setItem("fc_s",JSON.stringify(n)),m.loggedIn&&m.sessionUser){const e={};ls.forEach(t=>e[t]=m[t]),localStorage.setItem(En(m.sessionUser.email),JSON.stringify(e))}}catch{j("Sem espaço para guardar. Exporta um backup e reduz as fotos.")}Hf()},W=n=>document.querySelector(n);let Ju;function j(n,e){const t=W("#toast");t&&(wi=e||null,t.innerHTML=`<span>${$(n)}</span>${e?'<button data-a="undo">Desfazer</button>':""}`,t.classList.add("on"),clearTimeout(Ju),Ju=setTimeout(()=>{t.classList.remove("on"),wi=null},e?5500:2600))}function ge(n,e){console.error(n,e),j({"auth/email-already-in-use":"Este e-mail já está associado a uma conta.","auth/invalid-email":"O endereço de e-mail não é válido.","auth/invalid-credential":"E-mail ou palavra-passe inválidos.","auth/weak-password":"A palavra-passe deve ter pelo menos 6 caracteres.","auth/too-many-requests":"Demasiadas tentativas. Tenta novamente mais tarde.","auth/network-request-failed":"Sem ligação à internet. Verifica a tua ligação.","auth/operation-not-allowed":"Ativa o fornecedor E-mail/palavra-passe na Firebase Console.","auth/popup-blocked":"O browser bloqueou a janela da Google. Permite pop-ups para este site e tenta de novo.","auth/unauthorized-domain":"Este domínio não está autorizado na Firebase Console (Authentication → Domínios autorizados).","auth/account-exists-with-different-credential":"Já existe uma conta com este e-mail. Entra com e-mail e palavra-passe.","auth/user-mismatch":"Escolhe a mesma conta Google com que entraste.","auth/requires-recent-login":"Por segurança, termina sessão e volta a entrar antes de repetir.","permission-denied":"O Firestore recusou o acesso. Confirma que publicaste as regras de segurança."}[e&&e.code]||`${n} Tenta novamente.`)}function Bf(){const n={};return qf.forEach(e=>n[e]=m[e]),JSON.parse(JSON.stringify(n))}function Hf(){!Tt||!Te.currentUser||!m.loggedIn||(clearTimeout(Ti),Ti=setTimeout(async()=>{const n=Te.currentUser;if(!(!Tt||!n||!m.loggedIn))try{await Ki(xe(fe,"users",n.uid),{state:Bf(),updatedAt:os()})}catch(e){ge("Não foi possível sincronizar com o Firestore. Os dados continuam guardados neste dispositivo.",e)}},700))}function _E(n){const e=fn();qf.forEach(t=>{m[t]=n[t]!==void 0?n[t]:e[t]}),Ei()}function vE(){const n=document.documentElement;m.theme==="auto"?n.removeAttribute("data-theme"):n.setAttribute("data-theme",m.theme)}const Wf=()=>m.theme==="dark"||m.theme==="auto"&&!!window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches;function dl(){const n=[];m.plants.forEach(t=>{const s=Yi(t);s<0?n.push({k:"over",p:t,t:"Rega atrasada há "+-s+(s===-1?" dia":" dias")}):s===0&&n.push({k:"today",p:t,t:"Regar hoje"}),t.lastFert&&er(t.lastFert,ue())>=14&&n.push({k:"fert",p:t,t:"Última fertilização há "+er(t.lastFert,ue())+" dias"}),(t.tasks||[]).filter(r=>!r.done).forEach(r=>n.push({k:"task",p:t,t:r.t,id:r.id}))});const e={over:0,today:1,task:2,fert:3};return n.sort((t,s)=>e[t.k]-e[s.k])}function Zi(){if(!m.loggedIn||!m.remind||!("Notification"in window)||Notification.permission!=="granted")return;const n=ue();if(m.notifDay===n)return;const e=dl().filter(t=>t.k!=="fert");if(e.length){m.notifDay=n,zs();try{new Notification("FloraCabinet",{body:e.length+(e.length===1?" tarefa pendente: ":" tarefas pendentes: ")+e.slice(0,3).map(t=>t.p.n).join(", ")})}catch{}}}const cs=n=>{const e=dl().length;return`<div class="top hd"><div class="brand">${D("plant")}${n||"FloraCabinet"}</div><div class="row" style="gap:4px"><button class="ib" data-a="bell" aria-label="Alertas${e?" ("+e+")":""}">${D("bell")}${e?`<i class="bdg">${e}</i>`:""}</button><button class="ib av" data-a="tab" data-v="perfil" aria-label="Perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${cl()}</span>`}</button></div></div>`},Yu=(n,e,t)=>`<button class="tog" role="switch" aria-checked="${e}" aria-label="${t}" data-a="${n}"></button>`,fl=n=>n<0?`Atrasada ${-n} d`:n===0?"Hoje":n===1?"Amanhã":`Em ${n} dias`,Xu=n=>Math.max(6,Math.min(100,Math.round(100*(n.freq-n.days)/n.freq))),yE=`<svg class="deco d1" viewBox="0 0 100 100" aria-hidden="true">${et.monstera}</svg><svg class="deco d2" viewBox="0 0 100 100" aria-hidden="true">${et.philo}</svg><svg class="deco d3" viewBox="0 0 100 100" aria-hidden="true">${et.alocasia}</svg>`,pl=`<button class="btn sm" data-a="plant-new">${D("plus")}Adicionar planta</button>`;function Gf(){Dt();const n=m.plants.length,e=m.plants.filter(_=>_.days<=0).sort((_,R)=>_.days-R.days),t=e.filter(_=>_.days<0).length,s=m.plants.filter(_=>_.days>0).sort((_,R)=>_.days-R.days),r=n-e.length,i=n?r/n*100:100,o=new Date().getHours(),l=o<12?"am":o<19?"pm":"nt",u=$((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]||""),d=new Date().toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),f=n?e.length?(e.length==1?"Uma planta precisa":e.length+" plantas precisam")+" da tua atenção.":"Nenhuma planta precisa de rega hoje.":"Começa por adicionar a tua primeira planta.",g=[["water-all","drop","Regar tudo",e.length?e.length+" pendente"+(e.length>1?"s":""):"Tudo em dia",""],["plant-new","plus","Nova planta","Adicionar ao armário",""],["tab","plant","Plantas",n+" no armário","plantas"],["tab","box","Armário",m.shelves.length+" espaço"+(m.shelves.length==1?"":"s"),"armario"]];return cs()+`<section class="hb ${l}">${yE}<span class="hb-art">${D(l==="nt"?"moon":"sun")}</span><div><div class="hb-k">${d}</div><h1>${oE()}${u?", "+u:""}</h1><p>${f}</p><div class="hb-chips"><span class="chip">${D("plant")}${n} planta${n==1?"":"s"}</span><span class="chip">${D("drop")}${e.length?e.length+" por regar":"Tudo regado"}</span>${t?`<span class="chip">${D("info")}${t} atrasada${t>1?"s":""}</span>`:""}</div></div><div class="hb-ring">${lE(i)}<span>em dia</span></div></section>
 <div class="qa">${g.map(_=>`<button class="qt" data-a="${_[0]}"${_[4]?` data-v="${_[4]}"`:""}><span class="qi">${D(_[1])}</span><b>${_[2]}</b><small>${_[3]}</small></button>`).join("")}</div>
 ${n?`<div class="cols"><div>
 <div class="sec"><h2>Foco do Dia: Rega</h2><span class="tag">${e.length} pendente${e.length==1?"":"s"}</span></div>
 ${e.map(_=>`<div class="card feat">${Zn(_,"wide")}<div class="fb"><div class="row sp"><div class="lbl">${$(bn(_))}</div>${_.days<0?`<span class="tag late">Atrasada ${-_.days} d</span>`:""}</div><div class="name big">${$(_.n)}</div><p class="sub">${$(_.note||"Rega programada")} · ${Tn(_)} recomendados</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn water grow" data-a="water" data-id="${_.id}">${D("drop")}Marcar regada</button><button class="btn ghost" data-a="open" data-id="${_.id}" data-tab="rega">${D("info")}Como regar</button></div></div></div>`).join("")||`<div class="card empty"><span class="circ ct">${D("ok")}</span><b>Tudo regado!</b><span>As tuas plantas agradecem. Volta amanhã.</span></div>`}
 </div><div>
 <div class="sec"><h2>O teu progresso</h2></div><div class="card"><div class="stats"><div><b class="cnt" data-n="${n}">${n}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="sec" style="margin-top:8px"><h2>A seguir nos próximos dias</h2></div>
 <div class="card list">${s.slice(0,6).map(_=>`<button class="it" data-a="open" data-id="${_.id}">${Zn(_,"thumb")}<span class="grow"><div class="name">${$(_.n)}</div><div class="sub sm">${$(bn(_))} · ${Tn(_)}</div></span><span class="chip">${fl(_.days)}</span></button>`).join("")||'<div class="empty">Sem regas agendadas.</div>'}</div>
 ${m.tips?`<div class="card tip"><span class="circ ct">${D("bulb")}</span><div><div class="lbl">Dica do dia</div><p>${Qu[new Date().getDate()%Qu.length]}</p></div></div>`:""}
 </div></div>`:`<div class="card empty" style="margin-top:20px"><span class="circ ct">${D("plant")}</span><b>O teu armário está vazio</b><span>Adiciona uma planta com a espécie, o espaço e a frequência de rega.</span>${pl}</div>`}`}function wE(){Dt();const n=e=>{const t=m.plants.filter(f=>f.shelf===e.id),s=t.filter(f=>f.days<0).length,r=t.filter(f=>f.days===0).length,i=t.filter(f=>f.hum!=null),o=i.length?Math.round(i.reduce((f,g)=>f+g.hum,0)/i.length):null,l=t.filter(f=>f.days>0).sort((f,g)=>f.days-g.days)[0],u=yi[e.type]||yi.outro,d=s?`<span class="chip warn">${D("info")}${s} atrasada${s>1?"s":""}</span>`:r?`<span class="chip" style="color:var(--wa)">${D("drop")}${r} a regar hoje</span>`:t.length?'<span class="chip">Tudo em dia</span>':"";return`<div class="card shelf"><div class="row"><span class="circ ct">${D(u[0])}</span><span class="grow"><div class="name">${$(e.n)}</div><div class="sub sm">${$(e.d||u[1])}</div></span><button class="ib" data-a="shelf-edit" data-id="${e.id}" aria-label="Editar espaço">${D("edit")}</button></div>
  <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><span class="tag">${t.length} planta${t.length==1?"":"s"}</span>${d}</div>
  ${t.length?`<div class="sub sm" style="margin-top:12px">${l?"Próxima rega: "+$(l.n)+" ("+fl(l.days).toLowerCase()+")":""}${o!=null?`<br>Humidade (leituras manuais): ${o}%`:""}</div><div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">${t.map(f=>`<button data-a="open" data-id="${f.id}" aria-label="${$(f.n)}">${Zn(f,"thumb")}</button>`).join("")}</div>`:'<p class="sub sm" style="margin-top:14px">Ainda sem plantas neste espaço.</p>'}<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn soft sm" data-a="plant-new" data-shelf="${e.id}">${D("plus")}Adicionar planta</button>${t.length?`<button class="btn ghost sm" data-a="filter" data-v="${e.id}">Ver plantas →</button>`:""}</div></div>`};return cs()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>O teu armário</h1><p class="sub">${m.shelves.length} espaço${m.shelves.length==1?"":"s"} · ${m.plants.length} planta${m.plants.length==1?"":"s"}</p></div><button class="btn sm" data-a="shelf-new">${D("plus")}Novo espaço</button></div><div class="shelves" style="margin-top:22px">${m.shelves.map(n).join("")||`<div class="card empty"><span class="circ ct">${D("box")}</span><b>Sem espaços</b><span>Cria uma prateleira ou zona (Sala, Varanda, Estufa…).</span></div>`}</div>`}const Kf=()=>{const n=(m.q||"").toLowerCase().trim(),e=m.f||"all";return m.plants.filter(t=>(!n||(t.n+" "+bn(t)+" "+(ve[t.sp]||ve.outra).n).toLowerCase().includes(n))&&(e==="all"||(e==="rega"?t.days<=0:e==="fav"?t.fav:t.shelf===e))).sort((t,s)=>s.fav-t.fav||t.n.localeCompare(s.n))},EE=n=>`<article class="pc"><button class="pcb" data-a="open" data-id="${n.id}">${Zn(n,"sq")}<div class="name">${$(n.n)}${n.fav?` <span class="fv">${D("heart")}</span>`:""}</div><div class="sub sm">${$(bn(n))} · ${fl(n.days)}</div></button>${n.days<=0?`<button class="qw" data-a="water" data-id="${n.id}" aria-label="Marcar ${$(n.n)} como regada" title="Marcar regada">${D("drop")}</button>`:""}</article>`,Qf=()=>{Dt();const n=Kf();return n.length?n.map(EE).join(""):`<div class="none">${D("search")}<b>${m.plants.length?"Nenhuma planta encontrada":"Ainda não tens plantas"}</b>${m.plants.length?'<button class="btn soft sm" data-a="clear">Limpar filtros</button>':pl}</div>`};function TE(){if(m.plant){const t=Ge(m.plant);if(t)return IE(t);m.plant=null}Dt();const n=m.plants.filter(t=>t.days<=0).length,e=[["all","Todas"],["rega","Regar hoje"],["fav","Favoritas"]].concat(m.shelves.map(t=>[t.id,t.n]));return cs()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>Plantas</h1><p class="sub" id="pcount">${m.plants.length} plantas · ${n} a precisar de rega</p></div>${pl}</div><label class="search">${D("search")}<input id="psearch" type="search" placeholder="Procurar planta, espécie ou espaço…" value="${$(m.q||"")}" autocomplete="off" aria-label="Procurar plantas"></label><div class="chips">${e.map(t=>`<button data-a="fil" data-v="${t[0]}" aria-pressed="${(m.f||"all")===t[0]}">${$(t[1])}</button>`).join("")}</div><div class="grid" id="pgrid">${Qf()}</div>`}const bE=[["all","Tudo"],["water","Regas"],["fert","Fertilização"],["other","Outros"]];function IE(n){Dt();const e=ve[n.sp]||ve.outra,t=e.care,s=m.ptab||"resumo",r=n.days<0,i=(f,g,_)=>`<div class="it"><span class="circ">${D(f)}</span><span class="grow"><div class="sub sm">${g}</div><div>${_}</div></span></div>`,o=f=>`<ul class="ul">${f.map(g=>`<li>${$(g)}</li>`).join("")}</ul>`,l=f=>f.map(g=>`<div class="it"><span class="circ">${D(Uf[g.k]||"bm")}</span><span class="grow"><div class="name" style="font-size:16px">${$(g.t)}</div><div class="sub sm">${$(g.d)}</div></span><span class="chip">${ho(g.ts)}</span><button class="ib sm-ib" data-a="hdel" data-pid="${n.id}" data-id="${g.id}" aria-label="Apagar registo">${D("trash")}</button></div>`).join("")||'<div class="empty">Sem registos.</div>',u=n.tasks.filter(f=>!f.done);let d="";if(s==="resumo")d=`<div class="sec" style="margin-top:20px"><h2>Leituras manuais</h2><button class="lbl" data-a="read-edit" data-id="${n.id}">Atualizar</button></div>
 <p class="sub sm" style="margin:-4px 0 12px">Sem sensores ligados: estes valores são os que registas${n.readAt?" (atualizado "+ho(n.readAt).toLowerCase()+")":""}.</p>
 <div class="m"><div class="card"><small>Humidade do ar</small><b>${n.hum!=null?n.hum+"%":"—"}</b><div class="bar"><i style="width:${n.hum||0}%"></i></div><span>Ideal ${t.hum}</span></div><div class="card"><small>Temperatura</small><b>${n.temp!=null?n.temp+"°C":"—"}</b><div class="bar"><i style="width:${n.temp!=null?Math.min(100,n.temp*3):0}%"></i></div><span>Ideal ${t.temp}</span></div><div class="card"><small>Solo</small><b>${n.soil!=null?n.soil+"%":"—"}</b><div class="bar"><i style="width:${n.soil||0}%"></i></div><span>${n.soil==null?"Sem leitura":n.soil<30?"Seco":n.soil>80?"Encharcado":"Humidade ok"}</span></div><div class="card"><small>Última rega</small><b>${n.days<=n.freq?er(n.last,ue())+" d":"—"}</b><div class="bar"><i style="width:${Xu(n)}%"></i></div><span>${La(n.last)}</span></div></div>
 <div class="sec"><h2>Próximas ações</h2></div><div class="card list">${i("drop","Próxima rega",(r?"Atrasada "+-n.days+(n.days===-1?" dia":" dias"):n.days===0?"Hoje":"Em "+n.days+(n.days===1?" dia":" dias"))+" · a cada "+n.freq+" dias")}${n.lastFert?i("flask","Fertilização","Última há "+er(n.lastFert,ue())+" dias · sugerida a cada 14 dias"):""}${n.note?i("bm","Notas",$(n.note)):""}</div>
 ${u.length?`<div class="sec"><h2>Tarefas</h2></div><div class="card list">${u.map(f=>`<div class="it"><span class="circ ct">${D("ok")}</span><span class="grow">${$(f.t)}</span><button class="btn sm soft" data-a="task-done" data-pid="${n.id}" data-id="${f.id}">Feito</button></div>`).join("")}</div>`:""}
 <button class="btn w" data-a="log-open" data-pid="${n.id}">${D("plus")}Registar cuidado</button>`;else if(s==="rega")d=`<div class="sec" style="margin-top:20px"><h2>Plano de rega</h2></div><div class="card list">${i("clock","Frequência","A cada "+n.freq+' dias <span class="sub sm">(recomendado: '+t.freq.replace("A cada ","").toLowerCase()+")</span>")}${i("drop","Quantidade",Tn(n)+" por rega")}${i("flask","Tipo de água",t.agua)}${i("ok","Quando regar",t.teste)}</div>
 <div class="sec"><h2>Como regar</h2></div><div class="card"><ol class="steps">${t.steps.map(f=>`<li>${f}</li>`).join("")}</ol></div>
 <div class="two"><div class="card"><div class="lbl">Sinais de sede</div>${o(t.sede)}</div><div class="card"><div class="lbl">Sinais de excesso</div>${o(t.exc)}</div></div>`;else if(s==="cuidados")d=`<div class="sec" style="margin-top:20px"><h2>Cuidados</h2><span class="sub sm">Indicações gerais da espécie</span></div><div class="card list">${i("sun","Luz",t.luz)}${i("th","Temperatura",t.temp)}${i("drop","Humidade do ar",t.hum)}${i("plant","Substrato",t.subs)}${i("flask","Fertilização",t.fert+(n.lastFert?'<br><span class="sub sm">Última: '+La(n.lastFert)+"</span>":""))}${n.lastRepot?i("plant","Último transplante",La(n.lastRepot)):""}${i("info","Toxicidade",t.tox)}</div>
 <div class="sec"><h2>Dicas</h2></div><div class="card">${o(t.dicas)}</div><div class="sec"><h2>Problemas comuns</h2></div><div class="card">${o(t.probs)}</div>`;else{const f=m.hf||"all",g=n.h.filter(_=>f==="all"||(f==="other"?_.k!=="water"&&_.k!=="fert":_.k===f));d=`<div class="sec" style="margin-top:20px"><h2>Histórico</h2><span class="sub sm">${g.length} de ${n.h.length} registos</span></div><div class="chips" style="padding-top:0">${bE.map(_=>`<button data-a="hf" data-v="${_[0]}" aria-pressed="${f===_[0]}">${_[1]}</button>`).join("")}</div><div class="card list">${l(g)}</div><button class="btn w" data-a="log-open" data-pid="${n.id}">${D("plus")}Registar cuidado</button>`}return`<div class="top"><button class="ib" data-a="back" aria-label="Voltar">${D("back")}</button><div class="name" style="font-size:17px;text-align:center">${$(n.n)}</div><div class="row" style="gap:2px"><button class="ib" data-a="plant-edit" data-id="${n.id}" aria-label="Editar planta">${D("edit")}</button><button class="ib fav ${n.fav?"on":""} ${m.pop?"pop":""}" data-a="fav" data-id="${n.id}" aria-label="Favorita" aria-pressed="${!!n.fav}" style="color:${n.fav?"var(--pr)":"var(--mu)"}">${D("heart")}</button></div></div>
 <div class="dgrid"><div class="dl">${Zn(n,"hero")}<div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="photo" data-src="cam" data-for="${n.id}">${D("cam")}Tirar foto</button><button class="btn ghost grow sm" data-a="photo" data-for="${n.id}">${D("img")}Galeria</button></div>
 <div class="card water"><div class="row"><span class="circ ct">${D("drop")}</span><div class="grow"><div class="sub sm">Próxima rega</div><div class="name big" style="margin:0">${r?"Atrasada "+-n.days+" d":n.days===0?"Hoje":"Em "+n.days+" dias"}</div></div><button class="btn sm water" data-a="water" data-id="${n.id}">Regada</button></div><div class="bar" style="margin-top:14px"><i style="width:${Xu(n)}%"></i></div><div class="sub sm" style="margin-top:8px">${$(bn(n))} · ${Tn(n)} a cada ${n.freq} dias</div></div></div>
 <div class="dr"><div class="seg tabs">${[["resumo","Resumo"],["rega","Rega"],["cuidados","Cuidados"],["hist","Histórico"]].map(f=>`<button data-a="ptab" data-v="${f[0]}" aria-pressed="${s===f[0]}">${f[1]}</button>`).join("")}</div><div class="tb ${m.swap?"swap":""}">${d}</div></div></div>`}function AE(){const n=m.sessionUser||{name:"",email:""};return cs("Perfil")+`<div class="avw"><button class="avatar" data-a="avatar" aria-label="Alterar foto de perfil">${m.avatar?`<img src="${m.avatar}" alt="">`:`<span>${cl()}</span>`}<i>${D("cam")}</i></button><div class="name big" style="margin:10px 0 0">${$(n.name)}</div>${M.profile?`<div class="lbl" style="margin-top:2px">@${$(M.profile.username)}</div>`:""}<div class="sub">${$(n.email)}</div></div>
 <div class="card"><div class="stats"><div><b class="cnt" data-n="${m.plants.length}">${m.plants.length}</b><span>plantas</span></div><div><b class="cnt" data-n="${m.waters}">${m.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${m.streak}">${m.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="pgrid"><div>
 <div class="sec"><h2>Dados pessoais</h2></div><div class="card form"><label class="field"><span>Nome</span><input id="pf-name" value="${$(n.name)}" autocomplete="name"></label>${M.profile?`<label class="field"><span>Nome de utilizador</span><input id="pf-user" value="${$(M.profile.username)}" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label>`:""}<label class="field"><span>E-mail</span><input id="pf-email" type="email" value="${$(n.email)}" autocomplete="email"></label><button class="btn w" data-a="save-profile">${D("ok")}Guardar alterações</button></div>
 <div class="sec"><h2>Segurança</h2></div><div class="card form">${vi("pf-old","Palavra-passe atual","••••••••","current-password")}${vi("pf-new","Nova palavra-passe","Mín. 6 caracteres","new-password")}<button class="btn soft w" data-a="save-pw">${D("lock")}Alterar palavra-passe</button></div>
 <div class="sec"><h2>Backup dos dados</h2></div><div class="card form"><p class="sub sm">Os dados ficam neste browser, ligados a esta conta. Exporta um backup regularmente: se limparem os dados do browser, perdes tudo.</p><button class="btn soft w" data-a="export-json">${D("bm")}Exportar backup (JSON)</button><div class="two"><button class="btn ghost" data-a="export-csv">Plantas (CSV)</button><button class="btn ghost" data-a="export-hist">Histórico (CSV)</button></div><button class="btn ghost w" data-a="import-pick">${D("plus")}Importar backup…</button></div>
 </div><div>
 <div class="sec"><h2>Aparência</h2></div><div class="card"><div class="seg" style="margin:0">${[["auto","Sistema"],["light","Claro"],["dark","Escuro"]].map(e=>`<button data-a="theme" data-v="${e[0]}" aria-pressed="${m.theme===e[0]}">${e[1]}</button>`).join("")}</div></div>
 <div class="sec"><h2>Notificações</h2></div><div class="card list"><div class="it"><span class="circ">${D("drop")}</span><span class="grow"><div class="name" style="font-size:16px">Lembretes de rega</div><div class="sub sm">Avisos do browser sobre regas e tarefas. Só funcionam com a app aberta.</div></span>${Yu("remind",m.remind,"Lembretes de rega")}</div><div class="it"><span class="circ">${D("bulb")}</span><span class="grow"><div class="name" style="font-size:16px">Dica do dia</div><div class="sub sm">Mostrada no ecrã inicial</div></span>${Yu("tips",m.tips,"Dica do dia")}</div></div>
 <div class="sec"><h2>Sessão</h2></div><button class="btn ghost w" data-a="logout">${D("out")}Terminar sessão</button><button class="btn danger w" data-a="delete-acc" style="margin-top:10px">${D("trash")}Eliminar conta</button>
 </div></div>`}const Jf=(n,e)=>(n=(n||"").toLowerCase().trim(),Z.map(s=>{const r=Object.keys(ve).filter(i=>ve[i].cat===s&&(!n||ve[i].n.toLowerCase().includes(n))).sort((i,o)=>ve[i].n.localeCompare(ve[o].n));return r.length?`<optgroup label="${s}">${r.map(i=>`<option value="${i}" ${i===e?"selected":""}>${ve[i].n}</option>`).join("")}</optgroup>`:""}).join("")||"<option disabled>Sem resultados</option>"),Vn=n=>`<div class="mwrap"><div class="mback" data-a="mx"></div><div class="msheet" role="dialog" aria-modal="true">${n}</div></div>`,Mn=n=>`<div class="row sp" style="margin-bottom:6px"><div class="name big" style="margin:0">${n}</div><button class="ib" data-a="mx" aria-label="Fechar">${D("x")}</button></div>`;function SE(){const n=m.m;if(!n)return"";if(n.k==="dlg")return Vn(`${Mn($(n.title||"Confirmar"))}<p class="sub" style="margin:8px 0 18px">${$(n.msg)}</p><div class="row" style="gap:10px"><button class="btn ghost grow" data-a="mx">Cancelar</button><button class="btn danger grow" data-a="dlg-ok">${$(n.ok||"Confirmar")}</button></div>`);if(n.k==="plant"){const e=n.id?Ge(n.id):null,t=e?e.sp:"monstera",s=ve[t];return Vn(`${Mn(e?"Editar planta":"Nova planta")}<div class="form" style="margin-top:12px">
  <div class="field"><span>Espécie / ficha de cuidados</span><input id="f-q" class="fld" type="search" placeholder="Procurar espécie (ex.: monstera, cacto, manjericão)…" autocomplete="off"><select id="f-sp" class="fld spl" size="5" aria-label="Espécie">${Jf("",t)}</select></div>
  <label class="field"><span>Nome</span><input id="f-n" class="fld" maxlength="40" value="${$(e?e.n:s.n)}"></label>
  <label class="field"><span>Espaço</span><select id="f-sh" class="fld">${m.shelves.map(r=>`<option value="${r.id}" ${(e?e.shelf:n.shelf||m.shelves[0].id)===r.id?"selected":""}>${$(r.n)}</option>`).join("")}</select></label>
  <div class="two"><label class="field"><span>Água por rega (ml)</span><input id="f-ml" class="fld" type="number" min="0" max="2000" value="${e?e.ml:s.ml}"></label><label class="field"><span>Frequência (dias)</span><input id="f-fr" class="fld" type="number" min="1" max="90" value="${e?e.freq:s.freq}"></label></div>
  <p class="sub sm" style="margin-top:-4px">0 ml = borrifar. A próxima rega é calculada a partir da última rega e desta frequência.</p>
  ${e?"":`<label class="field"><span>Última rega</span><input id="f-last" class="fld" type="date" max="${ue()}" value="${ue()}"></label>`}
  <label class="field"><span>Notas</span><input id="f-note" class="fld" maxlength="120" value="${$(e&&e.note||"")}" placeholder="Ex.: perto da janela, substrato novo…"></label>
  <button class="btn w" data-a="plant-save" data-id="${e?e.id:""}">${D("ok")}${e?"Guardar alterações":"Adicionar planta"}</button>${e?`<button class="btn danger w" data-a="plant-del" data-id="${e.id}">${D("trash")}Apagar planta</button>`:""}</div>`)}if(n.k==="shelf"){const e=n.id?m.shelves.find(t=>t.id===n.id):null;return Vn(`${Mn(e?"Editar espaço":"Novo espaço")}<div class="form" style="margin-top:12px">
  <label class="field"><span>Nome</span><input id="s-n" class="fld" maxlength="40" value="${$(e?e.n:"")}" placeholder="Ex.: Varanda, Estufa, Sala…"></label>
  <label class="field"><span>Tipo</span><select id="s-t" class="fld">${Object.keys(yi).map(t=>`<option value="${t}" ${(e?e.type:"sala")===t?"selected":""}>${yi[t][1]}</option>`).join("")}</select></label>
  <label class="field"><span>Descrição</span><input id="s-d" class="fld" maxlength="80" value="${$(e?e.d:"")}" placeholder="Opcional"></label>
  <button class="btn w" data-a="shelf-save" data-id="${e?e.id:""}">${D("ok")}${e?"Guardar alterações":"Criar espaço"}</button>${e?`<button class="btn danger w" data-a="shelf-del" data-id="${e.id}">${D("trash")}Apagar espaço</button>`:""}</div>`)}if(n.k==="log"){const e=Ge(n.pid);return e?Vn(`${Mn("Registar cuidado")}<p class="sub sm">${$(e.n)}</p><div class="tiles">${ul.map(t=>`<button class="tl" data-a="pick" data-v="${t[0]}" aria-pressed="${(n.t||"water")===t[0]}">${D(Uf[t[0]])}${t[1]}</button>`).join("")}</div><div class="form"><label class="field"><span>Data</span><input id="lg-d" class="fld" type="date" max="${ue()}" value="${ue()}"></label><label class="field"><span>Nota (opcional)</span><input id="lg-n" class="fld" maxlength="80" placeholder="Ex.: adubo líquido, vaso novo…"></label><p class="sub sm" style="margin-top:-4px">Rega e fertilização atualizam o calendário.</p><button class="btn w" data-a="log-save" data-id="${e.id}">${D("ok")}Guardar registo</button></div>`):""}if(n.k==="read"){const e=Ge(n.pid);if(!e)return"";const t=s=>s??"";return Vn(`${Mn("Atualizar leituras")}<p class="sub sm">${$(e.n)} · valores introduzidos por ti (sem sensores). Deixa vazio para limpar.</p><div class="form" style="margin-top:12px"><div class="two"><label class="field"><span>Humidade do ar (%)</span><input id="r-h" class="fld" type="number" min="0" max="100" value="${t(e.hum)}"></label><label class="field"><span>Temperatura (°C)</span><input id="r-t" class="fld" type="number" min="-10" max="60" step="0.5" value="${t(e.temp)}"></label></div><label class="field"><span>Humidade do solo (%)</span><input id="r-s" class="fld" type="number" min="0" max="100" value="${t(e.soil)}"></label><button class="btn w" data-a="read-save" data-id="${e.id}">${D("ok")}Guardar leituras</button></div>`)}if(n.k==="alerts"){const e=dl();return Vn(`${Mn("Alertas")}${e.length?`<div class="alist">${e.map(t=>`<div class="al"><span class="circ ${t.k==="over"?"warnc":"ct"}">${D(t.k==="task"?"ok":t.k==="fert"?"flask":"drop")}</span><span class="grow"><button class="aln" data-a="open" data-id="${t.p.id}">${$(t.p.n)}</button><div class="sub sm">${$(t.t)}</div></span>${t.k==="task"?`<button class="btn sm soft" data-a="task-done" data-pid="${t.p.id}" data-id="${t.id}">Feito</button>`:t.k==="fert"?`<button class="btn sm soft" data-a="log-open" data-pid="${t.p.id}" data-t="fert">Registar</button>`:`<button class="btn sm water" data-a="water" data-id="${t.p.id}">Regada</button>`}</div>`).join("")}</div>`:`<div class="empty"><span class="circ ct">${D("ok")}</span><b>Sem alertas</b><span>Está tudo em dia.</span></div>`}<p class="sub sm" style="margin-top:14px">${m.remind?"Avisos do browser ativos (só com a app aberta).":"Lembretes desativados no Perfil."}</p>`)}return""}function Zu(n,e){const t=m.waters,s=m.streak,r=m.lastDay,i=[];e&&cE(e),n.forEach(l=>{Xi(l,"water","Rega ("+Tn(l)+")","Marcada na app"),i.push([l,l.h[0].id]),m.waters++});const o=ue();m.lastDay!==o&&(m.streak++,m.lastDay=o),Dt(),m.plants.every(l=>l.days>0)&&iT(),j(n.length>1?n.length+" plantas regadas ✓":n[0].n+" regada ✓",()=>{i.forEach(([l,u])=>{l.h=l.h.filter(d=>d.id!==u),Ji(l)}),m.waters=t,m.streak=s,m.lastDay=r})}function RE(n){const e=W("#f-n").value.trim(),t=W("#f-sp").value||m.m&&m.m.sp||"outra",s=W("#f-sh").value,r=Math.round(+W("#f-ml").value),i=Math.round(+W("#f-fr").value),o=W("#f-note").value.trim();if(!e)return j("Dá um nome à planta"),!1;if(!(i>=1&&i<=90))return j("A frequência deve estar entre 1 e 90 dias"),!1;if(!(r>=0&&r<=2e3))return j("A água deve estar entre 0 e 2000 ml"),!1;if(n)Object.assign(Ge(n),{n:e,sp:t,shelf:s,ml:r,freq:i,note:o});else{let l=W("#f-last")&&W("#f-last").value||ue();l>ue()&&(l=ue());const u=m.plants.reduce((f,g)=>Math.max(f,+g.id||0),0)+1,d={id:u,n:e,sp:t,shelf:s,ml:r,freq:i,last0:l,note:o,fav:!1,h:[],tasks:[]};m.plants.push(d),Xi(d,"note","Planta adicionada","Ficha: "+ve[t].n),m.plant=u,m.tab="plantas",m.ptab="resumo",qe=!0}return m.m=null,j(n?"Planta atualizada ✓":"Planta adicionada ✓"),!0}function PE(n){const e=W("#s-n").value.trim(),t=W("#s-t").value,s=W("#s-d").value.trim();return e?(n?Object.assign(m.shelves.find(r=>r.id===n),{n:e,type:t,d:s}):m.shelves.push({id:"s"+Date.now().toString(36),n:e,type:t,d:s}),m.m=null,j(n?"Espaço atualizado ✓":"Espaço criado ✓"),!0):(j("Dá um nome ao espaço"),!1)}function CE(n){const e=Ge(n),t=m.m.t||"water",s=W("#lg-d").value||ue(),r=W("#lg-n").value.trim();if(s>ue())return j("A data não pode ser futura"),!1;const i=(ul.find(o=>o[0]===t)||[])[1]||"Registo";return Xi(e,t,t==="water"?"Rega ("+Tn(e)+")":i,r||(t==="water"?"Registada manualmente":""),dE(s)),t==="water"&&m.waters++,m.m=null,j("Cuidado registado ✓"),!0}function kE(n){const e=Ge(n),t=o=>{const l=W(o).value.trim();return l===""?null:+l},s=t("#r-h"),r=t("#r-t"),i=t("#r-s");return s!=null&&!(s>=0&&s<=100)||i!=null&&!(i>=0&&i<=100)||r!=null&&!(r>=-10&&r<=60)?(j("Há valores fora do intervalo"),!1):(e.hum=s,e.temp=r,e.soil=i,e.readAt=Date.now(),m.m=null,j("Leituras atualizadas ✓"),!0)}function DE(){const n=m.m;if(!(!n||n.k!=="dlg")){if(m.m=null,n.act==="del-plant"){const e=m.plants.findIndex(t=>String(t.id)===String(n.arg));e>=0&&(delete m.photos[m.plants[e].id],m.plants.splice(e,1),m.plant=null,j("Planta apagada"))}else if(n.act==="del-shelf")m.shelves=m.shelves.filter(e=>e.id!==n.arg),j("Espaço apagado");else if(n.act==="del-hist"){const[e,t]=n.arg.split("|"),s=Ge(e);s&&(s.h=s.h.filter(r=>r.id!==t),Ji(s),j("Registo apagado"))}else if(n.act==="del-acc"){BE();return}else if(n.act==="del-post")YE(n.arg);else if(n.act==="unfriend")fo(n.arg,"Amigo removido");else if(n.act==="import"&&Os){const e=fn();ls.forEach(t=>{m[t]=Os[t]!==void 0?Os[t]:e[t]}),Ei(),Os=null,j("Backup importado ✓")}}}function ml(n,e,t){const s=new Blob([e],{type:t}),r=document.createElement("a");r.href=URL.createObjectURL(s),r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(r.href),1500)}const NE=n=>'"'+String(n??"").replace(/"/g,'""')+'"',Yf=n=>"\uFEFF"+n.map(e=>e.map(NE).join(";")).join(`\r
`);function VE(){const n={};ls.forEach(e=>n[e]=m[e]),ml("floracabinet-backup-"+ue()+".json",JSON.stringify({app:"FloraCabinet",v:2,exported:new Date().toISOString(),user:m.sessionUser&&m.sessionUser.email,data:n},null,1),"application/json"),j("Backup exportado ✓")}function ME(){Dt(),ml("plantas-"+ue()+".csv",Yf([["nome","espécie","espaço","água_ml","frequência_dias","última_rega","próxima_rega","favorita","notas"]].concat(m.plants.map(n=>[n.n,(ve[n.sp]||ve.outra).n,bn(n),n.ml,n.freq,n.last,wt(n.last,n.freq),n.fav?"sim":"não",n.note||""]))),"text/csv"),j("Plantas exportadas ✓")}function OE(){const n=[["planta","data","tipo","título","descrição"]];m.plants.forEach(e=>e.h.forEach(t=>n.push([e.n,dt(new Date(t.ts)),t.k==="diag"?"Diagnóstico":(ul.find(s=>s[0]===t.k)||[0,t.k])[1],t.t,t.d]))),ml("historico-"+ue()+".csv",Yf(n),"text/csv"),j("Histórico exportado ✓")}const us=document.createElement("input");us.type="file";us.accept=".json,application/json";us.hidden=!0;document.body.appendChild(us);us.addEventListener("change",n=>{const e=n.target.files[0];if(!e)return;const t=new FileReader;t.onload=()=>{try{const s=JSON.parse(t.result),r=s.data||s;if(!r||!Array.isArray(r.plants))throw 0;Os=r,m.m={k:"dlg",title:"Importar backup",msg:"Substituir os dados atuais por este backup ("+r.plants.length+" plantas)?",ok:"Importar",act:"import"},ye()}catch{j("Ficheiro de backup inválido")}},t.readAsText(e),n.target.value=""});async function xE(n){Tt=!1;const e=wn(n.email);W("#app").textContent="A carregar os teus dados…",gE(e),m.loggedIn=!0,m.sessionUser={name:n.displayName||e.split("@")[0],email:e};try{const t=await Gi(xe(fe,"users",n.uid));t.exists()&&_E(t.data().state||{}),Tt=!0}catch(t){ge("Não foi possível carregar os dados do Firestore. Foram mantidos os dados deste dispositivo.",t)}await np(n),m.tab="home",m.plant=null,m.m=null,m.authView="login",qe=!0,ye(),Zi(),M.profile&&tt()}async function LE(){const n=wn(W("#login-email").value),e=W("#login-password").value;try{await A_(Te,n,e)}catch(t){ge("Não foi possível iniciar sessão.",t)}}async function $E(){const n=W("#signup-name").value.trim(),e=wn(W("#signup-email").value),t=W("#signup-password").value;if(!n||!/^\S+@\S+\.\S+$/.test(e)||t.length<6){j("Preenche tudo (palavra-passe com 6+ caracteres)");return}let s;try{s=await I_(Te,e,t)}catch(r){ge("Não foi possível criar a conta.",r);return}try{await Fh(s.user,{displayName:n})}catch(r){ge("A conta foi criada, mas não foi possível guardar o nome do perfil.",r);return}Te.currentUser&&Te.currentUser.uid===s.user.uid&&m.loggedIn&&(m.sessionUser.name=n,ye()),j("Conta criada com sucesso")}const gl=new _t;gl.setCustomParameters({prompt:"select_account"});const Xf=n=>!!n&&n.providerData.some(e=>e.providerId==="google.com")&&!n.providerData.some(e=>e.providerId==="password");async function FE(){try{await Z_(Te,gl)}catch(n){if(n&&(n.code==="auth/popup-closed-by-user"||n.code==="auth/cancelled-popup-request"))return;ge("Não foi possível entrar com a Google.",n)}}async function UE(){const n=wn(W("#recover-email").value);if(!n){j("Indica o e-mail");return}try{await b_(Te,n),j("Link de recuperação enviado para "+n),m.authView="login",ye()}catch(e){ge("Não foi possível enviar o link de recuperação.",e)}}async function jE(){const n=Te.currentUser,e=W("#pf-old").value,t=W("#pf-new").value;if(!n){j("Inicia sessão novamente para alterar a palavra-passe.");return}if(Xf(n)){j("Entraste com a Google: a palavra-passe é gerida na tua conta Google.");return}if(t.length<6){j("A nova palavra-passe precisa de 6+ caracteres");return}try{await Lh(n,tn.credential(n.email,e)),await P_(n,t),W("#pf-old").value="",W("#pf-new").value="",j("Palavra-passe alterada ✓")}catch(s){ge("Não foi possível alterar a palavra-passe.",s)}}async function zE(){const n=Te.currentUser,e=W("#pf-name").value.trim(),t=wn(W("#pf-email").value),s=W("#pf-user")?W("#pf-user").value:null;if(!n||!e||!/^\S+@\S+\.\S+$/.test(t)){j("Nome e e-mail válidos, por favor");return}if(s!=null&&!Zf.test(s.trim().toLowerCase().replace(/^@/,""))){j("Nome de utilizador: 3 a 20 caracteres (letras minúsculas, números, _ ou .)");return}const r=wn(m.sessionUser.email);try{if(await Fh(n,{displayName:e}),t!==r&&await R_(n,t),t!==r){const i={};ls.forEach(o=>i[o]=m[o]),localStorage.setItem(En(t),JSON.stringify(i)),localStorage.removeItem(En(r))}if(m.sessionUser={name:e,email:t},M.profile&&s!=null&&!await sp(s,e!==M.profile.name)){ye();return}j("Perfil atualizado ✓"),ye()}catch(i){ge("Não foi possível atualizar o perfil.",i)}}async function qE(){zs();try{Tt&&Te.currentUser&&await Ki(xe(fe,"users",Te.currentUser.uid),{state:Bf(),updatedAt:os()}),await N_(Te)}catch(n){ge("Não foi possível terminar sessão.",n)}}async function BE(){const n=Te.currentUser,e=Xf(n),t=e?null:prompt("Confirma a tua palavra-passe para eliminar a conta.");if(!n||!e&&!t){j("Eliminação cancelada");return}Tt=!1,clearTimeout(Ti);try{e?await ev(n,gl):await Lh(n,tn.credential(n.email,t));try{await XE(n.uid)}catch(s){console.error("Não foi possível apagar todos os dados sociais.",s)}await hn(xe(fe,"users",n.uid)),await V_(n);try{localStorage.removeItem(En(m.sessionUser.email))}catch(s){console.error("Não foi possível limpar os dados locais da conta.",s)}j("Conta eliminada")}catch(s){Tt=!!Te.currentUser,ge("Não foi possível eliminar a conta.",s),Tt&&Hf()}}const M={profile:null,needUser:!1,links:[],posts:[],results:null,q:"",draft:"",photo:null,view:"feed",busy:!1,ready:!1,err:null},Zf=/^[a-z0-9_.]{3,20}$/,Nt=()=>Te.currentUser&&Te.currentUser.uid,ep=(n,e)=>[n,e].sort().join("_"),HE=()=>String(9e15-Date.now()).padStart(16,"0")+Math.random().toString(36).slice(2,8),WE=n=>n&&typeof n.toMillis=="function"?n.toMillis():Date.now(),qs=n=>{const e=Nt();return n.from===e?{uid:n.to,username:n.toUser,name:n.toName}:{uid:n.from,username:n.fromUser,name:n.fromName}},_l=()=>{const n=Nt();return{acc:M.links.filter(e=>e.status==="accepted"),inc:M.links.filter(e=>e.status==="pending"&&e.to===n),out:M.links.filter(e=>e.status==="pending"&&e.from===n)}},Fa=n=>`<span class="pav" aria-hidden="true">${$((n||"?").trim().charAt(0).toUpperCase())}</span>`;function tp(){Object.assign(M,{profile:null,needUser:!1,links:[],posts:[],results:null,q:"",draft:"",photo:null,view:"feed",busy:!1,ready:!1,err:null})}async function np(n){tp();try{const e=await Gi(xe(fe,"profiles",n.uid));e.exists()?M.profile=e.data():M.needUser=!0}catch(e){M.err=e,console.error("Não foi possível carregar o perfil social.",e)}}async function sp(n,e){const t=String(n||"").trim().toLowerCase().replace(/^@/,""),s=Nt();if(!Zf.test(t))return j("Usa 3 a 20 caracteres: letras minúsculas, números, _ ou ."),!1;if(!s)return!1;const r=M.profile&&M.profile.username;if(r===t&&!e)return!0;try{const i=xe(fe,"usernames",t),o=await Gi(i);if(o.exists()&&o.data().uid!==s)return j("O nome @"+t+" já está em uso"),!1;const l=String(m.sessionUser&&m.sessionUser.name||t).slice(0,60),u=sE(fe);return u.set(i,{uid:s}),u.set(xe(fe,"profiles",s),{username:t,name:l,updatedAt:os()}),r&&r!==t&&u.delete(xe(fe,"usernames",r)),await u.commit(),M.profile={username:t,name:l},M.needUser=!1,M.err=null,!0}catch(i){return ge("Não foi possível guardar o nome de utilizador.",i),!1}}async function tt(){const n=Nt();if(!(!n||!M.profile||M.busy)){M.busy=!0;try{const e=await Zs(Xs(Ys(fe,"friendships"),Xn("users","array-contains",n)));M.links=e.docs.map(s=>Object.assign({id:s.id},s.data()));const t=await Zs(Xs(Ys(fe,"posts"),Xn("audience","array-contains",n),Vf(50)));M.posts=t.docs.map(s=>Object.assign({id:s.id},s.data())).sort((s,r)=>s.id<r.id?-1:1),M.err=null}catch(e){M.err=e,console.error("Não foi possível carregar o social.",e)}M.busy=!1,M.ready=!0,m.tab==="social"&&!m.m?ye():ea()}}async function GE(){const n=String(M.q||"").trim().toLowerCase().replace(/^@/,"");if(n.length<2){j("Escreve pelo menos 2 letras do nome de utilizador");return}try{const e=await Zs(Xs(Ys(fe,"profiles"),Xn("username",">=",n),Xn("username","<=",n+""),Vf(10)));M.results=e.docs.filter(t=>t.id!==Nt()).map(t=>Object.assign({uid:t.id},t.data()))}catch(e){ge("Não foi possível pesquisar.",e);return}ye()}async function KE(n){const e=Nt(),t=(M.results||[]).find(i=>i.uid===n);if(!e||!t)return;const s=ep(e,n),r=M.links.find(i=>i.id===s);if(r){if(r.status==="pending"&&r.to===e)return rp(s);j(r.status==="accepted"?"Já são amigos":"Pedido já enviado");return}try{await Ki(xe(fe,"friendships",s),{users:[e,n].sort(),from:e,to:n,status:"pending",fromUser:M.profile.username,fromName:M.profile.name,toUser:t.username,toName:t.name,createdAt:os()}),j("Pedido enviado a @"+t.username)}catch(i){ge("Não foi possível enviar o pedido (pode já existir um pedido desta pessoa).",i)}await tt()}async function rp(n){try{await Lf(xe(fe,"friendships",n),{status:"accepted",acceptedAt:os()}),j("Pedido aceite ✓")}catch(e){ge("Não foi possível aceitar o pedido.",e)}await tt()}async function fo(n,e){try{await hn(xe(fe,"friendships",n)),j(e)}catch(t){ge("Não foi possível concluir a ação.",t)}await tt()}async function QE(){const n=String(M.draft||"").trim(),e=M.photo||"",t=Nt();if(!n&&!e){j("Escreve algo ou adiciona uma foto");return}if(!t||!M.profile)return;const s=_l().acc.map(r=>qs(r).uid);try{await Ki(xe(fe,"posts",HE()),{uid:t,username:M.profile.username,name:M.profile.name,text:n.slice(0,1e3),photo:e,audience:[t].concat(s).slice(0,100),likes:[],createdAt:os()}),M.draft="",M.photo=null,j("Publicado ✓")}catch(r){ge("Não foi possível publicar.",r);return}await tt()}async function JE(n){const e=M.posts.find(r=>r.id===n),t=Nt();if(!e||!t)return;const s=(e.likes||[]).includes(t);e.likes=s?e.likes.filter(r=>r!==t):(e.likes||[]).concat(t),ye();try{await Lf(xe(fe,"posts",n),{likes:s?nE(t):tE(t)})}catch(r){ge("Não foi possível registar o gosto.",r),await tt()}}async function YE(n){try{await hn(xe(fe,"posts",n)),j("Post apagado")}catch(e){ge("Não foi possível apagar o post.",e)}await tt()}async function XE(n){const e=await Zs(Xs(Ys(fe,"posts"),Xn("audience","array-contains",n)));for(const r of e.docs)r.data().uid===n&&await hn(r.ref);const t=await Zs(Xs(Ys(fe,"friendships"),Xn("users","array-contains",n)));for(const r of t.docs)await hn(r.ref);const s=await Gi(xe(fe,"profiles",n));if(s.exists()){const r=s.data().username;await hn(s.ref),r&&await hn(xe(fe,"usernames",r)).catch(()=>{})}}function ZE(){const n=$((m.sessionUser&&m.sessionUser.name||"").split(" ")[0]),e=$((m.sessionUser&&m.sessionUser.email||"").split("@")[0].toLowerCase().replace(/[^a-z0-9_.]/g,"").slice(0,20));return`<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${et.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${et.philo}</svg><h2>Partilha o teu jardim com os teus amigos.</h2><p>O nome de utilizador é a forma como os teus amigos te encontram.</p></div><div class="auth-pane"><div class="auth-card">
 <div class="auth-brand"><div class="brand-mark">${D("at")}</div><div><div class="lbl auth-kicker">Só falta um passo${n?", "+n:""}</div><div class="auth-title">Escolhe o teu nome de utilizador</div></div></div>
 <p class="auth-subtitle">3 a 20 caracteres: letras minúsculas, números, _ ou ponto. Podes mudá-lo depois no Perfil.</p>
 <form class="auth-form" id="username-form"><label class="field"><span>Nome de utilizador</span><span class="unf"><b>@</b><input id="un-input" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ex.: ${e||"jardim.da.sofia"}" value="${e}" required></span></label><button class="btn w auth-btn" type="submit" data-a="auth-username">${D("ok")}Continuar</button></form>
 <div class="auth-foot"><span>Não és tu?</span><button class="inline-action" data-a="logout">Terminar sessão</button></div></div></div></div>`}function eT(){const n=Nt(),e=cs("Social")+`<div class="row sp"><h1>Social</h1><button class="ib" data-a="soc-refresh" aria-label="Atualizar">${D("refresh")}</button></div>`;if(M.err&&!M.profile){const g=M.err.code==="permission-denied";return e+`<div class="card empty"><span class="circ warnc">${D("info")}</span><b>${g?"O social ainda não está ativo":"Não foi possível carregar o social"}</b><span>${g?"As regras do Firestore para amigos e posts ainda não foram publicadas.":"Verifica a ligação à internet e tenta outra vez."}</span><button class="btn sm" data-a="soc-retry">${D("refresh")}Tentar de novo</button></div>`}if(!M.profile)return e+`<div class="card empty"><span class="circ ct">${D("users")}</span><b>A carregar…</b></div>`;!M.ready&&!M.busy&&setTimeout(tt);const{acc:t,inc:s,out:r}=_l(),i=`<div class="seg soc-tabs"><button data-a="soc-view" data-v="feed" aria-pressed="${M.view==="feed"}">Feed</button><button data-a="soc-view" data-v="amigos" aria-pressed="${M.view==="amigos"}">Amigos${s.length?` <i class="sbdg">${s.length}</i>`:""}</button></div>`,o=M.err?`<div class="card empty"><span class="circ warnc">${D("info")}</span><b>Não foi possível atualizar</b><span>${M.err.code==="permission-denied"?"As regras do Firestore para amigos e posts ainda não foram publicadas.":"Verifica a ligação e tenta outra vez."}</span></div>`:"",l=M.ready?"":`<div class="card empty"><span class="circ ct">${D("refresh")}</span><b>A carregar…</b></div>`;if(M.view==="amigos"){const g=C=>{const x=M.links.find(N=>N.id===ep(n,C));return x?x.status==="accepted"?`<span class="chip">${D("ok")}Amigos</span>`:x.to===n?`<button class="btn sm" data-a="soc-accept" data-id="${x.id}">Aceitar</button>`:`<span class="chip">${D("clock")}Pedido enviado</span>`:`<button class="btn sm" data-a="soc-add" data-id="${C}">${D("plus")}Adicionar</button>`},_=(C,x)=>`<div class="it">${Fa(C.name)}<span class="grow"><div class="name">${$(C.name)}</div><div class="sub sm">@${$(C.username)}</div></span>${x}</div>`,R=M.results==null?"":`<div class="card list">${M.results.map(C=>_(C,g(C.uid))).join("")||`<div class="empty">Ninguém encontrado com @${$(M.q.replace(/^@/,""))}…</div>`}</div>`;return e+i+o+`<div class="cols soc-cols"><div>
  <div class="sec"><h2>Adicionar amigos</h2></div>
  <form class="soc-search" id="soc-search"><span class="search">${D("search")}<input id="soc-q" type="search" value="${$(M.q)}" placeholder="Procurar por nome de utilizador…" autocapitalize="none" spellcheck="false" autocomplete="off"></span><button class="btn" type="submit" data-a="soc-search">Procurar</button></form>
  ${R}
  ${s.length?`<div class="sec"><h2>Pedidos recebidos</h2><span class="tag">${s.length}</span></div><div class="card list">${s.map(C=>_(qs(C),`<div class="row" style="gap:6px"><button class="btn sm" data-a="soc-accept" data-id="${C.id}">Aceitar</button><button class="btn ghost sm" data-a="soc-decline" data-id="${C.id}">Recusar</button></div>`)).join("")}</div>`:""}
  ${r.length?`<div class="sec"><h2>Pedidos enviados</h2></div><div class="card list">${r.map(C=>_(qs(C),`<button class="btn ghost sm" data-a="soc-cancel" data-id="${C.id}">Cancelar</button>`)).join("")}</div>`:""}
  </div><div>
  <div class="sec"><h2>Os teus amigos</h2><span class="tag">${t.length}</span></div>
  ${l||`<div class="card list">${t.map(C=>_(qs(C),`<button class="ib sm-ib" data-a="soc-unfriend" data-id="${C.id}" aria-label="Remover amigo">${D("x")}</button>`)).join("")||`<div class="empty"><span class="circ ct">${D("users")}</span><b>Ainda sem amigos</b><span>Procura o nome de utilizador de alguém para enviares um pedido.</span></div>`}</div>`}
  <p class="sub sm" style="margin-top:8px">O teu nome de utilizador é <b>@${$(M.profile.username)}</b>. Partilha-o para te encontrarem.</p>
  </div></div>`}const u=g=>/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(g||""),d=g=>{const _=g.uid===n,R=(g.likes||[]).includes(n),C=(g.likes||[]).length;return`<article class="card post"><div class="row">${Fa(g.name)}<span class="grow"><b>${$(g.name)}</b><div class="sub sm">@${$(g.username)} · ${ho(WE(g.createdAt))}</div></span>${_?`<button class="ib sm-ib" data-a="soc-delpost" data-id="${$(g.id)}" aria-label="Apagar post">${D("trash")}</button>`:""}</div>
  ${g.text?`<p class="ptx">${$(g.text)}</p>`:""}${u(g.photo)?`<img class="pimg" src="${g.photo}" alt="Foto de ${$(g.name)}" loading="lazy">`:""}
  <div class="pact"><button class="lk${R?" on":""}" data-a="soc-like" data-id="${$(g.id)}" aria-pressed="${R}" aria-label="Gosto">${D("heart")}<span>${C||""}</span></button></div></article>`},f=`<div class="card composer"><div class="row" style="align-items:flex-start">${Fa(M.profile.name)}<textarea id="soc-draft" maxlength="1000" rows="3" placeholder="Partilha algo sobre as tuas plantas…">${$(M.draft)}</textarea></div>
  ${M.photo?`<div class="cph"><img src="${M.photo}" alt="Pré-visualização"><button class="ib sm-ib" data-a="soc-nophoto" aria-label="Remover foto">${D("x")}</button></div>`:""}
  <div class="row sp" style="margin-top:12px"><button class="btn ghost sm" data-a="soc-photo">${D("img")}Foto</button><span class="sub sm grow" style="text-align:right">${t.length?"Visível para ti e para "+t.length+(t.length===1?" amigo":" amigos"):"Só tu vês, até adicionares amigos"}</span><button class="btn sm" data-a="soc-post">${D("send")}Publicar</button></div></div>`;return e+i+o+`<div class="feed">${f}${l||M.posts.map(d).join("")||`<div class="card empty"><span class="circ ct">${D("leaf")}</span><b>O feed está vazio</b><span>${t.length?"Ainda ninguém publicou. Sê o primeiro!":"Adiciona amigos no separador Amigos para veres as publicações deles."}</span></div>`}</div>`}function tT(n,e){const t=ue(),s=dt(new Date(n,e,1)),r=dt(new Date(n,e+1,0)),i={},o=(l,u,d)=>{l<s||l>r||(i[l]=i[l]||[]).push({p:u,k:d})};return m.plants.forEach(l=>{const u=new Set(l.h.filter(g=>g.k==="water").map(g=>dt(new Date(g.ts))));u.forEach(g=>o(g,l,"done"));const d=wt(l.last,l.freq);d<t&&o(d,l,"late");let f=d<t?t:d;for(f===t&&u.has(t)&&(f=wt(t,l.freq));f<=r;f=wt(f,l.freq))o(f,l,f===t?"today":"plan")}),i}function nT(){Dt();const n=new Date,e=+m.calM||0,t=new Date(n.getFullYear(),n.getMonth()+e,1),s=t.getFullYear(),r=t.getMonth(),i=ue(),o=tT(s,r),l=new Date(s,r+1,0).getDate(),u=(t.getDay()+6)%7,d=m.calD&&m.calD.slice(0,7)===dt(t).slice(0,7)?m.calD:e===0?i:dt(t),f=t.toLocaleDateString("pt-PT",{month:"long",year:"numeric"}),g=f.charAt(0).toUpperCase()+f.slice(1),_=Object.keys(o).filter(F=>o[F].some(B=>B.k!=="done")&&F>=i).length,R=[];for(let F=0;F<u;F++)R.push('<span class="cd pad"></span>');for(let F=1;F<=l;F++){const B=dt(new Date(s,r,F)),H=o[B]||[],oe=H.some(se=>se.k==="late")?"late":H.some(se=>se.k==="today")?"today":H.some(se=>se.k==="plan")?"plan":H.length?"done":"",je=F+" de "+t.toLocaleDateString("pt-PT",{month:"long"})+(H.length?": "+H.length+(H.length===1?" rega":" regas"):"");R.push(`<button class="cd ${oe}${B===i?" now":""}" data-a="cal-day" data-v="${B}" aria-pressed="${B===d}" aria-label="${je}"><b>${F}</b>${H.length?`<i>${D("drop")}${H.length>1?H.length:""}</i>`:""}</button>`)}const C=o[d]||[],x=new Date(d+"T12:00:00").toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}),N=F=>F.k==="done"?`<span class="chip">${D("ok")}Regada</span>`:F.k==="late"?'<span class="tag late">Atrasada</span>':F.k==="today"?`<button class="btn water sm" data-a="water" data-id="${F.p.id}">${D("drop")}Regar</button>`:'<span class="tag">Prevista</span>';return cs("Calendário")+`<h1>Calendário de rega</h1><p class="sub">${m.plants.length?_+(_===1?" dia com rega":" dias com rega")+" por fazer neste mês.":"Adiciona plantas para veres aqui os dias de rega."}</p>
 <div class="cols cal-cols"><div class="card cal">
  <div class="row sp cal-h"><button class="ib sm-ib" data-a="cal-m" data-v="-1" aria-label="Mês anterior">${D("cl")}</button><h2>${g}</h2><button class="ib sm-ib" data-a="cal-m" data-v="1" aria-label="Mês seguinte">${D("cr")}</button></div>
  <div class="cal-g cal-w">${["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"].map(F=>`<span>${F}</span>`).join("")}</div>
  <div class="cal-g">${R.join("")}</div>
  <div class="cal-k"><span><i class="k plan"></i>Prevista</span><span><i class="k today"></i>Hoje</span><span><i class="k late"></i>Atrasada</span><span><i class="k done"></i>Regada</span>${e?'<button class="inline-action" data-a="cal-m" data-v="0">Voltar a hoje</button>':""}</div>
 </div><div>
  <div class="sec" style="margin-top:0"><h2>${x.charAt(0).toUpperCase()+x.slice(1)}</h2>${C.length?`<span class="tag">${C.length} planta${C.length===1?"":"s"}</span>`:""}</div>
  <div class="card list">${C.map(F=>`<div class="it"><button class="row grow" data-a="open" data-id="${F.p.id}" data-tab="rega" style="gap:14px">${Zn(F.p,"thumb")}<span class="grow"><div class="name">${$(F.p.n)}</div><div class="sub sm">${$(bn(F.p))} · ${Tn(F.p)}</div></span></button>${N(F)}</div>`).join("")||`<div class="empty"><span class="circ ct">${D("cal")}</span><b>Sem regas neste dia</b></div>`}</div>
 </div></div>`}const sT={home:Gf,armario:wE,plantas:TE,calendario:nT,social:eT,perfil:AE},rT=[["home","home","Início"],["armario","box","Armário"],["plantas","plant","Plantas"],["calendario","cal","Calendário"],["social","users","Social"],["perfil","user","Perfil"]];function iT(){const n=document.createElement("div");n.className="confetti";const e=["#2e6b4b","#7fd9a4","#f4c95d","#6cb7ff","#ff9f80"];n.innerHTML=Array.from({length:40},(t,s)=>`<i style="left:${Math.random()*100}%;background:${e[s%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720)}deg"></i>`).join(""),document.body.appendChild(n),setTimeout(()=>n.remove(),2500)}function aT(n,e){if(!n.appendChild||!n.getBoundingClientRect||e.clientX==null)return;const t=n.getBoundingClientRect(),s=document.createElement("span"),r=Math.max(t.width,t.height);s.className="rip",s.style.cssText=`width:${r}px;height:${r}px;left:${e.clientX-t.left-r/2}px;top:${e.clientY-t.top-r/2}px`,n.appendChild(s),setTimeout(()=>s.remove(),600)}function oT(){!document.querySelectorAll||typeof requestAnimationFrame>"u"||document.querySelectorAll(".cnt").forEach(n=>{const e=+n.dataset.n;if(!e)return;const t=performance.now(),s=r=>{const i=Math.min(1,(r-t)/800);n.textContent=Math.round(e*(1-Math.pow(1-i,3))),i<1&&requestAnimationFrame(s)};n.textContent="0",requestAnimationFrame(s)})}function lT(){W("#nav").innerHTML=`<div class="nbrand">${D("plant")}<span>FloraCabinet</span></div><div class="nlist"><i class="nind"></i>${rT.map(n=>`<button data-a="tab" data-v="${n[0]}">${D(n[1])}<span>${n[2]}</span></button>`).join("")}</div><button class="nuser" data-a="tab" data-v="perfil"><span class="av"></span><span class="nu"><b></b><small></small></span></button>`}function ea(){const n=W("#nav");if(!n||!n.querySelector)return;let e=null;n.querySelectorAll(".nlist>button").forEach(d=>{d.dataset.v===m.tab?(d.setAttribute("aria-current","page"),e=d):d.removeAttribute("aria-current")});const t=n.querySelector('.nlist>button[data-v="social"]'),s=m.loggedIn?_l().inc.length:0;if(t){let d=t.querySelector(".bdg");s?(d||(d=document.createElement("i"),d.className="bdg",t.appendChild(d)),d.textContent=s):d&&d.remove()}const r=n.querySelector(".nind");e&&r&&e.offsetWidth&&(r.style.cssText=`width:${e.offsetWidth}px;height:${e.offsetHeight}px;transform:translate(${e.offsetLeft}px,${e.offsetTop}px)`);const i=m.sessionUser||{},o=n.querySelector(".nuser .av"),l=n.querySelector(".nu b"),u=n.querySelector(".nu small");o&&(o.innerHTML=m.avatar?`<img src="${m.avatar}" alt="">`:cl()),l&&(l.textContent=i.name||""),u&&(u.textContent=i.email||"")}function ye(){vE();const n=W("#app"),e=qe;if(n.className=e?"enter":"",document.body.classList.toggle("authed",!!m.loggedIn),!m.loggedIn){n.innerHTML=hE(),qe=!1,zs();return}if(M.needUser){document.body.classList.remove("authed"),n.innerHTML=ZE(),qe=!1,zs();return}Dt(),n.innerHTML=(sT[m.tab]||Gf)()+SE(),m.pop=!1,m.swap=!1,ea(),hl(),e&&oT(),qe=!1,zs()}document.addEventListener("click",n=>{const e=n.target.closest("[data-a]");if(!e)return;const t=e.dataset.a,s=e.dataset.v,r=e.dataset.id,i=e.dataset.pid;t.startsWith("auth-")&&n.preventDefault();const o=n.target.closest(".btn,#nav button");if(o&&aT(o,n),t==="undo"){const l=wi;wi=null,W("#toast").classList.remove("on"),l&&l(),ye();return}if(t==="eye"){const l=document.getElementById(e.dataset.t),u=l.type==="password";l.type=u?"text":"password",e.innerHTML=D(u?"eyeoff":"eye"),e.setAttribute("aria-label",u?"Esconder palavra-passe":"Mostrar palavra-passe");return}if(t==="theme-cycle"){m.theme=Wf()?"light":"dark",ye();return}if(t==="auth-mode"){m.authView=s,qe=!0,ye();return}if(t==="auth-login"){LE();return}if(t==="auth-signup"){$E();return}if(t==="auth-google"){FE();return}if(t==="auth-username"){const l=W("#un-input");e.disabled=!0,sp(l&&l.value).then(u=>{e.disabled=!1,u&&(j("Olá, @"+M.profile.username+"!"),m.tab="home",qe=!0,ye())});return}if(t==="auth-recover"){UE();return}if(t==="logout"){qE();return}if(m.loggedIn){if(t==="tab")m.tab=s,m.plant=null,m.m=null,qe=!0,scrollTo(0,0),s==="social"&&M.profile&&tt();else if(t==="soc-view")M.view=s,qe=!0;else if(t==="soc-refresh"||t==="soc-retry"){if(t==="soc-retry"&&!M.profile&&Te.currentUser){np(Te.currentUser).then(()=>{ye(),tt()});return}tt();return}else if(t==="soc-search"){n.preventDefault();const l=W("#soc-q");M.q=l?l.value:"",GE();return}else if(t==="soc-add"){e.disabled=!0,KE(r);return}else if(t==="soc-accept"){e.disabled=!0,rp(r);return}else if(t==="soc-decline"){e.disabled=!0,fo(r,"Pedido recusado");return}else if(t==="soc-cancel"){e.disabled=!0,fo(r,"Pedido cancelado");return}else if(t==="soc-unfriend"){const l=M.links.find(u=>u.id===r);m.m={k:"dlg",title:"Remover amigo",msg:"Remover @"+(l?qs(l).username:"")+" dos teus amigos? Deixam de ver as publicações novas um do outro.",ok:"Remover",act:"unfriend",arg:r}}else if(t==="soc-photo"){window._for="post",W("#file").click();return}else if(t==="soc-nophoto")M.photo=null;else if(t==="soc-post"){e.disabled=!0,QE().finally(()=>{e.disabled=!1});return}else if(t==="soc-like"){JE(r);return}else if(t==="soc-delpost")m.m={k:"dlg",title:"Apagar post",msg:"Apagar esta publicação? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-post",arg:r};else if(t==="water")Zu([Ge(r)],e);else if(t==="water-all"){const l=m.plants.filter(u=>u.days<=0);l.length?Zu(l,e):j("Todas as plantas estão em dia ✓")}else if(t==="open")m.tab="plantas",m.plant=+r,m.ptab=e.dataset.tab||"resumo",m.hf="all",m.m=null,qe=!0,scrollTo(0,0);else if(t==="back")m.plant=null,qe=!0;else if(t==="cal-m")m.calM=+s==0?0:(+m.calM||0)+ +s,m.calD=null;else if(t==="cal-day")m.calD=s;else if(t==="ptab")m.ptab=s,m.swap=!0;else if(t==="hf")m.hf=s;else if(t==="fav"){const l=Ge(r);l.fav=!l.fav,m.pop=l.fav}else if(t==="filter")m.tab="plantas",m.plant=null,m.f=s,m.q="",qe=!0,scrollTo(0,0);else if(t==="fil")m.f=s;else if(t==="clear")m.f="all",m.q="";else if(t==="bell")m.m={k:"alerts"};else if(t==="mx")m.m=null;else if(t==="dlg-ok")DE();else if(t==="plant-new")m.shelves.length?m.m={k:"plant",shelf:e.dataset.shelf||"",sp:"monstera"}:(j("Cria primeiro um espaço para as plantas"),m.m={k:"shelf"});else if(t==="plant-edit")m.m={k:"plant",id:r,sp:(Ge(r)||{}).sp};else if(t==="plant-save"){if(!RE(r))return}else if(t==="plant-del"){const l=Ge(r);m.m={k:"dlg",title:"Apagar planta",msg:"Apagar «"+l.n+"» e todo o seu histórico? Esta ação não pode ser desfeita.",ok:"Apagar",act:"del-plant",arg:r}}else if(t==="shelf-new")m.m={k:"shelf"};else if(t==="shelf-edit")m.m={k:"shelf",id:r};else if(t==="shelf-save"){if(!PE(r))return}else if(t==="shelf-del"){const l=m.shelves.find(d=>d.id===r),u=m.plants.filter(d=>d.shelf===r).length;if(u){j("Move ou apaga primeiro as "+u+" planta"+(u>1?"s":"")+" deste espaço");return}m.m={k:"dlg",title:"Apagar espaço",msg:"Apagar o espaço «"+l.n+"»?",ok:"Apagar",act:"del-shelf",arg:r}}else if(t==="log-open")m.m={k:"log",pid:+i,t:e.dataset.t||"water"};else if(t==="pick"){m.m.t=s,document.querySelectorAll(".tl").forEach(l=>l.setAttribute("aria-pressed",String(l.dataset.v===s)));return}else if(t==="log-save"){if(!CE(r))return}else if(t==="read-edit")m.m={k:"read",pid:+r};else if(t==="read-save"){if(!kE(r))return}else if(t==="hdel")m.m={k:"dlg",title:"Apagar registo",msg:"Apagar este registo do histórico?",ok:"Apagar",act:"del-hist",arg:i+"|"+r};else if(t==="task-done"){const l=Ge(i),u=l&&l.tasks.find(d=>d.id===r);u&&(u.done=!0,Xi(l,"note","Tarefa concluída",u.t),j("Tarefa concluída ✓"))}else if(t==="photo"){window._for=e.dataset.for,W(e.dataset.src==="cam"?"#cam":"#file").click();return}else if(t==="avatar"){window._for="avatar",W("#file").click();return}else if(t==="theme")m.theme=s;else if(t==="remind")m.remind=!m.remind,m.remind&&"Notification"in window&&(Notification.permission==="default"?Notification.requestPermission().then(l=>{j(l==="granted"?"Notificações do browser ativadas":"Sem permissão do browser: os alertas ficam só na app"),Zi()}):Notification.permission==="denied"&&j("Notificações bloqueadas no browser: os alertas ficam só na app"));else if(t==="tips")m.tips=!m.tips;else if(t==="save-profile"){zE();return}else if(t==="save-pw"){jE();return}else if(t==="export-json"){VE();return}else if(t==="export-csv"){ME();return}else if(t==="export-hist"){OE();return}else if(t==="import-pick"){us.click();return}else t==="delete-acc"&&(m.m={k:"dlg",title:"Eliminar conta",msg:"Eliminar a conta Firebase e os dados sincronizados? Exporta um backup antes, se precisares.",ok:"Eliminar",act:"del-acc"});ye()}});document.addEventListener("submit",n=>{const e=n.target;if(!e||!e.matches(".auth-form,#soc-search"))return;n.preventDefault();const t=e.querySelector("button[data-a]");t&&t.click()});function ip(n){const e=n.target.files[0];if(!e)return;const t=window._for,s=new FileReader;s.onload=()=>{uE(s.result,t==="avatar"?256:900,r=>{if(t==="post"){if(r.length>78e4){j("A foto é demasiado grande. Experimenta outra.");return}M.photo=r,ye();return}t==="avatar"?(m.avatar=r,j("Foto de perfil atualizada")):(m.photos[+t]=r,j("Foto guardada")),ye()})},s.readAsDataURL(e),n.target.value=""}W("#file").addEventListener("change",ip);W("#cam").addEventListener("change",ip);document.addEventListener("input",n=>{if(n.target.id==="f-q"){const e=W("#f-sp"),t=e.value||m.m&&m.m.sp||"";e.innerHTML=Jf(n.target.value,t),!e.value&&e.options.length&&!e.options[0].disabled&&(e.selectedIndex=0,e.dispatchEvent(new Event("change",{bubbles:!0})))}if(n.target.id==="soc-draft"&&(M.draft=n.target.value),n.target.id==="soc-q"&&(M.q=n.target.value),n.target.id==="psearch"){m.q=n.target.value;const e=W("#pgrid");e&&(e.innerHTML=Qf(),hl());const t=W("#pcount");t&&(t.textContent=Kf().length+" de "+m.plants.length+" plantas")}});document.addEventListener("change",n=>{const e=n.target;if(e.id==="f-sp"&&m.m&&m.m.k==="plant"&&(m.m.sp=e.value),e.id==="f-sp"&&m.m&&m.m.k==="plant"&&!m.m.id){const t=ve[e.value],s=W("#f-n");s&&(!s.value.trim()||Object.values(ve).some(r=>r.n===s.value))&&(s.value=t.n),W("#f-ml").value=t.ml,W("#f-fr").value=t.freq}});document.addEventListener("keydown",n=>{n.key==="Escape"&&m.m&&(m.m=null,ye())});document.addEventListener("visibilitychange",()=>{document.hidden||(ye(),Zi())});window.addEventListener("resize",ea);window.addEventListener("load",ea);setInterval(Zi,1800*1e3);lT();window.__fcReady=!0;D_(Te,n=>{if(n){xE(n).catch(e=>ge("Não foi possível iniciar a sessão.",e));return}Tt=!1,clearTimeout(Ti),tp(),m.loggedIn=!1,m.sessionUser=null,m.authView="login",m.m=null,qe=!0,ye()},n=>ge("Não foi possível verificar a sessão Firebase.",n));
