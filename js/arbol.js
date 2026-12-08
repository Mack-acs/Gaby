// Árbol morado: cuelga 10 esferas, enciende las luces, personalízalo, abre los regalos
// y defiéndelo de unos gatitos traviesos.
G.escenas.arbol = { titulo: "Árbol morado", montar(c) {
  c.innerHTML =
    '<h2 class="centro">Árbol morado</h2><p class="sub centro" id="a-guia">Arrastra las esferas hasta el árbol.</p>' +
    '<div class="arbol" id="arb"><svg viewBox="0 0 300 340" aria-hidden="true">' +
    '<rect x="132" y="292" width="36" height="40" fill="#7a4a3a"/>' +
    '<path class="t-a" d="M150 22L72 118h36L48 196h44L22 288h256l-70-92h44l-60-78h36Z"/>' +
    '<path class="t-b" d="M150 22L108 118h42L92 196h58L22 288h128Z"/>' +
    '<g class="nieve-ac" fill="#fff"><ellipse cx="150" cy="30" rx="13" ry="5"/><ellipse cx="90" cy="120" rx="22" ry="5"/><ellipse cx="210" cy="120" rx="22" ry="5"/><ellipse cx="68" cy="198" rx="24" ry="5"/><ellipse cx="232" cy="198" rx="24" ry="5"/><ellipse cx="46" cy="290" rx="30" ry="6"/><ellipse cx="254" cy="290" rx="30" ry="6"/></g>' +
    '<path id="g1" d="M66 140Q150 176 238 132" fill="none" stroke="#ffe08a55" stroke-width="2"/><path id="g2" d="M48 218Q150 258 256 208" fill="none" stroke="#ffe08a55" stroke-width="2"/>' +
    '<g id="luces"></g>' +
    '<path class="cima" d="M150 -4l9 21 23 2-17 15 5 22-20-12-20 12 5-22-17-15 23-2Z"/></svg></div>' +
    '<div class="repisa" id="repisa"></div><p class="sub centro" id="a-nota"></p>' +
    '<div id="a-panel" hidden>' +
    '<div class="tarjeta pers"><h3>Personaliza tu árbol</h3>' +
    '<p class="kicker">Color</p><div class="opc" id="o-col"></div>' +
    '<p class="kicker">Luces</p><div class="opc" id="o-luz"></div>' +
    '<p class="kicker">Estrella</p><div class="opc" id="o-est"></div></div>' +
    '<p class="centro sub" id="a-gatos"></p></div>' +
    '<div class="centro"><button class="btn" id="a-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const arb = $("#arb"), COL = ["#ff7ac8", "#ffe08a", "#7fd1ff", "#ffffff", "#b99bff", "#ff9f6e"];
  let colgadas = 0, encendido = false, espantados = 0, relojes = [], cat = null;
  const colgadasLista = [];
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };

  // Luces repartidas a lo largo de las dos guirnaldas.
  const LUZ = $("#luces", arb);
  ["g1", "g2"].forEach((id, gi) => {
    const p = $("#" + id, arb), L = p.getTotalLength();
    for (let k = 0; k < 9; k++) {
      const pt = p.getPointAtLength(L * (k + 0.5) / 9), n = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      n.setAttribute("cx", pt.x); n.setAttribute("cy", pt.y); n.setAttribute("r", 3.6); n.setAttribute("class", "luz");
      n.style.setProperty("--i", gi * 9 + k); n.style.fill = ["#ffe08a", "#ff9ccf", "#9fe8ff", "#fff"][k % 4]; LUZ.appendChild(n);
    }
  });

  // Esferas desde la repisa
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
      colgadasLista.push({ b, e });
      e.style.visibility = "hidden"; e.disabled = true; colgadas++; G.sfx.nota(colgadas); G.vibrar(15); G.chispas(ev.clientX, ev.clientY, 6);
      $("#a-nota").textContent = "";
      if (!encendido) $("#a-guia").textContent = colgadas < 10 ? colgadas + " de 10 esferas" : "";
      if (colgadas === 10 && !encendido) encender();
      else if (encendido) $("#a-guia").textContent = "Esfera de nuevo en su lugar.";
    };
    e.addEventListener("pointerup", soltar); e.addEventListener("pointercancel", soltar);
    hueco.appendChild(e); $("#repisa").appendChild(hueco);
  }

  function encender() {
    encendido = true; arb.classList.add("encendido", "modo-fija"); G.listo("arbol"); G.sfx.magia(); G.lluvia(26);
    $("#a-guia").textContent = "¡Árbol encendido!";
    $("#a-nota").textContent = "Quedó precioso, " + NOMBRE + ". Ahora personalízalo y abre los regalos.";
    $("#a-fin").hidden = false; $("#a-panel").hidden = false; $("#repisa").classList.add("vacia");
    regalos(); personalizar(); actualizarGatos();
    t(nuevoGato, 3500); t(fugaz, 4500);
  }
  // Estrellas fugaces: tócalas al vuelo para atrapar deseos (con 5 la carta se vuelve dorada).
  const DESEOS = [
    "Deseo concedido: que te sigas riendo así, que se te nota y te queda increíble.",
    "Deseo concedido: que alguien te diga hoy lo linda que eres. Aquí ya te lo dijeron, por si acaso.",
    "Deseo concedido: que tus ideas raras sigan llegando. Son lo mejor de mi día.",
    "Deseo concedido: días de playa, gatos de sobra y quien te mande fotos de ambos.",
    "Deseo concedido: que nunca dudes de lo especial que eres. Hay evidencia.",
    "Deseo concedido: que 2027 te trate tan bien como tú tratas a los demás.",
    "Deseo concedido: buenas noticias sin que las pidas.",
    "Deseo concedido: más conversaciones largas, más memes malos y más planetas en la lista."
  ], deseos = baraja(DESEOS); let atrapados = 0;
  function fugaz() {
    if (atrapados >= 5 || G.actual !== "arbol") return;
    const f = el("button", "fug-deseo", ICONOS.star); f.setAttribute("aria-label", "Estrella fugaz: tócala para atrapar un deseo");
    f.style.top = azar(4, 55) + "%"; f.style.animationDuration = (reducido ? 4 : Math.max(1.5, 2.8 - atrapados * 0.25)) + "s"; arb.appendChild(f);
    f.addEventListener("click", () => {
      if (f.classList.contains("cogida")) return; f.classList.add("cogida"); atrapados++; G.sfx.nota(atrapados * 2); G.vibrar(20); G.chispasEn(f, 14);
      $("#a-nota").textContent = deseos[atrapados - 1] + " (" + atrapados + " de 5)";
      if (atrapados === 5) { G.listo("arbol", { dorada: true }); G.lluvia(30); } setTimeout(() => f.remove(), 400);
    });
    f.addEventListener("animationend", () => { if (!f.classList.contains("cogida")) f.remove(); });
    t(fugaz, azar(2200, 4200));
  }

  // Personalización
  function personalizar() {
    const COLORES = [["Morado", "#4c3b9a", "#6048b8"], ["Pino", "#1f7a55", "#2fa56f"], ["Hielo", "#3b6fb8", "#5b9bea"], ["Rosa", "#a8408f", "#d96bb8"]];
    const ESTRELLAS = [["Dorada", "#ffe08a"], ["Rosa", "#ff9ccf"], ["Plata", "#e8e4ff"]];
    const LUCES = [["Fijas", "modo-fija"], ["Parpadeo", "modo-par"], ["Secuencia", "modo-sec"]];
    const grupo = (id, lista, fn, nombre) => lista.forEach((it, i) => {
      const b = el("button", "chip chip-b" + (i === 0 ? " sel" : ""), it[0]);
      if (id === "o-col") b.innerHTML = '<i class="muestra" style="background:' + it[2] + '"></i>' + it[0];
      if (id === "o-est") b.innerHTML = '<i class="muestra" style="background:' + it[1] + '"></i>' + it[0];
      b.addEventListener("click", () => { $("#" + id).querySelectorAll(".chip").forEach((x) => x.classList.toggle("sel", x === b)); fn(it); G.sfx.nota(i * 2 + 1); });
      $("#" + id).appendChild(b);
    });
    grupo("o-col", COLORES, (it) => { arb.style.setProperty("--a1", it[1]); arb.style.setProperty("--a2", it[2]); });
    grupo("o-luz", LUCES, (it) => { arb.classList.remove("modo-fija", "modo-par", "modo-sec"); arb.classList.add(it[1]); });
    grupo("o-est", ESTRELLAS, (it) => { arb.style.setProperty("--est", it[1]); });
  }

  // Regalos al pie del árbol
  function regalos() {
    const textos = baraja(REGALOS_ARBOL);
    [[10, "#ff9ccf"], [64, "#ffe08a"], [80, "#7fd1ff"]].forEach(([x, col], i) => {
      const g = el("button", "regalo-a", ic("gift")); g.style.cssText = "left:" + x + "%;color:" + col; g.setAttribute("aria-label", "Regalo " + (i + 1));
      g.addEventListener("click", () => {
        if (g.classList.contains("abierto")) { $("#a-nota").textContent = textos[i]; return; }
        g.classList.add("abierto"); G.sfx.ok(); G.chispasEn(g, 10); $("#a-nota").textContent = textos[i];
      });
      arb.appendChild(g);
    });
  }

  // Gatito travieso
  function actualizarGatos() { $("#a-gatos").textContent = espantados >= 5 ? "Árbol a salvo. Espantaste a 5 gatitos." : "Gatitos espantados: " + espantados + " de 5"; }
  function nuevoGato() {
    if (espantados >= 5 || G.actual !== "arbol") return;
    const izq = Math.random() < 0.5, g = el("button", "gato-t", ic("cat")); g.setAttribute("aria-label", "Gatito travieso: tócalo para espantarlo");
    g.style.cssText = "left:" + (izq ? -12 : 112) + "%;top:88%;"; arb.appendChild(g); cat = g;
    const objetivo = colgadasLista.length ? colgadasLista[Math.floor(Math.random() * colgadasLista.length)] : null;
    G.aviso("¡Un gatito travieso se acerca al árbol!");
    void g.offsetWidth;
    const ms = reducido ? 600 : Math.max(2600, 5200 - espantados * 650);
    g.style.transition = "left " + ms + "ms linear,top " + ms + "ms ease-in";
    g.style.left = (objetivo ? parseFloat(objetivo.b.style.left) : 50) + "%"; g.style.top = (objetivo ? parseFloat(objetivo.b.style.top) : 80) + "%";
    let resuelto = false;
    g.addEventListener("click", () => {
      if (resuelto) return; resuelto = true; espantados++; G.sfx.ok(); G.vibrar(20); G.chispasEn(g, 8);
      g.classList.add("huye"); t(() => g.remove(), 450); actualizarGatos();
      if (espantados >= 5) { finalArbol(); } else t(nuevoGato, Math.max(1200, 2600 - espantados * 350));
    });
    t(() => {
      if (resuelto) return; resuelto = true;
      if (objetivo && colgadasLista.includes(objetivo)) {
        // Tira la esfera: cae y vuelve a la repisa.
        colgadasLista.splice(colgadasLista.indexOf(objetivo), 1); colgadas--;
        objetivo.b.classList.add("cae"); t(() => objetivo.b.remove(), 700);
        objetivo.e.style.visibility = "visible"; objetivo.e.disabled = false; $("#repisa").classList.remove("vacia");
        $("#a-nota").textContent = "El gatito tiró una esfera. Vuelve a colgarla."; G.sfx.error();
      }
      g.classList.add("huye"); t(() => g.remove(), 450); t(nuevoGato, 3200);
    }, ms + 150);
  }

  // Final: la estrella cae del cielo y se enciende en la punta.
  function finalArbol() {
    G.premio("arbol"); arb.classList.add("a-salvo"); G.lluvia(40); G.sfx.magia();
    const e = el("span", "estrella-g", ICONOS.star); arb.appendChild(e); void e.offsetWidth; e.classList.add("cae-e");
    [0, 1, 2, 3, 4].forEach((i) => t(() => G.sfx.nota(i * 2 + 2), 300 + i * 160));
    t(() => { arb.classList.add("brilla"); G.chispasEn(arb, 24); $("#a-nota").textContent = "Una estrella cayó justo en la punta. Árbol a salvo, Navidad asegurada."; }, 1800);
  }
  $("#a-fin").addEventListener("click", () => G.ir("mapa"));
  return () => { relojes.forEach(clearTimeout); };
} };
