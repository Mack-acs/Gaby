// Dragón de la playa: corredor infinito. Un toque salta; hay que esquivar cangrejos y juntar estrellas.
G.escenas.dragon = { titulo: "Dragón de la playa", montar(c) {
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Dragón de la playa</h2>' +
    '<p class="sub centro">Toca para saltar. Esquiva cangrejos y junta estrellas.</p>' +
    '<div class="lienzo" id="d-caja"><canvas id="d-cv" width="360" height="420"></canvas>' +
    '<div class="velo" id="d-velo"><div class="glifo grande">' + ic("dragon") + '</div><p id="d-msg">Toca para empezar</p><small id="d-rec"></small></div></div>' +
    '<div class="centro"><button class="btn sec" id="d-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const cv = $("#d-cv"), x = cv.getContext("2d"), W = 360, H = 420, SUELO = H - 78, caja = $("#d-caja"), velo = $("#d-velo");
  let est = "espera", d, obst, est2, vel, dist, puntos, tiempo, sig, raf, ultimo = 0, intentos = 0, mejor = G.sel.dragonMax || 0, fondo = [];
  for (let i = 0; i < 40; i++) fondo.push([azar(0, W), azar(0, SUELO - 90), azar(0.6, 1.8)]);
  $("#d-rec").textContent = mejor ? "Tu récord: " + mejor : "";

  function reiniciar() {
    d = { y: SUELO - 40, vy: 0, aire: false, a: 0 }; obst = []; est2 = []; vel = 230; dist = 0; puntos = 0; tiempo = 0; sig = 1.2;
  }
  function saltar() {
    if (est === "espera") { reiniciar(); est = "juega"; velo.hidden = true; ultimo = performance.now(); }
    if (est === "juega" && !d.aire) { d.vy = -560; d.aire = true; G.sfx.tap(); G.vibrar(8); }
  }
  caja.addEventListener("pointerdown", (e) => { e.preventDefault(); saltar(); });
  const tecla = (e) => { if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); saltar(); } };
  addEventListener("keydown", tecla);

  function acabar() {
    if (est !== "juega") return;
    est = "espera"; intentos++; G.sfx.error(); G.vibrar(40);
    const nuevo = puntos > mejor; if (nuevo) { mejor = puntos; G.sel.dragonMax = mejor; }
    if (puntos >= 100 || intentos >= 3) { G.listo("dragon"); $("#d-fin").hidden = false; }
    if (puntos >= 300) G.premio("dragon");
    G.guardar();
    $("#d-msg").textContent = puntos + " puntos" + (nuevo && puntos > 0 ? " · ¡récord!" : "") + ". Toca para reintentar";
    $("#d-rec").textContent = "Récord: " + mejor;
    setTimeout(() => { velo.hidden = false; }, 450);
  }

  function actualizar(dt) {
    tiempo += dt; vel = Math.min(230 + tiempo * 7, 430); dist += vel * dt;
    d.vy += 1800 * dt; d.y += d.vy * dt;
    if (d.y >= SUELO - 40) { d.y = SUELO - 40; d.vy = 0; d.aire = false; }
    d.a += dt * 12;
    sig -= dt;
    if (sig <= 0) {
      const tipo = Math.random();
      if (tipo < 0.7) { const g = Math.random() < 0.25 ? 2 : 1; for (let k = 0; k < g; k++) obst.push({ x: W + 20 + k * 38, w: 32, h: 26 }); }
      else est2.push({ x: W + 20, y: SUELO - azar(70, 130), r: 11, t: 0 });
      if (Math.random() < 0.35) est2.push({ x: W + 20 + azar(80, 150), y: SUELO - azar(60, 130), r: 11, t: 0 });
      sig = azar(0.95, 1.65) * (260 / vel) + 0.35;
    }
    obst.forEach((o) => (o.x -= vel * dt)); est2.forEach((s) => { s.x -= vel * dt; s.t += dt; });
    obst = obst.filter((o) => o.x > -50); est2 = est2.filter((s) => s.x > -30 && !s.c);
    // Colisiones con caja un poco más pequeña que el dibujo (más justo).
    const cx = 62, cy = d.y;
    obst.forEach((o) => { if (cx + 14 > o.x && cx - 14 < o.x + o.w && cy + 18 > SUELO - o.h) acabar(); });
    est2.forEach((s) => { if (Math.hypot(s.x - cx, s.y - cy) < s.r + 20) { s.c = true; puntos += 10; G.sfx.nota(Math.floor(puntos / 10)); G.chispasEn(cv, 3); } });
    puntos = Math.max(puntos, 0);
  }

  const estrella = (cx, cy, r, col) => {
    x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    x.closePath(); x.fillStyle = col; x.fill();
  };
  function dibujarDragon(px, py, a) {
    x.save(); x.translate(px, py);
    // cola
    x.strokeStyle = "#7a45e0"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-14, 6); x.quadraticCurveTo(-34, 8 + Math.sin(a) * 6, -44, -4 + Math.sin(a + 1) * 8); x.stroke();
    // ala
    x.fillStyle = "#d8c8ff"; x.beginPath(); x.moveTo(-6, -4); x.lineTo(-22, -26 + Math.sin(a) * 7); x.lineTo(-8, -18); x.lineTo(2, -32 + Math.sin(a) * 7); x.lineTo(8, -10); x.closePath(); x.fill();
    // cuerpo
    x.fillStyle = "#8b5cf6"; x.beginPath(); x.ellipse(0, 4, 24, 18, 0, 0, 7); x.fill();
    x.fillStyle = "#e4d2ff"; x.beginPath(); x.ellipse(4, 11, 15, 9, 0, 0, 7); x.fill();
    // patas
    x.fillStyle = "#6d3fd8"; const p = Math.sin(a) * 4; x.fillRect(-10 + p, 18, 8, 9); x.fillRect(6 - p, 18, 8, 9);
    // cabeza
    x.fillStyle = "#8b5cf6"; x.beginPath(); x.ellipse(20, -12, 17, 13, 0, 0, 7); x.fill();
    x.fillStyle = "#a77bff"; x.beginPath(); x.ellipse(30, -8, 9, 7, 0, 0, 7); x.fill();
    // cuernos
    x.fillStyle = "#ffe08a"; x.beginPath(); x.moveTo(10, -22); x.lineTo(8, -34); x.lineTo(17, -24); x.fill(); x.beginPath(); x.moveTo(20, -24); x.lineTo(21, -36); x.lineTo(27, -23); x.fill();
    // ojo y nariz
    x.fillStyle = "#1a0d3d"; x.beginPath(); x.arc(24, -14, 2.6, 0, 7); x.fill(); x.beginPath(); x.arc(35, -9, 1.2, 0, 7); x.fill();
    // moñito
    x.fillStyle = "#ff9ccf"; x.beginPath(); x.moveTo(8, -26); x.lineTo(-4, -34); x.lineTo(-4, -20); x.closePath(); x.fill(); x.beginPath(); x.moveTo(8, -26); x.lineTo(20, -34); x.lineTo(20, -20); x.closePath(); x.fill();
    x.fillStyle = "#e0479e"; x.beginPath(); x.arc(8, -26, 4, 0, 7); x.fill();
    x.restore();
  }
  function dibujarCangrejo(o) {
    const cx = o.x + o.w / 2, cy = SUELO - 12, p = Math.sin(dist / 14 + o.x) * 2;
    x.strokeStyle = "#ff7a6a"; x.lineWidth = 3; x.lineCap = "round";
    for (let i = -1; i <= 1; i += 2) for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(cx + i * 8, cy + 4); x.lineTo(cx + i * (16 + k * 2), cy + 10 + p * (k % 2 ? 1 : -1)); x.stroke(); }
    x.fillStyle = "#ff6a5a"; x.beginPath(); x.ellipse(cx, cy, 15, 10, 0, Math.PI, 0); x.fill(); x.fillRect(cx - 15, cy, 30, 4);
    x.beginPath(); x.arc(cx - 17, cy - 8 + p, 6, 0, 7); x.arc(cx + 17, cy - 8 - p, 6, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 5, cy - 8, 3, 0, 7); x.arc(cx + 5, cy - 8, 3, 0, 7); x.fill();
    x.fillStyle = "#1a0d3d"; x.beginPath(); x.arc(cx - 5, cy - 8, 1.4, 0, 7); x.arc(cx + 5, cy - 8, 1.4, 0, 7); x.fill();
  }
  function pintar() {
    const g = x.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, "#150a38"); g.addColorStop(0.6, "#4a2a8e"); g.addColorStop(1, "#b0509a");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    fondo.forEach((s) => { x.globalAlpha = 0.4 + 0.4 * Math.sin(tiempo * 2 + s[0]); x.fillStyle = "#fff"; x.fillRect((s[0] - dist * 0.02 * s[2] + W * 4) % W, s[1], s[2], s[2]); }); x.globalAlpha = 1;
    x.fillStyle = "#fff3c9"; x.beginPath(); x.arc(290, 70, 22, 0, 7); x.fill();
    // mar
    x.fillStyle = "#2a4fb0"; x.fillRect(0, SUELO - 46, W, 30);
    x.strokeStyle = "#ffffff55"; x.lineWidth = 2; for (let i = 0; i < 6; i++) { const ox = ((i * 80 - dist * 0.25) % (W + 80) + W + 80) % (W + 80) - 40; x.beginPath(); x.moveTo(ox, SUELO - 32 + (i % 2) * 8); x.quadraticCurveTo(ox + 16, SUELO - 40 + (i % 2) * 8, ox + 32, SUELO - 32 + (i % 2) * 8); x.stroke(); }
    // arena
    x.fillStyle = "#e8c996"; x.fillRect(0, SUELO - 16, W, H - SUELO + 16);
    x.fillStyle = "#d4af7a"; for (let i = 0; i < 12; i++) { const ox = ((i * 40 - dist) % (W + 40) + W + 40) % (W + 40); x.fillRect(ox, SUELO + 10 + (i % 3) * 14, 12, 3); }
    if (d) {
      est2.forEach((s) => estrella(s.x, s.y + Math.sin(s.t * 4) * 4, s.r, "#ffe08a"));
      obst.forEach(dibujarCangrejo);
      dibujarDragon(62, d.y, d.aire ? 0.5 : d.a);
    } else dibujarDragon(62, SUELO - 40, tiempo * 3);
    x.fillStyle = "#fff"; x.font = "700 18px Nunito, sans-serif"; x.textAlign = "left"; x.fillText("Puntos: " + puntos, 12, 26);
    x.textAlign = "right"; x.fillText("Récord: " + mejor, W - 12, 26);
  }
  function bucle(t) {
    const dt = Math.min((t - ultimo) / 1000 || 0, 0.033); ultimo = t;
    if (est === "juega") actualizar(dt); else tiempo += dt;
    pintar(); raf = requestAnimationFrame(bucle);
  }
  reiniciar(); d = null; raf = requestAnimationFrame(bucle);
  $("#d-fin").addEventListener("click", () => G.ir("mapa"));
  return () => { cancelAnimationFrame(raf); removeEventListener("keydown", tecla); };
} };
