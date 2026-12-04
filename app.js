/* English Academy — application logic */
{
const C = window.CURRICULUM;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const pad = n => String(n).padStart(2, '0');
const dstr = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => dstr(new Date());
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dstr(d); };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12h-2z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>',
  dict: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h7v16H4zM13 4h7v16h-7z"/><path d="M7 8h1M16 8h1"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  levels: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 20h4v-5H3zM10 20h4V9h-4zM17 20h4V4h-4z"/></svg>',
  test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
  today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
};
const LV_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const STAGES = [
  { k: 'review', ar: 'مراجعة الدرس السابق', min: 3, b: 'الاختبارات والمراجعة' },
  { k: 'warm', ar: 'التهيئة للدرس الجديد', min: 1, b: 'القواعد' },
  { k: 'ready', ar: 'التأكد من الجاهزية', min: 1, b: 'القواعد' },
  { k: 'grammar', ar: 'شرح القواعد وتمارينها', min: 6, b: 'القواعد' },
  { k: 'vocab', ar: 'المفردات والمراجعة المتباعدة', min: 7, b: 'المفردات' },
  { k: 'lsp', ar: 'الاستماع والتحدث والنطق', min: 10, b: 'الاستماع والتحدث والنطق' },
  { k: 'quiz', ar: 'اختبار الدرس والتقييم', min: 2, b: 'الاختبارات والمراجعة' }
];
const SKILLS = { grammar: 'القواعد', vocabulary: 'المفردات والترجمة', listening: 'الاستماع', speaking: 'التحدث (تعرّف الكلمات)', reading: 'القراءة', writing: 'الكتابة' };
const skillOf = it => ({ mc: 'grammar', fill: 'grammar', order: 'grammar', fix: 'grammar', tr: 'vocabulary', tre: 'vocabulary', vmc: 'vocabulary', vtype: 'vocabulary', listen: 'listening', dict: 'listening', speak: 'speaking', rq: 'reading' }[it.t] || 'grammar');

/* ───────────────────────── state & storage ───────────────────────── */
const blank = () => ({ v: 1, upd: 0, name: '', les: {}, unit: {}, level: {}, tests: [], vocab: {}, mis: [], skill: {}, rev: {}, days: {}, ses: null, set: { voice: '', rate: 0.9, rateMode: 'auto', auto: true, engine: 'auto', azVoice: '', clVoice: 'airy', elVoice: '', fallback: 'device', fbVoice: true }, spk: [] });
let S = blank();
let AI = {};      // generated lessons by id
let CHAT = [];    // teacher chat history
const cap = { db: null, user: null, tts: null, dict: null, sample: null, uid: null, cloud: false, ready: false };
const LS = { get(k) { try { return JSON.parse(localStorage.getItem('ea_' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('ea_' + k, JSON.stringify(v)); } catch (e) { } } };
const useCap = n => { try { return (typeof claude !== 'undefined' && claude && typeof claude.use === 'function') ? Promise.resolve(claude.use(n)).catch(() => null) : Promise.resolve(null); } catch (e) { return Promise.resolve(null); } };
const writers = {};
function docRef(name) { return cap.db && cap.uid ? cap.db.doc('data/users/' + cap.uid + '/' + name) : null; }
function queueWrite(name, getData) {
  const w = writers[name] || (writers[name] = { t: null, busy: false, again: false });
  clearTimeout(w.t);
  w.t = setTimeout(async function run() {
    const ref = docRef(name); if (!ref) return;
    if (w.busy) { w.again = true; return; }
    w.busy = true;
    try { await ref.set(getData()); cap.cloud = true; }
    catch (e) { if (e && e.code === 'unavailable') { setTimeout(run, 1500 + Math.random() * 1500); } else { cap.cloud = false; console.warn('save failed', e); } }
    w.busy = false;
    if (w.again) { w.again = false; run(); }
  }, 1200);
}
function save() { if (S.tests.length > 400) S.tests = S.tests.slice(-400); S.upd = Date.now(); LS.set('state', S); queueWrite('progress', () => ({ json: JSON.stringify(S), upd: S.upd })); }
function saveAI(id) { LS.set('ai', AI); queueWrite('lesson-' + id, () => ({ json: JSON.stringify(AI[id]) })); }
function saveChat() { CHAT = CHAT.slice(-40); LS.set('chat', CHAT); queueWrite('chat', () => ({ json: JSON.stringify(CHAT) })); }

/* ───────────────────────── self-hosted mode (Vercel + Azure Speech + Claude API) ───────────────────────── */
const WEB = { on: false, cfg: null, code: '', token: null, region: null, tokAt: 0 };
const SDK_URL = 'https://cdn.jsdelivr.net/npm/microsoft-cognitiveservices-speech-sdk@1.53.0/distrib/browser/microsoft.cognitiveservices.speech.sdk.bundle-min.js';
const AZ = { ready: false };
function webFetch(path, opt = {}) { opt.headers = Object.assign({ 'x-app-code': WEB.code }, opt.headers || {}); return fetch(path, opt); }
async function azToken() {
  const r = await webFetch('/api/speech-token');
  if (r.status === 401) throw { code: 'passcode' };
  if (!r.ok) throw { code: 'azure' };
  const j = await r.json(); WEB.token = j.token; WEB.region = j.region; WEB.tokAt = Date.now();
}
const azCfg = () => { const c = window.SpeechSDK.SpeechConfig.fromAuthorizationToken(WEB.token, WEB.region); c.speechRecognitionLanguage = 'en-US'; return c; };
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function parseJSONText(t) {
  t = String(t || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try { return JSON.parse(t); } catch (e) { }
  const a = Math.min(...['{', '['].map(c => t.indexOf(c)).filter(i => i >= 0)); const b = Math.max(t.lastIndexOf('}'), t.lastIndexOf(']'));
  if (a >= 0 && b > a) return JSON.parse(t.slice(a, b + 1));
  throw { code: 'bad_json' };
}
function webSample() {
  const call = async (input, opts = {}) => {
    const messages = typeof input === 'string' ? [{ role: 'user', content: input }] : input;
    let r;
    try { r = await webFetch('/api/teacher', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages, tier: opts.modelTier || 'default' }) }); }
    catch (e) { throw { code: 'network' }; }
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 429 ? 'rate_limited' : r.status === 401 ? 'passcode' : j.error === 'not_configured' ? 'unavailable' : 'error', message: j.error };
    return { text: j.text || '', truncated: !!j.truncated };
  };
  const fn = (i, o) => call(i, o);
  fn.json = async (i, o) => parseJSONText((await call(i, o)).text);
  return fn;
}
function passcodeScreen(msg) {
  return new Promise(res => {
    $('#view').innerHTML = `<div class="card" style="max-width:440px;margin:40px auto"><h2>رمز الدخول</h2><p class="mute">هذه أكاديميتك الخاصة. أدخل رمز الدخول الذي وضعته في إعدادات Vercel (APP_PASSCODE).</p>${msg ? `<div class="fb bad">${msg}</div>` : ''}<form id="pcF"><input type="password" id="pc" autocomplete="current-password" style="margin:10px 0"><button class="btn pri" style="width:100%">دخول</button></form></div>`;
    $('#pcF').onsubmit = e => { e.preventDefault(); WEB.code = $('#pc').value.trim(); res(); };
    $('#pc').focus();
  });
}
async function webBoot() {
  let cfg;
  try { const r = await fetch('/api/config', { cache: 'no-store' }); if (!r.ok) return false; cfg = await r.json(); } catch (e) { return false; }
  WEB.on = true; WEB.cfg = cfg; WEB.code = LS.get('code') || '';
  if (cfg.passcode) {
    let msg = '';
    for (; ;) {
      if (!WEB.code) { await passcodeScreen(msg); }
      const r = await webFetch('/api/speech-token').catch(() => null);
      if (r && r.status === 401) { WEB.code = ''; msg = 'الرمز غير صحيح.'; continue; }
      if (r && r.ok) { const j = await r.json(); WEB.token = j.token; WEB.region = j.region; WEB.tokAt = Date.now(); }
      break;
    }
    LS.set('code', WEB.code);
  }
  if (cfg.teacher) cap.sample = webSample();
  if (cfg.eleven) { EL.ready = true; elLoad().catch(e => { EL.err = e && e.code; }); }
  if (cfg.azure) {
    try {
      if (!WEB.token) await azToken();
      await loadScript(SDK_URL);
      if (window.SpeechSDK) { AZ.ready = true; SKILLS.speaking = 'التحدث والنطق'; setInterval(() => azToken().catch(() => { }), 8 * 60 * 1000); }
    } catch (e) { console.warn('azure', e); }
  }
  return true;
}

/* Azure pronunciation assessment: real scores per word and per sound */
const PHON = {
  p: 'P: أغلق الشفتين ثم افتحهما بنفخة هواء، بلا اهتزاز في الحنجرة. لا تنطقها B.', b: 'B: مع اهتزاز الحنجرة وبلا نفخة هواء.',
  v: 'V: ضع الأسنان العليا على الشفة السفلى مع اهتزاز (ڤ). لا تنطقها F.', f: 'F: الأسنان العليا على الشفة السفلى بلا اهتزاز.',
  'θ': 'TH المهموسة (ث): أخرج طرف اللسان قليلاً بين الأسنان — think, three.', 'ð': 'TH المجهورة (ذ): طرف اللسان بين الأسنان مع اهتزاز — this, they.',
  'ɪ': 'i القصيرة المرتخية (sit): أقصر وأرخى من الياء العربية الطويلة.', i: 'ee الطويلة (see): ياء طويلة مشدودة مع ابتسامة خفيفة.',
  'ʊ': 'u القصيرة (book): ضمة قصيرة مرتخية.', u: 'oo الطويلة (food): واو طويلة مع تدوير الشفتين.',
  'æ': 'a في cat: افتح فمك أوسع من الفتحة العربية وابسط اللسان للأسفل.', 'ʌ': 'u في cup: فتحة قصيرة من وسط الفم.',
  'ɑ': 'o في hot (أمريكي): "آ" مفتوحة من آخر الفم.', 'ɔ': 'aw في law: صوت بين "آ" و"أو".', 'ə': 'الصوت المهمل schwa: صوت قصير جداً وضعيف "أَ"، لا تنطقه كاملاً.',
  'ɝ': 'ER الأمريكية (bird): لسان مرفوع للخلف دون لمس سقف الفم.', 'ɚ': 'ER غير المنبورة (teacher): r أمريكية خفيفة في النهاية.', 'ɹ': 'R الأمريكية: اللسان لا يلمس سقف الفم ولا يرتجف — ليست "ر" العربية.', r: 'R الأمريكية: اللسان لا يلمس سقف الفم ولا يرتجف.',
  'tʃ': 'CH: "تش" مجتمعة في صوت واحد — chair.', 'dʒ': 'J: "دج" مجتمعة كالجيم الفصحى — job.', 'ʃ': 'SH: مثل "ش".', 'ʒ': 'S في measure: مثل الجيم الشامية.',
  'ŋ': 'NG: صوت أنفي واحد من آخر الفم، بلا g واضحة بعده.', w: 'W: دوّر الشفتين كأنك ستقول "و" — ليست V.', l: 'L في آخر الكلمة أمريكية مُفخّمة قليلاً (call).',
  'eɪ': 'A في name: "إي" منزلقة.', 'oʊ': 'O في go: "أو" منزلقة مع تدوير الشفتين.', 'aɪ': 'I في time: "آي".', 'aʊ': 'OW في now: "آو".', 'ɔɪ': 'OY في boy: "أوي".', 'ɛ': 'E في bed: كسرة مفتوحة قصيرة.',
  h: 'H: نفَس خفيف من الحلق كالهاء.', t: 'T: بين حركتين في الأمريكية تُنطق كدال سريعة (water = وادِر).', d: 'D: طرف اللسان خلف الأسنان العليا.', k: 'K: مع نفخة هواء في أول الكلمة.', g: 'G: كالجيم المصرية.',
  s: 'S: سين واضحة.', z: 'Z: زاي مع اهتزاز — النهاية s في is و dogs تُنطق z.', n: 'N: نون.', m: 'M: ميم.', j: 'Y: ياء ساكنة (yes).'
};
const PA = {
  rec: null, segs: [], on: false,
  start(ref, h) {
    const SDK = window.SpeechSDK;
    if (this.on) { this.stop(); return; }
    Voice.stop();
    this.segs = []; this.on = true;
    try {
      const sc = azCfg(); sc.setProperty(SDK.PropertyId.Speech_SegmentationSilenceTimeoutMs, '1500');
      const pa = new SDK.PronunciationAssessmentConfig(ref, SDK.PronunciationAssessmentGradingSystem.HundredMark, SDK.PronunciationAssessmentGranularity.Phoneme, false);
      pa.phonemeAlphabet = 'IPA'; pa.nbestPhonemeCount = 3; pa.enableProsodyAssessment = true;
      const rec = new SDK.SpeechRecognizer(sc, SDK.AudioConfig.fromDefaultMicrophoneInput()); pa.applyTo(rec); this.rec = rec;
      let live = '';
      rec.recognizing = (s, e) => h.update((live + ' ' + e.result.text).trim());
      rec.recognized = (s, e) => { if (e.result.reason === SDK.ResultReason.RecognizedSpeech) { try { this.segs.push(JSON.parse(e.result.properties.getProperty(SDK.PropertyId.SpeechServiceResponse_JsonResult))); } catch (x) { } live = (live + ' ' + e.result.text).trim(); h.update(live); } };
      rec.canceled = (s, e) => { if (e.reason === SDK.CancellationReason.Error) { this.on = false; h.error('تعذر الاتصال بخدمة تقييم النطق. تحقق من الإنترنت وحاول مرة أخرى.'); try { rec.close(); } catch (x) { } } };
      this.h = h;
      rec.startContinuousRecognitionAsync(() => h.state(true), err => { this.on = false; h.error('تعذر تشغيل الميكروفون. اسمح للمتصفح باستخدامه ثم حاول مرة أخرى.'); });
    } catch (e) { this.on = false; h.error('تعذر بدء تقييم النطق.'); }
  },
  stop() {
    if (!this.on || !this.rec) return;
    const rec = this.rec, h = this.h; this.on = false;
    h.state(false);
    rec.stopContinuousRecognitionAsync(() => { try { rec.close(); } catch (x) { } h.final(this.segs.slice()); }, () => h.final(this.segs.slice()));
  }
};
function paAggregate(ref, segs) {
  const words = []; const flu = [], pros = [];
  segs.forEach(j => { const nb = j && j.NBest && j.NBest[0]; if (!nb) return; const p = nb.PronunciationAssessment || {}; if (p.FluencyScore != null) flu.push(p.FluencyScore); if (p.ProsodyScore != null) pros.push(p.ProsodyScore); (nb.Words || []).forEach(w => words.push(w)); });
  const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const al = align(ref, words.map(w => w.Word).join(' '));
  let wi = 0; const parts = al.parts.map(p => {
    if (p.s !== 'ok') return Object.assign({}, p);
    while (wi < words.length && norm(words[wi].Word).split(' ')[0] !== p.w.split(' ')[0]) wi++;
    const w = words[wi++]; return Object.assign({}, p, { az: w });
  });
  const accuracy = mean(words.map(w => (w.PronunciationAssessment || {}).AccuracyScore || 0));
  const fluency = mean(flu), prosody = mean(pros), completeness = al.score;
  const r = v => v == null ? null : Math.round(v);
  const single = segs.length === 1 && segs[0].NBest && segs[0].NBest[0].PronunciationAssessment && segs[0].NBest[0].PronunciationAssessment.PronScore;
  let overall = accuracy == null ? 0 : (single && completeness >= 95) ? single : 0.4 * accuracy + 0.2 * (fluency ?? accuracy) + 0.2 * completeness + 0.2 * (prosody ?? fluency ?? accuracy);
  if (completeness < 80) overall = Math.min(overall, completeness); // skipped words cap the overall score
  return { parts, overall: r(overall), accuracy: r(accuracy), fluency: r(fluency), prosody: r(prosody), completeness, heard: words.map(w => w.Word).join(' ') };
}
function paRecord(R) {
  S.pron = S.pron || []; S.ph = S.ph || {};
  S.pron.push({ d: today(), s: R.overall, a: R.accuracy, f: R.fluency, c: R.completeness, p: R.prosody }); if (S.pron.length > 400) S.pron = S.pron.slice(-400);
  R.parts.forEach(p => ((p.az && p.az.Phonemes) || []).forEach(ph => { const sc = (ph.PronunciationAssessment || {}).AccuracyScore; if (sc == null) return; const o = S.ph[ph.Phoneme] = S.ph[ph.Phoneme] || { n: 0, sum: 0 }; o.n++; o.sum += sc; }));
}
const scoreCls = v => v >= 80 ? 'ok' : v >= 60 ? 'warn' : 'bad';
function paHTML(R, it) {
  const box = (t, v, d) => `<div class="stat" style="padding:10px 12px"><div class="v" style="font-size:22px;color:var(--${v == null ? 'mute' : scoreCls(v) === 'ok' ? 'ok' : scoreCls(v) === 'warn' ? 'warn' : 'bad'})">${v == null ? '—' : v}</div><div class="l">${t}<br><span class="small">${d}</span></div></div>`;
  return `<div class="fb ${R.overall >= 70 ? 'ok' : 'bad'}" style="color:var(--ink)"><b>تقييم النطق (Azure): ${R.overall}/100</b> — ${R.overall >= 85 ? 'نطق ممتاز!' : R.overall >= 70 ? 'نطق جيد. انظر الكلمات الملونة لتحسينه.' : 'يحتاج إلى تدريب. اضغط على الكلمات الحمراء لترى الصوت الذي أخطأت فيه.'}
   <div class="grid g4" style="margin:10px 0">${box('دقة الأصوات', R.accuracy, 'Accuracy')}${box('الطلاقة', R.fluency, 'Fluency')}${box('الاكتمال', R.completeness, 'Completeness')}${box('التنغيم والإيقاع', R.prosody, 'Prosody')}</div>
   <div class="words">${R.parts.map((p, k) => { if (p.s === 'miss') return `<button class="tile w-miss" data-pw="${k}" title="لم تُنطق">${esc(p.w)}</button>`; if (p.s === 'extra') return `<span class="w-extra">${esc(p.w)}</span>`; const a = Math.round(((p.az || {}).PronunciationAssessment || {}).AccuracyScore ?? 0); return `<button class="tile w-${a >= 80 ? 'ok' : a >= 60 ? 'extra' : 'miss'}" data-pw="${k}">${esc(p.w)} <small>${a}</small></button>`; }).join('')}</div>
   <div class="small mute">اضغط على أي كلمة لترى تقييم كل صوت فيها.</div><div id="pwD"></div></div>`;
}
function paWordDetail(p) {
  if (p.s === 'miss') return `<div class="exr" style="display:block;margin-top:8px"><b class="en">${esc(p.w)}</b>: لم يسمع النظام هذه الكلمة — ربما تخطيتها أو نطقتها بشكل مختلف كثيراً.<div class="row" style="margin-top:6px"><button class="btn sm" data-say="${esc(p.w)}" data-slow="1">استمع ببطء</button></div></div>`;
  const ph = (p.az && p.az.Phonemes) || [];
  return `<div class="exr" style="display:block;margin-top:8px"><div class="row" style="justify-content:space-between"><b class="en">${esc(p.w)}</b><button class="btn sm" data-say="${esc(p.w)}" data-slow="1">استمع ببطء</button></div>
   <div class="words">${ph.map(x => { const a = Math.round((x.PronunciationAssessment || {}).AccuracyScore ?? 0); return `<span class="w-${a >= 80 ? 'ok' : a >= 60 ? 'extra' : 'miss'}">/${esc(x.Phoneme)}/ ${a}</span>`; }).join('')}</div>
   ${ph.filter(x => ((x.PronunciationAssessment || {}).AccuracyScore ?? 100) < 70).map(x => { const nb = ((x.PronunciationAssessment || {}).NBestPhonemes || [])[0]; const heard = nb && nb.Phoneme !== x.Phoneme ? ` — نطقك كان أقرب إلى /${esc(nb.Phoneme)}/` : ''; return `<div class="small" style="margin-top:6px"><span class="chip bad">/${esc(x.Phoneme)}/</span>${heard}. ${esc(PHON[x.Phoneme] || 'استمع للنطق الصحيح ببطء وقلّده.')}</div>`; }).join('') || '<div class="small">كل أصوات هذه الكلمة جيدة.</div>'}</div>`;
}
/* speaking exercise with real pronunciation assessment */
function speakAzureUI(el, it, done, o = {}) {
  let best = null, tries = 0;
  el.innerHTML = `${it.ctx ? `<div class="msg"><div>${avatar()}</div><div class="bb"><div class="en">${esc(it.ctx)}</div>${playBtn(it.ctx)}</div></div>` : ''}
   <div class="q">${it.ctx ? 'دورك! قل جملتك:' : 'استمع للمعلمة ثم كرّر الجملة بصوتك:'}<div class="row" style="margin-top:8px">${playBtn(it.en)}${slowBtn(it.en)}<span class="en" style="font-size:21px;font-weight:500">${esc(it.en)}</span></div>${it.ar ? `<div class="mute small">${esc(it.ar)}</div>` : ''}</div>
   <div class="center" style="margin:10px 0"><button class="mic" id="micB" aria-label="اضغط وتكلم">${ICON.mic}</button>
   <div class="small mute" id="micS" style="margin-top:6px">اضغط على الميكروفون وتكلم براحتك — لن أقاطعك. اضغط ■ عندما تنتهي، ثم يحلل النظام نطقك صوتاً صوتاً.</div></div>
   <div class="heard hide" id="heard"></div><div id="res"></div>
   <div class="row" style="margin-top:10px"><button class="btn sm" id="skip">لا أستطيع التحدث الآن (تخطي)</button></div>`;
  if (it.ctx && o.autoCtx !== false) Voice.say(it.ctx);
  const micB = $('#micB', el), micS = $('#micS', el), heard = $('#heard', el), res = $('#res', el);
  micB.onclick = () => {
    Voice.stop();
    PA.start(it.en, {
      state: on => { micB.classList.toggle('on', on); micB.innerHTML = on ? ICON.stop : ICON.mic; micS.textContent = on ? 'أستمع إليك… تكلم براحتك، ثم اضغط ■ عندما تنتهي.' : 'جارٍ تحليل النطق…'; if (on) { heard.classList.remove('hide'); heard.textContent = '…'; } },
      update: tx => { heard.textContent = tx || '…'; },
      error: m => { micB.classList.remove('on'); micB.innerHTML = ICON.mic; micS.textContent = m; },
      final: segs => {
        micS.textContent = 'اضغط على الميكروفون لمحاولة أخرى.';
        if (!segs.length) { res.innerHTML = '<div class="fb warn">لم أسمع كلاماً واضحاً. اقترب من الميكروفون وحاول مرة أخرى.</div>'; return; }
        tries++;
        const R = paAggregate(it.en, segs); paRecord(R); save();
        if (!best || R.overall > best.overall) best = R;
        res.innerHTML = paHTML(R, it) + `<div class="row" style="margin-top:8px"><button class="btn sm" data-say="${esc(it.en)}">استمع للنطق الصحيح</button>${o.noContinue ? '' : `<button class="btn sm pri" id="contB">متابعة بأفضل نتيجة (${best.overall})</button>`}</div>`;
        $$('[data-pw]', res).forEach(b => b.onclick = () => { $('#pwD', res).innerHTML = paWordDetail(R.parts[+b.dataset.pw]); });
        const cb = $('#contB', el); if (cb) cb.onclick = () => { cb.disabled = true; $('#skip', el).disabled = true; micB.disabled = true; done({ ok: best.overall >= 70, given: best.heard, correct: it.en, score: best.overall, tries }); };
        o.onResult && o.onResult({ score: R.overall });
      }
    });
  };
  $('#skip', el).onclick = () => { PA.stop(); micB.disabled = true; $('#skip', el).disabled = true; if (best) done({ ok: best.overall >= 70, given: best.heard, correct: it.en, score: best.overall, tries }); else done({ ok: false, skipped: true, given: '', correct: it.en }); };
}

function migrate(o) { const b = blank(); o = Object.assign(b, o || {}); o.set = Object.assign(blank().set, o.set || {}); return o; }

async function boot() {
  S = migrate(LS.get('state')); AI = LS.get('ai') || {}; CHAT = LS.get('chat') || [];
  route();
  const [db, user, tts, dict, sample] = await Promise.all(['db', 'user', 'tts', 'dictation', 'sample'].map(useCap));
  Object.assign(cap, { db, user, tts, dict, sample });
  if (typeof claude === 'undefined') await webBoot();
  if (dict) Mic.bindClaude(dict);
  if (tts && tts.onState) { try { tts.onState(({ state }) => setTalking(state === 'speaking')); } catch (e) { } }
  if (user && db) {
    try { cap.uid = await user.id(); } catch (e) { cap.uid = null; }
  }
  let changed = false;
  if (cap.uid) {
    try {
      const snap = await Promise.race([docRef('progress').get(), new Promise((_, r) => setTimeout(() => r({ code: 'timeout' }), 10000))]);
      cap.cloud = true;
      if (snap.exists) {
        const remote = migrate(JSON.parse(snap.data().json || '{}'));
        if ((remote.upd || 0) > (S.upd || 0)) { S = remote; LS.set('state', S); changed = true; } else if ((remote.upd || 0) < (S.upd || 0)) save();
      } else if (S.upd) save();
      const ch = await docRef('chat').get().catch(() => null);
      if (ch && ch.exists) { try { CHAT = JSON.parse(ch.data().json) || CHAT; } catch (e) { } }
      // generated lessons: load those referenced by progress
      for (const l of C.all.filter(l => l.ai && (S.les[l.id] || (S.ses && S.ses.lid === l.id)))) {
        if (AI[l.id]) continue;
        const s = await docRef('lesson-' + l.id).get().catch(() => null);
        if (s && s.exists) { try { AI[l.id] = JSON.parse(s.data().json); } catch (e) { } }
      }
    } catch (e) { cap.cloud = false; console.warn('cloud load', e); }
  }
  cap.ready = true;
  const h = (location.hash || '#home').slice(1);
  if (changed || WEB.on || ['home', 'settings', 'teacher', 'progress', 'dictionary', 'levels', 'tests', ''].includes(h)) route();
  else drawNav(h.startsWith('lesson') || h.startsWith('lv-') ? 'lessons' : h);
}

/* ───────────────────────── voice (teacher Emily) ─────────────────────────
   Engine order in "auto": Azure neural (self-hosted) → a natural/premium browser voice
   (e.g. Edge "Microsoft Ava Online (Natural)", Apple "Ava (Premium)") → Claude voice → any en-US browser voice.
   Every engine gets: sentence-by-sentence pauses, level-based speed, slow-then-normal for new words,
   a warmer tone for praise and a calmer, slower tone for corrections. */
const FEMALE = ['ava', 'samantha', 'allison', 'susan', 'zoe', 'nicky', 'joelle', 'aria', 'jenny', 'michelle', 'emma', 'ana', 'joanna', 'salli', 'kendra', 'kimberly', 'evelyn', 'serena', 'karen', 'victoria', 'zira', 'google us english', 'female'];
const MALE = ['alex', 'fred', 'tom', 'guy', 'davis', 'andrew', 'brian', 'christopher', 'eric', 'roger', 'steffan', 'aaron', 'daniel', 'ralph', 'albert', 'bruce', 'junior', 'male', 'eddy', 'reed', 'rocko', 'grandpa', 'grandma', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'jester', 'organ', 'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'bad news', 'good news'];
const QUALITY = /natural|neural|premium|enhanced|online/i;
const AZ_VOICES = [
  ['en-US-AvaMultilingualNeural', 'Ava — دافئ وطبيعي (الافتراضي)'],
  ['en-US-Ava:DragonHDLatestNeural', 'Ava HD — أكثرها شبهاً بالإنسان (أحدث، قد لا يتوفر في كل المناطق)'],
  ['en-US-JennyNeural', 'Jenny — ودود، يدعم نبرة مبتهجة عند المدح'],
  ['en-US-AriaNeural', 'Aria — يدعم نبرة متعاطفة عند التصحيح'],
  ['en-US-EmmaMultilingualNeural', 'Emma — واضح ومرح'],
  ['en-US-JaneNeural', 'Jane — هادئ']
];
const AZ_STYLES = { 'en-US-JennyNeural': { praise: 'cheerful', gentle: 'friendly' }, 'en-US-AriaNeural': { praise: 'cheerful', gentle: 'empathetic' }, 'en-US-JaneNeural': { praise: 'cheerful', gentle: 'friendly' } };
const CL_VOICES = ['airy', 'buttery', 'glassy', 'rounded'];
const MOOD = { praise: { rate: 1.04, pitch: 1.12, az: '+6%' }, gentle: { rate: 0.92, pitch: 1.0, az: '-2%' }, normal: { rate: 1, pitch: 1.06, az: '+0%' } };
const LEVEL_RATE = { A1: 0.85, A2: 0.9, B1: 0.95, B2: 1, C1: 1, C2: 1 };
const PRAISE = ['Great job!', 'Excellent!', "That's right! Well done.", 'Perfect!', 'Nice work!'];
const GENTLE = ["Not quite. That's okay, let's look at it together.", "Almost! Let's check the right answer.", "Good try. Let's look at it together."];
const sentences = t => (String(t).match(/[^.!?…]+[.!?…]*["')\]]*\s*/g) || [String(t)]).map(s => s.trim()).filter(Boolean);
const xmlEsc = s => String(s).replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));
/* ElevenLabs: realistic, expressive voice for Emily (self-hosted version only; the key stays on the server) */
const EL = { ready: false, voices: null, usage: null, model: '', def: '', audio: null, loading: null, err: '' };
const EL_PREF = ['jessica', 'sarah', 'laura', 'matilda', 'rachel', 'hope', 'alice', 'lily'];
const EXPRESSIVE = m => /^eleven_v[34]/.test(m || '');
function elLoad() {
  if (!EL.loading) EL.loading = webFetch('/api/voices').then(async r => {
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: r.status === 401 ? 'passcode' : r.status === 402 ? 'quota' : r.status === 503 ? 'not_configured' : 'service', detail: j.error };
    EL.voices = j.voices || []; EL.usage = j.usage; EL.model = j.model || ''; EL.def = j.defaultVoice || '';
    return EL.voices;
  }).catch(e => { EL.loading = null; throw e; });
  return EL.loading;
}
function elRank(v) { const n = (v.name || '').toLowerCase(); let s = 0; if (/female/i.test(v.gender)) s += 20; if (/americ|us\b/i.test(v.accent)) s += 10; if (/young/i.test(v.age)) s += 4; const k = EL_PREF.findIndex(p => n.startsWith(p)); if (k >= 0) s += 8 - k; if (/male/i.test(v.gender) && !/female/i.test(v.gender)) s -= 40; return s; }
const elSorted = () => (EL.voices || []).slice().sort((a, b) => elRank(b) - elRank(a));
async function elVoiceId() {
  if (S.set.elVoice) return S.set.elVoice;
  if (EL.def) return EL.def;
  await elLoad();
  const v = elSorted()[0]; if (!v) throw { code: 'no_voice' };
  S.set.elVoice = v.id; save(); // fixed from now on, in every lesson and conversation
  return v.id;
}
function elUnlock() { // iPhone: let later replies play without a new tap
  if (EL.audio) return; EL.audio = new Audio(); EL.audio.preload = 'auto';
  try { EL.audio.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='; const p = EL.audio.play(); p && p.catch(() => { }); } catch (e) { }
}
async function sha(t) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) | 0; return 'h' + h + '_' + t.length; } }
async function elAudio(text, voice, speed, slow) {
  const key = 'https://emily-voice.cache/' + await sha([voice, slow ? 'slow' : EL.model, speed, text].join('|'));
  let c = null;
  try { c = await caches.open('emily-voice-v1'); const hit = await c.match(key); if (hit) return URL.createObjectURL(await hit.blob()); } catch (e) { c = null; }
  let r;
  try { r = await webFetch('/api/tts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ text, voice, speed, slow: !!slow }) }); }
  catch (e) { throw { code: 'network' }; }
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw { code: r.status === 401 ? 'passcode' : r.status === 402 ? 'quota' : r.status === 429 ? 'rate' : r.status === 503 ? 'not_configured' : 'service', detail: j.error, message: j.message }; }
  const b = await r.blob();
  S.elc = S.elc || {}; const mk = today().slice(0, 7); S.elc[mk] = (S.elc[mk] || 0) + text.length; // characters this device generated this month
  try { c && await c.put(key, new Response(b, { headers: { 'content-type': 'audio/mpeg' } })); } catch (e) { }
  return URL.createObjectURL(b);
}
const EL_WHY = { not_configured: 'لم يُضف مفتاح ElevenLabs بعد (ELEVENLABS_API_KEY في إعدادات Vercel).', quota: 'انتهى رصيد ElevenLabs لهذا الشهر، أو أن المفتاح غير صالح.', rate: 'خدمة ElevenLabs مشغولة الآن.', network: 'لا يوجد اتصال بالإنترنت أو تعذر الوصول إلى الخادم.', service: 'رفضت خدمة ElevenLabs الطلب.', no_voice: 'لا يوجد صوت متاح في حساب ElevenLabs.', passcode: 'رمز الدخول غير صحيح.', play: 'تعذر تشغيل الملف الصوتي في هذا المتصفح.' };
function voiceAlert(msg) {
  let el = $('#vAlert');
  if (!msg) { el && el.remove(); return; }
  if (!el) { el = document.createElement('div'); el.id = 'vAlert'; el.className = 'valert'; document.body.appendChild(el); }
  el.innerHTML = `<span>${msg}</span><button class="btn sm" id="vAlertX">حسناً</button>`;
  $('#vAlertX', el).onclick = () => el.remove();
}
const Voice = {
  list: [], seq: 0, az: null, last: null, warned: {},
  load() { try { this.list = (speechSynthesis.getVoices() || []).filter(v => /^en[-_]US/i.test(v.lang)); } catch (e) { this.list = []; } },
  score(v) { const n = v.name.toLowerCase(); let s = 0; if (QUALITY.test(n)) s += 20; if (FEMALE.some(f => n.includes(f))) s += 10; if (MALE.some(m => new RegExp('\\b' + m + '\\b').test(n))) s -= 40; return s; },
  sorted() { if (!this.list.length) this.load(); return this.list.slice().sort((a, b) => this.score(b) - this.score(a)); },
  pickEn(name) {
    const want = (name || S.set.voice) && this.sorted().find(v => v.name === (name || S.set.voice));
    return want || this.sorted()[0] || null;
  },
  pickAr() { try { const vs = speechSynthesis.getVoices() || []; const ar = vs.filter(v => /^ar/i.test(v.lang)); return ar.find(v => QUALITY.test(v.name) && /laila|maryam|zariyah|salma|hoda|amina|female/i.test(v.name)) || ar.find(v => /laila|maryam|zariyah|salma|hoda|amina|female/i.test(v.name)) || ar[0] || null; } catch (e) { return null; } },
  natural() { const v = this.pickEn(); return !!(v && QUALITY.test(v.name)); },
  engine(force) {
    const hasB = typeof speechSynthesis !== 'undefined' && !!this.pickEn();
    const e = force || S.set.engine;
    if (e === 'eleven' && EL.ready) return 'eleven';
    if (e === 'azure' && AZ.ready) return 'azure';
    if (e === 'claude' && cap.tts) return 'claude';
    if (e === 'browser' && hasB) return 'browser';
    if (EL.ready) return 'eleven';
    if (AZ.ready) return 'azure';
    if (cap.tts) return 'claude';
    return hasB ? 'browser' : null;
  },
  rate() { return S.set.rateMode === 'manual' ? (S.set.rate || 0.9) : (LEVEL_RATE[curLevel()] || 0.9); },
  azVoice() { return S.set.azVoice || (WEB.cfg && WEB.cfg.voice) || 'en-US-AvaMultilingualNeural'; },
  halt() {
    if (EL.audio) { try { EL.audio.pause(); EL.audio.onended = null; } catch (e) { } }
    if (EL.res) { const f = EL.res; EL.res = null; f(true); }
    if (this.az) { try { this.az.player.pause(); this.az.player.close(); } catch (e) { } try { this.az.synth.close(); } catch (e) { } this.az = null; }
    try { speechSynthesis.cancel(); } catch (e) { }
    try { cap.tts && cap.tts.stop(); } catch (e) { }
    setTalking(false);
  },
  stop() { this.seq++; this.halt(); },
  /* say(text, {lang, slow, twice, mood, rate, engine, voice}) */
  async say(text, o = {}) {
    text = String(text || '').trim(); if (!text) return;
    if (Mic.on || PA.on) return; // never talk over the student
    this.stop(); const id = this.seq;
    const lang = o.lang || 'en'; const base = o.rate || (o.slow ? 0.7 : this.rate());
    const parts = o.twice ? [{ t: text, r: 0.7 }, { t: text, r: Math.max(base, 0.9) }] : [{ t: text, r: base }];
    const mood = MOOD[o.mood] ? o.mood : 'normal';
    this.last = { text, o };
    let eng = this.engine(o.engine);
    if (!eng) { toast('لا يتوفر صوت في هذا المتصفح'); return; }
    if (eng === 'browser' && lang !== 'en' && !this.pickAr()) eng = cap.tts ? 'claude' : AZ.ready ? 'azure' : null;
    if (!eng) { toast('لا يتوفر صوت عربي في هذا الجهاز'); return; }
    if (eng === 'eleven') {
      try { if (await this.eleven(parts, lang, mood, id, o.voice, o.voiceText) !== false) { voiceAlert(''); return; } }
      catch (e) {
        if (id !== this.seq) return;
        if (e && e.code === 'blocked') { toast('اضغط زر الاستماع لتسمع صوت Emily'); return; }
        const why = EL_WHY[e && e.code] || EL_WHY.service;
        if (S.set.fallback === 'none') { voiceAlert(`<b>صوت Emily الواقعي متوقف:</b> ${why} لن أستخدم صوتاً بديلاً كما اخترت في الإعدادات.`); return; }
        eng = AZ.ready ? 'azure' : cap.tts ? 'claude' : 'browser';
        voiceAlert(`<b>صوت Emily الواقعي متوقف:</b> ${why} أستخدم مؤقتاً ${eng === 'azure' ? 'صوت Azure' : eng === 'claude' ? 'صوت Claude' : 'صوت الجهاز'} حتى يعود.`);
      }
    } else if (eng === 'browser' && !this.warned.browser && S.set.engine !== 'browser') {
      this.warned.browser = true;
      toast('تنبيه: يُستخدم صوت الجهاز الآن لأن الصوت الواقعي غير متاح هنا');
    }
    setTalking(true);
    try {
      let ok = false;
      if (eng === 'azure') ok = await this.azure(parts, lang, mood, id, o.engine === 'azure' ? o.voice : undefined);
      else if (eng === 'claude') ok = await this.claude(parts, lang, mood, id, o.engine === 'claude' ? o.voice : undefined);
      if (!ok && id === this.seq && eng !== 'browser' && typeof speechSynthesis !== 'undefined') ok = await this.browser(parts, lang, mood, id);
      else if (eng === 'browser') await this.browser(parts, lang, mood, id, o.engine === 'browser' ? o.voice : undefined);
    } finally { if (id === this.seq) setTalking(false); }
  },
  async eleven(parts, lang, mood, id, voiceOpt, voiceText) {
    elUnlock();
    const voice = voiceOpt || await elVoiceId();
    if (!EL.model && !EL.loading) elLoad().catch(() => { });
    const tag = { praise: '[excited] ', gentle: '[warmly] ' }[mood] || '';
    const jobs = parts.map(p => {
      const slow = p.r < 0.8;
      let t = slow ? p.t : (voiceText && parts.length === 1 ? voiceText : p.t);
      if (!slow && lang === 'en' && tag && !/^\s*\[/.test(t)) t = tag + t;
      const speed = slow ? 0.7 : clamp(Math.round((p.r + 0.05) * 100) / 100, 0.7, 1.2);
      // long texts: split at sentence ends into pieces under the per-request limit
      const pieces = []; let cur = '';
      sentences(t).forEach(x => { if ((cur + ' ' + x).length > 1200 && cur) { pieces.push(cur); cur = x; } else cur = (cur ? cur + ' ' : '') + x; });
      if (cur) pieces.push(cur);
      return pieces.map(x => ({ t: x, speed, slow }));
    }).flat();
    const urls = jobs.map(() => null);
    const fetchAt = k => urls[k] || (urls[k] = elAudio(jobs[k].t, voice, jobs[k].speed, jobs[k].slow));
    fetchAt(0);
    for (let k = 0; k < jobs.length; k++) {
      const url = await fetchAt(k);
      if (k + 1 < jobs.length) fetchAt(k + 1); // prepare the next piece while this one plays: no gaps
      if (id !== this.seq) return true;
      if (k && jobs[k].slow !== jobs[k - 1].slow) await wait(550); // slow word, then the natural one
      const r = await new Promise(res => {
        EL.res = res; const a = EL.audio; a.onplaying = () => setTalking(true); a.onended = () => res(true); a.onerror = () => res('err');
        a.src = url; const p = a.play(); if (p) p.catch(e => res(e && e.name === 'NotAllowedError' ? 'blocked' : e && e.name === 'AbortError' ? true : 'err'));
      });
      if (id === this.seq) setTalking(false);
      if (r === 'blocked') throw { code: 'blocked' };
      if (r === 'err') throw { code: 'play' };
    }
    return true;
  },
  repeat(o = {}) { if (this.last) return this.say(this.last.text, Object.assign({}, this.last.o, o)); },
  azure(parts, lang, mood, id, voiceOpt, retry) {
    const SDK = window.SpeechSDK;
    let voice = voiceOpt || this.azVoice();
    if (lang !== 'en' && !/Multilingual/i.test(voice)) voice = 'ar-SA-ZariyahNeural';
    const style = lang === 'en' && AZ_STYLES[voice] && AZ_STYLES[voice][mood];
    const body = parts.map(p => {
      const pr = Math.round((p.r * MOOD[mood].rate - 1) * 100);
      const inner = sentences(p.t).map(xmlEsc).join('<break time="320ms"/>');
      return `<prosody rate="${pr >= 0 ? '+' : ''}${pr}%"${style ? '' : ` pitch="${MOOD[mood].az}"`}>${inner}</prosody>`;
    }).join('<break time="700ms"/>');
    const wrapped = style ? `<mstts:express-as style="${style}" styledegree="1.2">${body}</mstts:express-as>` : body;
    const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang === 'en' ? 'en-US' : 'ar-SA'}"><voice name="${voice}">${lang === 'en' ? wrapped : `<lang xml:lang="ar-SA">${wrapped}</lang>`}</voice></speak>`;
    return new Promise(res => {
      let done = false; const end = ok => { if (done) return; done = true; res(ok); };
      try {
        const player = new SDK.SpeakerAudioDestination();
        const synth = new SDK.SpeechSynthesizer(azCfg(), SDK.AudioConfig.fromSpeakerOutput(player));
        this.az = { player, synth };
        player.onAudioEnd = () => end(true);
        synth.speakSsmlAsync(ssml, r => {
          try { synth.close(); } catch (e) { }
          if (r.reason !== SDK.ResultReason.SynthesizingAudioCompleted) {
            // an HD voice not offered in this region, or a style the voice rejects: retry once with the default voice
            if (!retry && id === this.seq) this.azure(parts, lang, 'normal', id, 'en-US-AvaMultilingualNeural', true).then(end); else end(false);
          }
        }, () => { try { synth.close(); } catch (e) { } end(false); });
        setTimeout(() => end(true), 60000);
      } catch (e) { end(false); }
    });
  },
  claude(parts, lang, mood, id, voiceOpt) {
    const voice = voiceOpt || S.set.clVoice || 'airy';
    const lines = parts.flatMap(p => (p.r < 0.8 ? [p.t] : sentences(p.t)).map(t => ({ text: t, voice, rate: clamp(p.r * MOOD[mood].rate, 0.7, 1.5), language: lang === 'en' ? 'en' : 'ar' })));
    return cap.tts.speak(lines).then(() => true).catch(e => {
      if (e && e.code === 'not_granted') { toast('صوت Claude غير مفعّل لهذه الصفحة'); return false; }
      return id === this.seq && !(e && /stop/.test(String(e.code || e.reason || ''))) ? false : true;
    });
  },
  async browser(parts, lang, mood, id, voiceName) {
    const v = lang === 'en' ? this.pickEn(voiceName) : this.pickAr();
    for (let k = 0; k < parts.length; k++) {
      if (k) await wait(650);
      const ss = parts[k].r < 0.8 ? [parts[k].t] : sentences(parts[k].t);
      for (let j = 0; j < ss.length; j++) {
        if (id !== this.seq) return true;
        if (j) await wait(260); // a breath between sentences
        await new Promise(res => {
          try {
            const u = new SpeechSynthesisUtterance(ss[j]);
            if (v) u.voice = v; u.lang = lang === 'en' ? 'en-US' : 'ar-SA';
            u.rate = clamp(parts[k].r * MOOD[mood].rate, 0.5, 1.5); u.pitch = MOOD[mood].pitch;
            let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
            u.onend = end; u.onerror = end;
            speechSynthesis.speak(u);
            setTimeout(end, Math.max(4000, ss[j].length * 140 / u.rate));
          } catch (e) { res(); }
        });
      }
    }
    return true;
  }
};
try { speechSynthesis.onvoiceschanged = () => Voice.load(); Voice.load(); } catch (e) { }
function setTalking(on) { $$('.teacher').forEach(t => t.classList.toggle('talking', !!on)); document.body.classList.toggle('speaking', !!on); }
const playBtn = (text, extra = '') => `<button class="play" data-say="${esc(text)}" aria-label="استمع" title="استمع">${ICON.play}</button>${extra}`;
const slowBtn = text => `<button class="play slow" data-say="${esc(text)}" data-slow="1" aria-label="استمع ببطء">ببطء</button>`;
const twiceBtn = text => `<button class="play" data-say="${esc(text)}" data-twice="1" aria-label="استمع ببطء ثم بسرعة طبيعية" title="ببطء ثم بسرعة طبيعية">${ICON.play}</button>`;

/* ───────────────────────── microphone / speech-to-text ───────────────────────── */
const Mic = {
  claude: null, web: null, webBroken: false, on: false, buf: '', part: '', h: null, done: false,
  bindClaude(d) {
    this.claude = d;
    d.onPartial(({ text }) => { this.part = text || ''; this.h && this.h.update(this.text()); });
    d.onFinal(({ text }) => { this.buf += ' ' + (text || ''); this.part = ''; this.h && this.h.update(this.text()); });
    d.onState(({ state, reason }) => { if (state === 'idle' && this.on) this.finish(reason); });
  },
  avail() { return AZ.ready || !!this.claude || (!this.webBroken && !!(window.SpeechRecognition || window.webkitSpeechRecognition)); },
  text() { return (this.buf + ' ' + this.part).replace(/\s+/g, ' ').trim(); },
  start(h) { // must be called directly from a click
    if (this.on) { this.stop(); return; }
    Voice.stop();
    this.h = h; this.buf = ''; this.part = ''; this.on = true; this.done = false;
    if (AZ.ready) {
      const SDK = window.SpeechSDK;
      try {
        const rec = new SDK.SpeechRecognizer(azCfg(), SDK.AudioConfig.fromDefaultMicrophoneInput()); this.az = rec;
        rec.recognizing = (s, e) => { this.part = e.result.text; h.update(this.text()); };
        rec.recognized = (s, e) => { if (e.result.reason === SDK.ResultReason.RecognizedSpeech) { this.buf += ' ' + e.result.text; this.part = ''; h.update(this.text()); } };
        rec.canceled = (s, e) => { if (e.reason === SDK.CancellationReason.Error && this.on) { this.on = false; h.error('تعذر الاتصال بخدمة الكلام. حاول مرة أخرى.'); } };
        rec.startContinuousRecognitionAsync(() => h.state(true), () => { this.on = false; h.error('تعذر تشغيل الميكروفون. اسمح للمتصفح باستخدامه.'); });
      } catch (e) { this.on = false; h.error('تعذر تشغيل الميكروفون.'); }
      return;
    }
    if (this.claude) {
      this.claude.start().catch(e => { this.on = false; h.error(e && e.code === 'not_granted' ? 'لم يُسمح باستخدام الميكروفون. يمكنك الكتابة بدلاً من ذلك.' : 'تعذر تشغيل الميكروفون، حاول مرة أخرى.'); });
      h.state(true); return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    try {
      const r = new SR(); this.web = r;
      r.lang = 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = 1;
      r.onresult = ev => { let fin = '', part = ''; for (const res of ev.results) { if (res.isFinal) fin += ' ' + res[0].transcript; else part += ' ' + res[0].transcript; } this.buf = fin; this.part = part; h.update(this.text()); };
      r.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') { this.webBroken = true; this.on = false; h.error('الميكروفون غير مسموح في هذه الصفحة. يمكنك الكتابة بدلاً من ذلك.'); } };
      r.onend = () => { if (this.on) this.finish('ended'); };
      r.start(); h.state(true);
    } catch (e) { this.on = false; this.webBroken = true; h.error('التعرف على الكلام غير مدعوم في هذا المتصفح.'); }
  },
  async stop() {
    if (!this.on) return;
    if (this.az) { const rec = this.az; this.az = null; rec.stopContinuousRecognitionAsync(() => { try { rec.close(); } catch (e) { } this.finish('stopped'); }, () => this.finish('stopped')); return; }
    if (this.claude) { try { await this.claude.stop(); } catch (e) { } setTimeout(() => this.on && this.finish('stopped'), 400); }
    else if (this.web) { try { this.web.stop(); } catch (e) { this.finish('stopped'); } }
  },
  finish() { if (this.done) return; this.done = true; this.on = false; const h = this.h; h && h.state(false); h && h.final(this.text()); }
};

/* ───────────────────────── text normalisation & alignment ───────────────────────── */
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const n2w = n => n < 20 ? ONES[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? ' ' + ONES[n % 10] : '') : n === 100 ? 'one hundred' : String(n).split('').map(d => ONES[+d]).join(' ');
const CONTR = [[/\bi'm\b/g, 'i am'], [/\b(you|we|they)'re\b/g, '$1 are'], [/\b(he|she|it|that|what|where|who|there|here|how)'s\b/g, '$1 is'], [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\b(\w+)n't\b/g, '$1 not'], [/\b(i|you|he|she|it|we|they|that)'ll\b/g, '$1 will'], [/\b(i|you|he|she|we|they)'d\b/g, '$1 would'], [/\b(i|you|we|they)'ve\b/g, '$1 have'], [/\bok\b/g, 'okay'], [/\bgonna\b/g, 'going to'], [/\bmr\./g, 'mister']];
function norm(s) {
  s = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'");
  for (const [r, v] of CONTR) s = s.replace(r, v);
  s = s.replace(/(\d):(\d\d)/g, '$1 $2').replace(/\b0(\d)\b/g, '$1').replace(/[-–—/]/g, ' ').replace(/[^a-z0-9' ]+/g, ' ').replace(/'/g, '').replace(/\b(do|does|did|is|are|was|were|has|have|had|could|would|should)nt\b/g, '$1 not').replace(/\bcant\b/g, 'can not').replace(/\bim\b/g, 'i am');
  s = s.replace(/\b\d+\b/g, m => (m.length >= 3 || m[0] === '0') ? m.split('').map(d => ONES[+d]).join(' ') : n2w(+m));
  return s.replace(/\boh\b/g, 'zero').replace(/\s+/g, ' ').trim();
}
const same = (a, b) => norm(a) === norm(b);
function align(target, heard) {
  const T = norm(target).split(' ').filter(Boolean), H = norm(heard).split(' ').filter(Boolean);
  const m = T.length, n = H.length, L = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) L[i][j] = T[i] === H[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < m && j < n) { if (T[i] === H[j]) { out.push({ w: T[i], s: 'ok' }); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) { out.push({ w: T[i], s: 'miss' }); i++; } else { out.push({ w: H[j], s: 'extra' }); j++; } }
  while (i < m) out.push({ w: T[i++], s: 'miss' });
  while (j < n) out.push({ w: H[j++], s: 'extra' });
  const ok = out.filter(x => x.s === 'ok').length;
  return { parts: out, score: pct(ok, m), ok, total: m, missed: out.filter(x => x.s === 'miss').map(x => x.w) };
}
function soundTips(words) {
  const tips = []; const seen = new Set();
  for (const w of words) for (const s of C.SOUNDS) { if (s.k === 'vowel' || seen.has(s.k)) continue; if (s.re.test(w)) { seen.add(s.k); tips.push({ w, ...s }); break; } }
  if (!tips.length && words.length) tips.push({ w: words[0], ...C.SOUNDS.find(s => s.k === 'vowel') });
  return tips.slice(0, 3);
}

/* ───────────────────────── curriculum helpers ───────────────────────── */
const META = Object.fromEntries(C.all.map(l => [l.id, l]));
const lessonsOf = lv => C.all.filter(l => l.lv === lv);
const getLesson = id => { const m = META[id]; if (!m) return null; return m.ai ? (AI[id] ? Object.assign({}, m, AI[id], { id, lv: m.lv, u: m.u, ai: true }) : null) : m; };
function steps(lv) {
  const out = []; const ls = lessonsOf(lv); const units = [...new Set(ls.map(l => l.u))];
  units.forEach(u => { ls.filter(l => l.u === u).forEach(l => out.push({ type: 'lesson', id: l.id, lv, u })); out.push({ type: 'unit', lv, u }); });
  out.push({ type: 'level', lv });
  return out;
}
const stepDone = s => s.type === 'lesson' ? !!(S.les[s.id] && S.les[s.id].pass) : s.type === 'unit' ? !!(S.unit[s.lv + '-' + s.u] && S.unit[s.lv + '-' + s.u].pass) : !!(S.level[s.lv] && S.level[s.lv].pass);
function nextStep() { for (const lv of LV_ORDER) for (const s of steps(lv)) if (!stepDone(s)) return s; return null; }
const curLevel = () => (nextStep() || { lv: 'C2' }).lv;
function unlocked(id) { const m = META[id]; const ns = nextStep(); if (!ns) return true; if (S.les[id] && S.les[id].pass) return true; return ns.type === 'lesson' && ns.id === id; }
function prevDoneLesson(id) { const idx = C.all.findIndex(l => l.id === id); for (let i = idx - 1; i >= 0; i--) if (S.les[C.all[i].id] && S.les[C.all[i].id].pass) return C.all[i].id; return null; }
function doneLessons() { return C.all.filter(l => S.les[l.id] && S.les[l.id].pass); }
function englishRatio() { const n = doneLessons().length; const lv = curLevel(); if (lv === 'A1') return n < 4 ? 25 : n < 9 ? 40 : 55; return { A2: 70, B1: 85, B2: 92, C1: 97, C2: 100 }[lv] || 60; }
const unitName = (lv, u) => ((C.UNITS[lv] || []).find(x => x.n === u) || { t: 'الوحدة ' + u }).t;

/* items from a lesson */
function lessonItems(L, kind) {
  const tag = it => Object.assign({}, it, { lid: L.id });
  if (kind === 'quiz') return (L.quiz || []).map(tag);
  if (kind === 'prac') return (L.prac || []).map(tag);
  if (kind === 'read') return ((L.read && L.read.qs) || []).map(q => tag({ t: 'rq', text: L.read.en, tr: L.read.ar, q: q.q, o: q.o, a: q.a }));
  return [];
}
function vocabItems(words, n, lid) {
  const pool = Object.entries(S.vocab).map(([en, v]) => ({ en, ar: v.ar })).concat(C.A1.flatMap(l => l.vocab.map(v => ({ en: v[0], ar: v[1] }))));
  return pick(words, n).map((w, i) => {
    if (i % 3 === 2) return { t: 'vtype', ar: w[1], a: [w[0].split(' / ')[0]], en: w[0], lid };
    const dis = pick(pool.filter(p => p.ar !== w[1] && p.en !== w[0]), 3).map(p => p.ar);
    const o = shuffle([w[1], ...new Set(dis)].slice(0, 4));
    return { t: 'vmc', en: w[0], o, a: o.indexOf(w[1]), lid };
  });
}

/* ───────────────────────── records ───────────────────────── */
const ikey = it => (it.t + '|' + (it.q || it.en || it.ar || it.w || '')).slice(0, 160);
function record(res) {
  if (res.skipped) return;
  const it = res.item; const sk = skillOf(it);
  const d = today();
  (S.skill[sk] = S.skill[sk] || []);
  const k = ikey(it);
  const m = S.mis.find(x => x.k === k);
  if (!res.ok) {
    if (m) { m.n++; m.last = d; m.fixed = false; m.given = res.given; }
    else S.mis.push({ k, lid: it.lid || '', t: it.t, sk, item: it, given: String(res.given || '').slice(0, 200), ans: String(res.correct || '').slice(0, 200), n: 1, last: d, fixed: false });
    if (S.mis.length > 300) S.mis = S.mis.sort((a, b) => (b.fixed ? 0 : 1) - (a.fixed ? 0 : 1) || b.last.localeCompare(a.last)).slice(0, 300);
  } else if (m && !m.fixed) { m.fixed = true; m.fixedOn = d; }
  if (it.t === 'vmc' || it.t === 'vtype') srs(it.en, res.ok);
  if (it.t === 'speak' && typeof res.score === 'number' && !AZ.ready) { S.spk.push({ d, s: res.score }); if (S.spk.length > 400) S.spk = S.spk.slice(-400); }
}
function skillPush(results) {
  const by = {};
  results.filter(r => !r.skipped).forEach(r => { const sk = skillOf(r.item); (by[sk] = by[sk] || []).push(typeof r.score === 'number' ? r.score : (r.ok ? 100 : 0)); });
  Object.entries(by).forEach(([sk, arr]) => { const a = S.skill[sk] = S.skill[sk] || []; a.push({ d: today(), s: Math.round(arr.reduce((x, y) => x + y, 0) / arr.length) }); if (a.length > 120) a.splice(0, a.length - 120); });
}
const INTERVALS = [0, 1, 3, 7, 14, 30];
function addWords(L) { (L.vocab || []).forEach(v => { if (!S.vocab[v[0]]) S.vocab[v[0]] = { ar: v[1], box: 0, due: addDays(1), ok: 0, bad: 0, lapse: 0, lid: L.id, add: today() }; }); }
function srs(en, ok) {
  const v = S.vocab[en]; if (!v) return;
  if (ok) { v.ok++; v.box = Math.min(5, v.box + 1); v.due = addDays(INTERVALS[v.box]); }
  else { v.bad++; if (v.box >= 2) { v.lapse++; v.forgot = today(); } v.box = 1; v.due = addDays(1); }
}
const dueWords = () => Object.entries(S.vocab).filter(([, v]) => v.due <= today()).map(([en, v]) => [en, v.ar]);
const learnedWords = () => Object.values(S.vocab).filter(v => v.box >= 2);
const forgottenWords = () => Object.entries(S.vocab).filter(([, v]) => v.lapse > 0 && v.box <= 2);
function lessonReviewDue() { return Object.entries(S.rev).filter(([, r]) => r.due <= today()).map(([id]) => id).filter(id => getLesson(id)); }
function addMinutes(sec) { const d = today(); const o = S.days[d] = S.days[d] || { sec: 0 }; o.sec += Math.round(sec); }
function streak() { let n = 0; const d = new Date(); for (; ;) { const k = dstr(d); if (S.days[k] && S.days[k].sec > 60) { n++; d.setDate(d.getDate() - 1); } else { if (n === 0 && k === today()) { d.setDate(d.getDate() - 1); const y = dstr(d); if (S.days[y] && S.days[y].sec > 60) continue; } break; } } return n; }

/* ───────────────────────── Claude teacher (AI) ───────────────────────── */
function profileText() {
  const dl = doneLessons();
  const ns = nextStep(); const cur = ns && ns.type === 'lesson' ? META[ns.id].en : (ns ? ns.type + ' test' : 'finished');
  const weakL = dl.filter(l => (S.les[l.id].best || 0) < 90 || S.mis.some(m => !m.fixed && m.lid === l.id)).map(l => l.en).slice(-6);
  const mist = S.mis.filter(m => !m.fixed).sort((a, b) => b.n - a.n).slice(0, 8).map(m => `"${String(m.given).slice(0, 80)}" → "${String(m.ans).slice(0, 80)}"${m.cat ? ` [${m.cat}]` : ''} ×${m.n}`).join('; ') || 'none recorded';
  const vw = Object.entries(S.vocab); const forgot = vw.filter(([, w]) => w.lapse > 0 || w.bad > w.ok).map(([e]) => e).slice(0, 12).join(', ');
  const tests = S.tests.slice(-6).map(t => `${t.k} ${t.id}: ${t.sc}%`).join('; ') || 'none yet';
  const ph = Object.entries(S.ph || {}).filter(([, o]) => o.n >= 3).map(([p, o]) => [p, o.sum / o.n]).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([p, v]) => `/${p}/ ${Math.round(v)}`).join(', ');
  const cat = Object.entries(S.cat || {}).map(([k, n]) => `${k} ${n}`).join(', ');
  return `STUDENT MEMORY (stay consistent with it):
- Name: ${S.name || 'unknown'}. Native language: Arabic. Current CEFR level: ${curLevel()}. Current lesson: ${cur}.
- Lessons completed (${dl.length}): ${dl.slice(-8).map(l => l.en).join('; ') || 'none yet'}.
- Lessons not fully mastered yet: ${weakL.join('; ') || 'none'}.
- Words learned: ${vw.length}${forgot ? `; often forgotten: ${forgot}` : ''}.
- Recurring unfixed mistakes: ${mist}.${cat ? `\n- Conversation error counts by type: ${cat}.` : ''}
- Recent test results: ${tests}.${ph ? `\n- Weakest sounds measured by Azure pronunciation assessment: ${ph}.` : ''}
- Use about ${englishRatio()}% English in your replies (the rest in simple Modern Standard Arabic).`;
}
async function ai(prompt, json, opts = {}) {
  if (!cap.sample) throw { code: 'unavailable' };
  return json ? cap.sample.json(prompt, Object.assign({ cache: false }, opts)) : cap.sample(prompt, Object.assign({ cache: false }, opts)).then(r => r.text);
}
const aiErr = e => e && e.code === 'passcode' ? 'رمز الدخول غير صحيح. أعد تحميل الصفحة وأدخله من جديد.' : WEB.on && e && e.code === 'unavailable' ? 'المعلمة الذكية غير مفعّلة: أضف مفتاح ANTHROPIC_API_KEY في إعدادات Vercel.' : e && e.code === 'not_granted' ? 'لم يُسمح للمعلمة الذكية بالعمل في هذه الصفحة.' : e && e.code === 'rate_limited' ? 'المعلمة مشغولة قليلاً، حاول بعد دقيقة.' : e && e.code === 'unavailable' ? 'المعلمة الذكية غير متاحة في هذا العرض. افتح الأكاديمية من claude.ai وأنت مسجّل الدخول.' : 'تعذر الوصول إلى المعلمة الآن، حاول مرة أخرى.';

async function generateLesson(id) {
  const m = META[id];
  const prev = C.all[C.all.findIndex(l => l.id === id) - 1];
  const prompt = `You are Emily, an expert American English teacher writing ONE lesson for an Arabic-speaking adult learner.
Level: CEFR ${m.lv}. Unit ${m.u}. Lesson topic: "${m.en}" (Arabic: ${m.t}). Real-life theme: "${m.theme}". Previous lesson: "${prev ? prev.en : 'none'}".
Use American English spelling and usage. Accuracy is essential: use only standard, well-established grammar rules (never invent rules or usages), and double-check that every English example is correct and natural and every Arabic translation is accurate. Explanations are in clear Modern Standard Arabic (for ${m.lv} B2+ you may include short English phrases). Use **double asterisks** for key terms. No HTML.
Return ONLY a JSON object with exactly these keys:
{"goal": Arabic sentence,
 "link": Arabic sentence linking to the previous lesson,
 "think": Arabic warm-up question that makes the learner think about the topic,
 "explain": [5-7 Arabic paragraphs explaining the rule step by step with mini English examples],
 "rules": [4-6 very short rule summaries],
 "ex": [[English example, Arabic translation] x 7],
 "vocab": [[English word or phrase, Arabic meaning] x 12, topic-related],
 "pron": [[word or phrase, Arabic tip about American pronunciation, stress or connected speech] x 4],
 "dlg": [["T" or "S", English line, Arabic translation] x 6, a realistic conversation on the theme, alternating T (teacher) and S (student)],
 "read": {"en": English text 80-160 words at ${m.lv} on the theme, "ar": Arabic translation, "qs": [{"t":"mc","q":English question,"o":[3 options],"a":index of correct}] x 3},
 "prac": [7 items],
 "quiz": [11 items],
 "write": {"p": Arabic writing task, "s": English model answer}}
Item formats (use a mix, every quiz must contain at least: 2 mc, 2 fill, 1 order, 2 tr, 1 fix, 1 listen, 1 dict, 1 speak):
{"t":"mc","q":question (Arabic or English),"o":[3 options],"a":index,"x":Arabic explanation}
{"t":"fill","q":"sentence with ___ gap","a":[accepted answers],"x":Arabic explanation}
{"t":"order","w":"English sentence of 4-9 words without final punctuation","ar":"Arabic meaning"}
{"t":"tr","ar":"Arabic sentence","a":[several accepted English translations]}
{"t":"fix","q":"English sentence with one typical Arab-learner error","a":[corrected versions],"x":Arabic explanation}
{"t":"listen","en":"English sentence","o":[the sentence and 2 similar-sounding distractors],"a":index}
{"t":"dict","en":"short English sentence to write after listening"}
{"t":"speak","en":"English sentence to say aloud","ar":"Arabic meaning"}`;
  const r = await ai(prompt, true, { modelTier: 'complex' });
  return cleanLesson(r);
}
function cleanLesson(r) {
  if (!r || typeof r !== 'object') throw { code: 'bad' };
  const str = x => typeof x === 'string' ? x : '';
  const arr = x => Array.isArray(x) ? x : [];
  const okItem = it => {
    if (!it || typeof it !== 'object') return null;
    const t = it.t;
    if (t === 'mc' || t === 'listen') { const o = arr(it.o).map(str).filter(Boolean); const a = +it.a; if (o.length < 2 || !(a >= 0 && a < o.length)) return null; return t === 'mc' ? { t, q: str(it.q), o, a, x: str(it.x) } : { t, en: str(it.en) || o[a], o, a }; }
    if (t === 'fill' || t === 'fix') { const a = arr(it.a).map(str).filter(Boolean); if (!a.length || !str(it.q)) return null; return { t, q: str(it.q), a, x: str(it.x) }; }
    if (t === 'order') return str(it.w).split(' ').length >= 3 ? { t, w: str(it.w).replace(/[.?!]$/, ''), ar: str(it.ar) } : null;
    if (t === 'tr') { const a = arr(it.a).map(str).filter(Boolean); return a.length && str(it.ar) ? { t, ar: str(it.ar), a } : null; }
    if (t === 'dict') return str(it.en) ? { t, en: str(it.en) } : null;
    if (t === 'speak') return str(it.en) ? { t, en: str(it.en), ar: str(it.ar) } : null;
    return null;
  };
  const pairs = (x, n = 2) => arr(x).filter(p => Array.isArray(p) && p.length >= n).map(p => p.map(str));
  const read = r.read && typeof r.read === 'object' ? { en: str(r.read.en), ar: str(r.read.ar), qs: arr(r.read.qs).map(q => okItem(Object.assign({ t: 'mc' }, q))).filter(Boolean) } : null;
  const out = { goal: str(r.goal), link: str(r.link), think: str(r.think), explain: arr(r.explain).map(str).filter(Boolean), rules: arr(r.rules).map(str).filter(Boolean), ex: pairs(r.ex), vocab: pairs(r.vocab), pron: pairs(r.pron), dlg: pairs(r.dlg, 3).map(p => [p[0] === 'S' ? 'S' : 'T', p[1], p[2]]), read, prac: arr(r.prac).map(okItem).filter(Boolean), quiz: arr(r.quiz).map(okItem).filter(Boolean), write: r.write && typeof r.write === 'object' ? { p: str(r.write.p), s: str(r.write.s) } : null, gen: today(), safe: true };
  if (out.explain.length < 2 || out.quiz.length < 5 || out.vocab.length < 4) throw { code: 'bad' };
  return out;
}
/* lesson text: built-in lessons contain trusted <b> markup; generated lessons are escaped */
const T = (L, s) => L.safe ? md(s) : s;

/* ───────────────────────── UI helpers ───────────────────────── */
let toastT;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function teacherSVG(size = '') {
  return `<svg class="teacher ${size}" viewBox="0 0 200 220" role="img" aria-label="المعلمة إيميلي">
  <defs><linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c7"/><stop offset="1" stop-color="#f5bfa5"/></linearGradient>
  <linearGradient id="tg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3825"/><stop offset="1" stop-color="#3a2317"/></linearGradient></defs>
  <circle cx="100" cy="112" r="96" fill="#dff3f1" opacity=".9"/>
  <path d="M38 220c4-44 30-64 62-64s58 20 62 64z" fill="#ff8a66"/>
  <path d="M78 160l22 26 22-26" fill="#fff"/>
  <rect x="88" y="132" width="24" height="26" rx="10" fill="#f5bfa5"/>
  <path d="M46 104c0-44 22-70 56-70s54 26 54 70c0 26-6 52-14 62-4-30-6-46-6-60H66c0 14-2 30-6 60-8-10-14-36-14-62z" fill="url(#tg2)"/>
  <ellipse cx="100" cy="98" rx="38" ry="44" fill="url(#tg1)"/>
  <path d="M62 84c8-26 28-36 52-30 14 4 24 16 26 30-20-2-44-10-56-22-6 10-12 16-22 22z" fill="url(#tg2)"/>
  <circle cx="84" cy="98" r="11" fill="none" stroke="#0e6170" stroke-width="3"/><circle cx="116" cy="98" r="11" fill="none" stroke="#0e6170" stroke-width="3"/><path d="M95 98h10" stroke="#0e6170" stroke-width="3"/>
  <circle cx="84" cy="99" r="3.6" fill="#22303a"/><circle cx="116" cy="99" r="3.6" fill="#22303a"/>
  <circle cx="72" cy="116" r="6" fill="#ff9c86" opacity=".45"/><circle cx="128" cy="116" r="6" fill="#ff9c86" opacity=".45"/>
  <path class="mouth" d="M88 124q12 10 24 0q-12 5-24 0z" fill="#c2483a" stroke="#a83a2e" stroke-width="2" stroke-linejoin="round"/>
  <circle cx="160" cy="58" r="16" fill="#0e6170"/><text x="160" y="64" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" font-family="Readex Pro,sans-serif">Hi</text>
  </svg>`;
}
const avatar = () => `<svg class="avatar teacher" viewBox="0 0 200 220">${teacherSVG().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg>`;
function exRows(L, rows) { return `<div class="exs">${rows.map(r => `<div class="exr">${playBtn(r[0])}<div class="tx"><span class="en">${esc(r[0])}</span><span class="ar">${esc(r[1] || '')}</span></div></div>`).join('')}</div>`; }
function capStatus() {
  const mic = Mic.avail(); const voice = Voice.engine();
  const row = (ok, t, d) => `<div class="exr"><span class="chip ${ok === true ? 'ok' : ok === 'warn' ? 'warn' : 'bad'}">${ok === true ? 'متاح' : ok === 'warn' ? 'جزئي' : 'غير متاح'}</span><div class="tx"><b>${t}</b><span class="ar">${d}</span></div></div>`;
  return `<div class="exs">
   ${row(!!voice, 'صوت المعلمة (أمريكي)', voice === 'eleven' ? 'صوت ElevenLabs الواقعي' : voice === 'azure' ? 'صوت Azure العصبي الطبيعي: ' + esc(Voice.azVoice()) : voice === 'browser' ? 'صوت أنثوي أمريكي من جهازك' + (Voice.pickEn() ? ': ' + esc(Voice.pickEn().name) : '') : voice === 'claude' ? 'صوت Claude' : 'لا يتوفر محرك صوت')}
   ${row(mic, 'الميكروفون والتعرف على الكلام', mic ? 'يحوّل كلامك إلى نص لمقارنته بالجملة المطلوبة' : 'غير مدعوم في هذا المتصفح/التطبيق — استخدم Chrome أو تطبيق Claude لسطح المكتب')}
   ${AZ.ready ? row(true, 'تقييم جودة النطق (Azure)', 'درجة لكل كلمة ولكل صوت، مع الطلاقة والاكتمال والتنغيم') : row('warn', 'تقييم جودة النطق (مخارج الحروف)', 'غير مُقاس: التقنية المتاحة هنا تتعرّف على الكلمات فقط، ولا تحلل الأصوات. انظر الإعدادات للتفاصيل.')}
   ${row(!!cap.sample, 'المعلمة الذكية (المحادثة والتصحيح)', cap.sample ? 'محادثة حقيقية وتصحيح للكتابة عبر Claude' : WEB.on ? 'غير مفعّلة: أضف ANTHROPIC_API_KEY في إعدادات Vercel' : 'تعمل فقط عند فتح الأكاديمية من claude.ai')}
   ${WEB.on ? row('warn', 'حفظ التقدم', 'محفوظ في متصفح هذا الجهاز. لنقله إلى جهاز آخر استخدم النسخة الاحتياطية في الإعدادات.') : row(cap.cloud ? true : 'warn', 'حفظ التقدم', cap.cloud ? 'محفوظ في حسابك على Claude — يظهر على أي جهاز' : 'محفوظ على هذا الجهاز فقط حالياً')}
  </div>`;
}

/* ───────────────────────── exercise runner ───────────────────────── */
function runItems(host, items, opt = {}) {
  let i = 0; const results = [];
  const draw = () => {
    if (i >= items.length) { opt.end && opt.end(results); return; }
    const it = items[i];
    host.innerHTML = `<div class="prog"><span class="small mute">${i + 1} / ${items.length}</span><div class="bar"><i style="width:${pct(i, items.length)}%"></i></div>${opt.title ? `<span class="chip">${esc(opt.title)}</span>` : ''}</div><div class="ex" id="exc"></div>`;
    renderItem($('#exc', host), it, res => {
      res.item = it; results.push(res); if (!opt.norecord) record(res); save();
      if (S.set.fbVoice !== false && !res.skipped && it.t !== 'speak') Voice.say(pick(res.ok ? PRAISE : GENTLE, 1)[0], { mood: res.ok ? 'praise' : 'gentle' });
      const nx = document.createElement('div'); nx.className = 'row'; nx.style.marginTop = '14px';
      nx.innerHTML = `<button class="btn pri" id="nextB">${i + 1 < items.length ? 'التالي' : (opt.endLabel || 'إنهاء')}</button>`;
      $('#exc', host).appendChild(nx);
      $('#nextB', host).onclick = () => { Voice.stop(); i++; draw(); };
      $('#nextB', host).focus({ preventScroll: true });
    });
  };
  draw();
}
function fbHTML(ok, correct, x, extra = '') {
  return `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? '✓ أحسنت! إجابة صحيحة.' : '✗ ليست صحيحة.'}${!ok && correct ? `<div>الإجابة الصحيحة: <span class="en">${esc(correct)}</span></div>` : ''}${x ? `<div class="small" style="margin-top:4px">${esc(x)}</div>` : ''}${extra}</div>`;
}
function renderItem(el, it, done) {
  const once = (() => { let d = false; return r => { if (d) return; d = true; done(r); }; })();
  const optsHTML = (o, en) => `<div class="opts">${o.map((x, k) => `<button class="opt ${en ? 'en' : ''}" data-k="${k}">${esc(x)}</button>`).join('')}</div>`;
  const bindOpts = (correctIdx, given) => $$('.opt', el).forEach(b => b.onclick = () => {
    const k = +b.dataset.k; const ok = k === correctIdx;
    $$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.k === correctIdx) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    el.insertAdjacentHTML('beforeend', fbHTML(ok, ok ? '' : given[correctIdx], it.x));
    once({ ok, given: given[k], correct: given[correctIdx] });
  });
  const textCheck = (inputSel, answers, onWrong) => {
    const inp = $(inputSel, el); const btn = $('#chk', el);
    const go = async () => {
      const v = inp.value.trim(); if (!v) { inp.focus(); return; }
      btn.disabled = true; inp.disabled = true;
      let ok = answers.some(a => same(a, v));
      let extra = '';
      if (!ok && onWrong) { const r = await onWrong(v); ok = r.ok; extra = r.extra || ''; }
      el.insertAdjacentHTML('beforeend', fbHTML(ok, ok ? '' : answers[0], it.x, extra));
      once({ ok, given: v, correct: answers[0] });
    };
    btn.onclick = go; inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } });
  };
  const t = it.t;
  if (t === 'mc' || t === 'rq') {
    const isEn = /^[\x00-\x7F’]*$/.test(it.q);
    el.innerHTML = (t === 'rq' ? `<details class="card" style="box-shadow:none" open><summary>النص — اقرأ ثم أجب ${playBtn(it.text)}</summary><p class="en" style="font-size:17px">${esc(it.text)}</p><details><summary class="small">الترجمة</summary><p class="small mute">${esc(it.tr || '')}</p></details></details>` : '') +
      `<div class="q">${isEn ? `<span class="en">${esc(it.q)}</span>` : esc(it.q)}</div>` + optsHTML(it.o, it.o.every(x => /^[\x00-\x7F’]*$/.test(x)));
    bindOpts(it.a, it.o);
  } else if (t === 'tre' || t === 'vmc') {
    el.innerHTML = `<div class="q">${t === 'vmc' ? 'ما معنى هذه الكلمة؟' : 'ما ترجمة هذه الجملة؟'}<div class="row" style="margin-top:8px">${playBtn(it.en)}<span class="en">${esc(it.en)}</span></div></div>` + optsHTML(it.o);
    bindOpts(it.a, it.o);
  } else if (t === 'listen') {
    el.innerHTML = `<div class="q">استمع ثم اختر ما سمعته بالضبط<div class="row" style="margin-top:10px">${playBtn(it.en)}${slowBtn(it.en)}<span class="small mute">يمكنك الاستماع أكثر من مرة</span></div></div>` + optsHTML(it.o, true);
    bindOpts(it.a, it.o);
  } else if (t === 'fill') {
    const parts = it.q.split('___');
    el.innerHTML = `<div class="q">أكمل الفراغ:</div><div class="q en" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">${esc(parts[0])}<input type="text" id="ans" style="width:160px;display:inline-block" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(parts[1] || '')}</div><div class="row"><button class="btn pri" id="chk">تحقق</button></div>`;
    textCheck('#ans', it.a);
  } else if (t === 'fix') {
    el.innerHTML = `<div class="q">في هذه الجملة خطأ. صحّحها:<div class="en" style="margin-top:6px;color:var(--bad)">${esc(it.q)}</div></div><input type="text" id="ans" class="en" value="${esc(it.q)}" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn pri" id="chk">تحقق</button></div>`;
    textCheck('#ans', it.a);
  } else if (t === 'tr' || t === 'vtype') {
    el.innerHTML = `<div class="q">${t === 'vtype' ? 'اكتب الكلمة بالإنجليزية:' : 'ترجم إلى الإنجليزية:'}<div style="margin-top:6px;font-size:21px;font-weight:500">${esc(it.ar)}</div></div><input type="text" id="ans" class="en" placeholder="Type in English…" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn pri" id="chk">تحقق</button></div>`;
    textCheck('#ans', it.a, t === 'tr' && cap.sample ? async v => {
      $('#chk', el).innerHTML = '<span class="loading"></span> المعلمة تراجع إجابتك…';
      try {
        const r = await ai(`You check a translation exercise for an Arabic-speaking English learner (level ${curLevel()}). Arabic sentence: "${it.ar}". Reference answers: ${JSON.stringify(it.a)}. Student wrote: "${v}". Is the student's English a correct, natural translation with correct grammar (ignore capitalization and final punctuation; minor alternative wording is fine)? Reply ONLY JSON: {"correct": true|false, "why_ar": "one short Arabic sentence explaining the error or confirming it is fine"}`, true, { modelTier: 'quick' });
        $('#chk', el).textContent = 'تحقق';
        return { ok: !!r.correct, extra: r.why_ar ? `<div class="small" style="margin-top:4px">المعلمة: ${esc(r.why_ar)}</div>` : '' };
      } catch (e) { $('#chk', el).textContent = 'تحقق'; return { ok: false }; }
    } : null);
  } else if (t === 'order') {
    const words = it.w.split(' '); let pool = shuffle(words.map((w, k) => ({ w, k })));
    if (words.length > 1 && pool.map(p => p.w).join(' ') === it.w) pool = pool.reverse();
    let ans = [];
    el.innerHTML = `<div class="q">رتّب الكلمات لتكوين الجملة:<div class="mute" style="margin-top:4px">${esc(it.ar || '')}</div></div><div class="tiles" id="ansT"></div><div class="tiles" id="poolT" style="border-style:solid"></div><div class="row"><button class="btn pri" id="chk" disabled>تحقق</button><button class="btn sm" id="clr">مسح</button></div>`;
    const paint = () => {
      $('#ansT', el).innerHTML = ans.map((p, k) => `<button class="tile" data-a="${k}">${esc(p.w)}</button>`).join('') || '<span class="small mute">اضغط على الكلمات بالترتيب</span>';
      $('#poolT', el).innerHTML = pool.map((p, k) => `<button class="tile" data-p="${k}">${esc(p.w)}</button>`).join('');
      $$('[data-a]', el).forEach(b => b.onclick = () => { pool.push(ans.splice(+b.dataset.a, 1)[0]); paint(); });
      $$('[data-p]', el).forEach(b => b.onclick = () => { ans.push(pool.splice(+b.dataset.p, 1)[0]); paint(); });
      $('#chk', el).disabled = pool.length > 0;
    };
    paint();
    $('#clr', el).onclick = () => { pool = pool.concat(ans); ans = []; paint(); };
    $('#chk', el).onclick = () => {
      const v = ans.map(p => p.w).join(' '); const ok = same(v, it.w);
      $$('.tile', el).forEach(b => b.disabled = true); $('#chk', el).disabled = true; $('#clr', el).disabled = true;
      el.insertAdjacentHTML('beforeend', fbHTML(ok, it.w, ''));
      once({ ok, given: v, correct: it.w });
    };
  } else if (t === 'dict') {
    el.innerHTML = `<div class="q">استمع واكتب ما تسمعه بالإنجليزية<div class="row" style="margin-top:10px">${playBtn(it.en)}${slowBtn(it.en)}</div></div><input type="text" id="ans" class="en" placeholder="Write what you hear…" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row" style="margin-top:10px"><button class="btn pri" id="chk">تحقق</button></div>`;
    const go = () => {
      const v = $('#ans', el).value.trim(); if (!v) return;
      const a = align(it.en, v); const ok = a.score >= 90 && a.parts.filter(p => p.s === 'extra').length <= 1;
      $('#chk', el).disabled = true; $('#ans', el).disabled = true;
      el.insertAdjacentHTML('beforeend', `<div class="fb ${ok ? 'ok' : 'bad'}">${ok ? '✓ ممتاز! كتبت ما سمعته بدقة.' : '✗ قارن كتابتك بالجملة الصحيحة:'}<div class="words">${a.parts.map(p => `<span class="w-${p.s}">${esc(p.w)}</span>`).join('')}</div><div class="en">${esc(it.en)}</div></div>`);
      once({ ok, given: v, correct: it.en, score: a.score });
    };
    $('#chk', el).onclick = go; $('#ans', el).addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  } else if (t === 'speak') {
    speakUI(el, it, once);
  } else {
    el.innerHTML = '<p>نوع تمرين غير معروف.</p>'; once({ ok: true, skipped: true });
  }
}
/* speaking exercise: listen → speak → word recognition feedback (honest) */
function speakUI(el, it, done, o = {}) {
  if (AZ.ready) return speakAzureUI(el, it, done, o);
  let best = null, tries = 0;
  el.innerHTML = `${it.ctx ? `<div class="msg"><div>${avatar()}</div><div class="bb"><div class="en">${esc(it.ctx)}</div>${playBtn(it.ctx)}</div></div>` : ''}
   <div class="q">${it.ctx ? 'دورك! قل جملتك:' : 'استمع للمعلمة ثم كرّر الجملة بصوتك:'}<div class="row" style="margin-top:8px">${playBtn(it.en)}${slowBtn(it.en)}<span class="en" style="font-size:21px;font-weight:500">${esc(it.en)}</span></div>${it.ar ? `<div class="mute small">${esc(it.ar)}</div>` : ''}</div>
   <div class="center" style="margin:10px 0">
     <button class="mic" id="micB" aria-label="اضغط وتكلم">${ICON.mic}</button>
     <div class="small mute" id="micS" style="margin-top:6px">${Mic.avail() ? 'اضغط على الميكروفون وتكلم. خذ وقتك — لن أقاطعك. اضغط مرة أخرى عندما تنتهي.' : 'الميكروفون غير متاح في هذا المتصفح أو التطبيق.'}</div>
   </div>
   <div class="heard hide" id="heard"></div><div id="res"></div>
   <div class="row" style="margin-top:10px"><button class="btn sm" id="skip">${Mic.avail() ? 'لا أستطيع التحدث الآن (تخطي)' : 'قلتها بصوت عالٍ — متابعة (لن تُحتسب)'}</button></div>`;
  if (it.ctx && o.autoCtx !== false) Voice.say(it.ctx);
  const micB = $('#micB', el), micS = $('#micS', el), heard = $('#heard', el), res = $('#res', el);
  if (!Mic.avail()) micB.disabled = true;
  micB.onclick = () => {
    Voice.stop();
    Mic.start({
      state: on => { micB.classList.toggle('on', on); micB.innerHTML = on ? ICON.stop : ICON.mic; micS.textContent = on ? 'أستمع إليك… تكلم براحتك، ثم اضغط ■ عندما تنتهي.' : 'جارٍ التحليل…'; if (on) { heard.classList.remove('hide'); heard.textContent = '…'; } },
      update: tx => { heard.textContent = tx || '…'; },
      error: m => { micB.classList.remove('on'); micB.innerHTML = ICON.mic; micS.textContent = m; },
      final: tx => {
        micS.textContent = 'اضغط على الميكروفون لمحاولة أخرى.';
        if (!tx) { res.innerHTML = '<div class="fb warn">لم أسمع شيئاً. تأكد من الميكروفون وتكلم بصوت أوضح قليلاً.</div>'; return; }
        tries++;
        const a = align(it.en, tx);
        if (!best || a.score > best.score) best = Object.assign({ heard: tx }, a);
        const tips = soundTips(a.missed);
        const lvl = a.score >= 90 ? ['ok', 'ممتاز! تعرّف النظام على كل الكلمات تقريباً.'] : a.score >= 70 ? ['ok', 'جيد! تعرّف النظام على معظم الكلمات.'] : ['bad', 'لم يتعرف النظام على عدة كلمات. استمع مرة أخرى وأعد المحاولة.'];
        res.innerHTML = `<div class="fb ${lvl[0]}"><b>تعرّف الكلمات: ${a.ok} من ${a.total} (${a.score}%)</b> — ${lvl[1]}
          <div class="words">${a.parts.map(p => `<span class="w-${p.s}" title="${p.s === 'miss' ? 'لم تُسمع' : p.s === 'extra' ? 'كلمة زائدة سُمعت' : 'سُمعت'}">${esc(p.w)}</span>`).join('')}</div>
          ${a.missed.length ? `<div class="small" style="color:var(--ink)"><b>كلمات لم يتعرف عليها النظام:</b> <span class="en">${esc(a.missed.join(', '))}</span><br>قد يكون السبب أحد الأصوات التالية (إرشاد تعليمي، وليس تحليلاً لصوتك):${tips.map(tp => `<div style="margin-top:6px"><span class="chip">${esc(tp.w)}</span> ${esc(tp.ar)}</div>`).join('')}
          <div class="row" style="margin-top:6px">${a.missed.slice(0, 4).map(w => `<button class="btn sm" data-say="${esc(w)}" data-slow="1">${esc(w)}</button>`).join('')}</div></div>` : ''}
          <div class="note" style="margin-top:8px">هذا قياس لما فهمه نظام التعرف على الكلام من كلامك، وليس تقييماً لمخارج الحروف أو اللكنة. قد يفهم النظام كلمة نُطقت بلكنة واضحة.</div></div>
          <div class="row" style="margin-top:8px"><button class="btn sm" data-say="${esc(it.en)}">استمع للنطق الصحيح</button>${o.noContinue ? '' : `<button class="btn sm pri" id="contB">متابعة بأفضل نتيجة (${best.score}%)</button>`}</div>`;
        const cb = $('#contB', el); if (cb) cb.onclick = () => { cb.disabled = true; $('#skip', el).disabled = true; micB.disabled = true; done({ ok: best.score >= 70, given: best.heard, correct: it.en, score: best.score, tries }); };
        o.onResult && o.onResult(a);
      }
    });
  };
  $('#skip', el).onclick = () => { Mic.stop(); micB.disabled = true; $('#skip', el).disabled = true; if (best) done({ ok: best.score >= 70, given: best.heard, correct: it.en, score: best.score, tries }); else done({ ok: false, skipped: true, given: '', correct: it.en }); };
}
function resultsHTML(results, pass = 80) {
  const scored = results.filter(r => !r.skipped);
  const sc = scored.length ? Math.round(scored.reduce((s, r) => s + (typeof r.score === 'number' ? r.score : r.ok ? 100 : 0), 0) / scored.length) : 0;
  const by = {}; scored.forEach(r => { const k = skillOf(r.item); (by[k] = by[k] || []).push(typeof r.score === 'number' ? r.score : r.ok ? 100 : 0); });
  const wrong = scored.filter(r => !r.ok);
  return { sc, html: `<div class="center"><div class="big-score">${sc}%</div><p class="mute">${sc >= pass ? 'وصلت إلى مستوى الإتقان المطلوب (' + pass + '%)' : 'المطلوب للإتقان ' + pass + '% — لا بأس، سنتدرب أكثر'}</p></div>
   <div class="lst">${Object.entries(by).map(([k, a]) => { const v = Math.round(a.reduce((x, y) => x + y, 0) / a.length); return `<div><div class="row" style="justify-content:space-between"><span>${SKILLS[k]}</span><span class="small mute">${v}%</span></div><div class="bar ${v < pass ? 'coral' : ''}"><i style="width:${v}%"></i></div></div>`; }).join('')}</div>
   ${results.some(r => r.skipped) ? `<p class="note" style="margin-top:10px">${results.filter(r => r.skipped).length} تمرين تحدث لم يُحتسب لأنه تم تخطيه أو لعدم توفر الميكروفون.</p>` : ''}
   ${wrong.length ? `<h3 style="margin-top:16px">أخطاؤك وشرحها</h3><div class="lst">${wrong.map(r => `<div class="exr" style="display:block"><div class="small mute">${esc(itemPrompt(r.item))}</div><div>إجابتك: <span class="en" style="color:var(--bad)">${esc(r.given || '—')}</span></div><div>الصحيح: <span class="en" style="color:var(--ok)">${esc(r.correct)}</span></div>${r.item.x ? `<div class="small">${esc(r.item.x)}</div>` : ''}</div>`).join('')}</div>` : '<p class="fb ok">لا أخطاء! عمل رائع.</p>'}` };
}
const itemPrompt = it => it.q || it.ar || it.en || it.w || '';

/* ───────────────────────── views ───────────────────────── */
const NAV = [['home', 'الرئيسية', ICON.home], ['lessons', 'الدروس', ICON.book], ['teacher', 'المعلمة', ICON.chat], ['dictionary', 'القاموس', ICON.dict], ['progress', 'تقدمي', ICON.chart]];
const NAV_EXTRA = [['today', 'حصة اليوم', ICON.today], ['levels', 'المستويات', ICON.levels], ['tests', 'الاختبارات', ICON.test]];
function drawNav(cur) {
  const a = ([k, t, ic]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}">${ic}<span>${t}</span></a>`;
  $('#tabs').innerHTML = NAV.map(a).join('');
  $('#rail').innerHTML = [NAV[0], NAV_EXTRA[0], NAV_EXTRA[1], NAV[1], NAV[2], NAV_EXTRA[2], NAV[3], NAV[4]].map(a).join('');
  $('#lvChip').textContent = curLevel() + ' · ' + C.LEVELS.find(l => l.k === curLevel()).ar;
}
function route() {
  Voice.stop(); if (Mic.on) Mic.stop(); if (PA.on) PA.stop();
  const h = (location.hash || '#home').slice(1);
  const v = $('#view');
  const map = { home: vHome, today: vToday, levels: vLevels, lessons: vLessons, teacher: vTeacher, tests: vTests, dictionary: vDict, progress: vProgress, settings: vSettings };
  let key = h;
  if (h.startsWith('lesson-')) { key = 'lessons'; drawNav(key); vLesson(v, h.slice(7)); }
  else if (h.startsWith('lv-')) { key = 'lessons'; drawNav(key); vLessons(v, h.slice(3).toUpperCase()); }
  else { if (!map[h]) key = 'home'; drawNav(key); map[key](v); }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
document.addEventListener('pointerdown', () => { if (EL.ready) elUnlock(); }, { once: true });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]'); if (!b) return;
  e.preventDefault(); Voice.say(b.dataset.say, { slow: !!b.dataset.slow, twice: !!b.dataset.twice, lang: b.dataset.lang || 'en', voiceText: b.dataset.vo || '', mood: b.dataset.mood || '' });
});

/* HOME */
function vHome(v) {
  const ns = nextStep(); const lv = curLevel();
  const all = lessonsOf(lv); const doneN = all.filter(l => S.les[l.id] && S.les[l.id].pass).length;
  const L = ns && ns.type === 'lesson' ? META[ns.id] : null;
  const ses = S.ses && S.ses.date === today() ? S.ses : null;
  const stIdx = ses ? STAGES.findIndex(s => s.k === ses.stage) : -1;
  const due = dueWords().length; const revDue = lessonReviewDue().length;
  const greet = S.name ? `أهلاً ${esc(S.name)}!` : 'أهلاً بك في أكاديميتك!';
  const nextTxt = !ns ? 'أنهيت المنهج كاملاً — مبروك!' : ns.type === 'lesson' ? `درس اليوم: ${esc(L.t)} <span class="en mute small">(${esc(L.en)})</span>` : ns.type === 'unit' ? `اليوم: اختبار ${unitName(ns.lv, ns.u)} من المستوى ${ns.lv}` : `اليوم: الاختبار الشامل للمستوى ${ns.lv}`;
  v.innerHTML = `
  <section class="hero">
    <div>
      <p class="mute" style="margin:0">${new Date().toLocaleDateString('ar', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <h1>${greet}</h1>
      <div class="bubble"><b>Emily:</b> <span class="en">Hello! I'm Emily, your English teacher.</span><br>أنا معلمتك إيميلي. سأدرّسك خطوة بخطوة، وأتذكر ما أتقنته وما تحتاج لمراجعته. ${nextTxt}.</div>
      <div class="row" style="margin-top:16px">
        <a class="btn acc big" href="#today">${ses && stIdx > 0 ? 'أكمل حصة اليوم' : 'ابدأ حصة اليوم'} · 30 دقيقة</a>
        <button class="btn big" style="background:transparent;color:#fff;border-color:rgba(255,255,255,.5)" data-say="Hello! I'm Emily, your English teacher. Are you ready for today's lesson?">${ICON.play.replace('<svg', '<svg width="20" height="20"')} اسمع المعلمة</button>
      </div>
    </div>
    <div>${teacherSVG()}</div>
  </section>
  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat"><div class="v">${lv}</div><div class="l">مستواك — ${C.LEVELS.find(x => x.k === lv).ar}</div></div>
    <div class="stat"><div class="v">${doneN}/${all.length}</div><div class="l">دروس المستوى المكتملة</div></div>
    <div class="stat"><div class="v">${learnedWords().length}</div><div class="l">كلمة تعلمتها</div></div>
    <div class="stat"><div class="v">${streak()}</div><div class="l">أيام متتالية</div></div>
  </div>
  <div class="grid g2">
    <div class="card"><h2>خطة اليوم (30 دقيقة)</h2>
      <p class="small mute">المراجعة والتهيئة جزء من الحصة نفسها، وليست وقتاً إضافياً.</p>
      <ol class="plan">${STAGES.map((s, k) => `<li class="${stIdx > k ? 'done' : stIdx === k ? 'cur' : ''}"><span class="n">${stIdx > k ? '✓' : k + 1}</span><span>${s.ar}<br><span class="small mute">${s.b}</span></span><span class="m">${s.min} د</span></li>`).join('')}</ol>
    </div>
    <div>
      ${due || revDue ? `<div class="card" style="border-color:var(--coral)"><h3>مراجعات مستحقة اليوم</h3><p>${due ? `${due} كلمة حان موعد مراجعتها` : ''}${due && revDue ? ' و' : ''}${revDue ? `${revDue} درس سابق للمراجعة المتباعدة` : ''}. ستُدمج تلقائياً في حصة اليوم.</p><a class="btn sm" href="#dictionary">عرض الكلمات</a></div>` : ''}
      <div class="card"><h3>ما الذي يعمل في جهازك الآن؟</h3>${capStatus()}</div>
    </div>
  </div>`;
}

/* LEVELS */
function vLevels(v) {
  const cur = curLevel();
  v.innerHTML = `<h1>المستويات التعليمية</h1><p class="mute">المنهج مبني على الإطار الأوروبي المرجعي CEFR. لا يُفتح المستوى التالي إلا بعد اجتياز الاختبار الشامل للمستوى الحالي بنسبة 80% على الأقل.</p>
  <div class="lst">${C.LEVELS.map(l => {
    const ls = lessonsOf(l.k); const d = ls.filter(x => S.les[x.id] && S.les[x.id].pass).length; const passed = S.level[l.k] && S.level[l.k].pass;
    const st = passed ? '<span class="chip ok">أتقنته</span>' : l.k === cur ? '<span class="chip coral">مستواك الحالي</span>' : LV_ORDER.indexOf(l.k) > LV_ORDER.indexOf(cur) ? '<span class="chip">مقفل</span>' : '';
    return `<a class="it ${LV_ORDER.indexOf(l.k) > LV_ORDER.indexOf(cur) ? 'lock' : ''} ${l.k === cur ? 'cur' : ''}" href="#lv-${l.k.toLowerCase()}"><span class="num">${l.k}</span><span class="t"><b>${l.ar}</b> <span class="en mute small">${l.en}</span><br><span class="small mute">${l.d}</span><div class="bar" style="margin-top:6px"><i style="width:${pct(d, ls.length)}%"></i></div><span class="small mute">${d} من ${ls.length} درساً${l.k !== 'A1' ? ' · تُحضّر المعلمة دروس هذا المستوى عند وصولك إليها' : ''}</span></span>${st}</a>`;
  }).join('')}</div>`;
}

/* LESSONS LIST */
function vLessons(v, lvArg) {
  const lv = lvArg && LV_ORDER.includes(lvArg) ? lvArg : curLevel();
  const ns = nextStep();
  const units = [...new Set(lessonsOf(lv).map(l => l.u))];
  v.innerHTML = `<h1>دروس المستوى ${lv}</h1><div class="seg" style="margin-bottom:14px">${LV_ORDER.map(k => `<button class="${k === lv ? 'on' : ''}" data-lv="${k}">${k}</button>`).join('')}</div>
  ${units.map(u => {
    const uk = lv + '-' + u; const upass = S.unit[uk] && S.unit[uk].pass;
    return `<div class="card"><h2>${unitName(lv, u)} ${lv === 'A1' ? `<span class="small mute">— ${esc(C.UNITS.A1.find(x => x.n === u).t)}</span>` : ''}</h2><div class="lst">${lessonsOf(lv).filter(l => l.u === u).map(l => {
      const st = S.les[l.id]; const done = st && st.pass; const cur = ns && ns.type === 'lesson' && ns.id === l.id; const open = done || cur;
      return `<a class="it ${done ? 'done' : ''} ${cur ? 'cur' : ''} ${open ? '' : 'lock'}" href="#lesson-${l.id}"><span class="num">${done ? '✓' : l.id.split('-')[1]}</span><span class="t"><b>${esc(l.t)}</b><br><span class="en small mute">${esc(l.en)}</span></span>${done ? `<span class="chip ok">${st.best}%</span>` : cur ? '<span class="chip coral">الدرس الحالي</span>' : '<span class="small mute">مقفل</span>'}</a>`;
    }).join('')}
    <div class="it ${upass ? 'done' : ''}"><span class="num">${upass ? '✓' : '★'}</span><span class="t"><b>اختبار ${unitName(lv, u)}</b><br><span class="small mute">اختبار شامل لدروس الوحدة — يجب اجتيازه للانتقال</span></span>${upass ? `<span class="chip ok">${S.unit[uk].score}%</span>` : ns && ns.type === 'unit' && ns.lv === lv && ns.u === u ? '<a class="btn sm pri" href="#today">ابدأ</a>' : '<span class="small mute">مقفل</span>'}</div>
    </div></div>`;
  }).join('')}
  <div class="card"><h3>الاختبار الشامل للمستوى ${lv}</h3><p class="small mute">بعد اجتياز جميع الوحدات. النجاح بنسبة 80% يفتح المستوى التالي.</p>${S.level[lv] && S.level[lv].pass ? `<span class="chip ok">اجتزته بنسبة ${S.level[lv].score}%</span>` : ns && ns.type === 'level' && ns.lv === lv ? '<a class="btn pri" href="#today">ابدأ الاختبار الشامل</a>' : '<span class="chip">مقفل</span>'}</div>`;
  $$('[data-lv]', v).forEach(b => b.onclick = () => { location.hash = 'lv-' + b.dataset.lv.toLowerCase(); });
}

/* LESSON PAGE (full content, for study and review) */
async function vLesson(v, id) {
  const m = META[id]; if (!m) { v.innerHTML = '<div class="card">الدرس غير موجود.</div>'; return; }
  if (!unlocked(id)) { v.innerHTML = `<div class="card"><h2>${esc(m.t)}</h2><p>هذا الدرس مقفل. لا تنتقل المعلمة إلى درس جديد حتى تتقن الدرس الحالي واختبارات الوحدة.</p><a class="btn pri" href="#today">اذهب إلى حصة اليوم</a></div>`; return; }
  const L = await ensureLesson(v, id); if (!L) return;
  const done = S.les[id] && S.les[id].pass;
  v.innerHTML = `<p class="small mute"><a href="#lv-${L.lv.toLowerCase()}">المستوى ${L.lv}</a> · ${unitName(L.lv, L.u)}</p>
  <h1>${esc(L.t)}</h1><p class="en mute" style="font-size:18px">${esc(L.en)}</p>
  <div class="card"><h3>هدف الدرس</h3><p>${T(L, L.goal)}</p>${done ? `<span class="chip ok">أتقنته بنسبة ${S.les[id].best}%</span>` : '<a class="btn pri" href="#today">ادرس هذا الدرس في حصة اليوم المنظمة</a>'}</div>
  ${lessonBody(L)}
  ${done ? `<div class="card"><h3>مراجعة ذاتية</h3><p class="small mute">أعد تمارين واختبار هذا الدرس في أي وقت. نتائجك تُحدّث سجل أخطائك.</p><div id="selfrev"><button class="btn pri" id="srB">ابدأ تمارين المراجعة</button></div></div>` : ''}`;
  bindLessonBody(v, L);
  const sr = $('#srB', v);
  if (sr) sr.onclick = () => { const items = shuffle(lessonItems(L, 'prac').concat(lessonItems(L, 'quiz'))).slice(0, 10); runItems($('#selfrev', v), items, { title: 'مراجعة', end: r => { skillPush(r); const R = resultsHTML(r); S.tests.push({ k: 'review', id, sc: R.sc, d: today() }); save(); $('#selfrev', v).innerHTML = R.html; } }); };
}
function lessonBody(L, parts = ['explain', 'ex', 'vocab', 'pron', 'dlg', 'read', 'write']) {
  const P = {
    explain: `<div class="card explain"><h2>الشرح</h2>${(L.explain || []).map(p => `<p>${T(L, p)}</p>`).join('')}<div class="fb info"><b>الخلاصة:</b><ul class="rules">${(L.rules || []).map(r => `<li>${T(L, r)}</li>`).join('')}</ul></div><div class="row" style="margin-top:10px"><button class="btn sm" data-reexplain="1">لم أفهم — اشرحي لي بطريقة أخرى</button></div><div class="reexp"></div></div>`,
    ex: `<div class="card"><h2>أمثلة مع النطق الأمريكي</h2>${exRows(L, L.ex || [])}</div>`,
    vocab: `<div class="card"><h2>مفردات الدرس</h2><div class="row" style="margin-bottom:10px"><button class="btn sm" data-sayall="vocab">استمع لكل الكلمات</button></div><div class="vgrid">${(L.vocab || []).map(w => `<div class="vc">${twiceBtn(w[0].split(' / ')[0])}<div><span class="en">${esc(w[0])}</span><span class="ar">${esc(w[1])}</span></div></div>`).join('')}</div></div>`,
    pron: `<div class="card"><h2>النطق الأمريكي</h2><div class="exs">${(L.pron || []).map(p => `<div class="exr">${twiceBtn(p[0].split(' / ')[0])}${slowBtn(p[0].split(' / ')[0])}<div class="tx"><span class="en">${esc(p[0])}</span><span class="ar">${esc(p[1])}</span></div></div>`).join('')}</div></div>`,
    dlg: (L.dlg || []).length ? `<div class="card"><h2>محادثة قصيرة</h2><div class="row" style="margin-bottom:10px"><button class="btn sm" data-sayall="dlg">استمع للمحادثة كاملة</button></div>${(L.dlg || []).map(d => `<div class="msg ${d[0] === 'S' ? 'me' : ''}">${d[0] === 'T' ? `<div>${avatar()}</div>` : ''}<div class="bb"><div class="row" style="gap:8px">${playBtn(d[1])}<span class="en">${esc(d[1])}</span></div><div class="ar">${esc(d[2] || '')}</div></div></div>`).join('')}</div>` : '',
    read: L.read && L.read.en ? `<div class="card"><h2>القراءة</h2><div class="row">${playBtn(L.read.en)}${slowBtn(L.read.en)}</div><p class="en" style="font-size:17px;margin-top:8px">${esc(L.read.en)}</p><details><summary>الترجمة</summary><p class="mute">${esc(L.read.ar || '')}</p></details></div>` : '',
    write: L.write && L.write.p ? `<div class="card"><h2>مهمة الكتابة</h2><p>${esc(L.write.p)}</p><details><summary>نموذج إجابة</summary><p class="en">${esc(L.write.s)}</p></details></div>` : ''
  };
  return parts.map(p => P[p] || '').join('');
}
function bindLessonBody(root, L) {
  $$('[data-sayall]', root).forEach(b => b.onclick = async () => {
    const lines = b.dataset.sayall === 'vocab' ? L.vocab.map(w => w[0].split(' / ')[0]) : L.dlg.map(d => d[1]);
    for (const l of lines) { await Voice.say(l, { twice: b.dataset.sayall === 'vocab' }); if (!Voice.last || Voice.last.text !== l || Mic.on) break; await new Promise(r => setTimeout(r, 450)); if (Voice.last.text !== l) break; }
  });
  $$('[data-reexplain]', root).forEach(b => b.onclick = async () => {
    const box = b.closest('.card').querySelector('.reexp');
    if (!cap.sample) { box.innerHTML = `<div class="fb warn">${aiErr({ code: 'unavailable' })}</div><div class="fb info">إليك الخلاصة مرة أخرى مع الأمثلة:<ul class="rules">${(L.rules || []).map(r => `<li>${T(L, r)}</li>`).join('')}</ul></div>`; return; }
    b.disabled = true; box.innerHTML = '<p><span class="loading"></span> المعلمة تحضّر شرحاً أبسط…</p>';
    try {
      const txt = await ai(`${profileText()}\nYou are Emily, a kind, patient American English teacher. The student did not understand this lesson: "${L.en}". Rules: ${JSON.stringify(L.rules)}. Re-explain it in a DIFFERENT, simpler way in Modern Standard Arabic, with an everyday analogy, 4 short English examples each followed by its Arabic translation, and one common mistake Arabic speakers make. Under 200 words. Use **bold** for key words. Plain text, no headings symbols. Stay consistent with the lesson rules above; never invent rules, and double-check every example and translation.`, false);
      box.innerHTML = `<div class="fb info" style="color:var(--ink)">${md(txt)}</div>`;
    } catch (e) { box.innerHTML = `<div class="fb warn">${aiErr(e)}</div>`; }
    b.disabled = false;
  });
}
async function ensureLesson(v, id) {
  let L = getLesson(id); if (L) return L;
  const m = META[id];
  v.innerHTML = `<div class="card center">${teacherSVG()}<h2>المعلمة تُحضّر درس: ${esc(m.t)}</h2><p class="en mute">${esc(m.en)}</p><p id="genS"><span class="loading"></span> قد يستغرق ذلك دقيقة. يُحفظ الدرس بعد تحضيره ولن تنتظر مرة أخرى.</p></div>`;
  if (!cap.ready) { await new Promise(r => { const t = setInterval(() => { if (cap.ready) { clearInterval(t); r(); } }, 300); }); L = getLesson(id); if (L) return L; }
  if (!cap.sample) { $('#genS', v).innerHTML = `<div class="fb warn">دروس المستويات من A2 إلى C2 تحضّرها المعلمة الذكية (Claude) عند وصولك إليها. ${aiErr({ code: 'unavailable' })}</div>`; return null; }
  for (let tries = 0; tries < 2; tries++) {
    try { AI[id] = await generateLesson(id); saveAI(id); return getLesson(id); }
    catch (e) { if (e && (e.code === 'not_granted' || e.code === 'rate_limited')) { $('#genS', v).innerHTML = `<div class="fb warn">${aiErr(e)}</div><button class="btn pri" onclick="location.reload()">إعادة المحاولة</button>`; return null; } }
  }
  $('#genS', v).innerHTML = `<div class="fb warn">تعذّر تحضير الدرس الآن.</div><button class="btn pri" id="rgB">حاول مرة أخرى</button>`;
  $('#rgB', v).onclick = () => route();
  return null;
}

/* TODAY: the structured daily session */
let stageT0 = Date.now();
async function vToday(v) {
  const ns = nextStep();
  if (!ns) { v.innerHTML = `<div class="card center">${teacherSVG()}<h1>مبروك! أنهيت المنهج كاملاً من A1 إلى C2</h1><p>تابع المحادثة اليومية مع المعلمة والمراجعة المتباعدة للحفاظ على مستواك.</p><a class="btn pri" href="#teacher">تحدث مع المعلمة</a></div>`; return; }
  if (ns.type !== 'lesson') return vTestDay(v, ns);
  const L = await ensureLesson(v, ns.id); if (!L) return;
  if (!S.ses || S.ses.lid !== L.id) { S.ses = { lid: L.id, stage: 'review', date: today(), sec: {} }; save(); }
  if (S.ses.date !== today()) { S.ses.date = today(); S.ses.stage = 'review'; S.ses.retry = !!(S.les[L.id] && S.les[L.id].tries); save(); }
  stageT0 = Date.now();
  drawStage(v, L);
}
function stageBar(cur) { const k = STAGES.findIndex(s => s.k === cur); return `<div class="steps">${STAGES.map((s, i) => `<span class="${i === k ? 'on' : i < k ? 'done' : ''}">${i < k ? '✓ ' : ''}${s.ar} · ${s.min}د</span>`).join('')}</div>`; }
function nextStage(v, L) {
  const k = STAGES.findIndex(s => s.k === S.ses.stage);
  const sec = (Date.now() - stageT0) / 1000; addMinutes(Math.min(sec, 1800)); S.ses.sec[S.ses.stage] = (S.ses.sec[S.ses.stage] || 0) + sec;
  stageT0 = Date.now();
  if (k < STAGES.length - 1) S.ses.stage = STAGES[k + 1].k;
  save(); drawStage(v, L); window.scrollTo(0, 0);
}
function drawStage(v, L) {
  const st = S.ses.stage; const meta = STAGES.find(s => s.k === st);
  v.innerHTML = `<h1 style="font-size:clamp(22px,3vw,30px)">حصة اليوم: ${esc(L.t)}</h1><p class="en mute">${esc(L.en)} · ${L.lv}</p>${stageBar(st)}<div id="stg"></div>`;
  const host = $('#stg', v); const go = () => nextStage(v, L);
  ({ review: stReview, warm: stWarm, ready: stReady, grammar: stGrammar, vocab: stVocab, lsp: stLSP, quiz: stQuiz })[st](host, L, go, meta);
}
function teacherSays(ar, en) { return `<div class="msg"><div>${avatar()}</div><div class="bb">${en ? `<div class="row" style="gap:8px">${playBtn(en)}<span class="en">${esc(en)}</span></div>` : ''}<div>${ar}</div></div></div>`; }

/* Stage 1: review of the previous lesson */
function stReview(host, L, go) {
  const pid = prevDoneLesson(L.id); const P = pid ? getLesson(pid) : null;
  const retry = S.ses.retry && S.les[L.id];
  const curMis = S.mis.filter(m => !m.fixed && m.lid === L.id);
  if (!P && !retry) {
    host.innerHTML = `<div class="card">${teacherSays('هذا أول درس لك في الأكاديمية، لذلك لا توجد مراجعة اليوم. سنبدأ مباشرة بالتهيئة.', "Welcome! This is your very first lesson.")}<button class="btn pri" id="goB">التالي: التهيئة للدرس</button></div>`;
    $('#goB', host).onclick = go; return;
  }
  const src = P || L;
  const pst = P ? S.les[pid] : null;
  const mastered = pst && pst.best >= 90 && !S.mis.some(m => !m.fixed && m.lid === pid);
  const mis = S.mis.filter(m => !m.fixed && (m.lid === pid || m.lid === L.id)).sort((a, b) => b.n - a.n).slice(0, 4);
  const oldMis = S.mis.filter(m => !m.fixed && m.n >= 2 && m.lid !== pid && m.lid !== L.id).slice(0, 2);
  const words = (src.vocab || []).filter(w => !S.vocab[w[0]] || S.vocab[w[0]].box < 4);
  const items = [];
  mis.concat(oldMis).forEach(m => items.push(Object.assign({}, m.item, { fromMis: true })));
  if (!mastered) {
    const q = shuffle(lessonItems(src, 'quiz').filter(i => ['mc', 'fill', 'fix', 'order'].includes(i.t) && !items.some(x => ikey(x) === ikey(i)))).slice(0, 2);
    items.push(...q);
  }
  const trs = lessonItems(src, 'quiz').concat(lessonItems(src, 'prac')).filter(i => i.t === 'tr' && !items.some(x => ikey(x) === ikey(i)));
  if (trs.length) items.push(pick(trs, 1)[0]);
  const exs = src.ex || []; if (exs.length) { const e = pick(exs, 1)[0]; const others = pick(exs.filter(x => x !== e), 2).map(x => x[1]); const o = shuffle([e[1], ...others]); items.push({ t: 'tre', en: e[0], o, a: o.indexOf(e[1]), lid: src.id }); }
  items.push(...vocabItems(words.length ? words : src.vocab, mastered ? 2 : 3, src.id));
  const sp = (src.ex || []).concat((src.pron || []).map(p => [p[0].split(' / ')[0], ''])); if (sp.length) { const s = pick(sp, 1)[0]; items.push({ t: 'speak', en: s[0], ar: s[1], lid: src.id }); }
  lessonReviewDue().filter(id => id !== pid && id !== L.id).slice(0, 2).forEach(id => { const O = getLesson(id); const q = pick(lessonItems(O, 'quiz').filter(i => !['speak', 'dict', 'listen'].includes(i.t)), 1)[0]; if (q) items.push(Object.assign(q, { spaced: id })); });
  const list = items.slice(0, 10);
  host.innerHTML = `<div class="card">${teacherSays(retry && !P ? `نكمل اليوم درس <b>${esc(L.t)}</b> لأنك لم تصل إلى الإتقان بعد. سنركّز أولاً على أخطائك فيه.` : `قبل الدرس الجديد، لنراجع معاً درس <b>${esc(src.t)}</b>. ${mastered ? 'أتقنته جيداً، لذلك لن نكرره كاملاً — مراجعة سريعة فقط.' : 'سنتذكر القواعد، ثم أسئلة قصيرة وترجمة ونطق وأخطاؤك السابقة.'}`, "Let's review what you learned last time.")}
   <h3>تذكير بأهم القواعد</h3><ul class="rules">${(mastered ? (src.rules || []).slice(0, 2) : (src.rules || [])).map(r => `<li>${T(src, r)}</li>`).join('')}</ul>
   <h3 style="margin-top:12px">كلمات من الدرس</h3><div class="vgrid">${(src.vocab || []).slice(0, mastered ? 4 : 8).map(w => `<div class="vc">${twiceBtn(w[0].split(' / ')[0])}<div><span class="en">${esc(w[0])}</span><span class="ar">${esc(w[1])}</span></div></div>`).join('')}</div>
   ${mis.length + oldMis.length ? `<div class="fb warn" style="margin-top:12px">سنعيد التدريب على ${mis.length + oldMis.length} من أخطائك السابقة التي لم تصحح بعد.</div>` : ''}
   <button class="btn pri" id="goB" style="margin-top:14px">ابدأ أسئلة المراجعة (${list.length})</button></div>`;
  $('#goB', host).onclick = () => runItems(host, list, {
    title: 'مراجعة', end: res => {
      skillPush(res);
      const R = resultsHTML(res, 70); const pid2 = pid || L.id;
      if (S.rev[pid2] && R.sc >= 70) { const r = S.rev[pid2]; r.box = Math.min(5, r.box + 1); r.due = addDays(INTERVALS[r.box]); }
      res.filter(r => r.item.spaced).forEach(r => { const rv = S.rev[r.item.spaced]; if (rv) { rv.box = r.ok ? Math.min(5, rv.box + 1) : 1; rv.due = addDays(INTERVALS[rv.box]); } });
      S.tests.push({ k: 'review', id: pid2, sc: R.sc, d: today() }); save();
      host.innerHTML = `<div class="card"><h2>نتيجة المراجعة</h2>${R.html}${R.sc < 70 ? `<div class="fb warn" style="margin-top:12px">يبدو أن بعض معلومات الدرس السابق تحتاج إلى تثبيت. إليك إعادة شرح مختصرة قبل أن نكمل:</div>${lessonBody(src, ['explain'])}` : ''}<button class="btn pri" id="goN" style="margin-top:12px">التالي: التهيئة للدرس الجديد</button></div>`;
      bindLessonBody(host, src); $('#goN', host).onclick = go;
    }
  });
}
/* Stage 2: warm-up for the new lesson */
function stWarm(host, L, go) {
  const pid = prevDoneLesson(L.id); const P = pid ? META[pid] : null;
  host.innerHTML = `<div class="card">${teacherSays(`درسنا الجديد اليوم: <b>${esc(L.t)}</b>`, `Today's lesson is: ${L.en}.`)}
   <h3>ماذا ستستطيع أن تفعل بعد هذا الدرس؟</h3><p>${T(L, L.goal)}</p>
   <h3>علاقته بما تعلمته</h3><p>${T(L, L.link || '')}${P ? ` <span class="small mute">(الدرس السابق: ${esc(P.t)})</span>` : ''}</p>
   <h3>أمثلة تمهيدية</h3>${exRows(L, (L.ex || []).slice(0, 2))}
   <h3 style="margin-top:12px">كلمات ستحتاجها اليوم</h3><div class="vgrid">${(L.vocab || []).slice(0, 4).map(w => `<div class="vc">${twiceBtn(w[0].split(' / ')[0])}<div><span class="en">${esc(w[0])}</span><span class="ar">${esc(w[1])}</span></div></div>`).join('')}</div>
   <h3 style="margin-top:12px">فكّر قليلاً</h3><p>${T(L, L.think || '')}</p><textarea id="th" placeholder="اكتب توقعك هنا (اختياري)…"></textarea>
   <div id="thR"></div>
   <div class="row" style="margin-top:12px"><button class="btn" id="thB">شارك المعلمة إجابتك</button><button class="btn pri" id="goB">التالي: اختبار الجاهزية</button></div></div>`;
  $('#thB', host).onclick = async () => {
    const tx = $('#th', host).value.trim(); const box = $('#thR', host);
    if (!tx) { $('#th', host).focus(); return; }
    if (!cap.sample) { box.innerHTML = '<div class="fb info">فكرة جميلة! احتفظ بها — ستكتشف الإجابة خلال الدرس.</div>'; return; }
    box.innerHTML = '<p><span class="loading"></span></p>';
    try { const r = await ai(`${profileText()}\nYou are Emily, a warm teacher. Before the lesson "${L.en}" you asked the student (in Arabic): "${L.think}". The student answered: "${tx}". Reply in 2-3 short encouraging sentences in Arabic that respond to their idea and build curiosity, WITHOUT giving the full rule away. Plain text.`, false, { modelTier: 'quick' }); box.innerHTML = `<div class="fb info" style="color:var(--ink)">${md(r)}</div>`; }
    catch (e) { box.innerHTML = '<div class="fb info">فكرة جميلة! ستكتشف الإجابة خلال الدرس.</div>'; }
  };
  $('#goB', host).onclick = go;
}
/* Stage 3: readiness check */
function stReady(host, L, go) {
  const pids = []; let id = L.id; for (let k = 0; k < 3; k++) { id = prevDoneLesson(id); if (!id) break; pids.push(id); }
  if (!pids.length) {
    host.innerHTML = `<div class="card">${teacherSays('هذا أول درس، لذلك لا يحتاج إلى متطلبات سابقة. أنت جاهز تماماً!', "You're ready!")}<button class="btn pri" id="goB">لنبدأ الشرح</button></div>`;
    $('#goB', host).onclick = go; return;
  }
  const attempt = (n) => {
    const pool = pids.map(getLesson).filter(Boolean).flatMap(P => lessonItems(P, 'quiz').concat(lessonItems(P, 'prac'))).filter(i => ['mc', 'fill', 'fix', 'tr', 'order'].includes(i.t));
    const items = pick(pool, 3);
    host.innerHTML = `<div class="card">${teacherSays(n === 0 ? 'قبل الشرح، ثلاثة أسئلة سريعة لأتأكد أن الأساسيات التي يحتاجها هذا الدرس ثابتة عندك.' : 'لنحاول مرة أخرى بأسئلة جديدة بعد المراجعة.', 'Quick check: are you ready?')}<button class="btn pri" id="goB">ابدأ (3 أسئلة)</button></div>`;
    $('#goB', host).onclick = () => runItems(host, items, {
      title: 'جاهزية', end: res => {
        const ok = res.filter(r => r.ok).length; skillPush(res);
        S.tests.push({ k: 'ready', id: L.id, sc: pct(ok, res.length), d: today() }); save();
        if (ok >= 2) {
          host.innerHTML = `<div class="card">${teacherSays(`ممتاز! أجبت ${ok} من 3. أنت جاهز للدرس الجديد.`, 'Great job! You are ready.')}<button class="btn pri" id="goN">لنبدأ الشرح</button></div>`;
          $('#goN', host).onclick = go;
        } else {
          const gapIds = [...new Set(res.filter(r => !r.ok).map(r => r.item.lid))];
          const G = getLesson(gapIds[0] || pids[0]);
          host.innerHTML = `<div class="card">${teacherSays(`أجبت ${ok} من 3. هناك فجوة صغيرة في درس <b>${esc(G.t)}</b> قد تصعّب عليك الدرس الجديد، لذلك لن ننتقل قبل أن نعالجها. إليك مراجعة مبسطة:`, "Let's fix this first. No worries!")}</div>${lessonBody(G, ['explain', 'ex'])}<div class="card"><button class="btn pri" id="goR">جاهز؟ أعد اختبار الجاهزية</button></div>`;
          bindLessonBody(host, G);
          $('#goR', host).onclick = () => { attempt(n + 1); window.scrollTo(0, 0); };
        }
      }
    });
  };
  attempt(0);
}
/* Stage 4: grammar explanation + practice */
function stGrammar(host, L, go) {
  host.innerHTML = `${lessonBody(L, ['explain', 'ex'])}<div class="card"><h3>تمارين تطبيقية</h3><p class="small mute">طبّق القاعدة الآن.</p><button class="btn pri" id="goB">ابدأ التمارين</button></div>`;
  bindLessonBody(host, L);
  const items = lessonItems(L, 'prac').filter(i => ['mc', 'fill', 'order', 'fix', 'tr', 'tre'].includes(i.t));
  $('#goB', host).onclick = () => { const box = $('#goB', host).closest('.card'); runItems(box, items, { title: 'تمارين', end: res => { skillPush(res); save(); const ok = res.filter(r => r.ok).length; box.innerHTML = `${teacherSays(`أجبت ${ok} من ${res.length} بشكل صحيح. ${ok / res.length >= 0.7 ? 'أحسنت!' : 'لا بأس — راجع الشرح أعلاه، وسنتدرب أكثر في الاختبار.'}`, ok / res.length >= 0.7 ? 'Well done!' : "That's okay. Practice makes progress!")}<button class="btn pri" id="goN">التالي: المفردات</button>`; $('#goN', box).onclick = go; } }); };
}
/* Stage 5: vocabulary + spaced repetition */
function stVocab(host, L, go) {
  const due = dueWords().filter(([en]) => !(L.vocab || []).some(w => w[0] === en)).slice(0, 6);
  host.innerHTML = `${lessonBody(L, ['vocab'])}${due.length ? `<div class="card"><h3>مراجعة متباعدة</h3><p>${due.length} كلمة قديمة حان موعد مراجعتها. ستُدمج مع تمرين المفردات.</p></div>` : ''}<div class="card"><h3>تمرين المفردات</h3><p class="small mute">استمع للكلمات أولاً، ثم ابدأ.</p><button class="btn pri" id="goB">ابدأ</button></div>`;
  bindLessonBody(host, L);
  $('#goB', host).onclick = () => {
    addWords(L); save();
    const items = shuffle(vocabItems(L.vocab, 6, L.id).concat(vocabItems(due, due.length, '')));
    const box = $('#goB', host).closest('.card');
    runItems(box, items, { title: 'مفردات', end: res => { skillPush(res); save(); const ok = res.filter(r => r.ok).length; box.innerHTML = `${teacherSays(`${ok} من ${res.length} صحيحة. الكلمات التي أخطأت فيها ستعود إليك قريباً في المراجعة المتباعدة.`, 'Great work with the new words!')}<button class="btn pri" id="goN">التالي: الاستماع والتحدث والنطق</button>`; $('#goN', box).onclick = go; } });
  };
}
/* Stage 6: listening, speaking & pronunciation */
function stLSP(host, L, go) {
  host.innerHTML = `${lessonBody(L, ['pron', 'dlg', 'read'])}<div class="card"><h3>تدريب الاستماع والتحدث</h3><p>ستستمع للمعلمة ثم تكرر بالميكروفون، ثم تمثّل المحادثة معها (أنت تقول جمل الطالب)، وأخيراً أسئلة القراءة.</p><p class="note">${Mic.avail() ? 'سيحلل التطبيق الكلمات التي تعرّف عليها من كلامك. لا ينتظر منك السرعة ولا يقاطعك.' : 'الميكروفون غير متاح هنا: يمكنك قول الجمل بصوت عالٍ والمتابعة، لكنها لن تُقيّم.'}</p><button class="btn pri" id="goB">ابدأ التدريب</button></div>`;
  bindLessonBody(host, L);
  const items = [];
  (L.pron || []).slice(0, 2).forEach(p => items.push({ t: 'speak', en: p[0].split(' / ')[0], ar: p[1], lid: L.id }));
  lessonItems(L, 'prac').filter(i => ['listen', 'speak', 'dict'].includes(i.t)).forEach(i => items.push(i));
  const d = L.dlg || []; d.forEach((line, k) => { if (line[0] === 'S') items.push({ t: 'speak', en: line[1], ar: line[2], ctx: k > 0 && d[k - 1][0] === 'T' ? d[k - 1][1] : '', lid: L.id }); });
  items.push(...lessonItems(L, 'read'));
  $('#goB', host).onclick = () => { const box = $('#goB', host).closest('.card'); box.scrollIntoView({ behavior: 'smooth' }); runItems(box, items, { title: 'استماع وتحدث', end: res => { skillPush(res); save(); box.innerHTML = `${teacherSays('عمل رائع! الآن حان وقت اختبار الدرس.', 'Awesome! Now it’s time for your lesson test.')}<button class="btn pri" id="goN">التالي: اختبار الدرس</button>`; $('#goN', box).onclick = go; } }); };
}
/* Stage 7: lesson test + evaluation + mastery gate + writing */
function stQuiz(host, L) {
  host.innerHTML = `<div class="card">${teacherSays('هذا اختبار الدرس. يحتاج الإتقان إلى 80% في الاختبار، و70% على الأقل في تمارين التحدث إذا كان الميكروفون متاحاً.', 'Good luck! Take your time.')}<button class="btn pri" id="goB">ابدأ الاختبار</button></div>`;
  $('#goB', host).onclick = () => {
    const items = shuffle(lessonItems(L, 'quiz').concat(lessonItems(L, 'read').slice(0, 1))).concat(vocabItems(L.vocab, 2, L.id));
    runItems(host, items, { title: 'اختبار الدرس', end: res => finishLesson(host, L, res) });
  };
}
function finishLesson(host, L, res) {
  skillPush(res);
  const R = resultsHTML(res, 80);
  const spk = res.filter(r => r.item.t === 'speak' && !r.skipped);
  const spkAvg = spk.length ? Math.round(spk.reduce((s, r) => s + (r.score || 0), 0) / spk.length) : null;
  const micReq = Mic.avail();
  const spkOk = !micReq || (spkAvg !== null && spkAvg >= 70);
  const pass = R.sc >= 80 && spkOk;
  const st = S.les[L.id] = S.les[L.id] || { tries: 0, best: 0 };
  st.tries++; st.best = Math.max(st.best || 0, R.sc); st.last = today(); st.spk = spkAvg; st.spkWaived = !micReq;
  if (pass) { st.pass = true; st.passDate = today(); S.rev[L.id] = { box: 1, due: addDays(1) }; S.ses = null; }
  else S.ses.retry = true;
  S.tests.push({ k: 'lesson', id: L.id, sc: R.sc, spk: spkAvg, pass, d: today() });
  addMinutes((Date.now() - stageT0) / 1000); stageT0 = Date.now();
  save();
  const weak = [...new Set(res.filter(r => !r.ok && !r.skipped).map(r => SKILLS[skillOf(r.item)]))];
  host.innerHTML = `<div class="card"><h2>نتيجة الدرس وتقييمه</h2>${R.html}
   <div class="fb ${spkOk ? 'ok' : 'bad'}" style="margin-top:12px">${AZ.ready ? 'تقييم النطق' : 'التحدث (تعرّف الكلمات)'}: ${spkAvg === null ? (micReq ? 'لم تُكمل تمارين التحدث' : 'غير مُقاس — الميكروفون غير متاح في هذا الجهاز') : spkAvg + '%'}${micReq ? ' — المطلوب 70%' : ''}</div>
   ${pass ? `${teacherSays('مبروك! أتقنت هذا الدرس، وفُتح لك الدرس التالي. سأراجعه معك في بداية الحصة القادمة.', 'Congratulations! You did it!')}` : `${teacherSays(`لم نصل إلى الإتقان بعد. لن ننتقل حتى تتقن هذا الدرس — هذا ما يجعلك تتقدم بثبات. سنركز في الحصة القادمة على: ${weak.join('، ') || 'التحدث'}.`, "Don't give up. We'll practice again tomorrow!")}`}
   <div class="row" style="margin-top:12px">${pass ? '<a class="btn pri" href="#home">العودة للرئيسية</a>' : '<button class="btn pri" id="again">أعد الاختبار الآن</button><a class="btn" href="#lesson-' + L.id + '">راجع الدرس كاملاً</a>'}</div></div>
   ${L.write && L.write.p ? writingCard(L) : ''}`;
  const ag = $('#again', host); if (ag) ag.onclick = () => stQuiz(host, L);
  bindWriting(host, L);
  if (pass) Voice.say('Congratulations! You did it!');
}
function writingCard(L) { return `<div class="card" id="wr"><h2>الكتابة وتصحيح الأخطاء</h2><p>${esc(L.write.p)}</p><textarea id="wrT" class="en" placeholder="Write here…"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" id="wrB">صحّحي كتابتي</button><details><summary class="small">نموذج إجابة</summary><p class="en">${esc(L.write.s)}</p></details></div><div id="wrR"></div></div>`; }
function bindWriting(host, L, kind = 'lesson') {
  const b = $('#wrB', host); if (!b) return;
  b.onclick = async () => {
    const tx = $('#wrT', host).value.trim(); const box = $('#wrR', host);
    if (tx.split(/\s+/).length < 4) { box.innerHTML = '<div class="fb warn">اكتب جملتين على الأقل.</div>'; return; }
    if (!cap.sample) { box.innerHTML = `<div class="fb warn">${aiErr({ code: 'unavailable' })} قارن كتابتك بنموذج الإجابة.</div>`; return; }
    b.disabled = true; box.innerHTML = '<p><span class="loading"></span> المعلمة تقرأ ما كتبت…</p>';
    try {
      const r = await ai(`${profileText()}\nYou are Emily, an encouraging American English teacher. Task given (Arabic): "${L.write.p}". Lesson focus: "${L.en}". Student's text: """${tx}""". Correct it for a ${L.lv} learner. Reply ONLY JSON: {"score": 0-100 for accuracy and task completion at this level, "corrected": "the full corrected text in natural American English", "errors": [{"wrong":"...","right":"...","why_ar":"short Arabic explanation"}], "praise_ar": "one specific encouraging sentence in Arabic", "tip_ar": "one tip in Arabic for next time"}`, true);
      const sc = clamp(+r.score || 0, 0, 100);
      box.innerHTML = `<div class="fb info" style="color:var(--ink)"><b>تقييم الكتابة: ${sc}%</b><p>${esc(r.praise_ar || '')}</p>${(Array.isArray(r.errors) ? r.errors : []).map(e => `<div class="exr" style="display:block;margin-bottom:6px"><span class="en" style="color:var(--bad);text-decoration:line-through">${esc(e.wrong)}</span> ← <span class="en" style="color:var(--ok)">${esc(e.right)}</span><div class="small">${esc(e.why_ar)}</div></div>`).join('')}<p><b>النص المصحح:</b></p><p class="en">${esc(r.corrected || '')}</p><p class="small">${esc(r.tip_ar || '')}</p></div>`;
      const a = S.skill.writing = S.skill.writing || []; a.push({ d: today(), s: sc });
      (Array.isArray(r.errors) ? r.errors : []).slice(0, 4).forEach(e => { const k = 'write|' + String(e.wrong).slice(0, 80); if (!S.mis.some(m => m.k === k)) S.mis.push({ k, lid: L.id, t: 'fix', sk: 'writing', item: { t: 'fix', q: String(e.wrong), a: [String(e.right)], x: String(e.why_ar || ''), lid: L.id }, given: String(e.wrong), ans: String(e.right), n: 1, last: today(), fixed: false }); });
      save();
    } catch (e) { box.innerHTML = `<div class="fb warn">${aiErr(e)}</div>`; }
    b.disabled = false;
  };
}

/* Unit and level tests */
function testItems(lv, u) {
  const ls = lessonsOf(lv).filter(l => (u ? l.u === u : true)).map(l => getLesson(l.id)).filter(Boolean);
  const per = u ? 3 : Math.max(2, Math.ceil(22 / ls.length));
  let items = [];
  ls.forEach(L => {
    const q = lessonItems(L, 'quiz');
    items.push(...pick(q.filter(i => !['speak', 'listen', 'dict'].includes(i.t)), per));
  });
  const all = ls.flatMap(L => lessonItems(L, 'quiz'));
  items.push(...pick(all.filter(i => i.t === 'listen' || i.t === 'dict'), u ? 2 : 3));
  items.push(...pick(all.filter(i => i.t === 'speak'), u ? 2 : 3));
  items.push(...pick(ls.flatMap(L => lessonItems(L, 'read')), u ? 2 : 3));
  items.push(...vocabItems(ls.flatMap(L => L.vocab || []), u ? 3 : 4, ''));
  return shuffle(items).slice(0, u ? 18 : 30);
}
function vTestDay(v, ns) {
  const isUnit = ns.type === 'unit';
  const title = isUnit ? `اختبار ${unitName(ns.lv, ns.u)} — المستوى ${ns.lv}` : `الاختبار الشامل للمستوى ${ns.lv}`;
  const due = dueWords().slice(0, 6);
  v.innerHTML = `<h1>${title}</h1><div class="card" id="tbox">${teacherSays(isUnit ? 'أنهيت جميع دروس هذه الوحدة! قبل الانتقال، اختبار شامل يغطي القواعد والمفردات والاستماع والتحدث والقراءة. المطلوب 80%.' : `أنهيت جميع وحدات المستوى ${ns.lv}! هذا الاختبار الشامل يحدد إن كنت مستعداً للمستوى التالي. المطلوب 80% في الاختبار.`, isUnit ? "You've finished this unit. Let's test what you know!" : "This is your level exam. I believe in you!")}
   ${due.length ? `<p>أولاً: مراجعة سريعة لـ ${due.length} كلمات مستحقة.</p>` : ''}<button class="btn pri" id="goB">${due.length ? 'ابدأ بالمراجعة' : 'ابدأ الاختبار'}</button></div>`;
  const box = $('#tbox', v);
  const startTest = () => {
    const items = testItems(ns.lv, isUnit ? ns.u : 0);
    if (!items.length) { box.innerHTML = '<div class="fb warn">لا يمكن بناء الاختبار: بعض دروس هذه الوحدة لم تُحمّل. افتح الدروس أولاً.</div>'; return; }
    const t0 = Date.now();
    runItems(box, items, {
      title: isUnit ? 'اختبار الوحدة' : 'اختبار المستوى', end: res => {
        skillPush(res); addMinutes((Date.now() - t0) / 1000);
        const R = resultsHTML(res, 80); const pass = R.sc >= 80;
        if (isUnit) S.unit[ns.lv + '-' + ns.u] = { pass, score: Math.max(R.sc, (S.unit[ns.lv + '-' + ns.u] || {}).score || 0), d: today() };
        else S.level[ns.lv] = { pass, score: Math.max(R.sc, (S.level[ns.lv] || {}).score || 0), d: today() };
        if (isUnit && !pass) S.unit[ns.lv + '-' + ns.u].pass = false;
        if (!isUnit && !pass) S.level[ns.lv].pass = false;
        S.tests.push({ k: isUnit ? 'unit' : 'level', id: ns.lv + (isUnit ? '-' + ns.u : ''), sc: R.sc, pass, d: today() }); save();
        box.innerHTML = `<h2>نتيجة ${title}</h2>${R.html}${pass ? teacherSays(isUnit ? 'اجتزت اختبار الوحدة! انتقلنا إلى الوحدة التالية.' : `مبروك! أتقنت المستوى ${ns.lv} وانتقلت إلى المستوى التالي.`, 'Congratulations!') : teacherSays('لم تصل إلى 80% بعد. راجع الدروس التي ظهرت فيها أخطاؤك، ثم أعد الاختبار في الحصة القادمة. لا يُفتح المحتوى التالي قبل الإتقان.', 'Keep going. You can do this!')}<div class="row" style="margin-top:12px"><a class="btn pri" href="#home">العودة للرئيسية</a>${pass ? '' : '<a class="btn" href="#progress">الدروس التي تحتاج مراجعة</a>'}</div>`;
        if (pass) Voice.say('Congratulations!');
      }
    });
  };
  $('#goB', v).onclick = () => { if (due.length) runItems(box, vocabItems(due, due.length, ''), { title: 'مراجعة', end: r => { skillPush(r); save(); startTest(); } }); else startTest(); };
}

/* TESTS page */
function vTests(v) {
  const done = doneLessons();
  const rows = S.tests.slice().reverse().slice(0, 40);
  const kind = { lesson: 'اختبار درس', unit: 'اختبار وحدة', level: 'اختبار مستوى', review: 'مراجعة', ready: 'جاهزية', practice: 'اختبار تدريبي' };
  const nameOf = t => t.k === 'lesson' || t.k === 'review' || t.k === 'ready' ? (META[t.id] ? META[t.id].t : t.id) : t.k === 'unit' ? 'الوحدة ' + t.id.split('-')[1] + ' — ' + t.id.split('-')[0] : t.id || '—';
  v.innerHTML = `<h1>الاختبارات</h1><p class="mute">أنواع الأسئلة: اختيار من متعدد، إكمال الجمل، ترتيب الكلمات، الترجمة، الاستماع والإجابة، الإملاء، التحدث صوتياً، قراءة النصوص، وتصحيح الأخطاء والكتابة.</p>
  <div class="grid g2">
   <div class="card"><h3>اختبار تدريبي سريع</h3><p class="small mute">10 أسئلة عشوائية من كل الدروس التي أتقنتها. لا يؤثر على فتح الدروس، لكنه يحدّث سجل أخطائك ومهاراتك.</p><div id="pt">${done.length ? '<button class="btn pri" id="ptB">ابدأ</button>' : '<p class="fb info">أتقن درسك الأول لتفتح الاختبار التدريبي.</p>'}</div></div>
   <div class="card"><h3>الاختبار التالي المطلوب</h3>${(() => { const ns = nextStep(); if (!ns) return '<p>أنهيت كل الاختبارات!</p>'; return ns.type === 'lesson' ? `<p>اختبار درس: <b>${esc(META[ns.id].t)}</b> — في نهاية حصة اليوم.</p><a class="btn" href="#today">حصة اليوم</a>` : `<p><b>${ns.type === 'unit' ? 'اختبار ' + unitName(ns.lv, ns.u) : 'الاختبار الشامل للمستوى ' + ns.lv}</b> متاح الآن.</p><a class="btn pri" href="#today">ابدأ</a>`; })()}</div>
  </div>
  <div class="card"><h2>سجل النتائج</h2>${rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>التاريخ</th><th>النوع</th><th>الموضوع</th><th>النتيجة</th><th>الحالة</th></tr></thead><tbody>${rows.map(t => `<tr><td class="num">${t.d}</td><td>${kind[t.k] || t.k}</td><td>${esc(nameOf(t))}</td><td class="num">${t.sc}%</td><td>${t.pass === true ? '<span class="chip ok">نجاح</span>' : t.pass === false ? '<span class="chip bad">يحتاج إعادة</span>' : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute">لا توجد نتائج بعد. ابدأ حصة اليوم!</p>'}</div>`;
  const b = $('#ptB', v);
  if (b) b.onclick = () => { const items = pick(done.map(l => getLesson(l.id)).filter(Boolean).flatMap(L => lessonItems(L, 'quiz').concat(lessonItems(L, 'read'))), 10); runItems($('#pt', v), items, { title: 'تدريبي', end: r => { skillPush(r); const R = resultsHTML(r); S.tests.push({ k: 'practice', id: 'mix', sc: R.sc, d: today() }); save(); $('#pt', v).innerHTML = R.html; } }); };
}

/* DICTIONARY */
function vDict(v) {
  const all = new Map();
  C.all.forEach(m => { const L = getLesson(m.id); if (!L) return; (L.vocab || []).forEach(w => { if (!all.has(w[0])) all.set(w[0], { en: w[0], ar: w[1], lid: m.id }); }); });
  Object.entries(S.vocab).forEach(([en, s]) => { if (!all.has(en)) all.set(en, { en, ar: s.ar, lid: s.lid }); });
  const status = w => { const s = S.vocab[w.en]; if (!s) return 'new'; if (s.lapse > 0 && s.box <= 2) return 'forgot'; if (s.due <= today()) return 'due'; if (s.box >= 2) return 'learned'; return 'learning'; };
  const lab = { new: ['لم تدرسها بعد', ''], learning: ['قيد التعلم', 'warn'], learned: ['تعلمتها', 'ok'], due: ['للمراجعة اليوم', 'coral'], forgot: ['نسيتها', 'bad'] };
  let f = 'all', q = '';
  v.innerHTML = `<h1>قاموس المفردات</h1><p class="mute">${all.size} كلمة في الدروس المتاحة · ${learnedWords().length} تعلمتها · ${dueWords().length} للمراجعة اليوم · ${forgottenWords().length} نسيتها</p>
  <input type="text" id="q" placeholder="ابحث بالإنجليزية أو العربية…" style="margin-bottom:10px">
  <div class="seg" id="fl" style="margin-bottom:12px">${[['all', 'الكل'], ['learned', 'تعلمتها'], ['due', 'للمراجعة'], ['forgot', 'نسيتها'], ['learning', 'قيد التعلم'], ['new', 'جديدة']].map(([k, t]) => `<button data-f="${k}" class="${k === 'all' ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div id="drill"></div><div class="lst" id="dl"></div>`;
  const paint = () => {
    const rows = [...all.values()].filter(w => (f === 'all' || status(w) === f) && (!q || w.en.toLowerCase().includes(q) || w.ar.includes(q)));
    $('#dl', v).innerHTML = rows.slice(0, 300).map(w => { const s = status(w); return `<div class="it">${playBtn(w.en.split(' / ')[0])}<span class="t"><b class="en">${esc(w.en)}</b> — ${esc(w.ar)}<br><span class="small mute">${esc(META[w.lid] ? META[w.lid].t : '')}</span></span><span class="chip ${lab[s][1]}">${lab[s][0]}</span></div>`; }).join('') || '<p class="mute">لا توجد كلمات هنا.</p>';
  };
  paint();
  $('#q', v).oninput = e => { q = e.target.value.trim().toLowerCase(); paint(); };
  $$('[data-f]', v).forEach(b => b.onclick = () => { f = b.dataset.f; $$('[data-f]', v).forEach(x => x.classList.toggle('on', x === b)); paint(); });
  const due = dueWords().concat(forgottenWords().map(([en, s]) => [en, s.ar]));
  const uniq = [...new Map(due.map(d => [d[0], d])).values()];
  if (uniq.length) { $('#drill', v).innerHTML = `<div class="card"><p>${uniq.length} كلمة تحتاج مراجعة الآن.</p><button class="btn pri" id="drB">راجعها الآن</button></div>`; $('#drB', v).onclick = () => runItems($('#drill', v), vocabItems(uniq, Math.min(12, uniq.length), ''), { title: 'كلمات', end: r => { skillPush(r); save(); vDict(v); toast('تم تحديث مواعيد المراجعة'); } }); }
}

/* PROGRESS dashboard */
function spark(arr) {
  if (!arr || arr.length < 2) return '<p class="small mute">بيانات غير كافية بعد</p>';
  const a = arr.slice(-20); const W = 300, H = 46; const step = W / (a.length - 1);
  const pts = a.map((p, i) => `${(i * step).toFixed(1)},${(H - 4 - (p.s / 100) * (H - 8)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" style="direction:ltr"><polyline points="${pts}" fill="none" stroke="var(--teal)" stroke-width="2.5" vector-effect="non-scaling-stroke" stroke-linejoin="round"/><line x1="0" x2="${W}" y1="${H - 4 - .8 * (H - 8)}" y2="${H - 4 - .8 * (H - 8)}" stroke="var(--coral)" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/></svg>`;
}
function pronCard(spkAvg, avg) {
  const P = S.pron || [];
  const mean10 = k => { const a = P.slice(-10).map(x => x[k]).filter(x => x != null); return a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null; };
  const weak = Object.entries(S.ph || {}).filter(([, o]) => o.n >= 3).map(([k, o]) => [k, Math.round(o.sum / o.n), o.n]).filter(x => x[1] < 80).sort((a, b) => a[1] - b[1]).slice(0, 6);
  const real = P.length ? `<p><b>تقييم النطق (Azure):</b> متوسط آخر 5 محاولات ${avg(P)}/100 — من ${P.length} محاولة.</p>${spark(P)}
    <div class="grid g4" style="margin:10px 0">${[['a', 'دقة الأصوات'], ['f', 'الطلاقة'], ['c', 'الاكتمال'], ['p', 'التنغيم']].map(([k, t]) => { const m = mean10(k); return `<div class="stat" style="padding:10px"><div class="v" style="font-size:22px">${m == null ? '—' : m}</div><div class="l">${t}</div></div>`; }).join('')}</div>
    <h3>أصوات تحتاج إلى تدريب</h3>${weak.length ? weak.map(([k, m, n]) => `<div class="exr" style="display:block;margin-bottom:6px"><span class="chip ${m < 60 ? 'bad' : 'warn'}">/${esc(k)}/ ${m}</span> <span class="small mute">(${n} مرة)</span><div class="small">${esc(PHON[k] || '')}</div></div>`).join('') : '<p class="small mute">لا توجد أصوات ضعيفة متكررة حتى الآن.</p>'}`
    : AZ.ready ? '<p class="mute">تقييم النطق الحقيقي مفعّل. ابدأ تمارين التحدث لتظهر نتائجك هنا.</p>'
    : '<div class="fb warn"><b>تقييم جودة النطق ومخارج الحروف: غير متوفر في هذه النسخة.</b><br>التقنية المتاحة هنا تحوّل كلامك إلى كلمات فقط، ولا تقيس دقة الأصوات أو اللكنة. لذلك لن أعرض لك "درجة نطق" غير حقيقية. النسخة المستضافة على Vercel مع Azure تقيس النطق فعلياً.</div>';
  return real + (S.spk.length ? `<p style="margin-top:10px"><b>تعرّف الكلمات من كلامك:</b> ${spkAvg === null ? '—' : spkAvg + '% (متوسط آخر 5 محاولات، من ' + S.spk.length + ' محاولة)'}</p>${spark(S.spk)}` : '');
}
function vProgress(v) {
  const lv = curLevel(); const ls = lessonsOf(lv); const done = ls.filter(l => S.les[l.id] && S.les[l.id].pass).length;
  const allSteps = LV_ORDER.flatMap(steps); const doneSteps = allSteps.filter(stepDone).length;
  const lvSteps = steps(lv); const lvDone = lvSteps.filter(stepDone).length;
  const ns = nextStep();
  const avg = a => a && a.length ? Math.round(a.slice(-5).reduce((s, x) => s + x.s, 0) / Math.min(5, a.length)) : null;
  const mis = S.mis.filter(m => !m.fixed).sort((a, b) => b.n - a.n);
  const grp = {}; mis.forEach(m => { const k = m.sk || skillOf(m.item); grp[k] = (grp[k] || 0) + m.n; });
  const needRev = doneLessons().filter(l => (S.les[l.id].best < 85) || S.mis.some(m => !m.fixed && m.lid === l.id) || (S.rev[l.id] && S.rev[l.id].due <= today()));
  const mins = Object.entries(S.days).sort().slice(-14);
  const totalMin = Math.round(Object.values(S.days).reduce((s, d) => s + d.sec, 0) / 60);
  const spkAvg = avg(S.spk);
  v.innerHTML = `<h1>متابعة التقدم</h1><p class="mute">كل الأرقام هنا محسوبة من نشاطك الفعلي داخل الأكاديمية.</p>
  <div class="grid g4" style="margin-bottom:16px">
    <div class="stat"><div class="v">${lv}</div><div class="l">المستوى الحالي</div></div>
    <div class="stat"><div class="v">${pct(lvDone, lvSteps.length)}%</div><div class="l">تقدم المستوى (دروس + اختبارات)</div></div>
    <div class="stat"><div class="v">${pct(doneSteps, allSteps.length)}%</div><div class="l">التقدم في المنهج كاملاً A1→C2</div></div>
    <div class="stat"><div class="v">${totalMin}</div><div class="l">دقيقة دراسة إجمالاً</div></div>
    <div class="stat"><div class="v">${doneLessons().length}</div><div class="l">دروس مكتملة</div></div>
    <div class="stat"><div class="v">${learnedWords().length}</div><div class="l">كلمات تعلمتها</div></div>
    <div class="stat"><div class="v" style="color:var(--coral)">${forgottenWords().length}</div><div class="l">كلمات نسيتها</div></div>
    <div class="stat"><div class="v">${streak()}</div><div class="l">أيام متتالية</div></div>
  </div>
  <div class="card"><h2>أين أنت الآن؟</h2><p>${ns ? (ns.type === 'lesson' ? `تدرس: <b>${esc(META[ns.id].t)}</b> — ${unitName(ns.lv, ns.u)}، المستوى ${ns.lv}` : ns.type === 'unit' ? `بانتظار: اختبار ${unitName(ns.lv, ns.u)}` : `بانتظار: الاختبار الشامل للمستوى ${ns.lv}`) : 'أنهيت المنهج!'}</p><div class="bar"><i style="width:${pct(done, ls.length)}%"></i></div><p class="small mute" style="margin-top:6px">${done} من ${ls.length} دروس في المستوى ${lv}</p></div>
  <div class="grid g2">
   <div class="card"><h2>تطور المهارات</h2><p class="small mute">متوسط آخر 5 نتائج، والخط المتقطع = حد الإتقان 80%.</p>${Object.entries(SKILLS).map(([k, t]) => { const a = S.skill[k]; const m = avg(a); return `<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b>${t}</b><span class="chip ${m === null ? '' : m >= 80 ? 'ok' : m >= 60 ? 'warn' : 'bad'}">${m === null ? '—' : m + '%'}</span></div>${spark(a)}</div>`; }).join('')}</div>
   <div>
    <div class="card"><h2>تقييم النطق</h2>
     ${pronCard(spkAvg, avg)}</div>
    <div class="card"><h2>أخطاؤك المتكررة</h2>${S.cat && Object.keys(S.cat).length ? `<p class="small">أخطاؤك في المحادثة مع إيميلي حسب النوع: ${Object.entries(S.cat).map(([k, n]) => `<span class="chip">${{ grammar: 'القواعد', vocabulary: 'المفردات', structure: 'تركيب الجمل' }[k] || k}: ${n}</span>`).join(' ')}</p>` : ''}${mis.length ? `<div class="row" style="margin-bottom:10px">${Object.entries(grp).map(([k, n]) => `<span class="chip bad">${SKILLS[k] || k}: ${n}</span>`).join('')}</div><div class="lst">${mis.slice(0, 8).map(m => `<div class="exr" style="display:block"><div class="row" style="justify-content:space-between"><span class="small mute">${esc(META[m.lid] ? META[m.lid].t : '')}</span><span class="chip bad">×${m.n}</span></div><div class="small">${esc(itemPrompt(m.item))}</div><div>كتبت: <span class="en" style="color:var(--bad)">${esc(m.given || '—')}</span> · الصحيح: <span class="en" style="color:var(--ok)">${esc(m.ans)}</span></div></div>`).join('')}</div><p class="small mute" style="margin-top:8px">تُعاد هذه الأخطاء تلقائياً في مراجعة بداية كل حصة حتى تصححها.</p>` : '<p class="mute">لا أخطاء مفتوحة. ممتاز!</p>'}</div>
   </div>
  </div>
  <div class="card"><h2>دروس تحتاج إلى مراجعة</h2>${needRev.length ? `<div class="lst">${needRev.map(l => `<a class="it" href="#lesson-${l.id}"><span class="num">${l.lv}</span><span class="t"><b>${esc(l.t)}</b><br><span class="small mute">أفضل نتيجة ${S.les[l.id].best}%${S.rev[l.id] && S.rev[l.id].due <= today() ? ' · حان موعد المراجعة المتباعدة' : ''}${S.mis.some(m => !m.fixed && m.lid === l.id) ? ' · فيه أخطاء لم تُصحح' : ''}</span></span><span class="chip coral">راجع</span></a>`).join('')}</div>` : '<p class="mute">لا توجد دروس تحتاج مراجعة الآن.</p>'}</div>
  <div class="card"><h2>نتائج الاختبارات</h2>${S.tests.filter(t => ['lesson', 'unit', 'level'].includes(t.k)).length ? `<div class="scroll"><table class="stack"><thead><tr><th>التاريخ</th><th>الاختبار</th><th>النتيجة</th><th>التحدث</th><th>الحالة</th></tr></thead><tbody>${S.tests.filter(t => ['lesson', 'unit', 'level'].includes(t.k)).slice(-20).reverse().map(t => `<tr><td class="num">${t.d}</td><td>${t.k === 'lesson' ? esc(META[t.id] ? META[t.id].t : t.id) : t.k === 'unit' ? 'وحدة ' + esc(t.id) : 'مستوى ' + esc(t.id)}</td><td class="num">${t.sc}%</td><td class="num">${t.spk == null ? '—' : t.spk + '%'}</td><td>${t.pass ? '<span class="chip ok">نجاح</span>' : '<span class="chip bad">إعادة</span>'}</td></tr>`).join('')}</tbody></table></div>` : '<p class="mute">لا توجد اختبارات بعد.</p>'}</div>
  <div class="card"><h2>وقت الدراسة (آخر 14 يوماً)</h2>${mins.length ? `<div class="lst">${mins.map(([d, o]) => { const m = Math.round(o.sec / 60); return `<div class="row"><span class="small num" style="width:92px">${d}</span><div class="bar" style="flex:1"><i style="width:${clamp(pct(m, 30), 0, 100)}%"></i></div><span class="small" style="width:52px">${m} د</span></div>`; }).join('')}</div>` : '<p class="mute">لم تبدأ بعد.</p>'}</div>`;
}

/* TEACHER: voice conversation + pronunciation lab */
const MODES = [
  ['free', 'محادثة حرة', 'Free conversation about the student\'s day, interests and life.'],
  ['intro', 'التعريف بالنفس', 'Role-play: meeting for the first time; ask name, country, job, family, hobbies.'],
  ['cafe', 'في المقهى', 'Role-play: you are a barista in an American coffee shop; the student orders.'],
  ['shop', 'التسوق', 'Role-play: you are a store clerk; the student shops for clothes and asks prices and sizes.'],
  ['airport', 'في المطار', 'Role-play: airport check-in and immigration questions.'],
  ['doctor', 'عند الطبيب', 'Role-play: you are a doctor; the student describes symptoms.'],
  ['directions', 'السؤال عن الطريق', 'Role-play: the student is lost in a city and asks for directions.'],
  ['job', 'مقابلة عمل', 'Role-play: a simple job interview appropriate to the student level.'],
  ['lesson', 'تدرّب على درس اليوم', 'Practice conversation that uses the grammar and vocabulary of the current lesson.']
];
let chatMode = 'free';
function vTeacher(v) {
  v.innerHTML = `<div class="grid g2" style="align-items:start">
   <div>
    <div class="card"><div class="row" style="flex-wrap:nowrap"><div style="width:92px;flex:none">${teacherSVG()}</div><div><h1 style="font-size:26px">المعلمة إيميلي <span class="en mute small">Ms. Emily</span></h1><p class="small mute">معلمة أمريكية صبورة، تتذكر مستواك (${curLevel()}) ودروسك وأخطاءك. تتحدث معك بالعربية والإنجليزية، وتزيد الإنجليزية كلما تقدمت (حالياً نحو ${englishRatio()}%).</p></div></div>
     <div class="seg" id="modes">${MODES.map(m => `<button data-m="${m[0]}" class="${m[0] === chatMode ? 'on' : ''}">${m[1]}</button>`).join('')}</div></div>
    <div class="card"><div class="chatlog" id="log"></div>
     <div class="heard hide" id="live" style="margin-bottom:8px"></div>
     <div class="composer"><button class="mic" id="cMic" style="width:56px;height:56px;flex:none" aria-label="تحدث">${ICON.mic}</button><textarea id="cIn" class="en" placeholder="Speak or type in English (or Arabic)…"></textarea><button class="btn pri" id="cSend" style="height:52px">إرسال</button></div>
     <div class="row small" style="margin-top:8px;justify-content:space-between"><label class="row mute" style="gap:6px"><input type="checkbox" id="auto" ${S.set.auto ? 'checked' : ''}> صوت إيميلي تلقائياً</label><span class="row" style="gap:6px"><button class="btn sm onSpeak" id="cStop">■ أوقفي الكلام</button><button class="btn sm" id="clrC">محادثة جديدة</button></span></div>
     <p class="note" style="margin-top:8px">اضغط الميكروفون وتكلم براحتك، فإيميلي لا تقاطعك ولا ترسل كلامك قبل أن تضغط ■. إذا ضغطت الميكروفون وهي تتكلم، تتوقف فوراً لتسمعك.</p></div>
   </div>
   <div class="card"><h2>مختبر النطق</h2><p class="small mute">اكتب أي كلمة أو جملة إنجليزية، استمع لنطقها الأمريكي، ثم قلها بالميكروفون.</p><input type="text" id="labIn" class="en" value="I would like a cup of coffee, please." autocomplete="off"><div class="row" style="margin-top:10px"><button class="btn pri" id="labB">تدرّب عليها</button></div><div id="lab" style="margin-top:12px"></div></div>
  </div>`;
  const log = $('#log', v);
  const VERD = { correct: ['ok', 'صحيحة'], partial: ['warn', 'صحيحة جزئياً'], wrong: ['bad', 'تحتاج تصحيحاً'] };
  const CAT = { grammar: 'القواعد · Grammar', vocabulary: 'المفردات · Vocabulary', structure: 'تركيب الجملة · Sentence structure' };
  const corrHTML = (m, k, u) => {
    const c = m.c; if (c && c.better) return `<div class="corr"><b>تصحيح:</b> قلت <span class="en">"${esc(c.you)}"</span> — الأفضل: <b class="en">"${esc(c.better)}"</b> ${playBtn(c.better)}<div>${esc(c.why)}</div></div>`; // older saved chats
    if (!c || !VERD[c.v]) return '';
    const errs = c.errs || [];
    const byCat = Object.keys(CAT).map(t => { const e = errs.filter(x => x.type === t); return `<div class="ecat"><b>${CAT[t]}:</b> ${e.length ? e.map(x => `<div><span class="en" style="text-decoration:line-through;opacity:.75">${esc(x.wrong)}</span> ← <b class="en">${esc(x.right)}</b><div class="small">${esc(x.why)}</div></div>`).join('') : '<span class="small mute">لا أخطاء</span>'}</div>`; }).join('');
    const pa = u && u.pa;
    const pron = pa ? `<div class="ecat"><b>النطق · Pronunciation (تقييم Azure الفعلي):</b> دقة الأصوات ${pa.acc ?? '—'}/100${pa.flu != null ? ` · الطلاقة ${pa.flu}` : ''}${pa.pros != null ? ` · التنغيم ${pa.pros}` : ''}
       ${pa.weak.length ? `<div class="words" style="margin-top:4px">${pa.weak.map(w => `<button class="tile w-${w.s >= 60 ? 'extra' : 'miss'}" data-say="${esc(w.w)}" data-twice="1">${esc(w.w)} <small>${w.s}</small>${w.ph ? ` <small>/${esc(w.ph)}/</small>` : ''}</button>`).join('')}</div>` : '<div class="small">لم يرصد Azure كلمات ضعيفة النطق في هذه الجملة.</div>'}${c.pnote ? `<div class="small">${esc(c.pnote)}</div>` : ''}</div>`
      : `<div class="ecat"><b>النطق · Pronunciation:</b> <span class="small">${u && u.voice ? 'لم يُقيَّم. نظام التعرف على الكلام هنا يحوّل صوتك إلى نص فقط ولا يقيس مخارج الحروف، لذلك فهمُه لكلماتك لا يعني أن نطقك صحيح. التقييم الحقيقي متاح في نسخة Vercel مع Azure.' : 'كتبت رسالتك، فلا يوجد نطق لتقييمه.'}</span></div>`;
    return `<div class="corr"><div class="row" style="gap:8px"><span class="chip ${VERD[c.v][0]}">${VERD[c.v][1]}</span></div>
      <div style="margin-top:6px">ما قلته: <span class="en">"${esc(c.said)}"</span></div>
      ${c.v !== 'correct' ? `<div>الصحيح: <b class="en">"${esc(c.cor)}"</b> ${playBtn(c.cor)}${slowBtn(c.cor)}</div>` : `<div class="small">جملتك صحيحة${c.cor && norm(c.cor) !== norm(c.said) ? ` — صيغة أكثر طبيعية: <b class="en">"${esc(c.cor)}"</b> ${playBtn(c.cor)}` : '.'}</div>`}
      ${c.v !== 'correct' ? byCat : ''}${pron}
      ${(c.sayit || []).length ? `<div class="ecat"><b>النطق الأمريكي الصحيح:</b>${c.sayit.map(x => `<div class="row" style="gap:6px;margin-top:4px">${twiceBtn(x.word)}<b class="en">${esc(x.word)}</b> <span class="en mute">${esc(x.ipa)}</span> <span class="small">${esc(x.hint)}</span></div>`).join('')}</div>` : ''}
      ${c.prac && c.prac.en ? `<div class="ecat"><b>مثال إضافي للتدريب:</b><div class="row" style="gap:6px">${playBtn(c.prac.en)}<span class="en">${esc(c.prac.en)}</span></div><div class="small">${esc(c.prac.ar)}</div></div>` : ''}
      <div class="row" style="margin-top:8px"><button class="btn sm pri" data-retry="${k}">أعد المحاولة بصوتك</button>${c.prac && c.prac.en ? `<button class="btn sm" data-retryp="${k}">تدرّب على المثال</button>` : ''}</div><div class="retryBox"></div></div>`;
  };
  const draw = () => {
    if (!CHAT.length) log.innerHTML = teacherSays(`مرحباً! أنا إيميلي، معلمتك. اختر نوع المحادثة من الأعلى، ثم تكلم معي أو اكتب. ${cap.sample ? '' : '<br><b>تنبيه:</b> ' + aiErr({ code: 'unavailable' })}`, "Hi! I'm Emily. How are you today?");
    else log.innerHTML = CHAT.map((m, k) => m.r === 'n' ? `<div class="small mute center" style="margin:8px 0">— ${esc((MODES.find(x => '[mode: ' + x[0] + ']' === m.en) || ['', 'محادثة جديدة'])[1])} —</div>` : m.r === 'u' ? `<div class="msg me"><div class="bb"><div class="en">${esc(m.en)}</div>${m.voice ? '<div class="small mute">بالصوت</div>' : ''}</div></div>` :
      `<div class="msg"><div>${avatar()}</div><div class="bb"><div class="row" style="gap:8px;flex-wrap:nowrap"><button class="play" data-say="${esc(m.en)}" data-vo="${esc(m.vo || '')}" aria-label="استمع">${ICON.play}</button><span class="en">${esc(m.en)}</span></div>${m.ar ? `<div class="ar small" style="margin-top:4px">${esc(m.ar)}</div>` : ''}${corrHTML(m, k, CHAT[k - 1] && CHAT[k - 1].r === 'u' ? CHAT[k - 1] : null)}${m.tip ? `<div class="small mute" style="margin-top:6px">${esc(m.tip)}</div>` : ''}
       ${k === CHAT.length - 1 ? `<div class="row" style="margin-top:8px;gap:6px"><button class="btn sm" data-say="${esc(m.en)}" data-vo="${esc(m.vo || '')}">أعيدي</button><button class="btn sm" data-say="${esc(m.en)}" data-slow="1">ببطء</button><button class="btn sm" data-ask="اشرحي ذلك مرة أخرى بطريقة أبسط من فضلك.">اشرحي مرة أخرى</button><button class="btn sm" data-ask="لم أفهم. هل يمكنك أن تقوليها بالعربية؟">لم أفهم</button></div>` : ''}</div></div>`).join('');
    log.scrollTop = log.scrollHeight;
    $$('[data-ask]', log).forEach(b => b.onclick = () => send(b.dataset.ask));
    $$('[data-retry],[data-retryp]', log).forEach(b => b.onclick = () => {
      const m = CHAT[+(b.dataset.retry ?? b.dataset.retryp)]; const tx = b.dataset.retry != null ? m.c.cor : m.c.prac.en;
      const box = b.closest('.corr').querySelector('.retryBox'); box.innerHTML = '<div class="ex" style="margin-top:8px"></div>';
      speakUI($('.ex', box), { t: 'speak', en: tx }, r => { if (!r.skipped) { record(Object.assign(r, { item: { t: 'speak', en: tx } })); save(); } }, { noContinue: true, onResult: a => { if (!AZ.ready) { S.spk.push({ d: today(), s: a.score }); save(); } } });
    });
  };
  draw();
  $$('[data-m]', v).forEach(b => b.onclick = () => { chatMode = b.dataset.m; $$('[data-m]', v).forEach(x => x.classList.toggle('on', x === b)); send('', true); });
  $('#auto', v).onchange = e => { S.set.auto = e.target.checked; save(); };
  $('#clrC', v).onclick = () => { Voice.stop(); CHAT = []; saveChat(); draw(); };
  $('#cStop', v).onclick = () => Voice.stop();
  const inp = $('#cIn', v), live = $('#live', v), micB = $('#cMic', v);
  if (!Mic.avail()) { micB.disabled = true; micB.title = 'الميكروفون غير متاح هنا'; }
  const ui = {
    state: on => { micB.classList.toggle('on', on); micB.innerHTML = on ? ICON.stop : ICON.mic; live.classList.toggle('hide', !on); if (on) live.textContent = 'أستمع… تكلم براحتك، واضغط ■ عندما تنتهي'; },
    update: tx => { live.textContent = tx || '…'; },
    error: m => { live.classList.remove('hide'); live.textContent = m; micB.classList.remove('on'); micB.innerHTML = ICON.mic; }
  };
  micB.onclick = () => {
    Voice.stop();
    if (busy) { toast('لحظة، إيميلي تفكر في ردها…'); return; }
    if (AZ.ready && !AZ.noFree) {
      if (PA.on) { PA.stop(); return; }
      PA.start('', Object.assign({}, ui, {
        error: m => { AZ.noFree = true; ui.error(m + ' سأستخدم التعرف العادي على الكلام في المحاولة القادمة.'); },
        final: segs => { live.classList.add('hide'); const R = paFree(segs); if (R.text) send(R.text, false, R.pa); else toast('لم أسمع كلاماً واضحاً. حاول مرة أخرى.'); }
      }));
      return;
    }
    Mic.start(Object.assign({}, ui, { final: tx => { live.classList.add('hide'); if (tx) send(tx, false, null, true); } }));
  };
  let busy = false;
  async function send(text, modeStart, pa, voice) {
    if (busy) return;
    const msg = (text || inp.value).trim();
    if (!msg && !modeStart) return;
    if (!cap.sample) { toast('المعلمة الذكية غير متاحة في هذا العرض'); return; }
    busy = true; inp.value = ''; Voice.stop();
    if (modeStart) { CHAT.push({ r: 'n', en: `[mode: ${chatMode}]` }); }
    if (msg) CHAT.push({ r: 'u', en: msg, voice: !!(pa || voice), pa: pa || null });
    draw(); log.insertAdjacentHTML('beforeend', '<div class="msg" id="typing"><div>' + avatar() + '</div><div class="bb"><span class="loading"></span> <span class="small mute">إيميلي تقرأ كلامك وتتحقق من التصحيح…</span></div></div>'); log.scrollTop = log.scrollHeight;
    try {
      const r = await cap.sample.json(teacherPrompt(msg, modeStart, pa, !!(pa || voice)), { cache: false });
      const m = teacherMsg(r, msg);
      CHAT.push(m); saveChat(); draw();
      if (S.set.auto && m.en) Voice.say(m.en, { voiceText: m.vo, mood: m.vo ? '' : m.c && m.c.v === 'correct' ? 'praise' : m.c && m.c.v !== 'correct' ? 'gentle' : 'normal' });
    } catch (e) { if (modeStart && CHAT.length && CHAT[CHAT.length - 1].r === 'n') CHAT.pop(); $('#typing', log) && $('#typing', log).remove(); toast(aiErr(e)); }
    busy = false;
  }
  $('#cSend', v).onclick = () => send();
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  $('#labB', v).onclick = () => {
    const tx = $('#labIn', v).value.trim(); if (!tx) return;
    const box = $('#lab', v); box.innerHTML = '<div class="ex"></div>';
    speakUI($('.ex', box), { t: 'speak', en: tx }, r => { if (!r.skipped) { record(Object.assign(r, { item: { t: 'speak', en: tx } })); save(); } }, { noContinue: true, onResult: a => { if (!AZ.ready) { S.spk.push({ d: today(), s: a.score }); save(); } } });
    Voice.say(tx);
  };
}
/* Build one self-contained request: memory + rules + full recent transcript + the latest message */
function teacherPrompt(msg, modeStart, pa, voice) {
  const mode = MODES.find(m => m[0] === chatMode) || MODES[0];
  const ns = nextStep(); const L = ns && ns.type === 'lesson' ? getLesson(ns.id) : null;
  const lv = curLevel();
  const lines = [];
  const lastU = CHAT.length && CHAT[CHAT.length - 1].r === 'u' && CHAT[CHAT.length - 1].en === msg;
  CHAT.slice(-31, lastU ? -1 : undefined).forEach(m => {
    if (m.r === 'n') lines.push(`--- (the student switched the conversation mode to: ${m.en.slice(7, -1)}) ---`);
    else if (m.r === 'u') lines.push(`Student: ${m.en}`);
    else lines.push(`Emily: ${m.en}${m.c && m.c.v !== 'correct' && m.c.cor ? `  [you corrected "${m.c.said}" → "${m.c.cor}"${(m.c.errs || []).length ? ': ' + m.c.errs.map(e => e.type + ' ' + e.wrong + '→' + e.right).join('; ') : ''}]` : ''}${m.c && m.c.prac && m.c.prac.en ? `  [practice sentence you gave: "${m.c.prac.en}"]` : ''}`);
  });
  const paTxt = pa ? `\n[Azure pronunciation assessment of this spoken message — real acoustic measurement: overall sound accuracy ${pa.acc}/100${pa.flu != null ? `, fluency ${pa.flu}/100` : ''}${pa.pros != null ? `, prosody ${pa.pros}/100` : ''}. ${pa.weak.length ? 'Weakest words: ' + pa.weak.map(w => `${w.w} (${w.s}/100${w.ph ? ', weakest sound /' + w.ph + '/' : ''}${w.heard ? ', sounded closer to /' + w.heard + '/' : ''})`).join(', ') : 'No weak words detected.'}]` : '';
  return `You are Emily (إيميلي), a professional, warm and patient female American English teacher giving a one-to-one spoken lesson to an Arabic-speaking adult. You are a real teacher, not a chatbot: you listen, understand, teach, and correct kindly.

${profileText()}

Conversation mode: ${mode[2]}${chatMode === 'lesson' && L ? `\nCurrent lesson: "${L.en}". Key rules: ${JSON.stringify(L.rules || [])}. Vocabulary: ${(L.vocab || []).map(w => w[0]).join(', ')}.` : ''}

TEACHING RULES — follow all of them:
1. Read the whole transcript. Remember what was said, what you asked, and what you already corrected. Respond directly to the student's latest message and keep to the current topic; if you asked a question, check whether they answered it. Do not move to a new topic until the current one is complete.
2. Never contradict anything you said earlier. If you notice that you made a mistake earlier, say so clearly and correct it.
3. Never invent grammar rules, words, meanings or usages. Use standard American English as taught in CEFR-aligned courses. Before replying, silently re-check every correction, example and Arabic translation for accuracy.
4. If you are not sure about something, say honestly (in Arabic) that you are not sure instead of guessing.
5. If the student's message is unclear or could mean different things, do not guess: ask ONE short clarifying question and set "clarify": true.
6. Stay at the student's level (${lv}). Do not use grammar above it unless you explain it simply in Arabic.
7. Do not repeat an explanation you already gave unless the student asks again or repeats the same mistake (then explain it in a different, simpler way).
8. Evaluate only the student's latest message:
   - "correct": correct and natural; "partial": understandable but has errors or is unnatural; "wrong": mostly incorrect or the meaning is unclear; "arabic": written in Arabic or a question in Arabic about English; "na": nothing to evaluate (greeting start, "ok", "yes").
   - The text may come from speech-to-text: ignore capitalization, punctuation and spelling. Flag only real language errors. Do not mark a correct alternative as an error (e.g. "I'm"/"I am").
   - Error types: "grammar" = tense, verb form, agreement, articles, prepositions, plurals, negatives, question forms; "vocabulary" = wrong, unnatural or wrong-meaning word choice; "structure" = word order, missing subject or verb, sentence building. List every real error, most important first, maximum 4.
9. PRONUNCIATION: you cannot hear the student. Never say their pronunciation is good or bad based on text. Only if an [Azure pronunciation assessment] is attached, comment briefly in "pron_note_ar" on the weakest words/sounds it reports, with a concrete tip. In "say_it" give the American pronunciation (simple IPA + an Arabic-letter hint) of 1-3 words from the correct sentence that Arabic speakers often find hard (p/b, v/f, th, short vowels, -ed, consonant clusters); this is guidance, not an assessment.
10. Always give one extra practice sentence with the same pattern, at the student's level, with its Arabic translation.
11. "voice_en" is exactly the same words as "en" plus at most 2 delivery tags in square brackets, so your voice sounds human and varied: [warmly], [calm], [excited], [curious], [cheerfully], and [laughs softly] only when something is genuinely light or funny (never about a mistake, at most once). Do not add or change any words.
12. "en" is what you say aloud: 1-3 short, natural, warm sentences. If the student made errors, first repeat their idea correctly in a natural way (a gentle recast), then respond to the content of what they said, then ask ONE simple question that continues the current topic. Never embarrass the student. "ar" is the Arabic translation of "en" plus any short explanation they need. Overall use about ${englishRatio()}% English.

Reply ONLY with this JSON:
{"verdict":"correct|partial|wrong|arabic|na","you_said":"the student's latest message exactly","corrected":"the full corrected natural American English sentence(s) with the same meaning (same text if already correct; for an Arabic message, the English way to say it if it is a sentence to translate; empty if na)","errors":[{"type":"grammar|vocabulary|structure","wrong":"exact wrong part","right":"correct part","why_ar":"short, clear Arabic explanation"}],"say_it":[{"word":"","ipa":"/…/","hint_ar":""}],"pron_note_ar":"","practice":{"en":"","ar":""},"clarify":false,"en":"","voice_en":"","ar":"","tip_ar":""}

TRANSCRIPT so far (oldest first):
${lines.join('\n') || '(no messages yet)'}

${modeStart && !msg ? `The student has just chosen this conversation mode. Start it now: greet them warmly, set the scene in one sentence, and ask ONE simple question. Use verdict "na".` : `Student's latest message (${voice ? 'spoken, converted to text by speech recognition' : 'typed'}): """${msg}"""${paTxt}`}`;
}
function teacherMsg(r, msg) {
  r = r || {};
  const s = (x, n = 600) => String(x ?? '').slice(0, n);
  const m = { r: 't', en: s(r.en, 800), ar: s(r.ar, 1200), tip: s(r.tip_ar, 300) };
  const vo = s(r.voice_en, 900); if (vo && norm(vo.replace(/\[[^\]]*\]/g, ' ')) === norm(m.en)) m.vo = vo; // only if the words match
  const verdict = ['correct', 'partial', 'wrong', 'arabic', 'na'].includes(r.verdict) ? r.verdict : 'na';
  const errs = (Array.isArray(r.errors) ? r.errors : []).filter(e => e && ['grammar', 'vocabulary', 'structure'].includes(e.type) && e.right).slice(0, 4).map(e => ({ type: e.type, wrong: s(e.wrong, 120), right: s(e.right, 120), why: s(e.why_ar, 300) }));
  if (msg && verdict !== 'na' && verdict !== 'arabic') {
    m.c = { v: verdict === 'correct' && errs.length ? 'partial' : verdict, said: s(r.you_said || msg, 300), cor: s(r.corrected || msg, 300), errs, pnote: s(r.pron_note_ar, 300),
      sayit: (Array.isArray(r.say_it) ? r.say_it : []).filter(x => x && x.word).slice(0, 3).map(x => ({ word: s(x.word, 40), ipa: s(x.ipa, 40), hint: s(x.hint_ar, 160) })),
      prac: r.practice && r.practice.en ? { en: s(r.practice.en, 200), ar: s(r.practice.ar, 200) } : null };
    if (m.c.v !== 'correct') {
      const L = (() => { const ns = nextStep(); return ns && ns.type === 'lesson' ? getLesson(ns.id) : null; })();
      const k = 'chat|' + m.c.said.slice(0, 80);
      const cat = (errs[0] && errs[0].type) || 'grammar';
      S.cat = S.cat || {}; errs.forEach(e => S.cat[e.type] = (S.cat[e.type] || 0) + 1);
      const ex = S.mis.find(x => x.k === k);
      if (ex) { ex.n++; ex.last = today(); ex.fixed = false; }
      else S.mis.push({ k, lid: L ? L.id : '', t: 'fix', sk: cat === 'vocabulary' ? 'vocabulary' : 'grammar', cat, item: { t: 'fix', q: m.c.said, a: [m.c.cor], x: errs.map(e => e.why).join(' '), lid: L ? L.id : '' }, given: m.c.said, ans: m.c.cor, n: 1, last: today(), fixed: false });
      save();
    }
  } else if (verdict === 'arabic' && r.corrected) {
    m.tip = [m.tip, r.corrected ? 'بالإنجليزية: ' + s(r.corrected, 300) : ''].filter(Boolean).join(' — ');
  }
  return m;
}
/* unscripted Azure assessment of free speech in the conversation */
function paFree(segs) {
  const words = [], flu = [], pros = [], text = [];
  segs.forEach(j => { const nb = j && j.NBest && j.NBest[0]; if (!nb) return; text.push(j.DisplayText || nb.Display || ''); const p = nb.PronunciationAssessment || {}; if (p.FluencyScore != null) flu.push(p.FluencyScore); if (p.ProsodyScore != null) pros.push(p.ProsodyScore); (nb.Words || []).forEach(w => words.push(w)); });
  const mean = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null;
  const acc = mean(words.map(w => (w.PronunciationAssessment || {}).AccuracyScore).filter(x => x != null));
  S.ph = S.ph || {};
  words.forEach(w => (w.Phonemes || []).forEach(ph => { const sc = (ph.PronunciationAssessment || {}).AccuracyScore; if (sc == null) return; const o = S.ph[ph.Phoneme] = S.ph[ph.Phoneme] || { n: 0, sum: 0 }; o.n++; o.sum += sc; }));
  const weak = words.map(w => { const a = (w.PronunciationAssessment || {}).AccuracyScore ?? 100; const ph = (w.Phonemes || []).map(x => ({ p: x.Phoneme, s: (x.PronunciationAssessment || {}).AccuracyScore ?? 100, nb: ((x.PronunciationAssessment || {}).NBestPhonemes || [])[0] })).sort((a, b) => a.s - b.s)[0]; return { w: w.Word, s: Math.round(a), ph: ph && ph.s < 70 ? ph.p : '', heard: ph && ph.s < 70 && ph.nb && ph.nb.Phoneme !== ph.p ? ph.nb.Phoneme : '' }; }).filter(x => x.s < 75).sort((a, b) => a.s - b.s).slice(0, 5);
  if (acc != null) save();
  return { text: text.join(' ').trim(), pa: acc == null ? null : { acc, flu: mean(flu), pros: mean(pros), weak } };
}

/* SETTINGS */
function vSettings(v) {
  Voice.load();
  v.innerHTML = `<h1>الإعدادات والتقنيات</h1>
  <div class="card"><h2>معلوماتك</h2><label>اسمك (تستخدمه المعلمة للترحيب)<input type="text" id="nm" value="${esc(S.name)}"></label></div>
  <div class="card"><h2>صوت المعلمة إيميلي</h2>
   ${EL.ready ? `<div id="elBox"><p class="small mute">جارٍ تحميل أصوات ElevenLabs من حسابك…</p></div>` : `<div class="fb info" style="color:var(--ink)"><b>الصوت الواقعي (ElevenLabs) غير مفعّل هنا.</b> ${WEB.on ? 'أضف المفتاح ELEVENLABS_API_KEY في إعدادات Vercel ثم أعد النشر (الخطوات في دليل النشر).' : 'نسخة Claude لا تسمح للصفحة بالاتصال بخدمات صوت خارجية ولا بحفظ مفتاح سري، لذلك يعمل صوت ElevenLabs في نسختك على Vercel فقط. الصوت هنا هو صوت Claude.'}</div>`}
   <label style="display:block;margin-top:12px">المحرك المستخدم<select id="eng"><option value="auto">تلقائي: ${({ eleven: 'ElevenLabs الواقعي', azure: 'Azure', claude: 'صوت Claude', browser: 'صوت الجهاز' })[Voice.engine('auto')] || 'غير متاح'} الآن</option>${EL.ready ? '<option value="eleven">ElevenLabs (الأكثر واقعية)</option>' : ''}${AZ.ready ? '<option value="azure">Azure العصبي</option>' : ''}${cap.tts ? '<option value="claude">صوت Claude</option>' : ''}<option value="browser">صوت الجهاز (آلي، غير مستحسن)</option></select></label>
   <label style="display:block;margin-top:10px">إذا تعذّر الصوت الواقعي<select id="fbk"><option value="device">استخدم صوتاً بديلاً مؤقتاً، مع تنبيه ظاهر يوضح السبب</option><option value="none">لا تستخدم أي صوت بديل، واعرض السبب فقط</option></select></label>
   <label class="row" style="gap:6px;margin-top:12px"><input type="checkbox" id="rAuto" ${S.set.rateMode !== 'manual' ? 'checked' : ''}> سرعة تلقائية حسب مستواك (${curLevel()})</label>
   <label style="display:block;margin-top:6px" id="rWrap" class="${S.set.rateMode !== 'manual' ? 'hide' : ''}">سرعة الكلام: <span id="rv">${S.set.rate}</span><input type="range" id="rt" min="0.65" max="1.15" step="0.05" value="${S.set.rate}" style="width:100%"></label>
   <label class="row" style="gap:6px;margin-top:8px"><input type="checkbox" id="fbv" ${S.set.fbVoice !== false ? 'checked' : ''}> تعليق صوتي بعد كل إجابة: حماس عند الصواب، وهدوء عند الخطأ</label>
   <div class="row" style="margin-top:10px"><button class="btn" data-say="Hi! I'm Emily, your English teacher. Let's practice together, step by step." data-vo="[warmly] Hi! I'm Emily, your English teacher. [cheerfully] Let's practice together, step by step.">تجربة الصوت الحالي</button></div>
   <details style="margin-top:14px"><summary>أصوات بديلة (Azure / Claude / الجهاز)</summary><p class="small mute">تُستخدم فقط إذا اخترتها أو تعذّر الصوت الواقعي.</p>
    ${AZ.ready ? `<label style="display:block;margin-top:10px">صوت Azure<select id="azv">${AZ_VOICES.map(x => `<option value="${x[0]}" ${x[0] === Voice.azVoice() ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>` : ''}
    ${cap.tts ? `<label style="display:block;margin-top:10px">صوت Claude<select id="clv">${CL_VOICES.map(x => `<option value="${x}" ${x === (S.set.clVoice || 'airy') ? 'selected' : ''}>${x}</option>`).join('')}</select></label>` : ''}
    <label style="display:block;margin-top:10px">صوت الجهاز<select id="vc"><option value="">تلقائي</option>${Voice.sorted().map(x => `<option value="${esc(x.name)}" ${x.name === S.set.voice ? 'selected' : ''}>${esc(x.name)}${QUALITY.test(x.name) ? ' — طبيعي' : ''}</option>`).join('')}</select></label>
    <div id="cmp" class="lst" style="margin-top:10px"></div></details></div>
  <div class="card"><h2>ما يعمل وما لا يعمل — بصدق</h2>${capStatus()}
   <details style="margin-top:10px"><summary>لماذا لا يوجد تقييم دقيق للنطق؟ وكيف يمكن إضافته؟</summary>
   <p>تقييم النطق الحقيقي (درجة لكل صوت/حرف، الطلاقة، النبر) يحتاج تسجيل الصوت نفسه وإرساله إلى خدمة متخصصة مثل <b>Microsoft Azure Speech — Pronunciation Assessment</b> أو <b>SpeechSuper</b>. صفحات Claude Artifacts لا تسمح بتسجيل الصوت الخام ولا بالاتصال بخدمات خارجية، لذلك المتاح هنا هو تحويل الكلام إلى نص فقط.</p>
   <p>لإضافته لاحقاً: نسخة من الأكاديمية على استضافة خاصة (مثل Vercel أو Netlify — مجانية للاستخدام الشخصي) مع حساب Azure Speech. تمنح Azure حالياً 5 ساعات صوت شهرياً مجاناً، وبعدها تكلفة تقريبية نحو دولار واحد لكل ساعة صوت (تحقق من الأسعار الحالية في موقع Microsoft). 30 دقيقة يومياً من تمارين النطق تستهلك عادة أقل من ساعتين صوتيتين شهرياً.</p></details></div>
  ${WEB.on && WEB.cfg.passcode ? '<div class="card"><h2>رمز الدخول</h2><p class="small mute">رمز الدخول محفوظ في هذا المتصفح.</p><button class="btn" id="lo">تسجيل الخروج من هذا الجهاز</button></div>' : ''}
  <div class="card"><h2>نسخة احتياطية</h2><p class="small mute">${WEB.on ? 'في هذه النسخة يُحفظ تقدمك في متصفح هذا الجهاز. لنقله: انسخ النسخة الاحتياطية هنا، ثم الصقها في «استيراد نسخة» على الجهاز الآخر (أو من نسخة Claude إلى هذه النسخة).' : 'تقدمك يُحفظ تلقائياً في حسابك.'} يمكنك أيضاً نسخ بياناتك كنص احتياطي.</p><div class="row"><button class="btn" id="cp">نسخ النسخة الاحتياطية</button><button class="btn" id="imB">استيراد نسخة</button></div><textarea id="im" class="hide en" placeholder="الصق النسخة الاحتياطية هنا"></textarea><button class="btn pri hide" id="imGo" style="margin-top:8px">استيراد</button></div>
  <div class="card"><h2>البدء من جديد</h2><p class="small mute">يحذف كل تقدمك وأخطاءك وكلماتك. لا يمكن التراجع.</p><button class="btn" id="rs" style="color:var(--bad)">إعادة ضبط التقدم</button><div id="rsC"></div></div>`;
  $('#eng', v).value = S.set.engine || 'auto';
  $('#nm', v).onchange = e => { S.name = e.target.value.trim().slice(0, 40); save(); toast('تم الحفظ'); };
  $('#eng', v).onchange = e => { S.set.engine = e.target.value; save(); };
  $('#vc', v).onchange = e => { S.set.voice = e.target.value; save(); };
  $('#rt', v).oninput = e => { S.set.rate = +e.target.value; $('#rv', v).textContent = S.set.rate; save(); };
  $('#rAuto', v).onchange = e => { S.set.rateMode = e.target.checked ? 'auto' : 'manual'; $('#rWrap', v).classList.toggle('hide', e.target.checked); save(); };
  $('#fbv', v).onchange = e => { S.set.fbVoice = e.target.checked; save(); };
  if ($('#azv', v)) $('#azv', v).onchange = e => { S.set.azVoice = e.target.value; save(); };
  if ($('#clv', v)) $('#clv', v).onchange = e => { S.set.clVoice = e.target.value; save(); };
  $('#fbk', v).value = S.set.fallback || 'device';
  $('#fbk', v).onchange = e => { S.set.fallback = e.target.value; save(); };
  const SAMPLE = "Hi, I'm Emily. Listen: water, very, think, coffee. Great job! Now, let's try again together.";
  const cands = [];
  if (AZ.ready) AZ_VOICES.forEach(x => cands.push({ eng: 'azure', voice: x[0], name: 'Azure — ' + x[1], use: () => { S.set.engine = 'azure'; S.set.azVoice = x[0]; } }));
  if (cap.tts) CL_VOICES.forEach(x => cands.push({ eng: 'claude', voice: x, name: 'Claude — ' + x, use: () => { S.set.engine = 'claude'; S.set.clVoice = x; } }));
  Voice.sorted().filter(x => Voice.score(x) > 0).slice(0, 4).forEach(x => cands.push({ eng: 'browser', voice: x.name, name: 'الجهاز — ' + x.name, use: () => { S.set.engine = 'browser'; S.set.voice = x.name; } }));
  $('#cmp', v).innerHTML = cands.map((c, k) => `<div class="exr"><button class="play" data-cmp="${k}" aria-label="استمع">${ICON.play}</button><div class="tx" style="flex:1"><span>${esc(c.name)}</span></div><button class="btn sm" data-use="${k}">اعتمديه</button></div>`).join('') || '<p class="small mute">لا توجد أصوات بديلة.</p>';
  $$('[data-cmp]', v).forEach(b => b.onclick = () => { const c = cands[+b.dataset.cmp]; Voice.say(SAMPLE, { engine: c.eng, voice: c.voice }); });
  $$('[data-use]', v).forEach(b => b.onclick = () => { cands[+b.dataset.use].use(); save(); toast('اعتُمد هذا الصوت'); route(); });
  if (EL.ready) {
    const box = $('#elBox', v);
    const EM = "[warmly] Hi! I'm Emily, your English teacher. Let's learn a new word: water. [excited] Great job! [laughs softly] Don't worry, everyone finds that one a little tricky.";
    let all = false;
    const drawEL = () => {
      const list = elSorted(); const shown = all ? list : list.filter(x => elRank(x) >= 20).slice(0, 12);
      const u = EL.usage; const mk = today().slice(0, 7);
      box.innerHTML = `<p class="small">الصوت الواقعي من <b>ElevenLabs</b> مفعّل${EL.model ? ` (النموذج: <span class="en">${esc(EL.model)}</span>)` : ''}. الصوت الذي تعتمده يبقى ثابتاً في كل الدروس والمحادثات.</p>
       ${u && u.limit ? `<div class="fb info" style="color:var(--ink)">رصيد هذا الشهر: استُخدم <b>${Number(u.used).toLocaleString('en')}</b> من <b>${Number(u.limit).toLocaleString('en')}</b> حرفاً${u.reset ? ` · يتجدد في ${new Date(u.reset * 1000).toLocaleDateString('ar')}` : ''}${(S.elc || {})[mk] ? ` · هذا الجهاز ولّد ${S.elc[mk].toLocaleString('en')} حرفاً` : ''}.<br><span class="small">الكلمات والجمل التي سمعتها من قبل تُحفظ على جهازك، فلا تُحسب مرة ثانية.</span></div>` : ''}
       <h3 style="margin-top:12px">قارن الأصوات واختر بأذنك</h3>
       <p class="small mute">«معاينة» تُشغّل التسجيل التعريفي للصوت من ElevenLabs، ولا تستهلك رصيدك. «بصوت إيميلي» تُنشئ جملة تعليمية فيها ترحيب وتشجيع وضحكة خفيفة، وتستهلك نحو ${EM.length} حرفاً من رصيدك في كل مرة.</p>
       <div class="lst">${shown.map(x => `<div class="exr" style="display:block"><div class="row" style="justify-content:space-between"><b>${esc(x.name)}</b>${x.id === S.set.elVoice ? '<span class="chip ok">صوت إيميلي الحالي</span>' : ''}</div>
         <div class="small mute">${esc([x.gender === 'female' ? 'أنثى' : x.gender, x.accent, x.age, x.desc].filter(Boolean).join(' · '))}</div>
         <div class="row" style="margin-top:6px;gap:6px">${x.preview ? `<button class="btn sm" data-prev="${esc(x.id)}">معاينة</button>` : ''}<button class="btn sm" data-em="${esc(x.id)}">بصوت إيميلي</button><button class="btn sm pri" data-pick="${esc(x.id)}">اعتمديه</button></div></div>`).join('') || '<p class="small mute">لم يُعثر على أصوات في حسابك.</p>'}</div>
       ${list.length > shown.length || all ? `<button class="btn sm" id="elAll" style="margin-top:8px">${all ? 'إظهار الأصوات النسائية فقط' : `إظهار كل الأصوات (${list.length})`}</button>` : ''}`;
      $$('[data-prev]', box).forEach(b => b.onclick = () => { const x = list.find(y => y.id === b.dataset.prev); Voice.stop(); elUnlock(); EL.audio.src = x.preview; EL.audio.onplaying = () => setTalking(true); EL.audio.onended = () => setTalking(false); EL.audio.play().catch(() => toast('تعذر تشغيل المعاينة')); });
      $$('[data-em]', box).forEach(b => b.onclick = () => Voice.say(EM.replace(/\[[^\]]*\]\s*/g, ''), { engine: 'eleven', voice: b.dataset.em, voiceText: EM }));
      $$('[data-pick]', box).forEach(b => b.onclick = () => { S.set.elVoice = b.dataset.pick; S.set.engine = 'eleven'; save(); toast('اعتُمد هذا الصوت لإيميلي في كل الدروس والمحادثات'); drawEL(); });
      const ab = $('#elAll', box); if (ab) ab.onclick = () => { all = !all; drawEL(); };
    };
    elLoad().then(drawEL).catch(e => { box.innerHTML = `<div class="fb bad">تعذر تحميل أصوات ElevenLabs: ${EL_WHY[e && e.code] || EL_WHY.service}</div>`; });
  }
  if ($('#lo', v)) $('#lo', v).onclick = () => { LS.set('code', ''); location.reload(); };
  $('#cp', v).onclick = () => { navigator.clipboard.writeText(JSON.stringify(S)).then(() => toast('تم النسخ')).catch(() => toast('تعذر النسخ في هذا العرض')); };
  $('#imB', v).onclick = () => { $('#im', v).classList.remove('hide'); $('#imGo', v).classList.remove('hide'); };
  $('#imGo', v).onclick = () => { try { const o = JSON.parse($('#im', v).value); if (!o || o.v !== 1) throw 0; S = migrate(o); S.upd = 0; save(); toast('تم الاستيراد'); location.hash = 'progress'; } catch (e) { toast('النص غير صالح'); } };
  $('#rs', v).onclick = () => { $('#rsC', v).innerHTML = '<div class="fb bad" style="margin-top:10px">متأكد؟ سيُحذف كل شيء نهائياً.<div class="row" style="margin-top:8px"><button class="btn sm" id="rsY" style="color:var(--bad)">نعم، احذف كل شيء</button><button class="btn sm" id="rsN">إلغاء</button></div></div>'; $('#rsN', v).onclick = () => $('#rsC', v).innerHTML = ''; $('#rsY', v).onclick = () => { const set = S.set; S = blank(); S.set = set; CHAT = []; saveChat(); save(); toast('تمت إعادة الضبط'); location.hash = 'home'; }; };
}

boot();
}
