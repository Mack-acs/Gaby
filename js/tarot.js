// Tarot: barajar, elegir tres cartas del abanico y voltearlas con efecto holográfico.
G.escenas.tarot = { titulo: "Tarot", montar(c) {
  const mazoDatos = baraja(CARTAS).slice(0, 9);
  c.innerHTML =
    '<p class="kicker centro">Tirada de tres cartas</p><h2 class="centro">Pasado, presente y futuro</h2>' +
    '<p class="sub centro" id="t-guia">Toca el mazo para barajar.</p>' +
    '<div class="slots" id="slots">' + POSICIONES.map((p) => '<div class="slot"><small>' + p + '</small><div class="hueco"></div></div>').join("") + "</div>" +
    '<div class="mazo" id="mazo"></div><div id="lecturas"></div>' +
    '<div class="centro"><button class="btn" id="t-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const mazo = $("#mazo"), guia = $("#t-guia");
  let fase = "inicio", elegidas = 0, vistas = 0;
  const naipes = mazoDatos.map((d, i) => {
    const b = el("button", "naipe", '<span class="dorso">' + ic("moon") + "</span>");
    b.setAttribute("aria-label", "Carta del mazo");
    b.style.setProperty("--x", (i - 4) * 0.8 + "px"); b.style.setProperty("--y", -i * 0.8 + "px"); b.style.setProperty("--r", "0deg");
    b.addEventListener("click", () => {
      if (fase === "inicio") return barajar();
      if (fase !== "abanico" || b.classList.contains("ido")) return;
      elegir(b, d);
    });
    mazo.appendChild(b); return b;
  });
  let relojes = [];
  const t = (f, ms) => relojes.push(setTimeout(f, ms));

  function barajar() {
    fase = "baraja"; guia.textContent = "Barajando…"; G.sfx.tap();
    for (let r = 0; r < 6; r++) t(() => { G.sfx.tap(); naipes.forEach((n) => { n.style.setProperty("--x", azar(-70, 70) + "px"); n.style.setProperty("--r", azar(-22, 22) + "deg"); n.style.setProperty("--y", azar(-12, 12) + "px"); }); }, r * 230);
    t(() => {
      naipes.forEach((n, i) => { n.style.setProperty("--x", (i - 4) * 33 + "px"); n.style.setProperty("--r", (i - 4) * 7 + "deg"); n.style.setProperty("--y", Math.pow(i - 4, 2) * 2.2 + "px"); n.classList.add("abierto"); });
      fase = "abanico"; guia.textContent = "Elige tres cartas con la intuición."; G.sfx.magia();
    }, 1600);
  }
  function elegir(b, d) {
    const hueco = $$slot(elegidas);
    b.classList.add("ido"); elegidas++; G.sfx.nota(elegidas); G.vibrar(12);
    const mini = el("button", "carta-slot", '<span class="giro"><span class="dorso">' + ic("moon") + '</span><span class="cara"><i class="icono">' + ic(d.i) + '</i><b>' + d.n + '</b></span></span><span class="brillo"></span>');
    mini.setAttribute("aria-label", POSICIONES[elegidas - 1] + ": carta boca abajo");
    mini.dataset.k = elegidas - 1; mini._d = d; hueco.appendChild(mini);
    mini.addEventListener("click", () => voltear(mini));
    mini.addEventListener("pointermove", (e) => {
      if (!mini.classList.contains("v")) return;
      const r = mini.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      mini.style.setProperty("--ry", (x - .5) * 28 + "deg"); mini.style.setProperty("--rx", (.5 - y) * 22 + "deg");
      mini.style.setProperty("--mx", x * 100 + "%"); mini.style.setProperty("--my", y * 100 + "%");
    });
    mini.addEventListener("pointerleave", () => { mini.style.setProperty("--ry", "0deg"); mini.style.setProperty("--rx", "0deg"); });
    if (elegidas < 3) guia.textContent = "Llevas " + elegidas + " de 3.";
    else { fase = "voltear"; guia.textContent = "Toca tus cartas, en orden, para voltearlas."; mazo.classList.add("recoge"); mazo.querySelectorAll(".naipe").forEach((n) => (n.disabled = true)); marcarSiguiente(); }
  }
  function $$slot(k) { return $("#slots").children[k].querySelector(".hueco"); }
  function marcarSiguiente() { document.querySelectorAll(".carta-slot").forEach((m) => m.classList.toggle("sigue", +m.dataset.k === vistas && !m.classList.contains("v"))); }
  function voltear(m) {
    if (fase !== "voltear" || +m.dataset.k !== vistas || m.classList.contains("v")) return;
    m.classList.add("v"); const d = m._d; G.vistas.add(d.n); G.guardar(); vistas++; G.sfx.magia(); G.chispasEn(m, 12); marcarSiguiente();
    const L = el("div", "tarjeta lectura-t",
      '<span class="kicker">' + POSICIONES[+m.dataset.k] + "</span><h3>" + ic(d.i) + " " + d.n + "</h3><p>" + d.t + "</p>" +
      d.k.map((x) => '<span class="chip">' + x + "</span>").join(""));
    $("#lecturas").appendChild(L); L.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (vistas === 3) { G.sel.carta = document.querySelectorAll(".carta-slot")[1]._d.n; G.listo("tarot"); G.premio("tarot"); guia.textContent = "Esa es tu tirada."; $("#t-fin").hidden = false; G.lluvia(12); }
  }
  $("#t-fin").addEventListener("click", () => G.ir("mapa"));
  return () => relojes.forEach(clearTimeout);
} };
