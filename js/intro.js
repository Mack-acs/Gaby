// Intro: dibujar la constelación de Cáncer tocando las estrellas.
G.escenas.intro = { titulo: "", montar(c) {
  const ESTR = [[68, 16], [46, 33], [54, 52], [86, 42], [22, 84]];
  const PADRE = [-1, 0, 1, 2, 2];
  c.innerHTML =
    '<div class="intro">' +
    '<p class="kicker">Lectura cósmica de Navidad</p>' +
    "<h1>" + NOMBRE + ", el universo<br>te dejó un recado</h1>" +
    '<p class="sub" id="int-guia">Toca las estrellas que parpadean para dibujar tu constelación.</p>' +
    '<div class="cielo-int" id="cielo-int">' +
    '<svg class="lineas" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>' +
    '<div class="luna-int"></div>' +
    '<svg class="playa-int" viewBox="0 0 340 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 110V74Q80 44 170 66T340 54V110Z" fill="#12082c"/><g fill="#06021a"><ellipse cx="262" cy="70" rx="13" ry="15"/><circle cx="262" cy="49" r="9.5"/><path d="M254 44l-2-12 9 6ZM270 44l2-12-9 6Z"/><path d="M274 76c13 0 17-12 9-20" fill="none" stroke="#06021a" stroke-width="5" stroke-linecap="round"/></g></svg>' +
    "</div>" +
    '<div id="int-fin" class="int-fin" hidden>' +
    '<div class="glifo">' + ic("cancer") + "</div>" +
    '<p class="nombre">Cáncer</p>' +
    '<p class="sub">Tu constelación. Hay ' + ESTACIONES.length + ' estaciones esperándote en el mapa de la noche.</p>' +
    '<button class="btn" id="entrar">Entrar ' + ic("star") + "</button>" +
    "</div>" +
    (G.hechas.size ? '<button class="btn sec" id="saltar">Seguir donde iba</button>' : "") +
    "</div>";
  const cielo = $("#cielo-int"), lineas = $(".lineas", cielo);
  let n = 0; const botones = [];
  ESTR.forEach(([x, y], i) => {
    const b = el("button", "est-int" + (i === 0 ? " sigue" : ""), ic("star"));
    b.style.cssText = "left:" + x + "%;top:" + y + "%";
    b.setAttribute("aria-label", "Estrella " + (i + 1));
    b.addEventListener("click", () => {
      if (i !== n) { G.sfx.error(); return; }
      b.classList.remove("sigue"); b.classList.add("on"); G.sfx.nota(n); G.vibrar(10); G.chispasEn(b, 8);
      if (PADRE[i] >= 0) {
        const [px, py] = ESTR[PADRE[i]];
        lineas.insertAdjacentHTML("beforeend", '<line x1="' + px + '" y1="' + py + '" x2="' + x + '" y2="' + y + '" class="l"/>');
      }
      n++;
      if (n < ESTR.length) botones[n].classList.add("sigue");
      else {
        cielo.classList.add("completa"); G.sfx.magia(); G.lluvia(14);
        $("#int-guia").hidden = true; $("#int-fin").hidden = false;
        const s = $("#saltar"); if (s) s.hidden = true;
      }
    });
    cielo.appendChild(b); botones.push(b);
  });
  $("#entrar").addEventListener("click", () => G.ir("mapa"));
  const s = $("#saltar"); if (s) s.addEventListener("click", () => G.ir("mapa"));
} };
