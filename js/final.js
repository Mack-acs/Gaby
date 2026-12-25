// Final: resumen de su lectura, tres sobres con predicciones y botón para compartir.
G.escenas.final = { titulo: "Predicción", montar(c) {
  const lec = G.lectura(), T1 = TEMAS[lec.orden[0]], T2 = TEMAS[lec.orden[1]], cartas = G.sel.cartas || {};
  // Tres sobres: primero las cartas doradas (cumplido), luego las demás; el orden depende de lo que juntó.
  const pool = Object.keys(DESTINO).filter((id) => cartas[id]).map((id) => ({ n: DESTINO[id].n, v: cartas[id], txt: cartas[id] === 2 ? DESTINO[id].d : DESTINO[id].p, r: Math.random() }))
    .sort((a, b) => b.v - a.v || a.r - b.r);
  const elegidas = pool.slice(0, 3).map((x) => "<small>" + x.n + "</small>" + x.txt);
  while (elegidas.length < 3) elegidas.push(baraja(PRED)[0]);
  c.innerHTML = '<div id="f-main" class="f-pre">' +
    '<p class="kicker centro rev" style="--d:.1s">Predicción del universo</p><h1 class="centro rev titulo-f" id="f-h1" style="--d:.25s">2027 para ' + NOMBRE + "</h1>" +
    '<div class="tarjeta resumen rev" style="--d:.5s">' +
    '<p>' + ic("planet") + " Tu planeta: <b>" + (G.sel.planeta || "—") + "</b></p>" +
    '<p>' + ic("eye") + " Carta del presente: <b>" + (G.sel.carta || "—") + "</b></p>" +
    '<p>' + ic("paw") + " Tu perfil: <b>" + (G.sel.perfil || "—") + "</b></p>" +
    '<p>' + ic("cancer") + " Tu constelación: <b>Cáncer</b></p></div>" +
    '<div class="tarjeta lectura-f rev" style="--d:.8s"><span class="kicker">Con las cartas que juntaste</span><h2>' + T1.t + "</h2><p>" + T1.p + '</p><p class="toque">Y con un toque de ' + T2.n + ": " + T2.p + "</p>" +
    '<div class="mis-cartas">' + Object.keys(DESTINO).map((id, k) => '<span class="mc' + (cartas[id] === 2 ? " dor" : cartas[id] ? "" : " no") + '" style="--k:' + k + '" title="' + DESTINO[id].n + '">' + ic(DESTINO[id].i) + "</span>").join("") + '</div><p class="sub peq">' + Object.keys(cartas).length + " cartas, " + lec.doradas + " doradas</p></div>" +
    '<div class="cielo-nombre rev" style="--d:1.1s"><svg viewBox="0 0 300 130" aria-hidden="true"><text x="150" y="92" text-anchor="middle" class="nombre-s">' + NOMBRE + '</text></svg><i class="e1"></i><i class="e2"></i><i class="e3"></i><i class="e4"></i><i class="e5"></i></div>' +
    '<p class="sub centro rev" style="--d:1.4s" id="f-guia">Abre los tres sobres.</p><div class="sobres rev" style="--d:1.6s" id="sobres"></div>' +
    '<div id="f-cierre" hidden><div class="tarjeta carta-f"><span class="kicker">' + ic("carta") + ' Un recado aparte</span>' + CARTA_FINAL.map((t, i) => '<p class="rev" style="--d:' + (0.8 + i * 1.1) + 's">' + t + "</p>").join("") + '<p class="firma-c rev" style="--d:' + (0.8 + CARTA_FINAL.length * 1.1) + 's">Feliz Navidad, ' + NOMBRE + ".</p></div>" + (FIRMA ? '<p class="sub centro">' + FIRMA + "</p>" : "") +
    '<p class="sub centro">Cuéntame qué planeta te salió y si estás de acuerdo.</p>' +
    '<div class="centro"><button class="btn" id="f-cielo">' + ic("star") + ' Una última cosa</button></div><div class="centro"><button class="btn" id="f-comp">' + ic("share") + ' Compartir mi lectura</button><button class="btn sec" id="f-tj">' + ic("download") + ' Guardar mi tarjeta</button><button class="btn sec" id="f-vm">' + ic("compass") + ' Volver al mapa</button><button class="btn sec" id="f-rep">' + ic("sparkle") + " Ver la ceremonia otra vez</button></div></div></div>";
  // Aviso único al terminar: solo envía un texto fijo, nunca datos personales.
  function avisar() { try { if (localStorage.getItem("gaby-aviso")) return; localStorage.setItem("gaby-aviso", "1"); fetch("https://ntfy.sh/gaby-d156b69af22e53d8", { method: "POST", body: "Gaby terminó el regalo: abrió los tres sobres.", headers: { Title: "Regalo completado" }, keepalive: true }).catch(() => {}); } catch (e) {} }
  let abiertos = 0, raf = 0, parts = [], relojes = [], fxc = null, fg = null, intro = null;
  const t = (f, ms) => { const q = setTimeout(f, ms); relojes.push(q); return q; };
  // ---- Fuegos artificiales en un lienzo que no bloquea los toques ----
  const COLS = ["#ffe08a", "#ff9ccf", "#c9b2ff", "#7fd1ff", "#fff", "#ffb98a"];
  function asegurarFx() {
    if (fxc) return; fxc = document.createElement("canvas"); fxc.className = "f-fx"; fxc.width = innerWidth; fxc.height = innerHeight; document.body.appendChild(fxc); fg = fxc.getContext("2d");
    const ciclo = () => {
      fg.globalCompositeOperation = "destination-out"; fg.fillStyle = "rgba(0,0,0,.22)"; fg.fillRect(0, 0, fxc.width, fxc.height); fg.globalCompositeOperation = "lighter";
      parts.forEach((p) => { p.vy += 130 * 0.016; p.vx *= 0.985; p.vy *= 0.985; p.x += p.vx * 0.016; p.y += p.vy * 0.016; p.t -= 0.016; fg.globalAlpha = Math.max(0, Math.min(1, p.t / p.m)); fg.fillStyle = p.c; fg.beginPath(); fg.arc(p.x, p.y, p.r, 0, 7); fg.fill(); });
      fg.globalAlpha = 1; parts = parts.filter((p) => p.t > 0); raf = requestAnimationFrame(ciclo);
    }; raf = requestAnimationFrame(ciclo);
  }
  function fuego(x, y, col, tipo) {
    asegurarFx(); const n = tipo === "anillo" ? 44 : 70, c2 = col || COLS[Math.floor(Math.random() * COLS.length)], v0 = azar(120, 250);
    for (let i = 0; i < n; i++) {
      const a = tipo === "anillo" ? i / n * 6.2832 : Math.random() * 6.2832, v = tipo === "anillo" ? v0 : v0 * Math.random();
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: azar(1, 1.9), m: 1.6, c: Math.random() < 0.25 ? "#fff" : c2, r: azar(1.2, 2.6) });
    }
    tono(azar(300, 700), 0, 0.12, "triangle", 0.02);
  }
  function salvas(n, ms) { for (let i = 0; i < n; i++) t(() => fuego(azar(40, innerWidth - 40), azar(innerHeight * 0.1, innerHeight * 0.55), null, Math.random() < 0.4 ? "anillo" : ""), i * ms); }
  const fanfarria = () => [523, 659, 784, 1047, 1319].forEach((f, i) => tono(f, i * 0.13, 0.5, "triangle", 0.045));
  // ---- Ceremonia de apertura ----
  function ceremonia(fin) {
    asegurarFx();
    if (reducido) { fin(); return; }
    intro = el("div", "f-intro", '<div class="fi-c"><p class="fi-l" style="--d:.4s">Las cartas ya están sobre la mesa.</p><p class="fi-l" style="--d:2.2s">Las estrellas se pusieron de acuerdo.</p>' +
      '<p class="fi-l fi-p" style="--d:4.2s">Esta es la lectura de</p><h1 class="fi-n" style="--d:5.2s">' + NOMBRE + '</h1><p class="fi-l fi-f" style="--d:6.6s">Feliz Navidad</p>' +
      '<button class="btn fi-b" style="--d:8s" id="fi-ok">' + ic("sparkle") + ' Abrir mi predicción</button></div><button class="fi-skip" id="fi-skip">Saltar</button>');
    document.body.appendChild(intro); G.sfx.magia();
    t(() => salvas(3, 500), 1800); t(() => { salvas(4, 350); G.sfx.magia(); }, 4200); t(() => { fanfarria(); salvas(9, 240); G.lluvia(24); }, 5200);
    let cerrado = false;
    const cerrar = () => { if (cerrado) return; cerrado = true; if (intro) { intro.classList.add("sale"); const q = intro; setTimeout(() => q.remove(), 700); intro = null; } fin(); };
    $("#fi-ok", intro).addEventListener("click", () => { fanfarria(); salvas(8, 160); cerrar(); }); $("#fi-skip", intro).addEventListener("click", cerrar);
  }
  function revelar() { $("#f-main").classList.remove("f-pre"); G.sfx.magia(); G.lluvia(26); t(() => salvas(4, 300), 400); }
  function granFinal() {
    fanfarria(); salvas(14, 260); G.lluvia(60); t(() => G.lluvia(40), 1800);
    t(() => { const h = $("#f-h1"); if (h) h.classList.add("brilla"); }, 300);
  }
  ceremonia(revelar);
  $("#f-h1").addEventListener("click", (e) => { fuego(e.clientX, e.clientY, null, "anillo"); G.chispas(e.clientX, e.clientY, 16); });
  $("#f-rep").addEventListener("click", () => { window.scrollTo({ top: 0, behavior: "smooth" }); $("#f-main").classList.add("f-pre"); ceremonia(revelar); });
  elegidas.forEach((t, k) => {
    const s = el("button", "sobre", '<span class="solapa"></span><span class="papel"><i></i><span class="pt">' + t + '</span></span><span class="sello">' + ic("star") + "</span>");
    s.setAttribute("aria-label", "Sobre " + (k + 1));
    s.addEventListener("click", () => {
      if (s.classList.contains("abierto")) return; s.classList.add("abierto"); abiertos++; G.sfx.magia(); G.chispasEn(s, 12);
      { const b = s.getBoundingClientRect(); fuego(b.left + b.width / 2, b.top, null, "anillo"); }
      if (abiertos === 3) { avisar(); G.premio("completa"); $("#f-guia").hidden = true; $("#f-cierre").hidden = false; granFinal(); $("#f-cierre").scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
    $("#sobres").appendChild(s);
  });
  $("#f-vm").addEventListener("click", () => G.ir("mapa"));
  $("#f-cielo").addEventListener("click", () => G.ir("cielo"));
  // Tarjeta para guardar: una imagen con su planeta, su carta y su perfil.
  $("#f-tj").addEventListener("click", () => {
    const W = 900, H = 1200, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#150a38"); g.addColorStop(0.6, "#3b1d7a"); g.addColorStop(1, "#7a3f9e"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 110; i++) { x.globalAlpha = 0.3 + rnd() * 0.6; x.fillStyle = "#fff"; x.beginPath(); x.arc(rnd() * W, rnd() * H, 1 + rnd() * 2.4, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.strokeStyle = "#ffe08a"; x.lineWidth = 4; x.strokeRect(36, 36, W - 72, H - 72);
    x.textAlign = "center"; x.fillStyle = "#d8c8ff"; x.font = "700 30px Nunito, sans-serif"; x.fillText("LECTURA CÓSMICA DE NAVIDAD", W / 2, 150);
    x.fillStyle = "#ffe08a"; x.font = "italic 600 120px Fredoka, Georgia, serif"; x.fillText(NOMBRE, W / 2, 290);
    const fila = (t, v, y) => { x.fillStyle = "#d8c8ff"; x.font = "700 28px Nunito, sans-serif"; x.fillText(t, W / 2, y); x.fillStyle = "#fff"; x.font = "italic 600 54px Fredoka, Georgia, serif"; x.fillText(v, W / 2, y + 62); };
    fila("TU PLANETA", G.sel.planeta || "—", 450); fila("TU CARTA DEL PRESENTE", G.sel.carta || "—", 630); fila("TU PERFIL", G.sel.perfil || "—", 810); fila("TU AÑO", T1.t.replace("Un año de ", "Año de "), 990);
    x.fillStyle = "#ff9ccf"; x.font = "italic 600 44px Fredoka, Georgia, serif"; x.fillText("Feliz Navidad, " + NOMBRE, W / 2, 1120);
    G.verImagen(cv, "mi-lectura-cosmica.png", "Tu tarjeta");
  });
  $("#f-comp").addEventListener("click", async () => {
    const r = G.resp.map(([a, b]) => a + ": " + b).join("\n");
    const texto = "Mi lectura cósmica\nPlaneta: " + (G.sel.planeta || "-") + "\nCarta del presente: " + (G.sel.carta || "-") + "\nPerfil: " + (G.sel.perfil || "-") + (r ? "\n\n" + r : "");
    try { if (navigator.share) { await navigator.share({ text: texto }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(texto); G.aviso("Copiado. Pégalo en el chat."); } catch (e) { G.aviso("No pude copiarlo. Haz una captura."); }
  });
  return () => { cancelAnimationFrame(raf); relojes.forEach(clearTimeout); if (fxc) fxc.remove(); if (intro) intro.remove(); };
} };
