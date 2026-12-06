// Colorear la Navidad: elige un color y toca una zona para llenarla con la cubeta.
G.escenas.colorear = { titulo: "Colorea la Navidad", montar(c) {
  // Cada zona se rellena sola. Los trazos finos de adorno no se pintan.
  const Z = [
    ["cielo", '<rect x="0" y="0" width="300" height="360"/>'],
    ["luna", '<circle cx="246" cy="52" r="26"/>'],
    ["colina", '<path d="M0 238Q90 192 190 230T300 212V300H0Z"/>'],
    ["nieve", '<path d="M0 262Q75 238 150 258T300 246V360H0Z"/>'],
    ["copa3", '<path d="M150 150L82 256H218Z"/>'],
    ["copa2", '<path d="M150 100L96 190H204Z"/>'],
    ["copa1", '<path d="M150 62L108 132H192Z"/>'],
    ["tronco", '<rect x="136" y="256" width="28" height="30"/>'],
    ["estrella", '<path d="M150 30l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z"/>'],
    ["bola1", '<circle cx="138" cy="112" r="8"/>'],
    ["bola2", '<circle cx="166" cy="168" r="9"/>'],
    ["bola3", '<circle cx="120" cy="222" r="9"/>'],
    ["bola4", '<circle cx="182" cy="236" r="9"/>'],
    ["gato", '<ellipse cx="240" cy="304" rx="24" ry="30"/>'],
    ["cabeza", '<path d="M222 280L222 256L233 264Q240 262 247 264L258 256L258 280Q240 298 222 280Z"/>'],
    ["gorro", '<path d="M224 262L242 226L258 260Z"/>'],
    ["pompon", '<circle cx="243" cy="224" r="6"/>'],
    ["caja1", '<rect x="34" y="304" width="52" height="40"/>'],
    ["tapa1", '<rect x="30" y="292" width="60" height="14"/>'],
    ["caja2", '<rect x="92" y="320" width="40" height="30"/>'],
    ["tapa2", '<rect x="88" y="311" width="48" height="11"/>']
  ];
  const adorno =
    '<g class="trazo-f" fill="none" stroke="#2b1362" stroke-width="2.2" stroke-linecap="round">' +
    '<path d="M60 298v46M34 324h52"/><path d="M60 292c-12-14-24-6-14 0 4 2 10 0 14 0ZM60 292c12-14 24-6 14 0-4 2-10 0-14 0Z"/>' +
    '<path d="M112 311v39M92 336h40"/><path d="M230 304c-6 6-6 16 2 22M262 304c2-10-4-18-12-16"/>' +
    '<path d="M231 270q3 3 6 0M249 270q-3 3-6 0"/><path d="M263 304c14 6 20 16 14 26"/></g>' +
    '<g fill="#2b1362"><circle cx="232" cy="273" r="2"/><circle cx="248" cy="273" r="2"/><path d="M237 279l3 3 3-3Z"/></g>' +
    '<g fill="none" stroke="#2b126388" stroke-width="2" stroke-linecap="round"><path d="M40 50l0 0M70 90l0 0M210 100l0 0M262 120l0 0M24 130l0 0M200 36l0 0" stroke-width="6"/></g>';
  c.innerHTML =
    '<p class="kicker centro">Minijuego</p><h2 class="centro">Colorea la Navidad</h2>' +
    '<p class="sub centro" id="p-guia">Elige un color y toca una zona. Sin límite de tiempo ni de intentos.</p>' +
    '<div class="lienzo-p"><svg id="p-svg" viewBox="0 0 300 360" role="img" aria-label="Dibujo navideño para colorear"><g id="p-g">' +
    Z.map(([id, f]) => '<g class="zona" data-z="' + id + '" fill="#f6f1ff" stroke="#2b1362" stroke-width="2.2" stroke-linejoin="round">' + f + "</g>").join("") +
    "</g>" + adorno + '<g id="p-fx"></g></svg></div>' +
    '<p class="sub centro peq" id="p-prog"></p>' +
    '<div class="paleta" id="p-pal"></div>' +
    '<div class="centro"><button class="btn sec" id="p-undo">' + ic("undo") + ' Deshacer</button><button class="btn sec" id="p-rand">' + ic("wand") + ' Sorpréndeme</button><button class="btn" id="p-save">' + ic("download") + ' Guardar imagen</button></div>' +
    '<div class="centro"><button class="btn sec" id="p-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const svg = $("#p-svg"), pal = $("#p-pal"), pila = [], hechas = new Set();
  let color = PINTURAS[0];
  PINTURAS.forEach((col, i) => {
    const b = el("button", "tinta" + (i === 0 ? " sel" : ""), ic("bucket")); b.style.setProperty("--c", col); b.setAttribute("aria-label", "Color " + (i + 1));
    b.addEventListener("click", () => { color = col; pal.querySelectorAll(".tinta").forEach((t) => t.classList.toggle("sel", t === b)); G.sfx.nota(i); });
    pal.appendChild(b);
  });
  const total = Z.length;
  function prog() {
    $("#p-prog").textContent = hechas.size + " de " + total + " zonas pintadas";
    if (hechas.size >= Math.ceil(total * 0.85)) { G.listo("colorear"); $("#p-fin").hidden = false; }
    if (hechas.size === total) { G.premio("color"); G.lluvia(26); G.aviso("Quedó precioso"); }
  }
  function pintar(z, col, ev) {
    const antes = z.getAttribute("fill"); pila.push([z, antes, z.dataset.p]);
    z.setAttribute("fill", col); z.dataset.p = "1"; hechas.add(z.dataset.z);
    // Onda de pintura que sale del punto donde tocó.
    if (ev && !reducido) {
      const pt = svg.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; const p = pt.matrixTransform(svg.getScreenCTM().inverse());
      const o = document.createElementNS("http://www.w3.org/2000/svg", "circle"); o.setAttribute("cx", p.x); o.setAttribute("cy", p.y); o.setAttribute("r", 4); o.setAttribute("fill", col); o.setAttribute("class", "onda"); $("#p-fx").appendChild(o); o.addEventListener("animationend", () => o.remove());
    }
    G.sfx.tap(); G.vibrar(8); prog();
  }
  svg.addEventListener("click", (e) => {
    const z = e.target.closest(".zona"); if (!z) return; if (z.getAttribute("fill") === color && z.dataset.p) return;
    pintar(z, color, e);
  });
  $("#p-undo").addEventListener("click", () => {
    const u = pila.pop(); if (!u) { G.aviso("No hay nada que deshacer"); return; }
    u[0].setAttribute("fill", u[1]); if (u[2]) u[0].dataset.p = u[2]; else { delete u[0].dataset.p; }
    hechas.clear(); svg.querySelectorAll(".zona").forEach((z) => z.dataset.p && hechas.add(z.dataset.z)); prog(); G.sfx.tap();
  });
  $("#p-rand").addEventListener("click", () => {
    svg.querySelectorAll(".zona").forEach((z, i) => { if (!z.dataset.p) setTimeout(() => pintar(z, PINTURAS[Math.floor(Math.random() * (PINTURAS.length - 1))]), reducido ? 0 : i * 70); });
  });
  $("#p-save").addEventListener("click", () => {
    const xml = new XMLSerializer().serializeToString(svg).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1080"'), img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas"); cv.width = 900; cv.height = 1080; cv.getContext("2d").drawImage(img, 0, 0, 900, 1080);
      cv.toBlob(async (blob) => {
        if (!blob) { G.aviso("No pude guardarlo. Haz una captura."); return; }
        const f = new File([blob], "mi-navidad-pintada.png", { type: "image/png" });
        try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (er) { if (er && er.name === "AbortError") return; }
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "mi-navidad-pintada.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); G.aviso("Imagen guardada");
      });
    };
    img.onerror = () => G.aviso("No pude guardarlo. Haz una captura.");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  });
  $("#p-fin").addEventListener("click", () => G.ir("mapa"));
  prog();
} };
