// Installing and using the app without a connection: registers sw.js and, when asked, saves the whole dictionary.
const OFFLINE_T = {
  en: { title: "Use it offline", text: (mb) => `Save all the words on this device (about ${mb} MB). The translator and the male voices are saved the first time you use them.`, save: "Save the dictionary", done: "✓ The dictionary is saved on this device.", fail: "Could not finish: check the connection and the free space, then try again.",
    ios: "On iPhone: Share → Add to Home Screen.", install: "Install the app" },
  es: { title: "Úsalo sin conexión", text: (mb) => `Guarda todas las palabras en este dispositivo (unos ${mb} MB). El traductor y las voces masculinas se guardan la primera vez que los usas.`, save: "Guardar el diccionario", done: "✓ El diccionario está guardado en este dispositivo.", fail: "No se pudo terminar: revisa la conexión y el espacio libre, y prueba otra vez.",
    ios: "En el iPhone: Compartir → Añadir a pantalla de inicio.", install: "Instalar la aplicación" },
};
let installEvent = null;
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); installEvent = e; drawOffline(); });
if ("serviceWorker" in navigator && (location.protocol === "https:" || /^(?:localhost|127\.)/.test(location.hostname))) navigator.serviceWorker.register("sw.js").catch(() => {});
async function drawOffline() {
  const box = document.querySelector("#offline");
  if (!box || !("caches" in window)) return;
  const t = OFFLINE_T[LANG], list = await fetch(`data/files.json?v=${DATA_V}`).then((r) => r.json()).catch(() => null);
  if (!list || !box.isConnected) return;
  const saved = localStorage.getItem("offlineData") === DATA_V;
  box.innerHTML = `<div class="card"><p class="pos">${esc(t.title)}</p><p class="sub">${esc(saved ? t.done : t.text(list.mb))}</p>
    <p>${saved ? "" : `<button class="say" id="offSave" type="button">⤓ ${esc(t.save)}</button>`} ${installEvent ? `<button class="say" id="offInstall" type="button">${esc(t.install)}</button>` : ""}</p>
    ${/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone ? `<p class="sub">${esc(t.ios)}</p>` : ""}</div>`;
  box.querySelector("#offInstall")?.addEventListener("click", () => { installEvent.prompt(); installEvent = null; });
  box.querySelector("#offSave")?.addEventListener("click", async (ev) => {
    const b = ev.target, todo = [...list.files]; let n = 0, bad = 0;
    b.disabled = true;
    navigator.storage?.persist?.();
    const store = await caches.open("pd-files");
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (todo.length && bad < 5) {
        const u = `data/${todo.pop()}?v=${DATA_V}`;
        try { if (!(await store.match(u))) { const r = await fetch(u); if (!r.ok) throw 0; if (!(await store.match(u))) await store.put(u, r); } n++; } catch { bad++; }
        b.textContent = `${Math.round((100 * n) / list.files.length)}%`;
      }
    }));
    if (bad) { b.disabled = false; b.textContent = t.fail; } else { localStorage.setItem("offlineData", DATA_V); drawOffline(); }
  });
}
if (document.querySelector("#offline")) drawOffline();
