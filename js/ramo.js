// Arma tu ramo: elige 5 flores, átalas con el listón y toca cada una para leer lo que dice.
G.escenas.ramo = { titulo: "Arma tu ramo", montar(c) {
  const pet = (n, rx, ry, d, col, r0 = 0) => { let s = ""; for (let i = 0; i < n; i++) s += '<ellipse rx="' + rx + '" ry="' + ry + '" cy="-' + d + '" fill="' + col + '" transform="rotate(' + (r0 + i * 360 / n) + ')"/>'; return s; };
  const rosa = (col, osc) => '<circle r="25" fill="' + osc + '"/><circle r="21" fill="' + col + '"/><path d="M-3 0a3 3 0 1 1 6 0 6 6 0 0 1-12 0 10 10 0 0 1 20 0 14 14 0 0 1-28 0" fill="none" stroke="' + osc + '" stroke-width="2.6" stroke-linecap="round"/>';
  const HORT = ["#b99bff", "#c9b2ff", "#a785f5", "#d8c8ff"];
  const hortensia = () => { let s = ""; [[0, 1], [11, 6], [21, 10]].forEach(([r, n], ri) => { for (let i = 0; i < n; i++) { const a = i * 6.2832 / n + ri; s += '<circle cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" r="' + (8 - ri) + '" fill="' + HORT[(i + ri) % 4] + '"/><circle cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" r="2.2" fill="#fff" opacity=".7"/>'; } }); return s; };
  const hoja = (d) => '<path d="M0 0C-10-8-10-24 0-34C10-24 10-8 0 0Z" fill="' + d + '"/>';
  const DIB = {
    girasol: () => pet(14, 7, 15, 21, "#e8a317") + pet(14, 7, 15, 19, "#ffc533", 12) + '<circle r="12" fill="#5b3217"/><circle r="8" fill="#7a4520"/><circle r="2" cx="-3" cy="-2" fill="#c98b4a"/><circle r="2" cx="3" cy="2" fill="#c98b4a"/>',
    margarita: () => pet(10, 5, 13, 15, "#fff") + pet(10, 5, 13, 14, "#ece6fa", 18) + '<circle r="7" fill="#ffd34d"/>',
    rosa: () => rosa("#a46bff", "#6a3cc4"),
    peonia: () => rosa("#ff9ccf", "#d8559c") + '<circle r="26" fill="none" stroke="#ffd0e8" stroke-width="2" stroke-dasharray="4 5"/>',
    hortensia,
    nochebuena: () => { let s = ""; for (let i = 0; i < 8; i++) s += '<g transform="rotate(' + i * 45 + ')">' + hoja("#b81c3a") + "</g>"; for (let i = 0; i < 8; i++) s += '<g transform="rotate(' + (22 + i * 45) + ') scale(.72)">' + hoja("#e0334e") + "</g>"; return s + '<circle r="5" fill="#ffd34d"/><circle cx="-3" cy="-2" r="2.2" fill="#c98b1b"/><circle cx="3" cy="2" r="2.2" fill="#c98b1b"/>'; },
    tulipan: () => '<path d="M-16 -2C-16 14 16 14 16 -2L16 -26L6 -14L0 -30L-6 -14L-16 -26Z" fill="#ff7fb0"/><path d="M-6 -14L0 -30L6 -14C4 4 -4 4-6 -14Z" fill="#ffa6c8"/>',
    lavanda: () => { let s = '<path d="M0 36V-26" stroke="#3f8f5a" stroke-width="3" fill="none"/>'; for (let k = 0; k < 6; k++) { const y = -30 + k * 8; s += '<ellipse cx="-4" cy="' + y + '" rx="3.4" ry="6" fill="' + (k % 2 ? "#a77bff" : "#8b5cf6") + '" transform="rotate(-20 -4 ' + y + ')"/><ellipse cx="4" cy="' + (y + 4) + '" rx="3.4" ry="6" fill="' + (k % 2 ? "#8b5cf6" : "#a77bff") + '" transform="rotate(20 4 ' + (y + 4) + ')"/>'; } return s + '<ellipse cy="-36" rx="3.2" ry="6" fill="#b99bff"/>'; },
    eucalipto: () => { let s = '<path d="M0 36C-4 10 4-10 0-34" stroke="#5f8f7c" stroke-width="3" fill="none"/>'; for (let k = 0; k < 6; k++) { const y = 26 - k * 11, sx = k % 2 ? 1 : -1; s += '<circle cx="' + sx * 9 + '" cy="' + y + '" r="' + (9 - k * 0.6) + '" fill="#9cc5b0" stroke="#6f9f8a" stroke-width="1.5"/>'; } return s + '<circle cy="-36" r="5" fill="#9cc5b0" stroke="#6f9f8a" stroke-width="1.5"/>'; },
    pino: () => { let s = '<path d="M0 36V-34" stroke="#3b5a45" stroke-width="3"/>'; for (let k = 0; k < 8; k++) { const y = 28 - k * 8; s += '<path d="M0 ' + y + 'L-14 ' + (y - 8) + 'M0 ' + y + 'L14 ' + (y - 8) + '" stroke="#2d7a55" stroke-width="3" stroke-linecap="round"/>'; } return s + '<circle cx="8" cy="12" r="4" fill="#e0334e"/><circle cx="-7" cy="-6" r="4" fill="#e0334e"/>'; },
    gato: () => { let s = '<path d="M-12 36C-14 6 12 4 8-18C6-30-4-34-8-30" stroke="#8d3b8f" stroke-width="3" fill="none"/>'; [[-12, 30, 7], [-9, 18, 8], [2, 8, 8], [10, -4, 8], [9, -16, 7], [2, -26, 6], [-6, -31, 5]].forEach(([x, y, r]) => { s += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#c84fb0"/><circle cx="' + (x - 2) + '" cy="' + (y - 2) + '" r="' + r * 0.45 + '" fill="#e58ad0"/>'; }); return s; }
  };
  const IDS = Object.keys(RAMO_TXT);
  const SLOTS = [[78, 134, -22], [120, 92, -10], [150, 66, 0], [182, 96, 10], [224, 136, 24]];
  const rama = ["lavanda", "eucalipto", "pino", "gato"];
  c.innerHTML =
    '<p class="kicker centro">Estación</p><h2 class="centro">Arma tu ramo</h2>' +
    '<p class="sub centro" id="r-guia">Elige 5 flores de la mesa. Cada una trae un mensaje, pero no se sabe cuál hasta que armes el ramo.</p>' +
    '<div class="ramo-caja" id="r-caja"><svg id="r-svg" viewBox="0 0 300 340" role="img" aria-label="Florero con tu ramo"><defs><radialGradient id="r-halo" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#ffe08a" stop-opacity=".35"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>' +
    '<rect width="300" height="340" fill="url(#r-halo)"/>' +
    '<g id="r-hojas"><path d="M150 250C120 220 96 196 88 160C122 176 140 206 150 250Z" fill="#2f8a5e"/><path d="M150 250C180 218 206 194 214 156C178 174 160 206 150 250Z" fill="#3aa070"/><path d="M150 250C146 210 146 170 150 130C158 170 156 210 150 250Z" fill="#256e4c"/></g>' +
    '<g id="r-tallos"></g><g id="r-jarron"><path d="M98 252h104l8 18v46a14 14 0 0 1-14 14H104a14 14 0 0 1-14-14v-46Z" fill="#cfe8ff" fill-opacity=".22" stroke="#d8c8ff" stroke-width="3"/><path d="M94 282h112v34a12 12 0 0 1-12 12h-88a12 12 0 0 1-12-12Z" fill="#7fb6ff" fill-opacity=".28"/></g>' +
    '<g id="r-papel" visibility="hidden"><path d="M150 330L74 190Q150 164 226 190Z" fill="#ecd9ad"/><path d="M150 330L112 180M150 330L190 180" stroke="#c9ad76" stroke-width="2" fill="none"/><path d="M104 214Q150 230 196 214L194 230Q150 246 106 230Z" fill="#ff9ccf"/><path d="M150 232C130 214 112 224 122 240 134 250 148 240 150 232ZM150 232C170 214 188 224 178 240 166 250 152 240 150 232Z" fill="#e0479e"/><circle cx="150" cy="233" r="6" fill="#ff9ccf"/></g>' +
    '<g id="r-cabezas"></g><g id="r-fx"></g></svg></div>' +
    '<div id="r-frase"></div>' +
    '<div class="mesa-f" id="r-mesa"></div>' +
    '<p class="sub centro peq" id="r-cont">0 de 5 flores</p>' +
    '<div class="centro"><button class="btn" id="r-atar" disabled>' + ic("gift") + ' Atar el ramo</button><button class="btn sec" id="r-vac">' + ic("undo") + ' Vaciar</button></div>' +
    '<div id="r-final"></div><div class="centro"><button class="btn sec" id="r-vm" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const sv = $("#r-svg");
  let elegidas = [], atado = false, leidas = new Set(), nuevo = -1;
  const miniatura = (id) => '<svg viewBox="-34 -42 68 84" aria-hidden="true">' + DIB[id]() + "</svg>";
  IDS.forEach((id) => {
    const b = el("button", "flor-b", miniatura(id) + "<span>" + RAMO_TXT[id].n + "</span>"); b.dataset.id = id;
    b.addEventListener("click", () => {
      if (atado) return;
      const k = elegidas.indexOf(id);
      if (k >= 0) { elegidas.splice(k, 1); G.sfx.tap(); }
      else if (elegidas.length >= 5) { G.aviso("El ramo ya tiene 5 flores. Quita una para cambiarla."); G.sfx.error(); return; }
      else { elegidas.push(id); nuevo = elegidas.length - 1; G.sfx.nota(elegidas.length * 2); G.vibrar(10); G.chispasEn(b, 6); }
      dibujar();
    });
    $("#r-mesa").appendChild(b);
  });
  function dibujar() {
    $("#r-tallos").innerHTML = ""; $("#r-cabezas").innerHTML = "";
    elegidas.forEach((id, i) => {
      const [x, y, r] = SLOTS[i], esRama = rama.includes(id), cy = esRama ? y + 8 : y;
      $("#r-tallos").insertAdjacentHTML("beforeend", '<path d="M150 252Q' + (150 + (x - 150) * 0.35) + " " + (y + 90) + " " + x + " " + (cy + 22) + '" stroke="#2f8a5e" stroke-width="4" fill="none" stroke-linecap="round"/>');
      const g = el("div"); g.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg"><g class="cab" data-i="' + i + '" transform="translate(' + x + " " + cy + ") rotate(" + r + ')"><g class="cab-i' + (i === nuevo ? " nueva" : "") + '">' + DIB[id]() + "</g></g></svg>";
      const nodo = g.querySelector(".cab"); $("#r-cabezas").appendChild(nodo);
      nodo.addEventListener("click", () => leer(i, nodo));
    });
    nuevo = -1;
    sv.querySelectorAll(".flor-v").forEach((n) => n.remove());
    $("#r-mesa").querySelectorAll(".flor-b").forEach((b) => { const k = elegidas.indexOf(b.dataset.id); b.classList.toggle("sel", k >= 0); });
    $("#r-cont").textContent = elegidas.length + " de 5 flores";
    $("#r-atar").disabled = elegidas.length < 5;
    $("#r-guia").textContent = elegidas.length < 5 ? "Elige 5 flores de la mesa. Cada una trae un mensaje, pero no se sabe cuál hasta que armes el ramo." : "Listo. Ata el ramo con su listón.";
  }
  $("#r-vac").addEventListener("click", () => { if (atado) return; elegidas = []; G.sfx.tap(); dibujar(); });
  $("#r-atar").addEventListener("click", () => {
    if (elegidas.length < 5 || atado) return; atado = true; G.sfx.magia(); G.vibrar(25);
    $("#r-jarron").setAttribute("visibility", "hidden"); $("#r-papel").setAttribute("visibility", "visible"); $("#r-papel").classList.add("envuelve");
    sv.classList.add("atado"); $("#r-mesa").hidden = true; $("#r-atar").hidden = true; $("#r-vac").hidden = true; $("#r-cont").hidden = true;
    G.lluvia(26); G.chispasEn($("#r-caja"), 16);
    $("#r-guia").textContent = "Toca cada flor para leer lo que dice.";
    $("#r-caja").classList.add("lista");
    $("#r-frase").innerHTML = '<p class="sub centro peq" id="r-prog-l">Mensajes leídos: 0 de 5</p>';
  });
  function leer(i, nodo) {
    if (!atado) return;
    const id = elegidas[i], d = RAMO_TXT[id]; G.sfx.nota(i * 2 + 1); G.vibrar(10); G.chispasEn(nodo, 8);
    sv.querySelectorAll(".cab").forEach((n) => n.classList.toggle("act", n === nodo));
    leidas.add(i);
    $("#r-frase").innerHTML = '<div class="tarjeta frase-f ' + d.t + '"><span class="kicker">' + (d.t === "broma" ? "Con humor" : "Con cariño") + "</span><h3>" + d.n + "</h3><p>" + d.p + '</p></div><p class="sub centro peq" id="r-prog-l">Mensajes leídos: ' + leidas.size + " de 5</p>";
    if (leidas.size === 5) setTimeout(terminar, 1200);
  }
  function terminar() {
    if ($("#r-final").childElementCount) return;
    const b = elegidas.filter((id) => RAMO_TXT[id].t === "broma").length, f = b === 0 ? RAMO_FINAL.serio : b >= 3 ? RAMO_FINAL.risa : RAMO_FINAL.mixto;
    G.listo("ramo"); G.premio("ramo"); G.sfx.magia(); G.lluvia(34);
    $("#r-guia").textContent = "Ramo terminado.";
    $("#r-final").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">Tu ramo</span><h3>' + f[0] + "</h3><p>" + f[1] + "</p><p class='cierre'>" + RAMO_FINAL.cierre + NOMBRE + '.</p><div class="centro"><button class="btn" id="r-gd">' + ic("download") + ' Guardar ramo</button><button class="btn sec" id="r-otro">' + ic("refresh") + " Armar otro</button></div></div>";
    $("#r-vm").hidden = false; $("#r-final").scrollIntoView({ behavior: "smooth", block: "center" });
    $("#r-otro").addEventListener("click", () => G.ir("ramo"));
    $("#r-gd").addEventListener("click", () => {
      const xml = new XMLSerializer().serializeToString(sv).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="907"'), img = new Image();
      img.onload = () => {
        const cv = document.createElement("canvas"); cv.width = 900; cv.height = 1180; const x = cv.getContext("2d");
        const g = x.createLinearGradient(0, 0, 0, 1180); g.addColorStop(0, "#150a38"); g.addColorStop(1, "#5a2e9a"); x.fillStyle = g; x.fillRect(0, 0, 900, 1180);
        x.drawImage(img, 50, 120, 800, 907); x.textAlign = "center"; x.fillStyle = "#ffe08a"; x.font = "italic 600 64px Fraunces, Georgia, serif"; x.fillText(f[0], 450, 90);
        x.fillStyle = "#fff"; x.font = "italic 600 40px Fraunces, Georgia, serif"; x.fillText("Para " + NOMBRE + ", con cariño", 450, 1110);
        cv.toBlob(async (blob) => {
          if (!blob) { G.aviso("No pude guardarlo. Haz una captura."); return; }
          const file = new File([blob], "mi-ramo.png", { type: "image/png" });
          try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; } } catch (er) { if (er && er.name === "AbortError") return; }
          const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "mi-ramo.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); G.aviso("Ramo guardado");
        });
      };
      img.onerror = () => G.aviso("No pude guardarlo. Haz una captura.");
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
    });
  }
  $("#r-vm").addEventListener("click", () => G.ir("mapa"));
  dibujar();
} };
