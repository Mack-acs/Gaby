// Botellas al mar: atrapar botellas que flotan, leer la pregunta y contestar con una opción.
G.escenas.botellas = { titulo: "Botellas al mar", montar(c) {
  c.innerHTML =
    '<h2 class="centro">Botellas al mar</h2><p class="sub centro" id="b-guia">Atrapa las 5 botellas que flotan por la orilla.</p>' +
    '<div class="playa" id="playa">' +
    '<svg class="cielo-pl" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"></svg><div class="luna-pl"></div>' +
    '<div class="faro">' + ic("lighthouse") + "</div>" +
    '<div class="mar-capa m1"></div><div class="mar-capa m2"></div><div class="mar-capa m3"></div>' +
    '<svg class="arena" viewBox="0 0 340 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70V30Q90 6 180 24T340 14V70Z" fill="#c9a97a"/><path d="M0 70V44Q110 26 200 40T340 34V70Z" fill="#b0905f"/></svg>' +
    '<svg class="gato-pl" viewBox="0 0 60 60" aria-hidden="true"><g fill="#1a0c33"><ellipse cx="26" cy="44" rx="13" ry="14"/><circle cx="26" cy="26" r="9.5"/><path d="M18 21l-2-11 9 6ZM34 21l2-11-9 6Z"/><path d="M38 52c13 0 17-12 9-20" fill="none" stroke="#1a0c33" stroke-width="5" stroke-linecap="round"/></g></svg>' +
    "</div>" +
    '<div class="centro"><span class="chip" id="b-cuenta">0 de 5</span></div>' +
    '<div class="centro"><button class="btn" id="b-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const playa = $("#playa");
  let atrapadas = 0; G.resp = G.resp.filter((r) => !BOTELLAS.some((b) => b.corto === r[0]));
  const pos = [[10, 36], [62, 30], [30, 52], [72, 56], [46, 40]];
  baraja(BOTELLAS).forEach((q, k) => {
    const b = el("button", "botella", ic("bottle"));
    b.setAttribute("aria-label", "Botella");
    b.style.cssText = "left:" + pos[k][0] + "%;top:" + pos[k][1] + "%;--d:" + (3 + k * 0.5) + "s;animation-delay:-" + k * 0.8 + "s";
    b.addEventListener("click", () => { if (b.classList.contains("sale")) return; b.classList.add("sale"); G.sfx.tap(); G.vibrar(10); G.chispasEn(b, 8); setTimeout(() => abrir(q, b), 450); });
    playa.appendChild(b);
  });
  for (let i = 0; i < 28; i++) { const s = el("i"); s.style.cssText = "left:" + azar(0, 100) + "%;top:" + azar(0, 80) + "%;animation-delay:-" + azar(0, 3) + "s"; $(".cielo-pl", playa).insertAdjacentElement("afterend", s); }

  function abrir(q, botella) {
    const m = el("div", "modal-b",
      '<div class="pergamino"><span class="kicker">Mensaje en la botella</span><h3>' + q.q + '</h3><div class="resp"></div><p class="reaccion" id="reac"></p>' +
      '<button class="btn" id="guardar" disabled>Guardar en la arena ' + ic("shell") + "</button></div>");
    q.op.forEach(([txt, rta]) => {
      const o = el("button", "opt", txt);
      o.addEventListener("click", () => {
        G.sfx.nota(2); $(".resp", m).querySelectorAll(".opt").forEach((x) => x.classList.remove("sel")); o.classList.add("sel");
        $("#reac", m).textContent = rta; $("#guardar", m).disabled = false; m._r = [q.corto, txt];
      });
      $(".resp", m).appendChild(o);
    });
    $("#guardar", m).addEventListener("click", () => {
      G.resp.push(m._r); atrapadas++; botella.remove(); m.remove(); G.sfx.ok();
      $("#b-cuenta").textContent = atrapadas + " de 5";
      if (atrapadas === 5) { G.listo("botellas"); G.premio("mar"); G.lluvia(14); $("#b-guia").textContent = "Todas las botellas están a salvo."; $("#b-fin").hidden = false; }
      else $("#b-guia").textContent = "Quedan " + (5 - atrapadas) + " botellas flotando.";
    });
    document.body.appendChild(m);
  }
  $("#b-fin").addEventListener("click", () => G.ir("mapa"));
  return () => document.querySelectorAll(".modal-b").forEach((x) => x.remove());
} };
