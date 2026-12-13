// Dragón de la playa: plataformas de desplazamiento lateral. Cruza la playa, pisa a los cangrejos,
// golpea los bloques de estrella desde abajo y llega al faro. Hay punto de control a la mitad.
G.escenas.dragon = { titulo: "Dragón de la playa", montar(c) {
  const T = 30, VW = 360, VH = 360, FIL = 12, SUELO = 9, L = 150, RUN = 165, GRAV = 1700, SALTO = 590, META = 144 * T, CHECK = 86 * T;
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Dragón de la playa</h2>' +
    '<p class="sub centro">Cruza la playa hasta el faro. Pisa a los cangrejos y golpea los bloques desde abajo.</p>' +
    '<div class="lienzo cuad" id="j-caja"><canvas id="j-cv" width="' + VW + '" height="' + VH + '"></canvas>' +
    '<div class="hud-j"><span id="j-vidas"></span><span id="j-est"></span></div><div class="nota-j" id="j-nota"></div>' +
    '<div class="velo" id="j-velo"><div class="glifo grande">' + ic("dragon") + '</div><h3 id="j-tit">Llega al faro</h3><p id="j-msg">Corre, salta y no te caigas al mar.</p><small id="j-sub">Toca para empezar</small></div></div>' +
    '<div class="mando" id="j-mando"><div class="mando-l"><button class="mb" data-k="izq" aria-label="Izquierda">' + ic("izq") + '</button><button class="mb" data-k="der" aria-label="Derecha">' + ic("der") + '</button></div>' +
    '<button class="mb salto" data-k="salto" aria-label="Saltar">' + ic("arriba") + "</button></div>" +
    '<p class="sub centro peq">También funciona con las flechas del teclado y la barra espaciadora.</p>' +
    '<div class="centro"><button class="btn" id="j-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";

  const cv = $("#j-cv"), x = cv.getContext("2d"), velo = $("#j-velo");
  let m, msgs, crabs, estrellas, parts, bote, p, est = "espera", cam = 0, vidas, gameovers = 0, suave = false, check = false;
  let raf, ultimo = 0, acum = 0, tiempo = 0, buf = 0, coyote = 0, salto = false, relojes = [], recogidas = 0, bonus = 0, totalBloques = 0, vencidos = 0, muertes = 0;
  const HISTORIA_D = [
      "Hace mucho, en una playa donde el viento hablaba, vivía un faro que llevaba años apagado. Decían que solo se encendería cuando llegara alguien con la valentía de cruzar la arena, los cangrejos y las rocas sin perder las ganas de reírse en el camino.",
      "Esta noche llegaste tú. Saltaste, te caíste, te volviste a levantar, y cada vez que alguien miraba, estabas sonriendo. El faro lo vio desde lejos y se encendió antes de que tocaras la puerta, porque no hacía falta más pruebas.",
      "Dicen que desde entonces su luz es de un color raro, entre morado y rosa. Los pescadores del pueblo no saben por qué, pero el dragón de la playa sí: es el color de alguien que se atreve a cosas, que lo hace con estilo y que además es muy fácil de querer."
    ];
    const K = { izq: false, der: false }, mensajesD = [], EXTRA_D = ["Llegar al faro con esa calma es de admirarse. Y de aplaudirse.", "Eres de las personas que se caen, se ríen y vuelven a intentar. Eso se nota y se aprecia.", "Si el juego tuviera un premio a la más linda del faro, ya tendrías la corona."];
  const fondo = []; for (let i = 0; i < 50; i++) fondo.push([azar(0, VW), azar(0, 200), azar(0.6, 1.8)]);
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };

  // ---- Nivel ----
  function construir() {
    m = Array.from({ length: FIL }, () => new Array(L).fill(0)); msgs = {}; parts = []; bote = {};
    const suelo = (a, b) => { for (let i = a; i < b; i++) for (let y = SUELO; y < FIL; y++) m[y][i] = 1; };
    const plat = (a, b, y) => { for (let i = a; i < b; i++) m[y][i] = 3; };
    const roca = (i, h) => { for (let k = 1; k <= h; k++) m[SUELO - k][i] = 2; };
    const bloque = (i, y, txt) => { m[y][i] = 4; msgs[i + "," + y] = txt; };
    [[0, 22], [25, 43], [46, 59], [62, 81], [84, 97], [124, 150]].forEach(([a, b]) => suelo(a, b));
    plat(29, 33, 7); plat(60, 61, 8); plat(68, 75, 7);
    [[98, 100, 8], [102, 104, 8], [106, 108, 7], [110, 112, 6], [114, 116, 7], [118, 120, 8], [121, 123, 8]].forEach(([a, b, y]) => plat(a, b, y));
    roca(55, 1); roca(56, 2); roca(57, 2); roca(58, 1); roca(139, 1); roca(140, 2); roca(141, 1);
    bloque(6, 6, "Un dragón sin moñito es solo un lagarto con ambiciones.");
    bloque(38, 6, "Los mejores paisajes siempre están después del salto.");
    bloque(71, 4, "Dato: los cangrejos caminan de lado y aun así llegan antes que tú.");
    bloque(131, 6, "Ya casi. Y si te caes, el faro igual te espera.");
    totalBloques = 4;
    const cr = (a, b, fila, v) => ({ x: a * T, y: fila * T - 18, w: 26, h: 18, a: a * T, b: b * T - 26, d: Math.random() < 0.5 ? 1 : -1, v, vivo: true, aplast: 0 });
    crabs = [cr(10, 20, SUELO, 38), cr(30, 40, SUELO, 44), cr(48, 53, SUELO, 50), cr(65, 79, SUELO, 55), cr(69, 74, 7, 40),
      cr(88, 95, SUELO, 55), cr(126, 136, SUELO, 62), cr(130, 137, SUELO, 50)];
    estrellas = [];
    const e = (i, f) => estrellas.push({ x: i * T + T / 2, y: f * T + T / 2, c: false });
    [[8, 7], [9, 6], [10, 6], [11, 7], [30, 6], [31, 6], [51, 6], [53, 6], [60, 7], [60, 6], [70, 6], [72, 6], [77, 8], [78, 8],
      [90, 7], [91, 6], [92, 7], [98, 7], [102, 7], [106, 6], [110, 5], [114, 6], [118, 7], [121, 7], [130, 7], [132, 6], [134, 7]].forEach(([i, f]) => e(i, f));
  }
  const tile = (tx, ty) => (tx < 0 || tx >= L) ? 1 : (ty < 0 || ty >= FIL) ? 0 : m[ty][tx];

  function reaparecer(desdeCheck) {
    const px = desdeCheck && check ? CHECK : 2 * T;
    p = { x: px, y: SUELO * T - 27, w: 20, h: 26, vx: 0, vy: 0, suelo: false, cara: 1, inv: 1.2, a: 0 };
    cam = Math.max(0, Math.min(p.x - VW * 0.4, L * T - VW));
  }
  function nuevaPartida() {
    construir(); check = false; vidas = suave ? 5 : 3; recogidas = 0; bonus = 0; vencidos = 0; muertes = 0; reaparecer(false); pintarHud();
  }

  // ---- HUD y avisos ----
  function pintarHud() {
    const max = suave ? 5 : 3;
    $("#j-vidas").innerHTML = Array.from({ length: max }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("flame") + "</span>").join("");
    $("#j-est").innerHTML = ic("star") + " " + (recogidas + bonus) + " / " + (estrellas.length + totalBloques);
  }
  let tn;
  function nota(txt) { return; /* sin mensajes durante el juego */ }
  function _nota(txt) { const n = $("#j-nota"); n.textContent = txt; n.classList.add("on"); clearTimeout(tn); tn = setTimeout(() => n.classList.remove("on"), 3400); relojes.push(tn); }
  function chispa(px, py, col, n = 8) { for (let i = 0; i < n; i++) parts.push({ x: px, y: py, vx: azar(-90, 90), vy: azar(-170, -30), t: azar(0.4, 0.8), col }); }

  // ---- Controles ----
  function setKey(k, v) {
    if (k === "salto") { if (v && !salto) buf = 0.14; if (!v && salto && p && p.vy < -220) p.vy *= 0.5; salto = v; } else K[k] = v;
  }
  c.querySelectorAll(".mb").forEach((b) => {
    const k = b.dataset.k;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); b.classList.add("on"); setKey(k, true); });
    const suelta = () => { b.classList.remove("on"); setKey(k, false); };
    b.addEventListener("pointerup", suelta); b.addEventListener("pointercancel", suelta); b.addEventListener("lostpointercapture", suelta);
  });
  const MAPA = { ArrowLeft: "izq", a: "izq", A: "izq", ArrowRight: "der", d: "der", D: "der", ArrowUp: "salto", w: "salto", W: "salto", " ": "salto" };
  const kd = (e) => { const k = MAPA[e.key]; if (!k) return; e.preventDefault(); if (est === "espera" && k) comenzar(); setKey(k, true); };
  const ku = (e) => { const k = MAPA[e.key]; if (k) setKey(k, false); };
  addEventListener("keydown", kd); addEventListener("keyup", ku);

  function comenzar() { if (est !== "espera") return; est = "juega"; velo.hidden = true; ultimo = performance.now(); acum = 0; }
  $("#j-caja").addEventListener("pointerdown", () => { if (est === "espera") comenzar(); });

  // ---- Física ----
  function mover(dt) {
    p.x += p.vx * dt;
    let x0 = Math.floor(p.x / T), x1 = Math.floor((p.x + p.w - 0.01) / T), y0 = Math.floor(p.y / T), y1 = Math.floor((p.y + p.h - 0.01) / T);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (tile(tx, ty)) {
      if (p.vx > 0) p.x = tx * T - p.w; else if (p.vx < 0) p.x = (tx + 1) * T; p.vx = 0;
    }
    p.suelo = false; p.y += p.vy * dt;
    x0 = Math.floor(p.x / T); x1 = Math.floor((p.x + p.w - 0.01) / T); y0 = Math.floor(p.y / T); y1 = Math.floor((p.y + p.h - 0.01) / T);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (tile(tx, ty)) {
      if (p.vy > 0) { p.y = ty * T - p.h; p.suelo = true; } else if (p.vy < 0) { p.y = (ty + 1) * T; golpear(tx, ty); }
      p.vy = 0;
    }
  }
  function golpear(tx, ty) {
    if (tile(tx, ty) !== 4) return;
    m[ty][tx] = 5; bote[tx + "," + ty] = 0.2; bonus++; chispa(tx * T + T / 2, ty * T, "#ffe08a", 10); G.sfx.ok(); G.vibrar(12);
    mensajesD.push(msgs[tx + "," + ty]); pintarHud();
  }
  function herido() {
    if (p.inv > 0 || est !== "juega") return;
    vidas--; muertes++; G.sfx.error(); G.vibrar(50); pintarHud();
    if (vidas <= 0) return perder("Se acabaron las vidas.");
    p.inv = 1.6; p.vy = -330; p.vx = -p.cara * 160;
  }
  function perder(msg) {
    est = "fin"; gameovers++; K.izq = K.der = false;
    if (gameovers >= 2 && !suave) { suave = true; }
    $("#j-tit").textContent = msg; $("#j-msg").textContent = suave ? "Modo suave activado: más vidas y cangrejos más lentos. Empiezas de nuevo, con estrellas y puntos en cero." : "Empiezas de nuevo desde la playa, con estrellas y puntos en cero.";
    $("#j-sub").textContent = "Toca para reintentar"; velo.hidden = false;
    const reint = () => { velo.removeEventListener("pointerdown", reint); nuevaPartida(); est = "juega"; velo.hidden = true; ultimo = performance.now(); acum = 0; };
    t(() => velo.addEventListener("pointerdown", reint), 500);
  }
  function caer() {
    vidas--; muertes++; G.sfx.error(); G.vibrar(60); pintarHud();
    if (vidas <= 0) return perder("Te llevó el mar.");
    reaparecer(true);
  }
  function ganar() {
    est = "gana"; K.izq = K.der = false; G.sfx.magia(); G.lluvia(30);
    G.listo("dragon", { dorada: recogidas + bonus >= 22 }); G.premio("dragon"); const tot = recogidas + bonus; if (tot > (G.sel.dragonEst || 0)) G.sel.dragonEst = tot; G.guardar();
    t(() => {
      $("#j-tit").textContent = "¡Llegaste al faro!";
      $("#j-msg").textContent = "Juntaste " + tot + " de " + (estrellas.length + totalBloques) + " estrellas" + (tot === estrellas.length + totalBloques ? " (todas, qué nivel)." : ".") + " La luz estaba prendida solo para ti.";
      $("#j-sub").textContent = vencidos + " cangrejos vencidos"; velo.hidden = false; $("#j-fin").hidden = false;
      setTimeout(() => G.pergamino("La leyenda del faro", HISTORIA_D), 900);
    }, 1500);
  }

  function paso(dt) {
    if (est === "gana") { p.vx = 70; p.cara = 1; p.vy += GRAV * dt; mover(dt); p.a += dt * 10; return; }
    const dir = (K.der ? 1 : 0) - (K.izq ? 1 : 0);
    if (dir) { p.vx += dir * 1500 * dt; p.cara = dir; } else p.vx -= Math.sign(p.vx) * Math.min(Math.abs(p.vx), 1700 * dt);
    p.vx = Math.max(-RUN, Math.min(RUN, p.vx));
    buf -= dt; coyote -= dt; if (p.suelo) coyote = 0.1;
    if (buf > 0 && coyote > 0) { p.vy = -SALTO; buf = 0; coyote = 0; p.suelo = false; G.sfx.tap(); }
    p.vy = Math.min(p.vy + GRAV * dt, 900);
    mover(dt); p.a += dt * (Math.abs(p.vx) / 14); if (p.inv > 0) p.inv -= dt;
    if (!check && p.x > CHECK) { check = true; nota("Punto de control guardado."); G.sfx.ok(); chispa(CHECK + 8, SUELO * T - 40, "#ffe08a", 12); }
    if (p.y > VH + 30) return caer();
    if (p.x > META) return ganar();
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    estrellas.forEach((s) => { if (!s.c && Math.hypot(s.x - cx, s.y - cy) < 20) { s.c = true; recogidas++; G.sfx.nota(recogidas); chispa(s.x, s.y, "#ffe08a", 5); pintarHud(); } });
    crabs.forEach((k) => {
      if (!k.vivo) { k.aplast -= dt; return; }
      const v = k.v * (suave ? 0.7 : 1);
      k.x += k.d * v * dt; if (k.x < k.a) { k.x = k.a; k.d = 1; } if (k.x > k.b) { k.x = k.b; k.d = -1; }
      if (p.x + p.w > k.x + 3 && p.x < k.x + k.w - 3 && p.y + p.h > k.y + 2 && p.y < k.y + k.h) {
        if (p.vy > 60 && p.y + p.h - k.y < 14) { k.vivo = false; k.aplast = 0.5; vencidos++; p.vy = -420; G.sfx.ok(); G.vibrar(15); chispa(k.x + 13, k.y + 6, "#ff6a5a", 8); }
        else herido();
      }
    });
    Object.keys(bote).forEach((q) => { bote[q] -= dt; if (bote[q] <= 0) delete bote[q]; });
    parts.forEach((q) => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 500 * dt; q.t -= dt; }); parts = parts.filter((q) => q.t > 0);
  }

  // ---- Dibujo ----
  function dibujarDragon(px, py, a, cara, aire) {
    x.save(); x.translate(px, py); x.scale(0.6 * cara, 0.6); x.translate(2, -27);
    const s = aire ? 0.6 : a;
    x.strokeStyle = "#7a45e0"; x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(-14, 6); x.quadraticCurveTo(-34, 8 + Math.sin(s) * 6, -44, -4 + Math.sin(s + 1) * 8); x.stroke();
    x.fillStyle = "#d8c8ff"; x.beginPath(); x.moveTo(-6, -4); x.lineTo(-22, -26 + Math.sin(s * 1.3) * 7); x.lineTo(-8, -18); x.lineTo(2, -32 + Math.sin(s * 1.3) * 7); x.lineTo(8, -10); x.closePath(); x.fill();
    x.fillStyle = "#8b5cf6"; x.beginPath(); x.ellipse(0, 4, 24, 18, 0, 0, 7); x.fill();
    x.fillStyle = "#e4d2ff"; x.beginPath(); x.ellipse(4, 11, 15, 9, 0, 0, 7); x.fill();
    x.fillStyle = "#6d3fd8"; const q = aire ? 0 : Math.sin(a) * 4; x.fillRect(-10 + q, 18, 8, 9); x.fillRect(6 - q, 18, 8, 9);
    x.fillStyle = "#8b5cf6"; x.beginPath(); x.ellipse(20, -12, 17, 13, 0, 0, 7); x.fill();
    x.fillStyle = "#a77bff"; x.beginPath(); x.ellipse(30, -8, 9, 7, 0, 0, 7); x.fill();
    x.fillStyle = "#ffe08a"; x.beginPath(); x.moveTo(10, -22); x.lineTo(8, -34); x.lineTo(17, -24); x.fill(); x.beginPath(); x.moveTo(20, -24); x.lineTo(21, -36); x.lineTo(27, -23); x.fill();
    x.fillStyle = "#1a0d3d"; x.beginPath(); x.arc(24, -14, 2.6, 0, 7); x.fill(); x.beginPath(); x.arc(35, -9, 1.2, 0, 7); x.fill();
    x.fillStyle = "#ff9ccf"; x.beginPath(); x.moveTo(8, -26); x.lineTo(-4, -34); x.lineTo(-4, -20); x.closePath(); x.fill(); x.beginPath(); x.moveTo(8, -26); x.lineTo(20, -34); x.lineTo(20, -20); x.closePath(); x.fill();
    x.fillStyle = "#e0479e"; x.beginPath(); x.arc(8, -26, 4, 0, 7); x.fill();
    x.restore();
  }
  function dibujarCangrejo(k) {
    const cx = k.x + 13, by = k.y + 18;
    if (!k.vivo) { x.globalAlpha = Math.max(0, k.aplast * 2); x.fillStyle = "#ff6a5a"; x.beginPath(); x.ellipse(cx, by - 2, 15, 3, 0, 0, 7); x.fill(); x.globalAlpha = 1; return; }
    const p2 = Math.sin(tiempo * 12 + k.x) * 2;
    x.strokeStyle = "#ff7a6a"; x.lineWidth = 2.5; x.lineCap = "round";
    for (let i = -1; i <= 1; i += 2) for (let q = 0; q < 3; q++) { x.beginPath(); x.moveTo(cx + i * 7, by - 5); x.lineTo(cx + i * (13 + q * 2), by + p2 * (q % 2 ? 1 : -1)); x.stroke(); }
    x.fillStyle = "#ff6a5a"; x.beginPath(); x.ellipse(cx, by - 7, 13, 9, 0, Math.PI, 0); x.fill(); x.fillRect(cx - 13, by - 7, 26, 4);
    x.beginPath(); x.arc(cx - 15, by - 14 + p2, 5, 0, 7); x.arc(cx + 15, by - 14 - p2, 5, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 4, by - 14, 3, 0, 7); x.arc(cx + 4, by - 14, 3, 0, 7); x.fill();
    x.fillStyle = "#1a0d3d"; x.beginPath(); x.arc(cx - 4, by - 14, 1.3, 0, 7); x.arc(cx + 4, by - 14, 1.3, 0, 7); x.fill();
  }
  function estrella(cx, cy, r, col) {
    x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
    x.closePath(); x.fillStyle = col; x.fill();
  }
  function dibujarFaro() {
    const bx = 145 * T, by = SUELO * T;
    x.fillStyle = "#e4d2ff"; x.beginPath(); x.moveTo(bx - 22, by); x.lineTo(bx - 12, by - 150); x.lineTo(bx + 12, by - 150); x.lineTo(bx + 22, by); x.closePath(); x.fill();
    x.fillStyle = "#b07ad8"; for (let i = 0; i < 3; i++) { const y0 = by - 20 - i * 46; x.beginPath(); x.moveTo(bx - 21 + i * 3, y0); x.lineTo(bx + 21 - i * 3, y0); x.lineTo(bx + 19 - i * 3, y0 - 20); x.lineTo(bx - 19 + i * 3, y0 - 20); x.closePath(); x.fill(); }
    x.fillStyle = "#2b1362"; x.fillRect(bx - 18, by - 164, 36, 14); x.fillStyle = "#ffe08a"; x.fillRect(bx - 12, by - 186, 24, 22);
    x.fillStyle = "#2b1362"; x.beginPath(); x.moveTo(bx - 16, by - 186); x.lineTo(bx, by - 202); x.lineTo(bx + 16, by - 186); x.closePath(); x.fill();
    x.fillStyle = "#5a2e8a"; x.beginPath(); x.moveTo(bx - 7, by); x.lineTo(bx - 7, by - 24); x.arc(bx, by - 24, 7, Math.PI, 0); x.lineTo(bx + 7, by); x.closePath(); x.fill();
    const g = x.createRadialGradient(bx, by - 175, 4, bx, by - 175, 70 + Math.sin(tiempo * 3) * 6); g.addColorStop(0, "#ffe08acc"); g.addColorStop(1, "#ffe08a00"); x.fillStyle = g; x.fillRect(bx - 80, by - 250, 160, 160);
    x.save(); x.globalAlpha = 0.22; x.fillStyle = "#fff3c9"; x.translate(bx, by - 175); x.rotate(tiempo * 0.9); x.beginPath(); x.moveTo(0, 0); x.lineTo(240, -26); x.lineTo(240, 26); x.closePath(); x.fill(); x.restore();
  }
  function pintar() {
    const g = x.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, "#150a38"); g.addColorStop(0.55, "#4a2a8e"); g.addColorStop(1, "#b0509a"); x.fillStyle = g; x.fillRect(0, 0, VW, VH);
    fondo.forEach((s) => { x.globalAlpha = 0.4 + 0.4 * Math.sin(tiempo * 2 + s[0]); x.fillStyle = "#fff"; x.fillRect(((s[0] - cam * 0.05 * s[2]) % VW + VW) % VW, s[1], s[2], s[2]); }); x.globalAlpha = 1;
    x.fillStyle = "#fff3c9"; x.beginPath(); x.arc(290, 64, 22, 0, 7); x.fill();
    // colinas lejanas
    x.fillStyle = "#2b1a63"; x.beginPath(); x.moveTo(0, VH); for (let i = 0; i <= VW; i += 12) x.lineTo(i, 238 + Math.sin((i + cam * 0.25) / 46) * 16 + Math.sin((i + cam * 0.25) / 17) * 4); x.lineTo(VW, VH); x.fill();
    // mar
    const mg = x.createLinearGradient(0, SUELO * T, 0, VH); mg.addColorStop(0, "#3a63d0"); mg.addColorStop(1, "#14286b"); x.fillStyle = mg; x.fillRect(0, SUELO * T + 6, VW, VH);
    x.strokeStyle = "#ffffff55"; x.lineWidth = 2; for (let i = 0; i < 9; i++) { const ox = ((i * 52 - cam * 0.7 - tiempo * 20) % (VW + 60) + VW + 60) % (VW + 60) - 30; x.beginPath(); x.moveTo(ox, SUELO * T + 22 + (i % 3) * 12); x.quadraticCurveTo(ox + 12, SUELO * T + 14 + (i % 3) * 12, ox + 24, SUELO * T + 22 + (i % 3) * 12); x.stroke(); }
    x.save(); x.translate(-Math.round(cam), 0);
    dibujarFaro();
    // punto de control
    x.fillStyle = "#e8e4ff"; x.fillRect(CHECK + 4, SUELO * T - 46, 3, 46); x.fillStyle = check ? "#ffe08a" : "#9a8fc8"; x.beginPath(); x.moveTo(CHECK + 7, SUELO * T - 46); x.lineTo(CHECK + 28, SUELO * T - 38 - (check ? Math.sin(tiempo * 6) * 2 : 0)); x.lineTo(CHECK + 7, SUELO * T - 30); x.fill();
    const c0 = Math.max(0, Math.floor(cam / T)), c1 = Math.min(L - 1, c0 + 13);
    for (let ty = 0; ty < FIL; ty++) for (let tx = c0; tx <= c1; tx++) {
      const v = m[ty][tx]; if (!v) continue; const px = tx * T, py = ty * T - (bote[tx + "," + ty] ? Math.sin(bote[tx + "," + ty] * 15.7) * 6 : 0);
      if (v === 1) { const sup = !tile(tx, ty - 1); x.fillStyle = "#dcbb86"; x.fillRect(px, py, T, T); if (sup) { x.fillStyle = "#f5e1b4"; x.fillRect(px, py, T, 7); } x.fillStyle = "#c9a56c"; x.fillRect(px + ((tx * 7 + ty * 3) % 5) * 5 + 2, py + 12 + (ty % 2) * 6, 5, 3); }
      else if (v === 2) { x.fillStyle = "#7d6aa8"; x.fillRect(px, py, T, T); x.fillStyle = "#9b88c8"; x.fillRect(px, py, T, 6); x.strokeStyle = "#5b4a86"; x.lineWidth = 2; x.strokeRect(px + 1, py + 1, T - 2, T - 2); }
      else if (v === 3) { x.fillStyle = "#9b6a9f"; x.fillRect(px, py, T, T); x.fillStyle = "#b987bd"; x.fillRect(px, py, T, 5); x.strokeStyle = "#6f4573"; x.lineWidth = 2; x.strokeRect(px + 1, py + 1, T - 2, T - 2); x.beginPath(); x.moveTo(px, py + T / 2); x.lineTo(px + T, py + T / 2); x.stroke(); }
      else { x.fillStyle = v === 4 ? "#ffd166" : "#8b7a63"; x.fillRect(px, py, T, T); x.strokeStyle = v === 4 ? "#c98b1b" : "#5d5040"; x.lineWidth = 2; x.strokeRect(px + 1, py + 1, T - 2, T - 2); if (v === 4) estrella(px + T / 2, py + T / 2 + 1, 9, "#fff7d6"); }
    }
    estrellas.forEach((s) => { if (!s.c) estrella(s.x, s.y + Math.sin(tiempo * 4 + s.x) * 3, 9, "#ffe08a"); });
    crabs.forEach(dibujarCangrejo);
    if (p && !(p.inv > 0 && Math.floor(p.inv * 12) % 2 === 0 && est === "juega")) dibujarDragon(p.x + p.w / 2, p.y + p.h, p.a, p.cara, !p.suelo);
    parts.forEach((q) => { x.globalAlpha = Math.min(1, q.t * 2); estrella(q.x, q.y, 4, q.col); }); x.globalAlpha = 1;
    x.restore();
    // barra de progreso
    const pr = Math.max(0, Math.min(1, p.x / META)); x.fillStyle = "#ffffff30"; x.fillRect(60, 36, VW - 120, 4); x.fillStyle = "#ffe08a"; x.fillRect(60, 36, (VW - 120) * pr, 4); estrella(60 + (VW - 120) * pr, 38, 6, "#fff");
  }
  function bucle(now) {
    const dt = Math.min((now - ultimo) / 1000 || 0, 0.05); ultimo = now; tiempo += dt;
    if (est === "juega" || est === "gana") { acum += dt; while (acum >= 1 / 120) { paso(1 / 120); acum -= 1 / 120; if (est === "fin") break; } }
    if (est === "juega" || est === "gana") cam += (Math.max(0, Math.min(p.x + p.w / 2 - VW * 0.4, L * T - VW)) - cam) * Math.min(1, dt * 6);
    pintar(); raf = requestAnimationFrame(bucle);
  }
  nuevaPartida(); raf = requestAnimationFrame(bucle);
  $("#j-fin").addEventListener("click", () => G.ir("mapa"));
  G.dbg = { get p() { return p; }, get est() { return est; }, K, setKey, get vidas() { return vidas; }, get crabs() { return crabs; }, tile, T, SUELO, L };
  return () => { cancelAnimationFrame(raf); removeEventListener("keydown", kd); removeEventListener("keyup", ku); relojes.forEach(clearTimeout); G.dbg = null; };
} };
