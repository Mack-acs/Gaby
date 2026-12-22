// Capítulo secreto: unir una constelación en forma de moño, pedir un deseo y leer un mensaje final.
G.escenas.cielo = { titulo: "Una última cosa", montar(c) {
  const E = [[8, 14], [8, 54], [32, 38], [50, 34], [68, 38], [92, 54], [92, 14], [68, 30], [32, 30]];
  const RUTA = [0, 1, 2, 8, 3, 7, 6, 5, 4, 7];
  let paso = 0, relojes = [];
  const t = (f, ms) => { const q = setTimeout(f, ms); relojes.push(q); return q; };
  c.innerHTML =
    '<p class="kicker centro">Una última cosa</p><h2 class="centro">La constelación sin nombre</h2>' +
    '<p class="sub centro" id="ci-txt">' + CIELO.intro + "</p>" +
    '<div class="ci-cielo" id="ci-cielo"><svg viewBox="0 0 100 68" aria-hidden="true"><g id="ci-lin"></g></svg></div>' +
    '<div id="ci-deseo" hidden><div class="tarjeta"><span class="kicker">' + ic("star") + ' Estrella fugaz</span><p>' + CIELO.deseo + '</p>' +
    '<textarea id="ci-t" rows="3" maxlength="160" placeholder="Escribe tu deseo (o solo piénsalo)"></textarea>' +
    '<div class="centro"><button class="btn" id="ci-pedir">' + ic("sparkle") + ' Pedir mi deseo</button></div></div></div>' +
    '<div id="ci-fin" hidden><div class="tarjeta ci-carta">' + CIELO.respuesta.map((x, i) => '<p class="rev" style="--d:' + i * 1.3 + 's">' + x + "</p>").join("") + '</div>' +
    '<div class="tarjeta ci-carta" id="ci-cierre" hidden>' + CIELO.cierre.map((x, i) => '<p class="rev" style="--d:' + (0.4 + i * 1.5) + 's">' + x + "</p>").join("") + '</div>' +
    '<div class="centro"><button class="btn" id="ci-gd">' + ic("download") + ' Guardar mi constelación</button><button class="btn sec" id="ci-vm">' + ic("compass") + " Volver al mapa</button></div></div>";
  const cielo = $("#ci-cielo");
  const pos = (i) => ({ x: E[i][0], y: E[i][1] * 100 / 68 });
  const nodos = E.map((p, i) => { const b = el("button", "ci-est", ic("star")); b.style.left = p[0] + "%"; b.style.top = (p[1] / 68 * 100) + "%"; b.setAttribute("aria-label", "Estrella " + (i + 1)); b.addEventListener("click", () => tocar(i)); cielo.appendChild(b); return b; });
  function marcar() { nodos.forEach((n, i) => n.classList.toggle("sig", paso < RUTA.length && i === RUTA[paso])); }
  function linea(a, b) { const l = document.createElementNS("http://www.w3.org/2000/svg", "line"); l.setAttribute("x1", E[a][0]); l.setAttribute("y1", E[a][1]); l.setAttribute("x2", E[b][0]); l.setAttribute("y2", E[b][1]); l.setAttribute("class", "ci-l"); $("#ci-lin").appendChild(l); }
  function tocar(i) {
    if (paso >= RUTA.length || i !== RUTA[paso]) { G.sfx.tap(); return; }
    nodos[i].classList.add("on"); G.sfx.nota ? G.sfx.nota(paso % 4) : G.sfx.ok(); G.chispasEn(nodos[i], 8);
    if (paso > 0) linea(RUTA[paso - 1], i); paso++; marcar();
    if (paso === RUTA.length) { linea(8, 0); nodos[0].classList.add("on"); t(nombrar, 700); }
  }
  function nombrar() {
    cielo.classList.add("lista"); G.sfx.magia(); G.lluvia(30);
    $("#ci-txt").innerHTML = CIELO.nombrada + '<br><b class="ci-nom">Constelación de ' + NOMBRE + "</b>";
    t(() => { $("#ci-deseo").hidden = false; $("#ci-deseo").scrollIntoView({ behavior: "smooth", block: "center" }); fugaz(); }, 2400);
  }
  function fugaz() { const f = el("i", "ci-fugaz"); cielo.appendChild(f); G.sfx.magia(); t(() => f.remove(), 2200); }
  $("#ci-pedir").addEventListener("click", () => {
    deseo = $("#ci-t").value.trim(); $("#ci-deseo").hidden = true; $("#ci-fin").hidden = false; G.sfx.magia(); G.lluvia(40);
    t(() => { $("#ci-cierre").hidden = false; G.lluvia(30); }, CIELO.respuesta.length * 1300 + 1200);
    $("#ci-fin").scrollIntoView({ behavior: "smooth", block: "start" }); G.premio("cielo");
  });
  let deseo = "";
  $("#ci-vm").addEventListener("click", () => G.ir("mapa"));
  $("#ci-gd").addEventListener("click", () => {
    const W = 900, H = 1200, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#150a38"); g.addColorStop(0.6, "#3b1d7a"); g.addColorStop(1, "#7a3f9e"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 120; i++) { x.globalAlpha = 0.3 + rnd() * 0.6; x.fillStyle = "#fff"; x.beginPath(); x.arc(rnd() * W, rnd() * H, 1 + rnd() * 2.4, 0, 7); x.fill(); } x.globalAlpha = 1;
    x.strokeStyle = "#ffe08a"; x.lineWidth = 4; x.strokeRect(36, 36, W - 72, H - 72);
    x.textAlign = "center"; x.fillStyle = "#d8c8ff"; x.font = "700 30px Nunito, sans-serif"; x.fillText("CONSTELACIÓN DESCUBIERTA", W / 2, 140);
    const X = (v) => 110 + v * 6.8, Y = (v) => 330 + v * 6.8;
    x.strokeStyle = "#ffc4e8"; x.lineWidth = 4; x.beginPath(); RUTA.forEach((k, i) => { i ? x.lineTo(X(E[k][0]), Y(E[k][1])) : x.moveTo(X(E[k][0]), Y(E[k][1])); }); x.lineTo(X(E[8][0]), Y(E[8][1])); x.lineTo(X(E[0][0]), Y(E[0][1])); x.stroke();
    E.forEach((p) => { x.fillStyle = "#fff1b8"; x.shadowColor = "#ffe08a"; x.shadowBlur = 24; x.beginPath(); x.arc(X(p[0]), Y(p[1]), 12, 0, 7); x.fill(); }); x.shadowBlur = 0;
    x.fillStyle = "#ffe08a"; x.font = "600 120px Fredoka, sans-serif"; x.fillText(NOMBRE, W / 2, 880);
    x.fillStyle = "#fff"; x.font = "600 38px Fredoka, sans-serif"; x.fillText("Diciembre de 2026", W / 2, 960);
    x.fillStyle = "#ff9ccf"; x.font = "600 44px Fredoka, sans-serif"; x.fillText("Feliz Navidad", W / 2, 1100);
    G.verImagen(cv, "constelacion.png", "Tu constelación");
  });
  marcar();
  return () => { relojes.forEach(clearTimeout); };
} };
