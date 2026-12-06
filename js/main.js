// Arranque: fondo de estrellas, nieve suave, botones del encabezado y primera escena.
(function () {
  const est = $("#estrellas");
  for (let i = 0; i < 60; i++) { const s = el("i"); s.style.cssText = "left:" + azar(0, 100) + "%;top:" + azar(0, 100) + "%;animation-delay:-" + azar(0, 3) + "s"; est.appendChild(s); }
  $("#atras").innerHTML = ic("back");
  const son = $("#sonido");
  const pintarSon = () => { son.innerHTML = ic(G.sonido ? "on" : "off"); son.setAttribute("aria-label", G.sonido ? "Silenciar" : "Activar sonido"); };
  son.addEventListener("click", () => { G.sonido = !G.sonido; pintarSon(); G.sfx.ok(); });
  $("#atras").addEventListener("click", () => G.ir("mapa"));
  pintarSon(); cargar();
  setInterval(() => { if (!document.hidden && document.querySelectorAll(".copo").length < 7) G.lluvia(1); }, 1400);
  G.ir("intro");
})();
