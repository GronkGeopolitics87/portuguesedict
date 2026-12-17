// Reading mode (#/read): paste a stanza or a page, tap any word to see what it means,
// with the translation of the verse it is in. Made for Os Lusíadas and other older texts.
// Loaded before app.js; uses its helpers (lookupPt, lookupOld, translate, senseHtml...) only at run time.

const RT = {
  en: {
    nav: "Reading", title: "Reading mode", sub: "Paste a stanza or a page. Tap any word to see what it means.",
    paste: "📋 Paste", sample: "Example: Lusíadas I, 1", clear: "✕ Clear", placeholder: "Paste Portuguese text here…",
    legendOld: "old spelling or archaic word", legendMiss: "not found",
    tapHint: "Tap a word.", verse: "This verse", stanza: "Translate this stanza", full: "Full entry →",
    conj: "Conjugation →", oldOf: (m) => `old spelling; today written “${m}”`, formOf: "form of", notFound: "Not in the dictionary.",
    close: "Close", modern: "Read in modern Portuguese as:", archaicWord: "Archaic word.",
  },
  es: {
    nav: "Lectura", title: "Modo lectura", sub: "Pega una estrofa o una página. Toca cualquier palabra para ver qué significa.",
    paste: "📋 Pegar", sample: "Ejemplo: Lusíadas I, 1", clear: "✕ Borrar", placeholder: "Pega aquí el texto en portugués…",
    legendOld: "grafía antigua o palabra arcaica", legendMiss: "no encontrada",
    tapHint: "Toca una palabra.", verse: "Este verso", stanza: "Traducir esta estrofa", full: "Entrada completa →",
    conj: "Conjugación →", oldOf: (m) => `grafía antigua; hoy se escribe «${m}»`, formOf: "forma de", notFound: "No está en el diccionario.",
    close: "Cerrar", modern: "Leído en portugués moderno como:", archaicWord: "Palabra arcaica.",
  },
};
const R = (k, ...a) => { const v = RT[LANG][k] ?? RT.en[k]; return typeof v === "function" ? v(...a) : v; };

// Os Lusíadas, Canto I, stanza 1 (Camões, 1572; public domain)
const SAMPLE = `As armas e os barões assinalados,
Que da ocidental praia Lusitana,
Por mares nunca de antes navegados,
Passaram ainda além da Taprobana,
Em perigos e guerras esforçados,
Mais do que prometia a força humana,
E entre gente remota edificaram
Novo Reino, que tanto sublimaram;

E também as memórias gloriosas
Daqueles Reis, que foram dilatando
A Fé, o Império, e as terras viciosas
De África e de Ásia andaram devastando;
E aqueles, que por obras valerosas
Se vão da lei da morte libertando;
Cantando espalharei por toda parte,
Se a tanto me ajudar o engenho e arte.`;

const WORD = /([\p{L}][\p{L}'’-]*[\p{L}]|[\p{L}])/u;
const resolved = new Map(); // word -> {lemma, entries, form, old} | null

// What dictionary entry is behind a word as it appears in the text?
async function resolveWord(raw) {
  const q = raw.toLowerCase().replace("’", "'");
  if (resolved.has(q)) return resolved.get(q);
  let r = await lookupPt(q), old = null, archaic = ARCHAIC[q] || null;
  if (!r.entry && !r.form) {
    const o = await lookupOld(q);
    if (o) { r = o; old = o.modern; }
  }
  let out = null, own = r.entry ? r.entry[1] : [];
  if (r.form) {
    // a form of other words (obras -> obra and obrar): nouns/adjectives first, verbs after, then the word's own entries
    const seen = new Set([r.entry && r.entry[0]]), groups = [];
    const cands = [...r.form[1]].sort((x, y) => x[1].includes(":") - y[1].includes(":"));
    for (const [lemma, code] of cands) {
      if (seen.has(lemma) || groups.length >= 2) continue;
      seen.add(lemma);
      let le = await lookupPt(lemma);
      for (let hop = 0; hop < 3 && !le.entry && le.form; hop++) le = await lookupPt(le.form[1][0][0]);
      if (le.entry) groups.push({ lemma: le.entry[0], code, entries: le.entry[1] });
    }
    if (groups.length) out = { lemma: groups[0].lemma, entries: groups[0].entries, groups, extra: own, old };
  }
  if (!out && r.entry) out = { lemma: r.entry[0], entries: own, groups: [], extra: [], old };
  // archaic: in the old-words list, or every meaning of the word is archaic, obsolete or a variant spelling
  const isOld = (s) => (s.u || []).some((u) => /archaic|obsolete|dated/.test(u)) ||
    /^(archaic|obsolete|dated)\b|spelling of|^variante|^forma antiga|^o mesmo que/i.test(s.g);
  if (out) out.archaic = archaic || (out.entries.every((e) => e.s.length && e.s.every(isOld)) ? out.lemma : null);
  resolved.set(q, out);
  return out;
}

function readView() {
  const text = localStorage.getItem("readText") ?? SAMPLE;
  return `<div class="card">
    <h1 class="trtitle">${esc(R("title"))}</h1>
    <p class="sub">${esc(R("sub"))}</p>
    <textarea id="rdIn" class="rdin" rows="4" spellcheck="false" placeholder="${esc(R("placeholder"))}">${esc(text)}</textarea>
    <div class="trtools">
      <button type="button" class="say" id="rdPaste">${esc(R("paste"))}</button>
      <button type="button" class="say" id="rdSample">${esc(R("sample"))}</button>
      <button type="button" class="say" id="rdClear">${esc(R("clear"))}</button>
      <span class="rdlegend sub"><span class="rw old">abc</span> ${esc(R("legendOld"))} · <span class="rw miss">abc</span> ${esc(R("legendMiss"))}</span>
    </div>
  </div>
  <div class="rdgrid">
    <div class="card rdtext" id="rdText" lang="pt"></div>
    <aside class="card rdpanel" id="rdPanel" aria-live="polite"><p class="sub">${esc(R("tapHint"))}</p></aside>
  </div>`;
}

function renderText(text) {
  const stanzas = text.replace(/\r/g, "").split(/\n\s*\n/).filter((s) => s.trim());
  $("#rdText").innerHTML = stanzas.map((st, si) => `<div class="stanza" data-s="${si}">
    ${st.split("\n").map((line, li) => `<div class="verse" data-l="${li}">${line.split(WORD).map((p, i) =>
      i % 2 ? `<button type="button" class="rw" data-w="${esc(p)}">${esc(p)}</button>` : esc(p)).join("")}</div>`).join("")}
    <button type="button" class="say rdstanza" data-s="${si}">⇄ ${esc(R("stanza"))}</button>
    <div class="rdtr sub" hidden></div>
  </div>`).join("");
  markWords();
}

// Colour old spellings and words the dictionary does not have, as the text is drawn.
async function markWords() {
  const buttons = [...document.querySelectorAll("#rdText .rw")];
  const seen = new Set();
  for (const b of buttons) {
    const w = b.dataset.w.toLowerCase();
    if (seen.has(w)) continue;
    seen.add(w);
    const r = await resolveWord(w);
    if (!$("#rdText")) return; // left the page
    const cls = !r ? "miss" : r.old || r.archaic ? "old" : "";
    if (cls) document.querySelectorAll(`#rdText .rw`).forEach((x) => { if (x.dataset.w.toLowerCase() === w) x.classList.add(cls); });
  }
}

async function showWord(btn) {
  document.querySelectorAll("#rdText .rw.on").forEach((x) => x.classList.remove("on"));
  btn.classList.add("on");
  const panel = $("#rdPanel");
  panel.classList.add("open");
  const w = btn.dataset.w, verse = btn.closest(".verse").textContent.trim();
  const r = await resolveWord(w);
  let html = `<button type="button" class="rdclose" aria-label="${esc(R("close"))}">✕</button>
    <div class="rdword">${esc(w)} <button class="say" onclick="speak('${esc(w).replace(/'/g, "\\'")}','pt-PT')">▶</button> ${saveButton(w)}</div>`;
  if (!r) html += `<p class="sub">${esc(R("notFound"))}</p>`;
  else {
    if (r.old) html += `<div class="archaic">⏳ ${esc(R("oldOf", r.old))}</div>`;
    else if (r.archaic) {
      const a = archaicInfo(r.entries);
      const modern = ARCHAIC[w.toLowerCase()] || (a && a.modern);
      html += `<div class="archaic">⏳ ${esc(R("archaicWord"))}${modern ? ` ${esc(L("todaySay"))} ${link(modern)}` : ""}</div>`;
    }
    const entryHtml = (e) => {
      const lite = e.s.slice(0, 4).map((x) => ({ ...x, x: [], syn: [] }));
      return `<p class="pos">${esc(POS[LANG][e.pos] || e.pos)} · <b>${esc(e.head)}</b></p>
        ${e.see ? `<div class="sub">≈ ${e.see.map(link).join(", ")}</div>` : ""}
        <ol class="senses">${lite.map(senseHtml).join("")}</ol>`;
    };
    if (r.groups.length) for (const g of r.groups) {
      html += `<div class="notice">${esc(R("formOf"))} ${link(g.lemma)}: ${describeForm(g.code)}</div>` +
        g.entries.slice(0, 2).map(entryHtml).join("");
    } else html += r.entries.slice(0, 2).map(entryHtml).join("");
    html += (r.extra || []).slice(0, 1).map(entryHtml).join("");
    html += `<p class="links"><a href="#/pt/${encodeURIComponent(r.lemma)}">${esc(R("full"))}</a>
      ${r.entries.some((e) => e.conj) ? ` · <a href="#/conj/${encodeURIComponent(r.lemma)}">${esc(R("conj"))}</a>` : ""}</p>`;
  }
  html += `<div class="rdverse"><p class="pos">${esc(R("verse"))}</p><div class="pt">${esc(verse)}</div><div class="rdvtr">…</div></div>`;
  panel.innerHTML = html;
  fillAutoTranslations();
  const res = await translate(verse, "pt", LANG, true);
  const out = panel.querySelector(".rdvtr");
  if (out && panel.contains(out)) out.innerHTML = res.type === "result"
    ? `${esc(res.result)}${res.modern ? `<div class="sub" style="font-size:13px">${esc(R("modern"))} ${esc(res.modern)}</div>` : ""}` : "";
}

async function translateStanza(btn) {
  const st = btn.closest(".stanza"), box = st.querySelector(".rdtr");
  const text = [...st.querySelectorAll(".verse")].map((v) => v.textContent.trim()).join("\n");
  box.hidden = false;
  box.textContent = "…";
  btn.disabled = true;
  // the whole stanza at once: the model translates much better with the full sentence than verse by verse
  const res = await translate(text.replace(/\n/g, " "), "pt", LANG, true);
  box.textContent = res.type === "result" ? res.result : "";
  btn.disabled = false;
}

function bindReader() {
  const input = $("#rdIn");
  let timer;
  renderText(input.value);
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { localStorage.setItem("readText", input.value); renderText(input.value); }, 400);
  });
  const set = (t) => { input.value = t; localStorage.setItem("readText", t); renderText(t); };
  $("#rdSample").onclick = () => set(SAMPLE);
  $("#rdClear").onclick = () => { set(""); input.focus(); };
  $("#rdPaste").onclick = async () => { try { set(await navigator.clipboard.readText()); } catch { input.focus(); } };
  $("#rdText").addEventListener("click", (e) => {
    const w = e.target.closest(".rw");
    if (w) return void showWord(w);
    const s = e.target.closest(".rdstanza");
    if (s) translateStanza(s);
  });
  $("#rdPanel").addEventListener("click", (e) => {
    if (e.target.closest(".rdclose")) {
      $("#rdPanel").classList.remove("open");
      document.querySelectorAll("#rdText .rw.on").forEach((x) => x.classList.remove("on"));
    }
  });
}

function readRoute() {
  document.title = `${R("title")} | PortugueseDict`;
  $("#q").value = "";
  $("#app").innerHTML = readView();
  bindReader();
}
