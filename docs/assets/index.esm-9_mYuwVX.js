import{F as _e,_ as Ee,L as me,g as re,a as ae,b as ce,c as ve,d as x,e as Oe,C as Te,r as $}from"./index-DfGRLrr8.js";var U="@firebase/ai",P="1.4.1";/**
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
 */const T="AI",j="us-central1",ye="https://firebasevertexai.googleapis.com",Ie="v1beta",B=P,be="gl-js",Ce=180*1e3;/**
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
 */const F=["user","model","function","system"];var H;(function(e){e.HARM_CATEGORY_HATE_SPEECH="HARM_CATEGORY_HATE_SPEECH",e.HARM_CATEGORY_SEXUALLY_EXPLICIT="HARM_CATEGORY_SEXUALLY_EXPLICIT",e.HARM_CATEGORY_HARASSMENT="HARM_CATEGORY_HARASSMENT",e.HARM_CATEGORY_DANGEROUS_CONTENT="HARM_CATEGORY_DANGEROUS_CONTENT"})(H||(H={}));var V;(function(e){e.BLOCK_LOW_AND_ABOVE="BLOCK_LOW_AND_ABOVE",e.BLOCK_MEDIUM_AND_ABOVE="BLOCK_MEDIUM_AND_ABOVE",e.BLOCK_ONLY_HIGH="BLOCK_ONLY_HIGH",e.BLOCK_NONE="BLOCK_NONE",e.OFF="OFF"})(V||(V={}));var Y;(function(e){e.SEVERITY="SEVERITY",e.PROBABILITY="PROBABILITY"})(Y||(Y={}));var K;(function(e){e.NEGLIGIBLE="NEGLIGIBLE",e.LOW="LOW",e.MEDIUM="MEDIUM",e.HIGH="HIGH"})(K||(K={}));var A;(function(e){e.HARM_SEVERITY_NEGLIGIBLE="HARM_SEVERITY_NEGLIGIBLE",e.HARM_SEVERITY_LOW="HARM_SEVERITY_LOW",e.HARM_SEVERITY_MEDIUM="HARM_SEVERITY_MEDIUM",e.HARM_SEVERITY_HIGH="HARM_SEVERITY_HIGH",e.HARM_SEVERITY_UNSUPPORTED="HARM_SEVERITY_UNSUPPORTED"})(A||(A={}));var J;(function(e){e.SAFETY="SAFETY",e.OTHER="OTHER",e.BLOCKLIST="BLOCKLIST",e.PROHIBITED_CONTENT="PROHIBITED_CONTENT"})(J||(J={}));var R;(function(e){e.STOP="STOP",e.MAX_TOKENS="MAX_TOKENS",e.SAFETY="SAFETY",e.RECITATION="RECITATION",e.OTHER="OTHER",e.BLOCKLIST="BLOCKLIST",e.PROHIBITED_CONTENT="PROHIBITED_CONTENT",e.SPII="SPII",e.MALFORMED_FUNCTION_CALL="MALFORMED_FUNCTION_CALL"})(R||(R={}));var q;(function(e){e.AUTO="AUTO",e.ANY="ANY",e.NONE="NONE"})(q||(q={}));var X;(function(e){e.MODALITY_UNSPECIFIED="MODALITY_UNSPECIFIED",e.TEXT="TEXT",e.IMAGE="IMAGE",e.VIDEO="VIDEO",e.AUDIO="AUDIO",e.DOCUMENT="DOCUMENT"})(X||(X={}));const ot={TEXT:"TEXT",IMAGE:"IMAGE"};/**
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
 */var _;(function(e){e.STRING="string",e.NUMBER="number",e.INTEGER="integer",e.BOOLEAN="boolean",e.ARRAY="array",e.OBJECT="object"})(_||(_={}));/**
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
 */var W;(function(e){e.BLOCK_LOW_AND_ABOVE="block_low_and_above",e.BLOCK_MEDIUM_AND_ABOVE="block_medium_and_above",e.BLOCK_ONLY_HIGH="block_only_high",e.BLOCK_NONE="block_none"})(W||(W={}));var z;(function(e){e.BLOCK_ALL="dont_allow",e.ALLOW_ADULT="allow_adult",e.ALLOW_ALL="allow_all"})(z||(z={}));var Z;(function(e){e.SQUARE="1:1",e.LANDSCAPE_3x4="3:4",e.PORTRAIT_4x3="4:3",e.LANDSCAPE_16x9="16:9",e.PORTRAIT_9x16="9:16"})(Z||(Z={}));/**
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
 */const E={VERTEX_AI:"VERTEX_AI",GOOGLE_AI:"GOOGLE_AI"};/**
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
 */class de{constructor(t){this.backendType=t}}class N extends de{constructor(){super(E.GOOGLE_AI)}}class C extends de{constructor(t=j){super(E.VERTEX_AI),t?this.location=t:this.location=j}}/**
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
 */class Se{constructor(t,n,s,i){this.app=t,this.backend=n;const o=i==null?void 0:i.getImmediate({optional:!0}),r=s==null?void 0:s.getImmediate({optional:!0});this.auth=r||null,this.appCheck=o||null,n instanceof C?this.location=n.location:this.location=""}_delete(){return Promise.resolve()}}/**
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
 */class c extends _e{constructor(t,n,s){const i=T,o=`${i}/${t}`,r=`${i}: ${n} (${o})`;super(t,r),this.code=t,this.customErrorData=s,Error.captureStackTrace&&Error.captureStackTrace(this,c),Object.setPrototypeOf(this,c.prototype),this.toString=()=>r}}/**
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
 */function le(e){if(e instanceof N)return`${T}/googleai`;if(e instanceof C)return`${T}/vertexai/${e.location}`;throw new c("error",`Invalid backend: ${JSON.stringify(e.backendType)}`)}function Ae(e){const t=e.split("/");if(t[0]!==T)throw new c("error",`Invalid instance identifier, unknown prefix '${t[0]}'`);switch(t[1]){case"vertexai":const s=t[2];if(!s)throw new c("error",`Invalid instance identifier, unknown location '${e}'`);return new C(s);case"googleai":return new N;default:throw new c("error",`Invalid instance identifier string: '${e}'`)}}/**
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
 */class O{constructor(t,n){var s,i,o,r,a,l;if(!((i=(s=t.app)===null||s===void 0?void 0:s.options)===null||i===void 0)&&i.apiKey)if(!((r=(o=t.app)===null||o===void 0?void 0:o.options)===null||r===void 0)&&r.projectId)if(!((l=(a=t.app)===null||a===void 0?void 0:a.options)===null||l===void 0)&&l.appId){if(this._apiSettings={apiKey:t.app.options.apiKey,project:t.app.options.projectId,appId:t.app.options.appId,automaticDataCollectionEnabled:t.app.automaticDataCollectionEnabled,location:t.location,backend:t.backend},Ee(t.app)&&t.app.settings.appCheckToken){const u=t.app.settings.appCheckToken;this._apiSettings.getAppCheckToken=()=>Promise.resolve({token:u})}else t.appCheck&&(this._apiSettings.getAppCheckToken=()=>t.appCheck.getToken());t.auth&&(this._apiSettings.getAuthToken=()=>t.auth.getToken()),this.model=O.normalizeModelName(n,this._apiSettings.backend.backendType)}else throw new c("no-app-id",'The "appId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid app ID.');else throw new c("no-project-id",'The "projectId" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid project ID.');else throw new c("no-api-key",'The "apiKey" field is empty in the local Firebase config. Firebase AI requires this field to contain a valid API key.')}static normalizeModelName(t,n){return n===E.GOOGLE_AI?O.normalizeGoogleAIModelName(t):O.normalizeVertexAIModelName(t)}static normalizeGoogleAIModelName(t){return`models/${t}`}static normalizeVertexAIModelName(t){let n;return t.includes("/")?t.startsWith("models/")?n=`publishers/google/${t}`:n=t:n=`publishers/google/models/${t}`,n}}/**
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
 */const g=new me("@firebase/vertexai");/**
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
 */var y;(function(e){e.GENERATE_CONTENT="generateContent",e.STREAM_GENERATE_CONTENT="streamGenerateContent",e.COUNT_TOKENS="countTokens",e.PREDICT="predict"})(y||(y={}));class ue{constructor(t,n,s,i,o){this.model=t,this.task=n,this.apiSettings=s,this.stream=i,this.requestOptions=o}toString(){const t=new URL(this.baseUrl);return t.pathname=`/${this.apiVersion}/${this.modelPath}:${this.task}`,t.search=this.queryParams.toString(),t.toString()}get baseUrl(){var t;return((t=this.requestOptions)===null||t===void 0?void 0:t.baseUrl)||ye}get apiVersion(){return Ie}get modelPath(){if(this.apiSettings.backend instanceof N)return`projects/${this.apiSettings.project}/${this.model}`;if(this.apiSettings.backend instanceof C)return`projects/${this.apiSettings.project}/locations/${this.apiSettings.backend.location}/${this.model}`;throw new c("error",`Invalid backend: ${JSON.stringify(this.apiSettings.backend)}`)}get queryParams(){const t=new URLSearchParams;return this.stream&&t.set("alt","sse"),t}}function Re(){const e=[];return e.push(`${be}/${B}`),e.push(`fire/${B}`),e.join(" ")}async function we(e){const t=new Headers;if(t.append("Content-Type","application/json"),t.append("x-goog-api-client",Re()),t.append("x-goog-api-key",e.apiSettings.apiKey),e.apiSettings.automaticDataCollectionEnabled&&t.append("X-Firebase-Appid",e.apiSettings.appId),e.apiSettings.getAppCheckToken){const n=await e.apiSettings.getAppCheckToken();n&&(t.append("X-Firebase-AppCheck",n.token),n.error&&g.warn(`Unable to obtain a valid App Check token: ${n.error.message}`))}if(e.apiSettings.getAuthToken){const n=await e.apiSettings.getAuthToken();n&&t.append("Authorization",`Firebase ${n.accessToken}`)}return t}async function Ne(e,t,n,s,i,o){const r=new ue(e,t,n,s,o);return{url:r.toString(),fetchOptions:{method:"POST",headers:await we(r),body:i}}}async function b(e,t,n,s,i,o){const r=new ue(e,t,n,s,o);let a,l;try{const u=await Ne(e,t,n,s,i,o),d=(o==null?void 0:o.timeout)!=null&&o.timeout>=0?o.timeout:Ce,p=new AbortController;if(l=setTimeout(()=>p.abort(),d),u.fetchOptions.signal=p.signal,a=await fetch(u.url,u.fetchOptions),!a.ok){let v="",f;try{const h=await a.json();v=h.error.message,h.error.details&&(v+=` ${JSON.stringify(h.error.details)}`,f=h.error.details)}catch{}throw a.status===403&&f.some(h=>h.reason==="SERVICE_DISABLED")&&f.some(h=>{var k,L;return(L=(k=h.links)===null||k===void 0?void 0:k[0])===null||L===void 0?void 0:L.description.includes("Google developers console API activation")})?new c("api-not-enabled",`The Firebase AI SDK requires the Firebase AI API ('firebasevertexai.googleapis.com') to be enabled in your Firebase project. Enable this API by visiting the Firebase Console at https://console.firebase.google.com/project/${r.apiSettings.project}/genai/ and clicking "Get started". If you enabled this API recently, wait a few minutes for the action to propagate to our systems and then retry.`,{status:a.status,statusText:a.statusText,errorDetails:f}):new c("fetch-error",`Error fetching from ${r}: [${a.status} ${a.statusText}] ${v}`,{status:a.status,statusText:a.statusText,errorDetails:f})}}catch(u){let d=u;throw u.code!=="fetch-error"&&u.code!=="api-not-enabled"&&u instanceof Error&&(d=new c("error",`Error fetching from ${r.toString()}: ${u.message}`),d.stack=u.stack),d}finally{l&&clearTimeout(l)}return a}/**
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
 */function w(e){return e.candidates&&!e.candidates[0].hasOwnProperty("index")&&(e.candidates[0].index=0),ke(e)}function ke(e){return e.text=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&g.warn(`This response had ${e.candidates.length} candidates. Returning text from the first candidate only. Access response.candidates directly to use the other candidates.`),S(e.candidates[0]))throw new c("response-error",`Response error: ${m(e)}. Response body stored in error.response`,{response:e});return Le(e)}else if(e.promptFeedback)throw new c("response-error",`Text not available. ${m(e)}`,{response:e});return""},e.inlineDataParts=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&g.warn(`This response had ${e.candidates.length} candidates. Returning data from the first candidate only. Access response.candidates directly to use the other candidates.`),S(e.candidates[0]))throw new c("response-error",`Response error: ${m(e)}. Response body stored in error.response`,{response:e});return Pe(e)}else if(e.promptFeedback)throw new c("response-error",`Data not available. ${m(e)}`,{response:e})},e.functionCalls=()=>{if(e.candidates&&e.candidates.length>0){if(e.candidates.length>1&&g.warn(`This response had ${e.candidates.length} candidates. Returning function calls from the first candidate only. Access response.candidates directly to use the other candidates.`),S(e.candidates[0]))throw new c("response-error",`Response error: ${m(e)}. Response body stored in error.response`,{response:e});return Me(e)}else if(e.promptFeedback)throw new c("response-error",`Function call not available. ${m(e)}`,{response:e})},e}function Le(e){var t,n,s,i;const o=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const r of(i=(s=e.candidates)===null||s===void 0?void 0:s[0].content)===null||i===void 0?void 0:i.parts)r.text&&o.push(r.text);return o.length>0?o.join(""):""}function Me(e){var t,n,s,i;const o=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const r of(i=(s=e.candidates)===null||s===void 0?void 0:s[0].content)===null||i===void 0?void 0:i.parts)r.functionCall&&o.push(r.functionCall);if(o.length>0)return o}function Pe(e){var t,n,s,i;const o=[];if(!((n=(t=e.candidates)===null||t===void 0?void 0:t[0].content)===null||n===void 0)&&n.parts)for(const r of(i=(s=e.candidates)===null||s===void 0?void 0:s[0].content)===null||i===void 0?void 0:i.parts)r.inlineData&&o.push(r);if(o.length>0)return o}const Ge=[R.RECITATION,R.SAFETY];function S(e){return!!e.finishReason&&Ge.includes(e.finishReason)}function m(e){var t,n,s;let i="";if((!e.candidates||e.candidates.length===0)&&e.promptFeedback)i+="Response was blocked",!((t=e.promptFeedback)===null||t===void 0)&&t.blockReason&&(i+=` due to ${e.promptFeedback.blockReason}`),!((n=e.promptFeedback)===null||n===void 0)&&n.blockReasonMessage&&(i+=`: ${e.promptFeedback.blockReasonMessage}`);else if(!((s=e.candidates)===null||s===void 0)&&s[0]){const o=e.candidates[0];S(o)&&(i+=`Candidate was blocked due to ${o.finishReason}`,o.finishMessage&&(i+=`: ${o.finishMessage}`))}return i}async function Q(e){var t;const n=await e.json(),s=[];let i;if(!n.predictions||((t=n.predictions)===null||t===void 0?void 0:t.length)===0)throw new c("response-error","No predictions or filtered reason received from Vertex AI. Please report this issue with the full error details at https://github.com/firebase/firebase-js-sdk/issues.");for(const o of n.predictions)if(o.raiFilteredReason)i=o.raiFilteredReason;else if(o.mimeType&&o.bytesBase64Encoded)s.push({mimeType:o.mimeType,bytesBase64Encoded:o.bytesBase64Encoded});else if(o.mimeType&&o.gcsUri)s.push({mimeType:o.mimeType,gcsURI:o.gcsUri});else throw new c("response-error",`Predictions array in response has missing properties. Response: ${JSON.stringify(n)}`);return{images:s,filteredReason:i}}/**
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
 */function pe(e){var t,n;if((t=e.safetySettings)===null||t===void 0||t.forEach(s=>{if(s.method)throw new c("unsupported","SafetySetting.method is not supported in the the Gemini Developer API. Please remove this property.")}),!((n=e.generationConfig)===null||n===void 0)&&n.topK){const s=Math.round(e.generationConfig.topK);s!==e.generationConfig.topK&&(g.warn("topK in GenerationConfig has been rounded to the nearest integer to match the format for requests to the Gemini Developer API."),e.generationConfig.topK=s)}return e}function D(e){return{candidates:e.candidates?xe(e.candidates):void 0,prompt:e.promptFeedback?$e(e.promptFeedback):void 0,usageMetadata:e.usageMetadata}}function De(e,t){return{generateContentRequest:Object.assign({model:t},e)}}function xe(e){const t=[];let n;return t&&e.forEach(s=>{var i;let o;if(s.citationMetadata&&(o={citations:s.citationMetadata.citationSources}),s.safetyRatings&&(n=s.safetyRatings.map(a=>{var l,u,d;return Object.assign(Object.assign({},a),{severity:(l=a.severity)!==null&&l!==void 0?l:A.HARM_SEVERITY_UNSUPPORTED,probabilityScore:(u=a.probabilityScore)!==null&&u!==void 0?u:0,severityScore:(d=a.severityScore)!==null&&d!==void 0?d:0})})),!((i=s.content)===null||i===void 0)&&i.parts.some(a=>a==null?void 0:a.videoMetadata))throw new c("unsupported","Part.videoMetadata is not supported in the Gemini Developer API. Please remove this property.");const r={index:s.index,content:s.content,finishReason:s.finishReason,finishMessage:s.finishMessage,safetyRatings:n,citationMetadata:o,groundingMetadata:s.groundingMetadata};t.push(r)}),t}function $e(e){const t=[];return e.safetyRatings.forEach(s=>{var i,o,r;t.push({category:s.category,probability:s.probability,severity:(i=s.severity)!==null&&i!==void 0?i:A.HARM_SEVERITY_UNSUPPORTED,probabilityScore:(o=s.probabilityScore)!==null&&o!==void 0?o:0,severityScore:(r=s.severityScore)!==null&&r!==void 0?r:0,blocked:s.blocked})}),{blockReason:e.blockReason,safetyRatings:t,blockReasonMessage:e.blockReasonMessage}}/**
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
 */const ee=/^data\: (.*)(?:\n\n|\r\r|\r\n\r\n)/;function Ue(e,t){const n=e.body.pipeThrough(new TextDecoderStream("utf8",{fatal:!0})),s=Fe(n),[i,o]=s.tee();return{stream:Be(i,t),response:je(o,t)}}async function je(e,t){const n=[],s=e.getReader();for(;;){const{done:i,value:o}=await s.read();if(i){let r=He(n);return t.backend.backendType===E.GOOGLE_AI&&(r=D(r)),w(r)}n.push(o)}}function Be(e,t){return ve(this,arguments,function*(){const s=e.getReader();for(;;){const{value:i,done:o}=yield x(s.read());if(o)break;let r;t.backend.backendType===E.GOOGLE_AI?r=w(D(i)):r=w(i),yield yield x(r)}})}function Fe(e){const t=e.getReader();return new ReadableStream({start(s){let i="";return o();function o(){return t.read().then(({value:r,done:a})=>{if(a){if(i.trim()){s.error(new c("parse-failed","Failed to parse stream"));return}s.close();return}i+=r;let l=i.match(ee),u;for(;l;){try{u=JSON.parse(l[1])}catch{s.error(new c("parse-failed",`Error parsing JSON response: "${l[1]}`));return}s.enqueue(u),i=i.substring(l[0].length),l=i.match(ee)}return o()})}}})}function He(e){const t=e[e.length-1],n={promptFeedback:t==null?void 0:t.promptFeedback};for(const s of e)if(s.candidates)for(const i of s.candidates){const o=i.index||0;if(n.candidates||(n.candidates=[]),n.candidates[o]||(n.candidates[o]={index:i.index}),n.candidates[o].citationMetadata=i.citationMetadata,n.candidates[o].finishReason=i.finishReason,n.candidates[o].finishMessage=i.finishMessage,n.candidates[o].safetyRatings=i.safetyRatings,i.content&&i.content.parts){n.candidates[o].content||(n.candidates[o].content={role:i.content.role||"user",parts:[]});const r={};for(const a of i.content.parts){if(a.text!==void 0){if(a.text==="")continue;r.text=a.text}if(a.functionCall&&(r.functionCall=a.functionCall),Object.keys(r).length===0)throw new c("invalid-content","Part should have at least one property, but there are none. This is likely caused by a malformed response from the backend.");n.candidates[o].content.parts.push(r)}}}return n}/**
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
 */async function fe(e,t,n,s){e.backend.backendType===E.GOOGLE_AI&&(n=pe(n));const i=await b(t,y.STREAM_GENERATE_CONTENT,e,!0,JSON.stringify(n),s);return Ue(i,e)}async function he(e,t,n,s){e.backend.backendType===E.GOOGLE_AI&&(n=pe(n));const i=await b(t,y.GENERATE_CONTENT,e,!1,JSON.stringify(n),s),o=await Ve(i,e);return{response:w(o)}}async function Ve(e,t){const n=await e.json();return t.backend.backendType===E.GOOGLE_AI?D(n):n}/**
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
 */function ge(e){if(e!=null){if(typeof e=="string")return{role:"system",parts:[{text:e}]};if(e.text)return{role:"system",parts:[e]};if(e.parts)return e.role?e:{role:"system",parts:e.parts}}}function G(e){let t=[];if(typeof e=="string")t=[{text:e}];else for(const n of e)typeof n=="string"?t.push({text:n}):t.push(n);return Ye(t)}function Ye(e){const t={role:"user",parts:[]},n={role:"function",parts:[]};let s=!1,i=!1;for(const o of e)"functionResponse"in o?(n.parts.push(o),i=!0):(t.parts.push(o),s=!0);if(s&&i)throw new c("invalid-content","Within a single message, FunctionResponse cannot be mixed with other type of Part in the request for sending chat message.");if(!s&&!i)throw new c("invalid-content","No Content is provided for sending chat message.");return s?t:n}function M(e){let t;return e.contents?t=e:t={contents:[G(e)]},e.systemInstruction&&(t.systemInstruction=ge(e.systemInstruction)),t}function te(e,{gcsURI:t,imageFormat:n,addWatermark:s,numberOfImages:i=1,negativePrompt:o,aspectRatio:r,safetyFilterLevel:a,personFilterLevel:l}){return{instances:[{prompt:e}],parameters:{storageUri:t,negativePrompt:o,sampleCount:i,aspectRatio:r,outputOptions:n,addWatermark:s,safetyFilterLevel:a,personGeneration:l,includeRaiReason:!0}}}/**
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
 */const ne=["text","inlineData","functionCall","functionResponse"],Ke={user:["text","inlineData"],function:["functionResponse"],model:["text","functionCall"],system:["text"]},se={user:["model"],function:["model"],model:["user","function"],system:[]};function Je(e){let t=null;for(const n of e){const{role:s,parts:i}=n;if(!t&&s!=="user")throw new c("invalid-content",`First Content should be with role 'user', got ${s}`);if(!F.includes(s))throw new c("invalid-content",`Each item should include role field. Got ${s} but valid roles are: ${JSON.stringify(F)}`);if(!Array.isArray(i))throw new c("invalid-content","Content should have 'parts' but property with an array of Parts");if(i.length===0)throw new c("invalid-content","Each Content should have at least one part");const o={text:0,inlineData:0,functionCall:0,functionResponse:0};for(const a of i)for(const l of ne)l in a&&(o[l]+=1);const r=Ke[s];for(const a of ne)if(!r.includes(a)&&o[a]>0)throw new c("invalid-content",`Content with role '${s}' can't contain '${a}' part`);if(t&&!se[s].includes(t.role))throw new c("invalid-content",`Content with role '${s}' can't follow '${t.role}'. Valid previous roles: ${JSON.stringify(se)}`);t=n}}/**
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
 */const ie="SILENT_ERROR";class qe{constructor(t,n,s,i){this.model=n,this.params=s,this.requestOptions=i,this._history=[],this._sendPromise=Promise.resolve(),this._apiSettings=t,s!=null&&s.history&&(Je(s.history),this._history=s.history)}async getHistory(){return await this._sendPromise,this._history}async sendMessage(t){var n,s,i,o,r;await this._sendPromise;const a=G(t),l={safetySettings:(n=this.params)===null||n===void 0?void 0:n.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(r=this.params)===null||r===void 0?void 0:r.systemInstruction,contents:[...this._history,a]};let u={};return this._sendPromise=this._sendPromise.then(()=>he(this._apiSettings,this.model,l,this.requestOptions)).then(d=>{var p,v;if(d.response.candidates&&d.response.candidates.length>0){this._history.push(a);const f={parts:((p=d.response.candidates)===null||p===void 0?void 0:p[0].content.parts)||[],role:((v=d.response.candidates)===null||v===void 0?void 0:v[0].content.role)||"model"};this._history.push(f)}else{const f=m(d.response);f&&g.warn(`sendMessage() was unsuccessful. ${f}. Inspect response object for details.`)}u=d}),await this._sendPromise,u}async sendMessageStream(t){var n,s,i,o,r;await this._sendPromise;const a=G(t),l={safetySettings:(n=this.params)===null||n===void 0?void 0:n.safetySettings,generationConfig:(s=this.params)===null||s===void 0?void 0:s.generationConfig,tools:(i=this.params)===null||i===void 0?void 0:i.tools,toolConfig:(o=this.params)===null||o===void 0?void 0:o.toolConfig,systemInstruction:(r=this.params)===null||r===void 0?void 0:r.systemInstruction,contents:[...this._history,a]},u=fe(this._apiSettings,this.model,l,this.requestOptions);return this._sendPromise=this._sendPromise.then(()=>u).catch(d=>{throw new Error(ie)}).then(d=>d.response).then(d=>{if(d.candidates&&d.candidates.length>0){this._history.push(a);const p=Object.assign({},d.candidates[0].content);p.role||(p.role="model"),this._history.push(p)}else{const p=m(d);p&&g.warn(`sendMessageStream() was unsuccessful. ${p}. Inspect response object for details.`)}}).catch(d=>{d.message!==ie&&g.error(d)}),u}}/**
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
 */async function Xe(e,t,n,s){let i="";if(e.backend.backendType===E.GOOGLE_AI){const r=De(n,t);i=JSON.stringify(r)}else i=JSON.stringify(n);return(await b(t,y.COUNT_TOKENS,e,!1,i,s)).json()}/**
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
 */class We extends O{constructor(t,n,s){super(t,n.model),this.generationConfig=n.generationConfig||{},this.safetySettings=n.safetySettings||[],this.tools=n.tools,this.toolConfig=n.toolConfig,this.systemInstruction=ge(n.systemInstruction),this.requestOptions=s||{}}async generateContent(t){const n=M(t);return he(this._apiSettings,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction},n),this.requestOptions)}async generateContentStream(t){const n=M(t);return fe(this._apiSettings,this.model,Object.assign({generationConfig:this.generationConfig,safetySettings:this.safetySettings,tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction},n),this.requestOptions)}startChat(t){return new qe(this._apiSettings,this.model,Object.assign({tools:this.tools,toolConfig:this.toolConfig,systemInstruction:this.systemInstruction,generationConfig:this.generationConfig,safetySettings:this.safetySettings},t),this.requestOptions)}async countTokens(t){const n=M(t);return Xe(this._apiSettings,this.model,n)}}/**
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
 */class ze extends O{constructor(t,n,s){const{model:i,generationConfig:o,safetySettings:r}=n;super(t,i),this.requestOptions=s,this.generationConfig=o,this.safetySettings=r}async generateImages(t){const n=te(t,Object.assign(Object.assign({},this.generationConfig),this.safetySettings)),s=await b(this.model,y.PREDICT,this._apiSettings,!1,JSON.stringify(n),this.requestOptions);return Q(s)}async generateImagesGCS(t,n){const s=te(t,Object.assign(Object.assign({gcsURI:n},this.generationConfig),this.safetySettings)),i=await b(this.model,y.PREDICT,this._apiSettings,!1,JSON.stringify(s),this.requestOptions);return Q(i)}}/**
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
 */class I{constructor(t){for(const n in t)this[n]=t[n];this.type=t.type,this.nullable=t.hasOwnProperty("nullable")?!!t.nullable:!1}toJSON(){const t={type:this.type};for(const n in this)this.hasOwnProperty(n)&&this[n]!==void 0&&(n!=="required"||this.type===_.OBJECT)&&(t[n]=this[n]);return t}static array(t){return new tt(t,t.items)}static object(t){return new nt(t,t.properties,t.optionalProperties)}static string(t){return new oe(t)}static enumString(t){return new oe(t,t.enum)}static integer(t){return new Ze(t)}static number(t){return new Qe(t)}static boolean(t){return new et(t)}}class Ze extends I{constructor(t){super(Object.assign({type:_.INTEGER},t))}}class Qe extends I{constructor(t){super(Object.assign({type:_.NUMBER},t))}}class et extends I{constructor(t){super(Object.assign({type:_.BOOLEAN},t))}}class oe extends I{constructor(t,n){super(Object.assign({type:_.STRING},t)),this.enum=n}toJSON(){const t=super.toJSON();return this.enum&&(t.enum=this.enum),t}}class tt extends I{constructor(t,n){super(Object.assign({type:_.ARRAY},t)),this.items=n}toJSON(){const t=super.toJSON();return t.items=this.items.toJSON(),t}}class nt extends I{constructor(t,n,s=[]){super(Object.assign({type:_.OBJECT},t)),this.properties=n,this.optionalProperties=s}toJSON(){const t=super.toJSON();t.properties=Object.assign({},this.properties);const n=[];if(this.optionalProperties){for(const s of this.optionalProperties)if(!this.properties.hasOwnProperty(s))throw new c("invalid-schema",`Property "${s}" specified in "optionalProperties" does not exist.`)}for(const s in this.properties)this.properties.hasOwnProperty(s)&&(t.properties[s]=this.properties[s].toJSON(),this.optionalProperties.includes(s)||n.push(s));return n.length>0&&(t.required=n),delete t.optionalProperties,t}}/**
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
 */class rt{constructor(){this.mimeType="image/png"}static jpeg(t){return t&&(t<0||t>100)&&g.warn(`Invalid JPEG compression quality of ${t} specified; the supported range is [0, 100].`),{mimeType:"image/jpeg",compressionQuality:t}}static png(){return{mimeType:"image/png"}}}/**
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
 */const at=O,ct=c;function dt(e=ce(),t){e=re(e);const n=ae(e,T),s=new C(t==null?void 0:t.location),i=le(s);return n.getImmediate({identifier:i})}function lt(e=ce(),t={backend:new N}){e=re(e);const n=ae(e,T),s=le(t.backend);return n.getImmediate({identifier:s})}function ut(e,t,n){if(!t.model)throw new c("no-model","Must provide a model name. Example: getGenerativeModel({ model: 'my-model-name' })");return new We(e,t,n)}function pt(e,t,n){if(!t.model)throw new c("no-model","Must provide a model name. Example: getImagenModel({ model: 'my-model-name' })");return new ze(e,t,n)}function st(){Oe(new Te(T,(e,{instanceIdentifier:t})=>{if(!t)throw new c("error","AIService instance identifier is undefined.");const n=Ae(t),s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),o=e.getProvider("app-check-internal");return new Se(s,n,i,o)},"PUBLIC").setMultipleInstances(!0)),$(U,P),$(U,P,"esm2017")}st();export{c as AIError,O as AIModel,tt as ArraySchema,de as Backend,E as BackendType,J as BlockReason,et as BooleanSchema,qe as ChatSession,R as FinishReason,q as FunctionCallingMode,We as GenerativeModel,N as GoogleAIBackend,Y as HarmBlockMethod,V as HarmBlockThreshold,H as HarmCategory,K as HarmProbability,A as HarmSeverity,Z as ImagenAspectRatio,rt as ImagenImageFormat,ze as ImagenModel,z as ImagenPersonFilterLevel,W as ImagenSafetyFilterLevel,Ze as IntegerSchema,X as Modality,Qe as NumberSchema,nt as ObjectSchema,F as POSSIBLE_ROLES,ot as ResponseModality,I as Schema,_ as SchemaType,oe as StringSchema,C as VertexAIBackend,ct as VertexAIError,at as VertexAIModel,lt as getAI,ut as getGenerativeModel,pt as getImagenModel,dt as getVertexAI};
