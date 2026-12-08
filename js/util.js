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
function cargar() { try { const d = JSON.parse(localStorage.getItem("gaby-lectura") || "null"); if (d) { d.h.forEach((x) => G.hechas.add(x)); Object.assign(G.sel, d.s); G.resp = d.r || []; (d.i || []).forEach((x) => G.insig.add(x)); (d.v || []).forEach((x) => G.vistas.add(x)); } } catch (e) {} }
G.listo = (id) => { if (!G.hechas.has(id)) G.sel.nuevo = id; G.hechas.add(id); guardar(); };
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
