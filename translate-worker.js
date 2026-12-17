// Sentence translation inside the page: OPUS-MT models (Helsinki-NLP) run with transformers.js + ONNX Runtime Web,
// on the user's device. No account, no outside translation service, no cost per use.
//   pt/es -> en, pt <-> es : our copy of opus-mt-tc-bible-big-itc-deu_eng_fra_por_spa (Apache 2.0), served by this
//                            site in pieces (mt/itc/; tools/README: "Translation models")
//                            It writes several versions side by side and keeps the most likely one (beam.js).
//   en -> pt, en -> es     : Firefox's own translation models (Mozilla, MPL 2.0), 26 MB each (mt/enpt, mt/enes), with
//                            their engine (vendor/bergamot). As good as models ten times larger, and much faster.
import { AutoTokenizer, AutoModelForSeq2SeqLM, Tensor, env } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
import { beamSearch } from "./beam.js?v=1";

env.allowLocalModels = true;
env.allowRemoteModels = true;
const ITC = "pd/itc";
const REPO = { itc: ITC };
env.localModelPath = new URL("./models/", self.location).pathname; // a path, not a URL: the library treats URLs as remote
env.backends.onnx.wasm.wasmPaths = new URL("./vendor/", self.location).href;
env.backends.onnx.wasm.numThreads = 1;

// The host takes files of up to 100 MB, so the two large files of our model are stored in pieces and joined here.
const PIECES = { encoder_model_quantized: ["enc", 3, 123503418], decoder_model_merged_quantized: ["dec", 4, 196114411] };
const MT = new URL("./mt/itc/", self.location).href;
const webFetch = self.fetch.bind(self);
async function siteFetch(input, init) {
  const url = typeof input === "string" ? input : input.url || String(input);
  if (!url.includes("/models/" + ITC + "/")) return webFetch(input, init);
  const name = url.split("/").pop().split("?")[0], part = PIECES[name.replace(".onnx", "")];
  if (!part) return webFetch(MT + name + "?v=1", init);
  const [base, n, size] = part;
  let i = 0, reader = null;
  const next = async () => {
    const r = await webFetch(`${MT}${base}.${i++}?v=1`);
    if (!r.ok) throw new Error("model piece " + r.status);
    reader = r.body.getReader();
  };
  await next();
  const body = new ReadableStream({
    async pull(c) {
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (!done) return c.enqueue(value);
          if (i >= n) return c.close();
          await next();
        }
      } catch (e) { c.error(e); }
    },
  });
  return new Response(body, { headers: { "content-length": String(size), "content-type": "application/octet-stream" } });
}
env.fetch = siteFetch;
self.fetch = siteFetch;

// the translators this site used before: their files (about 400 MB) are deleted from the device
caches.open("transformers-cache").then(async (c) => { for (const k of await c.keys()) if (/opus-mt-ROMANCE-en|opus-mt-en-ROMANCE|tc-big-itc-itc/.test(k.url)) c.delete(k); }).catch(() => {});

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

// ---- from English: the Firefox engine runs in a worker of its own
let engine = null, calls = 0;
const answers = {};
function ask(name, ...args) {
  return new Promise((ok, no) => { answers[++calls] = [ok, no]; engine.postMessage({ id: calls, name, args }); });
}
const pairs = {};
function loadPair(to) {
  pairs[to] ||= (async () => {
    if (!engine) {
      engine = new Worker(new URL("./vendor/bergamot/translator-worker.js", self.location));
      engine.onmessage = ({ data: { id, result, error } }) => { const [ok, no] = answers[id] || []; delete answers[id]; if (error) no?.(new Error(error.message)); else ok?.(result); };
      engine.onerror = (e) => { for (const k of Object.keys(answers)) { answers[k][1](new Error(e.message || "translator engine")); delete answers[k]; } };
      engine.ready = ask("initialize", {});
    }
    await engine.ready;
    const sizes = { model: 23500000, lex: 2200000, vocab: 410000 }, got = {}, total = 26110000;
    const file = async (name) => {
      const r = await webFetch(new URL(`./mt/en${to}/${name}.gz?v=1`, self.location).href);
      if (!r.ok) throw new Error("translator file " + r.status);
      const parts = [], reader = r.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        parts.push(value); got[name] = (got[name] || 0) + value.length;
        self.postMessage({ type: "loading", file: name, progress: Math.min(99, Math.round(100 * Object.values(got).reduce((a, b) => a + b, 0) / total)) });
      }
      const blob = new Blob(parts), head = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
      if (head[0] !== 0x1f || head[1] !== 0x8b) return blob.arrayBuffer();   // a server that unpacks it on the way
      return new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    };
    const [model, shortlist, vocab] = await Promise.all(Object.keys(sizes).map(file));
    await ask("loadTranslationModel", { from: "en", to }, { model, shortlist, vocabs: [vocab], qualityModel: null });
  })();
  pairs[to].catch(() => { delete pairs[to]; if (engine) { engine.terminate(); engine = null; for (const k of Object.keys(pairs)) delete pairs[k]; } });
  return pairs[to];
}
async function runEnglish(sentences, to) {
  await loadPair(to);
  const r = await ask("translate", { models: [{ from: "en", to }], texts: sentences.map((s) => ({ text: s.trim(), html: false })) });
  return r.map((x) => [x.target.text.trim()]);
}

// Split into sentences so long texts translate well and keep their line breaks.
function pieces(text) {
  return text.split(/(\n+)/).map((block) =>
    /^\n+$/.test(block) ? block : block.match(/[^.!?…]+[.!?…]*["»”')\]]*\s*|.+$/g) || [block]);
}

// The library's Marian tokenizer splits ">>es<<" into loose characters, so the language token
// is put in front of the encoded sentence by hand.
const BEAMS = 4;
const tensor = (type, data, dims) => new Tensor(type, data, dims).ort_tensor;
async function run(name, sentences, langToken) {
  const { tok, model } = await load(name);
  const langId = tok.get_vocab ? tok.get_vocab().get(langToken) : null, out = [];
  if (langId == null) throw new Error("no language token " + langToken);
  for (const s of sentences) {
    const ids = [langId, ...Array.from(tok(s.trim()).input_ids.data, Number)];
    const best = await beamSearch({ sessions: model.sessions, config: model.config, T: tensor, ids, beams: BEAMS });
    out.push([...new Set(best.slice(0, BEAMS).map((b) => tok.decode(b, { skip_special_tokens: true }).trim()))]);   // the best first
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

const ITC_TO = { es: ">>spa<<", pt: ">>por<<", en: ">>eng<<" };

async function translate(text, from, to) {
  const fixed = await remember(`fix|${from}>${to}|${text.trim().toLowerCase()}`);
  if (fixed !== undefined) return { text: fixed, cached: true, fixed: true };
  const blocks = pieces(text);
  const flat = blocks.flatMap((b) => (typeof b === "string" ? [] : b.filter((s) => s.trim())));
  if (!flat.length) return { text, cached: false };
  const keyOf = (s) => `${from === "en" ? "v6" : "v5"}|${from}>${to}|${s.trim().toLowerCase()}`;
  const known = await Promise.all(flat.map((s) => remember(keyOf(s))));
  const todo = flat.filter((s, i) => known[i] === undefined);
  let res = todo;
  if (todo.length) {
    res = from === "en" ? await runEnglish(res, to) : await run("itc", res, ITC_TO[to]);   // never through a third language
    todo.forEach((s, i) => store(keyOf(s), res[i]));
  }
  let j = 0;
  const done = flat.map((s, i) => (known[i] !== undefined ? known[i] : res[j++]));
  let i = 0;
  const out = blocks.map((b) => (typeof b === "string" ? b : b.filter((s) => s.trim()).map(() => done[i++][0]).join(" "))).join("");
  return { text: out, cached: todo.length === 0, alts: done.length === 1 ? done[0] : null };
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
    try { await (from === "en" ? loadPair("pt") : load("itc")); } catch {}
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
    if (id === latest || data.always) self.postMessage({ type: "result", id, result: r.text, alts: r.alts || null, cached: r.cached, fixed: !!r.fixed, model: r.cached ? "" : from === "en" ? "en" : "itc" });
  } catch (e) {
    self.postMessage({ type: "error", id, error: String(e && e.message || e) });
  }
};
