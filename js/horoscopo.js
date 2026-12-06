// Horóscopo de Cáncer: tres medidores que se llenan al tocarlos, datos y mensajes de la Luna.
G.escenas.horoscopo = { titulo: "Horóscopo", montar(c) {
  c.innerHTML =
    '<div class="centro"><div class="glifo grande">' + ic("cancer") + '</div><h2>Cáncer</h2><p class="sub">24 de junio</p></div>' +
    '<div class="datos-c">' + DATOS_CANCER.map(([a, b]) => "<span class='chip'><b>" + a + ":</b> " + b + "</span>").join("") + "</div>" +
    '<p class="sub centro" id="h-guia">Toca cada medidor para leer tu día.</p><div class="medidores" id="med"></div><div id="h-txt"></div>' +
    '<div class="tarjeta luna-msg"><span class="kicker">Mensaje de la Luna</span><p id="h-luna">Toca el botón para recibir uno.</p><button class="btn sec" id="h-btn">' + ic("moon") + " Pedir mensaje</button></div>" +
    '<div class="centro"><button class="btn" id="h-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  let vistos = 0, ult = -1;
  HORO.forEach((h) => {
    const m = el("button", "medidor",
      '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="fondo" cx="50" cy="50" r="42"/><circle class="valor" cx="50" cy="50" r="42" pathLength="100"/></svg><span class="ico">' + ic(h.i) + '</span><b class="num"></b><small>' + h.n + "</small>");
    m.addEventListener("click", () => {
      if (m.classList.contains("on")) return; m.classList.add("on"); G.sfx.nota(vistos + 2); G.vibrar(10); G.chispasEn(m, 8);
      $(".valor", m).style.strokeDashoffset = 100 - h.v; $(".num", m).textContent = h.v + "%";
      $("#h-txt").insertAdjacentHTML("beforeend", '<div class="tarjeta"><span class="kicker">' + h.n + "</span><p>" + h.t + "</p></div>");
      vistos++; if (vistos === 3) { G.listo("horoscopo"); G.sfx.magia(); G.lluvia(12); $("#h-fin").hidden = false; $("#h-guia").textContent = "Tu día está leído."; }
    });
    $("#med").appendChild(m);
  });
  $("#h-btn").addEventListener("click", () => { let k; do k = Math.floor(Math.random() * MENSAJES_LUNA.length); while (k === ult); ult = k; $("#h-luna").textContent = MENSAJES_LUNA[k]; G.sfx.magia(); G.chispasEn($("#h-btn"), 8); });
  $("#h-fin").addEventListener("click", () => G.ir("mapa"));
} };
