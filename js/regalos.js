// Reparto navideño: un gatito en un trineo volador atrapa globos con regalos y los suelta en las chimeneas.
// Durante la partida no hay mensajes; los cumplidos salen en un pergamino al ganar.
G.escenas.regalos = { titulo: "Reparto navideño", montar(c) {
  const VW = 360, VH = 420, SUELO = 372, META = 15, SX = 92, GRAV = 700, VX0 = 30;
  const CUMPLIDOS = [
    "En el Polo Norte hubo un problema grave: el trineo se quedó sin repartidor justo la noche de Navidad. Santa buscó en todos los mapas a alguien con buen pulso, buen humor y suficiente cariño para entregar quince regalos sin que se cayera ni uno.",
    "El primer nombre de la lista fue el tuyo, " + NOMBRE + ". Los renos votaron a favor sin dudarlo, los duendes dijeron que ya te conocían de oídas, y alguien comentó que una persona que hace reír a todos y se ve así de linda seguro iba a repartir bien.",
    "Y repartiste. Chimenea por chimenea, con puntería y con una sonrisa, hasta que no quedó ni un regalo en el trineo. Santa anotó una sola cosa en su libreta, al margen: que este año el mejor regalo no iba en ninguna caja, y que lo estaba entregando una gatita astronauta que se llama como tú."
  ];
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Reparto navideño</h2>' +
    '<p class="sub centro">Arrastra para subir y bajar, atrapa globos con regalos y suéltalos en las chimeneas.</p>' +
    '<div class="lienzo" id="r2-caja"><canvas id="r2-cv" width="' + VW + '" height="' + VH + '"></canvas>' +
    '<div class="hud-r"><span id="r2-vidas"></span><span id="r2-cont"></span><span id="r2-mun"></span></div>' +
    '<div class="velo" id="r2-velo"><div class="glifo grande">' + ic("gift") + '</div><h3 id="r2-tit">Reparto navideño</h3><p id="r2-msg">Entrega 15 regalos. Arrastra para subir y bajar, y toca la pantalla para soltar un regalo en la chimenea. Esquiva pájaros, nubes y drones.</p><small id="r2-sub">Toca para empezar</small></div></div>' +
    '<p class="sub centro peq">Toca la pantalla para soltar un regalo. Arrastra el dedo para subir o bajar. En computadora: flechas y espacio.</p>' +
    '<div class="centro"><button class="btn" id="r2-otra" hidden>' + ic("refresh") + ' Jugar otra vez</button><button class="btn sec" id="r2-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";

  const cv = $("#r2-cv"), x = cv.getContext("2d"), velo = $("#r2-velo"), caja = $("#r2-caja");
  let S, est = "espera", raf, ultimo = 0, tiempo = 0, scroll = 0, relojes = [], objY = 150, dios = false;
  let derrotas = G.sel.regDerrotas || 0, suave = derrotas >= 2;
  const tecla = { u: false, d: false };
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const COL = ["#ff9ccf", "#ffe08a", "#7fd1ff", "#b99bff", "#ff9f6e"];

  // ---- Parámetros por tramo (cada 5 entregas) ----
  const tramo = () => Math.min(2, Math.floor(S.entregados / 5));
  const velBase = () => [85, 100, 115][tramo()] * (suave ? 0.9 : 1);
  const vel = () => velBase() * (S.turbo > 0 ? 1.5 : 1);
  const cwTr = () => [46, 40, 34][tramo()] + (suave ? 8 : 0);
  const viento = () => [0, 12, 24][tramo()] * (suave ? 0.5 : 1) * Math.sin(tiempo * 0.55);

  function reiniciar() {
    S = { y: 150, ammo: 1, vidas: suave ? 6 : 5, perdidas: 0, entregados: 0, combo: 0, puntos: 0, casas: [], globos: [], obst: [], poderes: [], regalos: [], parts: [],
      inv: 1, escudo: false, iman: 0, turbo: 0, sigGlobo: 0.4, sigObs: 3, sigPod: 10, sigEst: 0, shake: 0, flash: 0, cd: 0, nieve: [], estrellas: [] };
    for (let i = 0; i < 70; i++) S.nieve.push({ x: azar(0, VW), y: azar(0, VH), v: azar(20, 70), r: azar(0.8, 2.4), l: Math.random() });
    for (let i = 0; i < 40; i++) S.estrellas.push([azar(0, VW), azar(0, 230), azar(0.6, 1.8)]);
    objY = 150; scroll = 0;
    for (let i = 0; i < 3; i++) casa();
    hud(true);
  }
  function casa() {
    const w = azar(64, 86), h = azar(38, 64), ult = S.casas[S.casas.length - 1];
    const lado = Math.random() < 0.5 ? -1 : 1, ch = w / 2 + lado * azar(14, w / 2 - 8);
    const apex = 26, ry = h + apex * (1 - Math.abs(ch - w / 2) / (w / 2 + 4));
    S.casas.push({ x: ult ? Math.max(VW + 20, ult.x + ult.w + azar(95, 150)) : 230, w, h, ch, cw: cwTr(), top: SUELO - ry - 14, tono: Math.floor(Math.random() * 2), lu: Math.random() * 6 });
  }
  const roofY = (k, gx) => SUELO - k.h - 26 * Math.max(0, 1 - Math.abs(gx - (k.x + k.w / 2)) / (k.w / 2 + 4));

  // ---- Predicción: ¿una suelta ahora cae en esta chimenea? ----
  function predecir(k) {
    const y0 = S.y + 14; if (y0 >= k.top) return null;
    const tt = Math.sqrt(2 * (k.top - y0) / GRAV), gx = SX + 8 + VX0 * tt + 0.5 * viento() * tt * tt, cx = k.x + k.ch - vel() * tt;
    return { dx: gx - cx, tt };
  }
  const puede = (k) => { const r = predecir(k); return !!r && Math.abs(r.dx) <= k.cw / 2 + 4; };

  function soltar() {
    if (est !== "juega" || S.ammo < 1 || S.cd > 0) return;
    S.ammo--; S.cd = 0.25; S.regalos.push({ x: SX + 8, y: S.y + 14, py: S.y + 14, vx: VX0, vy: 0, rot: 0, c: COL[Math.floor(Math.random() * COL.length)] });
    G.sfx.tap(); G.vibrar(8); hud();
  }
  const efecto = (px, py, n, cols) => { for (let i = 0; i < n; i++) S.parts.push({ x: px, y: py, vx: azar(-110, 110), vy: azar(-190, 20), t: azar(0.5, 1), c: cols[i % cols.length], r: azar(1.5, 3.4) }); };

  function entregar(k, g) {
    S.entregados++; S.combo++; const mult = Math.min(5, S.combo) * (S.turbo > 0 ? 2 : 1); S.puntos += 100 * mult;
    efecto(g.x, k.top, 24, ["#ffe08a", "#ff9ccf", "#fff", "#b99bff"]); S.shake = 0.25; G.sfx.ok(); G.sfx.nota(S.combo); G.vibrar(25); hud();
    if (S.entregados >= META) ganar();
  }
  function fallar(g, k) { S.combo = 0; efecto(g.x, g.y, 8, ["#c9a56c", "#fff"]); G.sfx.error(); hud(); }
  function golpe() {
    if (dios || S.inv > 0 || est !== "juega") return;
    if (S.escudo) { S.escudo = false; S.inv = 1; S.flash = 0.2; G.sfx.ok(); G.vibrar(30); return; }
    S.vidas--; S.perdidas++; S.combo = 0; S.inv = 1.6; S.shake = 0.45; S.flash = 0.35; G.sfx.error(); G.vibrar(60); hud();
    if (S.vidas <= 0) perder();
  }

  // ---- Final de la partida ----
  function perder() {
    est = "fin"; derrotas++; G.sel.regDerrotas = derrotas; G.guardar(); if (derrotas >= 2) suave = true;
    $("#r2-tit").textContent = "Se acabó el viaje"; $("#r2-msg").textContent = "Entregaste " + S.entregados + " de " + META + " regalos." + (suave ? " Ahora hay más vidas y chimeneas más grandes." : "");
    $("#r2-sub").textContent = "Toca para reintentar"; t(() => { velo.hidden = false; $("#r2-fin").hidden = false; $("#r2-otra").hidden = false; }, 500);
  }
  function ganar() {
    est = "gana"; G.sfx.magia(); G.lluvia(36); G.vibrar([40, 30, 40]);
    t(() => {
      $("#r2-tit").textContent = "Reparto completo"; $("#r2-msg").textContent = "Entregaste los " + META + " regalos."; $("#r2-sub").textContent = S.perdidas === 0 ? "Sin perder ninguna vida" : "";
      velo.hidden = false; $("#r2-fin").hidden = false; $("#r2-otra").hidden = false;
      G.pergamino("Para " + NOMBRE, CUMPLIDOS, () => { G.listo("regalos", { dorada: S.perdidas === 0 }); G.premio("regalos"); });
    }, 1300);
  }
  function comenzar() {
    if (est === "espera") { reiniciar(); est = "juega"; velo.hidden = true; ultimo = performance.now(); }
    else if (est === "fin" && !velo.hidden) { $("#r2-fin").hidden = true; $("#r2-otra").hidden = true; reiniciar(); est = "juega"; velo.hidden = true; ultimo = performance.now(); }
  }

  // ---- Controles ----
  const mover = (e) => { const r = cv.getBoundingClientRect(); objY = clamp((e.clientY - r.top) / r.height * VH - 6, 50, 240); };
  let presion = false, px0 = 0, py0 = 0, mov = 0;
  caja.style.touchAction = "none";
  caja.addEventListener("pointermove", (e) => { if (presion) mov = Math.max(mov, Math.hypot(e.clientX - px0, e.clientY - py0)); if (presion || e.pointerType === "mouse") mover(e); });
  caja.addEventListener("pointerdown", (e) => { presion = true; px0 = e.clientX; py0 = e.clientY; mov = 0; mover(e); if (est === "espera") comenzar(); else if (est === "juega") soltar(); });
  addEventListener("pointerup", () => { presion = false; });
  velo.addEventListener("pointerdown", () => { if (est === "fin") t(comenzar, 0); });
  const kd = (e) => {
    if (e.key === "ArrowUp") { tecla.u = true; e.preventDefault(); if (est === "espera") comenzar(); }
    else if (e.key === "ArrowDown") { tecla.d = true; e.preventDefault(); if (est === "espera") comenzar(); }
    else if (e.key === " ") { e.preventDefault(); if (est === "espera" || est === "fin") comenzar(); else soltar(); }
  };
  const ku = (e) => { if (e.key === "ArrowUp") tecla.u = false; else if (e.key === "ArrowDown") tecla.d = false; };
  addEventListener("keydown", kd); addEventListener("keyup", ku);

  // ---- HUD (solo iconos y números) ----
  let hudPrev = "";
  function hud(fuerza) {
    const max = suave ? 6 : 5;
    const k = S.vidas + "|" + S.entregados + "|" + S.combo + "|" + S.ammo + "|" + max;
    if (!fuerza && k === hudPrev) return; hudPrev = k;
    $("#r2-vidas").innerHTML = Array.from({ length: max }, (_, i) => '<span class="vida-r' + (i < S.vidas ? "" : " off") + '">' + ic("paw") + "</span>").join("");
    $("#r2-cont").innerHTML = ic("gift") + " " + S.entregados + " / " + META + (S.combo >= 2 ? ' <b class="combo-r">x' + Math.min(5, S.combo) + "</b>" : "");
    $("#r2-mun").innerHTML = '<span class="mun-r">' + Array.from({ length: 3 }, (_, i) => '<span class="' + (i < S.ammo ? "on" : "") + '">' + ic("gift") + "</span>").join("") + "</span>";
  }

  // ---- Lógica ----
  function actualizar(dt) {
    const v = vel(), sx0 = S.y;
    scroll += v * dt;
    if (tecla.u) objY -= 230 * dt; if (tecla.d) objY += 230 * dt; objY = clamp(objY, 50, 240);
    S.y += (objY - S.y) * Math.min(1, dt * 8);
    ["inv", "iman", "turbo", "cd", "shake", "flash"].forEach((k) => { if (S[k] > 0) S[k] = Math.max(0, S[k] - dt); });
    // casas
    S.casas.forEach((k) => (k.x -= v * dt)); S.casas = S.casas.filter((k) => k.x + k.w > -50);
    const ult = S.casas[S.casas.length - 1]; if (!ult || ult.x + ult.w < VW + 60) casa();
    // generadores
    S.sigGlobo -= dt; if (S.sigGlobo <= 0) { S.sigGlobo = suave ? 1.2 : 1.6; if (S.ammo + S.globos.length < 3) S.globos.push({ x: VW + 30, y: azar(60, 235), vx: -v * 0.85, f: Math.random() * 6, c: Math.floor(Math.random() * COL.length) }); }
    S.sigObs -= dt; if (S.sigObs <= 0) { S.sigObs = [4, 3.4, 2.8][tramo()] * azar(0.8, 1.2) * (suave ? 1.25 : 1); obstaculo(v); }
    S.sigPod -= dt; if (S.sigPod <= 0) { S.sigPod = azar(11, 16); S.poderes.push({ x: VW + 30, y: azar(70, 220), vx: -v * 0.9, k: ["iman", "turbo", "escudo"][Math.floor(Math.random() * 3)] }); }
    // globos
    S.globos.forEach((g) => {
      g.x += g.vx * dt; g.y += Math.sin(tiempo * 2 + g.f) * 14 * dt;
      if (S.iman > 0) { const dx = SX - g.x, dy = S.y - g.y, d = Math.hypot(dx, dy); if (d < 170 && d > 1) { g.x += dx / d * 150 * dt; g.y += dy / d * 150 * dt; } }
      if (Math.hypot(g.x - SX, g.y - S.y) < 32 && S.ammo < 3) { g.c = -1; S.ammo++; efecto(g.x, g.y, 10, [COL[1], "#fff", COL[0]]); G.sfx.nota(S.ammo); hud(); }
    });
    S.globos = S.globos.filter((g) => g.c !== -1 && g.x > -40);
    // poderes
    S.poderes.forEach((p) => {
      p.x += p.vx * dt;
      if (Math.hypot(p.x - SX, p.y - S.y) < 30) {
        p.x = -99; G.sfx.magia(); G.vibrar(20); efecto(SX, S.y, 14, ["#fff", "#7fd1ff", "#ffe08a"]);
        if (p.k === "iman") S.iman = 8; else if (p.k === "turbo") { S.turbo = 4; S.inv = Math.max(S.inv, 4); } else S.escudo = true;
      }
    });
    S.poderes = S.poderes.filter((p) => p.x > -40);
    // obstáculos
    S.obst.forEach((o) => {
      o.x += o.vx * dt;
      if (o.t === "pajaro") o.y = o.y0 + Math.sin(o.f + tiempo * 5) * o.a; else if (o.t === "dron") o.y = o.y0 + Math.sin(o.f + tiempo * 2.5) * o.a;
      const rx = 24 + o.r, ry = 13 + o.r, dx = (o.x - SX) / rx, dy = (o.y - S.y) / ry;
      if (dx * dx + dy * dy < 1) golpe();
    });
    S.obst = S.obst.filter((o) => o.x > -60);
    // regalos en caída
    S.regalos.forEach((g) => {
      g.py = g.y; g.vx += viento() * dt; g.vy += GRAV * dt; g.x += g.vx * dt; g.y += g.vy * dt; g.rot += dt * 5; g.fin = false;
      for (const k of S.casas) {
        const cx = k.x + k.ch;
        if (g.py < k.top && g.y >= k.top) {
          const d = Math.abs(g.x - cx);
          if (d <= k.cw / 2 + 4) { g.fin = true; entregar(k, g); break; }
          if (d <= k.cw / 2 + 9) { g.fin = true; fallar(g, k); break; }
        }
        if (g.x > k.x - 4 && g.x < k.x + k.w + 4 && g.y >= roofY(k, g.x)) { g.fin = true; fallar(g, k); break; }
      }
      if (!g.fin && g.y >= SUELO) { g.fin = true; fallar(g, null); }
      if (g.x < -30 || g.x > VW + 30) g.fin = true;
    });
    S.regalos = S.regalos.filter((g) => !g.fin);
    // partículas
    S.sigEst -= dt; if (S.sigEst <= 0) { S.sigEst = 0.04; S.parts.push({ x: SX - 24, y: S.y + 6 + azar(-3, 3), vx: -v * 0.5, vy: azar(-10, 10), t: 0.5, c: ["#ffe08a", "#ff9ccf", "#d8c8ff"][Math.floor(Math.random() * 3)], r: azar(1.2, 2.6) }); }
    S.parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 240 * dt; p.t -= dt; }); S.parts = S.parts.filter((p) => p.t > 0);
    S.nieve.forEach((n) => { n.y += n.v * dt; n.x -= (v * 0.35 + 8) * (0.5 + n.l) * dt; if (n.y > VH) { n.y = -4; n.x = azar(0, VW); } if (n.x < -4) n.x = VW + 4; });
    void sx0;
  }
  function obstaculo(v) {
    const k = Math.random(), y = azar(55, 225);
    if (k < 0.4) S.obst.push({ t: "pajaro", x: VW + 20, y, y0: y, vx: -(v + azar(50, 90)), r: 11, f: azar(0, 6), a: azar(14, 34) });
    else if (k < 0.72) S.obst.push({ t: "nube", x: VW + 40, y, y0: y, vx: -v * 0.55, r: 24 });
    else S.obst.push({ t: "dron", x: VW + 20, y, y0: y, vx: -(v + 30), r: 11, f: azar(0, 6), a: 45 });
  }

  // ---- Dibujo ----
  const elipse = (cx, cy, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, rot, 0, 7); x.fill(); };
  function estrella(cx, cy, r, col) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); x.fillStyle = col; x.fill(); }
  function caja_(cx, cy, s, col, rot) {
    x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = col; x.fillRect(-s / 2, -s / 2, s, s);
    x.fillStyle = "#fff"; x.fillRect(-1.5, -s / 2, 3, s); x.fillRect(-s / 2, -1.5, s, 3); x.fillRect(-4, -s / 2 - 3, 8, 3); x.restore();
  }
  function dibujarCasa(k) {
    const y0 = SUELO - k.h, cx = k.x + k.ch;
    x.fillStyle = k.tono ? "#7a3f7e" : "#5b3b8c"; x.fillRect(k.x, y0, k.w, k.h);
    x.fillStyle = "#e4d2ff"; x.beginPath(); x.moveTo(k.x - 4, y0); x.lineTo(k.x + k.w / 2, y0 - 26); x.lineTo(k.x + k.w + 4, y0); x.closePath(); x.fill();
    x.fillStyle = "#b99bff"; x.beginPath(); x.moveTo(k.x - 4, y0); x.lineTo(k.x + k.w / 2, y0 - 22); x.lineTo(k.x + k.w + 4, y0); x.lineTo(k.x + k.w + 4, y0 + 4); x.lineTo(k.x - 4, y0 + 4); x.closePath(); x.fill();
    x.fillStyle = "#e4d2ff"; x.beginPath(); x.moveTo(k.x - 4, y0); x.lineTo(k.x + k.w / 2, y0 - 26); x.lineTo(k.x + k.w + 4, y0); x.lineTo(k.x + k.w + 4, y0 - 3); x.lineTo(k.x + k.w / 2, y0 - 28); x.lineTo(k.x - 4, y0 - 3); x.closePath(); x.fill();
    // chimenea
    const cw = k.cw, cb = roofY(k, cx) + 2;
    x.fillStyle = "#8a4b66"; x.fillRect(cx - cw / 2 - 4, k.top, cw + 8, cb - k.top);
    x.fillStyle = "#6d3650"; for (let r = k.top + 6; r < cb; r += 8) x.fillRect(cx - cw / 2 - 4, r, cw + 8, 1.5);
    x.fillStyle = "#1a0d2e"; x.beginPath(); x.ellipse(cx, k.top + 1, cw / 2, 3.2, 0, 0, 7); x.fill();
    x.fillStyle = "#fff"; x.fillRect(cx - cw / 2 - 5, k.top - 3, cw + 10, 3.5);
    // ventanas y puerta
    const luz = 0.75 + 0.25 * Math.sin(tiempo * 3 + k.lu);
    x.fillStyle = "rgba(255,224,138," + luz + ")"; x.fillRect(k.x + 8, y0 + 10, 12, 12); if (k.w > 70) x.fillRect(k.x + k.w - 20, y0 + 10, 12, 12);
    x.fillStyle = "#2b1362"; x.fillRect(k.x + k.w / 2 - 6, SUELO - 22, 12, 22);
  }
  function aro(k) {
    const cx = k.x + k.ch; if (cx < -20 || cx > VW + 20) return;
    const ok = S.ammo > 0 && puede(k); x.save(); x.lineWidth = ok ? 3 : 1.6;
    x.strokeStyle = ok ? "rgba(255,224,138," + (0.7 + 0.3 * Math.sin(tiempo * 14)) + ")" : "rgba(216,200,255,.45)";
    x.beginPath(); x.ellipse(cx, k.top - 2, k.cw / 2 + (ok ? 5 : 2), 5 + (ok ? 2 : 0), 0, 0, 7); x.stroke();
    if (ok) { x.fillStyle = "rgba(255,224,138,.25)"; x.beginPath(); x.moveTo(cx - k.cw / 2, k.top - 2); x.lineTo(cx + k.cw / 2, k.top - 2); x.lineTo(cx + k.cw / 2 + 4, k.top - 40); x.lineTo(cx - k.cw / 2 - 4, k.top - 40); x.closePath(); x.fill(); }
    x.restore();
  }
  function dibujarTrineo() {
    const par = S.inv > 0 && Math.floor(S.inv * 12) % 2 === 0 && S.turbo <= 0;
    if (par) return;
    x.save(); x.translate(SX, S.y + Math.sin(tiempo * 5) * 1.6); x.rotate(clamp((objY - S.y) / 160, -0.25, 0.25));
    if (S.turbo > 0) { x.fillStyle = "rgba(255,224,138,.35)"; for (let i = 0; i < 4; i++) x.fillRect(-60 - i * 16, -8 + i * 5, 36, 2); }
    // cola
    x.strokeStyle = "#2a1650"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.moveTo(-14, -6); x.quadraticCurveTo(-30, -8 + Math.sin(tiempo * 8) * 4, -28, -20); x.stroke();
    // trineo
    x.fillStyle = "#c4366a"; x.beginPath(); x.moveTo(-26, 2); x.lineTo(24, 2); x.quadraticCurveTo(30, -4, 28, -14); x.lineTo(20, -8); x.lineTo(-20, -8); x.quadraticCurveTo(-28, -8, -26, 2); x.fill();
    x.fillStyle = "#ff9ccf"; x.fillRect(-22, -6, 42, 3);
    x.strokeStyle = "#ffe08a"; x.lineWidth = 3; x.beginPath(); x.moveTo(-28, 12); x.lineTo(24, 12); x.quadraticCurveTo(34, 12, 32, 2); x.stroke();
    x.beginPath(); x.moveTo(-14, 12); x.lineTo(-14, 3); x.moveTo(12, 12); x.lineTo(12, 3); x.stroke();
    // gato
    elipse(-2, -9, 11, 8, "#2a1650");
    elipse(-2, -20, 11, 10, "#2a1650");
    x.fillStyle = "#2a1650"; x.beginPath(); x.moveTo(-12, -24); x.lineTo(-11, -34); x.lineTo(-4, -28); x.fill(); x.beginPath(); x.moveTo(8, -24); x.lineTo(7, -34); x.lineTo(0, -28); x.fill();
    x.fillStyle = "#ff9ccf"; x.beginPath(); x.moveTo(-10, -26); x.lineTo(-10, -31); x.lineTo(-6, -28); x.fill(); x.beginPath(); x.moveTo(6, -26); x.lineTo(6, -31); x.lineTo(2, -28); x.fill();
    elipse(-6, -20, 2.4, 3, "#ffe08a"); elipse(2, -20, 2.4, 3, "#ffe08a"); elipse(-6, -20, 1, 2.2, "#1a0d3d"); elipse(2, -20, 1, 2.2, "#1a0d3d");
    elipse(-2, -15.5, 1.5, 1.1, "#ff9ccf");
    x.strokeStyle = "#e4d2ff"; x.lineWidth = 1; x.beginPath(); x.moveTo(-8, -15); x.lineTo(-16, -16); x.moveTo(-8, -14); x.lineTo(-16, -12); x.moveTo(4, -15); x.lineTo(12, -16); x.moveTo(4, -14); x.lineTo(12, -12); x.stroke();
    // gorrito
    x.fillStyle = "#e0334e"; x.beginPath(); x.moveTo(-12, -27); x.lineTo(-4, -42); x.lineTo(7, -28); x.closePath(); x.fill();
    x.fillStyle = "#fff"; x.fillRect(-13, -29, 21, 4); elipse(-4, -43, 3.2, 3.2, "#fff");
    if (S.escudo) { x.strokeStyle = "rgba(127,209,255,.9)"; x.lineWidth = 2.5; x.beginPath(); x.ellipse(0, -8, 42, 34, 0, 0, 7); x.stroke(); x.fillStyle = "rgba(127,209,255,.14)"; x.fill(); }
    if (S.iman > 0) { x.strokeStyle = "rgba(255,156,207,.6)"; x.setLineDash([4, 6]); x.lineWidth = 1.6; x.beginPath(); x.arc(0, -8, 60 + Math.sin(tiempo * 6) * 5, 0, 7); x.stroke(); x.setLineDash([]); }
    x.restore();
  }
  function dibujarGlobo(g) {
    const cx = g.x, cy = g.y; x.strokeStyle = "#ffffffaa"; x.lineWidth = 1; x.beginPath(); x.moveTo(cx, cy + 14); x.lineTo(cx, cy + 28); x.stroke();
    elipse(cx, cy, 13, 16, COL[g.c]); elipse(cx - 4, cy - 6, 3.5, 5, "rgba(255,255,255,.55)");
    x.fillStyle = COL[g.c]; x.beginPath(); x.moveTo(cx, cy + 15); x.lineTo(cx - 3, cy + 20); x.lineTo(cx + 3, cy + 20); x.closePath(); x.fill();
    caja_(cx, cy + 33, 11, "#e0479e", 0);
  }
  function dibujarPoder(p) {
    const cx = p.x, cy = p.y + Math.sin(tiempo * 4) * 3, col = p.k === "iman" ? "#ff9ccf" : p.k === "turbo" ? "#ffe08a" : "#7fd1ff";
    const gr = x.createRadialGradient(cx, cy, 2, cx, cy, 22); gr.addColorStop(0, col + "cc"); gr.addColorStop(1, col + "00"); x.fillStyle = gr; x.fillRect(cx - 24, cy - 24, 48, 48);
    elipse(cx, cy, 14, 14, "#2b1362"); x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.stroke();
    x.lineWidth = 3; x.lineCap = "round";
    if (p.k === "iman") { x.beginPath(); x.arc(cx, cy + 1, 6, Math.PI, 0); x.moveTo(cx - 6, cy + 1); x.lineTo(cx - 6, cy + 7); x.moveTo(cx + 6, cy + 1); x.lineTo(cx + 6, cy + 7); x.stroke(); }
    else if (p.k === "turbo") { x.fillStyle = col; x.beginPath(); x.moveTo(cx + 2, cy - 9); x.lineTo(cx - 6, cy + 2); x.lineTo(cx, cy + 2); x.lineTo(cx - 2, cy + 9); x.lineTo(cx + 6, cy - 2); x.lineTo(cx, cy - 2); x.closePath(); x.fill(); }
    else { x.beginPath(); x.moveTo(cx, cy - 8); x.lineTo(cx + 7, cy - 5); x.quadraticCurveTo(cx + 7, cy + 5, cx, cy + 9); x.quadraticCurveTo(cx - 7, cy + 5, cx - 7, cy - 5); x.closePath(); x.stroke(); }
  }
  function dibujarObst(o) {
    if (o.t === "pajaro") {
      const a = Math.sin(tiempo * 16 + o.f) * 9; elipse(o.x, o.y, 10, 6, "#2a1650"); elipse(o.x - 9, o.y - 1, 4, 3.4, "#2a1650");
      x.fillStyle = "#ffb86b"; x.beginPath(); x.moveTo(o.x - 12, o.y - 1); x.lineTo(o.x - 18, o.y + 1); x.lineTo(o.x - 12, o.y + 2); x.fill();
      x.fillStyle = "#3d2570"; x.beginPath(); x.moveTo(o.x - 2, o.y - 2); x.lineTo(o.x + 4, o.y - 14 - a); x.lineTo(o.x + 9, o.y - 1); x.fill();
      elipse(o.x - 9, o.y - 2, 1.1, 1.1, "#fff");
    } else if (o.t === "nube") {
      const fl = Math.sin(tiempo * 7 + o.x * 0.1) > 0.92; x.fillStyle = fl ? "#fff3a8" : "#3a3a6e";
      [[-14, 4, 15], [2, -6, 19], [18, 4, 14], [4, 8, 16]].forEach(([dx, dy, r]) => { x.beginPath(); x.arc(o.x + dx, o.y + dy, r, 0, 7); x.fill(); });
      if (fl) { x.strokeStyle = "#ffe08a"; x.lineWidth = 3; x.beginPath(); x.moveTo(o.x, o.y + 6); x.lineTo(o.x - 6, o.y + 18); x.lineTo(o.x + 2, o.y + 18); x.lineTo(o.x - 4, o.y + 30); x.stroke(); }
    } else {
      x.strokeStyle = "#e4d2ff"; x.lineWidth = 2; x.beginPath(); x.moveTo(o.x - 14, o.y - 8); x.lineTo(o.x + 14, o.y - 8); x.stroke();
      x.fillStyle = "#e4d2ff"; x.fillRect(o.x - 15 + Math.sin(tiempo * 40) * 3, o.y - 11, 8, 2); x.fillRect(o.x + 7 - Math.sin(tiempo * 40) * 3, o.y - 11, 8, 2);
      elipse(o.x, o.y, 11, 8, "#2b1362"); const b = Math.floor(tiempo * 5) % 2;
      elipse(o.x - 6, o.y + 1, 2.2, 2.2, b ? "#ff5a6a" : "#7fd1ff"); elipse(o.x + 6, o.y + 1, 2.2, 2.2, b ? "#7fd1ff" : "#ffe08a"); elipse(o.x, o.y - 1, 2.4, 2.4, "#ffe08a");
    }
  }
  function pintar() {
    x.save();
    if (S && S.shake > 0 && !reducido) x.translate(azar(-1, 1) * S.shake * 14, azar(-1, 1) * S.shake * 14);
    const g = x.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, "#150a38"); g.addColorStop(0.55, "#4a2a8e"); g.addColorStop(1, "#c4549c"); x.fillStyle = g; x.fillRect(-20, -20, VW + 40, VH + 40);
    S.estrellas.forEach((s) => { x.globalAlpha = 0.4 + 0.4 * Math.sin(tiempo * 2 + s[0]); x.fillStyle = "#fff"; x.fillRect(((s[0] - scroll * 0.02 * s[2]) % VW + VW) % VW, s[1], s[2], s[2]); }); x.globalAlpha = 1;
    const mg = x.createRadialGradient(290, 62, 6, 290, 62, 54); mg.addColorStop(0, "#fff3c988"); mg.addColorStop(1, "#fff3c900"); x.fillStyle = mg; x.fillRect(230, 2, 120, 120); elipse(290, 62, 21, 21, "#fff3c9");
    // ciudad lejana
    for (let i = 0; i < 9; i++) { const bx = ((i * 52 - scroll * 0.22) % (VW + 52) + VW + 52) % (VW + 52) - 52, bh = 34 + (i * 37) % 44; x.fillStyle = "#2b1a63"; x.fillRect(bx, SUELO - bh, 40, bh); x.fillStyle = "#ffe08a55"; for (let w = 0; w < 3; w++) x.fillRect(bx + 6 + w * 11, SUELO - bh + 8 + (i % 3) * 8, 5, 5); }
    // suelo de nieve
    const sg = x.createLinearGradient(0, SUELO, 0, VH); sg.addColorStop(0, "#f4eeff"); sg.addColorStop(1, "#b7a6e6"); x.fillStyle = sg; x.fillRect(-20, SUELO, VW + 40, VH - SUELO + 20);
    x.fillStyle = "#e4d8ff"; for (let i = 0; i < 6; i++) { const bx = ((i * 70 - scroll * 0.9) % (VW + 70) + VW + 70) % (VW + 70) - 40; x.beginPath(); x.ellipse(bx, SUELO + 4, 34, 6, 0, 0, 7); x.fill(); }
    S.casas.forEach(dibujarCasa); S.casas.forEach(aro);
    S.poderes.forEach(dibujarPoder); S.globos.forEach(dibujarGlobo); S.obst.forEach(dibujarObst);
    S.regalos.forEach((r) => caja_(r.x, r.y, 14, r.c, r.rot));
    dibujarTrineo();
    S.parts.forEach((p) => { x.globalAlpha = clamp(p.t * 2, 0, 1); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }); x.globalAlpha = 1;
    S.nieve.forEach((n) => { x.globalAlpha = 0.5 + n.l * 0.4; x.fillStyle = "#fff"; x.beginPath(); x.arc(n.x, n.y, n.r, 0, 7); x.fill(); }); x.globalAlpha = 1;
    if (S.flash > 0) { x.fillStyle = "rgba(255,70,100," + S.flash * 0.7 + ")"; x.fillRect(-20, -20, VW + 40, VH + 40); }
    x.restore();
  }
  function bucle(now) {
    const dt = Math.min((now - ultimo) / 1000 || 0, 0.033); ultimo = now; tiempo += dt;
    if (est === "juega") actualizar(dt);
    else if (est === "gana") { S.parts.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 240 * dt; p.t -= dt; }); S.parts = S.parts.filter((p) => p.t > 0); S.casas.forEach((k) => (k.x -= velBase() * 0.5 * dt)); scroll += velBase() * 0.5 * dt; }
    else { S.nieve.forEach((n) => { n.y += n.v * dt; if (n.y > VH) n.y = -4; }); }
    pintar(); raf = requestAnimationFrame(bucle);
  }
  reiniciar(); raf = requestAnimationFrame(bucle);
  $("#r2-fin").addEventListener("click", () => G.ir("mapa"));
  $("#r2-otra").addEventListener("click", () => { reiniciar(); est = "juega"; velo.hidden = true; ultimo = performance.now(); $("#r2-fin").hidden = true; $("#r2-otra").hidden = true; });
  G.dbg = {
    get S() { return S; }, get est() { return est; }, soltar, puede, predecir, set dios(v) { dios = v; }, setY(v) { objY = v; }, get suave() { return suave; }, golpe,
    forzarObst() { S.obst.push({ t: "nube", x: SX, y: S.y, y0: S.y, vx: 0, r: 24 }); }
  };
  return () => { cancelAnimationFrame(raf); removeEventListener("keydown", kd); removeEventListener("keyup", ku); relojes.forEach(clearTimeout); G.dbg = null; };
} };
