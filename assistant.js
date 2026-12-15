// "Ask Claude" panel: a chat about Portuguese and the site, and a form to suggest missing words.
// Talks to the PortugueseDict Worker (worker/), whose address is in <meta name="pd-api">.
// Loaded before app.js; uses its helpers (esc, LANG) only at run time.

const AT = {
  en: { open: "Ask Claude", chat: "Chat", suggest: "Suggest a word", close: "Close", send: "Send",
    hello: "Hi! Ask me about a Portuguese word, an expression, a verse of Os Lusíadas, or how to use the site.",
    placeholder: "Your question…", thinking: "Thinking…", offline: "The assistant is not connected yet.",
    limit: "You've reached today's limit of questions. Try again tomorrow.", error: "Something went wrong. Try again.",
    refused: "I can't help with that one.",
    word: "Word", kind: "What is it?", meaning: "Meaning or translation", example: "Example sentence (optional)",
    region: "Where is it used? (optional)", source: "Source: book, region, your own use… (optional)",
    kinds: { "missing-word": "A missing word", meaning: "A missing meaning", translation: "A better translation",
      region: "Where it's used", archaic: "It's archaic / old-fashioned", correction: "A mistake", other: "Other" },
    sendSuggestion: "Send suggestion", thanks: "Thank you! We'll review it and add it to PortugueseDict.",
    note: "Suggestions are reviewed before they're added." },
  es: { open: "Pregunta a Claude", chat: "Chat", suggest: "Sugerir palabra", close: "Cerrar", send: "Enviar",
    hello: "¡Hola! Pregúntame por una palabra en portugués, una expresión, un verso de Os Lusíadas o cómo usar la web.",
    placeholder: "Tu pregunta…", thinking: "Pensando…", offline: "El asistente todavía no está conectado.",
    limit: "Has llegado al límite de preguntas de hoy. Vuelve mañana.", error: "Algo salió mal. Inténtalo otra vez.",
    refused: "No puedo ayudar con eso.",
    word: "Palabra", kind: "¿Qué es?", meaning: "Significado o traducción", example: "Frase de ejemplo (opcional)",
    region: "¿Dónde se usa? (opcional)", source: "Fuente: libro, región, uso propio… (opcional)",
    kinds: { "missing-word": "Una palabra que falta", meaning: "Un significado que falta", translation: "Una traducción mejor",
      region: "Dónde se usa", archaic: "Es arcaica / anticuada", correction: "Un error", other: "Otro" },
    sendSuggestion: "Enviar sugerencia", thanks: "¡Gracias! La revisaremos y la añadiremos a PortugueseDict.",
    note: "Las sugerencias se revisan antes de añadirse." },
};
const A = (k) => AT[LANG][k] ?? AT.en[k];
const PD_API = (localStorage.getItem("pdApi") || document.querySelector('meta[name="pd-api"]')?.content || "").replace(/\/$/, "");
const chatLog = []; // [{role, content}], this visit only

function currentWord() {
  const m = location.hash.match(/^#\/(?:pt|conj)\/(.+)$/);
  return m ? decodeURIComponent(m[1]) : null;
}

function assistantHtml() {
  const kinds = Object.entries(A("kinds")).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("");
  return `<button type="button" id="asBtn" class="asbtn" aria-expanded="false">💬 ${esc(A("open"))}</button>
  <section id="asPanel" class="aspanel" hidden aria-label="${esc(A("open"))}">
    <div class="astabs" role="tablist">
      <button type="button" role="tab" data-tab="chat" aria-selected="true">${esc(A("chat"))}</button>
      <button type="button" role="tab" data-tab="suggest" aria-selected="false">${esc(A("suggest"))}</button>
      <button type="button" class="asclose" aria-label="${esc(A("close"))}">✕</button>
    </div>
    <div class="aspane" data-pane="chat">
      <div id="asLog" class="aslog" aria-live="polite"><div class="asmsg bot">${esc(PD_API ? A("hello") : A("offline"))}</div></div>
      <form id="asForm" class="asform"><textarea id="asIn" rows="2" maxlength="2000" placeholder="${esc(A("placeholder"))}" ${PD_API ? "" : "disabled"}></textarea>
        <button type="submit" ${PD_API ? "" : "disabled"}>${esc(A("send"))}</button></form>
    </div>
    <form class="aspane asform2" data-pane="suggest" id="sgForm" hidden>
      <label>${esc(A("word"))}<input name="word" required maxlength="80" spellcheck="false"></label>
      <label>${esc(A("kind"))}<select name="kind">${kinds}</select></label>
      <label>${esc(A("meaning"))}<textarea name="meaning" rows="2" maxlength="1000"></textarea></label>
      <label>${esc(A("example"))}<input name="example" maxlength="500"></label>
      <label>${esc(A("region"))}<input name="region" maxlength="80"></label>
      <label>${esc(A("source"))}<input name="source" maxlength="300"></label>
      <button type="submit" ${PD_API ? "" : "disabled"}>${esc(A("sendSuggestion"))}</button>
      <p class="sub" id="sgMsg">${esc(PD_API ? A("note") : A("offline"))}</p>
    </form>
  </section>`;
}

async function post(path, data) {
  const r = await fetch(PD_API + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  const j = await r.json().catch(() => ({}));
  if (r.status === 429) throw new Error("limit");
  if (!r.ok) throw new Error(j.error || "error");
  return j;
}

function addMsg(role, text) {
  const div = document.createElement("div");
  div.className = `asmsg ${role === "user" ? "me" : "bot"}`;
  div.textContent = text;
  $("#asLog").appendChild(div);
  $("#asLog").scrollTop = 1e9;
  return div;
}

function initAssistant() {
  if (!PD_API) return;   // not connected yet: no button
  const host = document.createElement("div");
  host.id = "assistant";
  host.innerHTML = assistantHtml();
  document.body.appendChild(host);
  const panel = $("#asPanel"), btn = $("#asBtn");
  const show = (on) => { panel.hidden = !on; btn.setAttribute("aria-expanded", on); if (on && PD_API) $("#asIn").focus(); };
  btn.onclick = () => show(panel.hidden);
  host.querySelector(".asclose").onclick = () => show(false);
  host.querySelectorAll("[role=tab]").forEach((t) => (t.onclick = () => {
    host.querySelectorAll("[role=tab]").forEach((x) => x.setAttribute("aria-selected", x === t));
    host.querySelectorAll(".aspane").forEach((p) => (p.hidden = p.dataset.pane !== t.dataset.tab));
    if (t.dataset.tab === "suggest" && currentWord() && !$("#sgForm").word.value) $("#sgForm").word.value = currentWord();
  }));

  $("#asIn").addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#asForm").requestSubmit(); } });
  $("#asForm").onsubmit = async (e) => {
    e.preventDefault();
    const text = $("#asIn").value.trim();
    if (!text) return;
    $("#asIn").value = "";
    addMsg("user", text);
    chatLog.push({ role: "user", content: text });
    const wait = addMsg("bot", A("thinking"));
    try {
      const { reply } = await post("/chat", { messages: chatLog, page: { word: currentWord(), lang: LANG } });
      wait.textContent = reply || A("refused");
      if (reply) chatLog.push({ role: "assistant", content: reply });
      else chatLog.pop();
    } catch (err) {
      wait.textContent = err.message === "limit" ? A("limit") : A("error");
      chatLog.pop();
    }
  };
  $("#sgForm").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, data = Object.fromEntries(new FormData(f));
    try {
      await post("/suggest", { ...data, lang: LANG });
      f.reset();
      $("#sgMsg").textContent = A("thanks");
    } catch (err) {
      $("#sgMsg").textContent = err.message === "limit" ? A("limit") : A("error");
    }
  };
}

// the language toggle redraws the panel in the new language (the chat so far is kept)
function relabelAssistant() {
  const old = document.getElementById("assistant");
  if (!old) return;
  const wasOpen = !$("#asPanel").hidden, log = $("#asLog").innerHTML;
  old.remove();
  initAssistant();
  if (chatLog.length) $("#asLog").innerHTML = log;
  if (wasOpen) $("#asBtn").click();
}
