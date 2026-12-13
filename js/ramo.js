// Arma tu ramo: elige de 5 a 9 flores, átalas con el listón y toca cada una para leer lo que dice de ti.
G.escenas.ramo = { titulo: "Arma tu ramo", montar(c) {
  const MIN = 5, MAX = 9;
  const pet = (n, rx, ry, d, col, r0 = 0) => { let s = ""; for (let i = 0; i < n; i++) s += '<ellipse rx="' + rx + '" ry="' + ry + '" cy="-' + d + '" fill="' + col + '" transform="rotate(' + (r0 + i * 360 / n) + ')"/>'; return s; };
  const hoja = (d) => '<path d="M0 0C-10-8-10-24 0-34C10-24 10-8 0 0Z" fill="' + d + '"/>';
  const hojas = (n, esc, col, r0 = 0) => { let s = ""; for (let i = 0; i < n; i++) s += '<g transform="rotate(' + (r0 + i * 360 / n) + ") scale(" + esc + ')">' + hoja(col) + "</g>"; return s; };
  const rosa = (col, osc) => '<circle r="25" fill="' + osc + '"/><circle r="21" fill="' + col + '"/><path d="M-3 0a3 3 0 1 1 6 0 6 6 0 0 1-12 0 10 10 0 0 1 20 0 14 14 0 0 1-28 0" fill="none" stroke="' + osc + '" stroke-width="2.6" stroke-linecap="round"/>';
  const HORT = ["#b99bff", "#c9b2ff", "#a785f5", "#d8c8ff"];
  const hortensia = () => { let s = ""; [[0, 1], [11, 6], [21, 10]].forEach(([r, n], ri) => { for (let i = 0; i < n; i++) { const a = i * 6.2832 / n + ri, cx = (Math.cos(a) * r).toFixed(1), cy = (Math.sin(a) * r).toFixed(1); s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (8 - ri) + '" fill="' + HORT[(i + ri) % 4] + '"/><circle cx="' + cx + '" cy="' + cy + '" r="2.2" fill="#fff" opacity=".7"/>'; } }); return s; };
  const mini = (x, y, col, n = 5, r = 4.5) => '<g transform="translate(' + x + " " + y + ')">' + pet(n, r * 0.9, r, r * 1.05, col) + '<circle r="' + r * 0.5 + '" fill="#ffe08a"/></g>';
  const DIB = {
    girasol: () => pet(14, 7, 15, 21, "#e8a317") + pet(14, 7, 15, 19, "#ffc533", 12) + '<circle r="12" fill="#5b3217"/><circle r="8" fill="#7a4520"/><circle r="2" cx="-3" cy="-2" fill="#c98b4a"/><circle r="2" cx="3" cy="2" fill="#c98b4a"/>',
    margarita: () => pet(10, 5, 13, 15, "#fff") + pet(10, 5, 13, 14, "#ece6fa", 18) + '<circle r="7" fill="#ffd34d"/>',
    rosa: () => rosa("#a46bff", "#6a3cc4"),
    peonia: () => rosa("#ff9ccf", "#d8559c") + '<circle r="26" fill="none" stroke="#ffd0e8" stroke-width="2" stroke-dasharray="4 5"/>',
    camelia: () => rosa("#fff0f6", "#e89ab8") + '<circle r="3" fill="#ffd34d"/>',
    hortensia,
    nochebuena: () => hojas(8, 1, "#b81c3a") + hojas(8, 0.72, "#e0334e", 22) + '<circle r="5" fill="#ffd34d"/><circle cx="-3" cy="-2" r="2.2" fill="#c98b1b"/><circle cx="3" cy="2" r="2.2" fill="#c98b1b"/>',
    tulipan: () => '<path d="M-16 -2C-16 14 16 14 16 -2L16 -26L6 -14L0 -30L-6 -14L-16 -26Z" fill="#ff7fb0"/><path d="M-6 -14L0 -30L6 -14C4 4 -4 4-6 -14Z" fill="#ffa6c8"/>',
    cerezo: () => { let s = ""; for (let i = 0; i < 5; i++) s += '<g transform="rotate(' + i * 72 + ') scale(.8)"><path d="M0 0C-12-6-14-26-5-30L0-25L5-30C14-26 12-6 0 0Z" fill="#ffc2dc" stroke="#f08ab4" stroke-width="1.2"/></g>'; let t = ""; for (let i = 0; i < 8; i++) { const a = i * 0.785; t += '<path d="M0 0L' + (Math.cos(a) * 9).toFixed(1) + " " + (Math.sin(a) * 9).toFixed(1) + '" stroke="#e0679c" stroke-width="1.2"/><circle cx="' + (Math.cos(a) * 9).toFixed(1) + '" cy="' + (Math.sin(a) * 9).toFixed(1) + '" r="1.5" fill="#c9457f"/>'; } return s + t + '<circle r="3" fill="#ffe08a"/>'; },
    amapola: () => '<g transform="rotate(45)"><circle cx="0" cy="-12" r="13" fill="#e8313f"/><circle cx="12" cy="0" r="13" fill="#d62836"/><circle cx="0" cy="12" r="13" fill="#e8313f"/><circle cx="-12" cy="0" r="13" fill="#d62836"/></g><circle r="7" fill="#2a1a2e"/>' + pet(8, 1.2, 3, 7, "#ffd34d"),
    orquidea: () => '<ellipse rx="5" ry="16" cy="-14" fill="#e6c4ff"/><ellipse rx="6" ry="14" transform="rotate(-62) translate(0 -14)" fill="#e6c4ff"/><ellipse rx="6" ry="14" transform="rotate(62) translate(0 -14)" fill="#e6c4ff"/><ellipse cx="-12" cy="-6" rx="13" ry="9" fill="#d7a8ff" transform="rotate(-25 -12 -6)"/><ellipse cx="12" cy="-6" rx="13" ry="9" fill="#d7a8ff" transform="rotate(25 12 -6)"/><ellipse cy="9" rx="8" ry="9" fill="#8b3fc4"/><circle cy="0" r="3" fill="#ffe08a"/>',
    lirio: () => hojas(6, 1, "#ff9f6e") + hojas(6, 0.8, "#ffe2c8", 30) + '<g stroke="#e8a317" stroke-width="2" stroke-linecap="round"><path d="M0 0V-18M0 0L-14-9M0 0L14-9M0 0L-9 11M0 0L9 11"/></g><circle cx="0" cy="-18" r="2.4" fill="#b8571f"/>',
    gerbera: () => pet(18, 3.2, 14, 15, "#ff5ea8") + pet(18, 3.2, 12, 13, "#ff8cc4", 10) + '<circle r="8" fill="#5b2a1a"/><circle r="4.5" fill="#a0603a"/>',
    nomeolvides: () => mini(-11, -5, "#6aa8ff") + mini(11, -8, "#7fb8ff") + mini(2, 11, "#5b94f5", 5, 5.5) + '<path d="M-11 0L2 8M11-3L2 8" stroke="#3f8f5a" stroke-width="2"/>',
    jazmin: () => { const j = (x, y, e) => '<g transform="translate(' + x + " " + y + ") scale(" + e + ')">' + pet(5, 3.6, 10, 9, "#fff") + '<circle r="3" fill="#ffe9a8"/></g>'; return j(-11, -7, 1) + j(12, -4, 0.9) + j(0, 12, 1.05) + '<circle cx="14" cy="-18" r="3" fill="#fff" stroke="#e8e0f0"/><circle cx="-16" cy="8" r="3" fill="#fff" stroke="#e8e0f0"/>'; },
    clavel: () => { let s = ""; for (let i = 0; i < 12; i++) { const a = i * 0.5236; s += '<circle cx="' + (Math.cos(a) * 14).toFixed(1) + '" cy="' + (Math.sin(a) * 14).toFixed(1) + '" r="8.5" fill="#e0334e"/>'; } for (let i = 0; i < 9; i++) { const a = i * 0.698 + 0.3; s += '<circle cx="' + (Math.cos(a) * 8).toFixed(1) + '" cy="' + (Math.sin(a) * 8).toFixed(1) + '" r="6.5" fill="#c4213e"/>'; } return s + '<circle r="6" fill="#ff5a6a"/>'; },
    dalia: () => hojas(12, 0.85, "#ff7a3d") + hojas(12, 0.6, "#ffa05c", 15) + hojas(8, 0.34, "#ffd08a") + '<circle r="3" fill="#b8571f"/>',
    lavanda: () => { let s = '<path d="M0 36V-26" stroke="#3f8f5a" stroke-width="3" fill="none"/>'; for (let k = 0; k < 6; k++) { const y = -30 + k * 8; s += '<ellipse cx="-4" cy="' + y + '" rx="3.4" ry="6" fill="' + (k % 2 ? "#a77bff" : "#8b5cf6") + '" transform="rotate(-20 -4 ' + y + ')"/><ellipse cx="4" cy="' + (y + 4) + '" rx="3.4" ry="6" fill="' + (k % 2 ? "#8b5cf6" : "#a77bff") + '" transform="rotate(20 4 ' + (y + 4) + ')"/>'; } return s + '<ellipse cy="-36" rx="3.2" ry="6" fill="#b99bff"/>'; },
    eucalipto: () => { let s = '<path d="M0 36C-4 10 4-10 0-34" stroke="#5f8f7c" stroke-width="3" fill="none"/>'; for (let k = 0; k < 6; k++) { const y = 26 - k * 11, sx = k % 2 ? 1 : -1; s += '<circle cx="' + sx * 9 + '" cy="' + y + '" r="' + (9 - k * 0.6) + '" fill="#9cc5b0" stroke="#6f9f8a" stroke-width="1.5"/>'; } return s + '<circle cy="-36" r="5" fill="#9cc5b0" stroke="#6f9f8a" stroke-width="1.5"/>'; },
    pino: () => { let s = '<path d="M0 36V-34" stroke="#3b5a45" stroke-width="3"/>'; for (let k = 0; k < 8; k++) { const y = 28 - k * 8; s += '<path d="M0 ' + y + 'L-14 ' + (y - 8) + 'M0 ' + y + 'L14 ' + (y - 8) + '" stroke="#2d7a55" stroke-width="3" stroke-linecap="round"/>'; } return s + '<circle cx="8" cy="12" r="4" fill="#e0334e"/><circle cx="-7" cy="-6" r="4" fill="#e0334e"/>'; },
    gato: () => { let s = '<path d="M-12 36C-14 6 12 4 8-18C6-30-4-34-8-30" stroke="#8d3b8f" stroke-width="3" fill="none"/>'; [[-12, 30, 7], [-9, 18, 8], [2, 8, 8], [10, -4, 8], [9, -16, 7], [2, -26, 6], [-6, -31, 5]].forEach(([x, y, r]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#c84fb0"/><circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="' + r * 0.45 + '" fill="#e58ad0"/>'; }); return s; }
  };
  // q = cualidad que resalta la flor; p = halago.
  const FL = {
    girasol: { n: "Girasol", q: "luz", p: "Tienes una luz que se nota aunque no lo intentes. Donde llegas, se siente." },
    lavanda: { n: "Lavanda", q: "ternura", p: "Contigo da gusto estar: transmites una calma que se contagia." },
    nochebuena: { n: "Nochebuena", q: "belleza", p: "Eres de esas personas que se ven lindas en todas las fotos, y ni cuenta se dan." },
    hortensia: { n: "Hortensia", q: "autentica", p: "Tienes una forma de ser tan genuina que da confianza. Eso vale muchísimo." },
    margarita: { n: "Margarita", q: "risa", p: "Tienes un sentido del humor buenísimo: contigo hasta una pregunta rara se vuelve plan." },
    tulipan: { n: "Tulipán", q: "gusto", p: "Tienes un gusto precioso para todo: la música, los colores, los detalles." },
    eucalipto: { n: "Eucalipto", q: "ingenio", p: "Piensas distinto, y eso te hace muy interesante. Da gusto escucharte." },
    pino: { n: "Rama de pino", q: "ternura", p: "Haces sentir la Navidad aunque sea julio. Eso no lo logra cualquiera." },
    rosa: { n: "Rosa morada", q: "belleza", p: "Eres muy linda, y lo mejor es que no es solo por fuera." },
    peonia: { n: "Peonía", q: "belleza", p: "Tu sonrisa le gana a cualquier ramo, y yo ya vi varios." },
    gato: { n: "Cola de gato", q: "autentica", p: "Tienes ese algo que cae bien hasta a los gatos, y ellos son muy exigentes." },
    cerezo: { n: "Flor de cerezo", q: "luz", p: "Hay personas que hacen más bonito el lugar donde llegan. Tú eres una." },
    amapola: { n: "Amapola", q: "valentia", p: "Eres más valiente de lo que crees, y eso se ve en cómo te animas a cosas nuevas." },
    orquidea: { n: "Orquídea", q: "gusto", p: "Tienes un estilo elegante sin esfuerzo. Pareces sacada de una revista, pero más divertida." },
    lirio: { n: "Lirio", q: "ingenio", p: "Tienes una forma de ver las cosas que no se encuentra en cualquier lado." },
    gerbera: { n: "Gerbera", q: "risa", p: "Tu risa es de lo mejor que tiene este diciembre. En serio." },
    nomeolvides: { n: "No me olvides", q: "ternura", p: "Eres de las personas que se quedan en la memoria, y siempre para bien." },
    jazmin: { n: "Jazmín", q: "autentica", p: "Eres tan natural que haces que los demás se relajen. Ese es un talento raro." },
    clavel: { n: "Clavel", q: "valentia", p: "Tienes mucho carácter, y se nota en lo bonito: sabes lo que quieres y lo dices con gracia." },
    dalia: { n: "Dalia", q: "luz", p: "Todo lo haces con un estilo muy tuyo, y brillas incluso cuando estás cansada." },
    camelia: { n: "Camelia", q: "gusto", p: "Tienes una elegancia tranquila que no se aprende. Se trae, y tú la traes." }
  };
  const FINAL = {
    luz: ["Ramo luminoso", "Tu ramo salió lleno de luz, y no es casualidad: así eres tú. Entras a un lugar y todo se siente más cálido. Ojalá nunca te falte quien te lo recuerde."],
    risa: ["Ramo de las que hacen reír", "Tienes un humor que arregla tardes enteras. Tus ocurrencias, tus preguntas raras y tu risa son de lo mejor que me ha pasado este mes. No cambies eso."],
    ingenio: ["Ramo de mente brillante", "Eres de las personas que escuchan, piensan y luego dicen justo lo que hacía falta. Tu cabeza es una compañía buenísima, y platicar contigo siempre deja algo nuevo."],
    ternura: ["Ramo de buen corazón", "Tienes una forma suave de hacer sentir bien a los demás, sin hacer ruido y sin pedir nada. Eso vale mucho más de lo que se ve, y se nota que lo haces de verdad."],
    autentica: ["Ramo auténtico", "Lo más bonito de ti es que eres tú, sin adornos de más. Esa honestidad se siente fresca y da confianza. Quédate así, que así estás perfecta."],
    gusto: ["Ramo con muy buen gusto", "Elegiste flores como quien sabe lo que le gusta, y eso dice mucho de ti: tienes ojo para lo bonito. No me sorprende, porque eres una de las cosas más lindas que he visto."],
    valentia: ["Ramo de carácter", "Hay fuerza en tus decisiones y en cómo te plantas ante las cosas. Eres valiente aunque a veces no te lo creas, y eso inspira a quien está cerca."],
    belleza: ["Ramo precioso", "Eres muy linda, Gaby, y no solo por cómo te ves: lo eres en cómo hablas, en cómo ríes y en cómo tratas a los demás. Ojalá te lo digan más seguido, y que lo creas."]
  };
  const CIERRE = "Es un ramo de píxeles para alguien que se merece uno de verdad. Feliz Navidad, ";
  const IDS = Object.keys(FL);

  // Abanico: de 5 a 9 flores; con 6 o más se reparten en dos filas para que quepan.
  function posiciones(n) {
    const esc = n <= 5 ? 1 : n <= 7 ? 0.86 : 0.76, out = [];
    for (let k = 0; k < n; k++) {
      const t = n === 1 ? 0.5 : k / (n - 1), ang = (t - 0.5) * 2 * 40, rad = ang * Math.PI / 180;
      const R = n <= 5 ? 185 : (k % 2 === 0 ? 190 : 128);
      out.push({ k, x: 150 + Math.sin(rad) * R, y: 262 - Math.cos(rad) * R, r: ang * 0.7, s: esc, R });
    }
    return out;
  }
  const miniatura = (id) => '<svg viewBox="-34 -42 68 84" aria-hidden="true">' + DIB[id]() + "</svg>";
  const rama = ["lavanda", "eucalipto", "pino", "gato", "nomeolvides", "jazmin"];

  c.innerHTML =
    '<p class="kicker centro">Estación</p><h2 class="centro">Arma tu ramo</h2>' +
    '<p class="sub centro" id="r-guia">Elige de 5 a 9 flores de la mesa. Cada una guarda un mensaje para ti, pero no sabrás cuál hasta que armes el ramo.</p>' +
    '<div class="ramo-caja" id="r-caja"><svg id="r-svg" viewBox="0 0 300 340" role="img" aria-label="Florero con tu ramo"><defs><radialGradient id="r-halo" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#ffe08a" stop-opacity=".35"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="300" height="340" fill="url(#r-halo)"/>' +
    '<g id="r-hojas"><path d="M150 250C120 220 96 196 88 160C122 176 140 206 150 250Z" fill="#2f8a5e"/><path d="M150 250C180 218 206 194 214 156C178 174 160 206 150 250Z" fill="#3aa070"/><path d="M150 250C146 210 146 170 150 130C158 170 156 210 150 250Z" fill="#256e4c"/></g>' +
    '<g id="r-tallos"></g><g id="r-jarron"><path d="M98 252h104l8 18v46a14 14 0 0 1-14 14H104a14 14 0 0 1-14-14v-46Z" fill="#cfe8ff" fill-opacity=".22" stroke="#d8c8ff" stroke-width="3"/><path d="M94 282h112v34a12 12 0 0 1-12 12h-88a12 12 0 0 1-12-12Z" fill="#7fb6ff" fill-opacity=".28"/></g>' +
    '<g id="r-papel" visibility="hidden"><path d="M150 330L74 190Q150 164 226 190Z" fill="#ecd9ad"/><path d="M150 330L112 180M150 330L190 180" stroke="#c9ad76" stroke-width="2" fill="none"/><path d="M104 214Q150 230 196 214L194 230Q150 246 106 230Z" fill="#ff9ccf"/><path d="M150 232C130 214 112 224 122 240 134 250 148 240 150 232ZM150 232C170 214 188 224 178 240 166 250 152 240 150 232Z" fill="#e0479e"/><circle cx="150" cy="233" r="6" fill="#ff9ccf"/></g>' +
    '<g id="r-cabezas"></g><g id="r-fx"></g></svg></div>' +
    '<div id="r-frase"></div>' +
    '<div class="mesa-f" id="r-mesa"></div>' +
    '<p class="sub centro peq" id="r-cont">0 de ' + MAX + " flores (mínimo " + MIN + ")</p>" +
    '<div class="centro"><button class="btn" id="r-atar" disabled>' + ic("gift") + ' Atar el ramo</button><button class="btn sec" id="r-vac">' + ic("undo") + ' Vaciar</button></div>' +
    '<div id="r-final"></div><div class="centro"><button class="btn sec" id="r-vm" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const sv = $("#r-svg");
  let elegidas = [], atado = false, leidas = new Set(), nuevo = -1;
  IDS.forEach((id) => {
    const b = el("button", "flor-b", miniatura(id) + "<span>" + FL[id].n + "</span>"); b.dataset.id = id;
    b.addEventListener("click", () => {
      if (atado) return;
      const k = elegidas.indexOf(id);
      if (k >= 0) { elegidas.splice(k, 1); G.sfx.tap(); }
      else if (elegidas.length >= MAX) { G.aviso("El ramo ya tiene " + MAX + " flores. Quita una para cambiarla."); G.sfx.error(); return; }
      else { elegidas.push(id); nuevo = elegidas.length - 1; G.sfx.nota(elegidas.length); G.vibrar(10); G.chispasEn(b, 6); }
      dibujar();
    });
    $("#r-mesa").appendChild(b);
  });
  function dibujar() {
    $("#r-tallos").innerHTML = ""; $("#r-cabezas").innerHTML = "";
    const pos = posiciones(elegidas.length).sort((a, b) => b.R - a.R);   // las de fondo primero
    pos.forEach((P) => {
      const i = P.k, id = elegidas[i], esRama = rama.includes(id), cy = esRama ? P.y + 8 * P.s : P.y;
      $("#r-tallos").insertAdjacentHTML("beforeend", '<path d="M150 252Q' + (150 + (P.x - 150) * 0.35).toFixed(1) + " " + ((cy + 252) / 2 + 20).toFixed(1) + " " + P.x.toFixed(1) + " " + (cy + 22 * P.s).toFixed(1) + '" stroke="#2f8a5e" stroke-width="4" fill="none" stroke-linecap="round"/>');
      const g = el("div"); g.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg"><g class="cab" data-i="' + i + '" transform="translate(' + P.x.toFixed(1) + " " + cy.toFixed(1) + ") rotate(" + P.r.toFixed(1) + ") scale(" + P.s + ')"><g class="cab-i' + (i === nuevo ? " nueva" : "") + '">' + DIB[id]() + "</g></g></svg>";
      const nodo = g.querySelector(".cab"); $("#r-cabezas").appendChild(nodo);
      nodo.addEventListener("click", () => leer(i, nodo));
    });
    nuevo = -1;
    $("#r-mesa").querySelectorAll(".flor-b").forEach((b) => b.classList.toggle("sel", elegidas.includes(b.dataset.id)));
    $("#r-cont").textContent = elegidas.length + " de " + MAX + " flores (mínimo " + MIN + ")";
    $("#r-atar").disabled = elegidas.length < MIN;
    $("#r-guia").textContent = elegidas.length < MIN ? "Elige de 5 a 9 flores de la mesa. Cada una guarda un mensaje para ti, pero no sabrás cuál hasta que armes el ramo." : elegidas.length < MAX ? "Puedes agregar más flores o atar el ramo ya." : "Ramo lleno. Ata el listón.";
  }
  $("#r-vac").addEventListener("click", () => { if (atado) return; elegidas = []; G.sfx.tap(); dibujar(); });
  $("#r-atar").addEventListener("click", () => {
    if (elegidas.length < MIN || atado) return; atado = true; G.sfx.magia(); G.vibrar(25);
    $("#r-jarron").setAttribute("visibility", "hidden"); $("#r-papel").setAttribute("visibility", "visible"); $("#r-papel").classList.add("envuelve");
    sv.classList.add("atado"); $("#r-mesa").hidden = true; $("#r-atar").hidden = true; $("#r-vac").hidden = true; $("#r-cont").hidden = true;
    G.lluvia(26); G.chispasEn($("#r-caja"), 16);
    $("#r-guia").textContent = "Toca cada flor para leer lo que dice de ti.";
    $("#r-caja").classList.add("lista");
    $("#r-frase").innerHTML = '<p class="sub centro peq" id="r-prog-l">Mensajes leídos: 0 de ' + elegidas.length + "</p>";
  });
  function leer(i, nodo) {
    if (!atado) return;
    const id = elegidas[i], d = FL[id]; G.sfx.nota(i + 1); G.vibrar(10); G.chispasEn(nodo, 8);
    sv.querySelectorAll(".cab").forEach((n) => n.classList.toggle("act", n === nodo));
    leidas.add(i);
    $("#r-frase").innerHTML = '<div class="tarjeta frase-f"><span class="kicker">Para ti</span><h3>' + d.n + "</h3><p>" + d.p + '</p></div><p class="sub centro peq" id="r-prog-l">Mensajes leídos: ' + leidas.size + " de " + elegidas.length + "</p>";
    if (leidas.size === elegidas.length) setTimeout(terminar, 1200);
  }
  function dominante() {
    const cuenta = {}; elegidas.forEach((id) => { const q = FL[id].q; cuenta[q] = (cuenta[q] || 0) + 1; });
    let mejor = null; elegidas.forEach((id) => { const q = FL[id].q; if (!mejor || cuenta[q] > cuenta[mejor]) mejor = q; });   // en empate gana la que se eligió primero
    return mejor;
  }
  function guardarImagen(titulo) {
    const clon = sv.cloneNode(true); clon.setAttribute("width", "800"); clon.setAttribute("height", "907");
    clon.querySelectorAll(".act").forEach((n) => n.classList.remove("act"));
    let xml = new XMLSerializer().serializeToString(clon); if (!/xmlns=/.test(xml.slice(0, 120))) xml = xml.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas"); cv.width = 900; cv.height = 1180; const x = cv.getContext("2d");
      const g = x.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, "#150a38"); g.addColorStop(1, "#5a2e9a"); x.fillStyle = g; x.fillRect(0, 0, 900, 1180);
      x.drawImage(img, 50, 130, 800, 907); x.textAlign = "center"; x.fillStyle = "#ffe08a"; x.font = "italic 600 62px Fredoka, Georgia, serif"; x.fillText(titulo, 450, 92);
      x.fillStyle = "#fff"; x.font = "italic 600 40px Fredoka, Georgia, serif"; x.fillText("Para " + NOMBRE + ", con cariño", 450, 1110);
      G.verImagen(cv, "mi-ramo.png", "Tu ramo");
    };
    img.onerror = () => G.aviso("No pude crear la imagen. Haz una captura de pantalla.");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  }
  function terminar() {
    if ($("#r-final").childElementCount) return;
    const q = dominante(), f = FINAL[q];
    G.listo("ramo", { dorada: elegidas.length >= 7 }); G.premio("ramo"); G.sfx.magia(); G.lluvia(34);
    $("#r-guia").textContent = "Ramo terminado.";
    $("#r-final").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">Tu ramo</span><h3>' + f[0] + "</h3><p>" + f[1] + "</p><p class='cierre'>" + CIERRE + NOMBRE + '.</p><div class="centro"><button class="btn" id="r-gd">' + ic("download") + ' Guardar ramo</button><button class="btn sec" id="r-otro">' + ic("refresh") + " Armar otro</button></div></div>";
    $("#r-vm").hidden = false; $("#r-final").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#r-otro").addEventListener("click", () => G.ir("ramo"));
    $("#r-gd").addEventListener("click", () => guardarImagen(f[0]));
  }
  $("#r-vm").addEventListener("click", () => G.ir("mapa"));
  dibujar();
} };
