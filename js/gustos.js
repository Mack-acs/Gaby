// Me gusta o paso: cartas que se arrastran a la derecha (me gusta) o a la izquierda (paso).
G.escenas.gustos = { titulo: "Me gusta o paso", montar(c) {
  let i = 0; const votos = {};
  c.innerHTML = '<p class="kicker centro" id="s-cont"></p><h2 class="centro">Desliza la carta</h2><p class="sub centro">A la derecha, si te gusta. A la izquierda, si pasas.</p>' +
    '<div class="pila" id="pila"></div>' +
    '<div class="centro botones-s"><button class="redondo no" id="s-no" aria-label="Paso">' + ic("cross") + '</button><button class="redondo si" id="s-si" aria-label="Me gusta">' + ic("check") + "</button></div>" +
    '<div id="s-res"></div>';
  const pila = $("#pila");
  function pintar() {
    pila.innerHTML = ""; $("#s-cont").textContent = Math.min(i + 1, GUSTOS.length) + " de " + GUSTOS.length;
    for (let k = Math.min(i + 2, GUSTOS.length - 1); k >= i; k--) {
      const [icono, texto] = GUSTOS[k], card = el("div", "naipe-s" + (k === i ? " top" : ""), '<span class="ico-g">' + ic(icono) + "</span><p>" + texto + '</p><span class="sello sel-si">Me gusta</span><span class="sello sel-no">Paso</span>');
      card.style.setProperty("--k", k - i); pila.appendChild(card);
      if (k === i) arrastrar(card);
    }
  }
  function decidir(card, dir) {
    if (card._fuera) return; card._fuera = true;
    if (dir > 0) { votos[GUSTOS[i][2]] = (votos[GUSTOS[i][2]] || 0) + 1; G.sfx.ok(); } else G.sfx.tap();
    G.vibrar(10);
    card.style.transition = "transform .45s ease-in, opacity .45s"; card.style.transform = "translate(" + dir * 520 + "px,-40px) rotate(" + dir * 30 + "deg)"; card.style.opacity = 0;
    setTimeout(() => { i++; i < GUSTOS.length ? pintar() : resultado(); }, 380);
  }
  function arrastrar(card) {
    let x0 = null, dx = 0;
    card.addEventListener("pointerdown", (e) => { x0 = e.clientX; card.setPointerCapture(e.pointerId); card.style.transition = "none"; });
    card.addEventListener("pointermove", (e) => {
      if (x0 === null) return; dx = e.clientX - x0;
      card.style.transform = "translateX(" + dx + "px) rotate(" + dx / 14 + "deg)";
      card.style.setProperty("--si", Math.max(0, Math.min(1, dx / 90))); card.style.setProperty("--no", Math.max(0, Math.min(1, -dx / 90)));
    });
    const soltar = () => {
      if (x0 === null) return; x0 = null;
      if (Math.abs(dx) > 90) decidir(card, dx > 0 ? 1 : -1);
      else { card.style.transition = "transform .3s cubic-bezier(.3,1.6,.5,1)"; card.style.transform = ""; card.style.setProperty("--si", 0); card.style.setProperty("--no", 0); }
      dx = 0;
    };
    card.addEventListener("pointerup", soltar); card.addEventListener("pointercancel", soltar);
  }
  $("#s-si").addEventListener("click", () => { const t = $(".naipe-s.top", pila); if (t) decidir(t, 1); });
  $("#s-no").addEventListener("click", () => { const t = $(".naipe-s.top", pila); if (t) decidir(t, -1); });
  function resultado() {
    const orden = Object.keys(votos).sort((a, b) => votos[b] - votos[a]);
    const k = !orden.length || (orden[1] && votos[orden[0]] === votos[orden[1]]) ? "mezcla" : orden[0], p = PERFILES[k];
    G.sel.perfil = p.t; G.listo("gustos"); G.sfx.magia(); G.lluvia(14);
    c.innerHTML = '<p class="kicker centro">Tu perfil</p><div class="perfil-ico">' + ic(p.i) + "</div><h1 class='centro'>" + p.t + "</h1><div class='tarjeta'>" + p.d + "</div>" +
      '<div class="centro"><button class="btn sec" id="s-otra">' + ic("refresh") + ' Repetir</button><button class="btn" id="s-vm">' + ic("compass") + " Volver al mapa</button></div>";
    $("#s-otra").addEventListener("click", () => G.ir("gustos")); $("#s-vm").addEventListener("click", () => G.ir("mapa"));
  }
  pintar();
} };
