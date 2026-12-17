// Saved words, flashcards and the word of the day. Everything stays on this device (localStorage): no account, no cost.
// Loaded before app.js; uses its helpers only at run time.
const ST = {
  en: { nav: "Study", save: "☆ Save", saved: "★ Saved", title: "My words", none: "You have no saved words yet. Press ☆ Save on any word's page, or start with these:", deck: "12 words that fool English speakers", add: "Add them",
    due: (n) => (n === 1 ? "1 word to review today" : `${n} words to review today`), start: "Review now", again: "Review anyway", done: "All done for today", next: (d) => `Next review: ${d}.`, show: "Show the answer", no: "✗ Not yet", yes: "✓ I knew it",
    dir: ["Portuguese → English", "English → Portuguese"], stop: "Stop", remove: "Remove", daily: "Word of the day", here: "Your words are kept only on this device and browser.", score: (a, b) => `You knew ${a} of ${b}.`, level: "Level", back: "See my words", today: "today", tomorrow: "tomorrow", days: (n) => `in ${n} days` },
  es: { nav: "Estudiar", save: "☆ Guardar", saved: "★ Guardada", title: "Mis palabras", none: "Todavía no tienes palabras guardadas. Pulsa ☆ Guardar en la página de cualquier palabra, o empieza con estas:", deck: "20 palabras que engañan a quien habla español", add: "Añadirlas",
    due: (n) => (n === 1 ? "1 palabra para repasar hoy" : `${n} palabras para repasar hoy`), start: "Repasar ahora", again: "Repasar de todos modos", done: "Por hoy has terminado", next: (d) => `Próximo repaso: ${d}.`, show: "Ver la respuesta", no: "✗ Todavía no", yes: "✓ La sabía",
    dir: ["Portugués → español", "Español → portugués"], stop: "Parar", remove: "Quitar", daily: "Palabra del día", here: "Tus palabras se guardan solo en este dispositivo y navegador.", score: (a, b) => `Sabías ${a} de ${b}.`, level: "Nivel", back: "Ver mis palabras", today: "hoy", tomorrow: "mañana", days: (n) => `en ${n} días` },
};
const STx = (k, ...a) => { const v = ST[LANG][k]; return typeof v === "function" ? v(...a) : v; };
const FRIENDS = { // false friends
  es: "polvo esquisito apelido vaso borracha oficina presunto rato embaraçado largo salsa copo cena escritório sobrenome taça ninho brincar acordar cola",
  en: "puxar pretender assistir livraria parente atualmente eventualmente constipado propina fábrica colégio lanche" };
const DAILY = ("saudade madrugada cafuné aconchego coruja mergulhar saudável tolo dono anjo osso praça solidão tubarão esquentar ajoelhar gorjeta disfarçar trevas bússola donzela xícara prédio sorriso " +
  "janela cadeira garfo faca colher geladeira cachorro borboleta joaninha golfinho ovelha raposa beija-flor passarinho chuva neblina orvalho relâmpago trovão maré areia ilha praia onda barco vela leme âncora marinheiro naufrágio " +
  "desabafar caprichar enxergar esquecer procurar tentar conseguir começar ganhar perder alcançar empurrar puxar espreitar sussurrar engatinhar cochilar espirrar bocejar tropeçar arrepiar namorar apaixonado carinho ternura ciúme inveja raiva medo coragem " +
  "fidalgo lusitano épico ninfa tormenta formoso ilustre valoroso peito façanha engenho canto lira remo padeiro sapateiro alfaiate pescador feiticeira lua estrela sombra vazio cheio devagar depressa ontem talvez lixo travesseiro lençol cobertor varanda quintal telhado parede chão degrau " +
  "abacaxi morango pêssego cenoura alface repolho alho cebola feijão farinha manteiga queijo leite suco sobremesa café padaria açougue farmácia loja troco barato caro").split(" ");
const DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35, 90];   // days until the next review, by level
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY); };
const readSaved = () => { try { return JSON.parse(localStorage.getItem("saved") || "[]"); } catch { return []; } };
function writeSaved(list) { try { localStorage.setItem("saved", JSON.stringify(list)); } catch { /* storage is off */ } studyLink(); }
const dueWords = () => readSaved().filter((x) => x.due <= today());
function studyLink() {
  const el = document.querySelector("#stLink"), n = dueWords().length;
  if (el) el.textContent = STx("nav") + (n ? ` (${n})` : "");
}
function saveButton(word) {
  const on = readSaved().some((x) => x.w === word);
  return `<button class="star" type="button" data-save="${esc(word)}" aria-pressed="${on}">${esc(STx(on ? "saved" : "save"))}</button>`;
}
function addWords(words) {
  const list = readSaved();
  for (const w of words) if (!list.some((x) => x.w === w)) list.push({ w, n: 0, due: today() });
  writeSaved(list);
  navigator.storage?.persist?.().catch?.(() => {});   // asks the browser not to clear them
}
document.addEventListener("click", (ev) => {
  const b = ev.target.closest("[data-save]");
  if (!b) return;
  const w = b.dataset.save, on = readSaved().some((x) => x.w === w);
  if (on) writeSaved(readSaved().filter((x) => x.w !== w)); else addWords([w]);
  document.querySelectorAll("[data-save]").forEach((x) => { if (x.dataset.save === w) { x.setAttribute("aria-pressed", !on); x.textContent = STx(on ? "save" : "saved"); } });
});
// the entry behind a saved word; a form (casas) gives its dictionary word
async function wordEntries(w) {
  const { entry, form } = await lookupPt(w);
  if (entry) return entry[1];
  const le = form && (await lookupPt(form[1][0][0])).entry;
  return le ? le[1] : [];
}
const plainWords = (ents) => { return mainWords(ents).map((r) => r[1].slice(0, 2).map((x) => x[0]).join(", ")).filter((t, i, a) => a.indexOf(t) === i).join("; "); };
const whenText = (d) => (d <= 0 ? STx("today") : d === 1 ? STx("tomorrow") : STx("days", d));

async function studyView() {
  const app = document.querySelector("#app"), list = readSaved(), due = dueWords();
  document.title = `${STx("title")} | PortugueseDict`;
  if (!list.length) {
    const deck = FRIENDS[LANG].split(" ");
    app.innerHTML = `<div class="card"><h1>${esc(STx("title"))}</h1><p>${esc(STx("none"))}</p>
      <p class="pos">${esc(STx("deck"))}</p><p class="trwords">${deck.map(link).join(" · ")}</p>
      <button class="fbtn go" id="stDeck" type="button">${esc(STx("add"))}</button></div>`;
    app.querySelector("#stDeck").onclick = () => { addWords(deck); studyView(); };
    return;
  }
  const soon = Math.min(...list.map((x) => x.due)) - today(), dir = localStorage.getItem("cardDir") === "1" ? 1 : 0;
  app.innerHTML = `<div class="card"><h1>${esc(STx("title"))}</h1>
    <p style="font-size:18px">${due.length ? esc(STx("due", due.length)) : `✓ ${esc(STx("done"))}. <span class="sub">${esc(STx("next", whenText(soon)))}</span>`}</p>
    <div class="glang" role="group">${[0, 1].map((i) => `<button type="button" data-dir="${i}" aria-pressed="${i === dir}">${esc(STx("dir")[i])}</button>`).join("")}</div>
    <p><button class="fbtn go" id="stGo" type="button">${esc(STx(due.length ? "start" : "again"))}</button></p></div>
    <div class="card"><ul class="swords">${[...list].reverse().map((x) => `<li>${link(x.w)}<span class="sub" data-mean="${esc(x.w)}"></span><small class="sub" style="flex:none">${esc(STx("level"))} ${x.n}</small><button type="button" data-del="${esc(x.w)}" aria-label="${esc(STx("remove"))}: ${esc(x.w)}">✕</button></li>`).join("")}</ul>
    <p class="note">${esc(STx("here"))}</p></div>`;
  app.querySelectorAll("[data-dir]").forEach((b) => (b.onclick = () => { localStorage.setItem("cardDir", b.dataset.dir); app.querySelectorAll("[data-dir]").forEach((x) => x.setAttribute("aria-pressed", x === b)); }));
  app.querySelectorAll("[data-del]").forEach((b) => (b.onclick = () => { writeSaved(readSaved().filter((x) => x.w !== b.dataset.del)); studyView(); }));
  app.querySelector("#stGo").onclick = () => review((due.length ? due : list).map((x) => x.w), !due.length);
  for (const el of app.querySelectorAll("[data-mean]")) wordEntries(el.dataset.mean).then((e) => (el.textContent = plainWords(e)));
}

// one round: a word you did not know comes back at the end of the round and goes down to level 0
async function review(words, extra) {
  const app = document.querySelector("#app"), queue = words.sort(() => Math.random() - 0.5).slice(0, 30), total = queue.length, missed = new Set();
  let left = total;
  const card = async () => {
    if (!queue.length) {
      app.innerHTML = `<div class="card fcard"><h1>${esc(STx("done"))} 🎉</h1><p>${esc(STx("score", total - missed.size, total))}</p><div class="fbtns"><button class="fbtn go" id="stBack" type="button">${esc(STx("back"))}</button></div></div>`;
      app.querySelector("#stBack").onclick = studyView;
      return;
    }
    const w = queue[0], ents = await wordEntries(w), rev = localStorage.getItem("cardDir") === "1", mean = plainWords(ents) || ents[0]?.s[0]?.d || ents[0]?.s[0]?.g || "";
    if (location.hash !== "#/study") return;
    const x = mainExample(ents);
    const pt = `<h1 class="word" lang="pt">${esc(w)}</h1><p><button class="say" type="button" data-say="pt-BR">🇧🇷 ▶</button> <button class="say" type="button" data-say="pt-PT">🇵🇹 ▶</button></p>`;
    app.innerHTML = `<div class="fbar"><i style="width:${Math.round((100 * (total - left)) / total)}%"></i></div><div class="card fcard">
      ${rev ? `<h1 class="word" lang="${LANG}">${esc(mean)}</h1>` : pt}
      <div id="stAns" hidden>${rev ? pt : heroLines(ents) || `<p style="font-size:20px">${esc(mean)}</p>`}${x ? `<div class="ex"><div class="pt">${esc(x[0])}</div>${LANG === "en" && x[1] ? `<div class="en">${esc(x[1])}</div>` : ""}</div>` : ""}</div>
      <div class="fbtns" id="stAsk"><button class="fbtn go" id="stShow" type="button">${esc(STx("show"))}</button></div>
      <div class="fbtns" id="stRate" hidden><button class="fbtn" data-k="0" type="button">${esc(STx("no"))}</button><button class="fbtn go" data-k="1" type="button">${esc(STx("yes"))}</button></div>
      <p style="margin-top:20px"><button class="say" id="stStop" type="button">${esc(STx("stop"))}</button></p></div>`;
    app.querySelectorAll("[data-say]").forEach((b) => (b.onclick = () => speak(w, b.dataset.say)));
    app.querySelector("#stStop").onclick = studyView;
    app.querySelector("#stShow").onclick = () => { app.querySelector("#stAns").hidden = false; app.querySelector("#stAsk").hidden = true; app.querySelector("#stRate").hidden = false; app.querySelector("[data-k='1']").focus(); };
    app.querySelectorAll("[data-k]").forEach((b) => (b.onclick = () => {
      const knew = b.dataset.k === "1", list = readSaved(), it = list.find((y) => y.w === w);
      queue.shift();
      if (!knew) { missed.add(w); queue.push(w); } else left--;
      if (it) {
        if (!knew) { it.n = 0; it.due = today(); }
        else if (missed.has(w)) { it.n = 1; it.due = today() + 1; }
        else if (!extra) { it.n = Math.min(it.n + 1, GAPS.length - 1); it.due = today() + GAPS[it.n]; }
        writeSaved(list);
      }
      card();
    }));
    app.querySelector("#stShow").focus();
  };
  card();
}

// the home page: the word of the day, and the words to review
async function drawDaily() {
  const box = document.querySelector("#daily");
  if (!box) return;
  const w = DAILY[today() % DAILY.length], ents = await wordEntries(w), n = dueWords().length;
  if (!box.isConnected || !ents.length) return;
  box.innerHTML = `${n ? `<div class="card"><p class="pos">${esc(STx("title"))}</p><p style="margin:4px 0 12px">${esc(STx("due", n))}</p><a class="fbtn go" style="display:inline-block" href="#/study">${esc(STx("start"))}</a></div>` : ""}
    <div class="card"><p class="pos">${esc(STx("daily"))}</p><div class="wtop"><h1 class="word"><a href="#/pt/${encodeURIComponent(w)}">${esc(w)}</a></h1>${saveButton(w)}</div>
    ${heroLines(ents)}${((x) => (x ? `<div class="ex"><div class="pt" data-gl="pt">${esc(x[0])}</div>${LANG === "en" && x[1] ? `<div class="en" data-gl="en">${esc(x[1])}</div>` : ""}</div>` : ""))(mainExample(ents))}
    <p><button class="say" type="button" onclick="speak('${esc(w).replace(/'/g, "\\'")}','pt-BR')">🇧🇷 ▶ ${esc(L("listen"))}</button> <button class="say" type="button" onclick="speak('${esc(w).replace(/'/g, "\\'")}','pt-PT')">🇵🇹 ▶ ${esc(L("listen"))}</button></p></div>`;
}
