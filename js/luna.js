// Defiende la Luna: shooter vertical. Un gatito astronauta dispara solo; hay que detener meteoritos y cometas,
// atrapar power-ups, sobrevivir 3 oleadas y vencer a un asteroide jefe. Los mensajes llegan al final, en un pergamino.
G.escenas.luna = { titulo: "Defiende la Luna", montar(c) {
  const W = 360, H = 520, MOON_Y = H - 80, MCX = W / 2, MCY = H + 150, MR = 230, DUR_OLA = 25;
  const MENSAJES = [
    "La Luna lleva siglos mirando la Tierra y casi nunca pide nada. Esa noche, cuando empezó la lluvia de meteoritos, sí pidió una cosa: que alguien con buena puntería y mucha calma la cuidara hasta el amanecer.",
    "El cielo entero se puso de acuerdo en un nombre. Dijeron que tú, " + NOMBRE + ", eras perfecta para el trabajo: valiente sin presumir, graciosa incluso bajo presión, y con ese talento raro de hacer que todo parezca menos grave cuando estás cerca.",
    "Cuando el último meteorito se hizo polvo de estrellas, la Luna brilló un poco más fuerte, como quien sonríe. Y se dice que, desde entonces, si en una noche de diciembre sientes que alguien te mira con cariño desde arriba, no es tu imaginación: es ella, dándote las gracias."
  ];
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Defiende la Luna</h2>' +
    '<div class="lienzo luna-lz" id="l-caja"><canvas id="l-cv" width="' + W + '" height="' + H + '"></canvas>' +
    '<div class="velo" id="l-velo"><div class="glifo grande">' + ic("moon") + '</div><h3 id="l-tit">Defiende la Luna</h3>' +
    '<p id="l-msg">Arrastra el dedo para mover al gatito. Dispara solo: tú solo esquiva y apunta.</p><small id="l-sub">Toca para empezar</small></div></div>' +
    '<ul class="luna-guia"><li><i style="background:#7a5a8a"></i><span><b>Meteoritos grises:</b> destrúyelos antes de que lleguen abajo. Si tocan la Luna, baja su barra de energía (el arco de arriba). Si tocan al gatito, pierde una vida.</span></li>' +
    '<li><i style="background:#9fe8ff"></i><span><b>Cometas azules:</b> son rápidos, pero con un disparo caen.</span></li>' +
    '<li><i class="pw" style="border-color:#ff9ccf"></i><span><b>Círculos con borde de color:</b> son regalos. Atrápalos con el gatito: rosa = triple disparo, azul = escudo, estrella = limpia todo, morado = todo más lento.</span></li>' +
    '<li><i style="background:#ff6aa8"></i><span><b>Sobrevive 3 oleadas</b> y vence al asteroide gruñón.</span></li></ul>' +
    '<div class="centro"><button class="btn" id="l-fin" hidden>' + ic("compass") + ' Volver al mapa</button><button class="btn sec" id="l-otra" hidden>' + ic("refresh") + " Jugar otra vez</button></div>";
  const cv = $("#l-cv"), g = cv.getContext("2d"), velo = $("#l-velo"), caja = $("#l-caja");
  let derrotas = G.sel.lunaDerrotas || 0, suave = derrotas >= 2;
  let est = "espera", raf = 0, ultimo = 0, acum = 0, tiempo = 0, relojes = [], reiniciable = false;
  let nave, balas, mets, pows, parts, jefe, tx, ty, kx = 0, ky = 0;
  let vidas, vidasPerdidas, moonE, ola, olaT, spawnT, puT, disp, triple, lento, shake, flashW, comboN, comboT, comboMax, score, kills, boomT, tiros;
  const dbg = { vel: 1 };
  const fondo = []; for (let i = 0; i < 70; i++) fondo.push([azar(0, W), azar(0, H), azar(0.6, 2), azar(8, 40)]);
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function nueva() {
    suave = (G.sel.lunaDerrotas || 0) >= 2;
    nave = { x: W / 2, y: 400, inv: 0, esc: false }; tx = W / 2; ty = 400;
    balas = []; mets = []; pows = []; parts = []; jefe = null;
    vidas = suave ? 6 : 4; vidasPerdidas = 0; moonE = 100; ola = 0; olaT = 0; spawnT = 1; puT = 9; disp = 0.2;
    triple = 0; lento = 0; shake = 0; flashW = 0; comboN = 0; comboT = 0; comboMax = 0; score = 0; kills = 0; boomT = 0; tiros = 0;
  }
  nueva();

  // ---------- Entrada ----------
  function punto(e) { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
  caja.addEventListener("pointerdown", (e) => {
    e.preventDefault(); try { caja.setPointerCapture(e.pointerId); } catch (er) {}
    if (est === "espera") comenzar(); else if (est === "derrota" && reiniciable) reiniciar();
    const [px, py] = punto(e); tx = clamp(px, 16, W - 16); ty = clamp(py - 46, 250, 420);
  });
  caja.addEventListener("pointermove", (e) => { const [px, py] = punto(e); tx = clamp(px, 16, W - 16); ty = clamp(py - 46, 250, 420); });
  const MAPA = { ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowUp: "u", w: "u", ArrowDown: "d", s: "d" };
  const kd = (e) => { const k = MAPA[e.key]; if (!k) return; e.preventDefault(); if (est === "espera") comenzar(); else if (est === "derrota" && reiniciable) reiniciar(); if (k === "l") kx = -1; if (k === "r") kx = 1; if (k === "u") ky = -1; if (k === "d") ky = 1; };
  const ku = (e) => { const k = MAPA[e.key]; if (!k) return; if ((k === "l" && kx < 0) || (k === "r" && kx > 0)) kx = 0; if ((k === "u" && ky < 0) || (k === "d" && ky > 0)) ky = 0; };
  addEventListener("keydown", kd); addEventListener("keyup", ku);

  function comenzar() { if (est !== "espera") return; est = "juega"; velo.hidden = true; ultimo = performance.now(); acum = 0; }
  function reiniciar() { nueva(); est = "juega"; velo.hidden = true; reiniciable = false; $("#l-otra").hidden = true; ultimo = performance.now(); acum = 0; }

  // ---------- Creación de cosas ----------
  function poligono(r, n = 9) { const v = []; for (let i = 0; i < n; i++) v.push([Math.cos(i / n * 6.2832) * r * azar(0.82, 1.14), Math.sin(i / n * 6.2832) * r * azar(0.82, 1.14)]); return v; }
  function meteoro(tipo, x, y, vx, vy) {
    const cfg = { s: [12, 1], m: [20, 2], l: [30, 4], c: [10, 1] }[tipo];
    return { tipo, x, y, vx, vy, r: cfg[0], hp: cfg[1], max: cfg[1], rot: azar(0, 6), vr: azar(-1.5, 1.5), v: poligono(cfg[0]), flash: 0, cr: [azar(-0.4, 0.4) * cfg[0], azar(-0.4, 0.4) * cfg[0]] };
  }
  const mult = () => ({ v: [0.8, 0.95, 1.1][Math.min(ola, 2)] * (suave ? 0.85 : 1), i: [1.5, 1.2, 1.0][Math.min(ola, 2)] * (suave ? 1.4 : 1) });
  function spawn() {
    const w = Math.min(ola, 2), m = mult(), r = Math.random();
    const pc = [0.1, 0.18, 0.25][w], pl = [0.08, 0.15, 0.2][w], pm = [0.3, 0.38, 0.4][w];
    let tipo = r < pc ? "c" : r < pc + pl ? "l" : r < pc + pl + pm ? "m" : "s";
    const x = azar(24, W - 24);
    if (tipo === "c") mets.push(meteoro("c", x, -20, (MCX - x) * azar(0.1, 0.35), azar(150, 210) * m.v));
    else { const vy = { s: azar(60, 90), m: azar(45, 70), l: azar(32, 48) }[tipo] * m.v; mets.push(meteoro(tipo, x, -34, azar(-28, 28), vy)); }
  }
  function nuevoPow(x, y) { pows.push({ x, y, tipo: ["tri", "esc", "bom", "len"][Math.floor(Math.random() * 4)], vy: 55, t: 0 }); }
  function boom(x, y, col, n = 12, v = 140) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.2832, s = azar(30, v); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: azar(0.35, 0.9), m: 0.9, col, r: azar(1.5, 3.6) }); } }
  function iniciarJefe() {
    const max = suave ? 22 : 30;
    jefe = { x: W / 2, y: -80, r: 54, hp: max, max, vivo: true, t: 0, pt: 2.2, pat: 0, flash: 0, v: poligono(54, 14), rot: 0 };
    mets.forEach((m) => boom(m.x, m.y, "#ffb3d9", 6)); mets = [];
  }

  // ---------- Reglas ----------
  function perderVida() {
    vidas--; vidasPerdidas++; nave.inv = 1.8; shake = 14; flashW = 0.5; G.sfx.error(); G.vibrar(70); comboN = 0; boom(nave.x, nave.y, "#ff9ccf", 18);
    if (vidas <= 0) derrota();
  }
  function destruir(m, sinDrop) {
    boom(m.x, m.y, m.tipo === "c" ? "#9fe8ff" : "#ffb98a", m.tipo === "l" ? 20 : 10, m.tipo === "l" ? 190 : 130);
    kills++; comboN = tiempo - comboT < 1.4 ? comboN + 1 : 1; comboT = tiempo; comboMax = Math.max(comboMax, comboN);
    score += 10 * (1 + Math.floor(comboN / 5));
    if (comboN % 5 === 0) { G.sfx.ok(); boom(nave.x, nave.y, "#ffe08a", 16, 170); G.vibrar(20); } else G.sfx.nota(comboN);
    if (m.tipo === "l") { mets.push(meteoro("s", m.x - 10, m.y, -80, Math.max(m.vy, 60)), meteoro("s", m.x + 10, m.y, 80, Math.max(m.vy, 60))); shake = Math.max(shake, 5); }
    if (!sinDrop && m.tipo !== "c" && Math.random() < 0.14) nuevoPow(m.x, m.y);
  }
  function pasoPow(p) {
    G.sfx.magia(); G.vibrar(25); boom(p.x, p.y, "#fff", 12);
    if (p.tipo === "tri") triple = 9; else if (p.tipo === "esc") nave.esc = true; else if (p.tipo === "len") lento = 6;
    else {
      flashW = 0.9; shake = 12; mets.slice().forEach((m) => destruir(m, true)); mets = mets.filter((m) => m.hp > 0 && false);
      if (jefe && jefe.vivo) { jefe.hp -= 8; jefe.flash = 0.25; }
    }
  }
  function disparar() {
    tiros++; if (tiros % 2) tono(880, 0, 0.05, "square", 0.012);
    if (triple > 0) [-90, 0, 90].forEach((vx) => balas.push({ x: nave.x + vx / 18, y: nave.y - 20, vx, vy: -540, r: 4 }));
    else balas.push({ x: nave.x, y: nave.y - 20, vx: 0, vy: -540, r: 4 });
  }
  function patronJefe() {
    const p = jefe.pat++ % 3, m = mult();
    if (p === 0) for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.32; mets.push(meteoro("s", jefe.x, jefe.y + 40, Math.sin(a) * 140, Math.cos(a) * 130 * m.v)); }
    else if (p === 1) for (let i = 0; i < 3; i++) t(() => { if (est === "juega" && jefe && jefe.vivo) mets.push(meteoro("c", jefe.x, jefe.y + 40, (nave.x - jefe.x) * 0.3, 210)); }, i * 280);
    else for (let i = 0; i < 6; i++) { if (i === 2 || i === 3) continue; mets.push(meteoro("m", 30 + i * 60, -30, 0, 70 * m.v)); }
    G.vibrar(10);
  }
  function derrota() {
    if (est !== "juega") return; est = "derrota"; derrotas++; G.sel.lunaDerrotas = derrotas; G.guardar();
    if (derrotas >= 2) suave = true;
    $("#l-tit").textContent = "La Luna aguantó, pero ganaron los meteoritos";
    $("#l-msg").textContent = "Empiezas de nuevo: puntos, oleadas y vidas en cero." + (derrotas >= 2 ? " Esta vez va en modo suave: más vidas y menos meteoritos." : "");
    $("#l-sub").textContent = "Toca para reintentar"; t(() => { velo.hidden = false; reiniciable = false; t(() => { reiniciable = true; }, 500); }, 700);
  }
  function victoria() {
    if (est === "fin") return; est = "fin";
    G.listo("luna", { dorada: vidasPerdidas === 0 }); G.premio("luna"); G.sfx.magia(); G.lluvia(30);
    $("#l-tit").textContent = "¡Defendiste la Luna!";
    $("#l-msg").textContent = "Meteoritos destruidos: " + kills + ". Combo máximo: " + comboMax + ". Vidas perdidas: " + vidasPerdidas + ".";
    $("#l-sub").textContent = vidasPerdidas === 0 ? "Sin un solo rasguño." : "La Luna te lo agradece.";
    t(() => { velo.hidden = false; $("#l-fin").hidden = false; $("#l-otra").hidden = false; G.pergamino("Defensora de la Luna", MENSAJES); }, 900);
  }

  // ---------- Simulación ----------
  function paso(dt) {
    if (est !== "juega" && est !== "boom") return;
    if (kx || ky) { tx = clamp(tx + kx * 260 * dt, 16, W - 16); ty = clamp(ty + ky * 260 * dt, 250, 420); }
    nave.x += (tx - nave.x) * Math.min(1, dt * 14); nave.y += (ty - nave.y) * Math.min(1, dt * 14);
    if (nave.inv > 0) nave.inv -= dt;
    triple = Math.max(0, triple - dt); lento = Math.max(0, lento - dt); shake = Math.max(0, shake - dt * 30); flashW = Math.max(0, flashW - dt * 2.4);
    if (tiempo - comboT > 1.4) comboN = 0;
    parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.97; p.vy *= 0.97; p.t -= dt; }); parts = parts.filter((p) => p.t > 0);
    if (est === "boom") {
      boomT -= dt; if (Math.random() < 0.4) boom(jefe.x + azar(-50, 50), jefe.y + azar(-40, 40), Math.random() < 0.5 ? "#ffe08a" : "#ff9ccf", 8, 160);
      shake = Math.max(shake, 6); if (boomT <= 0) victoria(); return;
    }
    // disparo
    disp -= dt; if (disp <= 0) { disparar(); disp = triple > 0 ? 0.11 : 0.14; }
    // oleadas y jefe
    if (!jefe) { olaT += dt; if (olaT >= DUR_OLA) { olaT = 0; ola++; flashW = 0.35; if (ola >= 3) iniciarJefe(); } }
    const m = mult();
    spawnT -= dt; if (spawnT <= 0 && (!jefe || jefe.vivo)) { if (!jefe || mets.length < 5) spawn(); spawnT = (jefe ? 2.3 : m.i) * azar(0.8, 1.2); }
    puT -= dt; if (puT <= 0) { nuevoPow(azar(30, W - 30), -20); puT = azar(9, 13); }
    // balas
    balas.forEach((b) => { b.x += b.vx * dt; b.y += b.vy * dt; }); balas = balas.filter((b) => b.y > -10 && b.x > -10 && b.x < W + 10);
    // meteoritos
    const sf = lento > 0 ? 0.45 : 1;
    mets.forEach((q) => {
      q.x += q.vx * sf * dt; q.y += q.vy * sf * dt; q.rot += q.vr * dt; if (q.flash > 0) q.flash -= dt;
      if (q.x < q.r && q.vx < 0) q.vx = -q.vx; if (q.x > W - q.r && q.vx > 0) q.vx = -q.vx;
    });
    balas.forEach((b) => {
      if (b.x < -50) return;
      const bx = b.x, by = b.y;
      for (const q of mets) if (q.hp > 0 && Math.hypot(q.x - bx, q.y - by) < q.r + b.r) { q.hp--; q.flash = 0.08; b.x = -99; if (q.hp <= 0) destruir(q); else boom(bx, by, "#fff", 2, 60); break; }
      if (b.x > -50 && jefe && jefe.vivo && jefe.y > 20 && Math.hypot(jefe.x - bx, jefe.y - by) < jefe.r + b.r) { jefe.hp--; jefe.flash = 0.07; b.x = -99; boom(bx, by, "#ffe08a", 2, 70); }
    });
    balas = balas.filter((b) => b.x > -50);
    mets = mets.filter((q) => q.hp > 0);
    // meteoritos contra nave y Luna
    for (const q of mets.slice()) {
      if (nave.inv <= 0 && Math.hypot(q.x - nave.x, q.y - nave.y) < q.r + 11) {
        if (nave.esc) { nave.esc = false; nave.inv = 0.9; boom(nave.x, nave.y, "#7fe0ff", 14); G.sfx.error(); mets.splice(mets.indexOf(q), 1); continue; }
        mets.splice(mets.indexOf(q), 1); boom(q.x, q.y, "#ffb98a", 10); perderVida(); if (est !== "juega") return; continue;
      }
      if (q.y + q.r * 0.6 > MOON_Y) {
        mets.splice(mets.indexOf(q), 1); moonE -= q.tipo === "l" ? 14 : q.tipo === "m" ? 8 : q.tipo === "c" ? 6 : 4;
        boom(q.x, MOON_Y, "#ffb98a", 10); shake = Math.max(shake, 7); G.sfx.error(); G.vibrar(25);
        if (moonE <= 0) { moonE = 100; perderVida(); if (est !== "juega") return; }
      }
    }
    // power-ups
    pows.forEach((p) => { p.y += p.vy * dt; p.t += dt; });
    for (const p of pows.slice()) if (Math.hypot(p.x - nave.x, p.y - nave.y) < 26) { pows.splice(pows.indexOf(p), 1); pasoPow(p); }
    pows = pows.filter((p) => p.y < H + 20);
    // jefe
    if (jefe && jefe.vivo) {
      jefe.t += dt; jefe.rot += dt * 0.4; if (jefe.flash > 0) jefe.flash -= dt;
      if (jefe.y < 95) jefe.y += 60 * dt; else { jefe.x = W / 2 + Math.sin(jefe.t * 0.9) * 110; jefe.pt -= dt; if (jefe.pt <= 0) { patronJefe(); jefe.pt = suave ? 4.2 : 3.4; } }
      if (jefe.hp <= 0) { jefe.vivo = false; est = "boom"; boomT = 1.9; mets.forEach((q) => boom(q.x, q.y, "#ffb3d9", 6)); mets = []; G.sfx.magia(); G.vibrar([60, 40, 90]); flashW = 0.8; }
    }
  }

  // ---------- Dibujo ----------
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function estrella(cx, cy, r, col) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r; g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } g.closePath(); g.fillStyle = col; g.fill(); }
  function dibujarFondo() {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#120733"); gr.addColorStop(0.55, "#3b1d7a"); gr.addColorStop(1, "#8a3f9e"); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.globalAlpha = 0.22; g.fillStyle = "#ff7ac8"; g.beginPath(); g.ellipse(80, 140, 120, 60, 0.5, 0, 7); g.fill(); g.fillStyle = "#6a8cff"; g.beginPath(); g.ellipse(290, 260, 130, 50, -0.4, 0, 7); g.fill(); g.globalAlpha = 1;
    g.fillStyle = "#b07ad8"; g.beginPath(); g.arc(300, 90, 26, 0, 7); g.fill(); g.strokeStyle = "#e4d2ff"; g.lineWidth = 4; g.beginPath(); g.ellipse(300, 90, 46, 11, -0.3, 0, 7); g.stroke();
    fondo.forEach((s) => { const y = (s[1] + tiempo * s[3]) % H; g.globalAlpha = 0.4 + 0.5 * Math.sin(tiempo * 2 + s[0]); g.fillStyle = "#fff"; g.fillRect(s[0], y, s[2], s[2]); }); g.globalAlpha = 1;
  }
  function dibujarLuna() {
    const gr = g.createRadialGradient(MCX - 60, MCY - 200, 20, MCX, MCY, MR); gr.addColorStop(0, "#fffbe6"); gr.addColorStop(0.7, "#f2e6ff"); gr.addColorStop(1, "#cbb4ec");
    g.shadowColor = "#ffe9a8"; g.shadowBlur = 36; g.fillStyle = gr; g.beginPath(); g.arc(MCX, MCY, MR, 0, 7); g.fill(); g.shadowBlur = 0;
    g.fillStyle = "#cdb8ea"; [[-90, -215, 16], [40, -205, 22], [120, -185, 12], [-30, -165, 10]].forEach(([x, y, r]) => { g.beginPath(); g.arc(MCX + x, MCY + y, r, 0, 7); g.fill(); });
    const sp = 0.85, a0 = -Math.PI / 2 - sp, a1 = -Math.PI / 2 + sp;
    g.lineCap = "round"; g.lineWidth = 7; g.strokeStyle = "#ffffff30"; g.beginPath(); g.arc(MCX, MCY, MR + 12, a0, a1); g.stroke();
    const e = Math.max(0, moonE) / 100, col = e > 0.5 ? "#7fe0ff" : e > 0.25 ? "#ffe08a" : "#ff6a8a";
    g.strokeStyle = e < 0.25 && Math.floor(tiempo * 6) % 2 ? "#fff" : col; g.shadowColor = col; g.shadowBlur = 10; g.beginPath(); g.arc(MCX, MCY, MR + 12, -Math.PI / 2 - sp * e, -Math.PI / 2 + sp * e); g.stroke(); g.shadowBlur = 0;
  }
  function dibujarNave(x, y) {
    if (nave.inv > 0 && Math.floor(nave.inv * 12) % 2 === 0) return;
    g.save(); g.translate(x, y);
    const fl = 9 + Math.random() * 7, fg = g.createLinearGradient(0, 14, 0, 14 + fl); fg.addColorStop(0, "#ffe08a"); fg.addColorStop(1, "#ff6aa8"); g.fillStyle = fg; g.beginPath(); g.moveTo(-6, 14); g.lineTo(0, 14 + fl); g.lineTo(6, 14); g.fill();
    g.fillStyle = "#b99bff"; rr(-10, 2, 20, 15, 6); g.fill(); g.fillStyle = "#8b5cf6"; g.fillRect(-12, 6, 3, 9); g.fillRect(9, 6, 3, 9);
    g.fillStyle = "#f4efff"; g.strokeStyle = "#8b5cf6"; g.lineWidth = 2;
    [[-1, 0], [1, 0]].forEach(([s]) => { g.beginPath(); g.moveTo(s * 13, -10); g.lineTo(s * 12, -26); g.lineTo(s * 3, -18); g.closePath(); g.fill(); g.stroke(); });
    g.fillStyle = "#ff9ccf"; g.beginPath(); g.moveTo(10, -20); g.lineTo(18, -24); g.lineTo(18, -14); g.closePath(); g.fill(); g.beginPath(); g.moveTo(10, -20); g.lineTo(2, -25); g.lineTo(2, -15); g.closePath(); g.fill(); g.fillStyle = "#e0479e"; g.beginPath(); g.arc(10, -20, 2.4, 0, 7); g.fill();
    g.fillStyle = "#f4efff"; g.beginPath(); g.arc(0, -6, 15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = "#2b1362"; g.beginPath(); g.arc(0, -6, 11, 0, 7); g.fill();
    g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(-4.5, -8, 2.2, 0, 7); g.arc(4.5, -8, 2.2, 0, 7); g.fill(); g.fillStyle = "#ff9ccf"; g.beginPath(); g.arc(0, -4, 1.4, 0, 7); g.fill();
    g.strokeStyle = "#d8c8ff"; g.lineWidth = 1; g.beginPath(); g.moveTo(-5, -4); g.lineTo(-10, -5); g.moveTo(-5, -3); g.lineTo(-10, -2); g.moveTo(5, -4); g.lineTo(10, -5); g.moveTo(5, -3); g.lineTo(10, -2); g.stroke();
    if (nave.esc) { g.strokeStyle = "#7fe0ff"; g.lineWidth = 3; g.shadowColor = "#7fe0ff"; g.shadowBlur = 12; g.globalAlpha = 0.6 + 0.3 * Math.sin(tiempo * 8); g.beginPath(); g.arc(0, -2, 27, 0, 7); g.stroke(); g.shadowBlur = 0; g.globalAlpha = 1; }
    if (comboN >= 3) { g.strokeStyle = "#ffe08a"; g.lineWidth = 3; g.globalAlpha = 0.8; g.beginPath(); g.arc(0, -2, 33, -Math.PI / 2, -Math.PI / 2 + Math.min(1, (comboN % 5 || 5) / 5) * 6.2832); g.stroke(); g.globalAlpha = 1; }
    g.restore();
  }
  function dibujarMeteoro(q) {
    g.save(); g.translate(q.x, q.y);
    if (q.tipo === "c") {
      const a = Math.atan2(q.vy, q.vx), tg = g.createLinearGradient(0, 0, -Math.cos(a) * 60, -Math.sin(a) * 60); tg.addColorStop(0, "#9fe8ffcc"); tg.addColorStop(1, "#9fe8ff00");
      g.fillStyle = tg; g.beginPath(); g.moveTo(Math.cos(a + 1.57) * 8, Math.sin(a + 1.57) * 8); g.lineTo(-Math.cos(a) * 60, -Math.sin(a) * 60); g.lineTo(Math.cos(a - 1.57) * 8, Math.sin(a - 1.57) * 8); g.fill();
      g.shadowColor = "#9fe8ff"; g.shadowBlur = 14; g.fillStyle = q.flash > 0 ? "#fff" : "#e8fbff"; g.beginPath(); g.arc(0, 0, q.r, 0, 7); g.fill(); g.shadowBlur = 0;
    } else {
      g.rotate(q.rot); g.beginPath(); q.v.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
      g.fillStyle = q.flash > 0 ? "#fff" : q.tipo === "l" ? "#8a6aa0" : "#7a5a8a"; g.fill(); g.strokeStyle = "#3b2a55"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#00000030"; g.beginPath(); g.arc(q.cr[0], q.cr[1], q.r * 0.25, 0, 7); g.fill(); g.beginPath(); g.arc(-q.cr[1], q.cr[0], q.r * 0.16, 0, 7); g.fill();
      if (q.max > 1 && q.hp < q.max) { g.strokeStyle = "#ffb98a"; g.lineWidth = 2; g.beginPath(); g.moveTo(-q.r * 0.5, -q.r * 0.2); g.lineTo(0, q.r * 0.1); g.lineTo(q.r * 0.4, -q.r * 0.3); g.stroke(); }
    }
    g.restore();
  }
  function dibujarPow(p) {
    const col = { tri: "#ff9ccf", esc: "#7fe0ff", bom: "#ffe08a", len: "#c9a6ff" }[p.tipo], b = Math.sin(p.t * 5) * 2;
    g.save(); g.translate(p.x, p.y + b); g.shadowColor = col; g.shadowBlur = 14; g.fillStyle = "#1a0d3d"; g.beginPath(); g.arc(0, 0, 13, 0, 7); g.fill(); g.lineWidth = 3; g.strokeStyle = col; g.stroke(); g.shadowBlur = 0; g.fillStyle = col;
    if (p.tipo === "tri") [-5, 0, 5].forEach((x) => g.fillRect(x - 1, -6, 2, 12)); else if (p.tipo === "esc") { g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.stroke(); } else if (p.tipo === "bom") estrella(0, 0.5, 7, col); else { g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 6, 0, 4.7); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -4); g.stroke(); }
    g.restore();
  }
  function dibujarJefe() {
    const j = jefe; g.save(); g.translate(j.x, j.y);
    g.shadowColor = "#ff6aa8"; g.shadowBlur = j.hp / j.max < 0.4 ? 24 : 8;
    g.save(); g.rotate(Math.sin(j.rot) * 0.15); g.beginPath(); j.v.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = j.flash > 0 ? "#fff" : "#6b4a8c"; g.fill(); g.strokeStyle = "#2b1a45"; g.lineWidth = 3; g.stroke(); g.restore(); g.shadowBlur = 0;
    g.fillStyle = "#00000028"; [[-30, -26, 12], [28, 20, 15], [-10, 38, 9], [34, -28, 8]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    const furia = j.hp / j.max < 0.4;
    g.fillStyle = "#fff"; g.beginPath(); g.ellipse(-18, -6, 10, 11, 0, 0, 7); g.ellipse(18, -6, 10, 11, 0, 0, 7); g.fill();
    g.fillStyle = furia ? "#ff3b6a" : "#1a0d3d"; g.beginPath(); g.arc(-16, -4, 5, 0, 7); g.arc(16, -4, 5, 0, 7); g.fill();
    g.strokeStyle = "#1a0d3d"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(-30, -22); g.lineTo(-8, -14); g.moveTo(30, -22); g.lineTo(8, -14); g.stroke();
    g.fillStyle = "#1a0d3d"; g.beginPath(); g.moveTo(-22, 22); for (let i = 0; i <= 6; i++) g.lineTo(-22 + i * 7.3, 22 + (i % 2 ? 0 : 10)); g.lineTo(22, 30); g.lineTo(-22, 30); g.closePath(); g.fill();
    g.fillStyle = "#fff"; for (let i = 0; i < 3; i++) g.fillRect(-14 + i * 12, 22, 5, 5);
    g.restore();
  }
  function dibujarHud() {
    // vidas: cabecitas de gato
    const total = suave ? 6 : 4;
    for (let i = 0; i < total; i++) { g.globalAlpha = i < vidas ? 1 : 0.22; const x = 18 + i * 24, y = 20; g.fillStyle = "#f4efff"; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 8, y - 3); g.lineTo(x - 6, y - 13); g.lineTo(x - 1, y - 7); g.fill(); g.beginPath(); g.moveTo(x + 8, y - 3); g.lineTo(x + 6, y - 13); g.lineTo(x + 1, y - 7); g.fill(); g.fillStyle = "#2b1362"; g.beginPath(); g.arc(x - 3, y, 1.6, 0, 7); g.arc(x + 3, y, 1.6, 0, 7); g.fill(); }
    g.globalAlpha = 1;
    // oleadas: tres puntos y una estrella para el jefe
    for (let i = 0; i < 3; i++) { const x = W - 76 + i * 18, y = 20; g.strokeStyle = "#ffffff55"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 6, 0, 7); g.stroke(); const f = i < ola ? 1 : i === ola && !jefe ? olaT / DUR_OLA : 0; if (f > 0) { g.fillStyle = "#ffe08a"; g.beginPath(); g.moveTo(x, y); g.arc(x, y, 6, -Math.PI / 2, -Math.PI / 2 + f * 6.2832); g.fill(); } }
    estrella(W - 14, 20, 8, jefe ? "#ff9ccf" : "#ffffff40");
    // barra del jefe
    if (jefe && jefe.vivo) { g.fillStyle = "#ffffff25"; rr(60, 38, W - 120, 8, 4); g.fill(); g.fillStyle = "#ff6aa8"; rr(60, 38, Math.max(0, (W - 120) * jefe.hp / jefe.max), 8, 4); g.fill(); }
    // power-ups activos
    let px = 14; if (triple > 0) { g.fillStyle = "#ff9ccf"; g.fillRect(px, H - 20, 36 * triple / 9, 5); px += 44; } if (lento > 0) { g.fillStyle = "#c9a6ff"; g.fillRect(px, H - 20, 36 * lento / 6, 5); }
  }
  function pintar() {
    g.save(); const sh = est === "juega" || est === "boom" ? shake : 0; if (sh > 0) g.translate(azar(-sh, sh) * 0.5, azar(-sh, sh) * 0.5);
    dibujarFondo(); dibujarLuna();
    pows.forEach(dibujarPow); mets.forEach(dibujarMeteoro); if (jefe && jefe.vivo) dibujarJefe();
    balas.forEach((b) => { g.fillStyle = triple > 0 ? "#ff9ccf" : "#ffe08a"; g.shadowColor = g.fillStyle; g.shadowBlur = 8; g.beginPath(); g.ellipse(b.x, b.y, 2.6, 7, 0, 0, 7); g.fill(); g.shadowBlur = 0; });
    parts.forEach((p) => { g.globalAlpha = Math.max(0, Math.min(1, p.t / p.m)); g.fillStyle = p.col; g.fillRect(p.x - p.r / 2, p.y - p.r / 2, p.r, p.r); }); g.globalAlpha = 1;
    dibujarNave(nave.x, nave.y);
    g.restore();
    dibujarHud();
    if (flashW > 0) { g.globalAlpha = Math.min(1, flashW) * 0.55; g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  }
  function bucle(now) {
    const dt = Math.min((now - ultimo) / 1000 || 0, 0.05); ultimo = now; tiempo += dt;
    if (est === "juega" || est === "boom") { acum += dt * dbg.vel; let n = 0; while (acum >= 1 / 60 && n++ < 900) { paso(1 / 60); acum -= 1 / 60; if (est !== "juega" && est !== "boom") break; } }
    pintar(); raf = requestAnimationFrame(bucle);
  }
  raf = requestAnimationFrame(bucle);
  $("#l-fin").addEventListener("click", () => G.ir("mapa"));
  $("#l-otra").addEventListener("click", () => { $("#l-fin").hidden = true; $("#l-otra").hidden = true; reiniciar(); });
  Object.defineProperties(dbg, { est: { get: () => est }, vidas: { get: () => vidas }, ola: { get: () => ola }, jefe: { get: () => jefe }, mets: { get: () => mets }, nave: { get: () => nave }, moonE: { get: () => moonE }, suave: { get: () => suave }, perdidas: { get: () => vidasPerdidas } });
  dbg.setTarget = (x, y) => { tx = x; ty = y; };
  G.dbg = dbg;
  return () => { cancelAnimationFrame(raf); removeEventListener("keydown", kd); removeEventListener("keyup", ku); relojes.forEach(clearTimeout); G.dbg = null; };
} };
