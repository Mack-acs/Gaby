// Chocolate caliente cósmico: arrastra ingredientes a la taza y descubre qué bebida inventaste.
G.escenas.choco = { titulo: "Chocolate cósmico", montar(c) {
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Chocolate caliente cósmico</h2>' +
    '<p class="sub centro" id="c-guia">Arrastra ingredientes a la taza (o tócalos). Mínimo dos.</p>' +
    '<div class="taza-caja" id="c-caja"><svg class="taza" viewBox="0 0 160 150" aria-hidden="true">' +
    '<defs><clipPath id="c-clip"><path d="M24 40h104v44a40 40 0 0 1-40 40H64a40 40 0 0 1-40-40Z"/></clipPath></defs>' +
    '<path class="asa" d="M128 54h8a14 14 0 0 1 0 28h-12" fill="none" stroke="#e4d2ff" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M24 40h104v44a40 40 0 0 1-40 40H64a40 40 0 0 1-40-40Z" fill="#e4d2ff"/>' +
    '<g clip-path="url(#c-clip)"><rect id="c-liq" x="20" y="124" width="116" height="90" fill="#5a2e1d" style="transition:y .6s,fill .6s"/></g>' +
    '<path d="M24 40h104" stroke="#fff" stroke-width="3"/><ellipse cx="76" cy="132" rx="46" ry="6" fill="#0003"/></svg>' +
    '<span class="vapor v1"></span><span class="vapor v2"></span><span class="vapor v3"></span><span class="cuchara" id="c-cuch"></span></div>' +
    '<div class="ing-chips" id="c-chips"></div>' +
    '<div class="estante" id="c-est"></div>' +
    '<div class="centro"><button class="btn" id="c-go" disabled>' + ic("wand") + ' Preparar</button><button class="btn sec" id="c-vac">' + ic("undo") + " Vaciar</button></div>" +
    '<div id="c-res"></div><div class="centro"><button class="btn sec" id="c-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const caja = $("#c-caja"), liq = $("#c-liq"), hechas = G.sel.chocoRec || [];
  let lista = [], ocupado = false;
  const tinte = () => {
    if (!lista.length) { liq.setAttribute("y", 124); return; }
    let r = 0, g = 0, b = 0; lista.forEach((id) => { const h = INGREDIENTES.find((i) => i.id === id).c; r += parseInt(h.slice(1, 3), 16); g += parseInt(h.slice(3, 5), 16); b += parseInt(h.slice(5, 7), 16); });
    const n = lista.length; liq.style.fill = "rgb(" + [r, g, b].map((v) => Math.round(v / n)).join(",") + ")"; liq.setAttribute("y", Math.max(52, 112 - lista.length * 14));
  };
  function pintar() {
    $("#c-chips").innerHTML = lista.map((id) => '<span class="chip">' + ic(INGREDIENTES.find((i) => i.id === id).i) + INGREDIENTES.find((i) => i.id === id).n + "</span>").join("");
    $("#c-go").disabled = lista.length < 2 || ocupado; tinte();
  }
  function agregar(id, x, y) {
    if (ocupado) return; if (lista.length >= 5) { G.aviso("La taza ya está llena"); G.sfx.error(); return; }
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
  $("#c-vac").addEventListener("click", () => { if (ocupado) return; lista = []; $("#c-res").innerHTML = ""; G.sfx.tap(); pintar(); });
  $("#c-go").addEventListener("click", () => {
    if (ocupado || lista.length < 2) return; ocupado = true; pintar(); G.sfx.tap();
    caja.classList.add("revuelve"); $("#c-guia").textContent = "Revolviendo…";
    setTimeout(() => {
      caja.classList.remove("revuelve"); ocupado = false;
      const ings = lista.map((id) => INGREDIENTES.find((i) => i.id === id)), ids = [...new Set(lista)];
      const base = ids.includes("cacao") ? "Chocolate" : ids.includes("leche") ? "Leche dorada" : "Infusión";
      const prio = ["estrella", "menta", "malvavisco", "canela", "cacao", "leche"], marca = prio.find((p) => ids.includes(p));
      const nombre = base + " " + INGREDIENTES.find((i) => i.id === marca).adj;
      const clave = [...ids].sort().join("+"), nueva = !hechas.includes(clave);
      if (nueva) { hechas.push(clave); G.sel.chocoRec = hechas; }
      G.listo("choco"); if (hechas.length >= 3) G.premio("choco"); G.guardar(); G.sfx.magia(); G.lluvia(14);
      const brillo = Math.min(5, ids.length + (ids.includes("estrella") ? 1 : 0));
      $("#c-res").innerHTML = "";
      const t = el("div", "tarjeta receta",
        '<span class="kicker">' + (nueva ? "Receta nueva" : "Ya la habías inventado") + "</span><h3>" + nombre + "</h3>" +
        "<p>" + [...new Set(ings.map((i) => i.f))].join(" ") + "</p>" +
        '<p class="estrellas-n">' + Array.from({ length: 5 }, (_, i) => '<span class="' + (i < brillo ? "on" : "") + '">' + ic("star") + "</span>").join("") + "</p>" +
        '<p class="sub peq">Recetas distintas: ' + hechas.length + (hechas.length < 3 ? " (con 3 ganas una insignia)" : "") + "</p>");
      $("#c-res").appendChild(t); t.scrollIntoView({ behavior: "smooth", block: "nearest" });
      $("#c-guia").textContent = "Puedes vaciar la taza e inventar otra."; $("#c-fin").hidden = false;
    }, reducido ? 200 : 1700);
  });
  $("#c-fin").addEventListener("click", () => G.ir("mapa"));
  pintar();
} };
