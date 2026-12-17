const RT={en:{nav:"Reading",title:"Reading mode",sub:"Paste a stanza or a page. Tap any word to see what it means.",paste:"📋 Paste",sample:"Example: Lusíadas I, 1",clear:"✕ Clear",placeholder:"Paste Portuguese text here…",legendOld:"old spelling or archaic word",legendMiss:"not found",tapHint:"Tap a word.",verse:"This verse",stanza:"Translate this stanza",full:"Full entry →",conj:"Conjugation →",oldOf:a=>`old spelling; today written “${a}”`,formOf:"form of",notFound:"Not in the dictionary.",close:"Close",modern:"Read in modern Portuguese as:",archaicWord:"Archaic word."},es:{nav:"Lectura",title:"Modo lectura",sub:"Pega una estrofa o una página. Toca cualquier palabra para ver qué significa.",paste:"📋 Pegar",sample:"Ejemplo: Lusíadas I, 1",clear:"✕ Borrar",placeholder:"Pega aquí el texto en portugués…",legendOld:"grafía antigua o palabra arcaica",legendMiss:"no encontrada",tapHint:"Toca una palabra.",verse:"Este verso",stanza:"Traducir esta estrofa",full:"Entrada completa →",conj:"Conjugación →",oldOf:a=>`grafía antigua; hoy se escribe «${a}»`,formOf:"forma de",notFound:"No está en el diccionario.",close:"Cerrar",modern:"Leído en portugués moderno como:",archaicWord:"Palabra arcaica."}},R=(a,...r)=>{const e=RT[LANG][a]??RT.en[a];return typeof e=="function"?e(...r):e},SAMPLE=`As armas e os barões assinalados,
Que da ocidental praia Lusitana,
Por mares nunca de antes navegados,
Passaram ainda além da Taprobana,
Em perigos e guerras esforçados,
Mais do que prometia a força humana,
E entre gente remota edificaram
Novo Reino, que tanto sublimaram;

E também as memórias gloriosas
Daqueles Reis, que foram dilatando
A Fé, o Império, e as terras viciosas
De África e de Ásia andaram devastando;
E aqueles, que por obras valerosas
Se vão da lei da morte libertando;
Cantando espalharei por toda parte,
Se a tanto me ajudar o engenho e arte.`,WORD=/([\p{L}][\p{L}'’-]*[\p{L}]|[\p{L}])/u,resolved=new Map;async function resolveWord(a){const r=a.toLowerCase().replace("’","'");if(resolved.has(r))return resolved.get(r);let e=await lookupPt(r),o=null,s=ARCHAIC[r]||null;if(!e.entry&&!e.form){const l=await lookupOld(r);l&&(e=l,o=l.modern)}let t=null,c=e.entry?e.entry[1]:[];if(e.form){const l=new Set([e.entry&&e.entry[0]]),n=[],p=[...e.form[1]].sort((d,m)=>d[1].includes(":")-m[1].includes(":"));for(const[d,m]of p){if(l.has(d)||n.length>=2)continue;l.add(d);let u=await lookupPt(d);for(let f=0;f<3&&!u.entry&&u.form;f++)u=await lookupPt(u.form[1][0][0]);u.entry&&n.push({lemma:u.entry[0],code:m,entries:u.entry[1]})}n.length&&(t={lemma:n[0].lemma,entries:n[0].entries,groups:n,extra:c,old:o})}!t&&e.entry&&(t={lemma:e.entry[0],entries:c,groups:[],extra:[],old:o});const i=l=>(l.u||[]).some(n=>/archaic|obsolete|dated/.test(n))||/^(archaic|obsolete|dated)\b|spelling of|^variante|^forma antiga|^o mesmo que/i.test(l.g);return t&&(t.archaic=s||(t.entries.every(l=>l.s.length&&l.s.every(i))?t.lemma:null)),resolved.set(r,t),t}function readView(){const a=localStorage.getItem("readText")??SAMPLE;return`<div class="card">
    <h1 class="trtitle">${esc(R("title"))}</h1>
    <p class="sub">${esc(R("sub"))}</p>
    <textarea id="rdIn" class="rdin" rows="4" spellcheck="false" placeholder="${esc(R("placeholder"))}">${esc(a)}</textarea>
    <div class="trtools">
      <button type="button" class="say" id="rdPaste">${esc(R("paste"))}</button>
      <button type="button" class="say" id="rdSample">${esc(R("sample"))}</button>
      <button type="button" class="say" id="rdClear">${esc(R("clear"))}</button>
      <span class="rdlegend sub"><span class="rw old">abc</span> ${esc(R("legendOld"))} · <span class="rw miss">abc</span> ${esc(R("legendMiss"))}</span>
    </div>
  </div>
  <div class="rdgrid">
    <div class="card rdtext" id="rdText" lang="pt"></div>
    <aside class="card rdpanel" id="rdPanel" aria-live="polite"><p class="sub">${esc(R("tapHint"))}</p></aside>
  </div>`}function renderText(a){const r=a.replace(/\r/g,"").split(/\n\s*\n/).filter(e=>e.trim());$("#rdText").innerHTML=r.map((e,o)=>`<div class="stanza" data-s="${o}">
    ${e.split(`
`).map((s,t)=>`<div class="verse" data-l="${t}">${s.split(WORD).map((c,i)=>i%2?`<button type="button" class="rw" data-w="${esc(c)}">${esc(c)}</button>`:esc(c)).join("")}</div>`).join("")}
    <button type="button" class="say rdstanza" data-s="${o}">⇄ ${esc(R("stanza"))}</button>
    <div class="rdtr sub" hidden></div>
  </div>`).join(""),markWords()}async function markWords(){const a=[...document.querySelectorAll("#rdText .rw")],r=new Set;for(const e of a){const o=e.dataset.w.toLowerCase();if(r.has(o))continue;r.add(o);const s=await resolveWord(o);if(!$("#rdText"))return;const t=s?s.old||s.archaic?"old":"":"miss";t&&document.querySelectorAll("#rdText .rw").forEach(c=>{c.dataset.w.toLowerCase()===o&&c.classList.add(t)})}}async function showWord(a){document.querySelectorAll("#rdText .rw.on").forEach(l=>l.classList.remove("on")),a.classList.add("on");const r=$("#rdPanel");r.classList.add("open");const e=a.dataset.w,o=a.closest(".verse").textContent.trim(),s=await resolveWord(e);let t=`<button type="button" class="rdclose" aria-label="${esc(R("close"))}">✕</button>
    <div class="rdword">${esc(e)} <button class="say" onclick="speak('${esc(e).replace(/'/g,"\\'")}','pt-PT')">▶</button> ${saveButton(e)}</div>`;if(!s)t+=`<p class="sub">${esc(R("notFound"))}</p>`;else{if(s.old)t+=`<div class="archaic">⏳ ${esc(R("oldOf",s.old))}</div>`;else if(s.archaic){const n=archaicInfo(s.entries),p=ARCHAIC[e.toLowerCase()]||n&&n.modern;t+=`<div class="archaic">⏳ ${esc(R("archaicWord"))}${p?` ${esc(L("todaySay"))} ${link(p)}`:""}</div>`}const l=n=>{const p=n.s.slice(0,4).map(d=>({...d,x:[],syn:[]}));return`<p class="pos">${esc(POS[LANG][n.pos]||n.pos)} · <b>${esc(n.head)}</b></p>
        ${n.see?`<div class="sub">≈ ${n.see.map(link).join(", ")}</div>`:""}
        <ol class="senses">${p.map(senseHtml).join("")}</ol>`};if(s.groups.length)for(const n of s.groups)t+=`<div class="notice">${esc(R("formOf"))} ${link(n.lemma)}: ${describeForm(n.code)}</div>`+n.entries.slice(0,2).map(l).join("");else t+=s.entries.slice(0,2).map(l).join("");t+=(s.extra||[]).slice(0,1).map(l).join(""),t+=`<p class="links"><a href="#/pt/${encodeURIComponent(s.lemma)}">${esc(R("full"))}</a>
      ${s.entries.some(n=>n.conj)?` · <a href="#/conj/${encodeURIComponent(s.lemma)}">${esc(R("conj"))}</a>`:""}</p>`}t+=`<div class="rdverse"><p class="pos">${esc(R("verse"))}</p><div class="pt">${esc(o)}</div><div class="rdvtr">…</div></div>`,r.innerHTML=t,fillAutoTranslations();const c=await translate(o,"pt",LANG,!0),i=r.querySelector(".rdvtr");i&&r.contains(i)&&(i.innerHTML=c.type==="result"?`${esc(c.result)}${c.modern?`<div class="sub" style="font-size:13px">${esc(R("modern"))} ${esc(c.modern)}</div>`:""}`:"")}async function translateStanza(a){const r=a.closest(".stanza"),e=r.querySelector(".rdtr"),o=[...r.querySelectorAll(".verse")].map(t=>t.textContent.trim()).join(`
`);e.hidden=!1,e.textContent="…",a.disabled=!0;const s=await translate(o.replace(/\n/g," "),"pt",LANG,!0);e.textContent=s.type==="result"?s.result:"",a.disabled=!1}function bindReader(){const a=$("#rdIn");let r;renderText(a.value),a.addEventListener("input",()=>{clearTimeout(r),r=setTimeout(()=>{localStorage.setItem("readText",a.value),renderText(a.value)},400)});const e=o=>{a.value=o,localStorage.setItem("readText",o),renderText(o)};$("#rdSample").onclick=()=>e(SAMPLE),$("#rdClear").onclick=()=>{e(""),a.focus()},$("#rdPaste").onclick=async()=>{try{e(await navigator.clipboard.readText())}catch{a.focus()}},$("#rdText").addEventListener("click",o=>{const s=o.target.closest(".rw");if(s)return void showWord(s);const t=o.target.closest(".rdstanza");t&&translateStanza(t)}),$("#rdPanel").addEventListener("click",o=>{o.target.closest(".rdclose")&&($("#rdPanel").classList.remove("open"),document.querySelectorAll("#rdText .rw.on").forEach(s=>s.classList.remove("on")))})}function readRoute(){document.title=`${R("title")} | PortugueseDict`,$("#q").value="",$("#app").innerHTML=readView(),bindReader()}
