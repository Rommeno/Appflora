// Diagnóstico e identificação de plantas com o Gemini (Firebase AI Logic, Gemini Developer API).
// O SDK é carregado só quando a funcionalidade é usada, para não atrasar a abertura da app.
import { app } from './firebase.js';

// Modelos a tentar por ordem: se um deixar de existir ou estiver sobrecarregado, passa ao seguinte.
const MODELS = ['gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-flash-latest'];
const TIMEOUT_MS = 60000;
let _sdk = null, _ai = null, _model = null;

async function sdk() {
  if (!_sdk) {
    _sdk = await import('firebase/ai');
    _ai = _sdk.getAI(app, { backend: new _sdk.GoogleAIBackend() });
  }
  return _sdk;
}

const blob = dataUrl => {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl || '');
  if (!m) throw Object.assign(new Error('Foto inválida'), { code: 'ai/bad-image' });
  return { inlineData: { mimeType: m[1], data: m[2] } };
};

// Erros em que vale a pena tentar outro modelo: modelo inexistente/retirado, sobrecarga ou demora.
const tryNext = e => {
  const s = String(e && (e.message || e));
  if (/config not found|app.?check|PERMISSION_DENIED|\[403/i.test(s)) return false;
  return /\[404|is not found|is not supported|no longer available|deprecated|overloaded|UNAVAILABLE|\[503|\[500|\[429|timeout/i.test(s);
};
const withTimeout = p => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('timeout')), TIMEOUT_MS))]);

async function ask(prompt, dataUrl, schemaFor) {
  const S = await sdk();
  const schema = schemaFor(S.Schema);
  const list = _model ? [_model].concat(MODELS.filter(m => m !== _model)) : MODELS;
  let last;
  for (const name of list) {
    try {
      const model = S.getGenerativeModel(_ai, {
        model: name,
        generationConfig: { responseMimeType: 'application/json', responseSchema: schema, temperature: 0.2 },
      });
      const r = await withTimeout(model.generateContent([prompt, blob(dataUrl)]));
      _model = name;
      return JSON.parse(r.response.text());
    } catch (e) {
      last = e;
      if (!tryNext(e)) break;
    }
  }
  throw last;
}

export function aiErrorText(e) {
  const s = String((e && (e.code || '')) + ' ' + (e && e.message || ''));
  if (/bad-image/.test(s)) return 'Não consegui ler a foto. Experimenta outra.';
  if (/app.?check/i.test(s)) return 'O pedido foi bloqueado pelo App Check do Firebase.';
  if (/overloaded|UNAVAILABLE|\[503/i.test(s)) return 'O Gemini está sobrecarregado neste momento. Tenta daqui a pouco.';
  if (/quota|\[429|RESOURCE_EXHAUSTED/i.test(s)) return 'Limite de pedidos à IA atingido. Tenta daqui a um minuto.';
  if (/timeout/i.test(s)) return 'A IA demorou demasiado a responder. Tenta novamente.';
  if (/config not found|api-not-enabled|has not been used|PERMISSION_DENIED|\[403/i.test(s)) return 'A IA ainda não está ativada no projeto Firebase (AI Logic).';
  if (/network|fetch|Failed to fetch|offline/i.test(s) || !navigator.onLine) return 'Sem ligação à internet.';
  if (/SAFETY|blocked/i.test(s)) return 'A IA recusou analisar esta foto. Experimenta outra.';
  return 'A análise falhou. Tenta novamente.';
}

/** Analisa o estado de uma planta a partir de uma foto. */
export function diagnosePlant(dataUrl, ctx) {
  const prompt = `És um especialista em plantas de interior. Analisa a foto e faz um diagnóstico do estado desta planta.
Contexto dado pelo utilizador (pode estar errado): espécie registada "${ctx.especie}", nome "${ctx.nome}", rega a cada ${ctx.freq} dias com ${ctx.ml} ml, última rega há ${ctx.diasDesdeRega} dias${ctx.notas ? `, notas: "${ctx.notas}"` : ''}.
Observa folhas (cor, manchas, pontas secas, amarelecimento, queda), caules, substrato visível e pragas (cochonilha, ácaros, mosca-do-substrato, tripes).
Escreve tudo em português de Portugal, de forma curta e prática. Não inventes problemas que não se vejam: se a planta parece saudável, diz isso.
Se a foto não mostrar uma planta, usa estado "sem_planta".`;
  return ask(prompt, dataUrl, Schema => Schema.object({
    properties: {
      estado: Schema.enumString({ enum: ['saudavel', 'atencao', 'critico', 'sem_planta'], description: 'Estado geral' }),
      resumo: Schema.string({ description: 'Uma ou duas frases sobre o estado da planta' }),
      planta_vista: Schema.string({ description: 'Que planta parece ser, nome comum' }),
      problemas: Schema.array({
        items: Schema.object({
          properties: {
            nome: Schema.string({ description: 'Problema observado' }),
            causa: Schema.string({ description: 'Causa provável' }),
            gravidade: Schema.enumString({ enum: ['baixa', 'media', 'alta'] }),
          },
        }),
      }),
      cuidados: Schema.array({ items: Schema.string({ description: 'Ação concreta a fazer' }) }),
      rega: Schema.string({ description: 'Recomendação de rega para esta planta agora' }),
      confianca: Schema.number({ description: 'Confiança do diagnóstico, 0 a 1' }),
    },
  }));
}

/** Identifica a espécie numa foto e liga-a, se possível, a uma ficha do catálogo. */
export function identifyPlant(dataUrl, catalog) {
  const keys = catalog.map(c => c.k);
  const prompt = `És um botânico. Identifica a planta da foto.
Escolhe em "chave" a ficha do catálogo que melhor corresponde à espécie (ou "outra" se nenhuma corresponder):
${catalog.map(c => `${c.k}: ${c.n}`).join('\n')}
Responde em português de Portugal. Se a foto não mostrar uma planta, e_planta = false.`;
  return ask(prompt, dataUrl, Schema => Schema.object({
    properties: {
      e_planta: Schema.boolean(),
      nome_comum: Schema.string({ description: 'Nome comum em português' }),
      nome_cientifico: Schema.string(),
      chave: Schema.enumString({ enum: keys, description: 'Ficha do catálogo' }),
      confianca: Schema.number({ description: 'Confiança da identificação, 0 a 1' }),
      alternativas: Schema.array({
        maxItems: 3,
        items: Schema.object({ properties: { nome: Schema.string(), chave: Schema.enumString({ enum: keys }) } }),
      }),
      rega_dias: Schema.integer({ description: 'Intervalo típico entre regas, em dias, em interior' }),
      rega_ml: Schema.integer({ description: 'Água típica por rega num vaso médio, em ml' }),
      dica: Schema.string({ description: 'Uma dica curta de cuidados' }),
    },
  }));
}
