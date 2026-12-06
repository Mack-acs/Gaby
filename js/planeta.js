// Tu planeta: sistema solar en órbita + quiz + resultado con dato real.
G.escenas.planeta = { titulo: "Tu planeta", montar(c) {
  let paso = 0, pt = {};
  const orbitas = ["venus", "marte", "jupiter", "saturno", "neptuno"].map((k, i) =>
    '<span class="orbita" style="--r:' + (46 + i * 26) + "px;--d:" + (7 + i * 5) + 's"><i style="background:' + PLANETAS[k].g + '"></i></span>').join("");
  c.innerHTML = '<div class="sistema" aria-hidden="true"><span class="sol"></span>' + orbitas + '</div><div id="pl-cont"></div>';
  const cont = $("#pl-cont");

  function pregunta() {
    const [q, o] = PREGS[paso];
    cont.innerHTML = '<div class="prog">' + PREGS.map((_, k) => '<i class="' + (k <= paso ? "h" : "") + '"></i>').join("") + "</div><h2 class='centro'>" + q + '</h2><div class="opts"></div>';
    o.forEach(([t, p], k) => {
      const b = el("button", "opt", t);
      b.style.animationDelay = k * 0.1 + "s";
      b.addEventListener("click", () => { G.sfx.tap(); G.vibrar(8); pt[p] = (pt[p] || 0) + 1; paso++; paso < PREGS.length ? pregunta() : resultado(); });
      $(".opts", cont).appendChild(b);
    });
  }
  function resultado() {
    const k = Object.keys(pt).sort((a, b) => pt[b] - pt[a])[0], p = PLANETAS[k];
    G.sel.planeta = p.n; G.listo("planeta"); G.sfx.magia(); G.lluvia(14);
    cont.innerHTML =
      '<p class="kicker centro">Tu planeta es</p>' +
      '<div class="planeta' + (p.anillo ? " anillo" : "") + '" style="background:' + p.c + ";--g:" + p.g + '"><span class="satelite">' + ic("moon") + "</span></div>" +
      '<h1 class="centro">' + p.n + "</h1>" +
      '<div class="centro">' + p.claves.map((x) => '<span class="chip">' + x + "</span>").join("") + "</div>" +
      '<div class="tarjeta">' + p.t + "</div>" +
      '<div class="tarjeta dato"><span class="kicker">Dato real</span><p>' + p.dato + "</p></div>" +
      '<div class="centro"><button class="btn sec" id="otra">' + ic("refresh") + ' Repetir</button><button class="btn" id="vm">' + ic("compass") + " Volver al mapa</button></div>";
    $("#otra").addEventListener("click", () => { paso = 0; pt = {}; pregunta(); });
    $("#vm").addEventListener("click", () => G.ir("mapa"));
  }
  pregunta();
} };
