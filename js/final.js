// Final: resumen de su lectura, tres sobres con predicciones y botón para compartir.
G.escenas.final = { titulo: "Predicción", montar(c) {
  const lec = G.lectura(), T1 = TEMAS[lec.orden[0]], T2 = TEMAS[lec.orden[1]], cartas = G.sel.cartas || {};
  // Tres sobres: primero las cartas doradas (cumplido), luego las demás; el orden depende de lo que juntó.
  const pool = Object.keys(DESTINO).filter((id) => cartas[id]).map((id) => ({ n: DESTINO[id].n, v: cartas[id], txt: cartas[id] === 2 ? DESTINO[id].d : DESTINO[id].p, r: Math.random() }))
    .sort((a, b) => b.v - a.v || a.r - b.r);
  const elegidas = pool.slice(0, 3).map((x) => "<small>" + x.n + "</small>" + x.txt);
  while (elegidas.length < 3) elegidas.push(baraja(PRED)[0]);
  c.innerHTML =
    '<p class="kicker centro">Predicción del universo</p><h1 class="centro">2027 para ' + NOMBRE + "</h1>" +
    '<div class="tarjeta resumen">' +
    '<p>' + ic("planet") + " Tu planeta: <b>" + (G.sel.planeta || "—") + "</b></p>" +
    '<p>' + ic("eye") + " Carta del presente: <b>" + (G.sel.carta || "—") + "</b></p>" +
    '<p>' + ic("paw") + " Tu perfil: <b>" + (G.sel.perfil || "—") + "</b></p>" +
    '<p>' + ic("cancer") + " Tu constelación: <b>Cáncer</b></p></div>" +
    '<div class="tarjeta lectura-f"><span class="kicker">Con las cartas que juntaste</span><h2>' + T1.t + "</h2><p>" + T1.p + '</p><p class="toque">Y con un toque de ' + T2.n + ": " + T2.p + "</p>" +
    '<div class="mis-cartas">' + Object.keys(DESTINO).map((id) => '<span class="mc' + (cartas[id] === 2 ? " dor" : cartas[id] ? "" : " no") + '" title="' + DESTINO[id].n + '">' + ic(DESTINO[id].i) + "</span>").join("") + '</div><p class="sub peq">' + Object.keys(cartas).length + " cartas, " + lec.doradas + " doradas</p></div>" +
    '<div class="cielo-nombre"><svg viewBox="0 0 300 130" aria-hidden="true"><text x="150" y="92" text-anchor="middle" class="nombre-s">' + NOMBRE + '</text></svg><i class="e1"></i><i class="e2"></i><i class="e3"></i><i class="e4"></i><i class="e5"></i></div>' +
    '<p class="sub centro" id="f-guia">Abre los tres sobres.</p><div class="sobres" id="sobres"></div>' +
    '<div id="f-cierre" hidden><div class="tarjeta carta-f"><span class="kicker">' + ic("carta") + ' Un recado aparte</span>' + CARTA_FINAL.map((t) => "<p>" + t + "</p>").join("") + '<p class="firma-c">Feliz Navidad, ' + NOMBRE + ".</p></div>" + (FIRMA ? '<p class="sub centro">' + FIRMA + "</p>" : "") +
    '<p class="sub centro">Cuéntame qué planeta te salió y si estás de acuerdo.</p>' +
    '<div class="centro"><button class="btn" id="f-comp">' + ic("share") + ' Compartir mi lectura</button><button class="btn sec" id="f-tj">' + ic("download") + ' Guardar mi tarjeta</button><button class="btn sec" id="f-vm">' + ic("compass") + " Volver al mapa</button></div></div>";
  let abiertos = 0;
  elegidas.forEach((t, k) => {
    const s = el("button", "sobre", '<span class="solapa"></span><span class="papel"><i></i><span class="pt">' + t + '</span></span><span class="sello">' + ic("star") + "</span>");
    s.setAttribute("aria-label", "Sobre " + (k + 1));
    s.addEventListener("click", () => {
      if (s.classList.contains("abierto")) return; s.classList.add("abierto"); abiertos++; G.sfx.magia(); G.chispasEn(s, 12);
      if (abiertos === 3) { G.premio("completa"); $("#f-guia").hidden = true; $("#f-cierre").hidden = false; G.lluvia(40); $("#f-cierre").scrollIntoView({ behavior: "smooth", block: "center" }); }
    });
    $("#sobres").appendChild(s);
  });
  $("#f-vm").addEventListener("click", () => G.ir("mapa"));
  // Tarjeta para guardar: una imagen con su planeta, su carta y su perfil.
  $("#f-tj").addEventListener("click", () => {
    const W = 900, H = 1200, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#150a38"); g.addColorStop(0.6, "#3b1d7a"); g.addColorStop(1, "#7a3f9e"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 110; i++) { x.globalAlpha = 0.3 + rnd() * 0.6; x.fillStyle = "#fff"; x.beginPath(); x.arc(rnd() * W, rnd() * H, 1 + rnd() * 2.4, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.strokeStyle = "#ffe08a"; x.lineWidth = 4; x.strokeRect(36, 36, W - 72, H - 72);
    x.textAlign = "center"; x.fillStyle = "#d8c8ff"; x.font = "700 30px Nunito, sans-serif"; x.fillText("LECTURA CÓSMICA DE NAVIDAD", W / 2, 150);
    x.fillStyle = "#ffe08a"; x.font = "italic 600 120px Fraunces, Georgia, serif"; x.fillText(NOMBRE, W / 2, 290);
    const fila = (t, v, y) => { x.fillStyle = "#d8c8ff"; x.font = "700 28px Nunito, sans-serif"; x.fillText(t, W / 2, y); x.fillStyle = "#fff"; x.font = "italic 600 54px Fraunces, Georgia, serif"; x.fillText(v, W / 2, y + 62); };
    fila("TU PLANETA", G.sel.planeta || "—", 450); fila("TU CARTA DEL PRESENTE", G.sel.carta || "—", 630); fila("TU PERFIL", G.sel.perfil || "—", 810); fila("TU AÑO", T1.t.replace("Un año de ", "Año de "), 990);
    x.fillStyle = "#ff9ccf"; x.font = "italic 600 44px Fraunces, Georgia, serif"; x.fillText("Feliz Navidad, " + NOMBRE, W / 2, 1120);
    G.verImagen(cv, "mi-lectura-cosmica.png", "Tu tarjeta");
  });
  $("#f-comp").addEventListener("click", async () => {
    const r = G.resp.map(([a, b]) => a + ": " + b).join("\n");
    const texto = "Mi lectura cósmica\nPlaneta: " + (G.sel.planeta || "-") + "\nCarta del presente: " + (G.sel.carta || "-") + "\nPerfil: " + (G.sel.perfil || "-") + (r ? "\n\n" + r : "");
    try { if (navigator.share) { await navigator.share({ text: texto }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(texto); G.aviso("Copiado. Pégalo en el chat."); } catch (e) { G.aviso("No pude copiarlo. Haz una captura."); }
  });
} };
