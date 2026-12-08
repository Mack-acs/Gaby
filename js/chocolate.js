// Café cósmico: tres pedidos con requisitos y tiempo. Sirve bien los tres para ganar; tienes 3 tazas.
G.escenas.choco = { titulo: "Café cósmico", montar(c) {
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Café cósmico</h2>' +
    '<div class="pedido" id="c-ped"></div><div class="tiempo"><i id="c-t"></i></div>' +
    '<p class="centro vidas-k" id="c-vidas"></p>' +
    '<div class="taza-caja" id="c-caja"><svg class="taza" viewBox="0 0 160 150" aria-hidden="true">' +
    '<defs><clipPath id="c-clip"><path d="M24 40h104v44a40 40 0 0 1-40 40H64a40 40 0 0 1-40-40Z"/></clipPath></defs>' +
    '<path class="asa" d="M128 54h8a14 14 0 0 1 0 28h-12" fill="none" stroke="#e4d2ff" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M24 40h104v44a40 40 0 0 1-40 40H64a40 40 0 0 1-40-40Z" fill="#e4d2ff"/>' +
    '<g clip-path="url(#c-clip)"><rect id="c-liq" x="20" y="124" width="116" height="90" fill="#5a2e1d" style="transition:y .6s,fill .6s"/></g>' +
    '<path d="M24 40h104" stroke="#fff" stroke-width="3"/><ellipse cx="76" cy="132" rx="46" ry="6" fill="#0003"/></svg>' +
    '<span class="vapor v1"></span><span class="vapor v2"></span><span class="vapor v3"></span><span class="cuchara" id="c-cuch"></span></div>' +
    '<div class="ing-chips" id="c-chips"></div><div class="estante" id="c-est"></div>' +
    '<div class="centro"><button class="btn" id="c-go" disabled>' + ic("cup") + ' Servir</button><button class="btn sec" id="c-vac">' + ic("undo") + " Vaciar</button></div>" +
    '<div id="c-res"></div><div class="centro"><button class="btn sec" id="c-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const caja = $("#c-caja"), liq = $("#c-liq");
  let lista = [], ocupado = true, n = 0, vidas = 3, perdidas = G.sel.chocoPerdidas || 0, reloj = null, seg = 0, total = 0, suave = perdidas >= 2, fin = false;
  const quedan = () => Array.from({ length: 3 }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("cup") + "</span>").join("");
  const tinte = () => {
    if (!lista.length) { liq.setAttribute("y", 124); return; }
    let r = 0, g = 0, b = 0; lista.forEach((id) => { const h = INGREDIENTES.find((i) => i.id === id).c; r += parseInt(h.slice(1, 3), 16); g += parseInt(h.slice(3, 5), 16); b += parseInt(h.slice(5, 7), 16); });
    const k = lista.length; liq.style.fill = "rgb(" + [r, g, b].map((v) => Math.round(v / k)).join(",") + ")"; liq.setAttribute("y", Math.max(52, 112 - lista.length * 14));
  };
  function pintar() {
    $("#c-chips").innerHTML = lista.map((id) => '<span class="chip">' + ic(INGREDIENTES.find((i) => i.id === id).i) + INGREDIENTES.find((i) => i.id === id).n + "</span>").join("");
    $("#c-go").disabled = !lista.length || ocupado; tinte(); $("#c-vidas").innerHTML = quedan();
  }
  function pedido() {
    const p = PEDIDOS[n]; lista = []; ocupado = false; total = seg = p.seg * (suave ? 1.8 : 1); $("#c-res").innerHTML = "";
    $("#c-ped").innerHTML = '<div class="tarjeta ped-t"><span class="kicker">Pedido ' + (n + 1) + " de " + PEDIDOS.length + '</span><h3>' + ic(p.i) + " " + p.de + "</h3><p>" + p.txt + "</p></div>";
    pintar(); clearInterval(reloj);
    reloj = setInterval(() => {
      if (ocupado) return; seg -= 0.1; const b = $("#c-t"); if (b) { b.style.width = Math.max(0, seg / total * 100) + "%"; b.classList.toggle("poco", seg < total * 0.3); }
      if (seg <= 0) servir(true);
    }, 100);
  }
  function agregar(id) {
    if (ocupado || fin) return; if (lista.length >= 5) { G.aviso("La taza ya está llena"); G.sfx.error(); return; }
    lista.push(id); G.sfx.nota(lista.length * 2); G.vibrar(10); const r = caja.getBoundingClientRect(); G.chispas(r.left + r.width / 2, r.top + 60, 6); pintar();
  }
  INGREDIENTES.forEach((ing) => {
    const b = el("button", "ing", ic(ing.i) + "<span>" + ing.n + "</span>");
    let ini = null, fant = null, movio = false;
    b.addEventListener("pointerdown", (e) => {
      ini = [e.clientX, e.clientY]; movio = false; b.setPointerCapture(e.pointerId);
      fant = el("span", "fantasma", ic(ing.i)); fant.style.left = e.clientX + "px"; fant.style.top = e.clientY + "px"; document.body.appendChild(fant);
    });
    b.addEventListener("pointermove", (e) => { if (!ini) return; if (Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) > 8) movio = true; fant.style.left = e.clientX + "px"; fant.style.top = e.clientY + "px"; });
    const soltar = (e) => {
      if (!ini) return; ini = null; fant && fant.remove(); fant = null;
      const r = caja.getBoundingClientRect(), dentro = e.clientX > r.left - 10 && e.clientX < r.right + 10 && e.clientY > r.top - 10 && e.clientY < r.bottom + 10;
      if (e.type === "pointerup" && (!movio || dentro)) agregar(ing.id);
    };
    b.addEventListener("pointerup", soltar); b.addEventListener("pointercancel", soltar);
    $("#c-est").appendChild(b);
  });
  $("#c-vac").addEventListener("click", () => { if (ocupado) return; lista = []; G.sfx.tap(); pintar(); });
  function servir(tarde) {
    if (ocupado || fin) return; ocupado = true; clearInterval(reloj); pintar();
    caja.classList.add("revuelve"); setTimeout(() => {
      caja.classList.remove("revuelve");
      const p = PEDIDOS[n], pista = tarde ? "Se acabó el tiempo." : p.chk(lista);
      if (!pista) {
        const prisa = seg / total, est = prisa > 0.5 ? 3 : prisa > 0.2 ? 2 : 1; G.sfx.magia(); G.chispasEn(caja, 14); G.vibrar(25);
        $("#c-res").innerHTML = '<div class="tarjeta receta"><span class="kicker">¡Pedido perfecto!</span><h3>' + p.de + " quedó feliz</h3>" +
          '<p class="estrellas-n">' + Array.from({ length: 3 }, (_, i) => '<span class="' + (i < est ? "on" : "") + '">' + ic("star") + "</span>").join("") + "</p></div>";
        n++;
        if (n >= PEDIDOS.length) return ganar();
        setTimeout(pedido, 2000);
      } else {
        vidas--; G.sfx.error(); G.vibrar(50); pintar();
        $("#c-res").innerHTML = '<div class="tarjeta receta mal"><span class="kicker">Ese no era</span><h3>' + pista + "</h3><p class='sub peq'>Quedan " + vidas + (vidas === 1 ? " taza" : " tazas") + ".</p></div>";
        if (vidas <= 0) return perder();
        setTimeout(() => { lista = []; ocupado = false; seg = Math.max(seg, total * 0.5); pintar(); reloj = setInterval(() => { seg -= 0.1; const b = $("#c-t"); if (b) b.style.width = Math.max(0, seg / total * 100) + "%"; if (seg <= 0) servir(true); }, 100); }, 1400);
      }
    }, reducido ? 100 : 1100);
  }
  function perder() {
    fin = true; perdidas++; G.sel.chocoPerdidas = perdidas; G.guardar();
    $("#c-res").innerHTML += '<div class="centro"><p class="sub">Se acabaron las tazas. ' + (perdidas >= 2 ? "La próxima vez tendrás más tiempo." : "Los pedidos cambian de ánimo, pero se pueden hacer.") + '</p><button class="btn" id="c-re">' + ic("refresh") + " Reintentar</button></div>";
    $("#c-re").addEventListener("click", () => G.ir("choco"));
  }
  function ganar() {
    fin = true; G.listo("choco"); G.premio("choco"); G.lluvia(34); $("#c-fin").hidden = false;
    setTimeout(() => { $("#c-res").innerHTML += '<div class="tarjeta ramo-final"><span class="kicker">Café cerrado por hoy</span><h3>Atendiste a toda la galaxia</h3><p>El gato, la astronauta y la Luna se fueron contentos. Tú te ganaste un chocolate de verdad, en algún momento.</p></div>'; $("#c-res").scrollIntoView({ behavior: "smooth", block: "nearest" }); }, 800);
  }
  $("#c-go").addEventListener("click", () => servir(false));
  $("#c-fin").addEventListener("click", () => G.ir("mapa"));
  pedido();
  return () => clearInterval(reloj);
} };
