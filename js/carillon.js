// Carillón de cascabeles: 8 rondas cada vez más largas y rápidas. Tienes 3 intentos; al terminar suena una melodía.
G.escenas.carillon = { titulo: "Carillón", montar(c) {
  const COL = ["#8b5cf6", "#ff9ccf", "#ffe08a", "#4f8cff"], FREQ = [523, 659, 784, 1047], RONDAS = 8;
  const MELODIA = [0, 1, 2, 3, 2, 1, 0, 0, 1, 2, 3, 3, 2, 1, 2, 0, 3, 2, 1, 0, 1, 2, 3, 3];
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Carillón de cascabeles</h2>' +
    '<p class="sub centro" id="k-guia">Mira la secuencia y repítela. Son ' + RONDAS + ' rondas, cada una más larga y más rápida.</p>' +
    '<p class="ronda centro" id="k-ronda">Ronda 0 de ' + RONDAS + '</p><p class="centro vidas-k" id="k-vidas"></p>' +
    '<div class="campanas" id="k-camp"></div>' +
    '<p class="sub centro peq">Con el sonido activado se oye mejor, pero se juega igual sin él.</p>' +
    '<div class="centro"><button class="btn" id="k-ini">' + ic("bell") + ' Empezar</button><button class="btn sec" id="k-ayuda" hidden>' + ic("wand") + ' Seguir sin presión</button><button class="btn sec" id="k-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>" +
    '<div id="k-res"></div>';
  const camp = COL.map((col, i) => {
    const b = el("button", "campana", ic("bell")); b.style.setProperty("--c", col); b.setAttribute("aria-label", "Campana " + (i + 1)); b.disabled = true;
    b.addEventListener("click", () => tocar(i)); $("#k-camp").appendChild(b); return b;
  });
  let sec = [], paso = 0, turno = false, vidas = 3, derrotas = 0, relojes = [], ronda = 0, suave = false;
  const t = (f, ms) => relojes.push(setTimeout(f, ms));
  const pintarVidas = () => { $("#k-vidas").innerHTML = Array.from({ length: 3 }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("bell") + "</span>").join(""); };
  const luz = (i, ms = 380) => { camp[i].classList.add("on"); tono(FREQ[i], 0, 0.45, "triangle"); G.vibrar(6); t(() => camp[i].classList.remove("on"), ms); };
  const bloquear = (v) => camp.forEach((b) => (b.disabled = v));
  function reproducir() {
    const vel = Math.max(240, 560 - ronda * 40) * (suave ? 1.25 : 1);
    turno = false; bloquear(true); paso = 0; $("#k-guia").textContent = "Mira con atención…";
    sec.forEach((v, k) => t(() => luz(v, vel * 0.7), 800 + k * vel));
    t(() => { turno = true; bloquear(false); $("#k-guia").textContent = "Tu turno."; }, 800 + sec.length * vel);
  }
  function nuevaRonda() {
    ronda++; sec = []; $("#k-ronda").textContent = "Ronda " + ronda + " de " + RONDAS;
    // Cada ronda: ronda+1 notas, y la secuencia vieja se conserva al reintentar.
    for (let i = 0; i < ronda + 1; i++) sec.push(Math.floor(Math.random() * 4));
    reproducir();
  }
  function tocar(i) {
    if (!turno) return; luz(i, 220);
    if (i !== sec[paso]) return fallar();
    paso++;
    if (paso === sec.length) {
      turno = false; bloquear(true); G.chispasEn($("#k-camp"), 8);
      if (ronda >= RONDAS) return t(final, 700);
      $("#k-guia").textContent = "¡Bien!"; G.sfx.ok(); t(nuevaRonda, 900);
    }
  }
  function fallar() {
    turno = false; bloquear(true); G.sfx.error(); G.vibrar(40); vidas--; pintarVidas();
    if (vidas > 0) {
      $("#k-guia").textContent = "Casi. Te quedan " + vidas + (vidas === 1 ? " intento" : " intentos") + ". Mira otra vez la misma secuencia.";
      t(reproducir, 1300); return;
    }
    derrotas++; if (derrotas >= 2) suave = true;
    $("#k-guia").textContent = "Llegaste a la ronda " + ronda + ". " + (derrotas >= 2 ? "Más lento esta vez." : "Otra vez, que sí se puede.");
    $("#k-ini").hidden = false; $("#k-ini").lastChild.textContent = " Reintentar"; ronda = 0; sec = [];
    if (derrotas >= 3) $("#k-ayuda").hidden = false;
  }
  function final() {
    $("#k-guia").textContent = "¡Las 8 rondas! Escucha."; G.listo("carillon"); G.premio("carillon");
    MELODIA.forEach((n, k) => t(() => { camp[n].classList.add("on"); tono(FREQ[n], 0, 0.5, "triangle"); t(() => camp[n].classList.remove("on"), 240); }, 600 + k * 300));
    t(() => {
      G.sfx.magia(); G.lluvia(40);
      $("#k-res").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">Carillón completo</span><h3>Todas las campanas sonaron</h3><p>Y ninguna desafinó. Hoy suena todo bonito, así que aprovecha.</p></div>';
      $("#k-fin").hidden = false; $("#k-res").scrollIntoView({ behavior: "smooth", block: "center" });
    }, 600 + MELODIA.length * 300 + 300);
  }
  $("#k-ini").addEventListener("click", () => { $("#k-ini").hidden = true; vidas = 3; pintarVidas(); G.sfx.tap(); ronda = 0; nuevaRonda(); });
  $("#k-ayuda").addEventListener("click", () => { G.listo("carillon"); G.aviso("Avanzaste. Puedes volver a intentarlo cuando quieras."); $("#k-fin").hidden = false; $("#k-ayuda").hidden = true; });
  $("#k-fin").addEventListener("click", () => G.ir("mapa"));
  pintarVidas(); G.dbg = { get sec() { return sec; }, get turno() { return turno; } };
  return () => { G.dbg = null; relojes.forEach(clearTimeout); };
} };
