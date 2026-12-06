// Bola mágica cósmica: piensa una pregunta, toca o sacude, y la Luna responde.
G.escenas.bola = { titulo: "Bola mágica", montar(c) {
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Bola mágica cósmica</h2>' +
    '<p class="sub centro" id="o-guia">Piensa una pregunta de sí o no. Escríbela si quieres y toca la bola.</p>' +
    '<input class="campo" id="o-q" maxlength="80" placeholder="Tu pregunta (opcional)" autocomplete="off">' +
    '<div class="ideas" id="o-ideas"></div>' +
    '<button class="bola8" id="o-b" aria-label="Sacudir la bola mágica"><span class="sombra8"></span><span class="ventana"><span class="resp8" id="o-r">' + ic("star") + "</span></span></button>" +
    '<p class="sub centro" id="o-cuenta"></p>' +
    '<div class="centro"><button class="btn" id="o-sac">' + ic("refresh") + ' Sacudir</button><button class="btn sec" id="o-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  let n = 0, ocupada = false, ultima = -1, t1;
  const b = $("#o-b"), r = $("#o-r");
  BOLA_IDEAS.forEach((q) => { const i = el("button", "chip chip-b", q); i.addEventListener("click", () => { $("#o-q").value = q; G.sfx.tap(); }); $("#o-ideas").appendChild(i); });
  function sacudir() {
    if (ocupada) return; ocupada = true; G.sfx.tap(); G.vibrar([20, 30, 20]);
    r.classList.remove("ver"); b.classList.add("agita");
    clearTimeout(t1);
    t1 = setTimeout(() => {
      b.classList.remove("agita");
      let k; do { k = Math.floor(Math.random() * BOLA.length); } while (k === ultima); ultima = k;
      r.textContent = BOLA[k]; r.classList.add("ver"); G.sfx.magia(); G.chispasEn(b, 8); ocupada = false; n++;
      $("#o-cuenta").textContent = "Preguntas hechas: " + n;
      if (n >= 3) { G.listo("bola"); $("#o-fin").hidden = false; }
      if (n >= 6) G.premio("bola");
    }, reducido ? 100 : 900);
  }
  b.addEventListener("click", sacudir); $("#o-sac").addEventListener("click", sacudir);
  // En celulares que lo permiten, también responde al movimiento.
  let ult = 0;
  const mov = (e) => { const a = e.accelerationIncludingGravity; if (!a) return; const f = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0); if (f > 32 && Date.now() - ult > 1500) { ult = Date.now(); sacudir(); } };
  addEventListener("devicemotion", mov);
  $("#o-fin").addEventListener("click", () => G.ir("mapa"));
  return () => { removeEventListener("devicemotion", mov); clearTimeout(t1); };
} };
