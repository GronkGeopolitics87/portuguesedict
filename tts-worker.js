// Natural male voices, made on the device: Piper neural voices Faber (Brazil) and Tugão (Portugal), both CC0.
// Text -> sounds (the dictionary's pronunciations, or the rules in pt-sounds.js) -> audio (onnxruntime-web). Nothing the user types is sent anywhere.
import * as ort from "./vendor/tts/ort.wasm.min.mjs";
import { toIpa, toVoice } from "./pt-sounds.js?v=2";
ort.env.wasm.wasmPaths = new URL("./vendor/tts/", import.meta.url).href;
ort.env.wasm.numThreads = 1;
const HF = "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/";
const VOICES = { "pt-BR": "pt_BR/faber/medium/pt_BR-faber-medium.onnx", "pt-PT": "pt_PT/tugão/medium/pt_PT-tugão-medium.onnx" };
const ready = {};

// download once (about 60 MB), then from the browser's own storage
async function file(url, onProgress) {
  const store = await caches.open("pd-voices").catch(() => null);
  const hit = store && (await store.match(url));
  if (hit) return hit.arrayBuffer();
  const r = await fetch(url);
  if (!r.ok) throw new Error("voice download " + r.status);
  const total = +r.headers.get("content-length") || 0, parts = [], reader = r.body.getReader();
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    if (onProgress && total) onProgress(got / total);
  }
  const blob = new Blob(parts);
  if (store) await store.put(url, new Response(blob)).catch(() => {});
  return blob.arrayBuffer();
}
function load(lang) {
  return (ready[lang] ||= (async () => {
    const url = encodeURI(HF + VOICES[lang]);
    const conf = JSON.parse(new TextDecoder().decode(await file(url + ".json")));
    const model = await file(url, (p) => postMessage({ type: "progress", lang, p }));
    return { conf, session: await ort.InferenceSession.create(model, { executionProviders: ["wasm"] }) };
  })().catch((e) => { delete ready[lang]; throw e; }));
}
const NUM = "zero um dois três quatro cinco seis sete oito nove dez".split(" ");
function ids(text, conf, lang, known) {
  const map = conf.phoneme_id_map, region = lang.slice(3), out = [...map["^"], ...map["_"]];
  const pairs = new Set((conf.vowel_clusters || []).map((c) => c.join("")).filter((c) => map[c]));
  for (const part of text.normalize("NFC").split(/([.,;:!?…]+)/)) {
    if (!part.trim()) continue;
    const punct = /^[.,;:!?…]/.test(part);
    const words = punct ? [] : (part.match(/[\p{L}'’]+|\d+/gu) || []).map((w) => {
      const lo = w.toLowerCase().replace(/['’]/g, "");
      return toVoice((known && known[lo]) || toIpa(NUM[lo] || lo, region), region);
    });
    const chars = [...(punct ? part[0].replace("…", ".") : words.join(" ").normalize("NFD"))];
    for (let i = 0; i < chars.length; i++) {
      let c = chars[i];
      if (pairs.has(c + chars[i + 1])) c += chars[++i];
      if (map[c]) out.push(...map[c], ...map["_"]);
    }
    if (punct && map[" "]) out.push(...map[" "], ...map["_"]);
  }
  return [...out, ...map["$"]];
}
async function synth(text, lang, known) {
  const { conf, session } = await load(lang);
  const t = /[.!?…]\s*$/.test(text) ? text : text.trim() + ".";
  const x = ids(t, conf, lang, known), q = conf.inference, pt = lang === "pt-PT";   // the Portugal voice is clearer with less variation (measured with a speech recogniser)
  const r = await session.run({
    input: new ort.Tensor("int64", BigInt64Array.from(x.map(BigInt)), [1, x.length]),
    input_lengths: new ort.Tensor("int64", BigInt64Array.from([BigInt(x.length)]), [1]),
    scales: new ort.Tensor("float32", Float32Array.from([pt ? 0.2 : q.noise_scale, q.length_scale * 1.1, pt ? 0.2 : q.noise_w]), [3]),
  });
  return { audio: Float32Array.from(Object.values(r)[0].data), rate: conf.audio.sample_rate };
}
let queue = Promise.resolve();
onmessage = ({ data }) => {
  if (data.load) return void load(data.load).catch(() => {});
  queue = queue.then(async () => {
    try {
      const { audio, rate } = await synth(data.text, data.lang, data.known);
      postMessage({ type: "audio", id: data.id, audio, rate }, [audio.buffer]);
    } catch (e) { postMessage({ type: "error", id: data.id, error: String((e && e.message) || e) }); }
  });
};
