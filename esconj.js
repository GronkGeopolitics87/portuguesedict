// Spanish conjugation shown beside the Portuguese one (encrespo / encrespo, falei / hablé).
// Irregular verbs come from Spanish Wiktionary's tables (data/esconj/<key>.json); regular ones
// (and any verb missing there) are conjugated by rule.

const ES_END = {
  ar: { ind_pres: ["o", "as", "a", "amos", "áis", "an"], ind_pret: ["é", "aste", "ó", "amos", "asteis", "aron"],
    ind_impf: ["aba", "abas", "aba", "ábamos", "abais", "aban"], sub_pres: ["e", "es", "e", "emos", "éis", "en"],
    sub_impf: ["ara", "aras", "ara", "áramos", "arais", "aran"], sub_fut: ["are", "ares", "are", "áremos", "areis", "aren"],
    imp_aff: [null, "a", "e", "emos", "ad", "en"] },
  er: { ind_pres: ["o", "es", "e", "emos", "éis", "en"], ind_pret: ["í", "iste", "ió", "imos", "isteis", "ieron"],
    ind_impf: ["ía", "ías", "ía", "íamos", "íais", "ían"], sub_pres: ["a", "as", "a", "amos", "áis", "an"],
    sub_impf: ["iera", "ieras", "iera", "iéramos", "ierais", "ieran"], sub_fut: ["iere", "ieres", "iere", "iéremos", "iereis", "ieren"],
    imp_aff: [null, "e", "a", "amos", "ed", "an"] },
};
ES_END.ir = { ...ES_END.er, ind_pres: ["o", "es", "e", "imos", "ís", "en"], imp_aff: [null, "e", "a", "amos", "id", "an"] };
const HABER_IMPF = ["había", "habías", "había", "habíamos", "habíais", "habían"];

// spelling changes that keep the sound: buscar -> busqué, coger -> cojo, conocer -> conozco
function esJoin(stem, end, cls) {
  const e = end[0];
  if (cls === "ar" && /[eé]/.test(e)) {
    if (/gu$/.test(stem)) return stem.slice(0, -2) + "gü" + end;
    if (/c$/.test(stem)) return stem.slice(0, -1) + "qu" + end;
    if (/g$/.test(stem)) return stem.slice(0, -1) + "gu" + end;
    if (/z$/.test(stem)) return stem.slice(0, -1) + "c" + end;
  }
  if (cls !== "ar" && /[ao]/.test(e)) {
    if (/gu$/.test(stem)) return stem.slice(0, -2) + "g" + end;
    if (/qu$/.test(stem)) return stem.slice(0, -2) + "c" + end;
    if (/g$/.test(stem)) return stem.slice(0, -1) + "j" + end;
    if (/[aeiouáéíóú]c$/.test(stem)) return stem.slice(0, -1) + "zc" + end;
    if (/c$/.test(stem)) return stem.slice(0, -1) + "z" + end;
  }
  return stem + end;
}

function esRegular(v) {
  const m = v.match(/^(.+?)(ar|er|ir|ír)$/);
  if (!m) return null;
  const stem = m[1], cls = m[2] === "ír" ? "ir" : m[2], inf = stem + cls, E = ES_END[cls];
  const t = {};
  for (const id of Object.keys(E)) t[id] = E[id].map((x) => (x == null ? null : esJoin(stem, x, cls)));
  t.ind_fut = ["é", "ás", "á", "emos", "éis", "án"].map((x) => inf + x);
  t.cond = ["ía", "ías", "ía", "íamos", "íais", "ían"].map((x) => inf + x);
  const part = stem + (cls === "ar" ? "ado" : "ido");
  return { inf: v, ger: stem + (cls === "ar" ? "ando" : /[aeiou]$/.test(stem) ? "yendo" : "iendo"), part, t, rule: true };
}

const esConjCache = {};
async function esConjugate(v) {
  if (esConjCache[v]) return esConjCache[v];
  let c = null;
  try {
    const d = await fetch(`data/esconj/${key(v)}.json?v=${DATA_V}`).then((r) => (r.ok ? r.json() : {}));
    c = d[v] ? { inf: v, ...d[v] } : null;
  } catch { c = null; }
  const reg = esRegular(v);
  if (!c) c = reg;
  else if (reg) for (const id of Object.keys(reg.t)) if (!c.t[id]) c.t[id] = reg.t[id];   // fill any tense the table lacks
  if (!c) return null;
  // Portuguese tenses that Spanish forms with a helper verb, or does not have
  c.t.ind_plup = HABER_IMPF.map((h) => `${h} ${c.part}`);
  c.t.imp_neg = [null, ...c.t.sub_pres.slice(1).map((x) => (x ? "no " + x : null))];
  return (esConjCache[v] = c);
}

// Which Spanish verb to conjugate next to a Portuguese one: its Spanish translation that is a verb,
// the same spelling first (encrespar = encrespar); else the same spelling if Spanish has it; else a
// direct machine translation of the infinitive.
async function spanishVerbFor(word, entries) {
  const cands = [];
  for (const e of entries.filter((x) => x.pos === "verb")) {
    for (const s of e.s) for (const [w] of s.es || []) cands.push(w);
    for (const [w] of e.esg || []) cands.push(w);
  }
  const verbs = [...new Set(cands.map((w) => w.toLowerCase().trim()))].filter((w) => /^[a-záéíóúñü]+(?:ar|er|ir|ír)(?:se)?$/.test(w));
  const base = (w) => w.replace(/se$/, "");
  const same = verbs.find((w) => base(w) === word || fold(base(w)) === fold(word));
  if (same) return base(same);
  if (verbs.length) return base(verbs[0]);
  const es = await shard("es", word).catch(() => ({}));
  if (es[word]) return word;   // the same verb exists in Spanish
  const res = await translate(word, "pt", "es", true);
  const w = res.type === "result" ? res.result.toLowerCase().replace(/[.!¡¿?]/g, "").trim() : "";
  return /^[a-záéíóúñü]+(?:ar|er|ir|ír)$/.test(w) ? w : /^[a-záéíóúñü]+(?:ar|er|ir)$/.test(word) ? word : null;
}

// fills the Spanish line under every Portuguese form on the conjugation page
async function fillEsConj(word, entries) {
  const box = document.querySelector("#esconjhead");
  if (!box || LANG !== "es") return;
  const v = await spanishVerbFor(word, entries);
  const c = v && (await esConjugate(v));
  if (!c) { box.textContent = ""; return; }
  box.innerHTML = `🇪🇸 En español: <b data-gl="es">${esc(c.inf)}</b> · gerundio <i>${esc(c.ger)}</i> · participio <i>${esc(c.part)}</i>
    <span class="sub">(debajo de cada forma portuguesa, en gris, la española)</span>`;
  for (const el of document.querySelectorAll(".esf[data-id]")) {
    const f = c.t[el.dataset.id] && c.t[el.dataset.id][+el.dataset.i];
    el.textContent = el.dataset.id === "sub_fut" && f ? f + " (arcaico)" : f || "—";
  }
  const pi = document.querySelector("#esPersInf");
  if (pi) pi.textContent = "El español no tiene infinitivo personal: usa «para que» + subjuntivo (para que ellos sepan).";
}
