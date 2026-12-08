// Trivia del espacio: 8 preguntas, 15 segundos cada una y 3 vidas.
G.escenas.trivia = { titulo: "Trivia del espacio", montar(c) {
  const N = 8, TIEMPO = 15;
  let preguntas, k, bien, vidas, derrotas = G.sel.triviaDerrotas || 0, reloj = null, cierre = null;
  const vidasHtml = () => Array.from({ length: derrotas >= 2 ? 5 : 3 }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("rocket") + "</span>").join("");
  function empezar() { preguntas = baraja(TRIVIA).slice(0, N); k = 0; bien = 0; vidas = derrotas >= 2 ? 5 : 3; pregunta(); }
  function pregunta() {
    const p = preguntas[k]; let seg = derrotas >= 2 ? TIEMPO + 10 : TIEMPO, resp = false; const total = seg;
    c.innerHTML =
      '<p class="kicker centro">Pregunta ' + (k + 1) + " de " + N + '</p>' +
      '<div class="prog">' + preguntas.map((_, i) => '<i class="' + (i < k ? "h" : "") + '"></i>').join("") + "</div>" +
      '<p class="centro vidas-k">' + vidasHtml() + '</p><div class="tiempo"><i id="tr-t"></i></div>' +
      '<h2 class="centro">' + p.q + '</h2><div class="opts" id="tr-o"></div><div id="tr-e"></div>';
    function responder(i) {
      if (resp) return; resp = true; clearInterval(reloj);
      const ok = i === p.r; [...$("#tr-o").children].forEach((b, j) => { b.disabled = true; if (j === p.r) b.classList.add("bien"); else if (j === i) b.classList.add("mal"); });
      if (ok) { bien++; G.sfx.ok(); G.chispasEn($("#tr-o").children[i], 10); } else { vidas--; G.sfx.error(); G.vibrar(40); }
      const e = el("div", "tarjeta", "<p><b>" + (i < 0 ? "Se acabó el tiempo." : ok ? "Correcto." : "Casi.") + "</b> " + p.e + "</p>");
      const ultima = k + 1 >= N, muerta = vidas <= 0;
      const sig = el("button", "btn", muerta ? "Continuar" : ultima ? "Ver mi rango" : "Siguiente");
      sig.addEventListener("click", () => { if (muerta) return perder(); k++; k < N ? pregunta() : fin(); });
      e.appendChild(el("div", "centro")).appendChild(sig); $("#tr-e").appendChild(e); e.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("#tr-o").parentNode.querySelector(".vidas-k").innerHTML = vidasHtml();
    }
    p.o.forEach((txt, i) => { const b = el("button", "opt", txt); b.addEventListener("click", () => responder(i)); $("#tr-o").appendChild(b); });
    clearInterval(reloj);
    reloj = setInterval(() => { seg -= 0.1; const b = $("#tr-t"); if (b) { b.style.width = Math.max(0, seg / total * 100) + "%"; b.classList.toggle("poco", seg < 5); } if (seg <= 0) responder(-1); }, 100);
  }
  function perder() {
    derrotas++; G.sel.triviaDerrotas = derrotas; G.guardar();
    c.innerHTML = '<p class="kicker centro">Misión interrumpida</p><div class="glifo grande">' + ic("rocket") + '</div><h2 class="centro">Te quedaste sin vidas</h2>' +
      '<p class="sub centro">Llegaste a la pregunta ' + (k + 1) + " con " + bien + " aciertos." + (derrotas >= 2 ? " La próxima vez tendrás 5 vidas y más tiempo." : " Las preguntas cambian cada vez.") + '</p>' +
      '<div class="centro"><button class="btn" id="tr-re">' + ic("refresh") + ' Reintentar</button><button class="btn sec" id="tr-vm">' + ic("compass") + " Volver al mapa</button></div>";
    $("#tr-re").addEventListener("click", empezar); $("#tr-vm").addEventListener("click", () => G.ir("mapa"));
  }
  function fin() {
    const nivel = TRIVIA_NIVELES.filter((n) => bien >= n[0]).pop();
    G.listo("trivia"); G.premio("trivia"); G.sfx.magia(); G.lluvia(30);
    c.innerHTML =
      '<p class="kicker centro">Misión cumplida</p><div class="glifo grande">' + ic("rocket") + "</div>" +
      '<h2 class="centro">' + nivel[1] + '</h2><p class="centro nota-g">' + bien + " de " + N + " correctas · " + vidas + (vidas === 1 ? " vida" : " vidas") + " restantes</p>" +
      '<p class="sub centro">' + nivel[2] + "</p>" +
      '<div class="centro"><button class="btn" id="tr-re">' + ic("refresh") + ' Jugar otra vez</button><button class="btn sec" id="tr-vm">' + ic("compass") + " Volver al mapa</button></div>";
    $("#tr-re").addEventListener("click", empezar); $("#tr-vm").addEventListener("click", () => G.ir("mapa"));
  }
  empezar();
  return () => { clearInterval(reloj); clearTimeout(cierre); };
} };
