// Utilidades compartidas: DOM, sonido, partículas, avisos, navegación.
const G = { escenas: {}, hechas: new Set(), sel: {}, resp: [], insig: new Set(), vistas: new Set(), actual: null, limpiar: null, sonido: false, token: 0 };
const $ = (s, r = document) => r.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const azar = (a, b) => a + Math.random() * (b - a);
const ic = (n, c = "") => '<span class="ic ' + c + '">' + ICONOS[n] + "</span>";
const baraja = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- Progreso guardado (si el navegador no deja, todo sigue funcionando) ----
function guardar() { try { localStorage.setItem("gaby-lectura", JSON.stringify({ h: [...G.hechas], s: G.sel, r: G.resp, i: [...G.insig], v: [...G.vistas] })); } catch (e) {} }
function cargar() { try { if (/[?&]nuevo\b/.test(location.search)) { localStorage.removeItem("gaby-lectura"); history.replaceState(null, "", location.pathname); } const d = JSON.parse(localStorage.getItem("gaby-lectura") || "null"); if (d) { d.h.forEach((x) => G.hechas.add(x)); Object.assign(G.sel, d.s); G.resp = d.r || []; (d.i || []).forEach((x) => G.insig.add(x)); (d.v || []).forEach((x) => G.vistas.add(x)); } } catch (e) {} }
// Marca una estación como terminada y entrega su carta del destino (dorada si se jugó muy bien).
G.listo = (id, ext = {}) => {
  const nueva = !G.hechas.has(id), dor = !!ext.dorada; G.sel.cartas = G.sel.cartas || {};
  const antes = G.sel.cartas[id] || 0, ahora = dor ? 2 : 1;
  if (ahora > antes) G.sel.cartas[id] = ahora;
  G.hechas.add(id); guardar();
  if (nueva) setTimeout(() => G.mostrarCarta(id), reducido ? 300 : 1700);
  else if (dor && antes === 1) G.aviso("Tu carta ahora es dorada");
};
// Cola de ventanas: la carta y el pergamino nunca aparecen una encima de la otra.
G._cola = (fn) => { if (document.querySelector(".modal-e, .modal-perg")) setTimeout(() => G._cola(fn), 500); else fn(); };
G.mostrarCarta = (id) => { G._cola(() => G._carta(id)); };
G._carta = (id) => {
  const d = typeof DESTINO !== "undefined" && DESTINO[id]; if (!d || document.querySelector(".modal-e")) return;
  const dor = (G.sel.cartas || {})[id] === 2, tema = TEMAS[d.t[dor ? 1 : 0]], tot = Object.keys(G.sel.cartas || {}).length;
  const mo = el("div", "modal-e", '<div class="modal-i carta-d' + (dor ? " dorada" : "") + '"><span class="kicker">' + (dor ? "Carta dorada" : "Carta del destino") + '</span><div class="glifo grande">' + ic(d.i) + "</div><h3>" + d.n + '</h3><span class="chip">Tema: ' + tema.n + "</span><p>" + d.p + "</p>" + (dor ? '<p class="extra-d">' + d.d + "</p>" : "") + "<small>Cartas juntadas: " + tot + " de " + Object.keys(DESTINO).length + " · toca para seguir</small></div>");
  mo.addEventListener("click", () => { mo.classList.add("sale"); setTimeout(() => mo.remove(), 350); }); document.body.appendChild(mo);
  G.sfx.magia(); G.lluvia(dor ? 36 : 18); G.vibrar(30);
};
// Muestra una imagen generada para que se pueda guardar en cualquier navegador (también dentro de WhatsApp o Instagram).
G.verImagen = (cv, nombre, titulo) => {
  let url; try { url = cv.toDataURL("image/png"); } catch (e) { G.aviso("No pude crear la imagen. Haz una captura de pantalla."); return; }
  const mo = el("div", "modal-img", '<div class="img-caja"><span class="kicker">' + (titulo || "Tu imagen") + '</span><img alt="' + (titulo || "Imagen") + '" src="' + url + '"><p class="sub peq">Mantén presionada la imagen y elige Guardar, o usa los botones.</p><div class="centro"><a class="btn" id="im-d" download="' + nombre + '" href="' + url + '">' + ic("download") + ' Descargar</a><button class="btn sec" id="im-c">' + ic("share") + ' Compartir</button><button class="btn sec" id="im-x">Cerrar</button></div></div>');
  mo.addEventListener("click", (e) => { if (e.target === mo || e.target.id === "im-x") mo.remove(); });
  document.body.appendChild(mo);
  $("#im-c", mo).addEventListener("click", () => cv.toBlob(async (b) => {
    if (!b) return G.aviso("Mantén presionada la imagen para guardarla.");
    const f = new File([b], nombre, { type: "image/png" });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (er) { if (er && er.name === "AbortError") return; }
    G.aviso("Mantén presionada la imagen para guardarla.");
  }));
};
G.guardar = guardar;
// Insignias: se ganan una sola vez y quedan en la colección.
G.premio = (id) => { if (G.insig.has(id) || !INSIGNIAS[id]) return; G.insig.add(id); guardar(); setTimeout(() => { G.aviso("Insignia nueva: " + INSIGNIAS[id].n); G.sfx.magia(); }, 600); };

// ---- Sonido (apagado hasta que ella lo active) ----
let _ac;
function tono(f, t = 0, d = 0.25, tipo = "sine", v = 0.07) {
  if (!G.sonido) return;
  try {
    _ac = _ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = _ac.createOscillator(), g = _ac.createGain(), s = _ac.currentTime + t;
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, s); g.gain.linearRampToValueAtTime(v, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    o.connect(g); g.connect(_ac.destination); o.start(s); o.stop(s + d + 0.05);
  } catch (e) {}
}
G.sfx = {
  tap: () => tono(660, 0, 0.12),
  ok: () => [523, 659, 784].forEach((f, i) => tono(f, i * 0.09, 0.3)),
  magia: () => [784, 988, 1175, 1568].forEach((f, i) => tono(f, i * 0.08, 0.5, "triangle")),
  error: () => tono(220, 0, 0.2, "sawtooth", 0.04),
  nota: (i) => tono([523, 587, 659, 784, 880, 988, 1047, 1175, 1319, 1568][i % 10], 0, 0.4, "triangle")
};
G.vibrar = (n = 15) => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };

// ---- Efectos ----
G.chispas = (x, y, n = 10) => {
  if (reducido) return;
  for (let i = 0; i < n; i++) {
    const s = el("span", "chispa", ICONOS.star), a = Math.random() * 6.283, d = azar(30, 90);
    s.style.cssText = "left:" + x + "px;top:" + y + "px;--dx:" + Math.cos(a) * d + "px;--dy:" + Math.sin(a) * d + "px;color:" + ["#ffe08a", "#ff9ccf", "#d8c8ff"][i % 3];
    s.addEventListener("animationend", () => s.remove());
    document.body.appendChild(s);
  }
};
G.chispasEn = (nodo, n = 10) => { const r = nodo.getBoundingClientRect(); G.chispas(r.left + r.width / 2, r.top + r.height / 2, n); };
G.lluvia = (n = 20) => {
  if (reducido) return;
  for (let i = 0; i < n; i++) {
    const s = el("span", "copo", ICONOS[["star", "snow", "sparkle"][i % 3]]);
    s.style.cssText = "left:" + azar(0, 100) + "%;--s:" + azar(12, 26) + "px;animation-duration:" + azar(4, 8) + "s;animation-delay:" + azar(0, 1.5) + "s;color:" + ["#fff", "#ffe08a", "#ff9ccf"][i % 3];
    s.addEventListener("animationend", () => s.remove());
    document.body.appendChild(s);
  }
};
let _av;
G.aviso = (t) => { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(_av); _av = setTimeout(() => a.classList.remove("on"), 2200); };

// ---- Navegación ----
G.ir = (id) => {
  const cont = $("#escena"), esc = G.escenas[id], mi = ++G.token;
  if (G.limpiar) { try { G.limpiar(); } catch (e) {} G.limpiar = null; }
  const entrar = () => {
    if (mi !== G.token) return;
    cont.innerHTML = ""; cont.classList.remove("saliendo"); scrollTo(0, 0);
    G.actual = id; $("#hud-titulo").textContent = esc.titulo || "";
    $("#atras").classList.toggle("oculto", id === "intro" || id === "mapa");
    G.limpiar = esc.montar(cont) || null;
  };
  if (G.actual === null) entrar(); else { cont.classList.add("saliendo"); setTimeout(entrar, reducido ? 0 : 220); }
};

// Pergamino: carta enrollada que se abre al terminar un juego con los mensajes que ganó (nada de mensajes durante el juego).
G.pergamino = (titulo, mensajes, cierre) => {
  if (!mensajes || !mensajes.length) { cierre && cierre(); return; }
  G._cola(() => G._perg(titulo, mensajes, cierre));
};
G._perg = (titulo, mensajes, cierre) => {
  const mo = el("div", "modal-perg", '<div class="perg"><div class="rollo arriba"></div><div class="hoja"><span class="kicker">' + (titulo || "Para ti") + '</span>' +
    mensajes.map((t) => '<p class="m-perg">' + t + "</p>").join('<span class="sep-perg">' + ICONOS.star + "</span>") +
    '<div class="sello-perg">' + ic("star") + '</div><div class="centro"><button class="btn" id="pg-ok">Guardar en el corazón de la noche</button></div></div><div class="rollo abajo"></div></div>');
  mo.querySelector("#pg-ok").addEventListener("click", () => { mo.classList.add("sale"); setTimeout(() => { mo.remove(); cierre && cierre(); }, 380); });
  document.body.appendChild(mo); G.sfx.magia(); G.lluvia(14); G.vibrar(25);
};
