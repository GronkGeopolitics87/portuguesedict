"use strict";

let LANG = localStorage.getItem("lang") === "es" ? "es" : "en";
const T = {
  en: { placeholder: "Search a word or type a sentence (Portuguese or English)", listen: "listen", where: "Where it's used:",
    all: "All Portuguese-speaking countries", everywhere: "Everywhere", plusRegional: "plus regional meanings in",
    dict: "Dictionary", conj: "Conjugation", syn: "Synonyms", rel: "Related words", seeConj: (w) => `See all conjugations of ${w} →`,
    origin: "Origin.", formOf: "is a form of", alsoForm: "is also a form of", lookingUp: (q) => `Looking up “${q}”…`,
    notFound: "No entry found. Check the spelling, or try the English word.", byCountry: (q) => `“${q}” by country`,
    toPt: "English → Portuguese: all matches", toPtFrom: { en: "English → Portuguese: all matches", es: "Spanish → Portuguese: all matches" }, alsoEn: (q) => `Looking for the English word? “${q}” in Portuguese →`,
    homeTitle: "Portuguese ↔ English dictionary",
    homeSub: "200,000 Portuguese words, full verb conjugations, and where each word is used.", tryW: "Try:",
    infinitive: "Infinitive", gerund: "Gerund", participle: "Past participle", indicative: "Indicative",
    subjunctive: "Subjunctive", impMood: "Imperative and personal infinitive", perfect: "Perfect (compound) tenses",
    affirmative: "Affirmative", negative: "Negative",
    conjNote: "🇧🇷 / 🇵🇹 mark spellings that differ between Brazil and Portugal. <i>Vós</i> is archaic or regional; in Brazil <i>você</i> and <i>vocês</i> take the third-person forms, and <i>tu</i> is regional.",
    perfNote: (p) => `Formed with <a href="#/pt/ter">ter</a> + past participle. Portugal's present perfect (<i>tenho ${p}</i>) means a repeated or ongoing action, not a single past event.`,
    usedIn: "Used in", spelling: "spelling", credit: "Definitions and conjugations from",
    autoTr: "automatic translation", seeSyn: "same meaning", oldSpelling: (w, m) => `“${w}” is an old spelling of “${m}”.`,
    copy: "Copy", copied: "Copied", paste: "Paste", clear: "Clear", remembered: "from memory",
    voice: "Voice", female: "Female", male: "Male",
    archaicAll: "Archaic word: no longer used in today's Portuguese, but common in older books.",
    archaicSome: "Some meanings are archaic (marked ⏳ below).", todaySay: "Today:",
    oldSpell: (w, m) => `⏳ “${w}” is an old spelling. Today it is written “${m}”.`,
    trArchaic: "⏳ Archaic words or old spellings in this text:",
    fix: "Correct", saveFix: "Save correction", yourFix: "your correction", readAs: "Read in modern Portuguese as:",
    translator: "Translator", trTitle: "Translate sentences", trPlaceholder: "Type in Portuguese or English: it translates as you type…",
    trButton: "Translate", trWords: "Words in this sentence", trWorking: "Translating…",
    trPreparing: "Getting the translator ready… (the first time it downloads the translator, about 320 MB; after that it is fast and works offline)", trDownloading: "Loading the translator (first time only)…",
    ask: "Translate (downloads the translator once: 320 MB)", askShort: "Translate", askTip: "The translator runs on your device. It is downloaded once and then works offline.", pressEnter: "Press Enter to translate this sentence.",
    trFrom: "Portuguese", trTo: "English", trSwap: "Swap" },
  es: { placeholder: "Busca una palabra o escribe una oración (portugués o español)", listen: "escuchar", where: "Dónde se usa:",
    all: "Todos los países de habla portuguesa", everywhere: "En todas partes", plusRegional: "y con significados regionales en",
    dict: "Diccionario", conj: "Conjugación", syn: "Sinónimos", rel: "Palabras relacionadas", seeConj: (w) => `Ver todas las conjugaciones de ${w} →`,
    origin: "Etimología.", formOf: "es una forma de", alsoForm: "también es una forma de", lookingUp: (q) => `Buscando «${q}»…`,
    notFound: "No se encontró la palabra. Revisa la ortografía o prueba con la palabra en español.", byCountry: (q) => `«${q}» por país`,
    toPt: "Español → portugués: todos los resultados", toPtFrom: { en: "Inglés → portugués: todos los resultados", es: "Español → portugués: todos los resultados" }, alsoEn: (q) => `¿Buscas la palabra en español? «${q}» en portugués →`,
    homeTitle: "Diccionario portugués ↔ español",
    homeSub: "200.000 palabras en portugués, conjugaciones completas y dónde se usa cada palabra.", tryW: "Prueba:",
    infinitive: "Infinitivo", gerund: "Gerundio", participle: "Participio", indicative: "Indicativo",
    subjunctive: "Subjuntivo", impMood: "Imperativo e infinitivo personal", perfect: "Tiempos compuestos",
    affirmative: "Afirmativo", negative: "Negativo",
    conjNote: "🇧🇷 / 🇵🇹 marcan las formas que se escriben distinto en Brasil y en Portugal. <i>Vós</i> es arcaico o regional; en Brasil <i>você</i> y <i>vocês</i> se conjugan en tercera persona, y <i>tu</i> es regional.",
    perfNote: (p) => `Se forman con <a href="#/pt/ter">ter</a> + participio. En Portugal, el pretérito perfecto compuesto (<i>tenho ${p}</i>) indica una acción repetida o que continúa, no un hecho puntual.`,
    usedIn: "Se usa en", spelling: "ortografía", credit: "Definiciones y conjugaciones de",
    autoTr: "traducción automática", seeSyn: "mismo significado", oldSpelling: (w, m) => `«${w}»: encontrada como «${m}» (grafía antigua o forma flexionada).`,
    copy: "Copiar", copied: "Copiado", paste: "Pegar", clear: "Borrar", remembered: "de la memoria",
    voice: "Voz", female: "Femenina", male: "Masculina",
    archaicAll: "Palabra arcaica: ya no se usa en el portugués actual, pero es común en libros antiguos.",
    archaicSome: "Algunos significados son arcaicos (marcados con ⏳ abajo).", todaySay: "Hoy:",
    oldSpell: (w, m) => `⏳ «${w}» es una grafía antigua. Hoy se escribe «${m}».`,
    trArchaic: "⏳ Palabras arcaicas o grafías antiguas en este texto:",
    fix: "Corregir", saveFix: "Guardar corrección", yourFix: "tu corrección", readAs: "Leído en portugués moderno como:",
    trPreparing: "Preparando el traductor… (la primera vez descarga el traductor, unos 320 MB; después es rápido y funciona sin conexión)",
    esDefs: "Definición en español", viaEn: "vía inglés", viaEnTip: "Traducción obtenida a través del significado en inglés; puede ser menos precisa.", esTrans: "Traducciones al español", inEnglish: "en inglés",
    noEs: "El diccionario aún no tiene traducción al español de esta palabra. Traducción automática directa del portugués:",
    translator: "Traductor", trTitle: "Traducir oraciones", trPlaceholder: "Escribe en portugués o en español: se traduce mientras escribes…",
    trButton: "Traducir", trWords: "Palabras de esta oración", trWorking: "Traduciendo…",
    trDownloading: "Cargando el traductor (solo la primera vez)…",
    ask: "Traducir (descarga el traductor una sola vez: 320 MB)", askShort: "Traducir", askTip: "El traductor funciona en tu dispositivo. Se descarga una vez y después sirve sin conexión.", pressEnter: "Pulsa Intro para traducir esta oración.",
    trFrom: "Portugués", trTo: "Español", trSwap: "Invertir" },
};
const L = (k, ...a) => { const v = T[LANG][k] ?? T.en[k]; return typeof v === "function" ? v(...a) : v; };

const COUNTRY = {
  BR: ["🇧🇷", "Brazil", "Brasil"], PT: ["🇵🇹", "Portugal", "Portugal"], AO: ["🇦🇴", "Angola", "Angola"],
  MZ: ["🇲🇿", "Mozambique", "Mozambique"], CV: ["🇨🇻", "Cabo Verde", "Cabo Verde"],
  GW: ["🇬🇼", "Guinea-Bissau", "Guinea-Bisáu"], ST: ["🇸🇹", "São Tomé and Príncipe", "Santo Tomé y Príncipe"],
  TL: ["🇹🇱", "Timor-Leste", "Timor Oriental"], MO: ["🇲🇴", "Macau", "Macao"], GOA: ["🇮🇳", "Goa", "Goa"],
  AF: ["🌍", "Lusophone Africa", "África lusófona"], UY: ["🇺🇾", "Uruguay", "Uruguay"],
};
const cname = (c) => (COUNTRY[c] ? COUNTRY[c][LANG === "es" ? 2 : 1] : c);
// Spanish-speaking places, for regional Spanish translations
const ES_PLACE = { ES: "🇪🇸", MX: "🇲🇽", AR: "🇦🇷", CL: "🇨🇱", CO: "🇨🇴", CU: "🇨🇺", PE: "🇵🇪", VE: "🇻🇪", UY: "🇺🇾",
  BO: "🇧🇴", EC: "🇪🇨", PY: "🇵🇾", PR: "🇵🇷", DO: "🇩🇴", CR: "🇨🇷", GT: "🇬🇹", HN: "🇭🇳", NI: "🇳🇮", PA: "🇵🇦",
  SV: "🇸🇻", PH: "🇵🇭", GQ: "🇬🇶", US: "🇺🇸", LATAM: "Latinoamérica", CAM: "Centroamérica", RIO: "Río de la Plata",
  CAR: "Caribe", AND: "Andes" };
const POS = {
  en: { noun: "noun", verb: "verb", adj: "adjective", adv: "adverb", name: "proper noun", intj: "interjection",
    pron: "pronoun", prep: "preposition", conj: "conjunction", num: "numeral", phrase: "phrase", proverb: "proverb",
    contraction: "contraction", prefix: "prefix", suffix: "suffix", det: "determiner", article: "article", particle: "particle" },
  es: { noun: "sustantivo", verb: "verbo", adj: "adjetivo", adv: "adverbio", name: "nombre propio", intj: "interjección",
    pron: "pronombre", prep: "preposición", conj: "conjunción", num: "numeral", phrase: "locución", proverb: "refrán",
    contraction: "contracción", prefix: "prefijo", suffix: "sufijo", det: "determinante", article: "artículo", particle: "partícula" },
};
const USAGE_ES = { colloquial: "coloquial", informal: "informal", slang: "jerga", vulgar: "vulgar", derogatory: "despectivo",
  offensive: "ofensivo", obsolete: "obsoleto", archaic: "arcaico", epithet: "epíteto", mythology: "mitología", "classical antiquity": "Antigüedad clásica", dated: "anticuado", rare: "poco común", formal: "formal",
  literary: "literario", figuratively: "figurado", idiomatic: "modismo", humorous: "humorístico", regional: "regional",
  dialectal: "dialectal", nonstandard: "no estándar", transitive: "transitivo", intransitive: "intransitivo",
  pronominal: "pronominal", reflexive: "reflexivo", uncountable: "incontable", countable: "contable",
  historical: "histórico", poetic: "poético", diminutive: "diminutivo", augmentative: "aumentativo",
  "medicine": "medicina", "natural-sciences": "ciencias naturales", "biology": "biología", "human-sciences": "ciencias humanas", "lifestyle": "vida cotidiana", "chemistry": "química", "sciences": "ciencias", "government": "gobierno", "loanword": "extranjerismo", "anatomy": "anatomía", "engineering": "ingeniería", "geography": "geografía", "computing": "informática", "mathematics": "matemáticas", "entertainment": "entretenimiento", "botany": "botánica", "pathology": "patología", "plural-only": "solo plural", "politics": "política", "linguistics": "lingüística", "hobbies": "aficiones", "business": "negocios", "biochemistry": "bioquímica", "law": "derecho", "Christianity": "cristianismo", "physical-sciences": "ciencias físicas", "games": "juegos", "transport": "transporte", "mysticism": "misticismo", "pharmacology": "farmacología", "grammar": "gramática", "military": "militar", "religion": "religión", "nautical": "náutica", "astronomy": "astronomía", "media": "medios", "biblical": "bíblico", "Música": "música", "geology": "geología", "ball-games": "juegos de pelota", "food": "comida", "cooking": "cocina", "inorganic-chemistry": "química inorgánica", "proscribed": "no recomendado", "philosophy": "filosofía", "architecture": "arquitectura", "by extension": "por extensión", "Constelação": "constelación", "arts": "artes", "Política": "política", "literature": "literatura", "geometry": "geometría", "Biologia": "biología", "Gramática": "gramática", "broadcasting": "radio y televisión", "video-games": "videojuegos", "economics": "economía", "Agricultura": "agricultura", "Catholicism": "catolicismo", "História": "historia", "electrical-engineering": "ingeniería eléctrica", "euphemistic": "eufemismo", "history": "historia", "art": "arte", "communications": "comunicaciones", "Catolicismo": "catolicismo", "psychology": "psicología", "Filosofia": "filosofía", "Árvore": "árbol", "cytology": "citología", "ambitransitive": "transitivo e intransitivo", "agriculture": "agricultura", "immunology": "inmunología", "journalism": "periodismo", "Física": "física", "childish": "infantil", "ecology": "ecología", "genetics": "genética", "Economia": "economía", "card-games": "juegos de cartas", "physiology": "fisiología", "finance": "finanzas", "impersonal": "impersonal", "Islam": "islam", "Matemática": "matemáticas", "publishing": "edición", "heraldry": "heráldica", "climatology": "climatología", "archaeology": "arqueología", "Literatura": "literatura", "Psicologia": "psicología", "Geologia": "geología", "film": "cine", "aeronautics": "aeronáutica", "aerospace": "aeroespacial", "logic": "lógica", "ecclesiastical": "eclesiástico", "education": "educación", "Etnônimo": "etnónimo", "Southern-Brazil": "sur de Brasil", "North-Brazil": "norte de Brasil", "Northeast-Brazil": "nordeste de Brasil", "endearing": "cariñoso", "neurology": "neurología", "automotive": "automoción", "meteorology": "meteorología", "Futebol": "fútbol", "anthropology": "antropología", "Militar": "militar", "auxiliary": "auxiliar", "Fonética": "fonética", "LGBT": "LGBT", "ophthalmology": "oftalmología", "fiction": "ficción", "pseudoscience": "pseudociencia", "folklore": "folclore", "microbiology": "microbiología", "Astronomia": "astronomía", "slur": "insulto", "astrology": "astrología", "dentistry": "odontología", "Geometria": "geometría", "Sexualidade": "sexualidad", "arithmetic": "aritmética", "law-enforcement": "policía", "parapsychology": "parapsicología", "entomology": "entomología", "Crime": "delito", "Paleontologia": "paleontología", "geopolitics": "geopolítica", "algebra": "álgebra", "cardiology": "cardiología", "Cor": "color", "board-games": "juegos de mesa", "chess": "ajedrez", "fantasy": "fantasía", "rail-transport": "ferrocarril", "railways": "ferrocarril", "construction": "construcción", "fishing": "pesca", "mycology": "micología", "Jogo": "juego", "oncology": "oncología", "Sociologia": "sociología", "Farmácia": "farmacia", "computer-hardware": "hardware", "clothing": "ropa", "ichthyology": "ictiología", "mechanical-engineering": "ingeniería mecánica", "Televisão": "televisión", "embryology": "embriología", "Anglicism": "anglicismo", "Letra": "letra", "Folclore": "folclore", "ethics": "ética", "Psiquiatria": "psiquiatría", "athletics": "atletismo", "graph-theory": "teoría de grafos", "printing": "imprenta", "dermatology": "dermatología", "Eletrônica": "electrónica", "banking": "banca", "linear-algebra": "álgebra lineal", "dance": "danza", "dancing": "danza", "Bioquímica": "bioquímica", "manufacturing": "fabricación", "Telefonia": "telefonía", "Dança": "danza", "Lógica": "lógica", "Bebida": "bebida", "Antropologia": "antropología", "bullfighting": "tauromaquia", "sports": "deportes", "music": "música", "zoology": "zoología", "physics": "física", "theater": "teatro", "theology": "teología", "Judaism": "judaísmo", "usually": "normalmente", "Comemoração": "conmemoración", "Mineral": "mineral", "Heráldica": "heráldica", "Internet": "internet", "perfective": "perfectivo", "relational": "relacional", "invariable": "invariable", "singular-only": "solo singular", "collective": "colectivo", "metonymically": "por metonimia", "ironic": "irónico", "copulative": "copulativo", "ergative": "ergativo", "capitalized": "con mayúscula",
  abbreviation: "abreviatura", acronym: "sigla", initialism: "sigla", neologism: "neologismo", familiar: "familiar" };
const usage = (u) => (LANG === "es" ? USAGE_ES[u] || u : u);
// the headword line and the notes on a form: "casa f (plural casas)", "feminine plural of"
const HEAD_ES = { plural: "plural", feminine: "femenino", masculine: "masculino", singular: "singular", or: "o", and: "y", "first-person": "1.ª persona", "second-person": "2.ª persona", "third-person": "3.ª persona", "first/third-person": "1.ª/3.ª persona", present: "presente", past: "pasado", participle: "participio", preterite: "pretérito", uncountable: "incontable", countable: "contable",
  comparable: "admite grado", not: "no", by: "según el", sense: "significado", invariable: "invariable", comparative: "comparativo", superlative: "superlativo", usually: "normalmente", diminutive: "diminutivo", augmentative: "aumentativo", no: "sin", short: "breve", gerund: "gerundio", indicative: "de indicativo", subjunctive: "de subjuntivo", imperfect: "imperfecto", pluperfect: "pluscuamperfecto", future: "futuro", conditional: "condicional", imperative: "imperativo", personal: "personal", infinitive: "infinitivo", degree: "", female: "femenino", equivalent: "", rare: "poco usada", form: "forma", of: "de" };
const wordsEs = (t) => t.replace(/past participle/g, "participle").replace(/[a-z]+(?:[-/][a-z]+)*/g, (w) => HEAD_ES[w] ?? w).replace(/ {2,}/g, " ").trim();
const headLine = (h, word) => (LANG === "es" && h.startsWith(word) ? word + h.slice(word.length).replace(/(^|[\s(,])([a-z][a-z/-]+)(?=[\s),]|$)/g, (m, a, w) => (HEAD_ES[w] != null ? a + HEAD_ES[w] : m)) : h);
const PRON = ["eu", "tu", "ele/ela/você", "nós", "vós", "eles/elas/vocês"];
const PRON_SHORT = ["eu", "tu", "ele/ela", "nós", "vós", "eles/elas"];
const TENSE = {
  en: { ind_pres: "Present", ind_pret: "Preterite", ind_impf: "Imperfect", ind_plup: "Pluperfect", ind_fut: "Future",
    cond: "Conditional", sub_pres: "Present subjunctive", sub_impf: "Imperfect subjunctive", sub_fut: "Future subjunctive",
    imp_aff: "Affirmative imperative", imp_neg: "Negative imperative", pers_inf: "Personal infinitive" },
  es: { ind_pres: "Presente", ind_pret: "Pretérito perfecto simple", ind_impf: "Pretérito imperfecto",
    ind_plup: "Pluscuamperfecto", ind_fut: "Futuro", cond: "Condicional", sub_pres: "Presente de subjuntivo",
    sub_impf: "Imperfecto de subjuntivo", sub_fut: "Futuro de subjuntivo", imp_aff: "Imperativo afirmativo",
    imp_neg: "Imperativo negativo", pers_inf: "Infinitivo personal" },
};
const tense = (id) => TENSE[LANG][id] || id;
const TER = {
  ind_pres: ["tenho", "tens", "tem", "temos", "tendes", "têm"],
  ind_impf: ["tinha", "tinhas", "tinha", "tínhamos", "tínheis", "tinham"],
  ind_fut: ["terei", "terás", "terá", "teremos", "tereis", "terão"],
  cond: ["teria", "terias", "teria", "teríamos", "teríeis", "teriam"],
  sub_pres: ["tenha", "tenhas", "tenha", "tenhamos", "tenhais", "tenham"],
  sub_impf: ["tivesse", "tivesses", "tivesse", "tivéssemos", "tivésseis", "tivessem"],
  sub_fut: ["tiver", "tiveres", "tiver", "tivermos", "tiverdes", "tiverem"],
};
const PERFECT = {
  en: [["Present perfect", "ind_pres"], ["Past perfect", "ind_impf"], ["Future perfect", "ind_fut"],
    ["Conditional perfect", "cond"], ["Present perfect subjunctive", "sub_pres"],
    ["Pluperfect subjunctive", "sub_impf"], ["Future perfect subjunctive", "sub_fut"]],
  es: [["Pretérito perfecto compuesto", "ind_pres"], ["Pluscuamperfecto compuesto", "ind_impf"],
    ["Futuro perfecto", "ind_fut"], ["Condicional perfecto", "cond"], ["Pretérito perfecto de subjuntivo", "sub_pres"],
    ["Pluscuamperfecto de subjuntivo", "sub_impf"], ["Futuro perfecto de subjuntivo", "sub_fut"]],
};

// bump when the data files are rebuilt, so browsers do not keep old copies
const DATA_V = "2026-12-16k";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const key = (w) => { const k = fold(w).replace(/[^a-z0-9]/g, "").slice(0, 2); return k ? (k + "__").slice(0, 2) : "__"; };
const link = (w) => `<a href="#/pt/${encodeURIComponent(w)}">${esc(w)}</a>`;

const cache = {};
async function shard(lang, w) {
  const id = lang + "/" + key(w);
  if (!(id in cache)) {
    cache[id] = fetch(`data/${id}.json?v=${DATA_V}`).then((r) => (r.ok ? r.json() : lang === "pt" ? { e: {}, f: {} } : {}))
      .catch(() => (lang === "pt" ? { e: {}, f: {} } : {}));
  }
  return cache[id];
}

// Portuguese lookup: exact, then case-folded, then accent-folded match within the shard.
async function lookupPt(q) {
  const d = await shard("pt", q);
  const exact = (obj) => (obj[q] ? [q, obj[q]] : obj[q.toLowerCase()] ? [q.toLowerCase(), obj[q.toLowerCase()]] : null);
  const loose = (obj) => { const f = fold(q); const k = Object.keys(obj).find((w) => fold(w) === f); return k ? [k, obj[k]] : null; };
  // an exact match of either kind beats a case- or accent-insensitive one (formosa the adjective, not Formosa = Taiwan)
  let entry = exact(d.e), form = exact(d.f);
  if (!entry && !form) { entry = loose(d.e); form = loose(d.f); }
  if (!entry && /^se\s/i.test(q.trim())) form = null;
  const m = !entry && !form && q.trim().match(ARTICLE.pt);
  if (m) return lookupPt(m[1]);
  const r = !entry && q.trim().toLowerCase().match(REFL_PT);
  if (r) {
    const base = r[1] || r[2], b = await lookupPt(base);
    if (b.entry && b.entry[1].some((e) => e.pos === "verb")) return { entry: [base + "-se", reflexiveEntries(b.entry[1])], form: null, reflexive: base };
  }
  return { entry, form };
}
// ---- reflexive (pronominal) verbs: tornar-se, lembrar-se; convertirse, acordarse
const REFL_PT = /^(?:([a-zà-ú]*(?:ar|er|ir|or|ôr))-?\s?se|se\s+([a-zà-ú]*(?:ar|er|ir|or|ôr)))$/;
const REFL_ES = /^([a-záéíóúñ]+?(?:ar|er|ir|ír))se$/;
const isReflSense = (x) => (x.u || []).some((u) => /pronominal|reflexive/.test(u));
// the verb's reflexive meanings first, marked; the rest after them
function reflexiveEntries(entries) {
  return entries.filter((e) => e.pos === "verb").map((e) => {
    const r = e.s.filter(isReflSense), o = e.s.filter((x) => !isReflSense(x));
    return { ...e, refl: r.length, s: [...r, ...o] };
  });
}
function reflexiveBanner(word, base, entries) {
  const es = LANG === "es", n = entries.reduce((k, e) => k + (e.refl || 0), 0);
  const sp = [...new Set([...entries.flatMap((e) => (e.esm || []).filter((m) => m[1] === "refl").map((m) => m[0])),
    ...entries.flatMap((e) => e.s.filter(isReflSense).flatMap((x) => (x.es || []).map((t) => t[0])))])].slice(0, 3);
  const c = entries.find((e) => e.conj)?.conj, f = (id, i) => c?.t?.[id]?.[i]?.[0]?.[0];
  const p1 = f("ind_pres", 0), p3 = f("ind_pret", 2) || base;
  const br = `ele se ${p3}`, pt = `${p3}-se`;
  return `<div class="apref">🔁 <b>${es ? "Verbo pronominal (reflexivo)" : "Reflexive (pronominal) verb"}</b>: ${esc(word)} ${es
    ? `se usa con <i>me, te, se, nos, vos</i>${p1 ? ` (<i>eu me ${esc(p1)}</i>)` : ""}. En Brasil el pronombre suele ir delante (<i>${esc(br)}</i>); en Portugal, detrás (<i>${esc(pt)}</i>).`
    : `goes with <i>me, te, se, nos, vos</i>${p1 ? ` (<i>eu me ${esc(p1)}</i>)` : ""}. In Brazil the pronoun usually comes first (<i>${esc(br)}</i>); in Portugal after the verb (<i>${esc(pt)}</i>).`}
    ${n ? (es ? ` Los significados reflexivos van primero.` : ` Its reflexive meanings are listed first.`) : (es ? ` El diccionario no marca significados reflexivos propios: es ${link(base)} con el pronombre.` : ` The dictionary has no separate reflexive meaning: it is ${link(base)} with the pronoun.`)}
    ${sp.length && es ? ` En español: <i data-gl="es">${sp.map(esc).join(", ")}</i>${/se$/.test(sp[0]) ? "" : " (+ se)"}.` : ""}</div>`;
}
// conjugation with the pronoun: me torno / torno-me
const CLITIC = ["me", "te", "se", "nos", "vos", "se"];
function reflexiveConj(c) {
  const t = {};
  for (const [id, rows] of Object.entries(c.t)) t[id] = rows.map((list, i) => (list || []).map(([f, r]) =>
    [id === "imp_aff" ? `${f}-${CLITIC[i]}` : id === "pers_inf" ? `${f}-${CLITIC[i]}` : `${CLITIC[i]} ${f}`, r]));
  return { ...c, inf: c.inf + "-se", ger: c.ger.map(([f, r]) => [f + "-se", r]), t };
}
// Words the dictionary does not list as such: old spellings, plurals, verbs with pronouns... (variants.js)
async function lookupOld(q) {
  const vs = wordVariants(q), old = new Set(vs.filter(isOldSpelling));
  for (const v of vs) {
    const r = await lookupPt(v);
    if (r.entry || r.form) return { modern: (r.entry || r.form)[0], oldSpelling: old.has(v), ...r };
  }
  return null;
}

// ---- archaic words: every meaning marked archaic/obsolete, or only some
const isOldSense = (s) => (s.u || []).some((u) => /archaic|obsolete|dated/.test(u)) ||
  /^(archaic|obsolete|dated)\b|spelling of|^variante|^forma antiga|^o mesmo que/i.test(s.g);
function archaicInfo(entries) {
  const senses = entries.flatMap((e) => e.s);
  const old = senses.filter(isOldSense);
  if (!old.length) return null;
  // today's word, when the dictionary says it: "obsolete spelling of réis", "O mesmo que traidor", e.see
  let modern = null;
  for (const s of old) {
    const m = s.g.match(/(?:spelling of|form of|o mesmo que|variante(?: [\p{L}]+)* de)\s+([\p{L}-]+)/iu);
    if (m) { modern = m[1].toLowerCase(); break; }
  }
  if (!modern) modern = (entries.find((e) => e.see) || {}).see?.[0] || null;
  return { all: old.length === senses.length, modern };
}
function archaicBanner(entries, word) {
  const a = archaicInfo(entries);
  if (!a) return "";
  if (!a.modern && word && ARCHAIC[word.toLowerCase()]) a.modern = ARCHAIC[word.toLowerCase()];
  return `<div class="archaic">⏳ <b>${esc(a.all ? L("archaicAll") : L("archaicSome"))}</b>${a.modern ? ` ${esc(L("todaySay"))} ${link(a.modern)}.` : ""}</div>`;
}
// "el habla", "la reunión", "the meeting", "to speak": without the article, if the whole text is not a headword
const ARTICLE = { es: /^(?:el|la|los|las|lo|un|una|unos|unas)\s+(.+)$/i, en: /^(?:the|a|an|to)\s+(.+)$/i,
  pt: /^(?:o|a|os|as|um|uma|uns|umas)\s+(.+)$/i };
// alimpar / limpar, amostrar / mostrar: the extra a- at the start of a verb
const PAIR_SAME = /^(?:alternative form of|o mesmo que|mesmo que|variante de|forma alternativa de|same as)\s+(\S+)/i;
async function verbOf(w) {
  const { entry } = await lookupPt(w);
  const v = entry && entry[0].toLowerCase() === w && entry[1].filter((e) => e.pos === "verb");
  return v && v.length ? v : null;
}
const glossOf = (v) => (v[0].s[0]?.g || "").replace(/\s*[(:;].*$/, "");
const esAll = (v) => v.flatMap((e) => e.s.flatMap((x) => (x.es || []).map((t) => t[0])));
// the Spanish word for it, preferring the look-alike (pagar -> pagar, not comprar)
const esOf = (v, w) => {
  const all = v.flatMap((e) => e.s.flatMap((x) => (x.es || []).map((t) => t[0]))).filter((t) => !/\s/.test(t));
  const stem = fold(w).replace(/^a(?=[^aeiou])/, "").slice(0, 4);
  return all.find((t) => fold(t) === fold(w)) || all.find((t) => fold(t).replace(/^a(?=[^aeiou])/, "").startsWith(stem)) || "";
};
const pointsTo = (v, w) => v.some((e) => e.s.some((x) => { const m = (x.g || "").match(PAIR_SAME); return m && m[1].replace(/[.,;]$/, "") === w; }));
async function fillAPrefix() {
  const box = document.getElementById("apref");
  if (!box || !box.dataset.w) return;
  const word = box.dataset.w; box.removeAttribute("data-w");
  // the a- verb and the verb without it (assoprar -> soprar, arrebentar -> rebentar)
  let withA, without;
  if (word.startsWith("a")) { withA = word; without = word.slice(1); if (/^(ss|rr)/.test(without)) without = without.slice(1); }
  else { without = word; withA = "a" + word; }
  const [va, vb] = await Promise.all([verbOf(withA), verbOf(without)]);
  if (!va || !vb || !box.isConnected) return;
  const es = LANG === "es";
  const same = pointsTo(va, without) || pointsTo(vb, withA) || glossOf(va) === glossOf(vb) || glossOf(va) === without
    || ((a, b) => a.length && b.length && (b.includes(a[0]) || a.includes(b[0])))(esAll(va), esAll(vb));
  if (!same && word === without) return box.remove(); // on "falar", no box for the unrelated "afalar"
  const main = pointsTo(vb, withA) ? withA : without; // presentar -> apresentar is the usual one
  const rare = main === withA ? without : withA;
  const sp = esOf(main === withA ? va : vb, main);
  let html;
  if (same && main === withA) {
    html = es
      ? `<b>¿Por qué «${esc(withA)}» y «${esc(without)}»?</b> Es el mismo verbo. En portugués se impuso la forma con <b>a-</b> (del latín <i>ad-</i>), aunque el español se quedó con la forma sin ella: lo normal es ${link(withA)}; ${esc(without)} es raro.${sp ? ` En español: <i data-gl="es">${esc(sp)}</i>.` : ""}`
      : `<b>Why «${esc(withA)}» and «${esc(without)}»?</b> They are the same verb. Portuguese settled on the form with <b>a-</b> (from Latin <i>ad-</i>), while Spanish kept the one without it: the usual word is ${link(withA)}; ${esc(without)} is rare.${sp ? ` In Spanish: <i data-gl="es">${esc(sp)}</i>.` : ""}`;
  } else if (same) {
    html = es
      ? `<b>¿Por qué «${esc(withA)}» y «${esc(without)}»?</b> Es el mismo verbo. Esa <b>a-</b> inicial (la «a protética») no cambia el significado: se añadió en el habla popular y en textos antiguos, igual que en el español rural <i>arrecordar, amostrar, afigurarse</i>. Hoy lo normal es ${link(main)}; ${esc(rare)} suena ${main === withA ? "raro" : "popular o antiguo"}.${sp ? ` En español: <i data-gl="es">${esc(sp)}</i>.` : ""}`
      : `<b>Why «${esc(withA)}» and «${esc(without)}»?</b> They are the same verb. That extra <b>a-</b> at the start (a "prothetic a") doesn't change the meaning: it crept in through everyday speech and older writing, the way rural Spanish says <i>arrecordar, amostrar</i>. Today the usual form is ${link(main)}; ${esc(rare)} sounds ${main === withA ? "unusual" : "folksy or old-fashioned"}.${sp ? ` In Spanish: <i data-gl="es">${esc(sp)}</i>.` : ""}`;
  } else {
    const ga = glossOf(va), gb = glossOf(vb), ea = esOf(va, withA), eb = esOf(vb, without);
    const show = (w, g, e) => `${link(w)} = ${esc(es && e ? e : g)}`;
    html = es
      ? `<b>¿Por qué «${esc(withA)}» y «${esc(without)}»?</b> Aquí la <b>a-</b> es un prefijo (del latín <i>ad-</i>, «hacia, hacer que») y cambia el significado: ${show(withA, ga, ea)} · ${show(without, gb, eb)}.`
      : `<b>Why «${esc(withA)}» and «${esc(without)}»?</b> Here the <b>a-</b> is a prefix (Latin <i>ad-</i>, "toward, make") and it changes the meaning: ${show(withA, ga, ea)} · ${show(without, gb, eb)}.`;
  }
  box.className = "apref";
  box.innerHTML = `💡 ${html}`;
}
async function lookupEs(q) {
  const d = await shard("es", q);
  const lo = q.toLowerCase().trim();
  if (d[lo] && !REFL_ES.test(lo)) return d[lo];
  const k = Object.keys(d).find((w) => fold(w) === fold(q));
  if (k) return d[k];
  const m = lo.match(ARTICLE.es);
  if (m) return lookupEs(m[1]);
  const r = lo.match(REFL_ES);
  if (r) {
    const base = r[1].replace(/ír$/, "ir"), hits = (await lookupEs(base)) || [];
    const out = [];
    for (const [w, g, reg] of hits) {
      const v = (await lookupPt(w)).entry;
      const verb = v && v[1].filter((e) => e.pos === "verb");
      if (!verb || !verb.length) continue;
      const rs = verb.flatMap((e) => e.s.filter(isReflSense));
      // a reflexive meaning that matches this Spanish verb comes first
      const fit = rs.find((x) => (x.es || []).some((t) => fold(t[0]).startsWith(fold(base))));
      if (fit) out.push([w + "-se", fit.g, reg, 0]);
      else if (!rs.length) out.push([w + "-se", g, reg, 1]); // converter-se, transformar-se
      else out.push([w, g, reg, 2]);                        // mudar-se means "to move house": keep plain mudar
    }
    out.sort((a, b) => a[3] - b[3]);
    // the reflexive index (acordarse -> lembrar-se) first, then the verbs found through the plain verb
    const direct = d[lo] || [];
    const res = [...direct, ...out.map((x) => x.slice(0, 3)).filter((x) => !direct.some((y) => y[0] === x[0]))];
    res.reflexive = base;
    return res.length ? res : null;
  }
  return null;
}
async function lookupEn(q) {
  const lo = q.toLowerCase().trim();
  const d = await shard("en", lo);
  if (d[lo]) return d[lo];
  const m = lo.match(ARTICLE.en);
  if (!m) return null;
  const hits = await lookupEn(m[1]);
  if (!hits) return null;
  // "to hate": only verbs; "the hate", "a hate": no verbs
  const keep = /^to\s/.test(lo) ? hits.filter((h) => h[3] === "verb") : hits.filter((h) => h[3] && h[3] !== "verb");
  return keep.length ? keep : hits;
}

function flagChip([c, sub]) {
  const f = COUNTRY[c] ? COUNTRY[c][0] : "";
  const name = cname(c);
  const label = sub === "spelling" ? `${name} · ${L("spelling")}` : sub ? `${name} · ${sub}` : name;
  return `<span class="chip reg" title="${esc(L("usedIn"))} ${esc(label)}">${f} ${esc(label)}</span>`;
}
function regionMark(r) {
  return r ? ` <small title="${esc(cname(r))}">${COUNTRY[r][0]}</small>` : "";
}
// With its entry, a translation says what it is: "el preso (sustantivo)", "arrestado (adjetivo)".
const EK_ART = { m: "el", f: "la", c: "el/la", e: "el", M: "los", F: "las" };
const EK_NAME = { a: "adjetivo", v: "verbo", d: "adverbio", n: "sustantivo" };
function esKind(w, e, label) {   // [article, label]
  const ks = e && e.ek && e.ek[w] ? e.ek[w].split(",") : [];
  const here = { noun: "n", adj: "a", verb: "v", adv: "d" }[e && e.pos];
  const k = ks.find((x) => x[0] === here) || ks[0];
  if (!k) return ["", ""];
  const name = k[0] === "n" && "fe".includes(k[1] || "-") ? "sustantivo femenino" : k[0] === "n" && k[1] === "m" ? "sustantivo masculino" : EK_NAME[k[0]];
  // "preso" is also a noun: say so under the adjective
  const noun = here === "a" && k[0] === "a" && ks.find((x) => x[0] === "n" && x[1]);
  return [k[0] === "n" && k[1] ? EK_ART[k[1]] : "", label ? name + (noun ? `; también sustantivo: ${EK_ART[noun[1]]} ${w}` : "") : ""];
}
function esWord([w, tags], e = null, label = false) {
  const places = (tags || []).map((c) => ES_PLACE[c]).filter(Boolean), [art, kind] = esKind(w, e, label);
  return `${art ? `<span class="esart">${art}</span> ` : ""}<b class="esw" data-gl="es">${esc(w)}</b>${kind ? ` <small class="sub">(${esc(kind)})</small>` : ""}${places.length ? ` <small class="sub">${places.join(" ")}</small>` : ""}`;
}
function describeForm(code) {
  if (code === "1913 spelling") return esc(LANG === "es" ? "grafía antigua (anterior a 1911)" : "old spelling (before 1911)");
  if (!code.includes(":")) {
    if (LANG !== "es") return esc(code);
    const m = code.match(/^(.*?) of (\S+)$/);   // only the note: the word after "of" stays Portuguese
    return esc(m ? `${wordsEs(m[1])} de ${m[2]}` : wordsEs(code));
  }
  const [tid, i] = code.split(":");
  return `${esc(tense(tid))}, <i>${esc(PRON[+i])}</i>`;
}

// Voices: the device's own Portuguese voices, best first. Apple's "Premium"/"Enhanced" ones sound most natural.
let VOICE = localStorage.getItem("voice") === "m" ? "m" : "f";
// Portuguese voices by gender. Quality decides first: natural/neural voices (Edge, Windows, Android),
// then Apple's Premium/Enhanced, then Google's, then the standard ones; the robotic "Eloquence"
// novelty voices (Flo, Reed, Grandpa...) only when nothing else exists.
const FEMALE = ["francisca", "thalita", "raquel", "fernanda", "brenda", "giovanna", "leila", "manuela", "yara", "elza",
  "luciana", "joana", "catarina", "helena", "maria", "google português"];
const MALE = ["antonio", "antónio", "duarte", "donato", "fabio", "julio", "humberto", "valerio", "nicolau", "felipe", "daniel", "ricardo", "thiago"];
const NOVELTY = /\b(flo|sandy|shelley|reed|eddy|rocko|grandma|grandpa)\b/;
function voiceQuality(n) {
  if (/natural|neural|online/.test(n)) return 0;
  if (/premium|enhanced|melhorad|aprimorad|siri/.test(n)) return 1;
  if (/google/.test(n)) return 2;
  if (NOVELTY.test(n)) return 4;
  return 3;
}
function pickVoice(lang) {
  const all = speechSynthesis.getVoices().filter((v) => v.lang.replace("_", "-").toLowerCase().startsWith(lang.toLowerCase()));
  const want = VOICE === "m" ? MALE : FEMALE, other = VOICE === "m" ? FEMALE : MALE;
  const rank = (v) => {
    const n = v.name.toLowerCase();
    const g = want.some((x) => n.includes(x)) ? 0 : other.some((x) => n.includes(x)) || (VOICE === "m" ? /flo|sandy|shelley|grandma/ : /reed|eddy|rocko|grandpa/).test(n) ? 2 : 1;
    return g * 10 + voiceQuality(n); // the right gender first, then the most natural voice
  };
  return all.sort((a, b) => rank(a) - rank(b))[0] || null;
}
// What the read-aloud button is doing, shown next to it (loading the voice, or why it is silent)
function sayStatus(msg) {
  let el = $("#saynote");
  if (!el) { el = document.createElement("div"); el.id = "saynote"; el.setAttribute("role", "status"); document.body.append(el); }
  el.textContent = msg || ""; el.hidden = !msg;
}
const SAY = {
  en: { load: (p) => `Getting the male voice… ${p}% (only the first time)`, make: "Preparing the voice…", none: "This device has no Portuguese voice. Try the male voice, which comes with the site.", err: "The voice could not be played. Try again." },
  es: { load: (p) => `Descargando la voz masculina… ${p} % (solo la primera vez)`, make: "Preparando la voz…", none: "Este dispositivo no tiene voz en portugués. Prueba la voz masculina, que viene con la página.", err: "No se pudo reproducir la voz. Inténtalo de nuevo." },
};
let sayId = 0;            // the latest thing asked for; older ones are dropped
let ttsWorker = null, audioCtx = null, audioNode = null;
const clips = new Map();  // sound already made, to replay at once
const deviceVoices = () => new Promise((done) => {   // the list arrives late in Chrome
  if (speechSynthesis.getVoices().length) return done();
  speechSynthesis.addEventListener("voiceschanged", done, { once: true });
  setTimeout(done, 1500);
});
function startTts() {
  if (ttsWorker) return;
  ttsWorker = new Worker("tts-worker.js?v=4", { type: "module" });
  ttsWorker.onmessage = ({ data }) => {
    if (data.type === "progress") { if (ttsWorker.wanted) sayStatus(data.p < 1 ? SAY[LANG].load(Math.round(data.p * 100)) : SAY[LANG].make); return; }
    if (data.type === "audio") { ttsWorker.failed = false; clips.set(ttsWorker.keys[data.id], data); if (clips.size > 60) clips.delete(clips.keys().next().value); }
    delete ttsWorker.keys[data.id];
    if (data.id !== sayId) return;
    ttsWorker.wanted = false;
    if (data.type === "audio") playClip(data);
    else { console.warn("voice:", data.error); ttsWorker.failed = true; if (deviceMute) { deviceMute = false; return sayStatus(SAY[LANG].err); } speakDevice(ttsWorker.last[0], ttsWorker.last[1], data.id); }   // offline: the device's voice
  };
  ttsWorker.onerror = () => { ttsWorker.failed = true; if (deviceMute) sayStatus(SAY[LANG].err); else if (ttsWorker.last) speakDevice(...ttsWorker.last, sayId); };
  ttsWorker.keys = {};
}
function playClip({ audio, rate }) {
  sayStatus("");
  if (audioNode) try { audioNode.stop(); } catch { /* already over */ }
  const buf = audioCtx.createBuffer(1, audio.length, rate);
  buf.copyToChannel(audio, 0);
  audioNode = audioCtx.createBufferSource();
  audioNode.buffer = buf; audioNode.connect(audioCtx.destination); audioNode.start();
}
// the dictionary's own pronunciation of each word, for the site's voice ("de", "o"... are said weakly: left to the rules)
async function knownSounds(text, region) {
  const out = {};
  await Promise.all([...new Set(text.toLowerCase().match(/\p{L}{3,}/gu) || [])].map(async (w) => {
    const { entry } = await lookupPt(w).catch(() => ({}));
    const ipa = entry && entry[0].toLowerCase() === w && entry[1].map((e) => e.ipa && e.ipa[region]).find(Boolean);
    if (ipa && /\p{L}/u.test(ipa) && !/\s/.test(ipa.split(",")[0].trim())) out[w] = ipa.split(",")[0];
  }));
  return out;
}
async function speakDevice(text, lang, id) {
  if (!("speechSynthesis" in window)) return sayStatus(SAY[LANG].none);
  await deviceVoices();
  if (id !== sayId) return;
  const v = pickVoice(lang) || pickVoice("pt");
  if (!v && speechSynthesis.getVoices().length) return sayStatus(SAY[LANG].none);
  sayStatus("");
  const go = (again) => {
    const u = new SpeechSynthesisUtterance(text);
    window.sayNow = u;   // kept, or the browser may discard it and go silent
    u.lang = v ? v.lang : lang;
    if (v) u.voice = v;
    // calm and natural: a touch slower than normal; the female voice a little lower, which sounds warmer
    u.rate = 0.88;
    u.pitch = VOICE === "f" ? 0.92 : 0.97;
    let started = false, dropped = false;
    u.onstart = () => { started = true; };
    // some browsers (those inside other apps) list the voices but end at once without a sound: use the site's voice
    u.onend = () => { const silent = !started && !dropped; dropped = true; if (silent && id === sayId && !siteVoice(text, lang, id, true)) sayStatus(SAY[LANG].err); };
    u.onerror = (e) => { if (id === sayId && !/interrupted|canceled/.test(e.error)) sayStatus(SAY[LANG].err); };
    speechSynthesis.resume();
    speechSynthesis.speak(u);
    // now and then a browser swallows it: once more
    if (again) setTimeout(() => { if (!started && !dropped && id === sayId) { dropped = true; speechSynthesis.cancel(); setTimeout(() => id === sayId && go(false), 120); } }, 1500);
  };
  go(true);
}
let deviceMute = false;   // this browser's own voices make no sound
// the voice that comes with the site; false if it can't be used
function siteVoice(text, lang, id, mute = false) {
  if (mute) deviceMute = true;
  if (!window.Worker || !audioCtx || (mute && ttsWorker?.failed)) return false;
  const k = lang + "|" + text;
  if (clips.has(k)) { playClip(clips.get(k)); return true; }
  startTts();
  Object.assign(ttsWorker, { wanted: true, last: [text, lang] });
  ttsWorker.keys[id] = k;
  sayStatus(SAY[LANG].make);
  knownSounds(text, lang.slice(3)).then((known) => ttsWorker.postMessage({ id, text, lang, known }));
  return true;
}
function speak(text, lang) {
  const id = ++sayId, busy = "speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending);
  if (busy) speechSynthesis.cancel();
  if (audioNode) { try { audioNode.stop(); } catch { /* already over */ } audioNode = null; }
  // the female voice is the device's. The male one comes with the site, unless the device has a natural male voice.
  const own = "speechSynthesis" in window && pickVoice(lang);
  const good = own && voiceQuality(own.name.toLowerCase()) < 2 && MALE.some((x) => own.name.toLowerCase().includes(x));
  if (window.AudioContext) { audioCtx ||= new AudioContext(); audioCtx.resume(); }   // inside the click, or phones keep it silent
  if (((VOICE === "m" && !good) || deviceMute) && siteVoice(text, lang, id)) return;
  // speaking right after cancelling is what made it go silent: wait a moment
  if (busy) setTimeout(() => id === sayId && speakDevice(text, lang, id), 120);
  else speakDevice(text, lang, id);
}
if ("speechSynthesis" in window) speechSynthesis.getVoices();   // ask early: the list loads in the background
function setVoice(g) {
  VOICE = g; localStorage.setItem("voice", g);
  document.querySelectorAll(".voicebtn").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g));
}
window.setVoice = setVoice;
window.speak = speak;

// ------------------------------------------------------------------ views
function header(word, entries, tab) {
  const ipa = Object.assign({}, ...entries.map((e) => e.ipa || {}));
  const regions = [];
  entries.forEach((e) => e.s.forEach((s) => s.r.forEach((r) => {
    if (!regions.some((x) => x[0] === r[0])) regions.push([r[0], null]);
  })));
  const hasConj = entries.some((e) => e.conj);
  const w = esc(word).replace(/'/g, "\\'");
  return `<div class="card whead">
    <div class="wtop"><h1 class="word">${esc(word)}</h1>${entries[0]?.ff ? "" : saveButton(word)}</div>
    ${heroLines(entries)}${tab === "dict" ? heroExample(entries) : ""}
    <div class="pron">
      ${["BR", "PT"].map((c) => `<span>${COUNTRY[c][0]} ${ipa[c] ? esc(ipa[c]) : ""}
        <button class="say" onclick="speak('${w}','pt-${c}')" aria-label="${esc(L("listen"))}, ${esc(cname(c))}">▶ ${esc(L("listen"))}</button></span>`).join("")}
      <span class="voices" role="group" aria-label="${esc(L("voice"))}">${esc(L("voice"))}:
        <button class="say voicebtn" data-g="f" aria-pressed="${VOICE === "f"}" onclick="setVoice('f')">♀ ${esc(L("female"))}</button>
        <button class="say voicebtn" data-g="m" aria-pressed="${VOICE === "m"}" onclick="setVoice('m')">♂ ${esc(L("male"))}</button></span>
    </div>
    ${!regions.length ? "" : `<div class="where">${entries.some((e) => e.s.some((s) => !s.r.length))
        ? `<span class="chip">🌐 ${esc(L("everywhere"))}</span><b>${esc(L("plusRegional"))}</b>${regions.map(flagChip).join("")}`
        : `<b>${esc(L("where"))}</b>` + regions.map(flagChip).join("")}</div>`}
    ${archaicBanner(entries, word)}
    ${/-se$/.test(word) && entries.some((e) => "refl" in e) ? reflexiveBanner(word, word.slice(0, -3), entries) : ""}
    ${hasConj ? `<nav class="tabs">
      <a href="#/pt/${encodeURIComponent(word)}" class="${tab === "dict" ? "on" : ""}">${esc(L("dict"))}</a>
      <a href="#/conj/${encodeURIComponent(word)}" class="${tab === "conj" ? "on" : ""}">${esc(L("conj"))}</a>
    </nav>` : ""}
  </div>`;
}

// ---- the answer first: the main translations at the top of the page, by part of speech
// the best Spanish of one entry: `top` (ordered by real use, tools/build_top.py), or the order of the dictionaries
function spanishWords(e) {
  const own = (e.esm || []).filter((m) => !m[1]), hand = own.filter((m) => m[2] === "hand").map((m) => m[0]);
  const all = [...hand, ...(e.esg || []).map((t) => t[0]), ...e.s.filter((s) => !isOldSense(s)).flatMap((s) => (s.es || []).map((t) => t[0])), ...esAll([e]), ...own.map((m) => m[0]),
    ...(e.esd || []).map((d) => d[0].replace(/\.$/, "").toLowerCase()).filter((d) => /^[\p{L}-]+(?: [\p{L}-]+)?$/u.test(d))];
  return [...new Set([...(e.top || []), ...all])].slice(0, e.top ? e.top.length : 4);
}
const autoOnly = (e) => !(e.esg || []).length && !e.s.some((s) => (s.es || []).some((t) => t[2] !== "auto")) && (e.esm || []).some((m) => !m[1] && m[2] === "auto");
const FORM_NOTE = /(?:-person|participle|plural of|spelling|form of|misspelling|initialism|abbreviation|clipping|ellipsis) ?/i;
function englishWords(e) {
  if (e.topen) return e.topen;
  const senses = e.s.filter((s) => !s.pt && !FORM_NOTE.test(s.g)), now = senses.filter((s) => !isOldSense(s));
  const out = [...(e.enx || []), ...(now.length ? now : senses).map((s) => headWords(s.g)[0])].filter(Boolean);
  if (out.length < 2 && senses[0]) out.push(...headWords(senses[0].g));
  return [...new Set(out)].slice(0, 4);
}
// [[part of speech, words, entry, automatic?]...]: entries of one kind are joined (manga: sleeve, mango)
function mainWords(entries) {
  const groups = new Map();
  for (const e of entries) { if (!groups.has(e.pos)) groups.set(e.pos, []); groups.get(e.pos).push(e); }
  const out = [];
  for (const [pos, es] of groups) {
    const lists = es.map((e) => (LANG === "es" ? spanishWords(e) : englishWords(e)).map((w) => [w, e])), got = [];
    for (let i = 0; i < 4; i++) for (const l of lists) if (l[i] && !got.some((g) => g[0] === l[i][0])) got.push(l[i]);
    if (got.length) out.push([pos, got.slice(0, 3), LANG === "es" && got.every(([, e]) => autoOnly(e))]);
  }
  return out.slice(0, 3);
}
function heroLines(entries) {
  const rows = mainWords(entries);
  if (!rows.length) return "";
  return `<div class="hero">${rows.map(([pos, words, auto]) => `<p><small>${esc(POS[LANG][pos] || pos)}</small>
    <span>${words.map(([w, e]) => (LANG === "es" ? esWord([w, []], e) : `<b class="esw" data-gl="en">${esc(w)}</b>`)).join(", ")}${auto ? ` <span class="chip" title="${esc(AUTO_TIP)}">automática, sin revisar</span>` : ""}</span></p>`).join("")}</div>`;
}
const AUTO_TIP = "Directa del portugués, sin pasar por el inglés: sale de Wikipedia, de reglas de ortografía, de un sinónimo o del traductor, y se comprueba con el significado. Nadie la ha revisado a mano.";
// one short example, the first the dictionary gives
function mainExample(entries) {
  const all = entries.flatMap((e) => e.s.filter((s) => !isOldSense(s)).flatMap((s) => s.x));
  return all.find(([pt]) => pt.length >= 12 && pt.length < 90) || null;
}
function heroExample(entries) {
  const x = mainExample(entries);
  if (!x) return "";
  return `<div class="ex"><div class="pt" data-gl="pt">${esc(x[0])}</div>${LANG === "es" ? `<div class="en autotr" data-text="${esc(x[0])}">…</div>` : x[1] ? `<div class="en" data-gl="en">${esc(x[1])}</div>` : ""}</div>`;
}
const more = (title, html) => (html.trim() ? `<details class="more"><summary>${esc(title)}</summary>${html}</details>` : "");

function senseHtml(s, e, shown = null) {
  const chips = `<span class="chips">${s.r.map(flagChip).join("")}${s.u.map((u) => /archaic|obsolete|dated/.test(u)
    ? `<span class="chip old">⏳ ${esc(usage(u))}</span>` : `<span class="chip">${esc(usage(u))}</span>`).join("")}${(s.topics || []).map((u) => `<span class="chip">${esc(usage(u))}</span>`).join("")}</span>`;
  let main;
  if (s.pt) { // definition written in Portuguese (Portuguese Wiktionary): show it, translated automatically
    main = `<span class="gloss" data-gl="pt">${esc(s.g)}</span>${chips}
      ${LANG === "es" && s.d ? `<div class="sub autotr"><span data-gl="es">${esc(s.d)}</span> <span class="chip">${esc(L("autoTr"))}</span></div>` : `<div class="autotr sub" data-text="${esc(s.g)}">…</div>`}`;
  } else if (LANG === "es" && s.es && s.es.length) {
    main = `<span class="gloss">${s.es.map((x) => esWord(x, e)).join(", ")}</span>${chips}
      <div class="sub" style="font-size:14px">${esc(L("inEnglish"))}: <span data-gl="en">${esc(s.g)}</span></div>`;
  } else if (LANG === "es" && glossEs(s.g)) {   // "past participle of prender" -> "participio de prender"
    const g = glossEs(s.g), m = g.match(/^(.* de |falta de ortografía por )([\p{L}-]+)$/u);
    main = `<span class="gloss">${m && !/^(?:municipio|ciudad|pueblo|localidad|barrio|natural|parroquia|estado|distrito)/.test(g) ? esc(m[1]) + link(m[2]) : esc(g)}</span>${chips}`;
  } else {
    main = `<span class="gloss" data-gl="en">${esc(s.g)}</span>${LANG === "es" ? ` <span class="chip">${esc(L("inEnglish"))}</span>` : ""}${chips}`;
  }
  return `<li>${main}
    ${((list) => list.slice(0, 1).map(ex).join("") + more(LANG === "es" ? `${list.length - 1} ejemplo${list.length > 2 ? "s" : ""} más` : `${list.length - 1} more example${list.length > 2 ? "s" : ""}`, list.slice(1).map(ex).join("")))(s.x.filter((x) => x !== shown))}
    ${s.syn && s.syn.length ? `<div class="links">${esc(L("syn"))}: ${s.syn.slice(0, 6).map(link).join(", ")}</div>` : ""}
  </li>`;
}
const ex = ([pt, en]) => `<div class="ex"><div class="pt" data-gl="pt">${esc(pt)}</div>${LANG === "es" ? `<div class="en autotr" data-text="${esc(pt)}">…</div>` : en ? `<div class="en" data-gl="en">${esc(en)}</div>` : ""}</div>`;

// What the page does not say yet: the other Spanish translations, the Spanish definitions, the everyday English
function moreTranslations(e) {
  let out = "";
  const top = new Set(spanishWords(e)), inSenses = new Set(esAll([e]));
  if (LANG === "es") {
    const rest = [...(e.esg || []), ...(e.esm || []).filter((m) => !m[1]).map((m) => [m[0], []])].filter(([w], i, a) => !top.has(w) && !inSenses.has(w) && a.findIndex((x) => x[0] === w) === i);
    if (rest.length) out += `<p>${esc(L("esTrans"))}: ${rest.map((t) => esWord(t, e) + (t[2] && typeof t[2] === "string" ? ` <span class="sub" data-gl="${noteLang(t[2])}">(${esc(t[2])})</span>` : "")).join(", ")}</p>`;
    const defs = (e.esd || []).filter(([g]) => !top.has(g.replace(/\.$/, "").toLowerCase()) && !inSenses.has(g.replace(/\.$/, "").toLowerCase()));
    if (defs.length) out += `<p>${esc(L("esDefs"))}:</p><ol class="senses">${defs.map(([g, r]) => `<li><span data-gl="es">${esc(g)}</span><span class="chips">${r.map((c) => flagChip([c, null])).join("")}</span></li>`).join("")}</ol>`;
    if (e.enx) out += `<p class="sub">${esc(L("inEnglish"))}: ${e.enx.map((w) => `<span data-gl="en">${esc(w)}</span>`).join(", ")}</p>`;
  }
  return out;
}

// "usual, habitual, costumeiro" came out as "habitual, habitual, habitual": when a list repeats a word, each item gets
// its own dictionary translation (the look-alike first), and what still repeats is left out.
async function varyList(src, out) {
  const cut = (t) => t.replace(/[.\s]+$/, "").split(/([;,])\s*/);
  const a = cut(src), b = cut(out), k = (t) => fold(t.trim().toLowerCase()), items = b.filter((_, i) => !(i % 2)).map(k);
  if (items.length < 2 || new Set(items).size === items.length) return out;
  const same = a.length === b.length, used = new Set(), keep = [];
  for (let i = 0; i < b.length; i += 2) {
    const w = same ? a[i].trim().toLowerCase() : "", repeated = items.filter((x) => x === k(b[i])).length > 1;
    let t = b[i].trim();
    if (repeated && w && !/\s/.test(w) && LANG === "es") {
      const { entry } = await lookupPt(w).catch(() => ({}));
      const c = entry ? entry[1].flatMap((e) => [...(e.esg || []).map((x) => x[0]), ...esAll([e]), ...(e.esm || []).filter((x) => !x[1]).map((x) => x[0])]) : [];
      c.sort((x, y) => (k(y) === k(w)) - (k(x) === k(w)));
      t = c.find((x) => !used.has(k(x))) || t;
    }
    if (used.has(k(t))) continue;
    used.add(k(t)); keep.push((keep.length ? b[i - 1] + " " : "") + t);
  }
  return keep.join("");
}
// Fill in the automatic translations of Portuguese definitions after the page is drawn.
// The translator is a large download (once): on a word's page it only starts by itself when it is already on the device.
const mtReady = () => localStorage.getItem("mtReady") === "2";
async function fillAutoTranslations(asked = false) {
  if (!asked) { await fillLiterature(); await fillAPrefix(); }
  if (!asked && !mtReady()) {
    document.querySelectorAll(".autotr[data-text]").forEach((el, i) => (el.innerHTML = `<button class="say trask" type="button" title="${esc(L("askTip"))}">${esc(i ? L("askShort") : L("ask"))}</button>`));
    return;
  }
  if (asked) document.querySelectorAll(".autotr[data-text]").forEach((el, i) => (el.innerHTML = i ? "…" : '… <span class="trstatus"></span>'));
  for (const el of document.querySelectorAll(".autotr[data-text]")) {
    if (el.closest("details:not([open])")) continue;   // folded: when it is opened (see the toggle listener)
    if (!el.isConnected) return;   // another page meanwhile
    const text = el.dataset.text;
    if (!text) continue;
    el.removeAttribute("data-text");
    const res = await translate(text, "pt", LANG, true);
    // a word on its own is easily mistaken (aceso -> "acceso"): shown only if it translates back to the same word
    if (el.dataset.word && res.type === "result" && fold((await translate(res.result, LANG, "pt", true)).result || "").replace(/[^a-z -]/g, "") !== fold(text)) {
      el.parentNode.textContent = "Todavía no tenemos una traducción segura al español de esta palabra. Mira su significado abajo.";
      continue;
    }
    if (res.type === "result") el.innerHTML = `<span data-gl="${LANG}">${esc(await varyList(text, res.result))}</span> <span class="chip">${esc(L("autoTr"))}</span>`;
    else el.textContent = "";
  }
}

document.addEventListener("toggle", (ev) => { if (ev.target.open && ev.target.matches("#app details") && mtReady() && ev.target.querySelector(".autotr[data-text]")) fillAutoTranslations(true); }, true);
document.addEventListener("click", (ev) => { if (ev.target.closest(".trask")) fillAutoTranslations(true); });

// Every word of a translation, definition or example opens its own page (instruido, learned).
// Elements marked data-gl="es|en|pt" get their links as soon as they are drawn (see the observer below).
// A short translation with its own page is linked whole ("to hate"); otherwise each word is. A word the
// dictionary lacks is shown by its base form or translated live, so no link leads nowhere.
// Swear words and slurs in translations are shown with ** (n**ger, f**k); the entries and their links stay.
const SWEAR = /(?<!\p{L})(?:nigg(?:er|a)s?|(?:mother)?fuck(?:er|ers|ed|ing|s)?|shit(?:s|ty|ter|ting|head)?|bullshit|cunts?|faggots?|fags?|whores?|bitch(?:es|y)?|assholes?|arseholes?|cocksuckers?|dickheads?|twats?|wankers?|putas?|putos?|hijoputa|mierdas?|coños?|joder|jodid[oa]s?|cabr[oó]n(?:a|es)?|maric[oó]n(?:es)?|pendej[oa]s?|follar|pollas?|vergas?|chingar|chingad[oa]s?|gilipollas)(?!\p{L})/giu;
const mask = (t) => t.replace(SWEAR, (w) => {
  const i = /^motherf/i.test(w) ? 7 : /^bullsh/i.test(w) ? 5 : /^(?:hijo|gili)/i.test(w) ? 5 : 1;
  return w.slice(0, i) + "**" + w.slice(i + 2);
});
const glHref = (w, lang) => `#/${lang}/${encodeURIComponent(w)}`;
const GL_WORD = /(\p{L}+(?:['’-]\p{L}+)*)/u;
async function linkPiece(text, lang) {
  const [, pre, core, post] = text.match(/^(\s*)(.*?)([\s.!?…]*)$/s);
  const n = core ? core.split(/\s+/).length : 0;
  if (lang !== "pt" && n && n <= 4 && GL_WORD.test(core)) {
    const lo = core.toLowerCase();
    if (n === 1 || (await (lang === "es" ? lookupEs(lo) : lookupEn(lo)).catch(() => null)))
      if (!/[^\p{L}\s'’-]/u.test(core)) return `${esc(pre)}<a class="gl" href="${glHref(lo, lang)}">${esc(mask(core))}</a>${esc(post)}`;
  }
  return text.split(GL_WORD).map((w, i) => (i % 2 ? `<a class="gl w" href="${glHref(w.toLowerCase(), lang)}">${esc(mask(w))}</a>` : esc(w))).join("");
}
function linkTranslations() {
  document.querySelectorAll("#app [data-gl]").forEach(async (el) => {
    const lang = el.dataset.gl, walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    el.removeAttribute("data-gl");
    while (walk.nextNode()) if (!walk.currentNode.parentElement.closest("a, button, .chip")) nodes.push(walk.currentNode);
    for (const node of nodes) {
      const text = node.data, shown = lang === "pt" ? text : mask(text);
      if (shown !== text) node.data = shown;   // at once, before the links are ready
      const html = (await Promise.all(text.split(/([();,:/])/).map((p, i) => (i % 2 ? esc(p) : linkPiece(p, lang))))).join("");
      if (!node.parentNode || node.data !== shown) continue;   // redrawn meanwhile
      const t = document.createElement("template");
      t.innerHTML = html;
      node.replaceWith(t.content);
    }
  });
}
new MutationObserver(linkTranslations).observe(document.getElementById("app"), { childList: true, subtree: true, attributes: true, attributeFilter: ["data-gl"] });
// the notes in the Spanish index are in Spanish, Portuguese or English
function noteLang(text) {
  const words = text.toLowerCase().match(/[\p{L}']+/gu) || [];
  const score = (l) => words.filter((w) => MARKS[l].includes(w)).length;
  const en = score("en") + (/^to /.test(text) ? 2 : 0), pt = score("pt") + (/[ãõç]|lh|nh/.test(text) ? 2 : 0), es = score("es") + (/[ñ¿¡]|ción/.test(text) ? 2 : 0);
  return en > es && en >= pt ? "en" : pt > es ? "pt" : "es";
}
// English irregular forms, and short Spanish forms, with their dictionary word
const EN_IRR = Object.fromEntries(("be:am,is,are,was,were,been,being have:has,had,having do:does,did,done go:goes,went,gone come:came run:ran see:saw,seen know:knew,known " +
  "give:gave,given take:took,taken make:made get:got,gotten say:said tell:told think:thought find:found leave:left feel:felt keep:kept hold:held bring:brought " +
  "buy:bought catch:caught teach:taught fight:fought seek:sought begin:began,begun drink:drank,drunk sing:sang,sung swim:swam,swum ring:rang,rung sink:sank,sunk " +
  "write:wrote,written drive:drove,driven ride:rode,ridden rise:rose,risen speak:spoke,spoken break:broke,broken steal:stole,stolen choose:chose,chosen " +
  "freeze:froze,frozen wake:woke,woken wear:wore,worn tear:tore,torn bear:bore,borne swear:swore,sworn grow:grew,grown throw:threw,thrown blow:blew,blown " +
  "fly:flew,flown draw:drew,drawn eat:ate,eaten fall:fell,fallen forget:forgot,forgotten hide:hid,hidden bite:bit,bitten lie:lay,lain,lying die:dying tie:tying " +
  "sit:sat stand:stood understand:understood win:won lose:lost sleep:slept sweep:swept weep:wept spend:spent send:sent lend:lent bend:bent build:built " +
  "meet:met feed:fed lead:led bleed:bled read:read pay:paid lay:laid sell:sold hear:heard shine:shone shoot:shot strike:struck,stricken stick:stuck dig:dug " +
  "hang:hung swing:swung spin:spun slide:slid light:lit become:became overcome:overcame arise:arose,arisen awake:awoke weave:wove,woven " +
  "man:men woman:women child:children person:people foot:feet tooth:teeth goose:geese mouse:mice ox:oxen life:lives wife:wives knife:knives leaf:leaves " +
  "half:halves wolf:wolves thief:thieves self:selves bacterium:bacteria fungus:fungi good:better,best bad:worse,worst").split(" ")
  .flatMap((x) => { const [b, f] = x.split(":"); return f.split(",").filter((w) => w !== b).map((w) => [w, b]); }));
const ES_SHORT = { buen: "bueno", mal: "malo", primer: "primero", tercer: "tercero", gran: "grande", "algún": "alguno", "ningún": "ninguno", cien: "ciento", san: "santo" };
const EN_CONTR = { "can't": "can", "won't": "will", "shan't": "shall", "i'm": "be", "it's": "be", "he's": "be", "she's": "be", "that's": "be", "let's": "let", gonna: "go", wanna: "want" };
// the, a, of...: from the list of small words in grammar.js
function smallWord(w, lang) {
  if (lang === "en" && w === "the") return ["o", "a", "os", "as"].map((p) => [p, "the", []]);
  if (lang === "en" && w === "an") return ["um", "uma"].map((p) => [p, "a, an", []]);
  const hits = Object.entries(GW).filter(([, g]) => g && g[lang === "es" ? 1 : 2].toLowerCase().split(/[\s/()]+/).includes(w)).map(([p, g]) => [p, g[lang === "es" ? 1 : 2], []]);
  return hits.length ? hits : null;
}
// the verb or noun a form belongs to: vio -> ver, came -> come
async function formOf(q, lang) {
  const w = q.toLowerCase().trim().replace(/’/g, "'");
  if (lang === "en") {
    if (EN_IRR[w]) return [EN_IRR[w]];
    if (EN_CONTR[w]) return [EN_CONTR[w]];
    const m = w.match(/^(\w+?)(?:n't|'(?:ll|ve|re|d|s))$/);
    return m ? [EN_IRR[m[1]] || m[1]] : [];
  }
  if (ES_SHORT[w]) return [ES_SHORT[w]];
  const d = await fetch(`data/esforms/${key(w)}.json?v=${DATA_V}`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  return d[w] || [];
}
// a word that is not a headword: its likely base form (persons -> person, amigas -> amigo)
async function baseForm(q, lang) {
  const w = q.toLowerCase().trim(), c = [];
  const cut = (re, ...to) => { if (re.test(w)) for (const t of to) c.push(w.replace(re, t)); };
  if (lang === "en") {
    cut(/['’]s$/, ""); cut(/ies$/, "y"); cut(/es$/, "e", ""); cut(/s$/, ""); cut(/ied$/, "y"); cut(/([b-df-hj-np-tv-z])\1(ed|ing)$/, "$1");
    cut(/ed$/, "", "e"); cut(/ing$/, "", "e"); cut(/ily$/, "y"); cut(/ly$/, "");
  } else {
    cut(/ces$/, "z"); cut(/es$/, "e", ""); cut(/s$/, ""); cut(/as?$/, "o"); cut(/ad[oa]s?$/, "ar"); cut(/id[oa]s?$/, "er", "ir");
    cut(/ando$/, "ar"); cut(/iendo$/, "er", "ir");
  }
  for (const x of c) { if (x.length < 3) continue; const hits = await lookupOther(x, lang); if (hits) return [x, hits]; }
  return null;
}

// the word's origin, in Spanish by rule (notes-es.js)
function originLine(ety) {
  const t = etymClean(ety || "");
  if (t.length < 4) return "";
  const es = LANG === "es" ? etymEs(t) : null;
  return `<p class="ety"><b>${esc(L("origin"))}</b> ${esc(mask(es || t))}${LANG === "es" && !es && /\b(?:the|from|of|and|literally)\b/i.test(t) ? ` <span class="chip">${esc(L("inEnglish"))}</span>` : ""}</p>`;
}
// The page of a word: the answer, then its meanings (three of each kind), and the rest folded.
// notice = goes first (the word typed is a form of this one); after = under the answer (it is also a form of another)
const SHOWN = 3;
function dictView(word, entries, notice, after = "") {
  const es = LANG === "es", shown = mainExample(entries);
  const anyEs = entries.some((e) => (e.esd && e.esd.length) || (e.esg && e.esg.length) || (e.esm || []).some((m) => !m[1]) || e.s.some((s) => s.pt || (s.es && s.es.length)));
  const blocks = entries.map((e) => {
    const list = e.s.map((s) => senseHtml(s, e, shown)), cut = list.length > SHOWN + 1 ? SHOWN : list.length;
    const rest = moreTranslations(e) + (e.rel.length ? `<p>${esc(L("rel"))}: ${e.rel.map(link).join(", ")}</p>` : "") + originLine(e.ety);
    return `<div class="card">
    <p class="pos">${esc(POS[LANG][e.pos] || e.pos)}</p>
    <div class="head">${esc(headLine(e.head, word))}</div>
    ${e.see ? `<div class="notice">≈ ${e.see.map(link).join(", ")} <span class="sub">(${esc(L("seeSyn"))})</span></div>` : ""}
    <ol class="senses">${list.slice(0, cut).join("")}</ol>
    ${more(es ? `${list.length - cut} significados más` : `${list.length - cut} more meanings`, cut < list.length ? `<ol class="senses" start="${cut + 1}">${list.slice(cut).join("")}</ol>` : "")}
    ${e.syn.length ? `<div class="links">${esc(L("syn"))}: ${e.syn.slice(0, 10).map(link).join(", ")}</div>` : ""}
    ${more([moreTranslations(e) ? (es ? "más traducciones" : "more translations") : "", e.rel.length ? (es ? "palabras relacionadas" : "related words") : "", originLine(e.ety) ? (es ? "etimología" : "origin") : ""].filter(Boolean).join(", ").replace(/^./, (c) => c.toUpperCase()), rest)}
  </div>`; }).join("");
  // no Spanish from the dictionary: a direct Portuguese -> Spanish machine translation of the word (no English)
  const noEs = es && !anyEs ? `<div class="notice">${esc(L("noEs"))}
    <div class="autotr" data-word="1" data-text="${esc(word)}" style="margin-top:6px;font-size:17px">…</div></div>` : "";
  const apref = /^[a-zà-ú]+(ar|er|ir|or)$/.test(word) && entries.some((e) => e.pos === "verb") ? `<div id="apref" data-w="${esc(word)}"></div>` : "";
  return (notice || "") + header(word, entries, "dict") + after + noEs + apref + blocks + litPlaceholder(word);
}

function cell(list) {
  if (!list || !list.length) return "—";
  return list.map(([f, r]) => `<span class="v">${esc(f)}${regionMark(r)}</span>`).join("");
}
function table(cols) {
  return `<div class="tenses">${cols.map(([name, get]) => `<div class="tense"><h3>${esc(name)}</h3><table>${
    PRON.map((p, i) => `<tr><td class="pr">${p}</td><td>${get(i)}</td></tr>`).join("")}</table></div>`).join("")}</div>`;
}
function conjView(word, entries) {
  const c = entries.find((e) => e.conj).conj;
  // in Spanish mode each form has its Spanish equivalent under it (filled by fillEsConj)
  const col = (id, name) => [name || tense(id), (i) => cell(c.t[id] && c.t[id][i]) +
    (LANG === "es" && id !== "pers_inf" ? `<span class="esf" data-id="${id}" data-i="${i}"></span>` : "")];
  const short = (id) => tense(id).replace(/ (de )?subjuntivo$| subjunctive$/i, "");
  const part = c.part.map((x) => x[0]);
  const perf = (id) => (i) => part.map((p) => `<span class="v">${TER[id][i]} ${esc(p)}</span>`).join("");
  const P = PERFECT[LANG];
  const body = `<div class="card">
    <div class="conjhead">
      <div><span>${esc(L("infinitive"))}</span>${esc(c.inf)}</div>
      <div><span>${esc(L("gerund"))}</span>${cell(c.ger)}</div>
      <div><span>${esc(L("participle"))}</span>${cell(c.part)}</div>
    </div>
    ${LANG === "es" ? `<p id="esconjhead" class="notice">🇪🇸 …</p>` : ""}
    <h2 class="mood">${esc(L("indicative"))}</h2>
    ${table([col("ind_pres"), col("ind_pret"), col("ind_impf"), col("ind_fut"), col("cond"), col("ind_plup")])}
    <p class="note">${L("conjNote")}</p>
    <h2 class="mood">${esc(L("subjunctive"))}</h2>
    ${table([col("sub_pres", short("sub_pres")), col("sub_impf", short("sub_impf")), col("sub_fut", short("sub_fut"))])}
    <h2 class="mood">${esc(L("impMood"))}</h2>
    ${table([col("imp_aff", L("affirmative")), col("imp_neg", L("negative")), col("pers_inf")])}
    ${LANG === "es" ? `<p id="esPersInf" class="note"></p>` : ""}
    ${part.length ? `<h2 class="mood">${esc(L("perfect"))}</h2>
    ${table(P.map(([n, id]) => [n, perf(id)]))}
    <p class="note">${L("perfNote", esc(part[0]))}</p>` : ""}
  </div>`;
  return header(word, entries, "conj") + body;
}

// Words whose gloss is exactly the searched word, grouped by country (like "bus": ônibus 🇧🇷, autocarro 🇵🇹).
function byCountry(q, hits) {
  const lq = q.toLowerCase();
  const exact = hits.filter(([, g]) => (g || "").replace(/\([^)]*\)/g, "").toLowerCase().replace(/\.$/, "").split(/[;,]| o /)
    .some((p) => p.trim().replace(/^(to|a|an|the) /, "") === lq));
  const groups = {};
  exact.forEach(([w, , r]) => (r.length ? r : [["ALL", null]]).forEach(([c, sub]) => {
    (groups[c] = groups[c] || []).push(sub && sub !== "spelling" ? `${link(w)} <span class="sub">(${esc(sub)})</span>` : link(w));
  }));
  const order = ["ALL", ...Object.keys(COUNTRY)].filter((c) => groups[c]);
  if (order.length < 2) return "";
  return `<div class="card"><p class="pos">${esc(L("byCountry", q))}</p><table class="conj"><tbody>
    ${order.map((c) => `<tr><td class="pr">${c === "ALL" ? "🌐 " + esc(L("everywhere")) : COUNTRY[c][0] + " " + esc(cname(c))}</td>
      <td style="white-space:normal">${[...new Set(groups[c])].join(", ")}</td></tr>`).join("")}</tbody></table></div>`;
}

// [[pos, hits]...] in order of first appearance; one-word answers before phrases
function groupByPos(hits) {
  if (!hits.some((h) => h[3])) return [["", hits]];
  const g = new Map();
  for (const h of hits) { const k = h[3] === "phrase" || h[3] === "proverb" ? "phrase" : h[3] || "phrase"; if (!g.has(k)) g.set(k, []); g.get(k).push(h); }
  const out = [...g.entries()].map(([k, hs]) => [k, [...hs.filter((h) => !/\s/.test(h[0])), ...hs.filter((h) => /\s/.test(h[0]))]]);
  return out.sort((a, b) => (a[0] === "phrase") - (b[0] === "phrase"));
}
function toPtView(q, hits, lang = LANG) {
  const refl = hits.reflexive ? `<div class="apref">🔁 ${LANG === "es"
    ? `<b>${esc(q)}</b> es reflexivo; en portugués también: el pronombre se pega al verbo (<i>tornar-se, converter-se</i>). En Brasil suele ir delante: <i>ele se tornou</i>.`
    : `<b>${esc(q)}</b> is reflexive, and so is the Portuguese: the pronoun attaches to the verb (<i>tornar-se, converter-se</i>). In Brazil it usually goes first: <i>ele se tornou</i>.`}</div>` : "";
  return (hits.reflexive ? "" : byCountry(q, hits)) + `<div class="card"><p class="pos">${esc(T[LANG].toPtFrom[lang] || L("toPt"))}</p><h1 class="word">${esc(q)}</h1>${refl}
    ${groupByPos(hits).map(([pos, hs]) => `${pos ? `<p class="pos">${esc(POS[LANG][pos] || pos)}</p>` : ""}
    <ul class="results">${hs.map(([w, g, r]) => `<li><span class="w">${link(w)}</span>
      <span class="chips">${r.length ? r.map(flagChip).join("") : `<span class="chip">${esc(L("everywhere"))}</span>`}</span>
      ${g ? `<div class="sub" data-gl="${lang === "en" ? "en" : noteLang(g)}">${esc(g)}</div>` : ""}</li>`).join("")}</ul>`).join("")}
    ${hits.length < 6 ? `<div id="ptSyn" data-w="${esc(JSON.stringify(hits.map((h) => h[0])))}"></div>` : ""}</div>`;
}
// few results: the Portuguese synonyms of those words (Portuguese Wiktionary), still no English in between
async function fillPtSyn() {
  const el = $("#ptSyn");
  if (!el) return;
  const words = JSON.parse(el.dataset.w), seen = new Set(words), syn = [];
  for (const w of words) {
    const r = (await lookupPt(w)).entry;
    for (const e of r ? r[1] : []) for (const x of [...(e.syn || []), ...e.s.flatMap((s) => s.syn || [])]) {
      const t = typeof x === "string" ? x : x[0];
      if (t && !seen.has(t)) { seen.add(t); syn.push(t); }
    }
  }
  if (syn.length) el.innerHTML = `<p class="pos" style="margin-top:14px">${esc(LANG === "es" ? "Sinónimos en portugués" : "Portuguese synonyms")}</p>
    <p class="trwords">${syn.slice(0, 16).map(link).join(" · ")}</p>`;
}

function homeView() {
  const tries = LANG === "es"
    ? [["pt", "falar"], ["pt", "pipoca"], ["pt", "ônibus"], ["pt", "fazer"], ["es", "autobús"], ["es", "hablar"], ["es", "palomitas"]]
    : [["pt", "falar"], ["pt", "pipoca"], ["pt", "ônibus"], ["pt", "autocarro"], ["pt", "machimbombo"], ["pt", "fazer"], ["en", "popcorn"], ["en", "bus"]];
  return `<div class="card home"><h1>${esc(L("homeTitle"))}</h1>
    <p class="sub">${esc(L("homeSub"))}</p>
    <div class="flaglist">${Object.keys(COUNTRY).filter((c) => !["AF", "UY"].includes(c)).map((c) => flagChip([c, null])).join("")}</div>
    <p>${esc(L("tryW"))} ${tries.map(([m, w]) => `<a href="#/${m}/${encodeURIComponent(w)}">${esc(w)}</a>`).join(" · ")}</p></div><div id="daily"></div><div id="offline"></div>`;
}

function notFound(q) {
  return `<div class="card"><h1 class="word">${esc(q)}</h1><p>${esc(L("notFound"))}</p></div>`;
}

// ------------------------------------------------------------------ sentence translator
// Runs inside the page (translate-worker.js): no browser feature, account or outside service needed.
const worker = new Worker("translate-worker.js?v=50", { type: "module" });
let reqId = 0;
const waiting = {};
let loadingMsg = null;
worker.onmessage = ({ data }) => {
  if (data.type === "loading") {
    loadingMsg = `${L("trDownloading")} ${data.progress}%`;
    document.querySelectorAll(".trstatus").forEach((el) => (el.textContent = loadingMsg));
  } else if (data.type === "result" || data.type === "error") {
    loadingMsg = null;
    document.querySelectorAll(".trstatus").forEach((el) => (el.textContent = ""));
    if (data.type === "result" && data.model === "itc") localStorage.setItem("mtReady", "2");
    const cb = waiting[data.id]; delete waiting[data.id];
    if (cb) cb(data);
  }
};
function translateRaw(text, from, to, always = false) {
  const id = ++reqId;
  // the first translation loads the model: say so instead of showing nothing
  setTimeout(() => { if (waiting[id] && !loadingMsg) document.querySelectorAll(".trstatus").forEach((el) => (el.textContent = L("trPreparing").replace("320 MB", from === "en" ? "26 MB" : "320 MB"))); }, 700);
  return new Promise((resolve) => { waiting[id] = resolve; worker.postMessage({ id, text, from, to, always }); });
}
// The model mixes up a few look-alike nouns ("as casas" -> "las cajas"). When the dictionary's Spanish for a noun is
// missing from the result and a word spelled almost like it is there, which is not a translation of it, it is put right.
const esPlural = (w) => (/[aeiouáéó]$/.test(w) ? w + "s" : /z$/.test(w) ? w.slice(0, -1) + "ces" : /s$/.test(w) ? w : w.replace(/ón$/, "on").replace(/ín$/, "in") + "es");
async function nounSpanish(w) {   // [lemma, plural?, Spanish words] of a Portuguese noun
  const { entry, form } = await lookupPt(w);
  const tries = [...(entry ? [[entry[0], false]] : []), ...(form ? form[1].filter((f) => /plural/.test(f[1])).map((f) => [f[0], true]) : [])];
  for (const [l, plural] of tries) {
    const e = ((await lookupPt(l)).entry || [, []])[1].filter((x) => x.pos === "noun");
    const out = e.flatMap((x) => [...(x.esg || []).map((t) => t[0]), ...(x.esd || []).map((d) => d[0].replace(/\.$/, "").toLowerCase()),
      ...x.s.flatMap((s) => (s.es || []).map((t) => t[0])), ...(x.esm || []).filter((m) => !m[1]).map((m) => m[0])]).filter((t) => /^\p{L}+$/u.test(t));
    if (out.length) return [l, plural, [...new Set(out)]];
  }
  return null;
}
const editDist = (a, b) => {
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(row[j] + 1, r[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1])); row = r; }
  return row[b.length];
};
async function fixNouns(src, res) {
  if (!res || res.type !== "result" || typeof res.result !== "string") return;
  for (const w of new Set((src.match(/\p{L}{4,}/gu) || []).map((x) => x.toLowerCase()))) {
    const n = await nounSpanish(w);
    if (!n) continue;
    const want = n[2].map((t) => (n[1] ? esPlural(t) : t)), words = res.result.match(/\p{L}+/gu) || [];
    if (words.some((x) => n[2].some((t) => fold(x).startsWith(fold(t).slice(0, -1))))) continue;
    for (const x of words) {
      const lo = x.toLowerCase(), good = want.find((t) => t.length === lo.length && editDist(t, lo) === 1);
      if (!good || src.toLowerCase().includes(lo)) continue;
      const back = [...((await lookupEs(lo)) || []), ...((await lookupEs(lo.replace(/s$/, ""))) || [])].map((h) => h[0]);
      if (!back.length || back.includes(n[0])) continue;   // a real Spanish word that means something else
      res.result = res.result.replace(new RegExp(`(?<!\\p{L})${x}(?!\\p{L})`, "u"), x[0] === lo[0] ? good : good[0].toUpperCase() + good.slice(1));
      break;
    }
  }
}
// "De" + adjective as a cause: "já foge de medroso", "caiu de cansado" (= de tão cansado). The model loses the meaning
// ("cayó cansado"), so this part is put together from the dictionary: "de tan miedoso", "from being so fearful".
const CAUSE = Object.fromEntries(`afrontado afrentado offended|medroso miedoso fearful|cansado cansado tired|apressado apresurado hurried|covarde cobarde cowardly|assustado asustado frightened
|contente contento happy|envergonhado avergonzado ashamed|triste triste sad|preocupado preocupado worried|feliz feliz happy|nervoso nervioso nervous|doente enfermo ill|bêbado borracho drunk|bêbedo borracho drunk
|velho viejo old|gordo gordo fat|magro flaco thin|zangado enfadado angry|orgulhoso orgulloso proud|ciumento celoso jealous|invejoso envidioso envious|louco loco crazy|faminto hambriento hungry|curioso curioso curious
|teimoso terco stubborn|furioso furioso furious|desesperado desesperado desperate|aflito afligido distressed|espantado asombrado astonished|admirado admirado amazed|confuso confundido confused|molhado mojado wet
|quente caliente hot|frio frío cold|bonito bonito beautiful|lindo lindo beautiful|emocionado emocionado moved|irritado irritado irritated|aborrecido aburrido bored|ansioso ansioso anxious|exausto agotado exhausted
|fraco débil weak|forte fuerte strong|pobre pobre poor|rico rico rich|ocupado ocupado busy|distraído distraído distracted|apaixonado enamorado in_love|alegre alegre cheerful|pálido pálido pale|pesado pesado heavy|tímido tímido shy
|fatigado fatigado weary|enojado asqueado disgusted|enfraquecido debilitado weakened|desgostoso disgustado upset|temeroso temeroso fearful|vergonhoso vergonzoso ashamed|ferido herido hurt|perturbado perturbado disturbed`
  .split("|").map((x) => { const [p, s, e] = x.trim().split(" "); return [p, [s, e.replace("_", " ")]]; }));
// the adjective as listed (-o, singular), and its gender and number
async function adjBase(w) {
  const lo = w.toLowerCase(), pl = /s$/.test(lo), sing = lo.replace(/s$/, "");
  for (const b of [...new Set([lo, sing, sing.replace(/a$/, "o"), sing.replace(/a$/, "")])]) {
    if (b.length < 3) continue;
    const t = CAUSE[b], { entry } = t ? {} : await lookupPt(b);
    const adj = entry && entry[1].find((e) => e.pos === "adj");
    if (t || (adj && !entry[1].some((e) => e.pos === "noun"))) return { b, t, adj, pl, fem: sing !== b && /a$/.test(sing) };
  }
  return null;
}
const inflectEs = (w, fem, pl) => { const f = fem ? w.replace(/o$/, "a") : w; return pl ? f.replace(/z$/, "c") + (/[aeiou]$/.test(f) ? "s" : "es") : f; };
const NOT_CAUSE = /^(?:nada|algo|tanto|tão|mais|menos|pouco|muito|que|quê|cheio|cheia|tudo|cor|cara|ar|ares|jeito|aspecto|aspeto|fama|feitio|coisa|coisas|voz|olhar|papel|gesto|vida|traje|roupa|terra|anos|annos|tempo|grupo|bando|gente|dia|dias|casa|capaz|digno|antes|depois|além|perto|longe|dentro|fora|apesar|apezar|em)$/i;
const TAKES_DE = /^(?:chamar|tratar|apelidar|xingar|acusar|fazer|fingir|vestir|fantasiar|passar|servir|gostar|precisar|disfarçar|mascarar|ser|ter|haver|deixar|trabalhar)$/;
async function causeIn(text) {
  const re = /(\p{L}+),?\s+(de\s+(?:tão\s+)?(\p{L}{4,})(?:\s+e\s+(?:de\s+)?(?:tão\s+)?(\p{L}{4,}))?)(?=\s*(?:[.,;:!?…)»"\n]|$))/giu;
  for (const m of text.matchAll(re)) {
    if (NOT_CAUSE.test(m[1])) continue;
    const prev = await lookupPt(m[1].toLowerCase());
    const lemmas = [...(prev.form ? prev.form[1].map((f) => f[0]) : []), ...(prev.entry ? [prev.entry[0]] : [])];
    if (lemmas.some((l) => TAKES_DE.test(l))) continue;
    // "chamou o amigo de covarde": what someone is called, not a cause
    let named = false;
    for (const w of (text.slice(0, m.index).split(/[.;:!?]/).pop().match(/\p{L}+/gu) || []).slice(-5)) {
      const x = await lookupPt(w.toLowerCase());
      if ([...(x.form ? x.form[1].map((f) => f[0]) : []), w.toLowerCase()].some((l) => /^(?:chamar|tratar|apelidar|xingar|acusar|vestir|fantasiar|disfarçar)$/.test(l))) named = true;
    }
    if (named) continue;
    const adjs = [await adjBase(m[3]), ...(m[4] ? [await adjBase(m[4])] : [])];
    if (adjs.some((a) => !a)) continue;
    const pos = prev.entry ? prev.entry[1].map((e) => e.pos) : [];
    const verbal = prev.form || pos.includes("verb") || pos.includes("adj") || pos.includes("adv") || pos.includes("pron");
    if (!verbal && !adjs[0].t) continue;                         // "bosques de encantados": a plain noun phrase
    const es = [], en = [];
    for (const a of adjs) {
      const s = a.t ? a.t[0] : a.adj && esAll([a.adj])[0], g = a.t ? a.t[1] : a.adj && ((a.adj.enx || [])[0] || (a.adj.s.find((x) => !x.pt) || { g: "" }).g.split(/[;,(]/)[0].trim());
      if (!s || !g) return null;
      es.push(inflectEs(s, a.fem, a.pl)); en.push(g);
    }
    const head = text.slice(0, m.index + m[1].length), after = text.slice(m.index + m[0].length), punct = (after.match(/^\s*([.,;:!?…]*)/) || ["", ""])[1];
    if (!/\s/.test(head.trim()) && !verbal) continue;
    return { head, phrase: m[2], sep: /^[^\s]+,/.test(m[0]) ? "," : "", es, en, punct, rest: after.replace(/^\s*[.,;:!?…]*/, "") };
  }
  return null;
}
// The model sometimes puts a past action in the present (ensinou -> "enseña"). Its other versions are at hand: when a verb
// can only be a past form in Portuguese, the first version with a past verb is taken.
async function keepTense(src, res, to) {
  if (!res || !res.alts || res.alts.length < 2 || res.fixed) return res;
  let past = false;
  for (const w of src.toLowerCase().match(/\p{L}+/gu) || []) {
    const { entry, form } = await lookupPt(w);
    if (!entry && form && form[0] === w && form[1].every(([, d]) => /^ind_(?:pret|plup):/.test(d))) { past = true; break; }
  }
  if (!past) return res;
  const isPast = async (text) => {
    for (const w of text.toLowerCase().match(/[\p{L}']+/gu) || []) {
      if (to === "en" ? /\w{2}ed$/.test(w) || /^(?:did|didn't|was|were|had|went|could|would)$/.test(w) || (EN_IRR[w] && !/ing$/.test(w) && !["is", "am", "are", "does", "goes", "has", "been", "being"].includes(w)) : /^(?:he|has|ha|hemos|habéis|han|había\p{L}*|fu\p{L}+)$/u.test(w)) return true;
      if (to === "es") for (const v of await formOf(w, "es")) { const c = await esConjugate(v); if (c && [...(c.t.ind_pret || []), ...(c.t.ind_impf || [])].includes(w)) return true; }
    }
    return false;
  };
  for (const t of res.alts) if (await isPast(t)) return { ...res, result: t };
  return res;
}
// Portuguese text is modernised first (Camões, older books), so the model sees words it knows.
async function translate(text, from, to, always = false) {
  if (from !== "pt") return fixLeaks(text, await translateRaw(text, from, to, always), from, to);
  const { text: modern, changes } = await modernizeWithNotes(text);
  const c = await causeIn(modern);
  if (c) {   // "foge de medroso": the clause, then the cause built from the dictionary, then whatever follows
    const a = await translate(c.head + ".", from, to, always);
    if (a.type !== "result") return a;
    let out = a.result.replace(/[\s.]+$/, "") + c.sep + (to === "es" ? " de tan " + c.es.join(" y ") : " from being so " + c.en.join(" and ")) + c.punct;
    if (/\p{L}/u.test(c.rest)) {
      const b = await translate(c.rest.trim(), from, to, always);
      if (b.type === "result") out += " " + (/[,;:]/.test(c.punct) && !/^I\b/.test(b.result) ? b.result[0].toLowerCase() + b.result.slice(1) : b.result);
    }
    return { ...a, result: out, modern: modern !== text ? modern : null, archaic: changes };
  }
  const res = await keepTense(modern, await translateRaw(modern, from, to, always), to);
  if (to === "es") await fixNouns(modern, res);
  return { ...res, modern: modern !== text ? modern : null, archaic: changes };
}
// Portuguese <-> Spanish through English (when the direct model is not available) can leave English words
// in the result ("los entrails"). Each one is replaced by the dictionary's translation of the source word
// whose English meaning it is (entranhas: "entrails" -> entrañas).
// gender of a Portuguese noun from its headword line ("entranha f")
async function isFeminine(pt) {
  const { entry, form } = await lookupPt(pt);
  let e = entry;
  if (!e && form) for (const [l] of form[1]) { const x = (await lookupPt(l)).entry; if (x && x[1].some((y) => y.pos === "noun")) { e = x; break; } }
  const n = e && e[1].find((y) => y.pos === "noun");
  return n ? /\sf\b/.test(n.head) : null;
}
async function fixLeaks(src, res, from, to) {
  if (!res || res.via !== "en" || typeof res.result !== "string") return res;
  // the source words, each with the Portuguese words it stands for (its lemmas, or its Portuguese translations)
  const srcWords = [];
  for (const w of src.match(/[\p{L}'-]+/gu) || []) {
    const lo = w.toLowerCase();
    if (lo.length < 3) continue;
    const pts = new Set();
    if (from === "pt") {
      const { entry, form } = await lookupPt(lo);
      pts.add(lo);
      if (entry) pts.add(entry[0].toLowerCase());
      for (const f of form ? form[1] : []) pts.add(f[0].toLowerCase()); // entranhas: entranha, entranhar
    } else for (const [p] of (await lookupEs(lo)) || []) pts.add(p.toLowerCase());
    srcWords.push({ w: lo, pts });
  }
  const leaked = [], fix = new Map(), fem = new Map();
  for (const w of new Set(res.result.match(/[\p{L}'-]+/gu) || [])) {
    const lo = w.toLowerCase();
    if (lo.length < 4 || fix.has(lo)) continue;
    const isTarget = to === "es" ? (await shard("es", lo))[lo] : (await lookupPt(lo)).entry || (await lookupPt(lo)).form;
    if (isTarget || !(await shard("en", lo))[lo]) continue; // a real target-language word, or not English
    const ptHits = ((await lookupEn(lo)) || []).map((h) => h[0].toLowerCase());
    const sw = srcWords.find((x) => ptHits.some((p) => x.pts.has(p)));
    if (!sw) continue;
    const pt = ptHits.find((p) => sw.pts.has(p));
    let t = pt;
    if (to === "es") { // the Spanish of that Portuguese word, the look-alike first (entranha -> entraña)
      const { entry: e, form: f } = await lookupPt(pt);
      const ents = e ? [...e[1]] : [];
      for (const l of new Set((f ? f[1] : []).map((x) => x[0]))) ents.push(...(((await lookupPt(l)).entry || [])[1] || []));
      const all = ents.flatMap((x) => x.s.flatMap((y) => (y.es || []).map((z) => z[0]))).filter((z) => !/\s/.test(z));
      t = all.find((z) => fold(z).slice(0, 4) === fold(pt).slice(0, 4)) || all[0];
      if (!t) continue;
      if (sw.w.endsWith("s") && !t.endsWith("s")) t += /[aeiouáéíóú]$/.test(t) ? "s" : "es"; // plural like the source
    } else if (sw.w.endsWith("s") && !t.endsWith("s")) t += "s";
    fix.set(lo, t); leaked.push(w);
    if (to === "es") fem.set(lo, await isFeminine(pt));
  }
  // an English "-ing" word (no Spanish word ends so): the source's gerund, in Spanish (revolvendo -> revolviendo)
  if (to === "es") for (const w of new Set(res.result.match(/\p{L}+ing\b/gu) || [])) {
    const lo = w.toLowerCase();
    if (fix.has(lo) || (await shard("es", lo))[lo]) continue;
    const ger = srcWords.find((x) => /[aei]ndo$/.test(x.w) && !srcWords.used?.has(x.w));
    if (!ger) continue;
    const verb = [...ger.pts].find((p) => /(ar|er|ir|or)$/.test(p));
    const e = verb && (await lookupPt(verb)).entry;
    const all = (e ? e[1] : []).filter((x) => x.pos === "verb").flatMap((x) => x.s.flatMap((y) => (y.es || []).map((z) => z[0]))).filter((z) => /^[a-zñáéí]+(ar|er|ir)$/.test(z));
    const same = (await shard("es", verb))[verb] ? verb : null; // revolver is Spanish too
    const v = same || all.find((z) => fold(z).slice(0, 4) === fold(verb).slice(0, 4)) || all[0];
    if (!v) continue;
    fix.set(lo, v.endsWith("ar") ? v.slice(0, -2) + "ando" : v.slice(0, -2) + "iendo"); leaked.push(w);
    (srcWords.used ||= new Set()).add(ger.w);
  }
  let out = res.result.replace(/[\p{L}'-]+/gu, (w) => {
    const t = fix.get(w.toLowerCase());
    return !t ? w : w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? t[0].toUpperCase() + t.slice(1) : t;
  });
  // the article before a replaced noun agrees with it ("los entrails" -> "las entrañas")
  const ART = { el: "la", los: "las", un: "una", unos: "unas" }, MASC = { la: "el", las: "los", una: "un", unas: "unos" };
  for (const [lo, t] of fix) {
    if (!fem.has(lo)) continue;
    const swap = fem.get(lo) ? ART : MASC;
    out = out.replace(new RegExp(`\\b(el|los|un|unos|la|las|una|unas)(\\s+)(${t})\\b`, "giu"), (m, a, sp, n) => {
      const r = swap[a.toLowerCase()];
      return r ? (a[0] === a[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r) + sp + n : m;
    });
  }
  return { ...res, result: out, leaked };
}

// ---- old and literary Portuguese -> modern Portuguese
// Idioms first: "querer mal a alguém" = to bear a grudge / resent; "assaz" = muito.
// The modern wording is the one the model translates best ("tenho muito ressentimento contra ele").
const QUER_TER = { quero: "tenho", queres: "tens", quer: "tem", queremos: "temos", quereis: "tendes", querem: "têm",
  queria: "tinha", querias: "tinhas", queríamos: "tínhamos", queriam: "tinham", quis: "tive", quisemos: "tivemos",
  quiseram: "tiveram", quiser: "tiver", queira: "tenha" };
const OBJ = { lhe: "contra ele", lhes: "contra eles", te: "contra ti", vos: "contra vós", me: "contra mim", o: "contra ele", a: "contra ela" };
const QV = "(quero|queres|quer|queremos|quereis|querem|queria|querias|queríamos|queriam|quis|quisemos|quiseram|quiser|queira)";
const ARTE_NOW = { "desta arte": "desta maneira", "dessa arte": "dessa maneira", "doutra arte": "de outra maneira", "de outra arte": "de outra maneira", "de tal arte": "de tal maneira", "de arte que": "de maneira que" };
const ARTE = /(^|[.,;:!?"«“(\n]\s*|(?<!\p{L})(?:e|que|foi|é|se|lhe|assim|mas|porque|quando|não|já|enfim|(?!gost|precis|trat|fal|viv)\p{L}+(?:ou|ava|ia|eu|iu|am|ando|endo|indo))\s+)(desta\s+arte|dessa\s+arte|doutra\s+arte|de\s+outra\s+arte|de\s+tal\s+arte|de\s+arte\s+que)(?!\p{L})/giu;
const IDIOMS = [
  // "assaz de mal lhe quero" / "muito mal lhe quero" -> "tenho muito rancor dele"
  [new RegExp(`\\b(?:(assaz|muito|tanto|tão)\\s+(?:de\\s+)?)?mal\\s+(lhes?|te|vos|me)\\s+${QV}\\b`, "giu"),
    (m, how, pr, v) => `${QUER_TER[v.toLowerCase()]} ${how ? "muito " : ""}ressentimento ${OBJ[pr.toLowerCase()]}`],
  // "quero-lhe mal" / "lhe quero mal"
  [new RegExp(`\\b${QV}-(lhes?|te|vos|me|o|a)\\s+(?:(muito|assaz)\\s+)?mal\\b`, "giu"),
    (m, v, pr, how) => `${QUER_TER[v.toLowerCase()]} ${how ? "muito " : ""}ressentimento ${OBJ[pr.toLowerCase()]}`],
  [new RegExp(`\\b(lhes?|te|vos|me)\\s+${QV}\\s+(?:(muito|assaz)\\s+)?mal\\b`, "giu"),
    (m, pr, v, how) => `${QUER_TER[v.toLowerCase()]} ${how ? "muito " : ""}ressentimento ${OBJ[pr.toLowerCase()]}`],
  // "querer mal a X"
  [/\bquerer\s+mal\s+a\b/giu, "ter ressentimento contra"],
  [/\bassaz\s+de\b/giu, "muito"],
  // "desta arte" (= destarte) in old books: "in this way". After a noun it can be a real art ("os segredos desta arte").
  [ARTE, (m, before, how) => (before || "") + ARTE_NOW[how.toLowerCase().replace(/\s+/g, " ")].replace(/^d/, (d) => (how[0] === "D" ? "D" : d))],
];
// Single words of Camões' Portuguese and other old texts, with their modern form.
const ARCHAIC = {
  assaz: "muito", mui: "muito", inda: "ainda", imigo: "inimigo", imigos: "inimigos", pera: "para", despois: "depois",
  fermoso: "formoso", fermosa: "formosa", fermosos: "formosos", fermosas: "formosas", fermosura: "formosura",
  "hũa": "uma", "ũa": "uma", hum: "um", huma: "uma", "nenhũa": "nenhuma", "algũa": "alguma", "cũa": "com uma",
  "co": "com o", "coa": "com a", "cos": "com os", "coas": "com as", "c'os": "com os", "c'o": "com o", "c'a": "com a",
  ledo: "alegre", leda: "alegre", ledos: "alegres", ledas: "alegres", fero: "feroz", fera: "feroz", feros: "ferozes",
  iroso: "furioso", irosa: "furiosa", sanha: "fúria", alevantar: "levantar", alevanta: "levanta", "mór": "maior",
  "ínclito": "ilustre", "ínclita": "ilustre", "ínclitos": "ilustres", sandeu: "tolo", "cousa": "coisa", "cousas": "coisas",
  "dous": "dois", "frol": "flor", "frolida": "florida", "escuitar": "escutar", "imigas": "inimigas", "polo": "pelo",
  "pola": "pela", "polos": "pelos", "polas": "pelas", "c'roa": "coroa", "esp'rança": "esperança", "inda que": "ainda que",
  "té": "até", "entonces": "então", "aqueste": "este", "aquesta": "esta", "aquestes": "estes", "estoutro": "este outro",
  "vê-lo-ás": "vais vê-lo", "outrem": "outra pessoa", "avondo": "bastante", "asinha": "depressa", "ca": "porque",
  "hi": "aí", "ũ": "um", "porém": "porém", "eis": "eis", "soíam": "costumavam", "soía": "costumava", "sói": "costuma",
};
// Returns the modern wording and the list of changes [old, modern] (shown as archaic words to the reader).
const GW_DET = /(?<!\p{L})(?:[oa]s?|uns|umas?|um|nos?|nas?|dos?|das?|aos?|às?|meus?|minhas?|seus?|suas?|teus?|tuas?)\s+$/iu;
async function modernizeWithNotes(text) {
  let t = text;
  const changes = [];
  for (const [re, to] of IDIOMS) t = t.replace(re, (...m) => {
    const out = typeof to === "function" ? to(...m) : m[0].replace(re, to);
    changes.push([m[0].trim(), out.trim()]);
    return out;
  });
  // word by word: known archaic words, then words the dictionary only knows under an older spelling
  // (only spelling changes: an unknown inflected word is left alone rather than turned into its infinitive)
  // "colos incêndios": "com os", joined as in old texts ("colos" = laps never stands right before a noun)
  for (const m of t.matchAll(/(?<!\p{L})(colos?|colas?)\s+(\p{L}{3,})/giu)) {
    const n = await lookupPt(m[2].toLowerCase()), old = n.entry || n.form ? n : (await lookupOld(m[2].toLowerCase())) || {};
    const base = old.entry || (old.form && (await lookupPt(old.form[1][0][0])).entry);
    const plural = /s$/i.test(m[1]), to = { colo: "com o", cola: "com a", colos: "com os", colas: "com as" }[m[1].toLowerCase()];
    if (!base || base[1][0].pos !== "noun" || plural !== /s$/i.test(m[2]) || GW_DET.test(t.slice(0, m.index))) continue;
    t = t.replace(m[0], `${to} ${m[2]}`); changes.push([m[1], to]);
  }
  const parts = t.split(/([\p{L}'’-]+)/u);
  for (let i = 1; i < parts.length; i += 2) {
    const w = parts[i], lo = w.toLowerCase().replace("’", "'");
    let m = ARCHAIC[lo];
    if (!m && lo.length > 3) {
      const r = await lookupPt(lo);
      if (!r.entry && !r.form) { const old = await lookupOld(lo); if (old && old.oldSpelling) m = old.modern; }
    }
    if (m && m !== lo) {
      changes.push([w, m]);
      parts[i] = w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() ? m[0].toUpperCase() + m.slice(1) : m;
    }
  }
  return { text: parts.join(""), changes };
}
async function modernize(text) { return (await modernizeWithNotes(text)).text; }

// Which language is a sentence in? Portuguese, or the toggle's language (English or Spanish).
const MARKS = {
  pt: "não você é um uma os as do da dos das ao à com que de para eu ele ela isso isto muito também está estão são foi tem meu minha nós então mas como por pelo pela no na nos nas mais quando onde há já seu sua obrigado olá bom dia".split(" "),
  es: "el la los las un una es está están son y que de en para por con no yo él ella muy también pero como del al más cuando donde hay ya su gracias hola buenos días este esta".split(" "),
  en: "the is are and of to a in it you i that with for on this was have be not what do does my your we they he she hello".split(" "),
};
function detectLang(text) {
  const t = text.toLowerCase();
  const words = t.match(/[\p{L}']+/gu) || [];
  const score = (l) => words.filter((w) => MARKS[l].includes(w)).length;
  let pt = score("pt") + (/[ãõç]|ção|ções|lh|nh/.test(t) ? 2 : 0);
  let other = LANG === "es" ? score("es") + (/[ñ¿¡]|ción/.test(t) ? 2 : 0) : score("en");
  return other > pt ? LANG : "pt";
}
const isSentence = (q) => (q.trim().match(/\s+/g) || []).length >= 2 || /[.!?¿¡,;]/.test(q);
const LNAME = { pt: () => L("trFrom"), en: () => (LANG === "es" ? "Inglés" : "English"), es: () => (LANG === "es" ? "Español" : "Spanish") };

// A sentence typed in the search box: its translation at the top of the page (like SpanishDict),
// the other language under it, then the grammar word by word. Long texts: the translator page.
async function sentenceView(q, lang = null) {
  const app = $("#app"), es = LANG === "es";
  const from = lang || detectLang(q), to = from === "pt" ? LANG : "pt";
  const name = (l) => LNAME[l]();
  app.innerHTML = `<div class="card">
    <p class="pos">${esc(name(from))} → ${esc(name(to))} <span class="trstatus sub"></span></p>
    <div class="sub" style="font-size:17px"><span data-gl="${from}">${esc(q)}</span> </div>
    <div class="trhero" id="snOut">…</div>
    <div id="snOther" class="sub" style="font-size:15px"></div>
    <div class="pron" id="snSay" hidden>${["BR", "PT"].map((c) => `<button class="say" type="button" data-c="pt-${c}" aria-label="${esc(L("listen"))}, ${esc(cname(c))}">${COUNTRY[c][0]} ▶ ${esc(L("listen"))}</button>`).join("")}
      <span class="voices" role="group" aria-label="${esc(L("voice"))}">${esc(L("voice"))}:
        <button class="say voicebtn" type="button" data-g="f" aria-pressed="${VOICE === "f"}" onclick="setVoice('f')">♀ ${esc(L("female"))}</button>
        <button class="say voicebtn" type="button" data-g="m" aria-pressed="${VOICE === "m"}" onclick="setVoice('m')">♂ ${esc(L("male"))}</button></span></div>
    <p id="snNote" class="note"></p>
    <div id="snHuman"></div>
    <div id="snGrammar"></div>
    <div id="snFull"></div>
    <p class="sub" style="margin-top:16px;font-size:14px"><a href="#/tr/${encodeURIComponent(q)}">✎ ${esc(es ? "Corregir esta traducción o pegar un texto largo" : "Fix this translation or paste a long text")}</a></p></div>`;
  $("#snSay").onclick = (ev) => { const b = ev.target.closest("[data-c]"); if (b && FULL.pt) speak(FULL.pt, b.dataset.c); };
  $("#snSay").hidden = from !== "pt";   // a Spanish or English sentence: once its Portuguese is ready
  // the grammar only needs the dictionary: show it at once, while the translator loads
  for (const k of ["pt", "es", "en"]) FULL[k] = k === from ? q : "";
  if (from === "pt") grammarBreakdown(q).then((h) => { if ($("#snGrammar") && $("#q").value.trim() === q) { $("#snGrammar").innerHTML = h; drawFull(); } });
  if (from === "pt") humanStanza(q).then((h) => { if (h && $("#snHuman") && $("#q").value.trim() === q) $("#snHuman").innerHTML = h; });
  const res = await translate(q, from, to, true);
  if (!$("#snOut") || $("#q").value.trim() !== q) return;   // another search since
  $("#snOut").textContent = res.type === "result" ? res.result : res.error;
  if (res.type === "result") { $("#snOut").dataset.gl = to; FULL[to] = res.result; $("#snSay").hidden = false; drawFull(); }
  // a lone word gives the model little to go on: translate it back, and say so when it does not return
  if (lang && from !== "pt" && mtReady() && res.type === "result" && !/\s/.test(q)) translate(res.result, "pt", from, true).then((b) => {
    if ($("#snNote") && $("#q").value.trim() === q && fold(b.result || "").replace(/[^a-z ]/g, "") !== fold(q))
      $("#snNote").textContent = es ? "⚠️ Esta palabra no está en el diccionario y la traducción automática no es segura: puede estar mal."
        : "⚠️ This word is not in the dictionary and the automatic translation is unsure: it may be wrong.";
  });
  if (res.archaic && res.archaic.length)
    $("#snNote").innerHTML = `<span class="archaic">${esc(L("trArchaic"))} ${res.archaic.map(([o, m]) => `<b>${esc(o)}</b> → ${esc(m)}`).join(" · ")}</span>`;
  if (from !== "pt" && res.type === "result") {
    const h = await grammarBreakdown(res.result);
    if ($("#snGrammar") && $("#q").value.trim() === q) $("#snGrammar").innerHTML = h;
  }
  // the same sentence in the third language, smaller
  if (res.type === "result") {
    const third = ["es", "en"].find((l) => l !== from && l !== to), r2 = from === "en" ? await translate(q, "en", "es", true) : await translate(FULL.pt, "pt", third, true);   // English: its own small model, not the large one
    if (r2.type === "result" && $("#snOther") && $("#q").value.trim() === q) {
      if (from === "pt") $("#snOther").innerHTML = `${third === "en" ? "🇬🇧" : "🇪🇸"} <span data-gl="${third}">${esc(r2.result)}</span>`;
      FULL[third] = r2.result; drawFull();
      const h = await grammarBreakdown(FULL.pt);   // now with the meanings this sentence uses
      if ($("#snGrammar") && $("#q").value.trim() === q) $("#snGrammar").innerHTML = h;
    }
  }
}

let trFrom = null; // null = detect automatically
function trView(text) {
  return `<div class="card"><p class="pos">${esc(L("trTitle"))}</p>
    <div class="trbar"><b id="trFromName"></b> <button class="say" id="trSwap" type="button">⇄ ${esc(L("trSwap"))}</button> <b id="trToName"></b>
      <span class="trstatus sub"></span></div>
    <div class="trgrid">
      <div class="trbox"><textarea id="trIn" rows="6" placeholder="${esc(L("trPlaceholder"))}">${esc(text || "")}</textarea>
        <div class="trtools"><button class="say" id="trPaste" type="button">📋 ${esc(L("paste"))}</button>
          <button class="say" id="trClear" type="button">✕ ${esc(L("clear"))}</button></div></div>
      <div class="trbox"><div id="trOut" class="trout" aria-live="polite"></div>
        <div class="trtools"><span id="trMem" class="sub"></span><button class="say" id="trFix" type="button">✎ ${esc(L("fix"))}</button>
          <button class="say" id="trCopy" type="button">⧉ ${esc(L("copy"))}</button></div></div>
    </div>
    <p id="trModern" class="note"></p>
    <div id="trGrammar"></div>
    <div id="trWords"></div></div>`;
}
function bindTranslator() {
  const input = $("#trIn");
  let timer = null;
  const dir = () => { const from = trFrom || detectLang(input.value); return [from, from === "pt" ? LANG : "pt"]; };
  const showDir = () => { const [f, t2] = dir(); $("#trFromName").textContent = LNAME[f](); $("#trToName").textContent = LNAME[t2](); };
  const go = async () => {
    const text = input.value.trim();
    showDir();
    history.replaceState(null, "", text ? `#/tr/${encodeURIComponent(text)}` : "#/translate");
    if (!text) { $("#trOut").textContent = ""; $("#trWords").innerHTML = ""; return; }
    const [from, to] = dir();
    $("#trOut").classList.add("busy");
    if (loadingMsg) $(".trstatus").textContent = loadingMsg;
    const ptText = from === "pt" ? text : null;
    const res = await translate(text, from, to);
    if (input.value.trim() !== text) return; // the user kept typing; a newer result is coming
    $("#trOut").classList.remove("busy");
    $("#trOut").textContent = res.type === "result" ? res.result : res.error;
    if (res.type === "result") $("#trOut").dataset.gl = to;
    $("#trMem").textContent = res.fixed ? "✓ " + L("yourFix") : res.cached ? "⚡ " + L("remembered") : "";
    $("#trModern").innerHTML = (res.archaic && res.archaic.length ? `<span class="archaic" style="display:block">${esc(L("trArchaic"))} ${
      res.archaic.map(([o, m]) => `<b>${esc(o)}</b> → ${esc(m)}`).join(" · ")}</span>` : "") +
      (res.modern ? `${esc(L("readAs"))} <i>${esc(res.modern)}</i>` : "");
    const ptWords = ptText || (to === "pt" && res.type === "result" ? res.result : "");
    if (ptWords) grammarBreakdown(ptWords).then((h) => { if (input.value.trim() === text) $("#trGrammar").innerHTML = h; });
    $("#trWords").innerHTML = ptWords ? `<p class="pos" style="margin-top:16px">${esc(L("trWords"))}</p><p class="trwords">${
      [...new Set((ptWords.match(/[\p{L}-]+/gu) || []).map((w) => w.toLowerCase()))].map(link).join(" · ")}</p>` : "";
  };
  // translate as you type: wait until typing pauses for half a second
  input.addEventListener("input", () => { trFrom = null; clearTimeout(timer); showDir(); timer = setTimeout(go, 500); });
  // corrections: the output becomes editable; the corrected version is remembered for this sentence
  $("#trFix").addEventListener("click", () => {
    const out = $("#trOut");
    if (out.isContentEditable) {
      out.contentEditable = "false";
      const text = input.value.trim(), [from, to] = dir(), fix = out.textContent.trim();
      if (text && fix) worker.postMessage({ correct: true, text, from, to, fix });
      $("#trFix").textContent = "✎ " + L("fix");
      $("#trMem").textContent = "✓ " + L("yourFix");
    } else {
      out.contentEditable = "true"; out.focus();
      $("#trFix").textContent = "💾 " + L("saveFix");
    }
  });
  $("#trCopy").addEventListener("click", async () => {
    const text = $("#trOut").textContent;
    if (!text) return;
    await navigator.clipboard.writeText(text);
    $("#trCopy").textContent = "✓ " + L("copied");
    setTimeout(() => ($("#trCopy").textContent = "⧉ " + L("copy")), 1500);
  });
  $("#trPaste").addEventListener("click", async () => {
    try { input.value = await navigator.clipboard.readText(); } catch { input.focus(); return; }
    trFrom = null; go();
  });
  $("#trClear").addEventListener("click", () => { input.value = ""; trFrom = null; go(); input.focus(); });
  $("#trSwap").addEventListener("click", () => {
    const [, to] = dir();
    const out = $("#trOut").textContent;
    trFrom = to;
    if (out && !$("#trOut").classList.contains("busy")) input.value = out;
    go();
  });
  showDir();
  if (input.value.trim()) go();
  input.focus();
  input.setSelectionRange(input.value.length, input.value.length);
}

// ------------------------------------------------------------------ routing
// "Other language" = the one the toggle picks: English or Spanish.
const other = () => LANG;
const lookupOther = (q, lang = other()) => (lang === "es" ? lookupEs(q) : lookupEn(q));
const otherLang = () => (LANG === "es" ? "en" : "es");

const PLURALS = new Set("children men women people feet teeth geese mice wives knives leaves halves wolves thieves selves oxen lives".split(" "));
// a Spanish or English word, or the word a form of it belongs to: [word shown, results, forms]
async function searchHits(q, mode, full = false) {
  const hits = await lookupOther(q, mode), forms = await formOf(q, mode);
  let show = hits && !(mode === "en" && EN_IRR[q.toLowerCase()] === "be") ? [q, hits] : null;
  if (!show) { const small = smallWord(q.toLowerCase(), mode); if (small) show = [q, small]; }
  if (show && mode === "en" && PLURALS.has(q.toLowerCase())) {   // children: what "child" means, then the rest
    const base = (await lookupOther(EN_IRR[q.toLowerCase()], mode)) || [];
    show = [q, [...base, ...hits.filter((h) => !base.some((x) => x[0] === h[0]))]];
  }
  for (const f of forms) if (!show) { const h = await lookupOther(f, mode); if (h) show = [f, h]; }
  show ||= await baseForm(q, mode);
  return full ? { show, forms } : show ? show[1] : [];
}
async function route() {
  const app = $("#app");
  if (location.hash === "#/read") return void readRoute();
  if (location.hash === "#/study") { $("#q").value = ""; return void studyView(); }
  if (location.hash === "#/translate" || location.hash.startsWith("#/tr/")) {
    const text = location.hash.startsWith("#/tr/") ? decodeURIComponent(location.hash.slice(5)) : "";
    if (!$("#trIn")) { app.innerHTML = trView(text); bindTranslator(); $("#q").value = ""; }
    return;
  }
  const [, mode, raw] = location.hash.match(/^#\/(pt|en|es|conj|q)\/(.+)$/) || [];
  if (!mode) { app.innerHTML = homeView(); drawDaily(); if (window.drawOffline) drawOffline(); return; }
  const q = decodeURIComponent(raw).trim();
  $("#q").value = q;
  document.title = `${q} | PortugueseDict`;
  app.innerHTML = `<div class="card sub">${esc(L("lookingUp", q))}</div>`;

  if (mode === "en" || mode === "es") {
    const { show, forms } = await searchHits(q, mode, true);
    const note = forms.length ? `<div class="notice"><b>${esc(q)}</b> ${esc(L("formOf"))} ${forms.map((f) =>
      `<a href="${glHref(f, mode)}">${esc(f)}</a>`).join(", ")}</div>` : "";
    if (!show) {   // a Portuguese word quoted in a definition, or else translated live
      const pt = await lookupPt(q);
      if (pt.entry || pt.form) return void location.replace(glHref(q, "pt"));
      return void sentenceView(q, mode);
    }
    app.innerHTML = note + toPtView(show[0], show[1], mode);
    fillPtSyn();
    return;
  }
  let { entry, form, reflexive } = await lookupPt(q);
  if (mode === "q" && isSentence(q)) return void sentenceView(q);
  // "a fala", "o mostrar", "uma mostra": with an article the noun is meant, not the verb form
  const nounFirst = ARTICLE.pt.test(q) && !(await shard("pt", q)).e[q.toLowerCase()];
  if (mode === "q" && reflexive && /^\S+se$/.test(q) && !q.includes("-") && !entry[1].some((e) => e.refl) && (await lookupEs(q))) return void (location.hash = `#/es/${encodeURIComponent(q)}`);
  if (mode === "q") { // free search: Portuguese first, then the toggle's language
    if (nounFirst && (entry || form)) return void (location.hash = `#/pt/${encodeURIComponent(q.toLowerCase())}`);
    const minor = entry && entry[1].reduce((n, e) => n + e.s.length, 0) <= 1 && !entry[1].some((e) => Object.keys(e.ipa || {}).length);
    if (minor && entry[0].toLowerCase() === q.toLowerCase()) {
      for (const lg of [other(), otherLang()]) {
        const d = await shard(lg, q);
        if (d[q.toLowerCase()]) return void (location.hash = `#/${lg}/${encodeURIComponent(q)}`);
      }
    }
    if (entry) return void (location.hash = `#/pt/${encodeURIComponent(entry[0])}`);
    if (form) return void (location.hash = `#/pt/${encodeURIComponent(form[0])}`);
    if (await lookupOther(q)) return void (location.hash = `#/${other()}/${encodeURIComponent(q)}`);
    if (await lookupOther(q, otherLang())) return void (location.hash = `#/${otherLang()}/${encodeURIComponent(q)}`);
    if (await lookupOld(q)) return void (location.hash = `#/pt/${encodeURIComponent(q)}`);
    // a phrase that is not a dictionary entry ("é medroso"): translate it
    if (/\s/.test(q)) return void sentenceView(q);
    app.innerHTML = notFound(q);
    return;
  }
  if (mode === "conj" && entry && entry[1].some((e) => e.conj)) {
    const ents = reflexive ? entry[1].map((e) => (e.conj ? { ...e, conj: reflexiveConj(e.conj) } : e)) : entry[1];
    app.innerHTML = conjView(entry[0], ents);
    fillEsConj(entry[0], ents);
    return;
  }
  let notice = "", after = "";
  if (nounFirst && entry) {
    const NOUNISH = ["noun", "name", "adj"];
    const nouns = entry[1].filter((e) => NOUNISH.includes(e.pos));
    if (nouns.length) {
      // the noun first; the verb (if the word is also a verb form) after it, without the "form of" box on top
      entry = [entry[0], [...nouns, ...entry[1].filter((e) => !NOUNISH.includes(e.pos))]];
      form = null;
    }
  }
  const oldForm = form && form[1].find(([, d]) => /spelling|ortografia|grafia|arcaic|archaic|obsolete|1913/i.test(d));
  if (oldForm) notice += `<div class="notice archaic">${esc(L("oldSpell", form[0], oldForm[0]))}</div>`;
  if (form) {
    // teve: the answer is "ter", with its translation; casa: first the house, then "also a form of casar"
    const lemma = entry && entry[1][0].ff ? form[1].find(([l, d]) => l === entry[1][0].ff && d.includes(":")) : null, le = lemma && (await lookupPt(lemma[0])).entry;
    const box = `<div class="notice">${le ? `<div class="wtop"><h1 class="word">${esc(form[0])}</h1>${saveButton(lemma[0])}</div><p style="margin:4px 0 0">${link(lemma[0])}, ${describeForm(lemma[1])}</p>${heroLines(le[1].filter((e) => e.pos === "verb"))}`
      : `<b>${esc(form[0])}</b> ${esc(entry ? L("alsoForm") : L("formOf"))}${form[1].length < 3 ? " " + form[1].map(([l, d]) => `${link(l)} (${describeForm(d)})`).join("; ")
      : `<ul>${form[1].map(([l, d]) => `<li>${link(l)}: ${describeForm(d)}</li>`).join("")}</ul>`}`}</div>`;
    if (entry && !le) after = box; else notice += box;
  }
  if (entry) {
    // the same spelling is also an English or Spanish word ("come", "hablar", "fina")
    const also = [];
    for (const lg of [other(), otherLang()]) if (!reflexive && (await shard(lg, q))[q.toLowerCase()]) also.push(lg);
    const name = { en: LANG === "es" ? "inglés" : "English", es: LANG === "es" ? "español" : "Spanish" };
    // show the other language's Portuguese words right here (inquieto in Spanish: ansioso, pressuroso...)
    const alsoLine = [];
    for (const lg of also) {
      const hits = (await shard(lg, q))[q.toLowerCase()] || [];
      const words = [...new Set(hits.map((h) => h[0]))].filter((w) => w !== entry[0]);
      if (!words.length) continue;   // the same word in both languages: nothing to add
      alsoLine.push(`<div style="display:inline"><a href="#/${lg}/${encodeURIComponent(q)}"><b>${esc(LANG === "es"
        ? `«${q}» en ${name[lg]}` : `“${q}” in ${name[lg]}`)}</b></a> → ${words.slice(0, 5).map(link).join(", ")}${words.length > 5
        ? ` … <a href="#/${lg}/${encodeURIComponent(q)}">${esc(LANG === "es" ? "ver todo" : "see all")}</a>` : ""}</div>`);
    }
    app.innerHTML = dictView(entry[0], entry[1], notice, after + (alsoLine.length ? `<div class="notice">🔎 ${alsoLine.join("")}</div>` : ""));
    fillAutoTranslations();
  } else if (form) {
    let lemma = form[1][0][0], le = await lookupPt(lemma);
    for (let hop = 0; hop < 3 && !le.entry && le.form; hop++) {
      notice += `<div class="notice"><b>${esc(le.form[0])}</b> ${esc(L("formOf"))}<ul>${le.form[1].map(([l2, d]) =>
        `<li>${link(l2)}: ${describeForm(d)}</li>`).join("")}</ul></div>`;
      le = await lookupPt(le.form[1][0][0]);
    }
    app.innerHTML = le.entry ? dictView(le.entry[0], le.entry[1], notice) : notice;
    fillAutoTranslations();
  } else {
    const alt = await lookupOther(q);
    const old = alt ? null : await lookupOld(q);
    if (alt) { app.innerHTML = toPtView(q, alt, LANG); fillPtSyn(); }
    else if (old) {
      const oldNote = `<div class="notice${old.oldSpelling ? " archaic" : ""}">${esc(old.oldSpelling ? L("oldSpell", q, old.modern) : L("oldSpelling", q, old.modern))}</div>`;
      let ent = old.entry;
      let n2 = oldNote;
      if (!ent && old.form) {
        n2 += `<div class="notice"><b>${esc(old.form[0])}</b> ${esc(L("formOf"))}<ul>${old.form[1].map(([lemma, d]) =>
          `<li>${link(lemma)}: ${describeForm(d)}</li>`).join("")}</ul></div>`;
        ent = (await lookupPt(old.form[1][0][0])).entry;
      }
      app.innerHTML = ent ? dictView(ent[0], ent[1], n2) : n2;
      fillAutoTranslations();
    } else app.innerHTML = notFound(q);
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

// ------------------------------------------------------------------ language toggle
function applyLang() {
  document.documentElement.lang = LANG;
  $("#q").placeholder = L("placeholder");
  $("#credit").textContent = L("credit");
  $("#rdLink").textContent = R("nav"); studyLink();
  $("#report").textContent = { en: "⚑ Report a mistake", es: "⚑ Avisar de un error" }[LANG];
  document.querySelectorAll("#langToggle button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === LANG));
}
$("#langToggle").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.dataset.lang === LANG) return;
  LANG = b.dataset.lang;
  localStorage.setItem("lang", LANG);
  applyLang();
  relabelAssistant();
  // an English or Spanish search page makes no sense in the other language: go home
  if (/^#\/(en|es)\//.test(location.hash)) location.hash = "#/";
  else { const tr = $("#trIn"); if (tr) $("#app").innerHTML = ""; route(); }
});

// ------------------------------------------------------------------ search box
let words = [];
fetch(`data/words.json?v=${DATA_V}`).then((r) => r.json()).then((w) => { words = w.map((x) => [x, fold(x)]); });
const input = $("#q"), list = $("#suggest");
let sel = -1;
let liveTimer = null;
input.addEventListener("input", () => {
  const f = fold(input.value.trim());
  sel = -1;
  clearTimeout(liveTimer);
  if (!f) { list.hidden = true; return; }
  if (isSentence(input.value)) { // a sentence: translate it live under the search box
    const text = input.value.trim();
    list.innerHTML = `<li class="live" data-s="1"><span class="sub trstatus">${esc(loadingMsg || L("trWorking"))}</span></li>`;
    list.hidden = false;
    if (!mtReady() && detectLang(text) !== "en") { list.innerHTML = `<li class="live" data-s="1"><span class="sub">${esc(L("pressEnter"))}</span></li>`; return; }
    liveTimer = setTimeout(async () => {
      const from = detectLang(text), to = from === "pt" ? LANG : "pt";
      const res = await translate(text, from, to);
      if (input.value.trim() !== text) return;
      list.innerHTML = `<li class="live" data-s="1"><small class="sub">${esc(LNAME[from]())} → ${esc(LNAME[to]())}</small><div>${
        esc(res.type === "result" ? res.result : res.error)}</div></li>`;
      list.hidden = false;
    }, 500);
    return;
  }
  const out = [];
  for (const [w, fw] of words) { if (fw.startsWith(f)) { out.push(w); if (out.length === 8) break; } }
  list.innerHTML = out.map((w) => `<li data-w="${esc(w)}">${esc(w)}</li>`).join("");
  list.hidden = !out.length;
});
input.addEventListener("keydown", (e) => {
  const items = [...list.querySelectorAll("li")];
  if (!items.length || list.hidden) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items.forEach((li, i) => li.classList.toggle("on", i === sel));
  } else if (e.key === "Enter" && sel >= 0 && items[sel].dataset.s) {
    e.preventDefault(); go(input.value.trim(), "tr");
  } else if (e.key === "Enter" && sel >= 0) {
    e.preventDefault(); go(items[sel].dataset.w, "pt");
  } else if (e.key === "Escape") list.hidden = true;
});
list.addEventListener("mousedown", (e) => {
  const li = e.target.closest("li");
  if (li && li.dataset.s) go(input.value.trim(), "tr"); else if (li) go(li.dataset.w, "pt");
});
input.addEventListener("blur", () => setTimeout(() => (list.hidden = true), 150));
$("#searchForm").addEventListener("submit", (e) => { e.preventDefault(); if (input.value.trim()) go(input.value.trim(), "q"); });
function go(w, mode) { list.hidden = true; input.blur(); location.hash = `#/${mode}/${encodeURIComponent(w)}`; }

applyLang();
route();
initAssistant();
