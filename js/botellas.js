// Botellas al mar: juego de pesca. Toca el mar para lanzar el anzuelo, atrapa las 5 botellas brillantes,
// esquiva medusas y botas viejas. 3 vidas y tiempo límite. Cada botella trae un cumplido y una pregunta.
const CUMPLIDOS_BOT = [
  "Hay personas que entran a un lugar y el ambiente cambia. Tú eres de esas, y lo mejor es que no lo haces a propósito.",
  "Eres muy linda, Gaby. Y lo digo sin exagerar: de las que uno voltea a ver dos veces.",
  "Tu forma de preguntar cosas raras vuelve interesante cualquier conversación. Ojalá nunca la pierdas.",
  "Tienes una risa que se contagia y un humor que da gusto. Hacer reír a alguien así es un lujo.",
  "Eres lista, curiosa y distinta a todos. Esa mezcla es difícil de encontrar y te queda increíble."
];
G.escenas.botellas = { titulo: "Botellas al mar", montar(c) {
  const W = 360, H = 420, MAR = 90, META = 5, TIEMPO = 75;
  c.innerHTML =
    '<h2 class="centro">Botellas al mar</h2><p class="sub centro" id="b-guia">Toca el mar para lanzar el anzuelo. Atrapa las 5 botellas brillantes.</p>' +
    '<div class="hud-b"><span id="b-vidas"></span><span class="chip" id="b-cuenta"></span><span class="chip" id="b-est"></span></div>' +
    '<div class="tiempo"><i id="b-t"></i></div>' +
    '<div class="lienzo pesca" id="b-caja"><canvas id="b-cv" width="' + W + '" height="' + H + '"></canvas>' +
    '<div class="velo" id="b-velo"><div class="glifo grande">' + ic("bottle") + '</div><h3 id="b-tit">Pesca de botellas</h3><p id="b-msg">Atrapa 5 botellas. Las medusas te quitan una vida y las botas viejas te hacen perder tiempo.</p><small id="b-sub">Toca para empezar</small></div></div>' +
    '<div class="centro"><button class="btn" id="b-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const cv = $("#b-cv"), x = cv.getContext("2d"), caja = $("#b-caja"), velo = $("#b-velo");
  let est = "espera", objs, barco, anz, vidas, perdidas, atrapadas, estrellas, restante, cola, tiempo = 0, raf, ultimo = 0, derrotas = G.sel.botDerrotas || 0, suave = derrotas >= 2, tn = 0, relojes = [];
  const burbujas = []; for (let i = 0; i < 24; i++) burbujas.push([azar(0, W), azar(MAR, H), azar(1, 3), azar(8, 22)]);
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };
  const vel = () => 1 + Math.min(0.7, (TIEMPO - restante) / TIEMPO * 0.7);

  function nuevoObj(tipo, fuera) {
    const dir = Math.random() < 0.5 ? 1 : -1, y = tipo === "medusa" ? azar(150, 330) : azar(140, H - 40);
    const base = { tipo, y, y0: y, dir, x: fuera ? (dir > 0 ? -40 : W + 40) : azar(30, W - 30), fase: azar(0, 6), r: tipo === "botella" ? 17 : tipo === "medusa" ? 18 : 15 };
    base.v = tipo === "botella" ? azar(30, 60) : tipo === "estrella" ? azar(20, 45) : tipo === "medusa" ? azar(25, 45) * (suave ? 0.6 : 1) : azar(35, 60);
    return base;
  }
  function poblar() {
    const nb = Math.min(3, META - atrapadas - objs.filter((o) => o.tipo === "botella").length + objs.filter((o) => o.tipo === "botella").length);
    const cuenta = (tp) => objs.filter((o) => o.tipo === tp).length;
    const falta = META - atrapadas, quiero = { botella: Math.min(3, falta), estrella: 3, medusa: Math.min(5, (suave ? 1 : 2) + Math.floor((TIEMPO - restante) / 20)), bota: 2 };
    Object.keys(quiero).forEach((tp) => { while (cuenta(tp) < quiero[tp]) objs.push(nuevoObj(tp, false)); });
    return nb;
  }
  function reiniciar() {
    objs = []; barco = { x: W / 2, meta: W / 2, lanzar: false }; anz = { est: "quieto", y: 64, x: W / 2, cogido: null };
    vidas = 3; perdidas = 0; atrapadas = 0; estrellas = 0; restante = TIEMPO * (suave ? 1.4 : 1); cola = baraja([0, 1, 2, 3, 4]);
    G.resp = G.resp.filter((r) => !BOTELLAS.some((b) => b.corto === r[0])); poblar(); hud();
  }
  function hud() {
    $("#b-vidas").innerHTML = Array.from({ length: 3 }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("fish") + "</span>").join("");
    $("#b-cuenta").innerHTML = ic("bottle") + " " + atrapadas + " de " + META; $("#b-est").innerHTML = ic("star") + " " + estrellas;
    const b = $("#b-t"); b.style.width = Math.max(0, restante / (TIEMPO * (suave ? 1.4 : 1)) * 100) + "%"; b.classList.toggle("poco", restante < 15);
  }
  function comenzar() { if (est !== "espera") return; est = "juega"; velo.hidden = true; ultimo = performance.now(); }
  caja.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (est === "espera") return comenzar();
    if (est !== "juega" || anz.est !== "quieto" || barco.lanzar) return;
    const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
    barco.meta = Math.max(24, Math.min(W - 24, px)); barco.lanzar = true; G.sfx.tap();
  });

  function atrapar(o) {
    anz.cogido = o; anz.est = "sube"; objs.splice(objs.indexOf(o), 1);
    if (o.tipo === "medusa") perderVida("¡Medusa! Zas, te picó.");
    else if (o.tipo === "bota") { restante = Math.max(0, restante - 5); G.sfx.error(); G.aviso("Una bota vieja. Cinco segundos menos."); }
    else if (o.tipo === "estrella") { estrellas++; G.sfx.nota(estrellas); G.chispas(cv.getBoundingClientRect().left + o.x / W * cv.getBoundingClientRect().width, cv.getBoundingClientRect().top + 120, 5); }
    else G.sfx.ok();
    hud();
  }
  function perderVida(msg) {
    vidas--; perdidas++; G.sfx.error(); G.vibrar(50); G.aviso(msg); hud();
    if (vidas <= 0) { est = "fin"; t(() => perder("Te quedaste sin vidas."), 500); }
  }
  function perder(msg) {
    derrotas++; G.sel.botDerrotas = derrotas; G.guardar(); if (derrotas >= 2) suave = true;
    est = "fin"; $("#b-tit").textContent = msg;
    $("#b-msg").textContent = "Llevabas " + atrapadas + " de " + META + " botellas. " + (suave ? "Modo suave activado: más tiempo y medusas más lentas. " : "") + "Empezamos de cero, con el mar renovado.";
    $("#b-sub").textContent = "Toca para reintentar"; velo.hidden = false;
    const f = () => { velo.removeEventListener("pointerdown", f); reiniciar(); est = "juega"; velo.hidden = true; ultimo = performance.now(); };
    t(() => velo.addEventListener("pointerdown", f), 400);
  }
  function ganar() {
    est = "fin"; const dorada = perdidas === 0; G.listo("botellas", { dorada }); G.premio("mar"); G.sfx.magia(); G.lluvia(24);
    $("#b-tit").textContent = "¡Pesca completa!";
    $("#b-msg").textContent = "Atrapaste las 5 botellas con " + vidas + (vidas === 1 ? " vida" : " vidas") + " y " + estrellas + " estrellas de mar. Quedaron " + Math.ceil(restante) + " segundos en el reloj." + (dorada ? " Sin una sola picadura: carta dorada." : "");
    $("#b-sub").textContent = ""; velo.hidden = false; $("#b-fin").hidden = false; $("#b-guia").textContent = "Todas las botellas están a salvo.";
  }

  function abrir(o) {
    est = "pausa"; const k = cola.shift(), q = BOTELLAS[k];
    const m = el("div", "modal-b", '<div class="pergamino"><span class="kicker">Mensaje en la botella</span><p class="cumpl-b">' + CUMPLIDOS_BOT[k] + "</p><h3>" + q.q + '</h3><div class="resp"></div><p class="reaccion" id="reac"></p><button class="btn" id="guardar" disabled>Guardar en la arena ' + ic("shell") + "</button></div>");
    q.op.forEach(([txt, rta]) => {
      const b = el("button", "opt", txt);
      b.addEventListener("click", () => { G.sfx.nota(2); $(".resp", m).querySelectorAll(".opt").forEach((z) => z.classList.remove("sel")); b.classList.add("sel"); $("#reac", m).textContent = rta; $("#guardar", m).disabled = false; m._r = [q.corto, txt]; });
      $(".resp", m).appendChild(b);
    });
    $("#guardar", m).addEventListener("click", () => {
      G.resp.push(m._r); atrapadas++; m.remove(); G.sfx.ok(); hud(); anz.cogido = null;
      if (atrapadas >= META) return ganar();
      $("#b-guia").textContent = "Quedan " + (META - atrapadas) + " botellas flotando."; est = "juega"; ultimo = performance.now(); poblar();
    });
    document.body.appendChild(m);
  }

  function paso(dt) {
    tiempo += dt; const v = vel();
    restante -= dt; if (restante <= 0) { restante = 0; hud(); est = "fin"; return perder("Se acabó el tiempo."); }
    objs.forEach((o) => {
      o.x += o.dir * o.v * v * dt; o.fase += dt * 2;
      if (o.tipo === "medusa") o.y = o.y0 + Math.sin(o.fase) * 22; else if (o.tipo === "botella") o.y = o.y0 + Math.sin(o.fase) * 6; else o.y = o.y0 + Math.sin(o.fase * 0.7) * 4;
      if ((o.dir > 0 && o.x > W + 40) || (o.dir < 0 && o.x < -40)) { o.dir *= -1; o.y0 = o.tipo === "medusa" ? azar(150, 330) : azar(140, H - 40); }
    });
    if (Math.floor(tiempo * 0.05) !== tn) { tn = Math.floor(tiempo * 0.05); poblar(); }
    // barco y anzuelo
    const d = barco.meta - barco.x; barco.x += Math.sign(d) * Math.min(Math.abs(d), 460 * dt);
    if (anz.est === "quieto") { anz.x = barco.x; anz.y = 64; if (barco.lanzar && Math.abs(d) < 3) { barco.lanzar = false; anz.est = "baja"; } }
    else if (anz.est === "baja") {
      anz.y += 280 * dt; anz.x = barco.x;
      const o = objs.find((q) => Math.hypot(q.x - anz.x, q.y - anz.y) < q.r + 7);
      if (o) atrapar(o); else if (anz.y >= H - 14) anz.est = "sube";
    } else if (anz.est === "sube") {
      anz.y -= 340 * dt; if (anz.cogido) { anz.cogido.x = anz.x; anz.cogido.y = anz.y + 10; }
      if (anz.y <= 64) {
        anz.y = 64; anz.est = "quieto"; const o = anz.cogido;
        if (o && o.tipo === "botella") { G.chispasEn(cv, 12); abrir(o); } else anz.cogido = null;
        hud();
      }
    }
    if (anz.est === "quieto" && !barco.lanzar) hud();
  }

  // ---- Dibujo ----
  function botella(px, py, r, brillo) {
    x.save(); x.translate(px, py); x.rotate(Math.sin(brillo) * 0.25);
    const g = x.createRadialGradient(0, 0, 4, 0, 0, 34); g.addColorStop(0, "#ffe08aaa"); g.addColorStop(1, "#ffe08a00"); x.fillStyle = g; x.fillRect(-34, -34, 68, 68);
    x.fillStyle = "#cdeeff"; x.strokeStyle = "#ffffffcc"; x.lineWidth = 2;
    x.beginPath(); x.moveTo(-5, -17); x.lineTo(5, -17); x.lineTo(5, -8); x.lineTo(10, -2); x.lineTo(10, 14); x.quadraticCurveTo(10, 18, 6, 18); x.lineTo(-6, 18); x.quadraticCurveTo(-10, 18, -10, 14); x.lineTo(-10, -2); x.lineTo(-5, -8); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = "#b07a4a"; x.fillRect(-4, -21, 8, 5); x.fillStyle = "#fff6d0"; x.fillRect(-5, -2, 10, 12); x.restore();
  }
  function estrella(px, py, r, a) {
    x.save(); x.translate(px, py); x.rotate(a); x.beginPath();
    for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; x.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); }
    x.closePath(); x.fillStyle = "#ff9f6e"; x.fill(); x.fillStyle = "#ffd0a8"; x.beginPath(); x.arc(0, 0, 3, 0, 7); x.fill(); x.restore();
  }
  function medusa(px, py, f) {
    x.save(); x.translate(px, py); x.strokeStyle = "#ff9ccf"; x.lineWidth = 2.5; x.lineCap = "round";
    for (let i = -2; i <= 2; i++) { x.beginPath(); x.moveTo(i * 5, 4); x.quadraticCurveTo(i * 5 + Math.sin(f + i) * 5, 14, i * 5 + Math.sin(f * 1.3 + i) * 4, 24); x.stroke(); }
    x.fillStyle = "#e07ad0cc"; x.beginPath(); x.ellipse(0, 2, 18, 15 + Math.sin(f * 2) * 2, 0, Math.PI, 0); x.closePath(); x.fill();
    x.fillStyle = "#fff"; x.beginPath(); x.arc(-6, -4, 2, 0, 7); x.arc(6, -4, 2, 0, 7); x.fill(); x.restore();
  }
  function bota(px, py) {
    x.save(); x.translate(px, py); x.rotate(0.3); x.fillStyle = "#6b4a2e"; x.beginPath(); x.moveTo(-8, -14); x.lineTo(6, -14); x.lineTo(6, 2); x.lineTo(16, 6); x.lineTo(16, 14); x.lineTo(-8, 14); x.closePath(); x.fill();
    x.fillStyle = "#4a3320"; x.fillRect(-8, 10, 24, 4); x.fillStyle = "#8a6a48"; x.fillRect(-8, -14, 14, 4); x.restore();
  }
  function pintar() {
    const cielo = x.createLinearGradient(0, 0, 0, MAR); cielo.addColorStop(0, "#150a38"); cielo.addColorStop(1, "#8a3f9a"); x.fillStyle = cielo; x.fillRect(0, 0, W, MAR + 4);
    x.fillStyle = "#fff3c9"; x.beginPath(); x.arc(300, 34, 16, 0, 7); x.fill();
    const mar = x.createLinearGradient(0, MAR, 0, H); mar.addColorStop(0, "#3a6fe0"); mar.addColorStop(0.5, "#233f9e"); mar.addColorStop(1, "#0f1b55"); x.fillStyle = mar; x.fillRect(0, MAR, W, H - MAR);
    x.strokeStyle = "#ffffff66"; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= W; i += 10) x.lineTo(i, MAR + Math.sin(i / 14 + tiempo * 2) * 3); x.stroke();
    burbujas.forEach((b) => { const yy = ((b[1] - tiempo * 8 * b[2]) % (H - MAR) + (H - MAR)) % (H - MAR) + MAR; x.globalAlpha = 0.25; x.fillStyle = "#fff"; x.beginPath(); x.arc(b[0] + Math.sin(tiempo + b[3]) * 4, yy, b[2], 0, 7); x.fill(); }); x.globalAlpha = 1;
    if (!objs) return;
    // linea y anzuelo
    x.strokeStyle = "#ffffffcc"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(barco.x, 60); x.lineTo(anz.x, anz.y); x.stroke();
    x.strokeStyle = "#ffe08a"; x.lineWidth = 3; x.beginPath(); x.arc(anz.x, anz.y + 5, 5, 0, Math.PI * 1.4); x.stroke();
    objs.forEach((o) => { if (o.tipo === "botella") botella(o.x, o.y, o.r, o.fase); else if (o.tipo === "estrella") estrella(o.x, o.y, 15, o.fase * 0.3); else if (o.tipo === "medusa") medusa(o.x, o.y, o.fase); else bota(o.x, o.y); });
    if (anz.cogido) { const o = anz.cogido; if (o.tipo === "botella") botella(o.x, o.y, o.r, o.fase); else if (o.tipo === "estrella") estrella(o.x, o.y, 15, o.fase); else if (o.tipo === "medusa") medusa(o.x, o.y, o.fase); else bota(o.x, o.y); }
    // barco
    x.save(); x.translate(barco.x, 52 + Math.sin(tiempo * 2) * 2); x.fillStyle = "#e4d2ff"; x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(18, 14); x.lineTo(-18, 14); x.closePath(); x.fill();
    x.fillStyle = "#8b5cf6"; x.fillRect(-26, 0, 52, 4); x.fillStyle = "#ffe08a"; x.fillRect(-2, -22, 3, 22); x.fillStyle = "#ff9ccf"; x.beginPath(); x.moveTo(1, -22); x.lineTo(16, -14); x.lineTo(1, -8); x.fill(); x.restore();
  }
  function bucle(now) {
    const dt = Math.min((now - ultimo) / 1000 || 0, 0.05); ultimo = now; if (est === "juega") paso(dt); else tiempo += dt;
    pintar(); raf = requestAnimationFrame(bucle);
  }
  reiniciar(); raf = requestAnimationFrame(bucle);
  $("#b-fin").addEventListener("click", () => G.ir("mapa"));
  G.dbg = { get est() { return est; }, get objs() { return objs; }, get vidas() { return vidas; }, get atrapadas() { return atrapadas; }, barco: () => barco, anz: () => anz,
    colocar(tipo) { objs.push(Object.assign(nuevoObj(tipo, false), { x: 150, y: 200, y0: 200, v: 0 })); barco.meta = 150; barco.lanzar = true; },
    quitar(tipo) { objs = objs.filter((o) => o.tipo !== tipo); },
    fijar(r) { restante = r; } };
  return () => { cancelAnimationFrame(raf); relojes.forEach(clearTimeout); document.querySelectorAll(".modal-b").forEach((n) => n.remove()); G.dbg = null; };
} };
