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
const CAT = {
  verb: ["verbo", "verb"], noun: ["sustantivo", "noun"], adj: ["adjetivo", "adjective"], adv: ["adverbio", "adverb"],
  art: ["artículo", "article"], pron: ["pronombre", "pronoun"], poss: ["posesivo", "possessive"], prep: ["preposición", "preposition"],
  conj: ["conjunción", "conjunction"], neg: ["negación", "negation"], contr: ["contracción", "contraction"], name: ["nombre propio", "name"],
};
const ES = () => LANG === "es";
const catName = (c) => (CAT[c] || [c, c])[ES() ? 0 : 1];

// Spanish and English of a dictionary word (first direct Spanish; first English gloss head)
function meaningOf(ents) {
  const e = ents[0];
  const es = (e.esg && e.esg[0] && e.esg[0][0]) || (e.s.find((s) => s.es && s.es.length) || {}).es?.[0]?.[0] || "";
  const g = (e.s.find((s) => !s.pt) || {}).g || "";
  const en = g.replace(/\s*\(.*$/, "").split(/[;,:]/)[0].trim();
  return [es, en];
}
const PERSON_ES = ["yo", "tú", "él/ella/usted", "nosotros", "vosotros", "ellos/ellas/ustedes"];
const PERSON_EN = ["I", "you", "he/she/you", "we", "you (pl.)", "they/you (pl.)"];

async function analyzeWord(w, prev, next, prevCat = "") {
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
    const v = await analyzeWord(hy[1].replace(/([áéêô])$/, (m) => ({ á: "ar", é: "er", ê: "er", ô: "or" })[m]), prev, next);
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
      entry[1].every((e) => ["intj", "letter", "character"].includes(e.pos) || e.s.every((x) => /letter/i.test(x.g)))) entry = null;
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
    const [es, en] = le ? meaningOf(le[1]) : ["", ""];
    if (code.includes(":")) {
      const [tid, i] = code.split(":");
      return { w, cat: "verb", lemma, tid, person: +i,
        tag: `${lemma} · ${tense(tid)} · ${ES() ? PERSON_ES[+i] : PERSON_EN[+i]}`, es, en };
    }
    const pl = /plural/.test(code), fem = /feminine/.test(code);
    const pos = le && le[1][0].pos;
    return { w, cat: pos || "noun", lemma, tag: `${lemma} · ${[fem ? (ES() ? "femenino" : "feminine") : "", pl ? "plural" : ""].filter(Boolean).join(", ") || catName(pos || "noun")}`, es, en };
  }
  if (entry) {
    const e = entry[1][0], [es, en] = meaningOf(entry[1]);
    if (e.pos === "verb") return { w, cat: "verb", lemma: entry[0], tag: `${ES() ? "infinitivo" : "infinitive"}`, es, en, inf: true };
    const g = / f\b/.test(e.head) ? (ES() ? "femenino" : "feminine") : / m\b/.test(e.head) ? (ES() ? "masculino" : "masculine") : "";
    return { w, cat: e.pos, tag: [catName(e.pos), e.pos === "noun" ? g : ""].filter(Boolean).join(" · "), es, en };
  }
  return { w, cat: "", tag: "", es: "", en: "" };
}

// notes on the sentence's structure: [title, explanation]
function grammarNotes(t, text) {
  const es = ES(), notes = [], lo = text.toLowerCase();
  const verbs = t.filter((x) => x.cat === "verb");
  const firstContent = t.find((x) => !["neg", "adv", "conj"].includes(x.cat));
  if (firstContent && firstContent.cat === "verb" && firstContent.tid && !/^imp/.test(firstContent.tid))
    notes.push(es ? ["Sujeto omitido", `Como en español, el portugués puede omitir el sujeto: «${firstContent.w}» ya dice quién (${PERSON_ES[firstContent.person]}). En inglés hay que decirlo siempre.`]
      : ["Subject left out", `Portuguese (like Spanish) can drop the subject: «${firstContent.w}» already shows who (${PERSON_EN[firstContent.person]}). English must say it.`]);
  const contr = t.filter((x) => x.contr);
  if (contr.length)
    notes.push(es ? ["Contracciones", `${contr.map((x) => `<b>${esc(x.w)}</b> = ${esc(x.tag)}`).join(", ")}. El portugués une la preposición con el artículo o pronombre mucho más que el español (que solo tiene «al» y «del»).`]
      : ["Contractions", `${contr.map((x) => `<b>${esc(x.w)}</b> = ${esc(x.tag)}`).join(", ")}. Portuguese joins prepositions with articles and pronouns far more than Spanish ("al", "del") or English.`]);
  if (t.some((x) => x.clitic))
    notes.push(es ? ["Pronombre detrás del verbo", "El guion une el pronombre al verbo (<i>lembrou-se</i>). Es lo normal en Portugal; en Brasil se suele poner delante (<i>se lembrou</i>). En español el pronombre va delante salvo con infinitivo, gerundio o imperativo."]
      : ["Pronoun after the verb", "The hyphen attaches the pronoun to the verb (<i>lembrou-se</i>). Usual in Portugal; Brazil usually puts it first (<i>se lembrou</i>). English uses a separate word (himself, me...)."]);
  if (/\b(você|vocês)\b/.test(lo))
    notes.push(es ? ["«Você»", "«Você» (tú/usted) lleva el verbo en 3.ª persona, como «usted». En Brasil es el «tú» normal; en Portugal es más formal."]
      : ["«Você»", "«Você» (you) takes the 3rd-person verb. In Brazil it is the everyday 'you'; in Portugal it is more formal."]);
  if (/\ba gente\b/.test(lo))
    notes.push(es ? ["«A gente» = nosotros", "Muy común en el habla: significa «nosotros» pero el verbo va en 3.ª persona singular (<i>a gente vai</i> = vamos)."]
      : ["«A gente» = we", "Very common in speech: means 'we' but takes a 3rd-person singular verb (<i>a gente vai</i> = we go)."]);
  if (/\b(estou|estás|está|estamos|estão|estava|estavam)\s+a\s+\p{L}+r\b/u.test(lo))
    notes.push(es ? ["«Estar a» + infinitivo", "Forma de Portugal para la acción en curso (<i>estou a comer</i>). En Brasil: estar + gerundio (<i>estou comendo</i>), como en español (<i>estoy comiendo</i>)."]
      : ["«Estar a» + infinitive", "Portugal's way to say -ing (<i>estou a comer</i> = I'm eating). Brazil uses estar + gerund (<i>estou comendo</i>)."]);
  else if (t.some((x) => /ndo$/.test(x.w) && x.cat === "verb"))
    notes.push(es ? ["Gerundio", "La forma en -ndo funciona como en español (<i>comendo</i> = comiendo). Con «estar» es típica de Brasil; en Portugal se prefiere «estar a» + infinitivo."]
      : ["Gerund", "The -ndo form is the English -ing (<i>comendo</i> = eating). With «estar» it is typical of Brazil; Portugal prefers «estar a» + infinitive."]);
  if (verbs.some((x) => x.lemma === "ir" && x.tid === "ind_pres") && t.some((x) => x.inf))
    notes.push(es ? ["Futuro con «ir»", "«Ir» + infinitivo es el futuro habitual, sin «a» (español: <i>voy a comer</i>; portugués: <i>vou comer</i>)."]
      : ["Future with «ir»", "«Ir» + infinitive is the everyday future (<i>vou comer</i> = I'm going to eat), with no 'a' in between."]);
  if (verbs.some((x) => x.lemma === "ter" && x.tid === "ind_pres") && /\b\p{L}+(ado|ido|to|so)\b/u.test(lo))
    notes.push(es ? ["«Ter» + participio", "¡Cuidado! <i>Tenho feito</i> no es «he hecho» sino «he estado haciendo / vengo haciendo» (algo repetido hasta ahora). Para «he hecho» el portugués usa el pretérito: <i>fiz</i>."]
      : ["«Ter» + participle", "Careful: <i>tenho feito</i> means 'I have been doing' (repeatedly, up to now), not 'I have done'. For that Portuguese uses the simple past: <i>fiz</i>."]);
  if (verbs.some((x) => x.tid === "sub_fut"))
    notes.push(es ? ["Futuro de subjuntivo", "El portugués aún usa el futuro de subjuntivo tras <i>se, quando, enquanto</i> (<i>quando eu puder</i>). En español va presente de subjuntivo (<i>cuando pueda</i>) o presente (<i>si puedo</i>)."]
      : ["Future subjunctive", "Portuguese still uses a future subjunctive after <i>se, quando, enquanto</i> (<i>quando eu puder</i> = when I can). English uses the simple present."]);
  if (verbs.some((x) => x.tid === "pers_inf"))
    notes.push(es ? ["Infinitivo personal", "El portugués conjuga el infinitivo para decir quién (<i>para eles saberem</i> = para que ellos sepan). No existe en español."]
      : ["Personal infinitive", "Portuguese can conjugate the infinitive to show who (<i>para eles saberem</i> = for them to know). Neither Spanish nor English has it."]);
  if (t.some((x, i) => x.cat === "art" && t[i + 1] && t[i + 1].cat === "poss"))
    notes.push(es ? ["Artículo + posesivo", "En portugués de Portugal (y a menudo en Brasil) el posesivo lleva artículo: <i>o meu livro</i> = mi libro."]
      : ["Article + possessive", "Portuguese often puts an article before possessives: <i>o meu livro</i> = my book."]);
  if (t.some((x) => x.cat === "neg") && t.some((x) => ["nada", "ninguém", "nunca"].includes(x.w.toLowerCase())) && /\bnão\b/.test(lo))
    notes.push(es ? ["Doble negación", "Como en español: <i>não vi nada</i> = no vi nada. En inglés solo una: I saw nothing."]
      : ["Double negative", "As in Spanish: <i>não vi nada</i> = I saw nothing (one negative in English)."]);
  if (verbs.some((x) => x.lemma === "ficar"))
    notes.push(es ? ["«Ficar»", "Verbo muy portugués: quedarse (<i>fiquei em casa</i>), ponerse/volverse (<i>ficou triste</i>) o estar situado (<i>fica longe</i>)."]
      : ["«Ficar»", "A very Portuguese verb: to stay (<i>fiquei em casa</i>), to become (<i>ficou triste</i>), or to be located (<i>fica longe</i>)."]);
  if (verbs.some((x) => x.lemma === "ser") && verbs.some((x) => x.lemma === "estar"))
    notes.push(es ? ["Ser y estar", "Se reparten como en español: ser para lo que algo es, estar para estados."] : ["Ser and estar", "Both mean 'to be': ser for what something is, estar for states and conditions."]);
  return notes;
}

const CAT_COLOR = { verb: "#2e7d4f", noun: "#2b5fa8", adj: "#7a3fa0", adv: "#8a6d1f", contr: "#b5531c", art: "#666", pron: "#666", poss: "#666", prep: "#666", conj: "#666", neg: "#a33", name: "#2b5fa8" };

async function grammarBreakdown(ptText) {
  const words = ptText.match(/[\p{L}]+(?:-[\p{L}]+)*/gu) || [];
  if (!words.length || words.length > 40) return "";
  const t = [];
  for (let i = 0; i < words.length; i++)
    t.push(await analyzeWord(words[i], (words[i - 1] || "").toLowerCase(), (words[i + 1] || "").toLowerCase(), t[i - 1]?.cat));
  const es = ES();
  const cols = t.map((x) => `<div class="gw" style="--c:${CAT_COLOR[x.cat] || "#999"}">
      <div class="gw-w">${x.cat && x.cat !== "contr" && !GW[x.w.toLowerCase()] ? link(x.lemma || x.w).replace(/>[^<]*</, `>${esc(x.w)}<`) : esc(x.w)}</div>
      <div class="gw-t">${esc(x.tag || "")}</div>
      <div class="gw-m">${x.es ? `<span data-gl="es">🇪🇸 ${esc(x.es)}</span>` : ""}${x.en ? `<span data-gl="en">🇬🇧 ${esc(x.en)}</span>` : ""}</div></div>`).join("");
  const notes = grammarNotes(t, ptText);
  return `<div class="grammar"><p class="pos" style="margin-top:18px">${es ? "Gramática, palabra por palabra" : "Grammar, word by word"}</p>
    <div class="gwrow">${cols}</div>
    ${notes.length ? `<div class="gnotes">${notes.map(([h, b]) => `<div class="gnote"><b>${esc(h)}</b><div>${b}</div></div>`).join("")}</div>` : ""}</div>`;
}
