// Mi colección: cartas de tarot descubiertas (con tres secretas) e insignias ganadas.
G.escenas.album = { titulo: "Mi colección", montar(c) {
  const todas = CARTAS.map((d) => ({ d, ok: G.vistas.has(d.n), sec: false })).concat(SECRETAS.map((d) => ({ d, ok: G.insig.has(d.id), sec: true })));
  const ins = Object.keys(INSIGNIAS), ganadas = ins.filter((k) => G.insig.has(k)).length, cartas = todas.filter((x) => x.ok).length;
  c.innerHTML =
    '<p class="kicker centro">' + cartas + " de " + todas.length + ' cartas · ' + ganadas + " de " + ins.length + ' insignias</p><h2 class="centro">Mi colección</h2>' +
    '<p class="sub centro">Las cartas normales salen en el tarot (cada tirada puede traer otras). Las secretas aparecen al ganar ciertas insignias.</p>' +
    '<h3>Cartas del destino</h3><div class="rejilla-c" id="al-dest"></div>' +
    '<h3>Cartas de tarot</h3><div class="rejilla-c" id="al-c"></div><div id="al-d"></div>' +
    '<h3>Insignias</h3><div class="rejilla-i" id="al-i"></div>' +
    '<div class="centro"><button class="btn" id="al-vm">' + ic("compass") + " Volver al mapa</button></div>";
  Object.keys(DESTINO).forEach((id) => {
    const d = DESTINO[id], v = (G.sel.cartas || {})[id], b = el("button", "mini-c" + (v ? "" : " bloq") + (v === 2 ? " dorada-m" : ""), ic(v ? d.i : "lock") + "<span>" + (v ? d.n : "Sin ganar") + "</span>");
    b.addEventListener("click", () => { G.sfx.tap(); if (!v) { G.aviso("Termina esa estación para ganarla"); return; } $("#al-d").innerHTML = ""; const t = el("div", "tarjeta lectura-t", '<span class="kicker">' + (v === 2 ? "Carta dorada" : "Carta del destino") + "</span><h3>" + ic(d.i) + " " + d.n + "</h3><p>" + d.p + "</p>" + (v === 2 ? '<p class="extra-d">' + d.d + "</p>" : "")); $("#al-d").appendChild(t); t.scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    $("#al-dest").appendChild(b);
  });
  todas.forEach((x) => {
    const b = el("button", "mini-c" + (x.ok ? "" : " bloq") + (x.sec ? " secreta" : ""), ic(x.ok ? x.d.i : "lock") + "<span>" + (x.ok ? x.d.n : x.sec ? "Carta secreta" : "Sin descubrir") + "</span>");
    b.addEventListener("click", () => {
      G.sfx.tap();
      $("#al-d").innerHTML = x.ok ? "" : "";
      if (!x.ok) { G.aviso(x.sec ? "Se desbloquea con una insignia" : "Sal en alguna tirada de tarot para descubrirla"); return; }
      const t = el("div", "tarjeta lectura-t", '<span class="kicker">' + (x.sec ? "Carta secreta" : "Carta") + "</span><h3>" + ic(x.d.i) + " " + x.d.n + "</h3><p>" + x.d.t + "</p>" + x.d.k.map((k) => '<span class="chip">' + k + "</span>").join(""));
      $("#al-d").appendChild(t); t.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    $("#al-c").appendChild(b);
  });
  ins.forEach((k) => {
    const i = INSIGNIAS[k], ok = G.insig.has(k);
    $("#al-i").appendChild(el("div", "insig" + (ok ? " ok" : ""), '<span class="med">' + ic(ok ? i.i : "lock") + "</span><b>" + i.n + "</b><small>" + (ok ? i.d : i.h || i.d) + "</small>"));
  });
  $("#al-vm").addEventListener("click", () => G.ir("mapa"));
} };
