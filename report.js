// "Report a mistake": a short form that puts together a report. Nothing is sent by itself and nothing costs anything:
// the person copies it, shares it (phone's share sheet) or opens it as a public issue on the project's GitHub page.
const REPO_URL = "https://github.com/GronkGeopolitics87/portuguesedict/issues/new";
const REPORT_T = {
  en: { open: "⚑ Report a mistake", title: "Report a mistake", page: "Page", kind: "What is wrong?", kinds: ["The translation is wrong", "A translation or word is missing", "The grammar is wrong", "The voice or the sound", "Something does not work", "Something else"],
    note: "What should it say? (optional)", copy: "Copy the report", copied: "✓ Copied: now send it to whoever runs the site", share: "Share…", gh: "Send on GitHub", close: "Close",
    how: "GitHub needs a free account and the report is public there, so leave out anything private. Without an account: copy or share it." },
  es: { open: "⚑ Avisar de un error", title: "Avisar de un error", page: "Página", kind: "¿Qué está mal?", kinds: ["La traducción está mal", "Falta una traducción o una palabra", "La gramática está mal", "La voz o el sonido", "Algo no funciona", "Otra cosa"],
    note: "¿Qué debería decir? (opcional)", copy: "Copiar el aviso", copied: "✓ Copiado: ahora envíaselo a quien lleva el sitio", share: "Compartir…", gh: "Enviar por GitHub", close: "Cerrar",
    how: "GitHub pide una cuenta gratuita y el aviso es público allí, así que no pongas nada privado. Sin cuenta: cópialo o compártelo." },
};
const Rp = (k) => REPORT_T[LANG][k];
function reportText(box) {
  const tr = document.querySelector("#snOut, #trOut")?.textContent.trim() || "", word = decodeURIComponent(location.hash.split("/").slice(2).join("/") || "");
  return [`${Rp("page")}: ${location.origin}${location.pathname}${location.hash}`, word && `PT/ES/EN: ${word}`, tr && `→ ${tr}`, `${Rp("kind")} ${box.querySelector("select").value}`,
    box.querySelector("textarea").value.trim() && `${Rp("note")} ${box.querySelector("textarea").value.trim()}`, `(${LANG}, v${document.querySelector('meta[name="pd-version"]')?.content || ""})`].filter(Boolean).join("\n");
}
function openReport() {
  document.querySelector("#reportBox")?.remove();
  const d = document.createElement("dialog");
  d.id = "reportBox"; d.setAttribute("aria-labelledby", "rpTitle");
  d.innerHTML = `<form method="dialog"><h2 id="rpTitle">${esc(Rp("title"))}</h2>
    <label>${esc(Rp("kind"))}<select>${Rp("kinds").map((k) => `<option>${esc(k)}</option>`).join("")}</select></label>
    <label>${esc(Rp("note"))}<textarea rows="3"></textarea></label>
    <div class="rpbtns"><button type="button" class="say" data-do="copy">⧉ ${esc(Rp("copy"))}</button>${navigator.share ? `<button type="button" class="say" data-do="share">↗ ${esc(Rp("share"))}</button>` : ""}
      <button type="button" class="say" data-do="gh">${esc(Rp("gh"))}</button><button class="say" value="close">✕ ${esc(Rp("close"))}</button></div>
    <p class="sub" aria-live="polite" id="rpMsg">${esc(Rp("how"))}</p></form>`;
  document.body.append(d);
  d.addEventListener("click", async (ev) => {
    const act = ev.target.closest("[data-do]")?.dataset.do, text = reportText(d);
    if (act === "copy") { try { await navigator.clipboard.writeText(text); d.querySelector("#rpMsg").textContent = Rp("copied"); } catch { d.querySelector("#rpMsg").textContent = text; } }
    if (act === "share") navigator.share({ title: "PortugueseDict", text }).catch(() => {});
    if (act === "gh") window.open(`${REPO_URL}?title=${encodeURIComponent(d.querySelector("select").value + ": " + decodeURIComponent(location.hash.split("/").slice(2).join("/") || "").slice(0, 60))}&body=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
  d.addEventListener("close", () => d.remove());
  d.showModal();
}
document.querySelector("#report").addEventListener("click", openReport);
