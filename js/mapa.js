// Mapa de la noche: 7 estaciones unidas como una constelación.
const ESTACIONES = [
  ["planeta", "planet", "Tu planeta", 50, 6],
  ["tarot", "eye", "Tarot", 22, 19],
  ["botellas", "bottle", "Botellas al mar", 76, 31],
  ["gatos", "paw", "Gatitos en la oscuridad", 26, 44],
  ["gustos", "cards", "Me gusta o paso", 74, 57],
  ["arbol", "tree", "Árbol morado", 28, 70],
  ["horoscopo", "cancer", "Horóscopo", 70, 82]
];
G.escenas.mapa = { titulo: "El mapa de la noche", montar(c) {
  const hechas = ESTACIONES.filter((e) => G.hechas.has(e[0])).length, todas = hechas === ESTACIONES.length;
  const siguiente = ESTACIONES.find((e) => !G.hechas.has(e[0]));
  let svg = "";
  const pts = ESTACIONES.map((e) => [e[3], e[4] + 4]).concat([[50, 95]]);
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], ym = (y1 + y2) / 2;
    const encendida = i < ESTACIONES.length && G.hechas.has(ESTACIONES[i][0]);
    svg += '<path d="M' + x1 + " " + y1 + " C" + x1 + " " + ym + " " + x2 + " " + ym + " " + x2 + " " + y2 + '" class="' + (encendida ? "on" : "") + '"/>';
  }
  c.innerHTML =
    '<p class="kicker centro">' + hechas + " de " + ESTACIONES.length + " estrellas encendidas</p>" +
    '<h2 class="centro">Recorre la constelación</h2>' +
    '<p class="sub centro">Enciende las siete estaciones, en el orden que quieras. Al terminar, se abre tu predicción.</p>' +
    '<div class="mapa-estrellas"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + svg + "</svg></div>";
  const m = $(".mapa-estrellas", c);
  ESTACIONES.forEach(([id, icono, titulo, x, y], k) => {
    const hecha = G.hechas.has(id);
    const b = el("button", "nodo" + (hecha ? " hecho" : "") + (siguiente && siguiente[0] === id ? " sigue" : ""),
      '<span class="orbe">' + ic(icono) + (hecha ? '<span class="vis">' + ic("check") + "</span>" : "") + "</span><span class='et'>" + titulo + "</span>");
    b.style.cssText = "left:" + x + "%;top:" + y + "%;animation-delay:" + k * 0.08 + "s";
    b.addEventListener("click", () => { G.sfx.tap(); G.ir(id); });
    m.appendChild(b);
  });
  const fin = el("button", "nodo final" + (todas ? " hecho sigue" : " bloqueado"),
    '<span class="orbe">' + ic(todas ? "sparkle" : "lock") + "</span><span class='et'>" + (todas ? "Tu predicción" : "Se abre al final") + "</span>");
  fin.style.cssText = "left:50%;top:92%";
  fin.addEventListener("click", () => {
    if (!todas) { G.sfx.error(); G.aviso("Faltan " + (ESTACIONES.length - hechas) + " estrellas por encender"); return; }
    G.sfx.magia(); G.ir("final");
  });
  m.appendChild(fin);
} };
