// Portuguese spelling -> sounds (IPA), for Brazil (BR) and Portugal (PT). Written for this app.
// toIpa(word, region): pronunciation by rule, in the dictionary's style ("ˈka.zɐ" without the dots).
// toVoice(ipa, region): the dictionary's or our IPA -> the symbols the voices were trained on.
const V = "aeiouáéíóúâêôãõàüy", ACC = "áéíóúâêô", PLAIN = { á: "a", é: "e", í: "i", ó: "o", ú: "u", â: "a", ê: "e", ô: "o", ã: "a", õ: "o", à: "a", ü: "u", y: "i" };
const isV = (c) => !!c && V.includes(c);
// words said without stress, or against the rules
const FIXED = {
  BR: { o: "u", a: "a", os: "us", as: "as", e: "i", de: "d͡ʒi", do: "du", da: "da", dos: "dus", das: "das", em: "ẽj̃", no: "nu", na: "na", nos: "nus", nas: "nas", que: "ki", se: "si",
    me: "mi", te: "t͡ʃi", lhe: "ʎi", lhes: "ʎis", com: "kõ", por: "poʁ", para: "ˈpaɾa", ao: "aw", aos: "aws", "à": "a", "às": "as", um: "ũ", uma: "ˈũma", muito: "ˈmũj̃tu", muita: "ˈmũj̃tɐ", muitos: "ˈmũj̃tus", muitas: "ˈmũj̃tɐs", mas: "mas", ou: "ow" },
  PT: { o: "u", a: "ɐ", os: "uʃ", as: "ɐʃ", e: "i", de: "dɨ", do: "du", da: "dɐ", dos: "duʃ", das: "dɐʃ", em: "ɐ̃j̃", no: "nu", na: "nɐ", nos: "nuʃ", nas: "nɐʃ", que: "kɨ", se: "sɨ",
    me: "mɨ", te: "tɨ", lhe: "ʎɨ", lhes: "ʎɨʃ", com: "kõ", por: "puɾ", para: "ˈpɐɾɐ", ao: "aw", aos: "awʃ", "à": "a", "às": "aʃ", um: "ũ", uma: "ˈumɐ", muito: "ˈmũj̃tu", muita: "ˈmũj̃tɐ", muitos: "ˈmũj̃tuʃ", muitas: "ˈmũj̃tɐʃ", mas: "mɐʃ", ou: "o" },
};
// the vowel groups of a word: [{ at, len, glide: letter after the vowel, pre: "w" | "j" }]
function nuclei(w) {
  const out = [];
  for (let i = 0; i < w.length; i++) {
    if (!isV(w[i])) continue;
    if (/[uü]/.test(w[i]) && /[qg]/.test(w[i - 1] || "") && isV(w[i + 1]) && (w[i - 1] === "q" || /[eéêiíaáãâ]/.test(w[i + 1]))) continue;   // qu, gu
    const n = { at: i, len: 1, glide: "" }, two = w.slice(i, i + 2), next = w.slice(i + 2);
    if (/^(ão|ãe|õe|ãi)$/.test(two)) { n.len = 2; n.glide = two[1] === "o" ? "w" : "j"; }
    else if (/^([aeoáéóâêôu]i|[aeiáéêíâo]u)$/.test(two) && !/^nh|^[rlzmn](?![aeiouáéíóúâêôãõh])/.test(next)) { n.len = 2; n.glide = two[1] === "i" ? "j" : "w"; }
    else if (/^ui$/.test(two) && /^s?$/.test(next)) { n.len = 2; n.glide = "j"; }
    out.push(n); i += n.len - 1;
  }
  return out;
}
function stressOf(w, N) {
  let i = N.findIndex((n) => ACC.includes(w[n.at]) || (n.len === 2 && ACC.includes(w[n.at + 1])));
  if (i >= 0) return i;
  i = N.findIndex((n) => /[ãõ]/.test(w[n.at]));
  if (i >= 0 && !/^(zinh|zit)/.test(w.slice(N[i].at + N[i].len))) return i;
  const last = N[N.length - 1];
  return N.length > 1 && last.len === 1 && /(?:[aeo]s?|am|em|ens)$/.test(w) ? N.length - 2 : N.length - 1;
}
export function toIpa(word, region) {
  const w = word.toLowerCase().replace(/ph/g, "f").replace(/th/g, "t").replace(/([bdfglmnpt])\1/g, "$1").replace(/w/g, "v"), BR = region === "BR";
  if (FIXED[region][w]) return FIXED[region][w];
  const N = nuclei(w), st = stressOf(w, N), at = new Map(N.map((n, k) => [n.at, k]));
  const voiced = (c) => /[bdglmnrvzj]/.test(c || "");
  let out = "", i = 0;
  if (BR && /^des[^aeiouáéíóúâêôãõs]/.test(w) && st > 0) { out = "d͡ʒi"; i = 2; }
  const coda = (c) => (BR ? (voiced(c) ? "z" : "s") : voiced(c) ? "ʒ" : "ʃ");
  while (i < w.length) {
    const c = w[i], n = w[i + 1], p = w[i - 1];
    if (at.has(i)) {
      const k = at.get(i), x = N[k], str = k === st, end = i + x.len, b = PLAIN[c] || c, after = w[end], after2 = w[end + 1];
      const lastSyl = k === N.length - 1, finalV = lastSyl && /^s?$/.test(w.slice(end));
      const nasal = /[ãõ]/.test(c) || (/[mn]/.test(after || "") && x.len === 1 && !isV(after2) && !(after === "n" && after2 === "h"));
      // i, u before another vowel, after the stress: a glide (água, incêndio)
      if (!str && k > st && /[iu]/.test(b) && x.len === 1 && at.has(i + 1) && k > 0) { out += b === "i" ? "j" : "w"; i++; continue; }
      if (str && N.length > 0) out += "ˈ";
      if (nasal) {
        const open = end >= w.length - (/[mn]/.test(after || "") ? (w.endsWith("ns") ? 2 : 1) : 0);
        out += { a: "ɐ̃", e: "ẽ", i: "ĩ", o: "õ", u: "ũ" }[b];
        if (x.len === 2) out += x.glide === "w" ? "w̃" : "j̃";
        else if (open && b === "a" && after === "m") out += "w̃";
        else if (open && b === "e") { if (!BR) out = out.slice(0, -1 * "ẽ".length) + "ɐ̃"; out += "j̃"; }
        i = end + (x.len === 1 && /[mn]/.test(after || "") ? 1 : 0);
        continue;
      }
      let v = b;
      const beforeNasal = /[mn]/.test(after || "");
      if (str) {
        if (b === "a") v = beforeNasal && c !== "á" ? (BR ? "ɐ̃" : "ɐ") : "a";
        else if (b === "e") v = c === "é" ? "ɛ" : c === "ê" ? (x.len, "e") : x.len === 2 ? "e" : after === "l" || (after === "r" && after2 && !isV(after2)) || /^(?:ca|co|bre|ga|ro|ra|ta|rra|sse|ssem|ve|ste)s?$/.test(w.slice(end)) ? "ɛ" : "e";
        else if (b === "o") v = c === "ó" ? "ɔ" : c === "ô" ? "o" : x.len === 2 ? "o" : after === "l" || (after === "r" && after2 && !isV(after2)) || /^(?:sa|sta|te|de|da|ga|gia|je|ro|ra|la|pa|ca|que|bre|ve|va|sso|ssa|ja)s?$/.test(w.slice(end)) ? "ɔ" : "o";
      } else if (BR) {
        if (i === 0 && b === "e" && /^e[sx][^aeiouáéíóúâêôãõ]/.test(w)) v = "i";
        else if (after === "n" && after2 === "h") v = { a: "ɐ̃", o: "õ", i: "ĩ", u: "ũ", e: "ẽ" }[b];
        else if (finalV && x.len === 1) v = { a: "ɐ", e: "i", o: "u" }[b] || b;
      } else if (x.len === 1) {
        const closed = after === "l" && !isV(after2) && after2 !== "h";
        if (b === "a") v = closed ? "a" : "ɐ";
        else if (b === "e") v = closed ? "ɛ" : i === 0 ? "i" : isV(after) ? "j" : "ɨ";
        else if (b === "o") v = closed || i === 0 ? "ɔ" : "u";
      }
      if (str && BR && x.len === 1 && beforeNasal && c === b) v = { a: "ɐ̃", e: "ẽ", i: "ĩ", o: "õ", u: "ũ" }[b];
      if (!BR && b === "e" && x.len === 2 && x.glide === "j") v = "ɐ";
      out += v;
      if (x.len === 2) out += b === "o" && x.glide === "w" ? "w" : x.glide;
      if (str && BR && x.len === 1 && lastSyl && /[aeo]/.test(b) && /^[sz]$/.test(w.slice(end)) && N.length) out += "j";   // voz, talvez
      i = end;
      continue;
    }
    const front = /[eéêiíy]/.test(n || "");
    if (c === "c") { if (n === "h") { out += "ʃ"; i += 2; continue; } if (n === "c" && /[eéêií]/.test(w[i + 2] || "")) { out += "ks"; i += 2; continue; } if (n === "c") { out += "k"; i += 2; continue; } out += front ? "s" : "k"; }
    else if (c === "ç") out += "s";
    else if (c === "q" || c === "g") {
      if (/[uü]/.test(n || "") && isV(w[i + 2])) { out += c === "q" ? "k" : "ɡ"; if (n === "ü" || !/[eéêií]/.test(w[i + 2])) out += "w"; i += 2; continue; }
      out += c === "q" ? "k" : front ? "ʒ" : "ɡ";
    } else if (c === "l") { if (n === "h") { out += "ʎ"; i += 2; continue; } out += !isV(n) && BR ? "w" : "l"; }
    else if (c === "n") { if (n === "h") { out += "ɲ"; i += 2; continue; } out += "n"; }
    else if (c === "r") { if (n === "r") { out += "ʁ"; i += 2; continue; } out += i === 0 || /[nls]/.test(p) ? "ʁ" : isV(n) || !BR ? "ɾ" : "ʁ"; }
    else if (c === "s") {
      if (n === "s") { out += "s"; i += 2; continue; }
      if (n === "c" && /[eéêií]/.test(w[i + 2] || "")) { out += BR ? "s" : "ʃs"; i += 2; continue; }
      if (n === "ç") { out += BR ? "s" : "ʃs"; i += 2; continue; }
      out += isV(p) && isV(n) ? "z" : isV(n) ? "s" : coda(n);
    } else if (c === "z") out += isV(n) ? "z" : coda(n);
    else if (c === "x") out += i === 1 && w[0] === "e" ? (isV(n) ? "z" : coda(n)) : "ʃ";
    else if (c === "t" || c === "d") {
      const iSound = BR && (/[ií]/.test(n || "") || (n === "e" && /^es?$/.test(w.slice(i + 1)) && at.get(i + 1) !== st));
      out += iSound ? (c === "t" ? "t͡ʃ" : "d͡ʒ") : c;
    } else if (c === "j") out += "ʒ";
    else if (c === "k") out += "k";
    else if (/[bfmpv]/.test(c)) out += c;
    i++;
  }
  return out.normalize("NFD");
}
export function toVoice(ipa, region) {
  let s = ipa.normalize("NFD").split(/[,;|~]|\/\s/)[0].replace(/\[|\]|\/|\(|\)|‿|͡|̯|'|\s/g, "");   // "faˈla(ʁ)" keeps its r
  s = s.replace(/ʧ/g, "tʃ").replace(/ʤ/g, "dʒ").replace(/g/g, "ɡ").replace(/ɫ/g, "l").replace(/ð/g, "d").replace(/β/g, "b").replace(/ɣ/g, "ɡ").replace(/[ʀRχɦh]/g, "ʁ").replace(/r/g, "ɾ");
  const vow = "aɐeɛiɨɪoɔuʊ";
  if (region === "BR") s = s.replace(/ʁ(?=\.|$|[ˈˌ][^aɐeɛiɨɪoɔuʊ]|[bdfɡklmnpstvzʃʒ])/g, "ɾ").replace(/ʁ/g, "x");
  s = s.replace(/w̃/g, "ʊ̃").replace(/j̃/g, "ɪ̃");
  s = s.replace(new RegExp(`(?<=[${vow}]\\u0303?)w`, "g"), "ʊ").replace(new RegExp(`(?<=[${vow}]\\u0303?)j`, "g"), "ɪ");
  // a nasal vowel before a consonant closes on it: tempo, quando, cinco
  s = s.replace(/(̃)(\.?[ˈˌ]?)(?=[pb])/g, "$1m$2").replace(/(?<![ɪʊ])(̃)(\.?[ˈˌ]?)(?=[td])/g, "$1n$2").replace(/(?<![ɪʊ])(̃)(\.?[ˈˌ]?)(?=[kɡ])/g, "$1ŋ$2");
  // the stress mark goes right before its vowel
  s = s.replace(/\./g, "").replace(new RegExp(`([ˈˌ])([^${vow}ˈˌ]+)`, "g"), "$2$1");
  // Portugal's voice is clearer with its light stresses: "ˌuʃ", "ˌɐnimˈozu"
  if (region === "PT") s = s.replace(new RegExp(`^(?!.*[ˈˌ])([^${vow}]*)([${vow}])`), "$1ˌ$2").replace(new RegExp(`^([^${vow}ˈˌ]*)([${vow}])(?=[^ˈˌ]*[${vow}][^ˈˌ]*ˈ)`), "$1ˌ$2")
    .replace(new RegExp(`(?<=[^${vow}ˈ\u0303])j(?=[ɐuɨ])`, "g"), "i");
  // weak final vowels
  return s.replace(/(?<!ˈ)i(s?)$/, "ɪ$1").replace(/(?<!ˈ)u([sʃ]?)$/, "ʊ$1");
}
