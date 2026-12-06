// Árbol morado: arrastrar 10 esferas desde la repisa hasta el árbol.
G.escenas.arbol = { titulo: "Árbol morado", montar(c) {
  c.innerHTML =
    '<h2 class="centro">Árbol morado</h2><p class="sub centro" id="a-guia">Arrastra las esferas hasta el árbol.</p>' +
    '<div class="arbol" id="arb"><svg viewBox="0 0 300 340" aria-hidden="true">' +
    '<rect x="132" y="292" width="36" height="40" fill="#7a4a3a"/>' +
    '<path d="M150 22L72 118h36L48 196h44L22 288h256l-70-92h44l-60-78h36Z" fill="#4c3b9a"/>' +
    '<path d="M150 22L108 118h42L92 196h58L22 288h128Z" fill="#6048b8" opacity=".55"/>' +
    '<path class="guirnalda" d="M66 140Q150 176 238 132M48 218Q150 258 256 208" fill="none" stroke="#ffe08a" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round"/>' +
    '<path class="cima" d="M150 -4l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2Z"/></svg></div>' +
    '<div class="repisa" id="repisa"></div><p class="sub centro" id="a-nota"></p>' +
    '<div class="centro"><button class="btn" id="a-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const arb = $("#arb"), COL = ["#ff7ac8", "#ffe08a", "#7fd1ff", "#ffffff", "#b99bff", "#ff9f6e"];
  let colgadas = 0;
  for (let k = 0; k < 10; k++) {
    const hueco = el("span", "hueco-e"), e = el("button", "esfera"); e.setAttribute("aria-label", "Esfera " + (k + 1));
    e.style.background = "radial-gradient(circle at 32% 30%,#fff 0 8%," + COL[k % 6] + " 30%,#0006)";
    let ini = null;
    e.addEventListener("pointerdown", (ev) => { ini = [ev.clientX, ev.clientY]; e.setPointerCapture(ev.pointerId); e.classList.add("llevando"); G.sfx.tap(); });
    e.addEventListener("pointermove", (ev) => { if (ini) e.style.translate = ev.clientX - ini[0] + "px " + (ev.clientY - ini[1]) + "px"; });
    const soltar = (ev) => {
      if (!ini) return; ini = null; e.classList.remove("llevando"); e.style.translate = "";
      const r = arb.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * 300, y = (ev.clientY - r.top) / r.height * 340;
      const ancho = (y - 22) / 266 * 130;
      if (ev.type !== "pointerup" || y < 34 || y > 290 || Math.abs(x - 150) > ancho) { $("#a-nota").textContent = "Suéltala sobre el árbol."; return; }
      const b = el("span", "bola"); b.style.cssText = "left:" + x / 3 + "%;top:" + y / 3.4 + "%;background:" + e.style.background; arb.appendChild(b);
      e.style.visibility = "hidden"; e.disabled = true; colgadas++; G.sfx.nota(colgadas); G.vibrar(15); G.chispas(ev.clientX, ev.clientY, 6);
      $("#a-nota").textContent = ""; $("#a-guia").textContent = colgadas < 10 ? colgadas + " de 10 esferas" : "¡Árbol encendido!";
      if (colgadas === 10) { arb.classList.add("encendido"); G.listo("arbol"); G.sfx.magia(); G.lluvia(26); $("#a-nota").textContent = "Quedó precioso. Feliz Navidad, " + NOMBRE + "."; $("#a-fin").hidden = false; }
    };
    e.addEventListener("pointerup", soltar); e.addEventListener("pointercancel", soltar);
    hueco.appendChild(e); $("#repisa").appendChild(hueco);
  }
  $("#a-fin").addEventListener("click", () => G.ir("mapa"));
} };
