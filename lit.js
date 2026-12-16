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
    ${L.x.map(([sen, b, form]) => {
      const bk = litBooks[b] || {};
      return `<figure class="litq">
        <blockquote lang="pt" data-gl="pt">${mark(sen, form)}</blockquote>
        <div class="autotr sub" data-text="${esc(sen)}">…</div>
        <figcaption>— ${esc(bk.author || "")}, <a href="${esc(bk.url || "#")}" target="_blank" rel="noopener"><i>${esc(bk.title || b)}</i></a> (${esc(bk.year || "")})</figcaption>
      </figure>`;
    }).join("")}
    <p class="sub litcount">${esc(LTx("usedIn"))}: ${counts}</p>
  </div>`;
}
