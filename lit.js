// "In literature": real sentences from classic Portuguese books for the word on the page
// (data/lit, built by tools/build_literature.js), each translated on the device straight into
// English or Spanish. Loaded before app.js; uses its helpers only at run time.

const LT = {
  en: { title: "In literature", usedIn: "Used in", times: (n) => (n === 1 ? "once" : `${n}×`) },
  es: { title: "En la literatura", usedIn: "Aparece en", times: (n) => (n === 1 ? "1 vez" : `${n} veces`) },
};
const LTx = (k, ...a) => { const v = LT[LANG][k] ?? LT.en[k]; return typeof v === "function" ? v(...a) : v; };
let litBooks = null;

function litPlaceholder(word) {
  return `<div id="lit" data-w="${esc(word)}"></div>`;
}

async function fillLiterature() {
  const box = document.getElementById("lit");
  if (!box || !box.dataset.w) return;
  const word = box.dataset.w;
  box.removeAttribute("data-w");
  litBooks ||= await fetch(`data/lit/books.json?v=${DATA_V}`).then((r) => r.json()).catch(() => ({}));
  const shard = await fetch(`data/lit/${key(word)}.json?v=${DATA_V}`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const L = shard[word];
  if (!L || !box.isConnected) return;
  const mark = (sen, form) => {
    const i = sen.indexOf(form);
    return i < 0 ? esc(sen) : `${esc(sen.slice(0, i))}<mark>${esc(form)}</mark>${esc(sen.slice(i + form.length))}`;
  };
  const counts = Object.entries(L.c).sort((a, b) => b[1] - a[1])
    .map(([b, n]) => `<i>${esc(litBooks[b]?.title || b)}</i> (${esc(LTx("times", n))})`).join(" · ");
  box.innerHTML = `<div class="card lit">
    <p class="pos">📚 ${esc(LTx("title"))}</p>
    ${L.x.map(([sen, b, form], i) => {
      const bk = litBooks[b] || {};
      return `${i === 1 ? `<details class="more"><summary>${LANG === "es" ? `${L.x.length - 1} más` : `${L.x.length - 1} more`}</summary>` : ""}<figure class="litq">
        <blockquote lang="pt" data-gl="pt">${mark(sen, form)}</blockquote>
        <div class="autotr sub" data-text="${esc(sen)}">…</div>
        <figcaption>— ${esc(bk.author || "")}, <a href="${esc(bk.url || "#")}" target="_blank" rel="noopener"><i>${esc(bk.title || b)}</i></a> (${esc(bk.year || "")})</figcaption>
      </figure>${i && i === L.x.length - 1 ? "</details>" : ""}`;
    }).join("")}
    <p class="sub litcount">${esc(LTx("usedIn"))}: ${counts}</p>
  </div>`;
}

// Os Lusíadas in two human translations, both long out of copyright, for the stanza a verse belongs to:
// Spanish by Luis Gómez de Tapia (1580), English by J. J. Aubertin (1878). Built by tools/build_lusiadas.py.
let lusIdx = null;
async function humanStanza(text) {
  const norm = fold(text).replace(/-/g, " ").match(/[a-z]+/g) || [];
  if (norm.length < 3 || norm.length > 80) return "";
  const get = (f) => fetch(`data/lusiadas/${f}.json?v=${DATA_V}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  lusIdx ||= await get("idx");
  const q = norm.join(" "), all = (lusIdx || []).filter(([, , t]) => (" " + t + " ").includes(" " + q + " "));
  if (all.length !== 1) return "";   // not the poem, or a phrase found in several stanzas
  const [c, n] = all[0], st = ((await get(c)) || {})[n], verse = (L) => L.map((l) => esc(l)).join("<br>");
  if (!st || !(st[1] || st[2])) return "";
  const es = LANG === "es", first = st[0].findIndex((l) => q.includes(fold(l).replace(/-/g, " ").match(/[a-z]+/g).join(" ")) || fold(l).replace(/-/g, " ").match(/[a-z]+/g).join(" ").includes(q));
  const box = (lang, L, who) => (L ? `<figure class="litq"><figcaption><b>${lang === "es" ? "🇪🇸 Español" : lang === "en" ? "🇬🇧 English" : "🇵🇹 Português"}</b> ${who}</figcaption><blockquote lang="${lang}">${verse(L)}</blockquote></figure>` : "");
  const pt = `<figure class="litq"><figcaption><b>🇵🇹 Português</b> Luís de Camões (1572)</figcaption><blockquote lang="pt">${st[0].map((l, i) => (i === first ? `<mark>${esc(l)}</mark>` : esc(l))).join("<br>")}</blockquote></figure>`;
  const T = [box("es", st[1], "Luis Gómez de Tapia (1580)"), box("en", st[2], "J. J. Aubertin (1878)")];
  return `<details class="card lit human" open><summary class="pos">📜 ${es ? `Os Lusíadas, canto ${c}, estrofa ${n}: traducida por personas` : `Os Lusíadas, canto ${c}, stanza ${n}: translated by people`}</summary>
    <div class="trio">${pt}${(es ? T : T.reverse()).join("")}</div>
    <p class="sub" style="font-size:13px">${es ? "Traducciones en verso, antiguas y libres: siguen el sentido de la estrofa, no palabra por palabra." : "Old, free translations in verse: they follow the sense of the stanza, not word by word."}</p></details>`;
}
