// Beam search for a Marian model with a key/value cache: several sentences are written side by side and the most
// likely one is kept (transformers.js only takes the single best word at each step, which reads worse).
// sessions: { model, decoder_model_merged } of transformers.js; T(type, data, dims) makes an ONNX tensor.
export async function beamSearch({ sessions, config, T, ids, beams = 4, maxLen = 0 }) {
  const enc = sessions.model, dec = sessions.decoder_model_merged;
  const START = config.decoder_start_token_id, EOS = config.eos_token_id, PAD = config.pad_token_id;
  const heads = config.decoder_attention_heads, layers = config.decoder_layers, size = config.d_model / heads;
  const i64 = (rows) => T("int64", BigInt64Array.from(rows.flat().map(BigInt)), [rows.length, rows[0].length]);
  const { last_hidden_state } = await enc.run({ input_ids: i64([ids]), attention_mask: i64([ids.map(() => 1)]) });
  const limit = maxLen || Math.min(400, ids.length * 2 + 12);
  const repeat = (t, n) => {   // the same sentence for each beam
    const d = new t.data.constructor(t.data.length * n);
    for (let i = 0; i < n; i++) d.set(t.data, i * t.data.length);
    return T(t.type, d, [n, ...t.dims.slice(1)]);
  };
  const pick = (t, rows) => {  // keep the cache of the beams that go on
    if (rows.length === t.dims[0] && rows.every((r, i) => r === i)) return t;
    const w = t.data.length / t.dims[0], d = new t.data.constructor(w * rows.length);
    rows.forEach((r, i) => d.set(t.data.subarray(r * w, (r + 1) * w), i * w));
    return T(t.type, d, [rows.length, ...t.dims.slice(1)]);
  };
  let hidden = last_hidden_state, past = {}, encPast = {};
  const empty = () => T("float32", new Float32Array(0), [1, heads, 0, size]);
  for (let l = 0; l < layers; l++) for (const k of ["key", "value"]) { past[`past_key_values.${l}.decoder.${k}`] = empty(); encPast[`past_key_values.${l}.encoder.${k}`] = empty(); }
  let live = [{ ids: [], score: 0 }], done = [], first = true;
  for (let step = 0; step < limit && live.length; step++) {
    const n = live.length;
    const out = await dec.run({
      input_ids: i64(live.map((b) => [b.ids.length ? b.ids[b.ids.length - 1] : START])),
      encoder_attention_mask: i64(live.map(() => ids.map(() => 1))), encoder_hidden_states: hidden,
      ...past, ...encPast, use_cache_branch: T("bool", [!first], [1]),
    });
    const V = out.logits.dims[2], L = out.logits.data, next = [];
    for (let b = 0; b < n; b++) {
      const at = b * V; let max = -Infinity, sum = 0;
      for (let v = 0; v < V; v++) if (v !== PAD && L[at + v] > max) max = L[at + v];
      const top = [];
      for (let v = 0; v < V; v++) {
        if (v === PAD) continue;
        const x = L[at + v]; sum += Math.exp(x - max);
        if (top.length < beams + 1 || x > top[top.length - 1][0]) {
          let i = top.length; while (i > 0 && top[i - 1][0] < x) i--;
          top.splice(i, 0, [x, v]); if (top.length > beams + 1) top.pop();
        }
      }
      const z = max + Math.log(sum);
      for (const [x, v] of top) next.push([live[b].score + x - z, b, v]);
    }
    next.sort((a, b) => b[0] - a[0]);
    const going = [];
    for (const [score, b, v] of next.slice(0, beams * 2)) {
      const len = live[b].ids.length + 1;
      if (v === EOS) { if (going.length < beams) done.push({ ids: live[b].ids, score: score / len }); }
      else if (going.length < beams) going.push({ ids: [...live[b].ids, v], score, from: b });
    }
    if (done.length >= beams || !going.length) break;
    const rows = going.map((g) => g.from);
    if (first) hidden = repeat(hidden, going.length); else if (rows.length !== n) hidden = pick(hidden, rows);
    for (let l = 0; l < layers; l++) for (const k of ["key", "value"]) {
      past[`past_key_values.${l}.decoder.${k}`] = pick(out[`present.${l}.decoder.${k}`], rows);
      const e = `past_key_values.${l}.encoder.${k}`;
      encPast[e] = pick(first ? out[`present.${l}.encoder.${k}`] : encPast[e], rows);   // same sentence in every beam
    }
    first = false; live = going;
    // nothing still being written can beat what is finished
    if (done.length && Math.max(...done.map((d) => d.score)) > live[0].score / (live[0].ids.length + 1) && done.length >= Math.min(beams, 2)) break;
  }
  done.push(...(done.length ? [] : live.map((b) => ({ ids: b.ids, score: b.score / (b.ids.length || 1) }))));
  return done.sort((a, b) => b.score - a.score).map((d) => d.ids);
}
