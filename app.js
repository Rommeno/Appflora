import {
 createUserWithEmailAndPassword,
 deleteUser,
 EmailAuthProvider,
 GoogleAuthProvider,
 onAuthStateChanged,
 reauthenticateWithCredential,
 reauthenticateWithPopup,
 signInWithPopup,
 sendPasswordResetEmail,
 signInWithEmailAndPassword,
 signOut,
 updateEmail,
 updatePassword,
 updateProfile
} from 'firebase/auth';
import {
 arrayRemove,
 arrayUnion,
 collection,
 deleteDoc,
 doc,
 getDoc,
 getDocs,
 limit,
 query,
 serverTimestamp,
 setDoc,
 updateDoc,
 where,
 writeBatch
} from 'firebase/firestore';
import { auth, db } from './src/firebase.js';
import { aiErrorText, diagnosePlant, identifyPlant } from './src/ai.js';

(function(){
 function fatal(msg){const a=document.getElementById('app');if(!a||a.dataset.fatal)return;a.dataset.fatal='1';document.body.classList.remove('authed');
  a.innerHTML='<div style="max-width:520px;margin:10vh auto;padding:24px;font-family:system-ui,sans-serif;color:#14221a"><h1 style="font-size:24px;margin:0 0 8px">A app não conseguiu abrir</h1><p style="color:#617268;margin:0 0 16px">Houve um erro ao arrancar. Os teus dados guardados neste browser não foram apagados.</p><pre style="white-space:pre-wrap;background:#e8f0e9;padding:12px;border-radius:12px;font-size:13px"></pre><div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px"><button id="fx-r" style="padding:12px 18px;border:0;border-radius:999px;background:#2a6b49;color:#fff;font:inherit;cursor:pointer">Tentar de novo</button><button id="fx-d" style="padding:12px 18px;border:0;border-radius:999px;background:#d8efe0;color:#2a6b49;font:inherit;cursor:pointer">Descarregar cópia dos dados</button><button id="fx-x" style="padding:12px 18px;border:0;border-radius:999px;background:#fbeccf;color:#a85f0e;font:inherit;cursor:pointer">Repor dados deste browser</button></div></div>';
  a.querySelector('pre').textContent=String(msg);
  const g=id=>document.getElementById(id);
  g('fx-r').onclick=()=>location.reload();
  g('fx-d').onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);o[k]=localStorage.getItem(k)}const u=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download='floracabinet-dados-brutos.json';document.body.appendChild(l);l.click();l.remove()};
  g('fx-x').onclick=()=>{if(confirm('Apagar os dados guardados deste browser (plantas, contas e sessão) e recomeçar?')){const ks=[];for(let i=0;i<localStorage.length;i++)ks.push(localStorage.key(i));ks.forEach(k=>{if(/^fc/.test(k))localStorage.removeItem(k)});location.reload()}};
 }
 window.addEventListener('error',e=>{if(!window.__fcReady)fatal((e.message||'Erro')+(e.filename?' ('+e.filename.split('/').pop()+':'+e.lineno+')':''))});
})();
const P={edit:'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',search:'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',x:'M6 6l12 12M18 6L6 18',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',eyeoff:'M3 3l18 18M10.600 6.200A10 10 0 0112 6c6 0 10 6 10 6a17 17 0 01-3.200 3.900M6.600 6.600C3.600 8.400 2 12 2 12s4 7 10 7c1.600 0 3-.4 4.300-1M9.900 9.900a3 3 0 004.200 4.200',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0',moon:'M20 14A8 8 0 1110 4a6.500 6.500 0 0010 10z',lock:'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v5M12 8h.01',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',bulb:'M9 18h6M10 21h4M12 3a6 6 0 00-4 10.500V16h8v-2.500A6 6 0 0012 3z',out:'M9 4H5v16h4M16 8l4 4-4 4M20 12H9',img:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',home:'M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10',box:'M3 4h18v4H3zM5 8v12h14V8M10 12h4',plant:'M4 4h16v16H4zM12 17v-6M12 11c0-3 2-4 4-4 0 3-2 4-4 4zM12 13c0-2-1.500-3-3.500-3 0 2.500 1.500 3 3.500 3z',sl:'M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M8 14v6',scan:'M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3M8 8h3v3H8zM13 13h3v3h-3z',bell:'M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4',drop:'M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z',ok:'M5 12l5 5 9-10',clock:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',sun:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M5 19l1.500-1.500M17.500 6.500L19 5',wind:'M3 8h11a3 3 0 10-3-3M3 12h16a3 3 0 11-3 3M3 16h7',th:'M10 4a2 2 0 014 0v9a4 4 0 11-4 0zM12 9v6',cam:'M4 8h3l2-3h6l2 3h3v11H4zM12 11a3.500 3.500 0 100 7 3.500 3.500 0 000-7z',back:'M19 12H5M11 6l-6 6 6 6',heart:'M12 20s-8-5-8-11a4.500 4.500 0 018-2.500A4.500 4.500 0 0120 9c0 6-8 11-8 11z',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM19 12l2-1-1.500-3-2 .5-1.500-1.500.5-2-3-1.500L12 5 10 3.500 7 5l.5 2L6 8.500l-2-.5L2.500 11l2 1v1l-2 1L4 17l2-.5L7.500 18l-.5 2 3 1.500L12 20l2 1.500 3-1.500-.5-2 1.500-1.500 2 .5L21 14l-2-1z',plus:'M12 5v14M5 12h14',hist:'M3 12a9 9 0 109-9 9 9 0 00-7 3.500L3 8M3 3v5h5M12 8v4l3 2',refresh:'M20 11a8 8 0 10-2.5 5.6M20 4v7h-7',leaf:'M5 19C5 10 10 5 20 4c0 10-5 15-14 15zM5 19l8-8',flask:'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3',up:'M12 19V5M6 11l6-6 6 6',dn:'M12 5v14M6 13l6 6 6-6',lay:'M4 5h16v14H4zM9 5v14M15 5v14',fan:'M12 12m-1 0a1 1 0 102 0 1 1 0 10-2 0M12 11C9 6 11 3 14 4c2 1 1 5-2 7zM13 12c5-3 8-1 7 2-1 2-5 1-7-2zM12 13c3 5 1 8-2 7-2-1-1-5 2-7zM11 12C6 15 3 13 4 10c1-2 5-1 7 2z',bm:'M6 3h12v18l-6-4-6 4zM12 8v4M10 10h4',tag:'M12 3l1.500 5 5 1.500-5 1.500L12 16l-1.500-5-5-1.500 5-1.500z',bad:'M5 19L19 5M7 5l12 12-2 2L5 7z',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',cl:'M15 6l-6 6 6 6',cr:'M9 6l6 6-6 6',users:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M16 3.5a4 4 0 010 7.5M18 14a6 6 0 014 7',send:'M4 12l16-8-6 16-3-7z',spark:'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',at:'M16 12a4 4 0 10-1.2 2.8M16 8v5a2.5 2.5 0 005 0v-1a9 9 0 10-3.5 7.1'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const SVG={
 monstera:'<path d="M50 92C18 82 6 54 20 30 28 17 42 12 50 15c8-3 22 2 30 15 14 24 2 52-30 62z" fill="#3f8a5c"/><path d="M50 92V22M50 42l-20 7M50 42l20 7M50 60l-22 8M50 60l22 8" stroke="#e6f2e8" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
 alocasia:'<path d="M50 8C72 30 82 62 50 94 18 62 28 30 50 8z" fill="#2f5d45"/><path d="M50 14V90M50 40l-15 14M50 40l15 14M50 62l-10 10M50 62l10 10" stroke="#d3e5d7" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
 philo:'<path d="M50 92C20 72 6 50 18 30c10-14 26-8 32 6 6-14 22-20 32-6 12 20-2 42-32 62z" fill="#4d8f5f"/><path d="M50 92V38M50 58l-15-11M50 58l15-11" stroke="#e1efdc" stroke-width="3" fill="none" stroke-linecap="round"/>'};
const base=o=>Object.assign({steps:['Toca no substrato: se os primeiros centímetros estiverem secos, é altura de regar.','Rega devagar e de forma uniforme, até escorrer pelos furos de drenagem.','Deixa escorrer 15 minutos e despeja a água do prato.','Evita molhar as folhas ao fim do dia, para prevenir fungos.'],sede:['Folhas a enrolar ou murchas','Substrato a afastar-se do vaso','Pontas castanhas e secas'],exc:['Folhas amarelas e moles','Cheiro a mofo no substrato','Pequenos mosquitos no vaso'],tox:'Tóxica para animais e crianças se ingerida (oxalato de cálcio). Mantém fora do seu alcance.'},o);
const CARE={
 1:base({luz:'Luz brilhante indireta, sem sol direto',temp:'18–27°C',hum:'60–80%',freq:'A cada 5–7 dias',agua:'Desmineralizada ou da chuva, à temperatura ambiente',teste:'Quando os 2–3 cm de topo estiverem secos',subs:'Muito arejado: casca de pinheiro, perlite, fibra de coco e turfa',fert:'NPK 10-10-10 a 25%, de 2 em 2 semanas na primavera e verão',dicas:['No inverno pode entrar em dormência: reduz a rega e não entres em pânico se perder folhas.','Gosta de humidade alta: agrupa plantas ou usa o humidificador.','Limpa as folhas com um pano húmido.'],probs:['Pontas secas: humidade baixa','Folhas amarelas: excesso de rega','Teias finas: ácaros, isola e limpa a planta']}),
 2:base({luz:'Luz brilhante indireta; tolera luz média',temp:'18–30°C',hum:'50–70%',freq:'A cada 7–10 dias',agua:'Da torneira deixada a repousar 24h, ou da chuva',teste:'Quando os 3–5 cm de topo estiverem secos',subs:'Mistura arejada com casca de pinheiro, perlite e composto',fert:'Fertilizante equilibrado diluído, de 3 em 3 semanas na época de crescimento',dicas:['Dá-lhe um tutor de musgo para folhas maiores e mais fendidas.','Roda o vaso para um crescimento uniforme.','Limpa o pó das folhas para melhorar a luz captada.'],probs:['Folhas sem fendas: pouca luz','Pontas castanhas: ar seco','Folhas caídas: sede ou excesso de rega']}),
 3:base({luz:'Luz média a brilhante indireta',temp:'18–28°C',hum:'60–80%',freq:'A cada 4–6 dias',agua:'Desmineralizada ou da chuva, à temperatura ambiente',teste:'Quando os 2–3 cm de topo estiverem secos',subs:'Fibra de coco, casca de pinheiro, perlite e carvão hortícola',fert:'Fertilizante diluído a 25% de 2 em 2 semanas',dicas:['Gosta de trepar: usa um tutor de musgo para folhas maiores.','Borrifar ajuda, mas não substitui a humidade do ar.','As folhas novas saem aveludadas: evita tocar-lhes.'],probs:['Folhas pequenas: falta de apoio ou luz','Bordos castanhos: ar seco','Amarelecimento: excesso de rega']}),
 4:base({luz:'Luz brilhante indireta; sol direto queima as áreas claras',temp:'20–28°C',hum:'60–70%',freq:'A cada 6–8 dias',agua:'Desmineralizada com pH 6.0–6.5',teste:'Quando os 3–4 cm de topo estiverem secos',subs:'Muito arejado: casca de pinheiro, perlite e fibra de coco',fert:'NPK 10-10-10 a 25% de 2 em 2 semanas na época de crescimento',dicas:['Se as folhas ficarem mais verdes, aumenta a luz indireta.','Corta folhas totalmente brancas: não fazem fotossíntese.','Mantém o ar a circular para evitar fungos.'],probs:['Manchas castanhas: sol direto','Folhas verdes: pouca luz','Pontas secas: humidade baixa']})
};
const GREET=()=>{const h=new Date().getHours();return h<12?'Bom dia':h<20?'Boa tarde':'Boa noite'};
const TIPS=['Roda os vasos um quarto de volta por semana para crescerem de forma uniforme.','Água à temperatura ambiente evita choques nas raízes.','Limpa as folhas grandes com um pano húmido: respiram melhor.','Em dias quentes, verifica o substrato mais cedo.','Folhas novas pequenas? Aumenta a luz indireta.','Nunca deixes água parada no prato do vaso.','Fertiliza só na época de crescimento: primavera e verão.'];
const ring=pct=>{const r=34,c=+(2*Math.PI*r).toFixed(1);return `<svg class="ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${r}" class="rt"/><circle cx="42" cy="42" r="${r}" class="rf" style="--c:${c}" stroke-dasharray="${c}" stroke-dashoffset="${(c*(1-pct/100)).toFixed(1)}" transform="rotate(-90 42 42)"/><text x="42" y="47" text-anchor="middle" class="rn">${Math.round(pct)}%</text></svg>`};
const pw=(id,l,p,ac)=>`<label class="field"><span>${l}</span><div class="pw"><input id="${id}" type="password" placeholder="${p}" autocomplete="${ac}" required><button type="button" class="eye" data-a="eye" data-t="${id}" aria-label="Mostrar palavra-passe">${ic('eye')}</button></div></label>`;
function splash(el){const r=el.getBoundingClientRect(),w=document.createElement('div');w.className='splash';w.style.left=(r.left+r.width/2)+'px';w.style.top=(r.top+r.height/2)+'px';w.innerHTML=Array.from({length:8},(_,i)=>`<i style="--a:${i*45}deg;--d:${34+(i%3)*14}px"></i>`).join('');document.body.appendChild(w);setTimeout(()=>w.remove(),900)}
function shrink(src,max,cb){const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.82))};im.src=src}
function authScreen(){
 const V={login:['Entrar','Que bom ver-te de novo','Entra para acompanhar o armário e o cuidado das plantas.'],signup:['Criar conta','Criar conta','Configura o teu perfil e começa a cuidar do teu ecossistema.'],recover:['Recuperar','Recuperar palavra-passe','Recebe um link de redefinição no teu e-mail.']};
 const m=S.authView in V?S.authView:'login',a=V[m];
 return `<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${SVG.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${SVG.philo}</svg><svg class="deco a3" viewBox="0 0 100 100">${SVG.alocasia}</svg><h2>O teu pequeno jardim interior, sempre cuidado.</h2><p>Acompanha a rega, a luz e a saúde de cada planta num só lugar.</p></div><div class="auth-pane"><div class="auth-card"><button class="ib auth-theme" data-a="theme-cycle" aria-label="Alternar tema claro/escuro">${ic(dark()?'sun':'moon')}</button>
 <div class="auth-brand"><div class="brand-mark">${ic('plant')}</div><div><div class="lbl auth-kicker">FloraCabinet</div><div class="auth-title">${a[1]}</div></div></div><p class="auth-subtitle">${a[2]}</p>
 <div class="auth-tabs">${Object.keys(V).map(k=>`<button class="auth-tab ${m===k?'active':''}" data-a="auth-mode" data-v="${k}">${V[k][0]}</button>`).join('')}</div>
 ${m==='login'?`<form class="auth-form" id="login-form"><label class="field"><span>E-mail</span><input id="login-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${pw('login-password','Palavra-passe','••••••••','current-password')}<button class="btn w auth-btn" type="submit" data-a="auth-login">${ic('ok')}Entrar</button></form>`:''}
 ${m==='signup'?`<form class="auth-form" id="signup-form"><label class="field"><span>Nome</span><input id="signup-name" type="text" placeholder="Sofia Silva" autocomplete="name" required></label><label class="field"><span>E-mail</span><input id="signup-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label>${pw('signup-password','Palavra-passe','Mín. 6 caracteres','new-password')}<button class="btn w auth-btn" type="submit" data-a="auth-signup">${ic('plant')}Criar conta</button></form>`:''}
 ${m==='recover'?`<form class="auth-form" id="recover-form"><label class="field"><span>E-mail</span><input id="recover-email" type="email" placeholder="nome@email.com" autocomplete="email" required></label><button class="btn soft w auth-btn" type="submit" data-a="auth-recover">${ic('drop')}Enviar link de recuperação</button></form>`:''}
 ${m!=='recover'?`<div class="auth-or"><span>ou</span></div><button class="btn ghost w auth-google" type="button" data-a="auth-google"><svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:#4285F4;stroke:none" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 01-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-8z"/><path style="fill:#34A853;stroke:none" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0012 23z"/><path style="fill:#FBBC05;stroke:none" d="M5.8 14.2a6.6 6.6 0 010-4.4V7H2.1a11 11 0 000 10z"/><path style="fill:#EA4335;stroke:none" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 002.1 7l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4z"/></svg>${m==='signup'?'Criar conta com Google':'Continuar com Google'}</button>`:''}
 <div class="auth-foot"><span>${m==='login'?'Ainda não tens conta?':'Já tens conta?'}</span><button class="inline-action" data-a="auth-mode" data-v="${m==='login'?'signup':'login'}">${m==='login'?'Criar conta':'Entrar agora'}</button></div></div></div></div>`}

const ini=()=>esc((S.sessionUser&&S.sessionUser.name||'?').trim().charAt(0).toUpperCase());
const normalizeEmail=v=>String(v||'').trim().toLowerCase();

/* ---------- datas ---------- */
const iso=d=>{const x=d||new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const todayS=()=>iso();
const addD=(s,n)=>{const[y,m,d]=s.split('-').map(Number);return iso(new Date(y,m-1,d+n))};
const diff=(a,b)=>{const f=s=>{const[y,m,d]=s.split('-').map(Number);return Date.UTC(y,m-1,d)};return Math.round((f(b)-f(a))/864e5)};
const fmtD=s=>{if(!s)return'—';const[y,m,d]=s.split('-');return d+'/'+m+'/'+y};
const ago=ts=>{const m=Math.round((Date.now()-ts)/6e4);if(m<1)return'Agora';if(m<60)return'Há '+m+' min';const h=Math.round(m/60);if(h<24)return'Há '+h+' h';const d=Math.round(h/24);return d===1?'Ontem':'Há '+d+' dias'};
const atNoon=s=>{const[y,m,d]=s.split('-').map(Number);return s===todayS()?Date.now():new Date(y,m-1,d,12).getTime()};

/* ---------- espécies e cuidados ---------- */
const g=(luz,temp,hum,freq,teste,subs,dica)=>base({luz,temp,hum,freq,agua:'Da torneira deixada a repousar 24h, ou da chuva',teste,subs,fert:'Fertilizante diluído a 50%, uma vez por mês na época de crescimento',dicas:[dica,'Roda o vaso para um crescimento uniforme.','Verifica sempre o substrato antes de regar.'],probs:['Folhas amarelas: excesso de rega','Pontas secas: ar seco ou pouca água','Crescimento fraco: pouca luz']});
const CT=['Folhagem tropical','Árvores e arbustos','Suculentas e cactos','Fetos e trepadeiras','Aromáticas','Flores','Outra'];
const X=(n,cat,w,art,freq,ml,luz,temp,hum,fr,teste,subs,dica)=>({n,cat,w,art,freq,ml,care:g(luz,temp,hum,fr,teste,subs,dica)});
const SP={
 alocasia:{n:'Alocasia Frydek',cat:CT[0],w:'Alocasia_micholitziana',art:'alocasia',freq:6,ml:150,care:CARE[1]},
 alocasia_z:X('Alocasia Zebrina',CT[0],'Alocasia_zebrina','alocasia',6,150,'Luz brilhante indireta','18–27°C','60–80%','A cada 5–7 dias','Quando os 2–3 cm de topo estiverem secos','Muito arejado, com casca de pinheiro e perlite','Folhas amarelas no inverno são normais: reduz a rega.'),
 monstera:{n:'Monstera deliciosa',cat:CT[0],w:'Monstera_deliciosa',art:'monstera',freq:8,ml:250,care:CARE[2]},
 monstera_a:X('Monstera adansonii (queijo-suíço)',CT[0],'Monstera_adansonii','monstera',7,200,'Luz brilhante indireta','18–28°C','50–70%','A cada 6–8 dias','Quando os 3 cm de topo estiverem secos','Arejado, com casca de pinheiro','Dá-lhe um tutor para trepar e ter folhas maiores.'),
 thai:{n:'Monstera Thai Constellation',cat:CT[0],w:'Monstera_deliciosa',art:'monstera',freq:7,ml:150,care:CARE[4]},
 philo:{n:'Philodendron melanochrysum',cat:CT[0],w:'Philodendron_melanochrysum',art:'philo',freq:5,ml:0,care:CARE[3]},
 filodendro:X('Filodendro-coração (P. hederaceum)',CT[0],'Philodendron_hederaceum','philo',7,200,'Luz indireta; tolera pouca luz','16–28°C','40–60%','A cada 6–8 dias','Quando os 3 cm de topo estiverem secos','Universal com perlite','Propaga-se facilmente em água.'),
 calathea:X('Calateia (Calathea)',CT[0],'Calathea','monstera',5,200,'Luz indireta suave','18–26°C','60–80%','A cada 4–6 dias','Mantém o substrato ligeiramente húmido','Rico e arejado','Usa água sem calcário: é muito sensível.'),
 peperomia:X('Peperomia',CT[0],'Peperomia','herb',10,100,'Luz indireta','16–27°C','40–60%','A cada 8–12 dias','Quando metade do substrato estiver seco','Leve e muito arejado','As folhas carnudas guardam água: evita o excesso.'),
 pilea:X('Pilea (planta-do-dinheiro)',CT[0],'Pilea_peperomioides','herb',7,120,'Luz brilhante indireta','15–27°C','40–60%','A cada 6–8 dias','Quando os 2–3 cm de topo estiverem secos','Universal e drenante','Roda o vaso para crescer direita.'),
 zamio:X('Zamioculca',CT[0],'Zamioculcas','monstera',14,150,'Luz indireta; tolera pouca luz','18–30°C','30–50%','A cada 14–21 dias','Quando o substrato estiver seco em profundidade','Arejado e drenante','Guarda água nos rizomas: prefere secura.'),
 tradescantia:X('Tradescância',CT[0],'Tradescantia_zebrina','herb',6,150,'Luz brilhante indireta','12–27°C','40–60%','A cada 5–7 dias','Quando os 2 cm de topo estiverem secos','Universal e leve','Corta as pontas para ficar mais cheia.'),
 espada:X('Espada-de-São-Jorge',CT[0],'Dracaena_trifasciata','alocasia',14,150,'Pouca a muita luz','15–30°C','30–50%','A cada 14–21 dias','Quando o substrato estiver totalmente seco','Drenante, com areia grossa','Rega pouco: apodrece com excesso de água.'),
 dracena:X('Dracena (Dracaena)',CT[0],'Dracaena_fragrans','alocasia',10,200,'Luz indireta','16–27°C','40–60%','A cada 8–12 dias','Quando os 3–4 cm de topo estiverem secos','Universal e drenante','É sensível ao flúor: usa água da chuva se puderes.'),
 paz:X('Lírio-da-paz (Spathiphyllum)',CT[0],'Spathiphyllum','monstera',5,250,'Luz indireta; tolera pouca luz','18–27°C','50–70%','A cada 4–6 dias','Quando o topo estiver seco ou as folhas descaírem ligeiramente','Rico em matéria orgânica, bem drenado','Descai quando tem sede e recupera depois da rega.'),
 clorofito:X('Planta-aranha (Chlorophytum)',CT[0],'Chlorophytum_comosum','herb',7,200,'Luz indireta','13–27°C','40–60%','A cada 6–8 dias','Quando os 2–3 cm de topo estiverem secos','Universal com perlite','Pontas castanhas costumam vir do calcário da água.'),
 ficus_l:X('Figueira-lira (Ficus lyrata)',CT[1],'Ficus_lyrata','monstera',7,300,'Luz brilhante indireta','18–27°C','40–60%','A cada 6–8 dias','Quando os 3–5 cm de topo estiverem secos','Arejado, com casca de pinheiro e perlite','Não a mudes de sítio com frequência: perde folhas.'),
 ficus_e:X('Seringueira (Ficus elastica)',CT[1],'Ficus_elastica','monstera',8,300,'Luz brilhante indireta','16–28°C','40–60%','A cada 7–10 dias','Quando os 3–4 cm de topo estiverem secos','Universal e drenante','Limpa as folhas largas com um pano húmido.'),
 suculenta:X('Suculenta (Echeveria)',CT[2],'Echeveria','succ',14,60,'Muita luz, algum sol direto','10–30°C','20–40%','A cada 14–21 dias','Quando o substrato estiver completamente seco','Muito drenante: areia, perlite e terra de cacto','No inverno rega ainda menos.'),
 aloe:X('Aloé vera',CT[2],'Aloe_vera','succ',14,100,'Muita luz','13–27°C','30–50%','A cada 14–21 dias','Quando o substrato estiver completamente seco','Muito drenante (terra de cacto)','Rega pouco no inverno.'),
 cacto:X('Cacto',CT[2],'Cactaceae','cactus',21,50,'Sol direto ou muita luz','10–35°C','10–40%','A cada 3 semanas','Quando o substrato estiver seco em profundidade','Muito drenante, com areia','No inverno quase não precisa de água.'),
 samamb:X('Samambaia',CT[3],'Nephrolepis_exaltata','fern',3,200,'Luz indireta, sem sol direto','16–24°C','60–80%','A cada 3–4 dias','Mantém o substrato ligeiramente húmido','Rico em matéria orgânica','Borrifa e agrupa com outras plantas.'),
 jiboia:X('Jiboia (Epipremnum)',CT[3],'Epipremnum_aureum','philo',7,200,'Luz indireta; tolera pouca luz','16–30°C','40–60%','A cada 7–10 dias','Quando os 3 cm de topo estiverem secos','Substrato universal com perlite','Corta as pontas para ficar mais densa.'),
 hera:X('Hera (Hedera helix)',CT[3],'Hedera_helix','fern',6,150,'Luz indireta','10–24°C','40–60%','A cada 5–7 dias','Quando os 2 cm de topo estiverem secos','Universal e drenante','Prefere ambientes frescos.'),
 manjericao:X('Manjericão',CT[4],'Basil','herb',3,150,'Muita luz, algum sol','18–30°C','40–60%','A cada 2–4 dias','Mantém o substrato ligeiramente húmido','Rico e bem drenado','Colhe as pontas para ramificar mais.'),
 cannabis:X('Cannabis (Cannabis sativa)',CT[4],'Cannabis_sativa','herb',3,300,'Muita luz, sol direto','20–28°C','40–60%','A cada 2–3 dias','Quando os 2–3 cm de topo estiverem secos','Leve e muito drenante, com perlite','Rega bem e deixa escorrer: o excesso de água apodrece as raízes.'),
 hortela:X('Hortelã',CT[4],'Mentha','herb',3,200,'Luz brilhante, sol da manhã','10–25°C','40–60%','A cada 2–4 dias','Mantém o substrato ligeiramente húmido','Rico e húmido, mas drenante','Planta num vaso só dela: espalha-se muito.'),
 orquidea:X('Orquídea (Phalaenopsis)',CT[5],'Phalaenopsis','herb',7,100,'Luz brilhante indireta','18–28°C','50–70%','A cada 7–10 dias','Quando as raízes ficarem prateadas','Casca de pinheiro grossa','Rega por imersão 10–15 min e deixa escorrer bem.'),
 begonia:X('Begónia',CT[5],'Begonia','herb',5,150,'Luz brilhante indireta','16–24°C','50–70%','A cada 4–6 dias','Quando os 2 cm de topo estiverem secos','Leve e drenante','Evita molhar as folhas.'),
 anturio:X('Antúrio (Anthurium)',CT[5],'Anthurium','monstera',6,150,'Luz brilhante indireta','18–28°C','60–80%','A cada 5–7 dias','Quando os 2–3 cm de topo estiverem secos','Muito arejado, com casca de pinheiro','Humidade alta mantém as flores durante mais tempo.'),
 bromelia:X('Bromélia (Guzmania)',CT[5],'Guzmania','succ',7,100,'Luz brilhante indireta','18–27°C','50–70%','A cada 7 dias','Mantém um pouco de água no "copo" central','Muito leve e arejado','Renova a água do centro para não apodrecer.'),
 outra:X('Outra planta',CT[6],'','monstera',7,150,'Luz indireta','18–27°C','40–60%','Conforme o substrato','Quando os primeiros centímetros estiverem secos','Substrato universal arejado','Observa a planta e ajusta a rega à estação.')
};
Object.assign(SVG,{
 succ:'<path d="M50 88C34 74 30 52 50 36c20 16 16 38 0 52z" fill="#5aa070"/><path d="M50 88C28 82 16 62 24 46c14 2 26 16 26 42z" fill="#4a8f62"/><path d="M50 88C72 82 84 62 76 46c-14 2-26 16-26 42z" fill="#4a8f62"/><path d="M50 90C30 90 12 80 8 66c14-2 32 6 42 24z" fill="#3f8556"/><path d="M50 90c20 0 38-10 42-24-14-2-32 6-42 24z" fill="#3f8556"/>',
 cactus:'<path d="M42 92V40a8 8 0 0116 0v52z" fill="#4d9a63"/><path d="M42 68H32a8 8 0 01-8-8V48a6 6 0 0112 0v10h6z" fill="#4d9a63"/><path d="M58 60h8a8 8 0 008-8V40a6 6 0 00-12 0v10h-4z" fill="#4d9a63"/><path d="M50 34v54" stroke="#2f6b45" stroke-width="2" fill="none"/>',
 fern:'<g stroke="#3f8a5c" stroke-width="4" stroke-linecap="round" fill="none"><path d="M50 90V12M50 86c-14-4-24-14-28-26M50 86c14-4 24-14 28-26M50 68c-12-4-20-12-24-22M50 68c12-4 20-12 24-22M50 50c-10-3-16-10-20-18M50 50c10-3 16-10 20-18M50 32c-6-2-10-6-12-12M50 32c6-2 10-6 12-12"/></g>',
 herb:'<path d="M50 92V52" stroke="#3f8a5c" stroke-width="3" fill="none"/><path d="M50 58C34 58 22 46 22 30c16 0 28 10 28 28z" fill="#5aa070"/><path d="M50 58c16 0 28-12 28-28-16 0-28 10-28 28z" fill="#4d9a63"/><path d="M50 42C42 36 40 24 50 14c10 10 8 22 0 28z" fill="#6bb27c"/>'});
const DEFSRC={alocasia:'img/alocasia-frydek.jpg',monstera:'https://commons.wikimedia.org/wiki/Special:FilePath/Monstera_deliciosa2.jpg?width=700',philo:'https://commons.wikimedia.org/wiki/Special:FilePath/Philodendron_melanochrysum_10zz.jpg?width=700',thai:'img/monstera-thai-constellation.jpg'};
const SHT={prateleira:['lay','Prateleira'],sala:['home','Sala'],varanda:['sun','Varanda'],estufa:['leaf','Estufa'],outro:['box','Outro']};
const KI={water:'drop',fert:'flask',spray:'wind',prune:'bad',repot:'plant',leaf:'leaf',note:'bm',diag:'info'};
const TYPES=[['water','Rega'],['fert','Fertilização'],['spray','Pulverização'],['prune','Poda'],['repot','Transplante / substrato'],['leaf','Nova folha'],['note','Nota']];
const WC=(()=>{try{return JSON.parse(localStorage.getItem('fc_wimg')||'{}')}catch(e){return{}}})(),WQ={};
function imgFail(el){const f=JSON.parse(el.dataset.f||'[]');if(f.length){el.dataset.f=JSON.stringify(f.slice(1));el.src=f[0]}else{el.remove();wikiImgs()}}
window.imgFail=imgFail; /* usado no onerror="" do HTML: num módulo as funções não são globais */
function wikiImgs(){
 if(!document.querySelectorAll||typeof fetch==='undefined')return;
 document.querySelectorAll('.ph[data-w]').forEach(el=>{const w=el.dataset.w;if(!w||el.querySelector('img'))return;
  const put=r=>{if(!r||el.querySelector('img'))return;const im=document.createElement('img');im.alt=el.dataset.alt||'';im.loading='lazy';im.src=r.u;im.dataset.f=JSON.stringify(r.s&&r.s!==r.u?[r.s]:[]);im.onerror=function(){imgFail(this)};el.appendChild(im)};
  if(WC[w]!==undefined){put(WC[w]);return}
  if(!WQ[w])WQ[w]=fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(w)).then(r=>r.ok?r.json():null).then(j=>{if(!j)return null;const s=j.thumbnail&&j.thumbnail.source,r=s?{u:s.replace(/\/\d+px-/,'/640px-'),s}:null;WC[w]=r;try{localStorage.setItem('fc_wimg',JSON.stringify(WC))}catch(e){}return r}).catch(()=>null);
  WQ[w].then(put)})}
const ph=(p,c='')=>{const sp=SP[p.sp]||SP.outra,u=S.photos[p.id]||DEFSRC[p.sp];return `<div class="ph ${c}" data-w="${sp.w||''}" data-alt="${esc(p.n)}"><svg viewBox="0 0 100 100" aria-hidden="true">${SVG[sp.art]||SVG.monstera}</svg>${u?`<img src="${u}" alt="${esc(p.n)}" loading="lazy" onerror="imgFail(this)">`:''}</div>`};

/* ---------- estado: sessão (global) + dados (por conta) ---------- */
const SKEYS=['theme','notifDay'];
const DKEYS=['plants','shelves','waters','streak','lastDay','avatar','photos','remind','tips'];
const CLOUD_KEYS=['plants','shelves','waters','streak','lastDay','remind','tips'];
const dataKey=em=>'fc_u_'+normalizeEmail(em);
const blank=()=>({plants:[],shelves:[{id:'s1',n:'Sala',type:'sala',d:''}],waters:0,streak:0,lastDay:null,avatar:null,photos:{},remind:true,tips:true});
function seed(){const t=todayS(),T=n=>Date.now()-n*864e5;
 return Object.assign(blank(),{shelves:[{id:'s1',n:'Prateleira 1 – Superior',type:'prateleira',d:'Monsteras e filodendros'},{id:'s2',n:'Prateleira 2 – Central',type:'prateleira',d:'Alocasias e begónias'},{id:'s3',n:'Prateleira 3 – Inferior',type:'prateleira',d:'Propagações e musgos'}],
 plants:[{id:1,n:'Alocasia Frydek',sp:'alocasia',shelf:'s1',ml:150,freq:6,last0:addD(t,-6),note:'Substrato seco à superfície',h:[]},
 {id:2,n:'Monstera Deliciosa',sp:'monstera',shelf:'s2',ml:250,freq:8,last0:addD(t,-6),h:[]},
 {id:3,n:'Philodendron Melanochrysum',sp:'philo',shelf:'s3',ml:0,freq:5,last0:addD(t,-2),h:[]},
 {id:4,n:'Monstera Thai Constellation',sp:'thai',shelf:'s1',ml:150,freq:7,last0:addD(t,-4),fav:true,hum:76,temp:24,soil:58,readAt:Date.now(),h:[{id:'a1',k:'water',t:'Rega leve (150ml)',d:'Água desmineralizada + pH 6.2',ts:T(4)},{id:'a2',k:'leaf',t:'Nova folha detetada',d:'Comprovada fenestração precoce',ts:T(5)},{id:'a3',k:'fert',t:'Fertilização suave',d:'Solução NPK 10-10-10 a 25%',ts:T(12)}]}]})}
let S=Object.assign({tab:'home',plant:null,ptab:'resumo',hist:false,q:'',f:'all',m:null,sym:[],sp:null,photo:null,hf:'all',pop:false,swap:false,theme:'auto',loggedIn:false,sessionUser:null,authView:'login',notifDay:null},blank());
let _enter=true,_undo=null,_imp=null;
const pl=i=>S.plants.find(p=>String(p.id)===String(i));
const mlTxt=p=>p.ml?p.ml+'ml':'borrifar';
const shName=p=>(S.shelves.find(s=>s.id===p.shelf)||{n:'Sem espaço'}).n;

function recalc(p){const e=k=>p.h.filter(x=>x.k===k).map(x=>iso(new Date(x.ts))).sort();p.last=[p.last0,...e('water')].filter(Boolean).sort().pop();p.lastFert=e('fert').pop()||null;p.lastRepot=e('repot').pop()||null}
const dleft=p=>p.freq-diff(p.last,todayS());
const refresh=()=>S.plants.forEach(p=>{p.days=dleft(p)});
function addH(p,k,t,d,ts){p.h.unshift({id:'h'+Date.now()+Math.random().toString(36).slice(2,6),k,t,d:d||'',ts:ts||Date.now()});p.h.sort((a,b)=>b.ts-a.ts);recalc(p);p.days=dleft(p)}
function normalize(){
 const t=todayS(),SPMAP={1:'alocasia',2:'monstera',3:'philo',4:'thai'},obj=x=>x&&typeof x==='object';
 S.shelves=(Array.isArray(S.shelves)?S.shelves:[]).filter(obj).map((s,i)=>({id:String(s.id||'s'+(i+1)),n:String(s.n||'Espaço'),type:s.type||'prateleira',d:String(s.d||'')}));
 S.photos=obj(S.photos)?S.photos:{};S.plants=(Array.isArray(S.plants)?S.plants:[]).filter(obj);
 S.waters=+S.waters||0;S.streak=+S.streak||0;S.remind=S.remind!==false;S.tips=S.tips!==false;
 const sid=v=>{if(S.shelves.some(s=>s.id===v))return v;const k=/Superior/.test(v||'')?0:/Central/.test(v||'')?1:/Base|Inferior/.test(v||'')?2:-1;return(k>=0&&S.shelves[k]?S.shelves[k]:S.shelves[0]||{}).id||''};
 const seen={};
 S.plants.forEach((p,i)=>{
  p.id=+p.id||Date.now()+i;while(seen[p.id])p.id++;seen[p.id]=1;
  p.n=String(p.n||'Planta');p.sp=SP[p.sp]?p.sp:(SPMAP[p.id]||'outra');const sp=SP[p.sp];
  p.freq=+p.freq>0?+p.freq:sp.freq;if(p.ml==null||isNaN(+p.ml)){const m=/(\d+)\s*ml/i.exec(p.how||'');p.ml=m?+m[1]:(p.how?0:sp.ml)}else p.ml=+p.ml;
  p.shelf=sid(p.shelf);
  const dd=p.days!=null&&!isNaN(+p.days)?+p.days:null;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(p.last0||''))p.last0=dd!=null?addD(t,-(p.freq-dd)):t;
  p.h=(Array.isArray(p.h)?p.h:[]).filter(obj).map((h,j)=>{if(h.k&&+h.ts>0)return h;const k=h.k||(h.i==='drop'?'water':h.i==='flask'?'fert':h.i==='leaf'?'leaf':'note');let ts=+h.ts>0?+h.ts:Date.now();const w=String(h.w||'');if(!(+h.ts>0)){if(/Ontem/.test(w))ts-=864e5;else{const m=/(\d+)\s*dias/.exec(w);if(m)ts-=m[1]*864e5}}return{id:String(h.id||'h'+p.id+'_'+j),k,t:String(h.t||'Registo'),d:String(h.d||''),ts}});
  p.tasks=(Array.isArray(p.tasks)?p.tasks:[]).filter(obj);p.fav=!!p.fav;delete p.how;recalc(p);p.days=dleft(p)});
}
function loadData(email){let d=null,raw=null;
 try{raw=localStorage.getItem(dataKey(email));d=JSON.parse(raw||'null')}catch(e){d=null}
 if(raw&&!(d&&typeof d==='object')){try{localStorage.setItem('fc_bak_'+Date.now(),raw)}catch(e){}d=null}
 const hasLocalData=!!(d&&typeof d==='object');
 if(!d||typeof d!=='object')d=(!raw&&/^sofia@flora\.com$/i.test(String(email).trim()))?seed():blank();
 const b=blank();DKEYS.forEach(k=>{S[k]=d[k]!==undefined&&d[k]!==null?d[k]:b[k]});
 try{normalize()}catch(e){try{localStorage.setItem('fc_bak_'+Date.now(),JSON.stringify(d))}catch(x){}Object.assign(S,blank());normalize()}
 return hasLocalData}
try{ /* migração da versão antiga (uma única chave 'fc') */
 const old=JSON.parse(localStorage.getItem('fc')||'null');
 if(old){const em=(old.sessionUser&&old.sessionUser.email)||'sofia@flora.com';
  if(old.plants&&!localStorage.getItem(dataKey(em))){const d={};DKEYS.forEach(k=>{if(old[k]!==undefined)d[k]=old[k]});if(old.fav&&d.plants){const q=d.plants.find(p=>p.id===4);if(q)q.fav=true}localStorage.setItem(dataKey(em),JSON.stringify(d))}
  localStorage.setItem('fc_s',JSON.stringify({loggedIn:old.loggedIn,sessionUser:old.sessionUser,theme:old.theme||'auto'}));localStorage.removeItem('fc')}
}catch(e){}
try{const ss=JSON.parse(localStorage.getItem('fc_s')||'null');if(ss)SKEYS.forEach(k=>{if(ss[k]!==undefined)S[k]=ss[k]})}catch(e){}
try{localStorage.removeItem('fc_accounts')}catch(error){console.error('Não foi possível remover contas locais antigas.',error)}
let cloudReady=false,cloudTimer;
const save=()=>{try{const s={};SKEYS.forEach(k=>s[k]=S[k]);localStorage.setItem('fc_s',JSON.stringify(s));if(S.loggedIn&&S.sessionUser){const d={};DKEYS.forEach(k=>d[k]=S[k]);localStorage.setItem(dataKey(S.sessionUser.email),JSON.stringify(d))}}catch(e){toast('Sem espaço para guardar. Exporta um backup e reduz as fotos.')}scheduleCloudSave()};
const $=s=>document.querySelector(s);
let tt;
function toast(m,undo){const t=$('#toast');if(!t)return;_undo=undo||null;t.innerHTML=`<span>${esc(m)}</span>${undo?'<button data-a="undo">Desfazer</button>':''}`;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{t.classList.remove('on');_undo=null},undo?5500:2600)}
function reportFirebaseError(context,error){
 console.error(context,error);
 const messages={
  'auth/email-already-in-use':'Este e-mail já está associado a uma conta.',
  'auth/invalid-email':'O endereço de e-mail não é válido.',
  'auth/invalid-credential':'E-mail ou palavra-passe inválidos.',
  'auth/weak-password':'A palavra-passe deve ter pelo menos 6 caracteres.',
  'auth/too-many-requests':'Demasiadas tentativas. Tenta novamente mais tarde.',
  'auth/network-request-failed':'Sem ligação à internet. Verifica a tua ligação.',
  'auth/operation-not-allowed':'Ativa o fornecedor E-mail/palavra-passe na Firebase Console.',
  'auth/popup-blocked':'O browser bloqueou a janela da Google. Permite pop-ups para este site e tenta de novo.',
  'auth/unauthorized-domain':'Este domínio não está autorizado na Firebase Console (Authentication → Domínios autorizados).',
  'auth/account-exists-with-different-credential':'Já existe uma conta com este e-mail. Entra com e-mail e palavra-passe.',
  'auth/user-mismatch':'Escolhe a mesma conta Google com que entraste.',
  'auth/requires-recent-login':'Por segurança, termina sessão e volta a entrar antes de repetir.',
  'permission-denied':'O Firestore recusou o acesso. Confirma que publicaste as regras de segurança.'
 };
 toast(messages[error&&error.code]||`${context} Tenta novamente.`);
}
function cloudState(){
 const state={};
 CLOUD_KEYS.forEach(key=>state[key]=S[key]);
 return JSON.parse(JSON.stringify(state));
}
function scheduleCloudSave(){
 if(!cloudReady||!auth.currentUser||!S.loggedIn)return;
 clearTimeout(cloudTimer);
 cloudTimer=setTimeout(async()=>{
  const user=auth.currentUser;
  if(!cloudReady||!user||!S.loggedIn)return;
  try{
   await setDoc(doc(db,'users',user.uid),{state:cloudState(),updatedAt:serverTimestamp()});
  }catch(error){
   reportFirebaseError('Não foi possível sincronizar com o Firestore. Os dados continuam guardados neste dispositivo.',error);
  }
 },700);
}
function applyCloudState(data){
 const b=blank();
 CLOUD_KEYS.forEach(key=>{S[key]=data[key]!==undefined?data[key]:b[key]});
 normalize();
}
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme)}
const dark=()=>S.theme==='dark'||(S.theme==='auto'&&!!window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);

/* ---------- alertas e notificações ---------- */
function alerts(){const a=[];S.plants.forEach(p=>{const d=dleft(p);if(d<0)a.push({k:'over',p,t:'Rega atrasada há '+(-d)+(d===-1?' dia':' dias')});else if(d===0)a.push({k:'today',p,t:'Regar hoje'});
 if(p.lastFert&&diff(p.lastFert,todayS())>=14)a.push({k:'fert',p,t:'Última fertilização há '+diff(p.lastFert,todayS())+' dias'});
 (p.tasks||[]).filter(x=>!x.done).forEach(x=>a.push({k:'task',p,t:x.t,id:x.id}))});
 const o={over:0,today:1,task:2,fert:3};return a.sort((x,y)=>o[x.k]-o[y.k])}
function notifyDue(){if(!S.loggedIn||!S.remind||!('Notification' in window)||Notification.permission!=='granted')return;const t=todayS();if(S.notifDay===t)return;
 const a=alerts().filter(x=>x.k!=='fert');if(!a.length)return;S.notifDay=t;save();
 try{new Notification('FloraCabinet',{body:a.length+(a.length===1?' tarefa pendente: ':' tarefas pendentes: ')+a.slice(0,3).map(x=>x.p.n).join(', ')})}catch(e){}}

/* ---------- palavras-passe (PBKDF2) ---------- */
const hex=b=>Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join('');
async function hashPw(pw,salt){try{const enc=new TextEncoder(),k=await crypto.subtle.importKey('raw',enc.encode(pw),'PBKDF2',false,['deriveBits']);return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:120000,hash:'SHA-256'},k,256))}catch(e){return null}}
const newSalt=()=>{try{return hex(crypto.getRandomValues(new Uint8Array(12)))}catch(e){return String(Date.now())}};
async function checkPw(u,pw){return u.hash?(await hashPw(pw,u.salt))===u.hash:u.password===pw}
async function secure(u,pw){const salt=newSalt(),h=await hashPw(pw,salt);if(h){u.salt=salt;u.hash=h;delete u.password}else u.password=pw}

const hdr=l=>{const n=alerts().length;return `<div class="top hd"><div class="brand">${ic('plant')}${l||'FloraCabinet'}</div><div class="row" style="gap:4px"><button class="ib" data-a="bell" aria-label="Alertas${n?' ('+n+')':''}">${ic('bell')}${n?`<i class="bdg">${n}</i>`:''}</button><button class="ib av" data-a="tab" data-v="perfil" aria-label="Perfil">${S.avatar?`<img src="${S.avatar}" alt="">`:`<span>${ini()}</span>`}</button></div></div>`};
const tog=(a,v,l)=>`<button class="tog" role="switch" aria-checked="${v}" aria-label="${l}" data-a="${a}"></button>`;
const when=d=>d<0?`Atrasada ${-d} d`:d===0?'Hoje':d===1?'Amanhã':`Em ${d} dias`;
const prog=p=>Math.max(6,Math.min(100,Math.round(100*(p.freq-p.days)/p.freq)));
const DECO=`<svg class="deco d1" viewBox="0 0 100 100" aria-hidden="true">${SVG.monstera}</svg><svg class="deco d2" viewBox="0 0 100 100" aria-hidden="true">${SVG.philo}</svg><svg class="deco d3" viewBox="0 0 100 100" aria-hidden="true">${SVG.alocasia}</svg>`;
const addBtn=`<button class="btn sm" data-a="plant-new">${ic('plus')}Adicionar planta</button>`;

function home(){
 refresh();
 const n=S.plants.length,pend=S.plants.filter(p=>p.days<=0).sort((a,b)=>a.days-b.days),over=pend.filter(p=>p.days<0).length,next=S.plants.filter(p=>p.days>0).sort((a,b)=>a.days-b.days),done=n-pend.length,pct=n?done/n*100:100;
 const h=new Date().getHours(),tod=h<12?'am':h<19?'pm':'nt',first=esc((S.sessionUser&&S.sessionUser.name||'').split(' ')[0]||'');
 const date=new Date().toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'});
 const msg=!n?'Começa por adicionar a tua primeira planta.':pend.length?(pend.length==1?'Uma planta precisa':pend.length+' plantas precisam')+' da tua atenção.':'Nenhuma planta precisa de rega hoje.';
 const qa=[['water-all','drop','Regar tudo',pend.length?pend.length+' pendente'+(pend.length>1?'s':''):'Tudo em dia',''],['plant-new','plus','Nova planta','Adicionar ao armário',''],['tab','plant','Plantas',n+' no armário','plantas'],['tab','box','Armário',S.shelves.length+' espaço'+(S.shelves.length==1?'':'s'),'armario']];
 return hdr()+`<section class="hb ${tod}">${DECO}<span class="hb-art">${ic(tod==='nt'?'moon':'sun')}</span><div><div class="hb-k">${date}</div><h1>${GREET()}${first?', '+first:''}</h1><p>${msg}</p><div class="hb-chips"><span class="chip">${ic('plant')}${n} planta${n==1?'':'s'}</span><span class="chip">${ic('drop')}${pend.length?pend.length+' por regar':'Tudo regado'}</span>${over?`<span class="chip">${ic('info')}${over} atrasada${over>1?'s':''}</span>`:''}</div></div><div class="hb-ring">${ring(pct)}<span>em dia</span></div></section>
 <div class="qa">${qa.map(q=>`<button class="qt" data-a="${q[0]}"${q[4]?` data-v="${q[4]}"`:''}><span class="qi">${ic(q[1])}</span><b>${q[2]}</b><small>${q[3]}</small></button>`).join('')}</div>
 ${!n?`<div class="card empty" style="margin-top:20px"><span class="circ ct">${ic('plant')}</span><b>O teu armário está vazio</b><span>Adiciona uma planta com a espécie, o espaço e a frequência de rega.</span>${addBtn}</div>`:`<div class="cols"><div>
 <div class="sec"><h2>Foco do Dia: Rega</h2><span class="tag">${pend.length} pendente${pend.length==1?'':'s'}</span></div>
 ${pend.map(p=>`<div class="card feat">${ph(p,'wide')}<div class="fb"><div class="row sp"><div class="lbl">${esc(shName(p))}</div>${p.days<0?`<span class="tag late">Atrasada ${-p.days} d</span>`:''}</div><div class="name big">${esc(p.n)}</div><p class="sub">${esc(p.note||'Rega programada')} · ${mlTxt(p)} recomendados</p><div class="row" style="gap:10px;margin-top:18px"><button class="btn water grow" data-a="water" data-id="${p.id}">${ic('drop')}Marcar regada</button><button class="btn ghost" data-a="open" data-id="${p.id}" data-tab="rega">${ic('info')}Como regar</button></div></div></div>`).join('')||`<div class="card empty"><span class="circ ct">${ic('ok')}</span><b>Tudo regado!</b><span>As tuas plantas agradecem. Volta amanhã.</span></div>`}
 </div><div>
 <div class="sec"><h2>O teu progresso</h2></div><div class="card"><div class="stats"><div><b class="cnt" data-n="${n}">${n}</b><span>plantas</span></div><div><b class="cnt" data-n="${S.waters}">${S.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${S.streak}">${S.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="sec" style="margin-top:8px"><h2>A seguir nos próximos dias</h2></div>
 <div class="card list">${next.slice(0,6).map(p=>`<button class="it" data-a="open" data-id="${p.id}">${ph(p,'thumb')}<span class="grow"><div class="name">${esc(p.n)}</div><div class="sub sm">${esc(shName(p))} · ${mlTxt(p)}</div></span><span class="chip">${when(p.days)}</span></button>`).join('')||'<div class="empty">Sem regas agendadas.</div>'}</div>
 ${S.tips?`<div class="card tip"><span class="circ ct">${ic('bulb')}</span><div><div class="lbl">Dica do dia</div><p>${TIPS[new Date().getDate()%TIPS.length]}</p></div></div>`:''}
 </div></div>`}`}

function cab(){
 refresh();
 const card=s=>{const ps=S.plants.filter(p=>p.shelf===s.id),late=ps.filter(p=>p.days<0).length,due=ps.filter(p=>p.days===0).length,hs=ps.filter(p=>p.hum!=null),hm=hs.length?Math.round(hs.reduce((a,p)=>a+p.hum,0)/hs.length):null,nx=ps.filter(p=>p.days>0).sort((a,b)=>a.days-b.days)[0],T=SHT[s.type]||SHT.outro,
  st=late?`<span class="chip warn">${ic('info')}${late} atrasada${late>1?'s':''}</span>`:due?`<span class="chip" style="color:var(--wa)">${ic('drop')}${due} a regar hoje</span>`:ps.length?'<span class="chip">Tudo em dia</span>':'';
  return `<div class="card shelf"><div class="row"><span class="circ ct">${ic(T[0])}</span><span class="grow"><div class="name">${esc(s.n)}</div><div class="sub sm">${esc(s.d||T[1])}</div></span><button class="ib" data-a="shelf-edit" data-id="${s.id}" aria-label="Editar espaço">${ic('edit')}</button></div>
  <div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><span class="tag">${ps.length} planta${ps.length==1?'':'s'}</span>${st}</div>
  ${ps.length?`<div class="sub sm" style="margin-top:12px">${nx?'Próxima rega: '+esc(nx.n)+' ('+when(nx.days).toLowerCase()+')':''}${hm!=null?`<br>Humidade (leituras manuais): ${hm}%`:''}</div><div class="row" style="gap:10px;margin-top:14px;flex-wrap:wrap">${ps.map(p=>`<button data-a="open" data-id="${p.id}" aria-label="${esc(p.n)}">${ph(p,'thumb')}</button>`).join('')}</div>`:`<p class="sub sm" style="margin-top:14px">Ainda sem plantas neste espaço.</p>`}<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button class="btn soft sm" data-a="plant-new" data-shelf="${s.id}">${ic('plus')}Adicionar planta</button>${ps.length?`<button class="btn ghost sm" data-a="filter" data-v="${s.id}">Ver plantas →</button>`:''}</div></div>`};
 return hdr()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>O teu armário</h1><p class="sub">${S.shelves.length} espaço${S.shelves.length==1?'':'s'} · ${S.plants.length} planta${S.plants.length==1?'':'s'}</p></div><button class="btn sm" data-a="shelf-new">${ic('plus')}Novo espaço</button></div><div class="shelves" style="margin-top:22px">${S.shelves.map(card).join('')||`<div class="card empty"><span class="circ ct">${ic('box')}</span><b>Sem espaços</b><span>Cria uma prateleira ou zona (Sala, Varanda, Estufa…).</span></div>`}</div>`}

const filt=()=>{const q=(S.q||'').toLowerCase().trim(),f=S.f||'all';return S.plants.filter(p=>(!q||(p.n+' '+shName(p)+' '+(SP[p.sp]||SP.outra).n).toLowerCase().includes(q))&&(f==='all'||(f==='rega'?p.days<=0:f==='fav'?p.fav:p.shelf===f))).sort((a,b)=>(b.fav-a.fav)||a.n.localeCompare(b.n))};
const pcard=p=>`<article class="pc"><button class="pcb" data-a="open" data-id="${p.id}">${ph(p,'sq')}<div class="name">${esc(p.n)}${p.fav?` <span class="fv">${ic('heart')}</span>`:''}</div><div class="sub sm">${esc(shName(p))} · ${when(p.days)}</div></button>${p.days<=0?`<button class="qw" data-a="water" data-id="${p.id}" aria-label="Marcar ${esc(p.n)} como regada" title="Marcar regada">${ic('drop')}</button>`:''}</article>`;
const gridHTML=()=>{refresh();const L=filt();return L.length?L.map(pcard).join(''):`<div class="none">${ic('search')}<b>${S.plants.length?'Nenhuma planta encontrada':'Ainda não tens plantas'}</b>${S.plants.length?'<button class="btn soft sm" data-a="clear">Limpar filtros</button>':addBtn}</div>`};
function plants(){
 if(S.plant){const p=pl(S.plant);if(p)return detail(p);S.plant=null}
 refresh();const need=S.plants.filter(p=>p.days<=0).length,FIL=[['all','Todas'],['rega','Regar hoje'],['fav','Favoritas']].concat(S.shelves.map(s=>[s.id,s.n]));
 return hdr()+`<div class="row sp" style="align-items:flex-end;flex-wrap:wrap"><div><h1>Plantas</h1><p class="sub" id="pcount">${S.plants.length} plantas · ${need} a precisar de rega</p></div>${addBtn}</div><label class="search">${ic('search')}<input id="psearch" type="search" placeholder="Procurar planta, espécie ou espaço…" value="${esc(S.q||'')}" autocomplete="off" aria-label="Procurar plantas"></label><div class="chips">${FIL.map(f=>`<button data-a="fil" data-v="${f[0]}" aria-pressed="${(S.f||'all')===f[0]}">${esc(f[1])}</button>`).join('')}</div><div class="grid" id="pgrid">${gridHTML()}</div>`}

const HF=[['all','Tudo'],['water','Regas'],['fert','Fertilização'],['other','Outros']];
function detail(p){
 refresh();
 const sp=SP[p.sp]||SP.outra,c=sp.care,t=S.ptab||'resumo',late=p.days<0;
 const row=(i,l,v)=>`<div class="it"><span class="circ">${ic(i)}</span><span class="grow"><div class="sub sm">${l}</div><div>${v}</div></span></div>`;
 const ul=a=>`<ul class="ul">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 const hist=a=>a.map(h=>`<div class="it"><span class="circ">${ic(KI[h.k]||'bm')}</span><span class="grow"><div class="name" style="font-size:16px">${esc(h.t)}</div><div class="sub sm">${esc(h.d)}</div></span><span class="chip">${ago(h.ts)}</span><button class="ib sm-ib" data-a="hdel" data-pid="${p.id}" data-id="${h.id}" aria-label="Apagar registo">${ic('trash')}</button></div>`).join('')||'<div class="empty">Sem registos.</div>';
 const pend=p.tasks.filter(x=>!x.done);
 let body='';
 if(t==='resumo')body=`<div class="sec" style="margin-top:20px"><h2>Leituras manuais</h2><button class="lbl" data-a="read-edit" data-id="${p.id}">Atualizar</button></div>
 <p class="sub sm" style="margin:-4px 0 12px">Sem sensores ligados: estes valores são os que registas${p.readAt?' (atualizado '+ago(p.readAt).toLowerCase()+')':''}.</p>
 <div class="m"><div class="card"><small>Humidade do ar</small><b>${p.hum!=null?p.hum+'%':'—'}</b><div class="bar"><i style="width:${p.hum||0}%"></i></div><span>Ideal ${c.hum}</span></div><div class="card"><small>Temperatura</small><b>${p.temp!=null?p.temp+'°C':'—'}</b><div class="bar"><i style="width:${p.temp!=null?Math.min(100,p.temp*3):0}%"></i></div><span>Ideal ${c.temp}</span></div><div class="card"><small>Solo</small><b>${p.soil!=null?p.soil+'%':'—'}</b><div class="bar"><i style="width:${p.soil||0}%"></i></div><span>${p.soil==null?'Sem leitura':p.soil<30?'Seco':p.soil>80?'Encharcado':'Humidade ok'}</span></div><div class="card"><small>Última rega</small><b>${p.days<=p.freq?diff(p.last,todayS())+' d':'—'}</b><div class="bar"><i style="width:${prog(p)}%"></i></div><span>${fmtD(p.last)}</span></div></div>
 <div class="sec"><h2>Próximas ações</h2></div><div class="card list">${row('drop','Próxima rega',(late?'Atrasada '+(-p.days)+(p.days===-1?' dia':' dias'):p.days===0?'Hoje':'Em '+p.days+(p.days===1?' dia':' dias'))+' · a cada '+p.freq+' dias')}${p.lastFert?row('flask','Fertilização','Última há '+diff(p.lastFert,todayS())+' dias · sugerida a cada 14 dias'):''}${p.note?row('bm','Notas',esc(p.note)):''}</div>
 ${pend.length?`<div class="sec"><h2>Tarefas</h2></div><div class="card list">${pend.map(x=>`<div class="it"><span class="circ ct">${ic('ok')}</span><span class="grow">${esc(x.t)}</span><button class="btn sm soft" data-a="task-done" data-pid="${p.id}" data-id="${x.id}">Feito</button></div>`).join('')}</div>`:''}
 <button class="btn w" data-a="log-open" data-pid="${p.id}">${ic('plus')}Registar cuidado</button>`;
 else if(t==='rega')body=`<div class="sec" style="margin-top:20px"><h2>Plano de rega</h2></div><div class="card list">${row('clock','Frequência','A cada '+p.freq+' dias <span class="sub sm">(recomendado: '+c.freq.replace('A cada ','').toLowerCase()+')</span>')}${row('drop','Quantidade',mlTxt(p)+' por rega')}${row('flask','Tipo de água',c.agua)}${row('ok','Quando regar',c.teste)}</div>
 <div class="sec"><h2>Como regar</h2></div><div class="card"><ol class="steps">${c.steps.map(x=>`<li>${x}</li>`).join('')}</ol></div>
 <div class="two"><div class="card"><div class="lbl">Sinais de sede</div>${ul(c.sede)}</div><div class="card"><div class="lbl">Sinais de excesso</div>${ul(c.exc)}</div></div>`;
 else if(t==='cuidados')body=`<div class="sec" style="margin-top:20px"><h2>Cuidados</h2><span class="sub sm">Indicações gerais da espécie</span></div><div class="card list">${row('sun','Luz',c.luz)}${row('th','Temperatura',c.temp)}${row('drop','Humidade do ar',c.hum)}${row('plant','Substrato',c.subs)}${row('flask','Fertilização',c.fert+(p.lastFert?'<br><span class="sub sm">Última: '+fmtD(p.lastFert)+'</span>':''))}${p.lastRepot?row('plant','Último transplante',fmtD(p.lastRepot)):''}${row('info','Toxicidade',c.tox)}</div>
 <div class="sec"><h2>Dicas</h2></div><div class="card">${ul(c.dicas)}</div><div class="sec"><h2>Problemas comuns</h2></div><div class="card">${ul(c.probs)}</div>`;
 else{const f=S.hf||'all',L=p.h.filter(h=>f==='all'||(f==='other'?h.k!=='water'&&h.k!=='fert':h.k===f));
  body=`<div class="sec" style="margin-top:20px"><h2>Histórico</h2><span class="sub sm">${L.length} de ${p.h.length} registos</span></div><div class="chips" style="padding-top:0">${HF.map(x=>`<button data-a="hf" data-v="${x[0]}" aria-pressed="${f===x[0]}">${x[1]}</button>`).join('')}</div><div class="card list">${hist(L)}</div><button class="btn w" data-a="log-open" data-pid="${p.id}">${ic('plus')}Registar cuidado</button>`}
 return `<div class="top"><button class="ib" data-a="back" aria-label="Voltar">${ic('back')}</button><div class="name" style="font-size:17px;text-align:center">${esc(p.n)}</div><div class="row" style="gap:2px"><button class="ib" data-a="plant-edit" data-id="${p.id}" aria-label="Editar planta">${ic('edit')}</button><button class="ib fav ${p.fav?'on':''} ${S.pop?'pop':''}" data-a="fav" data-id="${p.id}" aria-label="Favorita" aria-pressed="${!!p.fav}" style="color:${p.fav?'var(--pr)':'var(--mu)'}">${ic('heart')}</button></div></div>
 <div class="dgrid"><div class="dl">${ph(p,'hero')}<div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="photo" data-src="cam" data-for="${p.id}">${ic('cam')}Tirar foto</button><button class="btn ghost grow sm" data-a="photo" data-for="${p.id}">${ic('img')}Galeria</button></div>
 <button class="btn ai w" data-a="ai-diag" data-id="${p.id}" style="margin-top:10px">${ic('spark')}Diagnóstico com IA</button>
 <div class="card water"><div class="row"><span class="circ ct">${ic('drop')}</span><div class="grow"><div class="sub sm">Próxima rega</div><div class="name big" style="margin:0">${late?'Atrasada '+(-p.days)+' d':p.days===0?'Hoje':'Em '+p.days+' dias'}</div></div><button class="btn sm water" data-a="water" data-id="${p.id}">Regada</button></div><div class="bar" style="margin-top:14px"><i style="width:${prog(p)}%"></i></div><div class="sub sm" style="margin-top:8px">${esc(shName(p))} · ${mlTxt(p)} a cada ${p.freq} dias</div></div></div>
 <div class="dr"><div class="seg tabs">${[['resumo','Resumo'],['rega','Rega'],['cuidados','Cuidados'],['hist','Histórico']].map(x=>`<button data-a="ptab" data-v="${x[0]}" aria-pressed="${t===x[0]}">${x[1]}</button>`).join('')}</div><div class="tb ${S.swap?'swap':''}">${body}</div></div></div>`}

function perfil(){
 const u=S.sessionUser||{name:'',email:''};
 return hdr('Perfil')+`<div class="avw"><button class="avatar" data-a="avatar" aria-label="Alterar foto de perfil">${S.avatar?`<img src="${S.avatar}" alt="">`:`<span>${ini()}</span>`}<i>${ic('cam')}</i></button><div class="name big" style="margin:10px 0 0">${esc(u.name)}</div>${SOC.profile?`<div class="lbl" style="margin-top:2px">@${esc(SOC.profile.username)}</div>`:''}<div class="sub">${esc(u.email)}</div></div>
 <div class="card"><div class="stats"><div><b class="cnt" data-n="${S.plants.length}">${S.plants.length}</b><span>plantas</span></div><div><b class="cnt" data-n="${S.waters}">${S.waters}</b><span>regas feitas</span></div><div><b class="cnt" data-n="${S.streak}">${S.streak}</b><span>dias seguidos</span></div></div></div>
 <div class="pgrid"><div>
 <div class="sec"><h2>Dados pessoais</h2></div><div class="card form"><label class="field"><span>Nome</span><input id="pf-name" value="${esc(u.name)}" autocomplete="name"></label>${SOC.profile?`<label class="field"><span>Nome de utilizador</span><input id="pf-user" value="${esc(SOC.profile.username)}" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false"></label>`:''}<label class="field"><span>E-mail</span><input id="pf-email" type="email" value="${esc(u.email)}" autocomplete="email"></label><button class="btn w" data-a="save-profile">${ic('ok')}Guardar alterações</button></div>
 <div class="sec"><h2>Segurança</h2></div><div class="card form">${pw('pf-old','Palavra-passe atual','••••••••','current-password')}${pw('pf-new','Nova palavra-passe','Mín. 6 caracteres','new-password')}<button class="btn soft w" data-a="save-pw">${ic('lock')}Alterar palavra-passe</button></div>
 <div class="sec"><h2>Backup dos dados</h2></div><div class="card form"><p class="sub sm">Os dados ficam neste browser, ligados a esta conta. Exporta um backup regularmente: se limparem os dados do browser, perdes tudo.</p><button class="btn soft w" data-a="export-json">${ic('bm')}Exportar backup (JSON)</button><div class="two"><button class="btn ghost" data-a="export-csv">Plantas (CSV)</button><button class="btn ghost" data-a="export-hist">Histórico (CSV)</button></div><button class="btn ghost w" data-a="import-pick">${ic('plus')}Importar backup…</button></div>
 </div><div>
 <div class="sec"><h2>Aparência</h2></div><div class="card"><div class="seg" style="margin:0">${[['auto','Sistema'],['light','Claro'],['dark','Escuro']].map(x=>`<button data-a="theme" data-v="${x[0]}" aria-pressed="${S.theme===x[0]}">${x[1]}</button>`).join('')}</div></div>
 <div class="sec"><h2>Notificações</h2></div><div class="card list"><div class="it"><span class="circ">${ic('drop')}</span><span class="grow"><div class="name" style="font-size:16px">Lembretes de rega</div><div class="sub sm">Avisos do browser sobre regas e tarefas. Só funcionam com a app aberta.</div></span>${tog('remind',S.remind,'Lembretes de rega')}</div><div class="it"><span class="circ">${ic('bulb')}</span><span class="grow"><div class="name" style="font-size:16px">Dica do dia</div><div class="sub sm">Mostrada no ecrã inicial</div></span>${tog('tips',S.tips,'Dica do dia')}</div></div>
 <div class="sec"><h2>Sessão</h2></div><button class="btn ghost w" data-a="logout">${ic('out')}Terminar sessão</button><button class="btn danger w" data-a="delete-acc" style="margin-top:10px">${ic('trash')}Eliminar conta</button>
 </div></div>`}

/* ---------- janelas ---------- */
const spOpts=(q,sel)=>{q=(q||'').toLowerCase().trim();const h=CT.map(c=>{const ks=Object.keys(SP).filter(k=>SP[k].cat===c&&(!q||SP[k].n.toLowerCase().includes(q))).sort((x,y)=>SP[x].n.localeCompare(SP[y].n));return ks.length?`<optgroup label="${c}">${ks.map(k=>`<option value="${k}" ${k===sel?'selected':''}>${SP[k].n}</option>`).join('')}</optgroup>`:''}).join('');return h||'<option disabled>Sem resultados</option>'};
const mw=inner=>`<div class="mwrap"><div class="mback" data-a="mx"></div><div class="msheet" role="dialog" aria-modal="true">${inner}</div></div>`;
const mh=t=>`<div class="row sp" style="margin-bottom:6px"><div class="name big" style="margin:0">${t}</div><button class="ib" data-a="mx" aria-label="Fechar">${ic('x')}</button></div>`;
/* ---------- IA (Gemini via Firebase AI Logic) ---------- */
let AIX={photo:null,res:null,err:'',busy:false,run:0,saved:false,tasked:false};
const aiReset=photo=>{AIX={photo:photo||null,res:null,err:'',busy:false,run:AIX.run+1,saved:false,tasked:false}};
const pct=c=>Math.round(Math.max(0,Math.min(1,+c||0))*100);
const clampN=(v,a,b,d)=>{v=Math.round(+v);return Number.isFinite(v)?Math.max(a,Math.min(b,v)):d};
const AIST={saudavel:['Saudável','ok'],atencao:['Precisa de atenção','warn'],critico:['Estado crítico','bad'],sem_planta:['Sem planta na foto','warn']};
const AIGR={baixa:'Ligeiro',media:'Moderado',alta:'Grave'};
async function aiRun(){
 const m=S.m;if(!m||m.k!=='ai'||!AIX.photo||AIX.busy)return;
 const tok=++AIX.run;AIX.busy=true;AIX.err='';AIX.res=null;AIX.saved=AIX.tasked=false;render();
 try{
  let r;
  if(m.mode==='diag'){const p=pl(m.pid);if(!p)throw new Error('planta');const sp=SP[p.sp]||SP.outra;
   r=await diagnosePlant(AIX.photo,{especie:sp.n,nome:p.n,freq:p.freq,ml:p.ml,diasDesdeRega:diff(p.last,todayS()),notas:p.note||''})}
  else r=await identifyPlant(AIX.photo,Object.keys(SP).map(k=>({k,n:SP[k].n})));
  if(tok!==AIX.run)return;AIX.res=r||{};
 }catch(e){if(tok!==AIX.run)return;console.warn('IA:',e);AIX.err=aiErrorText(e)}
 AIX.busy=false;if(S.m&&S.m.k==='ai')render();
}
function aiModal(m){
 const diag=m.mode==='diag',p=diag?pl(m.pid):null,r=AIX.res,ul=a=>`<ul class="ul">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 let out='';
 if(r&&diag){const st=AIST[r.estado]||AIST.atencao,probs=Array.isArray(r.problemas)?r.problemas.filter(x=>x&&x.nome):[],cu=Array.isArray(r.cuidados)?r.cuidados.filter(Boolean):[];
  out=`<div class="ai-res"><div class="row sp"><span class="ai-st ${st[1]}">${st[0]}</span><span class="sub sm">Confiança ${pct(r.confianca)}%</span></div>
  ${r.planta_vista?`<div class="sub sm" style="margin-top:8px">Parece: ${esc(r.planta_vista)}</div>`:''}<p style="margin:8px 0 0">${esc(r.resumo||'')}</p>
  ${probs.length?`<div class="lbl" style="margin-top:14px">Problemas</div><div class="list">${probs.map(x=>`<div class="it"><span class="grow"><div style="font-weight:600">${esc(x.nome)}</div><div class="sub sm">${esc(x.causa||'')}</div></span><span class="chip g-${esc(x.gravidade||'media')}">${AIGR[x.gravidade]||'Moderado'}</span></div>`).join('')}</div>`:''}
  ${cu.length?`<div class="lbl" style="margin-top:14px">Cuidados a ter</div>${ul(cu)}`:''}
  ${r.rega?`<div class="lbl" style="margin-top:14px">Rega</div><p class="sub" style="margin:4px 0 0">${esc(r.rega)}</p>`:''}
  ${r.estado!=='sem_planta'?`<div class="two" style="margin-top:16px"><button class="btn soft" data-a="ai-save" ${AIX.saved?'disabled':''}>${ic('bm')}${AIX.saved?'Guardado':'Guardar no histórico'}</button>${cu.length?`<button class="btn ghost" data-a="ai-tasks" ${AIX.tasked?'disabled':''}>${ic('ok')}${AIX.tasked?'Tarefas criadas':'Criar tarefas'}</button>`:''}</div>`:''}</div>`}
 else if(r&&!diag){
  if(r.e_planta===false)out=`<div class="ai-res"><span class="ai-st warn">Sem planta na foto</span><p class="sub" style="margin:8px 0 0">Não encontrei uma planta nesta foto. Experimenta outra, com a planta bem visível.</p></div>`;
  else{const k=r.chave in SP?r.chave:'outra',alts=(Array.isArray(r.alternativas)?r.alternativas:[]).filter(x=>x&&x.nome&&x.chave in SP&&x.chave!==k).slice(0,3);
   out=`<div class="ai-res"><div class="row sp"><div class="name big" style="margin:0">${esc(r.nome_comum||'Planta')}</div><span class="sub sm">Confiança ${pct(r.confianca)}%</span></div>
   ${r.nome_cientifico?`<div class="sub"><i>${esc(r.nome_cientifico)}</i></div>`:''}
   <div class="sub sm" style="margin-top:10px">Ficha de cuidados: <b>${esc(SP[k].n)}</b>${k==='outra'?' (não está no catálogo: os cuidados vêm da IA)':''}</div>
   ${r.dica?`<p class="sub" style="margin:10px 0 0">${esc(r.dica)}</p>`:''}
   <button class="btn w" data-a="ai-use" data-v="${k}" style="margin-top:14px">${ic('plus')}Adicionar esta planta</button>
   ${alts.length?`<div class="lbl" style="margin-top:14px">Não é esta? Talvez seja:</div><div class="chips" style="padding:6px 0 0">${alts.map(x=>`<button data-a="ai-use" data-v="${x.chave}" data-n="${esc(x.nome)}">${esc(x.nome)}</button>`).join('')}</div>`:''}</div>`}}
 return mw(`${mh(diag?'Diagnóstico com IA':'Identificar planta')}
 <p class="sub sm" style="margin:0 0 12px">${diag?esc(p?p.n:'')+' · tira uma foto nítida da planta e das folhas com problemas.':'Tira uma foto da planta inteira, com as folhas bem visíveis.'}</p>
 <div class="ai-ph ${AIX.busy?'busy':''}">${AIX.photo?`<img src="${AIX.photo}" alt="Foto a analisar">`:`<span>${ic('spark')}</span>`}${AIX.busy?'<i class="scan"></i>':''}</div>
 <div class="row" style="gap:10px;margin-top:12px"><button class="btn soft grow sm" data-a="ai-pick" data-src="cam" ${AIX.busy?'disabled':''}>${ic('cam')}Tirar foto</button><button class="btn ghost grow sm" data-a="ai-pick" ${AIX.busy?'disabled':''}>${ic('img')}Galeria</button></div>
 ${AIX.busy?`<p class="sub ai-busy">A analisar com o Gemini…</p>`:''}
 ${AIX.err?`<div class="ai-err">${esc(AIX.err)}</div>`:''}
 ${AIX.photo&&!AIX.busy&&!r?`<button class="btn ai w" data-a="ai-run" style="margin-top:12px">${ic('spark')}${AIX.err?'Tentar novamente':diag?'Analisar esta foto':'Identificar'}</button>`:''}
 ${out}
 <p class="sub sm ai-note">Resultados gerados por IA (Gemini). Podem conter erros: confirma antes de tomar decisões importantes.</p>`)}

function modalHTML(){
 const m=S.m;if(!m)return'';
 if(m.k==='dlg')return mw(`${mh(esc(m.title||'Confirmar'))}<p class="sub" style="margin:8px 0 18px">${esc(m.msg)}</p><div class="row" style="gap:10px"><button class="btn ghost grow" data-a="mx">Cancelar</button><button class="btn danger grow" data-a="dlg-ok">${esc(m.ok||'Confirmar')}</button></div>`);
 if(m.k==='ai')return aiModal(m);
 if(m.k==='plant'){const p=m.id?pl(m.id):null,sp0=p?p.sp:(m.sp||'monstera'),d0=SP[sp0]||SP.outra,ai=!p&&m.ai,d=ai?{n:ai.n||d0.n,ml:sp0==='outra'&&ai.ml!=null?ai.ml:d0.ml,freq:sp0==='outra'&&ai.freq?ai.freq:d0.freq}:d0;
  return mw(`${mh(p?'Editar planta':'Nova planta')}<div class="form" style="margin-top:12px">
  ${p?'':ai?`<div class="ai-pick">${ai.photo?`<img src="${ai.photo}" alt="">`:''}<div class="grow"><div class="lbl">Identificada pela IA</div><div class="sub sm">${esc(ai.n||'')}${ai.sci?' · <i>'+esc(ai.sci)+'</i>':''}</div></div></div>`:`<button class="btn ai w" data-a="ai-ident">${ic('spark')}Identificar por foto com IA</button>`}
  <div class="field"><span>Espécie / ficha de cuidados</span><input id="f-q" class="fld" type="search" placeholder="Procurar espécie (ex.: monstera, cacto, manjericão)…" autocomplete="off"><select id="f-sp" class="fld spl" size="5" aria-label="Espécie">${spOpts('',sp0)}</select></div>
  <label class="field"><span>Nome</span><input id="f-n" class="fld" maxlength="40" value="${esc(p?p.n:d.n)}"></label>
  <label class="field"><span>Espaço</span><select id="f-sh" class="fld">${S.shelves.map(s=>`<option value="${s.id}" ${(p?p.shelf:(m.shelf||S.shelves[0].id))===s.id?'selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
  <div class="two"><label class="field"><span>Água por rega (ml)</span><input id="f-ml" class="fld" type="number" min="0" max="2000" value="${p?p.ml:d.ml}"></label><label class="field"><span>Frequência (dias)</span><input id="f-fr" class="fld" type="number" min="1" max="90" value="${p?p.freq:d.freq}"></label></div>
  <p class="sub sm" style="margin-top:-4px">0 ml = borrifar. A próxima rega é calculada a partir da última rega e desta frequência.</p>
  ${p?'':`<label class="field"><span>Última rega</span><input id="f-last" class="fld" type="date" max="${todayS()}" value="${todayS()}"></label>`}
  <label class="field"><span>Notas</span><input id="f-note" class="fld" maxlength="120" value="${esc(p?p.note||'':'')}" placeholder="Ex.: perto da janela, substrato novo…"></label>
  <button class="btn w" data-a="plant-save" data-id="${p?p.id:''}">${ic('ok')}${p?'Guardar alterações':'Adicionar planta'}</button>${p?`<button class="btn danger w" data-a="plant-del" data-id="${p.id}">${ic('trash')}Apagar planta</button>`:''}</div>`)}
 if(m.k==='shelf'){const s=m.id?S.shelves.find(x=>x.id===m.id):null;
  return mw(`${mh(s?'Editar espaço':'Novo espaço')}<div class="form" style="margin-top:12px">
  <label class="field"><span>Nome</span><input id="s-n" class="fld" maxlength="40" value="${esc(s?s.n:'')}" placeholder="Ex.: Varanda, Estufa, Sala…"></label>
  <label class="field"><span>Tipo</span><select id="s-t" class="fld">${Object.keys(SHT).map(k=>`<option value="${k}" ${(s?s.type:'sala')===k?'selected':''}>${SHT[k][1]}</option>`).join('')}</select></label>
  <label class="field"><span>Descrição</span><input id="s-d" class="fld" maxlength="80" value="${esc(s?s.d:'')}" placeholder="Opcional"></label>
  <button class="btn w" data-a="shelf-save" data-id="${s?s.id:''}">${ic('ok')}${s?'Guardar alterações':'Criar espaço'}</button>${s?`<button class="btn danger w" data-a="shelf-del" data-id="${s.id}">${ic('trash')}Apagar espaço</button>`:''}</div>`)}
 if(m.k==='log'){const p=pl(m.pid);if(!p)return'';
  return mw(`${mh('Registar cuidado')}<p class="sub sm">${esc(p.n)}</p><div class="tiles">${TYPES.map(t=>`<button class="tl" data-a="pick" data-v="${t[0]}" aria-pressed="${(m.t||'water')===t[0]}">${ic(KI[t[0]])}${t[1]}</button>`).join('')}</div><div class="form"><label class="field"><span>Data</span><input id="lg-d" class="fld" type="date" max="${todayS()}" value="${todayS()}"></label><label class="field"><span>Nota (opcional)</span><input id="lg-n" class="fld" maxlength="80" placeholder="Ex.: adubo líquido, vaso novo…"></label><p class="sub sm" style="margin-top:-4px">Rega e fertilização atualizam o calendário.</p><button class="btn w" data-a="log-save" data-id="${p.id}">${ic('ok')}Guardar registo</button></div>`)}
 if(m.k==='read'){const p=pl(m.pid);if(!p)return'';const n=v=>v==null?'':v;
  return mw(`${mh('Atualizar leituras')}<p class="sub sm">${esc(p.n)} · valores introduzidos por ti (sem sensores). Deixa vazio para limpar.</p><div class="form" style="margin-top:12px"><div class="two"><label class="field"><span>Humidade do ar (%)</span><input id="r-h" class="fld" type="number" min="0" max="100" value="${n(p.hum)}"></label><label class="field"><span>Temperatura (°C)</span><input id="r-t" class="fld" type="number" min="-10" max="60" step="0.5" value="${n(p.temp)}"></label></div><label class="field"><span>Humidade do solo (%)</span><input id="r-s" class="fld" type="number" min="0" max="100" value="${n(p.soil)}"></label><button class="btn w" data-a="read-save" data-id="${p.id}">${ic('ok')}Guardar leituras</button></div>`)}
 if(m.k==='alerts'){const a=alerts();
  return mw(`${mh('Alertas')}${a.length?`<div class="alist">${a.map(x=>`<div class="al"><span class="circ ${x.k==='over'?'warnc':'ct'}">${ic(x.k==='task'?'ok':x.k==='fert'?'flask':'drop')}</span><span class="grow"><button class="aln" data-a="open" data-id="${x.p.id}">${esc(x.p.n)}</button><div class="sub sm">${esc(x.t)}</div></span>${x.k==='task'?`<button class="btn sm soft" data-a="task-done" data-pid="${x.p.id}" data-id="${x.id}">Feito</button>`:x.k==='fert'?`<button class="btn sm soft" data-a="log-open" data-pid="${x.p.id}" data-t="fert">Registar</button>`:`<button class="btn sm water" data-a="water" data-id="${x.p.id}">Regada</button>`}</div>`).join('')}</div>`:`<div class="empty"><span class="circ ct">${ic('ok')}</span><b>Sem alertas</b><span>Está tudo em dia.</span></div>`}<p class="sub sm" style="margin-top:14px">${S.remind?'Avisos do browser ativos (só com a app aberta).':'Lembretes desativados no Perfil.'}</p>`)}
 return''}

/* ---------- ações de dados ---------- */
function waterPlants(list,el){
 const w0=S.waters,s0=S.streak,l0=S.lastDay,made=[];if(el)splash(el);
 list.forEach(p=>{addH(p,'water','Rega ('+mlTxt(p)+')','Marcada na app');made.push([p,p.h[0].id]);S.waters++});
 const d=todayS();if(S.lastDay!==d){S.streak++;S.lastDay=d}
 refresh();if(S.plants.every(p=>p.days>0))confetti();
 toast(list.length>1?list.length+' plantas regadas ✓':list[0].n+' regada ✓',()=>{made.forEach(([p,id])=>{p.h=p.h.filter(x=>x.id!==id);recalc(p)});S.waters=w0;S.streak=s0;S.lastDay=l0});
}
function savePlant(id){
 const n=$('#f-n').value.trim(),sp=$('#f-sp').value||(S.m&&S.m.sp)||'outra',sh=$('#f-sh').value,ml=Math.round(+$('#f-ml').value),fr=Math.round(+$('#f-fr').value),note=$('#f-note').value.trim();
 if(!n){toast('Dá um nome à planta');return false}
 if(!(fr>=1&&fr<=90)){toast('A frequência deve estar entre 1 e 90 dias');return false}
 if(!(ml>=0&&ml<=2000)){toast('A água deve estar entre 0 e 2000 ml');return false}
 if(id){Object.assign(pl(id),{n,sp,shelf:sh,ml,freq:fr,note})}
 else{let last=($('#f-last')&&$('#f-last').value)||todayS();if(last>todayS())last=todayS();const nid=S.plants.reduce((m,p)=>Math.max(m,+p.id||0),0)+1,p={id:nid,n,sp,shelf:sh,ml,freq:fr,last0:last,note,fav:false,h:[],tasks:[]};S.plants.push(p);addH(p,'note','Planta adicionada','Ficha: '+SP[sp].n);const ai=S.m&&S.m.ai;if(ai){if(ai.photo)S.photos[nid]=ai.photo;if(ai.tip)addH(p,'note','Identificada pela IA',(ai.sci?ai.sci+'. ':'')+ai.tip)}S.plant=nid;S.tab='plantas';S.ptab='resumo';_enter=true}
 S.m=null;toast(id?'Planta atualizada ✓':'Planta adicionada ✓');return true}
function saveShelf(id){
 const n=$('#s-n').value.trim(),type=$('#s-t').value,d=$('#s-d').value.trim();if(!n){toast('Dá um nome ao espaço');return false}
 if(id){Object.assign(S.shelves.find(s=>s.id===id),{n,type,d})}else S.shelves.push({id:'s'+Date.now().toString(36),n,type,d});
 S.m=null;toast(id?'Espaço atualizado ✓':'Espaço criado ✓');return true}
function saveLog(pid){
 const p=pl(pid),k=S.m.t||'water',date=$('#lg-d').value||todayS(),note=$('#lg-n').value.trim();
 if(date>todayS()){toast('A data não pode ser futura');return false}
 const label=(TYPES.find(x=>x[0]===k)||[])[1]||'Registo';
 addH(p,k,k==='water'?'Rega ('+mlTxt(p)+')':label,note||(k==='water'?'Registada manualmente':''),atNoon(date));
 if(k==='water')S.waters++;S.m=null;toast('Cuidado registado ✓');return true}
function saveRead(pid){
 const p=pl(pid),v=i=>{const x=$(i).value.trim();return x===''?null:+x},h=v('#r-h'),t=v('#r-t'),s=v('#r-s');
 if((h!=null&&!(h>=0&&h<=100))||(s!=null&&!(s>=0&&s<=100))||(t!=null&&!(t>=-10&&t<=60))){toast('Há valores fora do intervalo');return false}
 p.hum=h;p.temp=t;p.soil=s;p.readAt=Date.now();S.m=null;toast('Leituras atualizadas ✓');return true}
function runDlg(){
 const m=S.m;if(!m||m.k!=='dlg')return;S.m=null;
 if(m.act==='del-plant'){const i=S.plants.findIndex(p=>String(p.id)===String(m.arg));if(i>=0){delete S.photos[S.plants[i].id];S.plants.splice(i,1);S.plant=null;toast('Planta apagada')}}
 else if(m.act==='del-shelf'){S.shelves=S.shelves.filter(s=>s.id!==m.arg);toast('Espaço apagado')}
 else if(m.act==='del-hist'){const[pi,hi]=m.arg.split('|'),p=pl(pi);if(p){p.h=p.h.filter(x=>x.id!==hi);recalc(p);toast('Registo apagado')}}
 else if(m.act==='del-acc'){firebaseDeleteAccount();return}
 else if(m.act==='del-post'){deletePost(m.arg)}
 else if(m.act==='unfriend'){dropFriend(m.arg,'Amigo removido')}
 else if(m.act==='import'&&_imp){const b=blank();DKEYS.forEach(k=>{S[k]=_imp[k]!==undefined?_imp[k]:b[k]});normalize();_imp=null;toast('Backup importado ✓')}}

/* ---------- exportação / importação ---------- */
function download(name,text,mime){const b=new Blob([text],{type:mime}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
const cs=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
const csv=rows=>'\ufeff'+rows.map(r=>r.map(cs).join(';')).join('\r\n');
function exportJSON(){const d={};DKEYS.forEach(k=>d[k]=S[k]);download('floracabinet-backup-'+todayS()+'.json',JSON.stringify({app:'FloraCabinet',v:2,exported:new Date().toISOString(),user:S.sessionUser&&S.sessionUser.email,data:d},null,1),'application/json');toast('Backup exportado ✓')}
function exportCSV(){refresh();download('plantas-'+todayS()+'.csv',csv([['nome','espécie','espaço','água_ml','frequência_dias','última_rega','próxima_rega','favorita','notas']].concat(S.plants.map(p=>[p.n,(SP[p.sp]||SP.outra).n,shName(p),p.ml,p.freq,p.last,addD(p.last,p.freq),p.fav?'sim':'não',p.note||'']))),'text/csv');toast('Plantas exportadas ✓')}
function exportHist(){const rows=[['planta','data','tipo','título','descrição']];S.plants.forEach(p=>p.h.forEach(h=>rows.push([p.n,iso(new Date(h.ts)),h.k==='diag'?'Diagnóstico':(TYPES.find(x=>x[0]===h.k)||[0,h.k])[1],h.t,h.d])));download('historico-'+todayS()+'.csv',csv(rows),'text/csv');toast('Histórico exportado ✓')}
const impEl=document.createElement('input');impEl.type='file';impEl.accept='.json,application/json';impEl.hidden=true;document.body.appendChild(impEl);
impEl.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result),d=j.data||j;if(!d||!Array.isArray(d.plants))throw 0;_imp=d;S.m={k:'dlg',title:'Importar backup',msg:'Substituir os dados atuais por este backup ('+d.plants.length+' plantas)?',ok:'Importar',act:'import'};render()}catch(x){toast('Ficheiro de backup inválido')}};r.readAsText(f);e.target.value=''});

/* ---------- autenticação ---------- */
function startSession(u){S.loggedIn=true;S.sessionUser={name:u.name,email:u.email};loadData(u.email);S.tab='home';S.plant=null;S.m=null;S.authView='login';_enter=true;render();notifyDue()}
async function doLogin(){
 const email=normalizeEmail($('#login-email').value),pwd=$('#login-password').value,acc=readAccounts(),u=acc.find(x=>normalizeEmail(x.email)===email);
 if(!u||!(await checkPw(u,pwd))){toast('E-mail ou palavra-passe inválidos');return}
 if(!u.hash){await secure(u,pwd);writeAccounts(acc)}
 startSession(u)}
async function doSignup(){
 const name=$('#signup-name').value.trim(),email=normalizeEmail($('#signup-email').value),pwd=$('#signup-password').value;
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||pwd.length<6){toast('Preenche tudo (palavra-passe com 6+ caracteres)');return}
 const acc=readAccounts();if(acc.some(x=>normalizeEmail(x.email)===email)){toast('Este e-mail já está associado a outra conta');return}
 const u={name,email};await secure(u,pwd);acc.push(u);writeAccounts(acc);toast('Conta criada com sucesso');startSession(u)}
async function savePw(){
 const o=$('#pf-old').value,n=$('#pf-new').value,acc=readAccounts(),u=acc.find(x=>normalizeEmail(x.email)===normalizeEmail(S.sessionUser.email));
 if(!u||!(await checkPw(u,o))){toast('A palavra-passe atual não está correta');return}
 if(n.length<6){toast('A nova palavra-passe precisa de 6+ caracteres');return}
 await secure(u,n);writeAccounts(acc);$('#pf-old').value='';$('#pf-new').value='';toast('Palavra-passe alterada ✓')}
function saveProfile(){
 const name=$('#pf-name').value.trim(),email=normalizeEmail($('#pf-email').value);
 if(!name||!/^\S+@\S+\.\S+$/.test(email)){toast('Nome e e-mail válidos, por favor');return false}
 const old=normalizeEmail(S.sessionUser.email),acc=readAccounts();
 if(email!==old&&acc.some(x=>normalizeEmail(x.email)===email)){toast('Esse e-mail já está em uso');return false}
 const u=acc.find(x=>normalizeEmail(x.email)===old);if(u){u.name=name;u.email=email;writeAccounts(acc)}
 if(email!==old){try{localStorage.removeItem(dataKey(old))}catch(e){}}
 S.sessionUser={name,email};toast('Perfil atualizado ✓');return true}

async function firebaseStartSession(user){
 cloudReady=false;
 const email=normalizeEmail(user.email);
 $('#app').textContent='A carregar os teus dados…';
 loadData(email);
 S.loggedIn=true;
 S.sessionUser={name:user.displayName||email.split('@')[0],email};
 try{
  const snapshot=await getDoc(doc(db,'users',user.uid));
  if(snapshot.exists())applyCloudState(snapshot.data().state||{});
  cloudReady=true;
 }catch(error){
  reportFirebaseError('Não foi possível carregar os dados do Firestore. Foram mantidos os dados deste dispositivo.',error);
 }
 await loadProfile(user);
 S.tab='home';S.plant=null;S.m=null;S.authView='login';_enter=true;
 render();notifyDue();
 if(SOC.profile)loadSocial();
}
async function firebaseLogin(){
 const email=normalizeEmail($('#login-email').value),password=$('#login-password').value;
 try{await signInWithEmailAndPassword(auth,email,password)}
 catch(error){reportFirebaseError('Não foi possível iniciar sessão.',error)}
}
async function firebaseSignup(){
 const name=$('#signup-name').value.trim(),email=normalizeEmail($('#signup-email').value),password=$('#signup-password').value;
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||password.length<6){toast('Preenche tudo (palavra-passe com 6+ caracteres)');return}
 let credential;
 try{credential=await createUserWithEmailAndPassword(auth,email,password)}
 catch(error){reportFirebaseError('Não foi possível criar a conta.',error);return}
 try{await updateProfile(credential.user,{displayName:name})}
 catch(error){reportFirebaseError('A conta foi criada, mas não foi possível guardar o nome do perfil.',error);return}
 if(auth.currentUser&&auth.currentUser.uid===credential.user.uid&&S.loggedIn){S.sessionUser.name=name;render()}
 toast('Conta criada com sucesso');
}
const googleProvider=new GoogleAuthProvider();
googleProvider.setCustomParameters({prompt:'select_account'});
const isGoogleOnly=user=>!!user&&user.providerData.some(p=>p.providerId==='google.com')&&!user.providerData.some(p=>p.providerId==='password');
async function firebaseGoogle(){
 // O onAuthStateChanged trata do resto: carrega os dados do Firestore e abre a app.
 try{await signInWithPopup(auth,googleProvider)}
 catch(error){
  if(error&&(error.code==='auth/popup-closed-by-user'||error.code==='auth/cancelled-popup-request'))return;
  reportFirebaseError('Não foi possível entrar com a Google.',error);
 }
}
async function firebaseRecover(){
 const email=normalizeEmail($('#recover-email').value);
 if(!email){toast('Indica o e-mail');return}
 try{
  await sendPasswordResetEmail(auth,email);
  toast('Link de recuperação enviado para '+email);
  S.authView='login';render();
 }catch(error){reportFirebaseError('Não foi possível enviar o link de recuperação.',error)}
}
async function firebaseSavePw(){
 const user=auth.currentUser,oldPassword=$('#pf-old').value,newPassword=$('#pf-new').value;
 if(!user){toast('Inicia sessão novamente para alterar a palavra-passe.');return}
 if(isGoogleOnly(user)){toast('Entraste com a Google: a palavra-passe é gerida na tua conta Google.');return}
 if(newPassword.length<6){toast('A nova palavra-passe precisa de 6+ caracteres');return}
 try{
  await reauthenticateWithCredential(user,EmailAuthProvider.credential(user.email,oldPassword));
  await updatePassword(user,newPassword);
  $('#pf-old').value='';$('#pf-new').value='';toast('Palavra-passe alterada ✓');
 }catch(error){reportFirebaseError('Não foi possível alterar a palavra-passe.',error)}
}
async function firebaseSaveProfile(){
 const user=auth.currentUser,name=$('#pf-name').value.trim(),email=normalizeEmail($('#pf-email').value),un=$('#pf-user')?$('#pf-user').value:null;
 if(!user||!name||!/^\S+@\S+\.\S+$/.test(email)){toast('Nome e e-mail válidos, por favor');return}
 if(un!=null&&!UNAME.test(un.trim().toLowerCase().replace(/^@/,''))){toast('Nome de utilizador: 3 a 20 caracteres (letras minúsculas, números, _ ou .)');return}
 const old=normalizeEmail(S.sessionUser.email);
 try{
  await updateProfile(user,{displayName:name});
  if(email!==old)await updateEmail(user,email);
  if(email!==old){
   const data={};DKEYS.forEach(key=>data[key]=S[key]);
   localStorage.setItem(dataKey(email),JSON.stringify(data));
   localStorage.removeItem(dataKey(old));
  }
  S.sessionUser={name,email};
  if(SOC.profile&&un!=null&&!(await claimUsername(un,name!==SOC.profile.name))){render();return}
  toast('Perfil atualizado ✓');render();
 }catch(error){reportFirebaseError('Não foi possível atualizar o perfil.',error)}
}
async function firebaseLogout(){
 save();
 try{
  if(cloudReady&&auth.currentUser){
   await setDoc(doc(db,'users',auth.currentUser.uid),{state:cloudState(),updatedAt:serverTimestamp()});
  }
  await signOut(auth);
 }
 catch(error){reportFirebaseError('Não foi possível terminar sessão.',error)}
}
async function firebaseDeleteAccount(){
 const user=auth.currentUser,google=isGoogleOnly(user);
 const password=google?null:prompt('Confirma a tua palavra-passe para eliminar a conta.');
 if(!user||(!google&&!password)){toast('Eliminação cancelada');return}
 cloudReady=false;clearTimeout(cloudTimer);
 try{
  if(google)await reauthenticateWithPopup(user,googleProvider);
  else await reauthenticateWithCredential(user,EmailAuthProvider.credential(user.email,password));
  try{await deleteSocial(user.uid)}catch(error){console.error('Não foi possível apagar todos os dados sociais.',error)}
  await deleteDoc(doc(db,'users',user.uid));
  await deleteUser(user);
  try{localStorage.removeItem(dataKey(S.sessionUser.email))}catch(error){console.error('Não foi possível limpar os dados locais da conta.',error)}
  toast('Conta eliminada');
 }catch(error){
  cloudReady=!!auth.currentUser;
  reportFirebaseError('Não foi possível eliminar a conta.',error);
  if(cloudReady)scheduleCloudSave();
 }
}

/* ---------- social: nome de utilizador, amigos e feed ----------
 Firestore:
  usernames/{username}  -> { uid }                       (garante nomes únicos)
  profiles/{uid}        -> { username, name, updatedAt } (pesquisável por quem tem sessão)
  friendships/{a_b}     -> { users:[a,b], from, to, status:'pending'|'accepted', ... }
  posts/{id}            -> { uid, username, name, text, photo, audience:[uids], likes:[uids], createdAt }
 Cada post guarda a audiência (autor + amigos no momento da publicação); o feed é
 posts onde audience contém o meu uid. Os ids dos posts ordenam do mais recente para o mais antigo. */
const SOC={profile:null,needUser:false,links:[],posts:[],results:null,q:'',draft:'',photo:null,view:'feed',busy:false,ready:false,err:null};
const UNAME=/^[a-z0-9_.]{3,20}$/;
const meUid=()=>auth.currentUser&&auth.currentUser.uid;
const pairId=(a,b)=>[a,b].sort().join('_');
const postId=()=>String(9e15-Date.now()).padStart(16,'0')+Math.random().toString(36).slice(2,8);
const tsMs=v=>v&&typeof v.toMillis==='function'?v.toMillis():Date.now();
const other=l=>{const me=meUid();return l.from===me?{uid:l.to,username:l.toUser,name:l.toName}:{uid:l.from,username:l.fromUser,name:l.fromName}};
const socLinks=()=>{const me=meUid();return{acc:SOC.links.filter(l=>l.status==='accepted'),inc:SOC.links.filter(l=>l.status==='pending'&&l.to===me),out:SOC.links.filter(l=>l.status==='pending'&&l.from===me)}};
const pav=n=>`<span class="pav" aria-hidden="true">${esc((n||'?').trim().charAt(0).toUpperCase())}</span>`;
function resetSocial(){Object.assign(SOC,{profile:null,needUser:false,links:[],posts:[],results:null,q:'',draft:'',photo:null,view:'feed',busy:false,ready:false,err:null})}
async function loadProfile(user){
 resetSocial();
 try{const s=await getDoc(doc(db,'profiles',user.uid));if(s.exists())SOC.profile=s.data();else SOC.needUser=true}
 catch(error){SOC.err=error;console.error('Não foi possível carregar o perfil social.',error)}
}
async function claimUsername(raw,force){
 const u=String(raw||'').trim().toLowerCase().replace(/^@/,''),uid=meUid();
 if(!UNAME.test(u)){toast('Usa 3 a 20 caracteres: letras minúsculas, números, _ ou .');return false}
 if(!uid)return false;
 const old=SOC.profile&&SOC.profile.username;
 if(old===u&&!force)return true;
 try{
  const ref=doc(db,'usernames',u),snap=await getDoc(ref);
  if(snap.exists()&&snap.data().uid!==uid){toast('O nome @'+u+' já está em uso');return false}
  const name=String((S.sessionUser&&S.sessionUser.name)||u).slice(0,60),b=writeBatch(db);
  b.set(ref,{uid});
  b.set(doc(db,'profiles',uid),{username:u,name,updatedAt:serverTimestamp()});
  if(old&&old!==u)b.delete(doc(db,'usernames',old));
  await b.commit();
  SOC.profile={username:u,name};SOC.needUser=false;SOC.err=null;
  return true;
 }catch(error){reportFirebaseError('Não foi possível guardar o nome de utilizador.',error);return false}
}
async function loadSocial(){
 const uid=meUid();if(!uid||!SOC.profile||SOC.busy)return;
 SOC.busy=true;
 try{
  const ls=await getDocs(query(collection(db,'friendships'),where('users','array-contains',uid)));
  SOC.links=ls.docs.map(d=>Object.assign({id:d.id},d.data()));
  const ps=await getDocs(query(collection(db,'posts'),where('audience','array-contains',uid),limit(50)));
  SOC.posts=ps.docs.map(d=>Object.assign({id:d.id},d.data())).sort((a,b)=>a.id<b.id?-1:1);
  SOC.err=null;
 }catch(error){SOC.err=error;console.error('Não foi possível carregar o social.',error)}
 SOC.busy=false;SOC.ready=true;
 if(S.tab==='social'&&!S.m)render();else updateNav();
}
async function searchUsers(){
 const q=String(SOC.q||'').trim().toLowerCase().replace(/^@/,'');
 if(q.length<2){toast('Escreve pelo menos 2 letras do nome de utilizador');return}
 try{
  const r=await getDocs(query(collection(db,'profiles'),where('username','>=',q),where('username','<=',q+''),limit(10)));
  SOC.results=r.docs.filter(d=>d.id!==meUid()).map(d=>Object.assign({uid:d.id},d.data()));
 }catch(error){reportFirebaseError('Não foi possível pesquisar.',error);return}
 render();
}
async function addFriend(uid){
 const me=meUid(),p=(SOC.results||[]).find(x=>x.uid===uid);if(!me||!p)return;
 const id=pairId(me,uid),ex=SOC.links.find(l=>l.id===id);
 if(ex){if(ex.status==='pending'&&ex.to===me)return acceptFriend(id);toast(ex.status==='accepted'?'Já são amigos':'Pedido já enviado');return}
 try{
  await setDoc(doc(db,'friendships',id),{users:[me,uid].sort(),from:me,to:uid,status:'pending',fromUser:SOC.profile.username,fromName:SOC.profile.name,toUser:p.username,toName:p.name,createdAt:serverTimestamp()});
  toast('Pedido enviado a @'+p.username);
 }catch(error){reportFirebaseError('Não foi possível enviar o pedido (pode já existir um pedido desta pessoa).',error)}
 await loadSocial();
}
async function acceptFriend(id){
 try{await updateDoc(doc(db,'friendships',id),{status:'accepted',acceptedAt:serverTimestamp()});toast('Pedido aceite ✓')}
 catch(error){reportFirebaseError('Não foi possível aceitar o pedido.',error)}
 await loadSocial();
}
async function dropFriend(id,msg){
 try{await deleteDoc(doc(db,'friendships',id));toast(msg)}
 catch(error){reportFirebaseError('Não foi possível concluir a ação.',error)}
 await loadSocial();
}
async function publishPost(){
 const text=String(SOC.draft||'').trim(),photo=SOC.photo||'',me=meUid();
 if(!text&&!photo){toast('Escreve algo ou adiciona uma foto');return}
 if(!me||!SOC.profile)return;
 const friends=socLinks().acc.map(l=>other(l).uid);
 try{
  await setDoc(doc(db,'posts',postId()),{uid:me,username:SOC.profile.username,name:SOC.profile.name,text:text.slice(0,1000),photo,audience:[me].concat(friends).slice(0,100),likes:[],createdAt:serverTimestamp()});
  SOC.draft='';SOC.photo=null;toast('Publicado ✓');
 }catch(error){reportFirebaseError('Não foi possível publicar.',error);return}
 await loadSocial();
}
async function toggleLike(id){
 const p=SOC.posts.find(x=>x.id===id),me=meUid();if(!p||!me)return;
 const on=(p.likes||[]).includes(me);
 p.likes=on?p.likes.filter(x=>x!==me):(p.likes||[]).concat(me);render();
 try{await updateDoc(doc(db,'posts',id),{likes:on?arrayRemove(me):arrayUnion(me)})}
 catch(error){reportFirebaseError('Não foi possível registar o gosto.',error);await loadSocial()}
}
async function deletePost(id){
 try{await deleteDoc(doc(db,'posts',id));toast('Post apagado')}
 catch(error){reportFirebaseError('Não foi possível apagar o post.',error)}
 await loadSocial();
}
// Ao eliminar a conta: apaga posts, amizades, perfil e nome de utilizador desta pessoa.
async function deleteSocial(uid){
 const ps=await getDocs(query(collection(db,'posts'),where('audience','array-contains',uid)));
 for(const d of ps.docs)if(d.data().uid===uid)await deleteDoc(d.ref);
 const ls=await getDocs(query(collection(db,'friendships'),where('users','array-contains',uid)));
 for(const d of ls.docs)await deleteDoc(d.ref);
 const pr=await getDoc(doc(db,'profiles',uid));
 if(pr.exists()){const u=pr.data().username;await deleteDoc(pr.ref);if(u)await deleteDoc(doc(db,'usernames',u)).catch(()=>{})}
}
function usernameScreen(){
 const first=esc(((S.sessionUser&&S.sessionUser.name)||'').split(' ')[0]);
 const sug=esc(((S.sessionUser&&S.sessionUser.email)||'').split('@')[0].toLowerCase().replace(/[^a-z0-9_.]/g,'').slice(0,20));
 return `<div class="auth-shell"><div class="auth-art" aria-hidden="true"><svg class="deco a1" viewBox="0 0 100 100">${SVG.monstera}</svg><svg class="deco a2" viewBox="0 0 100 100">${SVG.philo}</svg><h2>Partilha o teu jardim com os teus amigos.</h2><p>O nome de utilizador é a forma como os teus amigos te encontram.</p></div><div class="auth-pane"><div class="auth-card">
 <div class="auth-brand"><div class="brand-mark">${ic('at')}</div><div><div class="lbl auth-kicker">Só falta um passo${first?', '+first:''}</div><div class="auth-title">Escolhe o teu nome de utilizador</div></div></div>
 <p class="auth-subtitle">3 a 20 caracteres: letras minúsculas, números, _ ou ponto. Podes mudá-lo depois no Perfil.</p>
 <form class="auth-form" id="username-form"><label class="field"><span>Nome de utilizador</span><span class="unf"><b>@</b><input id="un-input" type="text" maxlength="20" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="ex.: ${sug||'jardim.da.sofia'}" value="${sug}" required></span></label><button class="btn w auth-btn" type="submit" data-a="auth-username">${ic('ok')}Continuar</button></form>
 <div class="auth-foot"><span>Não és tu?</span><button class="inline-action" data-a="logout">Terminar sessão</button></div></div></div></div>`;
}
function social(){
 const me=meUid(),hd=hdr('Social')+`<div class="row sp"><h1>Social</h1><button class="ib" data-a="soc-refresh" aria-label="Atualizar">${ic('refresh')}</button></div>`;
 if(SOC.err&&!SOC.profile){const pd=SOC.err.code==='permission-denied';return hd+`<div class="card empty"><span class="circ warnc">${ic('info')}</span><b>${pd?'O social ainda não está ativo':'Não foi possível carregar o social'}</b><span>${pd?'As regras do Firestore para amigos e posts ainda não foram publicadas.':'Verifica a ligação à internet e tenta outra vez.'}</span><button class="btn sm" data-a="soc-retry">${ic('refresh')}Tentar de novo</button></div>`}
 if(!SOC.profile)return hd+`<div class="card empty"><span class="circ ct">${ic('users')}</span><b>A carregar…</b></div>`;
 if(!SOC.ready&&!SOC.busy)setTimeout(loadSocial);
 const {acc,inc,out}=socLinks();
 const tabs=`<div class="seg soc-tabs"><button data-a="soc-view" data-v="feed" aria-pressed="${SOC.view==='feed'}">Feed</button><button data-a="soc-view" data-v="amigos" aria-pressed="${SOC.view==='amigos'}">Amigos${inc.length?` <i class="sbdg">${inc.length}</i>`:''}</button></div>`;
 const err=SOC.err?`<div class="card empty"><span class="circ warnc">${ic('info')}</span><b>Não foi possível atualizar</b><span>${SOC.err.code==='permission-denied'?'As regras do Firestore para amigos e posts ainda não foram publicadas.':'Verifica a ligação e tenta outra vez.'}</span></div>`:'';
 const loading=!SOC.ready?`<div class="card empty"><span class="circ ct">${ic('refresh')}</span><b>A carregar…</b></div>`:'';
 if(SOC.view==='amigos'){
  const st=uid=>{const l=SOC.links.find(x=>x.id===pairId(me,uid));if(!l)return`<button class="btn sm" data-a="soc-add" data-id="${uid}">${ic('plus')}Adicionar</button>`;if(l.status==='accepted')return`<span class="chip">${ic('ok')}Amigos</span>`;return l.to===me?`<button class="btn sm" data-a="soc-accept" data-id="${l.id}">Aceitar</button>`:`<span class="chip">${ic('clock')}Pedido enviado</span>`};
  const person=(p,act)=>`<div class="it">${pav(p.name)}<span class="grow"><div class="name">${esc(p.name)}</div><div class="sub sm">@${esc(p.username)}</div></span>${act}</div>`;
  const res=SOC.results==null?'':`<div class="card list">${SOC.results.map(p=>person(p,st(p.uid))).join('')||`<div class="empty">Ninguém encontrado com @${esc(SOC.q.replace(/^@/,''))}…</div>`}</div>`;
  return hd+tabs+err+`<div class="cols soc-cols"><div>
  <div class="sec"><h2>Adicionar amigos</h2></div>
  <form class="soc-search" id="soc-search"><span class="search">${ic('search')}<input id="soc-q" type="search" value="${esc(SOC.q)}" placeholder="Procurar por nome de utilizador…" autocapitalize="none" spellcheck="false" autocomplete="off"></span><button class="btn" type="submit" data-a="soc-search">Procurar</button></form>
  ${res}
  ${inc.length?`<div class="sec"><h2>Pedidos recebidos</h2><span class="tag">${inc.length}</span></div><div class="card list">${inc.map(l=>person(other(l),`<div class="row" style="gap:6px"><button class="btn sm" data-a="soc-accept" data-id="${l.id}">Aceitar</button><button class="btn ghost sm" data-a="soc-decline" data-id="${l.id}">Recusar</button></div>`)).join('')}</div>`:''}
  ${out.length?`<div class="sec"><h2>Pedidos enviados</h2></div><div class="card list">${out.map(l=>person(other(l),`<button class="btn ghost sm" data-a="soc-cancel" data-id="${l.id}">Cancelar</button>`)).join('')}</div>`:''}
  </div><div>
  <div class="sec"><h2>Os teus amigos</h2><span class="tag">${acc.length}</span></div>
  ${loading||`<div class="card list">${acc.map(l=>person(other(l),`<button class="ib sm-ib" data-a="soc-unfriend" data-id="${l.id}" aria-label="Remover amigo">${ic('x')}</button>`)).join('')||`<div class="empty"><span class="circ ct">${ic('users')}</span><b>Ainda sem amigos</b><span>Procura o nome de utilizador de alguém para enviares um pedido.</span></div>`}</div>`}
  <p class="sub sm" style="margin-top:8px">O teu nome de utilizador é <b>@${esc(SOC.profile.username)}</b>. Partilha-o para te encontrarem.</p>
  </div></div>`;
 }
 const photoOk=s=>/^data:image\/(jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(s||'');
 const post=p=>{const mine=p.uid===me,liked=(p.likes||[]).includes(me),n=(p.likes||[]).length;
  return `<article class="card post"><div class="row">${pav(p.name)}<span class="grow"><b>${esc(p.name)}</b><div class="sub sm">@${esc(p.username)} · ${ago(tsMs(p.createdAt))}</div></span>${mine?`<button class="ib sm-ib" data-a="soc-delpost" data-id="${esc(p.id)}" aria-label="Apagar post">${ic('trash')}</button>`:''}</div>
  ${p.text?`<p class="ptx">${esc(p.text)}</p>`:''}${photoOk(p.photo)?`<img class="pimg" src="${p.photo}" alt="Foto de ${esc(p.name)}" loading="lazy">`:''}
  <div class="pact"><button class="lk${liked?' on':''}" data-a="soc-like" data-id="${esc(p.id)}" aria-pressed="${liked}" aria-label="Gosto">${ic('heart')}<span>${n||''}</span></button></div></article>`};
 const comp=`<div class="card composer"><div class="row" style="align-items:flex-start">${pav(SOC.profile.name)}<textarea id="soc-draft" maxlength="1000" rows="3" placeholder="Partilha algo sobre as tuas plantas…">${esc(SOC.draft)}</textarea></div>
  ${SOC.photo?`<div class="cph"><img src="${SOC.photo}" alt="Pré-visualização"><button class="ib sm-ib" data-a="soc-nophoto" aria-label="Remover foto">${ic('x')}</button></div>`:''}
  <div class="row sp" style="margin-top:12px"><button class="btn ghost sm" data-a="soc-photo">${ic('img')}Foto</button><span class="sub sm grow" style="text-align:right">${acc.length?'Visível para ti e para '+acc.length+(acc.length===1?' amigo':' amigos'):'Só tu vês, até adicionares amigos'}</span><button class="btn sm" data-a="soc-post">${ic('send')}Publicar</button></div></div>`;
 return hd+tabs+err+`<div class="feed">${comp}${loading||SOC.posts.map(post).join('')||`<div class="card empty"><span class="circ ct">${ic('leaf')}</span><b>O feed está vazio</b><span>${acc.length?'Ainda ninguém publicou. Sê o primeiro!':'Adiciona amigos no separador Amigos para veres as publicações deles.'}</span></div>`}</div>`;
}

/* ---------- calendário de rega ---------- */
// Dias de rega de um mês: regas feitas (histórico) e regas previstas (última rega + frequência).
function waterDays(y,m){
 const t=todayS(),first=iso(new Date(y,m,1)),last=iso(new Date(y,m+1,0)),map={};
 const put=(d,p,k)=>{if(d<first||d>last)return;(map[d]=map[d]||[]).push({p,k})};
 S.plants.forEach(p=>{
  const done=new Set(p.h.filter(x=>x.k==='water').map(x=>iso(new Date(x.ts))));
  done.forEach(d=>put(d,p,'done'));
  const next=addD(p.last,p.freq);
  if(next<t)put(next,p,'late');
  let d=next<t?t:next;
  if(d===t&&done.has(t))d=addD(t,p.freq);
  for(;d<=last;d=addD(d,p.freq))put(d,p,d===t?'today':'plan');
 });
 return map;
}
function calendar(){
 refresh();
 const now=new Date(),off=+S.calM||0,base=new Date(now.getFullYear(),now.getMonth()+off,1),y=base.getFullYear(),m=base.getMonth();
 const t=todayS(),map=waterDays(y,m),dim=new Date(y,m+1,0).getDate(),lead=(base.getDay()+6)%7;
 const sel=S.calD&&S.calD.slice(0,7)===iso(base).slice(0,7)?S.calD:(off===0?t:iso(base));
 const mt=base.toLocaleDateString('pt-PT',{month:'long',year:'numeric'}),title=mt.charAt(0).toUpperCase()+mt.slice(1);
 const total=Object.keys(map).filter(d=>map[d].some(x=>x.k!=='done')&&d>=t).length;
 const cells=[];
 for(let i=0;i<lead;i++)cells.push('<span class="cd pad"></span>');
 for(let n=1;n<=dim;n++){
  const d=iso(new Date(y,m,n)),L=map[d]||[],k=L.some(x=>x.k==='late')?'late':L.some(x=>x.k==='today')?'today':L.some(x=>x.k==='plan')?'plan':L.length?'done':'';
  const lbl=n+' de '+base.toLocaleDateString('pt-PT',{month:'long'})+(L.length?': '+L.length+(L.length===1?' rega':' regas'):'');
  cells.push(`<button class="cd ${k}${d===t?' now':''}" data-a="cal-day" data-v="${d}" aria-pressed="${d===sel}" aria-label="${lbl}"><b>${n}</b>${L.length?`<i>${ic('drop')}${L.length>1?L.length:''}</i>`:''}</button>`);
 }
 const SL=map[sel]||[],sd=new Date(sel+'T12:00:00').toLocaleDateString('pt-PT',{weekday:'long',day:'numeric',month:'long'});
 const tagOf=x=>x.k==='done'?`<span class="chip">${ic('ok')}Regada</span>`:x.k==='late'?'<span class="tag late">Atrasada</span>':x.k==='today'?`<button class="btn water sm" data-a="water" data-id="${x.p.id}">${ic('drop')}Regar</button>`:'<span class="tag">Prevista</span>';
 return hdr('Calendário')+`<h1>Calendário de rega</h1><p class="sub">${S.plants.length?total+(total===1?' dia com rega':' dias com rega')+' por fazer neste mês.':'Adiciona plantas para veres aqui os dias de rega.'}</p>
 <div class="cols cal-cols"><div class="card cal">
  <div class="row sp cal-h"><button class="ib sm-ib" data-a="cal-m" data-v="-1" aria-label="Mês anterior">${ic('cl')}</button><h2>${title}</h2><button class="ib sm-ib" data-a="cal-m" data-v="1" aria-label="Mês seguinte">${ic('cr')}</button></div>
  <div class="cal-g cal-w">${['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'].map(w=>`<span>${w}</span>`).join('')}</div>
  <div class="cal-g">${cells.join('')}</div>
  <div class="cal-k"><span><i class="k plan"></i>Prevista</span><span><i class="k today"></i>Hoje</span><span><i class="k late"></i>Atrasada</span><span><i class="k done"></i>Regada</span>${off?`<button class="inline-action" data-a="cal-m" data-v="0">Voltar a hoje</button>`:''}</div>
 </div><div>
  <div class="sec" style="margin-top:0"><h2>${sd.charAt(0).toUpperCase()+sd.slice(1)}</h2>${SL.length?`<span class="tag">${SL.length} planta${SL.length===1?'':'s'}</span>`:''}</div>
  <div class="card list">${SL.map(x=>`<div class="it"><button class="row grow" data-a="open" data-id="${x.p.id}" data-tab="rega" style="gap:14px">${ph(x.p,'thumb')}<span class="grow"><div class="name">${esc(x.p.n)}</div><div class="sub sm">${esc(shName(x.p))} · ${mlTxt(x.p)}</div></span></button>${tagOf(x)}</div>`).join('')||`<div class="empty"><span class="circ ct">${ic('cal')}</span><b>Sem regas neste dia</b></div>`}</div>
 </div></div>`;
}

/* ---------- navegação e arranque ---------- */
const V={home,armario:cab,plantas:plants,calendario:calendar,social,perfil};
const N=[['home','home','Início'],['armario','box','Armário'],['plantas','plant','Plantas'],['calendario','cal','Calendário'],['social','users','Social'],['perfil','user','Perfil']];
function confetti(){const w=document.createElement('div');w.className='confetti';const c=['#2e6b4b','#7fd9a4','#f4c95d','#6cb7ff','#ff9f80'];w.innerHTML=Array.from({length:40},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%5]};animation-delay:${(Math.random()*.4).toFixed(2)}s;--x:${Math.round((Math.random()-.5)*180)}px;--r:${Math.round(Math.random()*720)}deg"></i>`).join('');document.body.appendChild(w);setTimeout(()=>w.remove(),2500)}
function ripple(b,e){if(!b.appendChild||!b.getBoundingClientRect||e.clientX==null)return;const r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='rip';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),600)}
function countUp(){if(!document.querySelectorAll||typeof requestAnimationFrame==='undefined')return;document.querySelectorAll('.cnt').forEach(el=>{const n=+el.dataset.n;if(!n)return;const t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/800);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)})}
function buildNav(){$('#nav').innerHTML=`<div class="nbrand">${ic('plant')}<span>FloraCabinet</span></div><div class="nlist"><i class="nind"></i>${N.map(n=>`<button data-a="tab" data-v="${n[0]}">${ic(n[1])}<span>${n[2]}</span></button>`).join('')}</div><button class="nuser" data-a="tab" data-v="perfil"><span class="av"></span><span class="nu"><b></b><small></small></span></button>`}
function updateNav(){
 const nav=$('#nav');if(!nav||!nav.querySelector)return;let act=null;
 nav.querySelectorAll('.nlist>button').forEach(b=>{if(b.dataset.v===S.tab){b.setAttribute('aria-current','page');act=b}else b.removeAttribute('aria-current')});
 const sb=nav.querySelector('.nlist>button[data-v="social"]'),req=S.loggedIn?socLinks().inc.length:0;
 if(sb){let bd=sb.querySelector('.bdg');if(req){if(!bd){bd=document.createElement('i');bd.className='bdg';sb.appendChild(bd)}bd.textContent=req}else if(bd)bd.remove()}
 const ind=nav.querySelector('.nind');if(act&&ind&&act.offsetWidth)ind.style.cssText=`width:${act.offsetWidth}px;height:${act.offsetHeight}px;transform:translate(${act.offsetLeft}px,${act.offsetTop}px)`;
 const u=S.sessionUser||{},av=nav.querySelector('.nuser .av'),nm=nav.querySelector('.nu b'),em=nav.querySelector('.nu small');
 if(av)av.innerHTML=S.avatar?`<img src="${S.avatar}" alt="">`:ini();if(nm)nm.textContent=u.name||'';if(em)em.textContent=u.email||'';
}
function render(){
 applyTheme();const app=$('#app'),en=_enter;app.className=en?'enter':'';document.body.classList.toggle('authed',!!S.loggedIn);
 if(!S.loggedIn){app.innerHTML=authScreen();_enter=false;save();return}
 if(SOC.needUser){document.body.classList.remove('authed');app.innerHTML=usernameScreen();_enter=false;save();return}
 refresh();app.innerHTML=(V[S.tab]||home)()+modalHTML();S.pop=false;S.swap=false;updateNav();wikiImgs();if(en)countUp();_enter=false;save();
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,v=b.dataset.v,id=b.dataset.id,pid=b.dataset.pid;
 if(a.startsWith('auth-'))e.preventDefault();
 const rb=e.target.closest('.btn,#nav button');if(rb)ripple(rb,e);
 if(a==='undo'){const f=_undo;_undo=null;$('#toast').classList.remove('on');if(f)f();render();return}
 if(a==='eye'){const i=document.getElementById(b.dataset.t),show=i.type==='password';i.type=show?'text':'password';b.innerHTML=ic(show?'eyeoff':'eye');b.setAttribute('aria-label',show?'Esconder palavra-passe':'Mostrar palavra-passe');return}
 if(a==='theme-cycle'){S.theme=dark()?'light':'dark';render();return}
 if(a==='auth-mode'){S.authView=v;_enter=true;render();return}
 if(a==='auth-login'){firebaseLogin();return}
 if(a==='auth-signup'){firebaseSignup();return}
 if(a==='auth-google'){firebaseGoogle();return}
 if(a==='auth-username'){const i=$('#un-input');b.disabled=true;claimUsername(i&&i.value).then(ok=>{b.disabled=false;if(ok){toast('Olá, @'+SOC.profile.username+'!');S.tab='home';_enter=true;render()}});return}
 if(a==='auth-recover'){firebaseRecover();return}
 if(a==='logout'){firebaseLogout();return}
 if(!S.loggedIn)return;
 if(a==='tab'){S.tab=v;S.plant=null;S.m=null;_enter=true;scrollTo(0,0);if(v==='social'&&SOC.profile)loadSocial()}
 else if(a==='soc-view'){SOC.view=v;_enter=true}
 else if(a==='soc-refresh'||a==='soc-retry'){if(a==='soc-retry'&&!SOC.profile&&auth.currentUser){loadProfile(auth.currentUser).then(()=>{render();loadSocial()});return}loadSocial();return}
 else if(a==='soc-search'){e.preventDefault();const q=$('#soc-q');SOC.q=q?q.value:'';searchUsers();return}
 else if(a==='soc-add'){b.disabled=true;addFriend(id);return}
 else if(a==='soc-accept'){b.disabled=true;acceptFriend(id);return}
 else if(a==='soc-decline'){b.disabled=true;dropFriend(id,'Pedido recusado');return}
 else if(a==='soc-cancel'){b.disabled=true;dropFriend(id,'Pedido cancelado');return}
 else if(a==='soc-unfriend'){const l=SOC.links.find(x=>x.id===id);S.m={k:'dlg',title:'Remover amigo',msg:'Remover @'+(l?other(l).username:'')+' dos teus amigos? Deixam de ver as publicações novas um do outro.',ok:'Remover',act:'unfriend',arg:id}}
 else if(a==='soc-photo'){window._for='post';$('#file').click();return}
 else if(a==='soc-nophoto')SOC.photo=null;
 else if(a==='soc-post'){b.disabled=true;publishPost().finally(()=>{b.disabled=false});return}
 else if(a==='soc-like'){toggleLike(id);return}
 else if(a==='soc-delpost')S.m={k:'dlg',title:'Apagar post',msg:'Apagar esta publicação? Esta ação não pode ser desfeita.',ok:'Apagar',act:'del-post',arg:id};
 else if(a==='water')waterPlants([pl(id)],b);
 else if(a==='water-all'){const L=S.plants.filter(p=>p.days<=0);if(L.length)waterPlants(L,b);else toast('Todas as plantas estão em dia ✓')}
 else if(a==='open'){S.tab='plantas';S.plant=+id;S.ptab=b.dataset.tab||'resumo';S.hf='all';S.m=null;_enter=true;scrollTo(0,0)}
 else if(a==='back'){S.plant=null;_enter=true}
 else if(a==='cal-m'){S.calM=+v===0?0:(+S.calM||0)+(+v);S.calD=null}
 else if(a==='cal-day'){S.calD=v}
 else if(a==='ptab'){S.ptab=v;S.swap=true}
 else if(a==='hf')S.hf=v;
 else if(a==='fav'){const p=pl(id);p.fav=!p.fav;S.pop=p.fav}
 else if(a==='filter'){S.tab='plantas';S.plant=null;S.f=v;S.q='';_enter=true;scrollTo(0,0)}
 else if(a==='fil')S.f=v;
 else if(a==='clear'){S.f='all';S.q=''}
 else if(a==='bell')S.m={k:'alerts'};
 else if(a==='mx')S.m=null;
 else if(a==='dlg-ok')runDlg();
 else if(a==='plant-new'){if(!S.shelves.length){toast('Cria primeiro um espaço para as plantas');S.m={k:'shelf'}}else S.m={k:'plant',shelf:b.dataset.shelf||'',sp:'monstera'}}
 else if(a==='plant-edit')S.m={k:'plant',id,sp:(pl(id)||{}).sp};
 else if(a==='plant-save'){if(!savePlant(id))return}
 else if(a==='plant-del'){const p=pl(id);S.m={k:'dlg',title:'Apagar planta',msg:'Apagar «'+p.n+'» e todo o seu histórico? Esta ação não pode ser desfeita.',ok:'Apagar',act:'del-plant',arg:id}}
 else if(a==='shelf-new')S.m={k:'shelf'};
 else if(a==='shelf-edit')S.m={k:'shelf',id};
 else if(a==='shelf-save'){if(!saveShelf(id))return}
 else if(a==='shelf-del'){const s=S.shelves.find(x=>x.id===id),n=S.plants.filter(p=>p.shelf===id).length;if(n){toast('Move ou apaga primeiro as '+n+' planta'+(n>1?'s':'')+' deste espaço');return}S.m={k:'dlg',title:'Apagar espaço',msg:'Apagar o espaço «'+s.n+'»?',ok:'Apagar',act:'del-shelf',arg:id}}
 else if(a==='log-open')S.m={k:'log',pid:+pid,t:b.dataset.t||'water'};
 else if(a==='pick'){S.m.t=v;document.querySelectorAll('.tl').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.v===v)));return}
 else if(a==='log-save'){if(!saveLog(id))return}
 else if(a==='read-edit')S.m={k:'read',pid:+id};
 else if(a==='read-save'){if(!saveRead(id))return}
 else if(a==='hdel')S.m={k:'dlg',title:'Apagar registo',msg:'Apagar este registo do histórico?',ok:'Apagar',act:'del-hist',arg:pid+'|'+id};
 else if(a==='task-done'){const p=pl(pid),x=p&&p.tasks.find(y=>y.id===id);if(x){x.done=true;addH(p,'note','Tarefa concluída',x.t);toast('Tarefa concluída ✓')}}
 else if(a==='ai-diag'){const u=S.photos[+id];aiReset(typeof u==='string'&&u.startsWith('data:image/')?u:null);S.m={k:'ai',mode:'diag',pid:+id}}
 else if(a==='ai-ident'){aiReset(null);S.m={k:'ai',mode:'ident',shelf:(S.m&&S.m.shelf)||''}}
 else if(a==='ai-pick'){if(AIX.busy)return;window._for='ai';$(b.dataset.src==='cam'?'#cam':'#file').click();return}
 else if(a==='ai-run'){aiRun();return}
 else if(a==='ai-use'){const r=AIX.res||{},k=v in SP?v:'outra';S.m={k:'plant',shelf:(S.m&&S.m.shelf)||'',sp:k,ai:{n:(b.dataset.n||r.nome_comum||SP[k].n).slice(0,40),sci:b.dataset.n?'':(r.nome_cientifico||''),photo:AIX.photo,freq:clampN(r.rega_dias,1,90,7),ml:clampN(r.rega_ml,0,2000,150),tip:b.dataset.n?'':(r.dica||'')}}}
 else if(a==='ai-save'){const p=S.m&&pl(S.m.pid),r=AIX.res;if(!p||!r||AIX.saved)return;const st=(AIST[r.estado]||AIST.atencao)[0],cu=(r.cuidados||[]).filter(Boolean);addH(p,'note','Diagnóstico IA: '+st,(r.resumo||'')+(cu.length?' Cuidados: '+cu.join('; ')+'.':''));AIX.saved=true;toast('Diagnóstico guardado no histórico ✓')}
 else if(a==='ai-tasks'){const p=S.m&&pl(S.m.pid),r=AIX.res;if(!p||!r||AIX.tasked)return;const cu=(r.cuidados||[]).filter(Boolean).slice(0,5);p.tasks=(p.tasks||[]).concat(cu.map((t,i)=>({id:'t'+Date.now()+i,t:String(t).slice(0,140),done:false})));AIX.tasked=true;toast(cu.length+(cu.length===1?' tarefa criada':' tarefas criadas')+' ✓')}
 else if(a==='photo'){window._for=b.dataset.for;$(b.dataset.src==='cam'?'#cam':'#file').click();return}
 else if(a==='avatar'){window._for='avatar';$('#file').click();return}
 else if(a==='theme')S.theme=v;
 else if(a==='remind'){S.remind=!S.remind;if(S.remind&&'Notification' in window){if(Notification.permission==='default')Notification.requestPermission().then(r=>{toast(r==='granted'?'Notificações do browser ativadas':'Sem permissão do browser: os alertas ficam só na app');notifyDue()});else if(Notification.permission==='denied')toast('Notificações bloqueadas no browser: os alertas ficam só na app')}}
 else if(a==='tips')S.tips=!S.tips;
 else if(a==='save-profile'){firebaseSaveProfile();return}
 else if(a==='save-pw'){firebaseSavePw();return}
 else if(a==='export-json'){exportJSON();return}
 else if(a==='export-csv'){exportCSV();return}
 else if(a==='export-hist'){exportHist();return}
 else if(a==='import-pick'){impEl.click();return}
 else if(a==='delete-acc')S.m={k:'dlg',title:'Eliminar conta',msg:'Eliminar a conta Firebase e os dados sincronizados? Exporta um backup antes, se precisares.',ok:'Eliminar',act:'del-acc'};
 render();
});
document.addEventListener('submit',e=>{const f=e.target;if(!f||!f.matches('.auth-form,#soc-search'))return;e.preventDefault();const b=f.querySelector('button[data-a]');if(b)b.click()});

function takeFile(e){
 const f=e.target.files[0];if(!f)return;const to=window._for,fr=new FileReader();
 fr.onload=()=>{shrink(fr.result,to==='avatar'?256:900,u=>{
  if(to==='post'){if(u.length>780000){toast('A foto é demasiado grande. Experimenta outra.');return}SOC.photo=u;render();return}
  if(to==='ai'){if(!S.m||S.m.k!=='ai')return;AIX.photo=u;AIX.res=null;AIX.err='';aiRun();return}
  if(to==='avatar'){S.avatar=u;toast('Foto de perfil atualizada')}
  else{S.photos[+to]=u;toast('Foto guardada')}
  render()})};
 fr.readAsDataURL(f);e.target.value='';
}
$('#file').addEventListener('change',takeFile);
$('#cam').addEventListener('change',takeFile);
document.addEventListener('input',e=>{if(e.target.id==='f-q'){const s=$('#f-sp'),keep=s.value||(S.m&&S.m.sp)||'';s.innerHTML=spOpts(e.target.value,keep);if(!s.value&&s.options.length&&!s.options[0].disabled){s.selectedIndex=0;s.dispatchEvent(new Event('change',{bubbles:true}))}}
 if(e.target.id==='soc-draft')SOC.draft=e.target.value;
 if(e.target.id==='soc-q')SOC.q=e.target.value;
 if(e.target.id==='psearch'){S.q=e.target.value;const g=$('#pgrid');if(g){g.innerHTML=gridHTML();wikiImgs()}const c=$('#pcount');if(c)c.textContent=filt().length+' de '+S.plants.length+' plantas'}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='f-sp'&&S.m&&S.m.k==='plant'){S.m.sp=t.value}
 if(t.id==='f-sp'&&S.m&&S.m.k==='plant'&&!S.m.id){const sp=SP[t.value],n=$('#f-n');if(n&&(!n.value.trim()||Object.values(SP).some(x=>x.n===n.value)))n.value=sp.n;$('#f-ml').value=sp.ml;$('#f-fr').value=sp.freq}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.m){S.m=null;render()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){render();notifyDue()}});
window.addEventListener('resize',updateNav);
window.addEventListener('load',updateNav);
setInterval(notifyDue,30*60*1000);
buildNav();
window.__fcReady=true;
onAuthStateChanged(auth,user=>{
 if(user){
  firebaseStartSession(user).catch(error=>reportFirebaseError('Não foi possível iniciar a sessão.',error));
  return;
 }
 cloudReady=false;clearTimeout(cloudTimer);resetSocial();
 S.loggedIn=false;S.sessionUser=null;S.authView='login';S.m=null;_enter=true;
 render();
},error=>reportFirebaseError('Não foi possível verificar a sessão Firebase.',error));
