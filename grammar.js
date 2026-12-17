// Grammar breakdown of a Portuguese sentence: each word with what it is (and its Spanish and English
// equivalent), then notes on the structures in the sentence, compared with Spanish and English.
// Uses the dictionary (lookupPt, tense, PRON, LANG, esc, link from app.js); nothing is sent anywhere.

// ---- small words: [category, Spanish, English]
const GW = {
  o: ["art", "el", "the"], a: ["art", "la", "the"], os: ["art", "los", "the"], as: ["art", "las", "the"],
  um: ["art", "un", "a"], uma: ["art", "una", "a"], uns: ["art", "unos", "some"], umas: ["art", "unas", "some"],
  eu: ["pron", "yo", "I"], tu: ["pron", "tú", "you"], ele: ["pron", "él", "he"], ela: ["pron", "ella", "she"],
  "você": ["pron", "usted / tú", "you"], "nós": ["pron", "nosotros", "we"], "vós": ["pron", "vosotros", "you (pl.)"],
  "vocês": ["pron", "ustedes / vosotros", "you (pl.)"], eles: ["pron", "ellos", "they"], elas: ["pron", "ellas", "they"],
  me: ["pron", "me", "me"], te: ["pron", "te", "you"], se: ["pron", "se / si", "-self / if"], lhe: ["pron", "le", "(to) him/her/you"],
  lhes: ["pron", "les", "(to) them"], nos: ["pron", "nos", "us"], vos: ["pron", "os", "you"], mim: ["pron", "mí", "me"],
  ti: ["pron", "ti", "you"], comigo: ["pron", "conmigo", "with me"], contigo: ["pron", "contigo", "with you"],
  conosco: ["pron", "con nosotros", "with us"], connosco: ["pron", "con nosotros", "with us"],
  meu: ["poss", "mi (mío)", "my"], minha: ["poss", "mi (mía)", "my"], meus: ["poss", "mis", "my"], minhas: ["poss", "mis", "my"],
  teu: ["poss", "tu", "your"], tua: ["poss", "tu", "your"], seu: ["poss", "su", "his/her/your"], sua: ["poss", "su", "his/her/your"],
  seus: ["poss", "sus", "his/her/your"], suas: ["poss", "sus", "his/her/your"], nosso: ["poss", "nuestro", "our"], nossa: ["poss", "nuestra", "our"],
  em: ["prep", "en", "in"], de: ["prep", "de", "of / from"], por: ["prep", "por", "by / through"], para: ["prep", "para", "for / to"],
  pra: ["prep", "para (coloquial)", "for / to"], com: ["prep", "con", "with"], sem: ["prep", "sin", "without"], sobre: ["prep", "sobre", "on / about"],
  entre: ["prep", "entre", "between"], "até": ["prep", "hasta", "until"], desde: ["prep", "desde", "since"], contra: ["prep", "contra", "against"],
  e: ["conj", "y", "and"], mas: ["conj", "pero", "but"], ou: ["conj", "o", "or"], que: ["conj", "que", "that / which"],
  porque: ["conj", "porque", "because"], quando: ["conj", "cuando", "when"], como: ["conj", "como", "as / how"], embora: ["conj", "aunque", "although"],
  "não": ["neg", "no", "not"], nunca: ["neg", "nunca", "never"], nada: ["neg", "nada", "nothing"], "ninguém": ["neg", "nadie", "nobody"],
  "também": ["adv", "también", "also"], muito: ["adv", "muy / mucho", "very / a lot"], "já": ["adv", "ya", "already"], ainda: ["adv", "todavía", "still"],
  aqui: ["adv", "aquí", "here"], "aí": ["adv", "ahí", "there"], ali: ["adv", "allí", "there"], "lá": ["adv", "allá", "over there"],
  "há": ["verb", "hay / hace", "there is / ago"], "é": null,
};
// contractions: [parts, Spanish, English]
const CONTR = {
  no: [["em", "o"], "en el", "in the"], na: [["em", "a"], "en la", "in the"], nos: [["em", "os"], "en los", "in the"], nas: [["em", "as"], "en las", "in the"],
  do: [["de", "o"], "del", "of the"], da: [["de", "a"], "de la", "of the"], dos: [["de", "os"], "de los", "of the"], das: [["de", "as"], "de las", "of the"],
  ao: [["a", "o"], "al", "to the"], aos: [["a", "os"], "a los", "to the"], "à": [["a", "a"], "a la", "to the"], "às": [["a", "as"], "a las", "to the"],
  pelo: [["por", "o"], "por el", "by/through the"], pela: [["por", "a"], "por la", "by/through the"], pelos: [["por", "os"], "por los", "by the"], pelas: [["por", "as"], "por las", "by the"],
  num: [["em", "um"], "en un", "in a"], numa: [["em", "uma"], "en una", "in a"], dum: [["de", "um"], "de un", "of a"], duma: [["de", "uma"], "de una", "of a"],
  neste: [["em", "este"], "en este", "in this"], nesta: [["em", "esta"], "en esta", "in this"], nisto: [["em", "isto"], "en esto", "in this"],
  nesse: [["em", "esse"], "en ese", "in that"], nessa: [["em", "essa"], "en esa", "in that"], nisso: [["em", "isso"], "en eso", "in that"],
  naquele: [["em", "aquele"], "en aquel", "in that"], naquela: [["em", "aquela"], "en aquella", "in that"],
  deste: [["de", "este"], "de este", "of this"], desta: [["de", "esta"], "de esta", "of this"], disto: [["de", "isto"], "de esto", "of this"],
  desse: [["de", "esse"], "de ese", "of that"], dessa: [["de", "essa"], "de esa", "of that"], disso: [["de", "isso"], "de eso", "of that"],
  daquele: [["de", "aquele"], "de aquel", "of that"], daquela: [["de", "aquela"], "de aquella", "of that"],
  dele: [["de", "ele"], "de él / su", "his"], dela: [["de", "ela"], "de ella / su", "her"], deles: [["de", "eles"], "de ellos / su", "their"], delas: [["de", "elas"], "de ellas / su", "their"],
  nele: [["em", "ele"], "en él", "in him/it"], nela: [["em", "ela"], "en ella", "in her/it"],
  "àquele": [["a", "aquele"], "a aquel", "to that"], "àquela": [["a", "aquela"], "a aquella", "to that"],
  daqui: [["de", "aqui"], "de aquí", "from here"], dali: [["de", "ali"], "de allí", "from there"], "daí": [["de", "aí"], "de ahí", "from there"],
};
const CAT = {   // Portuguese, Spanish, English
  verb: ["verbo", "verbo", "verb"], noun: ["substantivo", "sustantivo", "noun"], adj: ["adjetivo", "adjetivo", "adjective"], adv: ["advérbio", "adverbio", "adverb"],
  art: ["artigo", "artículo", "article"], pron: ["pronome", "pronombre", "pronoun"], poss: ["possessivo", "posesivo", "possessive"], prep: ["preposição", "preposición", "preposition"],
  conj: ["conjunção", "conjunción", "conjunction"], neg: ["negação", "negación", "negation"], contr: ["contração", "contracción", "contraction"], name: ["nome próprio", "nombre propio", "proper noun"],
  intj: ["interjeição", "interjección", "interjection"], num: ["numeral", "numeral", "number"], phrase: ["expressão", "expresión", "phrase"],
};
// The grammar section is in Portuguese (we are here to learn it); buttons change it to Spanish or English.
let GRAM = ["es", "en"].includes(localStorage.getItem("gramLang")) ? localStorage.getItem("gramLang") : "pt";
const g3 = (pt, es, en) => ({ pt, es, en })[GRAM];
const catName = (c) => (CAT[c] ? g3(...CAT[c]) : c);
const TENSE_PT = { ind_pres: "Presente", ind_pret: "Pretérito perfeito", ind_impf: "Pretérito imperfeito", ind_plup: "Mais-que-perfeito",
  ind_fut: "Futuro do presente", cond: "Futuro do pretérito (condicional)", sub_pres: "Presente do subjuntivo", sub_impf: "Imperfeito do subjuntivo",
  sub_fut: "Futuro do subjuntivo", imp_aff: "Imperativo afirmativo", imp_neg: "Imperativo negativo", pers_inf: "Infinitivo pessoal" };
const gTense = (id) => (GRAM === "pt" ? TENSE_PT[id] : TENSE[GRAM][id]) || id;
const PERSON = { pt: ["eu", "tu", "ele/ela/você", "nós", "vós", "eles/elas/vocês"], es: ["yo", "tú", "él/ella/usted", "nosotros", "vosotros", "ellos/ellas/ustedes"],
  en: ["I", "you", "he/she/you", "we", "you (pl.)", "they/you (pl.)"] };
const gPerson = (i) => PERSON[GRAM][i];

// Spanish and English of a dictionary word. With the translation of the whole sentence at hand (ctx), the meaning that
// appears in it is taken: "banco" is "bench" in "sentei no banco". Without it, or if none does: the first meaning.
const headWords = (g) => g.replace(/\s*\([^)]*\)/g, "").split(/[;,:]/).map((x) => x.replace(/^(?:to|an?|the)\s+/i, "").trim()).filter((x) => x && x.length < 30);
function meaningOf(ents, ctx = null, refl = false) {
  const es = [], en = [], isRefl = (s) => (s.u || []).some((u) => /pronominal|reflexive/.test(u));
  const put = (list, w, r) => { if (w && !list.some((x) => x[0] === w)) list.push([w, r]); };
  for (const e of ents) {
    if (refl && e.pos === "verb") {
      for (const m of e.esm || []) if (m[1]) put(es, m[0], 1);
      for (const s of e.s.filter(isRefl)) { for (const t of s.es || []) put(es, t[0], 1); if (!s.pt) for (const g of headWords(s.g)) put(en, g, 1); }
    }
    for (const t of e.esg || []) put(es, t[0]);
    for (const s of e.s) for (const t of s.es || []) put(es, t[0]);
    for (const m of e.esm || []) if (!m[1]) put(es, m[0]);
    for (const s of e.s) if (!s.pt && !(isRefl(s) && !refl)) { const h = headWords(s.g); put(en, h[0]); }
    for (const w of e.enx || []) put(en, w);
    for (const s of e.s) if (!s.pt) for (const g of headWords(s.g)) put(en, g);
  }
  const pick = (list, seen) => {
    if (!list.length) return "";
    let best = list[0], rank = refl && best[1] ? 2 : 9;
    if (seen) for (const c of list) {
      if (/^(?:be|have|do|ser|estar|haber|tener|hacer)$/.test(c[0])) continue;   // in almost every sentence: they prove nothing
      const w = c[0].toLowerCase().replace(/(ar|er|ir|ír)se$/, "$1").replace(/ír$/, "ir"), r = seen.get(w) ?? (/\s/.test(w) ? seen.get(w.split(/\s+/)[0] + "…") ?? 9 : 9);
      if (r < rank) { best = c; rank = r; }
    }
    return best[0];
  };
  let s = pick(es, ctx && ctx.es);
  if (refl && s && ctx && ctx.refl && /(?:ar|er|ir|ír)$/.test(s) && ents.some((e) => e.pos === "verb")) s += "se";
  return [s, pick(en, ctx && ctx.en)];
}
// the words of a translation with their dictionary forms: 0 = as written, 1 = its infinitive or singular, 2 = a guess
async function contextOf(es, en) {
  const read = async (text, lang) => {
    const seen = new Map(), put = (w, r) => { if (!(seen.get(w) <= r)) seen.set(w, r); };
    for (const w of new Set((text || "").toLowerCase().match(/[\p{L}']+/gu) || [])) {
      put(w, 0);
      for (const f of await formOf(w, lang)) { put(f, 1); put(f.replace(/ír$/, "ir"), 1); }
      if (lang === "es") {
        for (const c of [w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/ces$/, "z")]) put(c, 1);
        put(w.replace(/as?$/, "o"), 2); put(w.replace(/ad[oa]s?$/, "ar"), 2);
      } else for (const c of [w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/ies$/, "y"), w.replace(/ed$/, ""), w.replace(/d$/, ""), w.replace(/ied$/, "y"), w.replace(/ing$/, ""), w.replace(/ing$/, "e"), w.replace(/([b-df-hj-np-tv-z])\1(?:ed|ing)$/, "$1")]) put(c, 1);
    }
    return seen;
  };
  return { es: await read(es, "es"), en: await read(en, "en"), refl: /(^|[^\p{L}])(?:se|me|te|nos|os)\s+\p{L}|\p{L}(?:ar|er|ir|ando|endo)se(?!\p{L})/iu.test(es || "") };
}

async function analyzeWord(w, prev, next, prevCat = "", ctx = null, refl = false) {
  const lo = w.toLowerCase();
  if (CONTR[lo] && !(lo === "nos" && /^(?:[a-zà-ú]+(?:mos|m|s)?)$/.test(next || "") && prev && GW[prev]?.[0] === "pron")) {
    const [parts, es, en] = CONTR[lo];
    return { w, cat: "contr", tag: parts.join(" + "), es, en, contr: true };
  }
  if (GW[lo]) {
    const [cat, es, en] = GW[lo];
    // "a": article before a noun, preposition before a verb or a place
    if (lo === "a" && next && /(ar|er|ir)$/.test(next)) return { w, cat: "prep", tag: catName("prep"), es: "a", en: "to" };
    return { w, cat, tag: catName(cat), es, en };
  }
  // verb with attached pronoun: lembrou-se, dá-me, vê-lo
  const hy = lo.match(/^([a-zà-úç]+)-(me|te|se|lhe|lhes|nos|vos|o|a|os|as|lo|la|los|las|no|na)$/);
  if (hy) {
    const v = await analyzeWord(hy[1].replace(/([áéêô])$/, (m) => ({ á: "ar", é: "er", ê: "er", ô: "or" })[m]), prev, next, "", ctx, /^(?:se|me|te|nos|vos)$/.test(hy[2]));
    return { ...v, w, tag: `${v.tag} + ${hy[2]}`, clitic: hy[2] };
  }
  let { entry, form } = await lookupPt(lo);
  form = form || null;
  if (!entry && !form) { const old = await lookupOld(lo); if (old) ({ entry, form } = old); }
  // after an article, contraction or possessive it is a noun (na casa), after a subject a verb (ele casa)
  const afterDet = !!prev && (["art", "poss"].includes(GW[prev]?.[0]) || !!CONTR[prev]);
  const afterSubj = /^(eu|tu|ele|ela|você|nós|vocês|eles|elas|não|se|me|te|lhe|nunca|já)$/.test(prev || "");
  // a letter's name (é, a) is never what a sentence means; after a noun, an adjective (casa nova)
  // inside a sentence, a verb form beats a letter name or an interjection (é = is, not "E" or "yeah")
  if (entry && form && form[1].some(([, d]) => d.includes(":")) &&
      entry[1].every((e) => ["intj", "letter", "character", "contraction"].includes(e.pos) || e.s.every((x) => /letter/i.test(x.g)))) entry = null;
  if (entry && entry[1].every((e) => e.s.every((x) => /letter/i.test(x.g)))) entry = null;
  if (form && prevCat === "noun") {
    const adjForm = form[1].find(([, d]) => !d.includes(":"));
    if (adjForm) { const le = (await lookupPt(adjForm[0])).entry; if (le && le[1][0].pos === "adj") entry = null, form = [form[0], [adjForm]]; }
  }
  if (entry && (afterDet || !afterSubj) && entry[1][0].pos !== "verb") form = null;
  if (form) {
    const verbForm = form[1].find(([, d]) => d.includes(":"));
    const [lemma, code] = (verbForm && !afterDet ? verbForm : null) || form[1].find(([, d]) => !d.includes(":")) || form[1][0];
    const le = (await lookupPt(lemma)).entry;
    const verbal = code.includes(":"), sameKind = le ? le[1].filter((e) => (e.pos === "verb") === verbal) : [];
    const [es, en] = le ? meaningOf(sameKind.length ? sameKind : le[1], ctx, refl) : ["", ""];
    if (code.includes(":")) {
      const [tid, i] = code.split(":");
      return { w, cat: "verb", lemma, tid, person: +i,
        tag: `${lemma} · ${gTense(tid)} · ${gPerson(+i)}`, es, en };
    }
    const pl = /plural/.test(code), fem = /feminine/.test(code);
    const pos = le && le[1][0].pos;
    return { w, cat: pos || "noun", lemma, tag: `${lemma} · ${[fem ? g3("feminino", "femenino", "feminine") : "", pl ? "plural" : ""].filter(Boolean).join(", ") || catName(pos || "noun")}`, es, en };
  }
  if (entry) {
    // "o gigante caiu": after an article, with no noun following, it is the noun ("o grande homem" stays an adjective)
    const noun = afterDet && entry[1][0].pos === "adj" && entry[1].find((x) => x.pos === "noun");
    const nx = noun && next && !GW[next] && !CONTR[next] ? await lookupPt(next) : {};
    const asNoun = noun && !(nx.entry && !nx.form && nx.entry[1][0].pos === "noun");
    const e = asNoun ? noun : entry[1][0], [es, en] = meaningOf(asNoun ? [noun, ...entry[1].filter((x) => x !== noun)] : entry[1], ctx, refl);
    if (e.pos === "verb") return { w, cat: "verb", lemma: entry[0], tag: `${g3("infinitivo", "infinitivo", "infinitive")}`, es, en, inf: true };
    const g = / f\b/.test(e.head) ? g3("feminino", "femenino", "feminine") : / m\b/.test(e.head) ? g3("masculino", "masculino", "masculine") : "";
    return { w, cat: e.pos, tag: [catName(e.pos), e.pos === "noun" ? g : ""].filter(Boolean).join(" · "), es, en };
  }
  return { w, cat: "", tag: "", es: "", en: "" };
}

// notes on the sentence's structure: [title, explanation], in Portuguese, Spanish and English
function grammarNotes(t, text) {
  const notes = [], lo = text.toLowerCase();
  const add = (pt, es, en) => notes.push(g3(pt, es, en));
  const verbs = t.filter((x) => x.cat === "verb");
  const first = t.find((x) => !["neg", "adv", "conj"].includes(x.cat));
  if (first && first.cat === "verb" && first.tid && !/^imp/.test(first.tid)) {
    const w = esc(first.w), who = gPerson(first.person);
    add(["Sujeito oculto", `Em português, o sujeito pode ficar de fora: «${w}» já mostra quem é (${who}). Em espanhol é igual; em inglês, o sujeito é obrigatório.`],
      ["Sujeto omitido", `Como en español, el portugués puede omitir el sujeto: «${w}» ya dice quién (${who}). En inglés hay que decirlo siempre.`],
      ["Subject left out", `Portuguese (like Spanish) can drop the subject: «${w}» already shows who (${who}). English must say it.`]);
  }
  const arte = [...text.matchAll(new RegExp(ARTE.source, "giu"))][0];
  if (arte) {
    const old = esc(arte[2]), now = ARTE_NOW[arte[2].toLowerCase().replace(/\s+/g, " ")], es = now.replace("desta", "de esta").replace("dessa", "de esa").replace("outra", "otra").replace("maneira", "manera");
    const en = { desta: "in this way, thus", dessa: "in that way", doutra: "in another way" }[arte[2].toLowerCase().split(/\s/)[0]] || (/tal/i.test(old) ? "in such a way" : /que/i.test(old) ? "so that" : "in another way");
    add([`«${old}» = ${now}`, `Expressão antiga, comum em Camões: aqui «arte» quer dizer «maneira», não a arte. Em espanhol: <i>${es}</i>. Em inglês: <i>${en}</i>.`],
      [`«${old}» = ${es}`, `Expresión antigua, común en Camões: aquí «arte» significa «manera», no el arte. En inglés: <i>${en}</i>.`],
      [`«${old}» = ${en}`, `An old expression, common in Camões: «arte» here means "way", not art. In Spanish: <i>${es}</i>.`]);
  }
  const contr = t.filter((x) => x.contr);
  if (contr.length) {
    const c = [...new Set(contr.map((x) => `<b>${esc(x.w.toLowerCase())}</b> = ${esc(x.tag)}`))].join(", "), one = contr.length === 1;
    add([one ? "Contração" : "Contrações", `${c}. O português une a preposição ao artigo ou ao pronome, muito mais do que o espanhol (que só tem «al» e «del»).`],
      [one ? "Contracción" : "Contracciones", `${c}. El portugués une la preposición con el artículo o pronombre mucho más que el español (que solo tiene «al» y «del»).`],
      [one ? "Contraction" : "Contractions", `${c}. Portuguese joins prepositions with articles and pronouns far more than Spanish ("al", "del") or English.`]);
  }
  if (t.some((x) => x.clitic))
    add(["Pronome depois do verbo", "O hífen liga o pronome ao verbo (<i>lembrou-se</i>). É o normal em Portugal; no Brasil, o pronome costuma vir antes (<i>se lembrou</i>)."],
      ["Pronombre detrás del verbo", "El guion une el pronombre al verbo (<i>lembrou-se</i>). Es lo normal en Portugal; en Brasil se suele poner delante (<i>se lembrou</i>). En español va delante, salvo con infinitivo, gerundio o imperativo."],
      ["Pronoun after the verb", "The hyphen attaches the pronoun to the verb (<i>lembrou-se</i>). Usual in Portugal; Brazil usually puts it first (<i>se lembrou</i>)."]);
  if (/(^|[^\p{L}])vocês?(?!\p{L})/u.test(lo))
    add(["«Você»", "«Você» leva o verbo na 3.ª pessoa (<i>você fala</i>). No Brasil é o tratamento mais comum; em Portugal é mais formal e usa-se menos."],
      ["«Você»", "«Você» (tú/usted) lleva el verbo en 3.ª persona, como «usted». En Brasil es el «tú» normal; en Portugal es más formal."],
      ["«Você»", "«Você» (you) takes the 3rd-person verb. In Brazil it is the everyday 'you'; in Portugal it is more formal."]);
  if (/(^|[^\p{L}])a gente(?!\p{L})/u.test(lo))
    add(["«A gente» = nós", "Muito comum na fala: quer dizer «nós», mas o verbo fica na 3.ª pessoa do singular (<i>a gente vai</i> = nós vamos)."],
      ["«A gente» = nosotros", "Muy común en el habla: significa «nosotros» pero el verbo va en 3.ª persona singular (<i>a gente vai</i> = vamos)."],
      ["«A gente» = we", "Very common in speech: means 'we' but takes a 3rd-person singular verb (<i>a gente vai</i> = we go)."]);
  if (/(^|[^\p{L}])(estou|estás|está|estamos|estão|estava|estavam)\s+a\s+\p{L}+r(?!\p{L})/u.test(lo))
    add(["«Estar a» + infinitivo", "É a forma de Portugal para uma ação em curso (<i>estou a comer</i>). No Brasil usa-se estar + gerúndio (<i>estou comendo</i>)."],
      ["«Estar a» + infinitivo", "Forma de Portugal para la acción en curso (<i>estou a comer</i>). En Brasil: estar + gerundio (<i>estou comendo</i>), como en español (<i>estoy comiendo</i>)."],
      ["«Estar a» + infinitive", "Portugal's way to say -ing (<i>estou a comer</i> = I'm eating). Brazil uses estar + gerund (<i>estou comendo</i>)."]);
  else if (t.some((x) => /ndo$/.test(x.w) && x.cat === "verb"))
    add(["Gerúndio", "A forma em -ndo mostra uma ação em curso (<i>comendo</i>). Com «estar» é típica do Brasil; em Portugal prefere-se «estar a» + infinitivo."],
      ["Gerundio", "La forma en -ndo funciona como en español (<i>comendo</i> = comiendo). Con «estar» es típica de Brasil; en Portugal se prefiere «estar a» + infinitivo."],
      ["Gerund", "The -ndo form is the English -ing (<i>comendo</i> = eating). With «estar» it is typical of Brazil; Portugal prefers «estar a» + infinitive."]);
  if (t.some((x, i) => x.lemma === "ir" && x.tid === "ind_pres" && t[i + 1] && t[i + 1].inf))
    add(["Futuro com «ir»", "«Ir» + infinitivo é o futuro do dia a dia, sem preposição no meio: <i>vou comer</i>. O espanhol põe um «a»: <i>voy a comer</i>."],
      ["Futuro con «ir»", "«Ir» + infinitivo es el futuro habitual, sin «a» (español: <i>voy a comer</i>; portugués: <i>vou comer</i>)."],
      ["Future with «ir»", "«Ir» + infinitive is the everyday future (<i>vou comer</i> = I'm going to eat), with nothing in between."]);
  if (t.some((x, i) => x.lemma === "ter" && x.tid === "ind_pres" && t[i + 1] && /(ado|ido|to|so)$/.test(t[i + 1].w)))
    add(["«Ter» + particípio", "Cuidado! <i>Tenho feito</i> indica algo repetido até agora, não «he hecho» nem «I have done». Para uma ação terminada, usa-se o pretérito perfeito: <i>fiz</i>."],
      ["«Ter» + participio", "¡Cuidado! <i>Tenho feito</i> no es «he hecho» sino «vengo haciendo» (algo repetido hasta ahora). Para «he hecho» el portugués usa el pretérito: <i>fiz</i>."],
      ["«Ter» + participle", "Careful: <i>tenho feito</i> means 'I have been doing' (repeatedly, up to now), not 'I have done'. For that Portuguese uses the simple past: <i>fiz</i>."]);
  if (verbs.some((x) => x.tid === "sub_fut"))
    add(["Futuro do subjuntivo", "Usa-se depois de <i>se, quando, enquanto</i> para falar do futuro (<i>quando eu puder</i>). O espanhol usa o presente: <i>cuando pueda</i>. Em Portugal chama-se «conjuntivo»."],
      ["Futuro de subjuntivo", "El portugués aún usa el futuro de subjuntivo tras <i>se, quando, enquanto</i> (<i>quando eu puder</i>). En español va presente de subjuntivo (<i>cuando pueda</i>) o presente (<i>si puedo</i>)."],
      ["Future subjunctive", "Portuguese still uses a future subjunctive after <i>se, quando, enquanto</i> (<i>quando eu puder</i> = when I can). English uses the simple present."]);
  if (verbs.some((x) => x.tid === "pers_inf"))
    add(["Infinitivo pessoal", "Em português o infinitivo pode ser conjugado para mostrar quem faz a ação (<i>para eles saberem</i>). Não existe em espanhol nem em inglês."],
      ["Infinitivo personal", "El portugués conjuga el infinitivo para decir quién (<i>para eles saberem</i> = para que ellos sepan). No existe en español."],
      ["Personal infinitive", "Portuguese can conjugate the infinitive to show who (<i>para eles saberem</i> = for them to know). Neither Spanish nor English has it."]);
  if (t.some((x, i) => x.cat === "art" && t[i + 1] && t[i + 1].cat === "poss"))
    add(["Artigo + possessivo", "Em Portugal, e muitas vezes no Brasil, o possessivo leva artigo: <i>o meu livro</i>. Em espanhol e em inglês não: <i>mi libro, my book</i>."],
      ["Artículo + posesivo", "En portugués de Portugal (y a menudo en Brasil) el posesivo lleva artículo: <i>o meu livro</i> = mi libro."],
      ["Article + possessive", "Portuguese often puts an article before possessives: <i>o meu livro</i> = my book."]);
  if (t.some((x) => x.w.toLowerCase() === "não") && t.some((x) => ["nada", "ninguém", "nunca"].includes(x.w.toLowerCase())))
    add(["Dupla negação", "As duas negações não se anulam: <i>não vi nada</i>. Em espanhol é igual (<i>no vi nada</i>); em inglês só há uma: <i>I saw nothing</i>."],
      ["Doble negación", "Como en español: <i>não vi nada</i> = no vi nada. En inglés solo una: I saw nothing."],
      ["Double negative", "As in Spanish: <i>não vi nada</i> = I saw nothing (one negative in English)."]);
  if (verbs.some((x) => x.lemma === "ficar"))
    add(["«Ficar»", "Verbo muito usado: permanecer (<i>fiquei em casa</i>), passar a um estado (<i>ficou triste</i>) ou estar situado (<i>fica longe</i>)."],
      ["«Ficar»", "Verbo muy portugués: quedarse (<i>fiquei em casa</i>), ponerse/volverse (<i>ficou triste</i>) o estar situado (<i>fica longe</i>)."],
      ["«Ficar»", "A very Portuguese verb: to stay (<i>fiquei em casa</i>), to become (<i>ficou triste</i>), or to be located (<i>fica longe</i>)."]);
  if (verbs.some((x) => x.lemma === "ser") && verbs.some((x) => x.lemma === "estar"))
    add(["«Ser» e «estar»", "«Ser» diz o que uma coisa é; «estar», como está agora. O inglês usa <i>to be</i> para os dois."],
      ["Ser y estar", "Se reparten como en español: ser para lo que algo es, estar para estados."],
      ["Ser and estar", "Both mean 'to be': ser for what something is, estar for states and conditions."]);
  return notes;
}

const CAT_COLOR = { verb: "#2e7d4f", noun: "#2b5fa8", adj: "#7a3fa0", adv: "#8a6d1f", contr: "#b5531c", art: "#666", pron: "#666", poss: "#666", prep: "#666", conj: "#666", neg: "#a33", name: "#2b5fa8" };

// "se rendeu", "me levanto": the pronoun repeats the subject, so the verb has its reflexive meaning
async function reflexiveBefore(words, i) {
  const p = (words[i - 1] || "").toLowerCase();
  if (p === "se") return true;
  const person = { me: 0, te: 1, nos: 3, vos: 4 }[p];
  if (person == null) return false;
  const { form } = await lookupPt(words[i].toLowerCase());
  return !!form && form[1].some(([, d]) => d.endsWith(":" + person));
}
async function sentenceWords(ptText, es = "", en = "") {
  const words = ptText.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || [], ctx = es || en ? await contextOf(es, en) : null, t = [];
  for (let i = 0; i < words.length; i++)
    t.push(await analyzeWord(words[i], (words[i - 1] || "").toLowerCase(), (words[i + 1] || "").toLowerCase(), t[i - 1]?.cat, ctx, await reflexiveBefore(words, i)));
  return t;
}
async function grammarBreakdown(ptText) {
  const words = ptText.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || [];
  if (!words.length || words.length > 40) return "";
  const t = await (FULL.pt === ptText ? sentenceWords(ptText, FULL.es, FULL.en) : sentenceWords(ptText));
  if (new RegExp(ARTE.source, "iu").test(ptText))   // "desta arte": here the word means "way"
    t.forEach((x, i) => { if (x.w.toLowerCase() === "arte" && /^(?:desta|dessa|doutra|outra|tal|de)$/i.test(words[i - 1] || "")) Object.assign(x, { es: "manera", en: "way" }); });
  const cols = t.map((x) => `<div class="gw" style="--c:${CAT_COLOR[x.cat] || "#999"}">
      <div class="gw-w">${x.cat && x.cat !== "contr" && !GW[x.w.toLowerCase()] ? link(x.lemma || x.w).replace(/>[^<]*</, `>${esc(x.w)}<`) : esc(x.w)}</div>
      <div class="gw-t">${esc(x.tag || "")}</div>
      <div class="gw-m">${x.es ? `<span data-gl="es">🇪🇸 ${esc(x.es)}</span>` : ""}${x.en ? `<span data-gl="en">🇬🇧 ${esc(x.en)}</span>` : ""}</div></div>`).join("");
  const notes = grammarNotes(t, ptText), cause = await causeIn(ptText);
  if (cause) {
    const ph = esc(cause.phrase), es = esc("de tan " + cause.es.join(" y ")), en = esc("from being so " + cause.en.join(" and "));
    notes.unshift(g3(["«De» + adjetivo = a causa", `«${ph}» diz por que aconteceu: <i>de tão…, por estar ou ser tão…</i> Em espanhol: <i>${es}</i>. Em inglês: <i>${en}</i>.`],
      ["«De» + adjetivo = la causa", `«${ph}» dice por qué pasó. En español se añade «tan»: <i>${es}</i> (o <i>por estar tan…</i>). En inglés: <i>${en}</i>.`],
      ["«De» + adjective = the cause", `«${ph}» says why it happened: <i>${en}</i>. Spanish adds «tan»: <i>${es}</i>.`]));
  }
  return `<div class="grammar" data-text="${esc(ptText)}"><div class="ghead"><p class="pos">${g3("Gramática, palavra por palavra", "Gramática, palabra por palabra", "Grammar, word by word")}</p>
      <span class="glang" role="group" aria-label="${g3("Língua da gramática", "Idioma de la gramática", "Grammar language")}">${[["pt", "Português"], ["es", "Español"], ["en", "English"]].map(([l, n]) =>
        `<button type="button" data-gram="${l}" aria-pressed="${l === GRAM}">${n}</button>`).join("")}</span></div>
    <div class="gwrow">${cols}</div>
    ${notes.length ? `<div class="gnotes">${notes.map(([h, b]) => `<div class="gnote"><b>${esc(h)}</b><div>${b}</div></div>`).join("")}</div>` : ""}</div>`;
}

// The whole sentence in the three languages, under the word-by-word part: word order changes between languages.
const FULL = {};   // { pt, es, en } of the sentence on screen
function drawFull() {
  const el = document.querySelector("#snFull");
  if (!el || !FULL.pt) return;
  el.innerHTML = `<div class="gfull"><p class="pos">${g3("A frase inteira", "La frase completa", "The whole sentence")}</p>
    ${[["pt", "Português"], ["es", "Español"], ["en", "English"]].map(([l, n]) => `<p><b class="sub">${n}</b><span lang="${l}" ${FULL[l] ? `data-gl="${l}"` : ""}>${esc(FULL[l] || "…")}</span></p>`).join("")}
    <p class="sub">${g3("A ordem e o número de palavras podem mudar de uma língua para outra.", "El orden y el número de palabras pueden cambiar de una lengua a otra.", "Word order and the number of words can change from one language to another.")}</p></div>`;
}
document.addEventListener("click", async (ev) => {
  const b = ev.target.closest("[data-gram]");
  if (!b) return;
  GRAM = b.dataset.gram;
  localStorage.setItem("gramLang", GRAM);
  for (const g of document.querySelectorAll(".grammar")) g.outerHTML = await grammarBreakdown(g.dataset.text);
  drawFull();
  document.querySelector(`[data-gram="${GRAM}"]`)?.focus();
});
