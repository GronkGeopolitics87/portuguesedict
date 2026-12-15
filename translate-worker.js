// Sentence translation inside the page: OPUS-MT models (Helsinki-NLP, CC BY 4.0) run with
// transformers.js + ONNX Runtime Web, on the user's device. The model files come from this site
// (web/models/) when it has them, otherwise from Hugging Face (public copies; ~500 MB, cached by the browser).
//   pt/es -> en : opus-mt-ROMANCE-en
//   en -> pt/es : opus-mt-en-ROMANCE (target chosen with a >>xx<< token)
//   pt <-> es   : direct, opus-mt-tc-big-itc-itc (Helsinki-NLP, CC BY 4.0; ONNX export by OpenVoiceOS)
import { AutoTokenizer, AutoModelForSeq2SeqLM, Tensor, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";

env.allowLocalModels = true;   // web/models/<repo>/ first...
env.allowRemoteModels = true;  // ...then huggingface.co/<repo>
// Hugging Face repository of each model. The direct pt<->es one needs our converted copy (see README);
// It is online at huggingface.co/BennyB123/portuguesedict-opus-mt-tc-big-itc-itc (if it fails, pt<->es goes through English).
const REPO = {
  "opus-mt-ROMANCE-en": "Xenova/opus-mt-ROMANCE-en",
  "opus-mt-en-ROMANCE": "Xenova/opus-mt-en-ROMANCE",
  "opus-mt-tc-big-itc-itc": "BennyB123/portuguesedict-opus-mt-tc-big-itc-itc",
};
env.localModelPath = new URL("./models/", self.location).pathname; // a path, not a URL: the library treats URLs as remote
env.backends.onnx.wasm.wasmPaths = new URL("./vendor/", self.location).href;
env.backends.onnx.wasm.numThreads = 1;

const models = {};
function load(name) {
  if (!models[name]) {
    const id = REPO[name];
    const progress_callback = (p) => {
      if (p.status === "progress" && p.file.endsWith(".onnx")) {
        self.postMessage({ type: "loading", file: p.file, progress: Math.round(p.progress || 0) });
      }
    };
    models[name] = Promise.all([
      AutoTokenizer.from_pretrained(id),
      AutoModelForSeq2SeqLM.from_pretrained(id, { dtype: "q8", device: "wasm", progress_callback }),
    ]).then(([tok, model]) => ({ tok, model }));
    models[name].catch(() => delete models[name]); // try again next time (e.g. after going back online)
  }
  return models[name];
}

const TARGET = { pt: ">>pt_br<<", es: ">>es<<", en: null };

// Split into sentences so long texts translate well and keep their line breaks.
function pieces(text) {
  return text.split(/(\n+)/).map((block) =>
    /^\n+$/.test(block) ? block : block.match(/[^.!?…]+[.!?…]*["»”')\]]*\s*|.+$/g) || [block]);
}

// The library's Marian tokenizer splits ">>es<<" into loose characters, so the language token
// is put in front of the encoded sentence by hand.
async function run(name, sentences, langToken = null) {
  const { tok, model } = await load(name);
  const langId = langToken ? tok.get_vocab().get(langToken) : null;
  const out = [];
  for (const s of sentences) {
    const ids = Array.from(tok(s.trim()).input_ids.data, Number);
    if (langId != null) ids.unshift(langId);
    const input_ids = new Tensor("int64", BigInt64Array.from(ids.map(BigInt)), [1, ids.length]);
    const attention_mask = new Tensor("int64", new BigInt64Array(ids.length).fill(1n), [1, ids.length]);
    const gen = await model.generate({ input_ids, attention_mask, max_new_tokens: 400 });
    out.push(tok.batch_decode(gen, { skip_special_tokens: true })[0].trim());
  }
  return out;
}

// Translation memory: every translated sentence is kept in the browser (IndexedDB), so a sentence
// seen before (alone or inside a longer text) comes back instantly. It grows as the app is used.
const memory = new Map();
const dbReady = new Promise((resolve) => {
  const req = indexedDB.open("pd-translations", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("t");
  req.onsuccess = () => resolve(req.result);
  req.onerror = () => resolve(null);
});
async function remember(k) {
  if (memory.has(k)) return memory.get(k);
  const db = await dbReady;
  if (!db) return undefined;
  return new Promise((resolve) => {
    const r = db.transaction("t").objectStore("t").get(k);
    r.onsuccess = () => { if (r.result !== undefined) memory.set(k, r.result); resolve(r.result); };
    r.onerror = () => resolve(undefined);
  });
}
async function store(k, v) {
  memory.set(k, v);
  const db = await dbReady;
  if (db) db.transaction("t", "readwrite").objectStore("t").put(v, k);
}

// The direct Romance model ships a decoder without a key/value cache, which the library's generate()
// cannot drive, so this greedy loop feeds the whole output so far at every step.
const DIRECT = { es: ">>spa<<", pt: ">>por<<" };
async function runDirect(sentences, to) {
  const { tok, model } = await load("opus-mt-tc-big-itc-itc");
  const enc = model.sessions.model, dec = model.sessions.decoder_model_merged;
  const START = model.config.decoder_start_token_id, EOS = model.config.eos_token_id, PAD = model.config.pad_token_id;
  const langId = tok.get_vocab().get(DIRECT[to]);
  const i64 = (a) => new Tensor("int64", BigInt64Array.from(a.map(BigInt)), [1, a.length]).ort_tensor;
  const out = [];
  for (const s of sentences) {
    const ids = [langId, ...Array.from(tok(s.trim()).input_ids.data, Number)];
    const mask = i64(ids.map(() => 1));
    const { last_hidden_state } = await enc.run({ input_ids: i64(ids), attention_mask: mask });
    const gen = [START];
    const limit = Math.min(400, ids.length * 3 + 10);
    for (let step = 0; step < limit; step++) {
      const { logits } = await dec.run({ input_ids: i64(gen), encoder_hidden_states: last_hidden_state, encoder_attention_mask: mask });
      const V = logits.dims[2], off = (gen.length - 1) * V, d = logits.data;
      let best = EOS, bv = -Infinity;
      for (let v = 0; v < V; v++) if (v !== PAD && d[off + v] > bv) { bv = d[off + v]; best = v; }
      if (best === EOS) break;
      gen.push(best);
    }
    out.push(tok.decode(gen.slice(1), { skip_special_tokens: true }).trim());
  }
  return out;
}

async function translate(text, from, to) {
  const fixed = await remember(`fix|${from}>${to}|${text.trim().toLowerCase()}`);
  if (fixed !== undefined) return { text: fixed, cached: true, fixed: true };
  const blocks = pieces(text);
  const flat = blocks.flatMap((b) => (typeof b === "string" ? [] : b.filter((s) => s.trim())));
  if (!flat.length) return { text, cached: false };
  const keyOf = (s) => `v3|${from}>${to}|${s.trim().toLowerCase()}`;
  const known = await Promise.all(flat.map((s) => remember(keyOf(s))));
  const todo = flat.filter((s, i) => known[i] === undefined);
  let res = todo, via = "";
  if (todo.length) {
    let direct = null;
    if (DIRECT[from] && DIRECT[to]) direct = await runDirect(res, to).catch(() => null); // pt <-> es, no English in between
    if (direct) res = direct;
    else {
      if (from !== "en" && to !== "en") via = "en";
      if (from !== "en") res = await run("opus-mt-ROMANCE-en", res);
      if (to !== "en") res = await run("opus-mt-en-ROMANCE", res, TARGET[to]);
    }
    if (!via) todo.forEach((s, i) => store(keyOf(s), res[i]));
  }
  let j = 0;
  const done = flat.map((s, i) => (known[i] !== undefined ? known[i] : res[j++]));
  let i = 0;
  const out = blocks.map((b) => (typeof b === "string" ? b : b.filter((s) => s.trim()).map(() => done[i++]).join(" "))).join("");
  return { text: out, cached: todo.length === 0, via };
}

let latest = 0;
let queue = Promise.resolve();
self.onmessage = async ({ data }) => {
  const { id, text, from, to, warm } = data;
  if (data.correct) { // a user's correction: kept for the whole text and for its single sentence
    store(`fix|${from}>${to}|${data.text.trim().toLowerCase()}`, data.fix);
    store(`fix|${from}>${to}|${data.modern ? data.modern.trim().toLowerCase() : ""}`, data.fix);
    return;
  }
  if (warm) { // load the models in the background before the first sentence
    try { await load("opus-mt-ROMANCE-en"); if (to !== "en" || from === "en") await load("opus-mt-en-ROMANCE"); } catch {}
    self.postMessage({ type: "ready" });
    return;
  }
  if (!data.always) latest = id;
  try {
    // one translation at a time: the model cannot run two at once. Skip typing requests already outdated.
    const job = queue.then(() => (data.always || id === latest ? translate(text, from, to) : null));
    queue = job.catch(() => {});
    const r = await job;
    if (!r) return;
    if (id === latest || data.always) self.postMessage({ type: "result", id, result: r.text, cached: r.cached, fixed: !!r.fixed, via: r.via || "" });
  } catch (e) {
    self.postMessage({ type: "error", id, error: String(e && e.message || e) });
  }
};
