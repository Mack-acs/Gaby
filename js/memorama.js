// Memorama de constelaciones: dos rondas (6 y 8 parejas) con tiempo y fallos limitados.
// Cada pareja acertada regala un cumplido.
G.escenas.memorama = { titulo: "Memorama", montar(c) {
  const ICONOS_P = ["star", "moon", "cat", "planet", "shell", "dragon", "bottle", "wave"];
  const HISTORIA = [
    "Cuenta una leyenda que, la noche en que alguien aprende a sonreír de verdad, el cielo guarda una estrella nueva. Esta noche, mientras volteabas cartas, las estrellas hicieron cuentas y se dieron cuenta de que les sobraban las de este diciembre: todas querían ser parte de tu constelación.",
    "Discutieron un buen rato. Unas decían que debía llamarse la constelación de la risa; otras, la de las preguntas raras que hacen interesante cualquier plática; las más viejitas insistían en la de la buena energía, esa que se pega sin que uno se dé cuenta. Al final ganó una idea más sencilla: la constelación de " + NOMBRE + ".",
    "Así que si algún día levantas la mirada y ves un grupito de estrellas que brilla un poquito más que las demás, ya sabes quién es. Y si alguien te pregunta por qué brillan así, puedes decirle que se parecen a ti."
  ];
  const CUMPLIDOS = [
    "Tienes una sonrisa de esas que arreglan el día.",
    "Eres de las personas más lindas que he conocido, y no es exageración.",
    "Tu forma de preguntar cosas raras es lo mejor de mi día.",
    "Tienes una sonrisa que arregla el día. Injusto para los demás.",
    "Contigo hasta una conversación de nada se vuelve interesante.",
    "Das ganas de contarte cosas, y eso es un talento raro.",
    "Eres muy linda por fuera y todavía más por dentro.",
    "Tu risa debería tener su propia constelación.",
    "Haces que lo normal se sienta especial.",
    "Eres graciosa sin esforzarte, y eso es un don.",
    "Cualquier lugar mejora cuando llegas tú.",
    "Tienes un estilo propio que no se parece a nadie. Me encanta.",
    "Eres de las que hacen sentir bienvenido a cualquiera.",
    "Hasta los gatos te aprobarían, y esos son exigentes.",
    "Tienes buena energía, de la que se pega.",
    "Qué suerte la mía de haberte conocido."
  ];
  c.innerHTML =
    '<p class="kicker centro" id="m-ronda">Ronda 1 de 2</p><h2 class="centro">Memorama de constelaciones</h2>' +
    '<p class="sub centro" id="m-guia">Encuentra las parejas. Al terminar se abre un pergamino con mensajes para ti.</p>' +
    '<div class="memo-info"><span id="m-tiempo">' + ic("flame") + ' 90 s</span><span id="m-fallos">' + ic("cross") + ' 0 / 10</span><span id="m-combo"></span></div>' +
    '<div class="tiempo"><i id="m-barra"></i></div>' +
    '<div class="memo-cumplido" id="m-cump"><span>Voltea dos cartas para empezar.</span></div>' +
    '<div class="memo-grid" id="m-grid"></div>' +
    '<div id="m-fin"></div>';
  const grid = $("#m-grid"), cump = $("#m-cump");
  let ronda = 1, derrotas = G.sel.memoDerrotas || 0, relojes = [], intervalo = null;
  let cartas = [], abiertas = [], bloqueo = false, pares = 0, total = 0, fallos = 0, maxFallos = 10, seg = 0, totalSeg = 90, combo = 0, activo = false, terminado = false;
  let fallosTotal = 0, ganados = [], orden = baraja(CUMPLIDOS), siguienteCump = 0;
  const t = (f, ms) => { const r = setTimeout(f, ms); relojes.push(r); return r; };
  const suave = () => derrotas >= 2;

  function pintarInfo() {
    $("#m-tiempo").innerHTML = ic("flame") + " " + Math.max(0, Math.ceil(seg)) + " s";
    $("#m-fallos").innerHTML = ic("cross") + " " + fallos + " / " + maxFallos;
    $("#m-combo").innerHTML = combo >= 2 ? ic("sparkle") + " Combo x" + combo : "";
    const b = $("#m-barra"); b.style.width = Math.max(0, seg / totalSeg * 100) + "%"; b.classList.toggle("poco", seg < totalSeg * 0.25);
  }
  function mostrar(txt, clase) {
    if (!/dorada|lograste/i.test(txt)) return; cump.innerHTML = "<span>" + txt + "</span>"; cump.className = "memo-cumplido " + (clase || ""); void cump.offsetWidth; cump.classList.add("nuevo");
  }
  function empezarRonda() {
    clearInterval(intervalo); terminado = false; activo = false; bloqueo = false; abiertas = []; pares = 0; fallos = 0; combo = 0;
    const n = ronda === 1 ? 6 : 8; total = n; maxFallos = (ronda === 1 ? 10 : 12) + (suave() ? 4 : 0);
    totalSeg = seg = 90 + (suave() ? 40 : 0);
    $("#m-ronda").textContent = "Ronda " + ronda + " de 2"; $("#m-fin").innerHTML = "";
    $("#m-guia").textContent = ronda === 1 ? "Encuentra las parejas. Al terminar se abre un pergamino con mensajes para ti." : "Ahora son 8 parejas y menos margen. Tú puedes.";
    mostrar("Voltea dos cartas para empezar. El tiempo corre desde la primera.");
    const iconos = baraja(ICONOS_P).slice(0, n);
    cartas = baraja(iconos.concat(iconos)).map((ico, i) => ({ ico, i, abierta: false, hecha: false, el: null }));
    grid.innerHTML = ""; grid.className = "memo-grid " + (ronda === 1 ? "c3" : "c4");
    cartas.forEach((k) => {
      const b = el("div", "mcarta", '<span class="m-cara m-dorso">' + ic("sparkle") + '</span><span class="m-cara m-frente">' + ic(k.ico) + '</span><span class="brillo"></span>'); b.setAttribute("role", "button"); b.tabIndex = 0; b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } });
      b.setAttribute("aria-label", "Carta"); b.addEventListener("click", () => voltear(k)); k.el = b; grid.appendChild(b);
      b.style.animationDelay = (k.i * 0.04) + "s";
    });
    pintarInfo();
  }
  function arrancarReloj() {
    activo = true; clearInterval(intervalo);
    intervalo = setInterval(() => { if (terminado) return; seg -= 0.25; pintarInfo(); if (seg <= 0) perder("Se acabó el tiempo."); }, 250);
  }
  function voltear(k) {
    if (bloqueo || terminado || k.abierta || k.hecha) return;
    if (!activo) arrancarReloj();
    k.abierta = true; k.el.classList.add("volteada"); G.sfx.tap(); G.vibrar(6); abiertas.push(k);
    if (abiertas.length < 2) return;
    bloqueo = true; const [a, b] = abiertas;
    if (a.ico === b.ico) t(() => acierto(a, b), 450); else t(() => fallo(a, b), 1100);
  }
  function acierto(a, b) {
    a.hecha = b.hecha = true; a.el.classList.add("acertada"); b.el.classList.add("acertada"); pares++; combo++; abiertas = []; bloqueo = false;
    G.sfx.nota(pares + combo); G.chispasEn(a.el, 8); G.chispasEn(b.el, 8); G.vibrar(15);
    const txt = orden[siguienteCump++ % orden.length]; ganados.push(txt);
    mostrar(txt, combo >= 2 ? "combo" : ""); pintarInfo();
    if (combo >= 2) { G.sfx.ok(); G.chispasEn(grid, 10); }
    if (pares === total) t(finRonda, 900);
  }
  function fallo(a, b) {
    fallos++; fallosTotal++; combo = 0; G.sfx.error(); G.vibrar(30);
    a.el.classList.add("agita"); b.el.classList.add("agita");
    t(() => { [a, b].forEach((k) => { k.abierta = false; k.el.classList.remove("volteada", "agita"); }); abiertas = []; bloqueo = false; }, 450);
    pintarInfo(); if (fallos >= maxFallos) t(() => perder("Te quedaste sin fallos."), 500);
  }
  function perder(msg) {
    if (terminado) return; terminado = true; clearInterval(intervalo); derrotas++; G.sel.memoDerrotas = derrotas; G.guardar();
    fallosTotal -= fallos; // la ronda perdida no cuenta para la dorada
    $("#m-fin").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">Casi</span><h3>' + msg + '</h3><p>Las cartas se barajan de nuevo.' + (suave() ? " Esta vez tendrás más tiempo y más margen." : " Ya te sabes algunas posiciones, ¿o no?") + '</p><div class="centro"><button class="btn" id="m-re">' + ic("refresh") + ' Reintentar la ronda</button></div></div>';
    $("#m-re").addEventListener("click", empezarRonda); $("#m-fin").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function finRonda() {
    terminado = true; clearInterval(intervalo); G.sfx.magia(); G.lluvia(14);
    if (ronda === 1) {
      $("#m-fin").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">Ronda 1 completa</span><h3>Seis parejas, seis cumplidos</h3><p>Ahora viene la ronda de 8 parejas, con menos margen.</p><div class="centro"><button class="btn" id="m-sig">' + ic("der") + ' Ronda 2</button></div></div>';
      $("#m-sig").addEventListener("click", () => { ronda = 2; empezarRonda(); }); $("#m-fin").scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else victoria();
  }
  function victoria() {
    const dorada = fallosTotal < 8;
    G.listo("memorama", { dorada }); G.premio("memorama"); G.lluvia(34);
    grid.innerHTML = ""; grid.className = ""; $("#m-ronda").textContent = "Memorama completo"; $("#m-guia").textContent = "Lo lograste. Mira el pergamino.";
    cump.innerHTML = "<span>" + (dorada ? "Memoria impecable: carta dorada." : "Lo lograste.") + "</span>"; cump.className = "memo-cumplido nuevo combo";
    $("#m-fin").innerHTML = '<div class="tarjeta ramo-final"><span class="kicker">' + fallosTotal + ' fallos en total</span><h3>Lo que las estrellas dicen de ti</h3><p>Las estrellas ya dijeron lo suyo.</p><div class="centro"><button class="btn" id="m-vm">' + ic("compass") + ' Volver al mapa</button><button class="btn sec" id="m-otra">' + ic("refresh") + " Jugar otra vez</button></div></div>";
    setTimeout(() => G.pergamino("La constelación de " + NOMBRE, HISTORIA), 1500);
    $("#m-vm").addEventListener("click", () => G.ir("mapa"));
    $("#m-otra").addEventListener("click", () => { ronda = 1; fallosTotal = 0; ganados = []; orden = baraja(CUMPLIDOS); siguienteCump = 0; empezarRonda(); });
  }
  G.dbg = { get cartas() { return cartas; }, get ronda() { return ronda; }, get terminado() { return terminado; }, set seg(v) { seg = v; }, get fallos() { return fallos; } };
  empezarRonda();
  return () => { clearInterval(intervalo); relojes.forEach(clearTimeout); G.dbg = null; };
} };
