// Mapa de la noche: estaciones unidas como una constelación. Se recorre hacia abajo.
const ESTACIONES = [
  ["planeta", "planet", "Tu planeta"],
  ["tarot", "eye", "Tarot"],
  ["botellas", "bottle", "Botellas al mar"],
  ["dragon", "dragon", "Dragón de la playa"],
  ["gatos", "paw", "Gatitos en la oscuridad"],
  ["bola", "ball", "Bola mágica"],
  ["gustos", "cards", "Me gusta o paso"],
  ["choco", "cup", "Café cósmico"],
  ["arbol", "tree", "Árbol morado"],
  ["carillon", "bell", "Carillón de cascabeles"],
  ["ramo", "flower", "Arma tu ramo"],
  ["colorear", "palette", "Colorea la Navidad"],
  ["trivia", "rocket", "Trivia del espacio"],
  ["horoscopo", "cancer", "Horóscopo"]
];
G.escenas.mapa = { titulo: "El mapa de la noche", montar(c) {
  const N = ESTACIONES.length;
  const hechas = ESTACIONES.filter((e) => G.hechas.has(e[0])).length, todas = hechas === N;
  const siguiente = ESTACIONES.find((e) => !G.hechas.has(e[0]));
  // Posiciones en zigzag: x alterna, y reparte la altura.
  const X = [50, 28, 72, 28, 72, 30, 70, 28, 72, 32, 68, 28, 70, 30];
  const pos = ESTACIONES.map((e, k) => [X[k % X.length], 3 + k * (88 / (N - 1))]);
  pos.push([50, 97]);
  let svg = "";
  for (let i = 0; i < pos.length - 1; i++) {
    const [x1, y1] = pos[i], [x2, y2] = pos[i + 1], ym = (y1 + y2) / 2;
    const encendida = i < N && G.hechas.has(ESTACIONES[i][0]);
    svg += '<path d="M' + x1 + " " + y1 + " C" + x1 + " " + ym + " " + x2 + " " + ym + " " + x2 + " " + y2 + '" class="' + (encendida ? "on" : "") + '"/>';
  }
  c.innerHTML =
    '<p class="kicker centro">' + hechas + " de " + N + " estrellas encendidas</p>" +
    '<h2 class="centro" id="m-titulo">Recorre la constelación</h2>' +
    '<p class="sub centro">Enciende las ' + N + ' estaciones, en el orden que quieras. Al terminar, se abre tu predicción.</p>' +
    '<div class="centro"><button class="btn sec" id="m-album">' + ic("album") + " Mi colección · " + G.insig.size + "/" + Object.keys(INSIGNIAS).length + "</button></div>" +
    '<div class="mapa-estrellas" style="aspect-ratio:100/' + Math.round(N * 24 + 40) + '"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + svg + "</svg></div>";
  $("#m-album").addEventListener("click", () => { G.sfx.tap(); G.ir("album"); });
  // Secreto: tocar cinco veces el título.
  let toques = 0;
  $("#m-titulo").addEventListener("click", (e) => {
    if (++toques === 5) { G.chispas(e.clientX, e.clientY, 18); G.sfx.magia(); G.lluvia(18); if (!G.insig.has("secreto")) G.aviso("Encontraste un secreto"); G.premio("secreto"); }
  });
  document.body.style.setProperty("--prog", (hechas / N).toFixed(2)); document.body.dataset.p = hechas >= 3 ? "1" : "0";
  if (G.sel.nuevo && MICRO[G.sel.nuevo]) {
    const id = G.sel.nuevo, est = ESTACIONES.find((e) => e[0] === id); delete G.sel.nuevo; G.guardar();
    setTimeout(() => {
      const mo = el("div", "modal-e", '<div class="modal-i"><div class="glifo grande">' + ic(est ? est[1] : "star") + '</div><span class="kicker">Estrella encendida</span><h3>' + (est ? est[2] : "") + "</h3><p>" + MICRO[id] + '</p><small>Toca para seguir</small></div>');
      mo.addEventListener("click", () => { mo.classList.add("sale"); setTimeout(() => mo.remove(), 350); }); document.body.appendChild(mo);
      G.sfx.magia(); G.lluvia(20);
    }, 350);
  }
  const m = $(".mapa-estrellas", c);
  ESTACIONES.forEach(([id, icono, titulo], k) => {
    const [x, y] = pos[k], hecha = G.hechas.has(id);
    const b = el("button", "nodo" + (hecha ? " hecho" : "") + (siguiente && siguiente[0] === id ? " sigue" : ""),
      '<span class="orbe">' + ic(icono) + (hecha ? '<span class="vis">' + ic("check") + "</span>" : "") + "</span><span class='et'>" + titulo + "</span>");
    b.style.cssText = "left:" + x + "%;top:" + y + "%;animation-delay:" + Math.min(k, 8) * 0.08 + "s";
    b.addEventListener("click", () => { G.sfx.tap(); G.ir(id); });
    m.appendChild(b);
  });
  const fin = el("button", "nodo final" + (todas ? " hecho sigue" : " bloqueado"),
    '<span class="orbe">' + ic(todas ? "sparkle" : "lock") + "</span><span class='et'>" + (todas ? "Tu predicción" : "Se abre al final") + "</span>");
  fin.style.cssText = "left:50%;top:" + pos[N][1] + "%";
  fin.addEventListener("click", () => {
    if (!todas) { G.sfx.error(); G.aviso("Faltan " + (N - hechas) + " estrellas por encender"); return; }
    G.sfx.magia(); G.ir("final");
  });
  m.appendChild(fin);
  // Si volvió de una estación, llevarla a la siguiente estrella pendiente.
  if (siguiente && hechas > 0) setTimeout(() => { const n = m.querySelector(".sigue"); n && n.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "center" }); }, 350);
} };
