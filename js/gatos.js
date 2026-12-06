// Gatitos en la oscuridad: una linterna que sigue el dedo; hay que encontrar 6 gatos.
G.escenas.gatos = { titulo: "Gatitos", montar(c) {
  c.innerHTML =
    '<h2 class="centro">Gatitos en la oscuridad</h2><p class="sub centro" id="g-guia">Mueve la linterna con el dedo y encuentra los 6 gatitos.</p>' +
    '<div class="oscuro" id="oscuro"><div class="deco"></div><div class="sombra"></div></div>' +
    '<div class="termo"><span>Frío</span><div class="barra"><i id="g-barra"></i></div><span>Caliente</span></div>' +
    '<div class="centro" id="g-lista"></div>' +
    '<div class="centro"><button class="btn" id="g-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const esc = $("#oscuro"), deco = $(".deco", esc), sombra = $(".sombra", esc);
  let sem = 7; const rnd = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);   // posiciones estables
  const cosas = ["shell", "tree", "gift", "snow", "star", "moon", "cup", "bottle", "wave", "lighthouse", "fish", "book"];
  for (let i = 0; i < 30; i++) {
    const s = el("span", "cosa", ic(cosas[i % cosas.length]));
    s.style.cssText = "left:" + (6 + rnd() * 88) + "%;top:" + (6 + rnd() * 88) + "%;font-size:" + (1.4 + rnd() * 1.1) + "rem;rotate:" + (rnd() * 50 - 25) + "deg";
    deco.appendChild(s);
  }
  const SITIOS = [[16, 20], [80, 14], [50, 46], [20, 76], [82, 68], [56, 88]];
  let halladas = 0; const gatos = [];
  SITIOS.forEach(([x, y], k) => {
    const b = el("button", "gato-esc", ic("cat")); b.style.cssText = "left:" + x + "%;top:" + y + "%";
    b.setAttribute("aria-label", "Gatito escondido");
    b.addEventListener("click", () => {
      if (b.classList.contains("visto")) return;
      b.classList.add("visto"); halladas++; G.sfx.nota(halladas); G.vibrar(15); G.chispasEn(b, 12);
      $("#g-lista").insertAdjacentHTML("beforeend", '<span class="chip">' + ic("paw") + " " + GATOS[k] + "</span>");
      $("#g-guia").textContent = halladas < 6 ? "¡Encontraste a " + GATOS[k] + "! Faltan " + (6 - halladas) + "." : "¡Los 6 gatitos están a salvo!";
      if (halladas === 6) { esc.classList.add("luz-total"); G.listo("gatos"); G.premio("gatos"); G.sfx.magia(); G.lluvia(14); $("#g-fin").hidden = false; }
    });
    esc.appendChild(b); gatos.push([b, x, y]);
  });
  function luz(e) {
    const r = esc.getBoundingClientRect(), x = Math.max(0, Math.min(r.width, e.clientX - r.left)), y = Math.max(0, Math.min(r.height, e.clientY - r.top));
    sombra.style.setProperty("--lx", x + "px"); sombra.style.setProperty("--ly", y + "px");
    let m = 9999;
    gatos.forEach(([b, gx, gy]) => { if (!b.classList.contains("visto")) m = Math.min(m, Math.hypot(x - gx / 100 * r.width, y - gy / 100 * r.height)); });
    if (m < 9999) $("#g-barra").style.width = Math.max(4, Math.min(100, 100 - (m - 30) / 2.4)) + "%";
  }
  esc.addEventListener("pointermove", luz); esc.addEventListener("pointerdown", luz);
  sombra.style.setProperty("--lx", "50%"); sombra.style.setProperty("--ly", "50%");
  $("#g-fin").addEventListener("click", () => G.ir("mapa"));
} };
