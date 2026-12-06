// Carillón de cascabeles: repite la secuencia de luces y sonidos, cada ronda suma una nota.
G.escenas.carillon = { titulo: "Carillón", montar(c) {
  const COL = ["#8b5cf6", "#ff9ccf", "#ffe08a", "#4f8cff"];
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Carillón de cascabeles</h2>' +
    '<p class="sub centro" id="k-guia">Mira la secuencia y repítela. Cada ronda suma una nota.</p>' +
    '<p class="ronda centro" id="k-ronda">Ronda 0</p>' +
    '<div class="campanas" id="k-camp"></div>' +
    '<p class="sub centro peq">Con el sonido activado se oye mejor, pero se juega igual sin él.</p>' +
    '<div class="centro"><button class="btn" id="k-ini">' + ic("bell") + ' Empezar</button><button class="btn sec" id="k-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const camp = COL.map((col, i) => {
    const b = el("button", "campana", ic("bell")); b.style.setProperty("--c", col); b.setAttribute("aria-label", "Campana " + (i + 1)); b.disabled = true;
    b.addEventListener("click", () => tocar(i)); $("#k-camp").appendChild(b); return b;
  });
  let sec = [], paso = 0, turno = false, fallos = 0, relojes = [];
  const t = (f, ms) => relojes.push(setTimeout(f, ms));
  const luz = (i, ms = 380) => { camp[i].classList.add("on"); G.sfx.nota(i * 2); t(() => camp[i].classList.remove("on"), ms); };
  function ronda() {
    sec.push(Math.floor(Math.random() * 4)); paso = 0; turno = false;
    $("#k-ronda").textContent = "Ronda " + sec.length; $("#k-guia").textContent = "Mira con atención…";
    camp.forEach((b) => (b.disabled = true));
    const vel = Math.max(300, 560 - sec.length * 22);
    sec.forEach((v, k) => t(() => luz(v, vel * 0.7), 700 + k * vel));
    t(() => { turno = true; camp.forEach((b) => (b.disabled = false)); $("#k-guia").textContent = "Tu turno."; }, 700 + sec.length * vel);
  }
  function tocar(i) {
    if (!turno) return; luz(i, 220); G.vibrar(8);
    if (i !== sec[paso]) return fallar();
    paso++;
    if (paso === sec.length) {
      turno = false; camp.forEach((b) => (b.disabled = true)); G.chispasEn($("#k-camp"), 8);
      if (sec.length >= 5) { G.listo("carillon"); $("#k-fin").hidden = false; }
      if (sec.length >= 7) G.premio("carillon");
      $("#k-guia").textContent = "¡Bien!"; t(ronda, 900);
    }
  }
  function fallar() {
    turno = false; fallos++; G.sfx.error(); camp.forEach((b) => (b.disabled = true));
    const alcanzo = sec.length - 1;
    $("#k-guia").textContent = alcanzo > 0 ? "Llegaste a la ronda " + alcanzo + ". Otra vez, que sí se puede." : "Casi. Otra vez.";
    if (fallos >= 3) { G.listo("carillon"); $("#k-fin").hidden = false; }
    sec = []; $("#k-ini").hidden = false; $("#k-ini").lastChild.textContent = " Reintentar";
  }
  $("#k-ini").addEventListener("click", () => { $("#k-ini").hidden = true; sec = []; G.sfx.tap(); ronda(); });
  $("#k-fin").addEventListener("click", () => G.ir("mapa"));
  return () => relojes.forEach(clearTimeout);
} };
