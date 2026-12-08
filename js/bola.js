// Oráculo de la Luna: carga la bola tocando rápido; según la energía sale una respuesta graciosa o un cumplido dorado.
// Meta: descubrir 8 respuestas distintas (con al menos 3 doradas). Colección guardada en G.sel.bolaVistas.
G.escenas.bola = { titulo: "Oráculo de la Luna", montar(c) {
  const IDEAS = ["¿Será un buen año?", "¿Hoy toca playa?", "¿Hay que pedir pizza?", "¿Soy más dragón o más hada?", "¿Me conviene una siesta?"];
  // nivel: 0 común, 1 buena, 2 dorada
  const RESP = [
    ["f0", 0, "Las estrellas dicen que sí, pero con helado."],
    ["f1", 0, "Pregúntale a un gato. Ellos saben, pero no te van a contestar."],
    ["f2", 0, "Mejor mañana. La Luna está en pausa."],
    ["f3", 0, "Respuesta nublada. Pregunta otra vez, con más fe."],
    ["f4", 0, "Eso se arregla con una siesta y una playlist."],
    ["f5", 1, "Definitivamente sí. Hasta Júpiter está de acuerdo."],
    ["f6", 1, "Un dragón me dijo que sí, y con los dragones no se discute."],
    ["f7", 1, "Sí, aunque tendrás que improvisar. Y se te da increíble."],
    ["f8", 1, "El mar dice que sí. El mar nunca se equivoca."],
    ["f9", 1, "Todo apunta a que sí. Ve con estilo y algo morado."],
    ["d0", 2, "Dice la Luna que eres de las personas más lindas que ha visto brillar desde arriba."],
    ["d1", 2, "Eres muy inteligente, y lo mejor es que no lo presumes."],
    ["d2", 2, "Tu risa es de lo mejor que tiene este diciembre."],
    ["d3", 2, "Eres auténtica, y hoy en día eso vale oro."],
    ["d4", 2, "Con lo linda que eres, a esta bola le sobran razones para decirte que sí."],
    ["d5", 2, "Hablar contigo mejora el día. Eso no lo logra cualquiera, " + NOMBRE + "."]
  ];
  const META_TOTAL = 8, META_DOR = 3, GRANDES = ["comun", "buena", "dorada"];
  const vistas = new Set(Array.isArray(G.sel.bolaVistas) ? G.sel.bolaVistas : []);
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Oráculo de la Luna</h2>' +
    '<p class="sub centro" id="o-guia">Piensa una pregunta de sí o no. Luego carga la bola tocándola rápido: mientras más energía, mejor respuesta.</p>' +
    '<div id="o-pregunta"><input class="campo" id="o-q" maxlength="80" placeholder="Tu pregunta (opcional)" autocomplete="off"><div class="ideas" id="o-ideas"></div></div>' +
    '<p class="o-eco centro" id="o-eco" hidden></p>' +
    '<div class="bola-esc" id="o-esc"><span class="aura" id="o-aura"></span><button class="bola8" id="o-b" aria-label="Cargar la bola mágica"><span class="sombra8"></span><span class="ventana" id="o-v"><span class="resp8" id="o-r">' + ic("moon") + '</span></span></button></div>' +
    '<div class="energia" id="o-en" hidden><i id="o-bar"></i><span class="marca m1"></span><span class="marca m2"></span></div>' +
    '<p class="sub centro peq" id="o-nota"></p>' +
    '<div class="centro"><button class="btn" id="o-go">' + ic("wand") + ' Preguntar a la Luna</button><button class="btn sec" id="o-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>" +
    '<div id="o-card"></div>' +
    '<h3 class="centro">Libro de respuestas</h3><p class="sub centro peq" id="o-prog"></p><div class="libro-o" id="o-libro"></div>' +
    '<p class="sub centro peq">También puedes sacudir el celular para cargar.</p>';
  const esc = $("#o-esc"), bola = $("#o-b"), bar = $("#o-bar");
  let estado = "pregunta", e = 0, ultimoToque = 0, tiradas = 0, sinDorada = 0, raf = 0, prev = 0, ocupado = false, relojes = [];
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };
  IDEAS.forEach((q) => { const i = el("button", "chip chip-b", q); i.addEventListener("click", () => { $("#o-q").value = q; G.sfx.tap(); }); $("#o-ideas").appendChild(i); });

  function libro() {
    const L = $("#o-libro"); L.innerHTML = "";
    RESP.forEach(([id, n, txt]) => {
      const ok = vistas.has(id);
      const b = el("button", "slot-o n" + n + (ok ? " ok" : ""), ic(ok ? (n === 2 ? "star" : "sparkle") : "lock"));
      b.setAttribute("aria-label", ok ? "Respuesta descubierta" : "Respuesta sin descubrir");
      b.addEventListener("click", () => {
        G.sfx.tap();
        if (!ok) { G.aviso(n === 2 ? "Se descubre cargando la bola al máximo" : "Aún no ha salido esta respuesta"); return; }
        mostrar(id, n, txt, false);
      });
      L.appendChild(b);
    });
    const dor = RESP.filter((r) => r[1] === 2 && vistas.has(r[0])).length;
    $("#o-prog").textContent = vistas.size + " de " + RESP.length + " descubiertas · doradas " + dor + " de 6 · meta: " + META_TOTAL + " con al menos " + META_DOR + " doradas";
  }
  function mostrar(id, n, txt, nueva) {
    $("#o-card").innerHTML = '<div class="tarjeta resp-card n' + n + '"><span class="kicker">' + (n === 2 ? "Respuesta dorada" : n === 1 ? "Respuesta buena" : "Respuesta común") + (nueva ? " · nueva" : "") + "</span><p>" + txt + "</p></div>";
    $("#o-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  const contar = () => ({ tot: vistas.size, dor: RESP.filter((r) => r[1] === 2 && vistas.has(r[0])).length });

  function elegir(nivel) {
    // Cada 4 tiradas sin dorada se fuerza una dorada nueva (si quedan).
    const sinVer = (n) => RESP.filter((r) => r[1] === n && !vistas.has(r[0]));
    if (sinDorada >= 3 && sinVer(2).length) nivel = 2;
    let pool = sinVer(nivel);
    if (!pool.length) pool = RESP.filter((r) => r[1] === nivel && r[0] !== G._bolaUlt);   // ya vistas: repetir
    if (!pool.length) pool = RESP.filter((r) => r[1] === nivel);
    const r = pool[Math.floor(Math.random() * pool.length)]; G._bolaUlt = r[0]; return r;
  }
  function soltar() {
    if (estado !== "carga") return; estado = "revela"; cancelAnimationFrame(raf);
    const nivel = e >= 90 ? 2 : e >= 40 ? 1 : 0, antes = contar();
    const r = elegir(nivel); tiradas++; sinDorada = r[1] === 2 ? 0 : sinDorada + 1;
    const nueva = !vistas.has(r[0]); vistas.add(r[0]); G.sel.bolaVistas = [...vistas]; G.guardar();
    esc.classList.remove("cargando"); esc.style.setProperty("--e", 0); bola.classList.remove("agita"); $("#o-en").hidden = true;
    const rv = $("#o-r"); rv.classList.remove("ver"); $("#o-v").classList.toggle("dor", r[1] === 2);
    bola.classList.add("explota"); G.chispasEn(bola, r[1] === 2 ? 26 : 12); r[1] === 2 ? G.sfx.magia() : G.sfx.ok(); G.vibrar(r[1] === 2 ? [30, 40, 60] : 25);
    if (r[1] === 2) G.lluvia(14);
    t(() => {
      bola.classList.remove("explota"); rv.innerHTML = ic(r[1] === 2 ? "star" : r[1] === 1 ? "sparkle" : "moon"); rv.classList.add("ver");
      mostrar(r[0], r[1], r[2], nueva); libro();
      const d = contar();
      if (d.tot >= META_TOTAL && d.dor >= META_DOR) {
        G.listo("bola", { dorada: d.dor === 6 }); G.premio("bola");
        $("#o-fin").hidden = false; $("#o-guia").textContent = d.dor === 6 ? "Descubriste todos los cumplidos de la Luna." : "Meta cumplida. Aún puedes buscar las respuestas que faltan.";
      } else $("#o-guia").textContent = "Respuesta " + d.tot + " de " + META_TOTAL + " (doradas " + Math.min(d.dor, META_DOR) + " de " + META_DOR + "). Pregunta otra vez.";
      if (nueva && antes.tot === d.tot - 1 && d.dor === 6) G.aviso("Las 6 doradas: la Luna te adora");
      estado = "pregunta"; ocupado = false; $("#o-go").hidden = false; $("#o-go").lastChild.textContent = " Preguntar otra vez"; $("#o-pregunta").hidden = false; $("#o-eco").hidden = true;
    }, reducido ? 80 : 700);
  }
  function tocar() {
    if (estado !== "carga") return;
    e = Math.min(100, e + 9); ultimoToque = performance.now(); G.sfx.nota(Math.floor(e / 12)); G.vibrar(5);
    bola.classList.remove("pulsa"); void bola.offsetWidth; bola.classList.add("pulsa");
    if (e >= 100) soltar();
  }
  function bucle(now) {
    const dt = Math.min((now - prev) / 1000 || 0, 0.05); prev = now;
    if (estado === "carga") {
      e = Math.max(0, e - 30 * dt);
      if (e > 6 && now - ultimoToque > 900) return soltar();
      esc.style.setProperty("--e", (e / 100).toFixed(3)); bar.style.width = e + "%";
      const nv = e >= 90 ? "dorada" : e >= 40 ? "buena" : "comun"; $("#o-en").dataset.n = nv;
      $("#o-nota").textContent = e < 40 ? "Más rápido…" : e < 90 ? "¡Casi! Sigue tocando" : "¡Al máximo!";
      bola.classList.toggle("agita", e > 15);
    }
    raf = requestAnimationFrame(bucle);
  }
  function empezar() {
    if (estado !== "pregunta" || ocupado) return; ocupado = true; estado = "carga"; e = 0; ultimoToque = performance.now(); prev = performance.now();
    const q = $("#o-q").value.trim(); $("#o-eco").textContent = q ? "“" + q + "”" : "La Luna escucha tu pregunta en silencio…"; $("#o-eco").hidden = false;
    $("#o-pregunta").hidden = true; $("#o-go").hidden = true; $("#o-en").hidden = false; $("#o-card").innerHTML = "";
    $("#o-r").classList.remove("ver"); $("#o-r").innerHTML = ic("moon"); esc.classList.add("cargando"); $("#o-guia").textContent = "¡Toca la bola rápido para cargarla!";
    G.sfx.tap(); raf = requestAnimationFrame(bucle);
  }
  $("#o-go").addEventListener("click", empezar);
  bola.addEventListener("click", () => { if (estado === "pregunta") empezar(); else tocar(); });
  let ult = 0;
  const mov = (ev) => { const a = ev.accelerationIncludingGravity; if (!a) return; const f = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0); if (f > 30 && Date.now() - ult > 120) { ult = Date.now(); if (estado === "pregunta" && !ocupado) empezar(); else tocar(); } };
  addEventListener("devicemotion", mov);
  $("#o-fin").addEventListener("click", () => G.ir("mapa"));
  const d0 = contar(); if (d0.tot >= META_TOTAL && d0.dor >= META_DOR) $("#o-fin").hidden = false;
  libro();
  G.dbg = { get estado() { return estado; }, get energia() { return e; }, setE(v) { e = v; }, tocar, vistas, RESP };
  return () => { cancelAnimationFrame(raf); removeEventListener("devicemotion", mov); relojes.forEach(clearTimeout); G.dbg = null; };
} };
