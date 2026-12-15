// Ways to find a dictionary word for a form the dictionary does not list: Camões' and other old
// spellings (fermoso, baxa, visíbil, üa, d'alma), plurals and feminines (míseras -> mísero),
// superlatives and diminutives (famosíssimo -> famoso), and verbs with pronouns (perdê-la -> perder).
// Used by app.js and by tools/test_lusiadas.js. Returns candidates, most likely first.
(function (root) {
  "use strict";

  // old spelling -> modern spelling (each rule tried alone, then in pairs)
  const OLD = [
    [/ph/g, "f"], [/th/g, "t"], [/rh/g, "r"], [/y/g, "i"], [/ch(?=[rl])/g, "c"],
    [/([bcdfglmnpt])\1/g, "$1"], [/^h(?=[aeiouáéíóú])/, ""], [/^hum/, "um"],
    [/^fer/, "for"], [/^fre/, "fer"], [/^imi/, "ini"], [/ous/, "ois"], [/ou/, "oi"], [/oi/, "ou"],
    [/am$/, "ão"], [/ão$/, "am"], [/ões$/, "ãos"], [/z/g, "s"], [/s(?=[aeiou])/g, "z"], [/sc(?=[ei])/g, "c"],
    [/c(?=t)/g, ""], [/p(?=t)/g, ""], [/mpt/g, "nt"], [/^des/, "dis"],
    [/e(?=[aeiou])/g, "i"], [/^a(?=l)/, ""], [/aes$/, "ais"], [/ae/g, "ai"],
    [/íbil$/, "ível"], [/íbeis$/, "íveis"], [/ábil$/, "ável"], [/ábeis$/, "áveis"],
    [/ax/g, "aix"], [/ex/g, "eix"], [/([aeo])x/g, "$1ix"], [/nac/g, "nasc"], [/^so(?=[bgjsv])/, "su"], [/^sost/, "sust"],
    [/ea$/, "eia"], [/eam$/, "eiam"], [/ea(?=[ms]?$)/, "eia"], [/ü/g, "u"], [/ü/g, "ũ"], [/üa/g, "uma"], [/ũa/g, "uma"],
    [/^ge(?=o)/, "joe"], [/^geo/, "joe"], [/ç/g, "ss"], [/ss/g, "ç"], [/u(?=e$)/, "ui"], [/ue$/, "ui"], [/^vod/, "bod"],
    [/^treiç/, "traiç"], [/^tred/, "trai"], [/^b(?=ív)/, "v"], [/ces$/, "zes"], [/^sometid/, "submetid"],
    [/prè/g, "pre"], [/è/g, "é"], [/crêm$/, "creem"], [/^desque$/, "desde que"],
    // spelling before the 1911 reform (Eça, Camilo, Garrett): sahir, solemne, comtigo, egual, incontrar
    [/([aeiou])h(?=[aeiou])/g, "$1"], [/mn/g, "n"], [/^sanct/, "sant"], [/mt/g, "nt"], [/^eg(?=u)/, "ig"],
    [/^in(?=c)/, "en"], [/^inte/, "ente"], [/^in/, "en"], [/^desim/, "desem"], [/ch(?=[aouáóú])/g, "c"], [/ch(?=[eiéí])/g, "qu"],
    [/^s(?=[cpt])/, "es"], [/^sc(?=[ei])/, "c"], [/^si(?=q)/, "se"], [/^ex(?=p)/, "es"], [/iu$/, "io"], [/oa$/, "ua"], [/c(?=e)/, "ss"], [/c(?=i)/g, "s"], [/oes$/, "óis"], [/ae(?=s$)/, "ãe"],
  ];
  // all pre-1911 changes at once, for words with several (pallidissimo, sahiram, solemnidade)
  const REFORM = [[/ph/g, "f"], [/th/g, "t"], [/y/g, "i"], [/([bcdfglmnpt])\1/g, "$1"], [/([aeiou])h(?=[aeiou])/g, "$1"],
    [/mn/g, "n"], [/^sanct/, "sant"], [/mt/g, "nt"]];
  const reform = (w) => REFORM.reduce((x, [re, to]) => x.replace(re, to), w);

  // contractions with an apostrophe: d'alma -> alma, co'os -> os, c'um -> um, sobr'ela -> ela
  const APOS = /^(?:d|n|c|co|ca|cos|coas|s|sobr|entr|até|tod|est|ess|aquel|pel|pol|outr|ant||)['’](.+)$/i;
  const APOS_WORD = { "aopé": "ao pé", "porfim": "por fim", "comeffeito": "com efeito", "hãode": "hão de", "hasde": "hás de",
    "aomenos": "ao menos", "porcerto": "por certo", "detodo": "de todo", "elrei": "el-rei", "d'elrei": "el-rei", "vocemecê": "vossemecê", "co'os": "com os", "co'o": "com o", "co'a": "com a", "co'as": "com as", "c'um": "com um",
    "c'uma": "com uma", "c'os": "com os", "c'o": "com o", "c'a": "com a", "d'antes": "dantes", "d'outrem": "outrem" };

  // endings: inflected -> dictionary form
  const ENDINGS = [
    ["íssimamente", "amente"], ["íssimos", "o"], ["íssimas", "o"], ["íssimo", "o"], ["íssima", "o"],
    ["zinhos", ""], ["zinhas", ""], ["zinho", ""], ["zinha", ""],
    ["inhos", "o"], ["inhas", "a"], ["inho", "o"], ["inha", "a"],
    ["ões", "ão"], ["ães", "ão"], ["ãos", "ão"], ["ais", "al"], ["éis", "el"], ["eis", "el"], ["óis", "ol"], ["is", "il"],
    ["res", "r"], ["zes", "z"], ["ses", "s"], ["ns", "m"], ["as", "o"], ["os", "o"], ["a", "o"], ["es", "e"], ["s", ""],
  ];
  // verb endings -> infinitive, for verbs whose forms are not listed (aventajam -> aventajar)
  const VERB = [
    ["ávamos", "ar"], ["avam", "ar"], ["avas", "ar"], ["ava", "ar"], ["aram", "ar"], ["asse", "ar"], ["assem", "ar"],
    ["ando", "ar"], ["ado", "ar"], ["ada", "ar"], ["ados", "ar"], ["adas", "ar"], ["ou", "ar"], ["ei", "ar"],
    ["amos", "ar"], ["am", "ar"], ["as", "ar"], ["a", "ar"], ["em", "ar"], ["e", "ar"],
    ["endo", "er"], ["eram", "er"], ["esse", "er"], ["eu", "er"], ["em", "er"], ["e", "er"], ["es", "er"],
    ["indo", "ir"], ["iram", "ir"], ["isse", "ir"], ["iu", "ir"], ["ido", "ir"], ["ido", "er"], ["ida", "ir"], ["ida", "er"],
    ["iam", "er"], ["iam", "ir"], ["ia", "er"], ["ia", "ir"], ["em", "ir"], ["e", "ir"], ["es", "ir"], ["i", "ir"], ["i", "er"],
  ];
  // verb + pronoun: perdê-la -> perder, amá-lo -> amar, parti-lo -> partir, dar-te-ei -> darei
  const INF = { "ê": "er", "á": "ar", "í": "ir", "ô": "or", "é": "er", "ó": "or" };

  function oldSpellings(w) {
    const out = new Set();
    for (const [re, to] of OLD) { const v = w.replace(re, to); if (v !== w) out.add(v); }
    for (const v of [...out]) for (const [re, to] of OLD) { const v2 = v.replace(re, to); if (v2 !== v && v2 !== w) out.add(v2); }
    return [...out];
  }
  function stems(w) {
    const out = [];
    for (const [end, to] of ENDINGS) if (w.length > end.length + 2 && w.endsWith(end)) out.push(w.slice(0, -end.length) + to);
    return out;
  }

  let oldSet = new Set(); // candidates of the last call that are old spellings, not inflections
  function wordVariants(word) {
    const w = word.toLowerCase().replace(/’/g, "'");
    const out = [];
    oldSet = new Set();
    const add = (v) => { if (v && v !== w && !out.includes(v)) out.push(v); };
    const addOld = (v) => { add(v); if (v && v !== w) oldSet.add(v); };
    if (APOS_WORD[w]) add(APOS_WORD[w]);
    const cl = w.match(/^(lh|m|t|n|v)['’](o|a|os|as)$/); // lh'o -> lho, m'a -> ma
    if (cl) add(cl[1] + cl[2]);
    const r = reform(w);
    if (r !== w) addOld(r);
    const ap = w.match(APOS);
    if (ap) add(ap[1]);
    if (w.includes("-")) {
      const [base, ...rest] = w.split("-");
      if (INF[base.slice(-1)]) add(base.slice(0, -1) + INF[base.slice(-1)]);
      // old clitic spelling: vêl-a = vê-la -> ver, ouvil-o = ouvi-lo -> ouvir, salval-o = salvá-lo -> salvar
      if (/l$/.test(base) && /^(o|a|os|as)$/.test(rest[0])) {
        const b = base.slice(0, -1), last = b.slice(-1);
        if (INF[last]) add(b.slice(0, -1) + INF[last]); else if (/[aei]/.test(last)) add(b + "r");
      }
      if (rest.length === 2) add(base + rest[1]);          // mesoclisis: dar-te-ei -> darei
      add(base);
    }
    const bases = [w, ...out];
    for (const b of bases.slice()) stems(b).forEach(add);
    for (const b of bases.slice()) for (const [end, inf] of VERB)
      if (b.length > end.length + 2 && b.endsWith(end)) add(b.slice(0, -end.length) + inf);
    for (const b of out.slice()) oldSpellings(b).forEach(addOld);
    for (const v of oldSpellings(w)) { addOld(v); stems(v).forEach(addOld); }
    return out.filter((v) => v.length > 1);
  }

  // was this candidate (from the last wordVariants call) an old spelling? fermosa -> formosa: yes; casas -> casa: no
  const isOldSpelling = (v) => oldSet.has(v);
  root.wordVariants = wordVariants;
  root.isOldSpelling = isOldSpelling;
  if (typeof module !== "undefined") module.exports = { wordVariants, isOldSpelling };
})(typeof self !== "undefined" ? self : globalThis);
