// Gatitos en la oscuridad: linterna con batería, 8 gatitos que asoman y se esconden, fantasmas señuelo,
// luciérnagas que recargan y un tiempo límite. Si pierde, todo se reinicia.
G.escenas.gatos = { titulo: "Gatitos", montar(c) {
  const TOTAL = 8, TIEMPO = 70;
  const HISTORIA_G = [
    "Esa noche, en la azotea más oscura de la ciudad, los gatitos hicieron una junta de emergencia. Había un solo punto en la agenda: la chica de la linterna que los había encontrado a todos sin asustarse ni una vez.",
    "Michi Saturno pidió la palabra y dijo que nunca había visto una sonrisa tan bonita en todo el sistema solar. Sir Bigotes, que es muy serio, aprobó el comentario con las cuatro patitas. Copito aseguró que solo se acurruca con gente que lo merece, y que contigo lo hizo sin pensarlo dos veces.",
    "Don Misterio, que casi nunca habla, se levantó al final y dijo algo corto: que hay personas que dejan huella, y que los gatos lo notan primero. Hubo aplausos, ronroneos y una votación unánime. Desde hoy eres gata honoraria de la azotea, con todos los derechos y con atún incluido."
  ];
  const CATS = [
    ["Michi Saturno", "Dice que tienes la sonrisa más bonita del sistema solar. Los anillos están de acuerdo."],
    ["Luna", "Te encontró rápido porque brillas. No es exageración, es astronomía."],
    ["Sir Bigotes", "Aprobó tu perfil con cuatro patitas arriba: divertida y con muy buen gusto."],
    ["Copito", "Se acurrucó contigo porque sabe elegir a las personas bonitas, por fuera y por dentro."],
    ["Galleta", "Dice que haces reír a cualquiera y que ya era hora de que alguien te lo recordara."],
    ["Miau Navideño", "Pidió un deseo de Navidad: que sigas siendo así de auténtica. Y que haya atún."],
    ["Pelusa", "Solo ronronea con gente de buena energía. Imagina cómo te ve a ti."],
    ["Don Misterio", "No habla mucho, pero te miró un buen rato. Hay personas que dejan huella, y los gatos lo notan."]
  ];
  const FANT = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 42V22C10 12 17 6 24 6s14 6 14 16v20l-5-4-4 4-5-4-5 4-4-4Z"/><circle cx="19" cy="22" r="2" fill="currentColor"/><circle cx="29" cy="22" r="2" fill="currentColor"/><path d="M21 30q3 3 6 0"/></svg>';
  c.innerHTML =
    '<h2 class="centro">Gatitos en la oscuridad</h2><p class="sub centro" id="g-guia">Encuentra a los 8 gatitos antes de que se acabe la noche.</p>' +
    '<div class="gt-stats"><span class="gt-cnt" id="g-cnt">0 / ' + TOTAL + '</span><div class="barra ancha tiempo-g"><i id="g-tb"></i></div><span class="gt-vid" id="g-vid"></span></div>' +
    '<div class="gt-bat">' + ic("sun") + '<div class="barra ancha bat-g"><i id="g-bat"></i></div><small>Batería</small></div>' +
    '<div class="oscuro" id="oscuro"><div class="deco"></div><div class="sombra"></div><div class="gt-tarj" id="g-tarj"></div>' +
    '<div class="velo-g" id="g-velo"></div></div>' +
    '<div class="termo"><span>Frío</span><div class="barra"><i id="g-barra"></i></div><span>Caliente</span></div>' +
    '<div class="centro" id="g-lista"></div>' +
    '<div class="centro"><button class="btn" id="g-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  const esc = $("#oscuro"), deco = $(".deco", esc), sombra = $(".sombra", esc), velo = $("#g-velo");
  let sem = 7; const rnd = () => ((sem = (sem * 16807) % 2147483647) / 2147483647);
  const cosas = ["shell", "tree", "gift", "snow", "star", "moon", "cup", "bottle", "wave", "lighthouse", "fish", "book"];
  for (let i = 0; i < 30; i++) {
    const s = el("span", "cosa", ic(cosas[i % cosas.length]));
    s.style.cssText = "left:" + (6 + rnd() * 88) + "%;top:" + (6 + rnd() * 88) + "%;font-size:" + (1.4 + rnd() * 1.1) + "rem;rotate:" + (rnd() * 50 - 25) + "deg";
    deco.appendChild(s);
  }

  let est = "espera", tiempo, vidas, perdidas, bat, hallados, activos, luci, sigSpawn, sigLuci, raf, ultimo = 0, hallado, tt = null;
  let derrotas = G.sel.gatosDerrotas || 0, suave = derrotas >= 2, total = TIEMPO, maxVidas = 3;
  const luz = { x: 180, y: 200 };

  function limpiar() { esc.querySelectorAll(".ent, .luciernaga").forEach((n) => n.remove()); activos = []; luci = []; }
  function reiniciar() {
    suave = derrotas >= 2; total = suave ? TIEMPO + 30 : TIEMPO; maxVidas = suave ? 5 : 3;
    tiempo = total; vidas = maxVidas; perdidas = 0; bat = 100; hallados = 0; hallado = new Set(); sigSpawn = 0.8; sigLuci = 2.5;
    limpiar(); esc.classList.remove("luz-total", "susto"); $("#g-lista").innerHTML = ""; $("#g-fin").hidden = true; $("#g-tarj").classList.remove("on");
    $("#g-guia").textContent = "Encuentra a los 8 gatitos antes de que se acabe la noche.";
  }
  const pos = (e, n) => { n.style.left = e.x + "%"; n.style.top = e.y + "%"; };
  const radio = () => (bat <= 0 ? 14 : 58 + bat * 0.65);
  function mover(ev) {
    const r = esc.getBoundingClientRect();
    luz.x = Math.max(0, Math.min(r.width, ev.clientX - r.left)); luz.y = Math.max(0, Math.min(r.height, ev.clientY - r.top));
    sombra.style.setProperty("--lx", luz.x + "px"); sombra.style.setProperty("--ly", luz.y + "px");
  }
  esc.addEventListener("pointermove", mover); esc.addEventListener("pointerdown", mover);
  sombra.style.setProperty("--lx", "50%"); sombra.style.setProperty("--ly", "50%");
  const iluminado = (e) => bat > 0 && Math.hypot(luz.x - e.x / 100 * esc.clientWidth, luz.y - e.y / 100 * esc.clientHeight) <= radio() * 0.6;

  function aparecer(tipo, g) {
    const dwell = Math.max(1.3, 2.5 - hallados * 0.15) + (suave ? 0.7 : 0);
    const e = { tipo, g, x: azar(12, 88), y: azar(14, 84), t: dwell, vx: hallados >= 3 ? (Math.random() < 0.5 ? -1 : 1) * azar(4, 9) : 0 };
    const b = el("button", (tipo === "gato" ? "gato-esc" : "fant") + " ent", tipo === "gato" ? ic("cat") : FANT);
    b.setAttribute("aria-label", tipo === "gato" ? "Gatito" : "Fantasma travieso"); pos(e, b); e.n = b;
    b.addEventListener("pointerdown", (ev) => {
      ev.preventDefault(); ev.stopPropagation(); mover(ev);
      if (est !== "juega" || e.fuera || !iluminado(e)) return;
      e.fuera = true; activos.splice(activos.indexOf(e), 1);
      if (tipo === "gato") hallar(e); else susto(e);
    });
    esc.appendChild(b); activos.push(e);
  }
  function hallar(e) {
    hallado.add(e.g); hallados++; e.n.classList.add("visto"); setTimeout(() => e.n.remove(), 700);
    G.sfx.nota(hallados); G.vibrar(15); G.chispasEn(e.n, 12);
    $("#g-lista").insertAdjacentHTML("beforeend", '<span class="chip">' + ic("paw") + " " + CATS[e.g][0] + "</span>");
    $("#g-guia").textContent = "Gatitos encontrados: " + hallados + " de " + TOTAL;
    if (hallados === TOTAL) ganar();
  }
  function susto(e) {
    e.n.classList.add("zas"); setTimeout(() => e.n.remove(), 450);
    vidas--; perdidas++; G.sfx.error(); G.vibrar(60); esc.classList.remove("susto"); void esc.offsetWidth; esc.classList.add("susto");
    
    if (vidas <= 0) perder("Los fantasmas se llevaron la noche.");
  }
  function luciernaga() {
    const e = { x: azar(10, 90), y: azar(12, 88), t: 6, ph: azar(0, 6) }, b = el("button", "luciernaga"); b.setAttribute("aria-label", "Luciérnaga: recarga la linterna"); pos(e, b); e.n = b;
    b.addEventListener("pointerdown", (ev) => {
      ev.preventDefault(); ev.stopPropagation(); mover(ev); if (est !== "juega" || e.fuera) return;
      e.fuera = true; luci.splice(luci.indexOf(e), 1); bat = Math.min(100, bat + 35); G.sfx.ok(); G.vibrar(10); G.chispasEn(b, 8); b.remove();
    });
    esc.appendChild(b); luci.push(e);
  }

  function pintarHud() {
    $("#g-cnt").textContent = hallados + " / " + TOTAL; $("#g-tb").style.width = Math.max(0, tiempo / total * 100) + "%"; $("#g-tb").classList.toggle("poco", tiempo < 15);
    $("#g-bat").style.width = bat + "%"; $("#g-bat").classList.toggle("poco", bat < 25);
    $("#g-vid").innerHTML = Array.from({ length: maxVidas }, (_, i) => '<span class="vida' + (i < vidas ? "" : " off") + '">' + ic("flame") + "</span>").join("");
    sombra.style.setProperty("--r", radio() + "px");
    let m = 9999; activos.forEach((e) => { if (e.tipo === "gato") m = Math.min(m, Math.hypot(luz.x - e.x / 100 * esc.clientWidth, luz.y - e.y / 100 * esc.clientHeight)); });
    $("#g-barra").style.width = (m < 9999 ? Math.max(4, Math.min(100, 100 - (m - 30) / 2.4)) : 4) + "%";
  }
  function paso(dt) {
    tiempo -= dt; if (tiempo <= 0) { tiempo = 0; pintarHud(); return perder("Se acabó la noche."); }
    bat = Math.max(0, bat - (suave ? 2.6 : 4.2) * dt);
    sigSpawn -= dt;
    const maxAct = 1 + (hallados >= 3 ? 1 : 0) + (hallados >= 6 ? 1 : 0);
    if (sigSpawn <= 0 && activos.length < maxAct) {
      const libres = CATS.map((_, k) => k).filter((k) => !hallado.has(k) && !activos.some((e) => e.tipo === "gato" && e.g === k));
      const pf = hallados >= 1 ? Math.min(0.4, 0.15 + hallados * 0.04) * (suave ? 0.7 : 1) : 0;
      if (libres.length && (Math.random() >= pf || !activos.length && false)) aparecer("gato", libres[Math.floor(Math.random() * libres.length)]); else aparecer("fantasma", -1);
      sigSpawn = azar(0.4, 1.1) * (hallados >= 5 ? 0.8 : 1);
    }
    for (let i = activos.length - 1; i >= 0; i--) {
      const e = activos[i]; e.t -= dt;
      if (e.vx) { e.x += e.vx * dt; if (e.x < 8 || e.x > 92) e.vx *= -1; pos(e, e.n); }
      if (e.t <= 0) { e.fuera = true; e.n.classList.add("sale"); const n = e.n; setTimeout(() => n.remove(), 320); activos.splice(i, 1); }
    }
    sigLuci -= dt; if (sigLuci <= 0 && luci.length < 2) { luciernaga(); sigLuci = azar(3, 5) * (bat < 40 ? 0.6 : 1); }
    for (let i = luci.length - 1; i >= 0; i--) { const e = luci[i]; e.t -= dt; e.ph += dt * 2; e.x += Math.sin(e.ph) * 4 * dt; e.y += Math.cos(e.ph * 0.8) * 4 * dt; pos(e, e.n); if (e.t <= 0) { e.n.remove(); luci.splice(i, 1); } }
  }
  function bucle(now) {
    const dt = Math.min((now - ultimo) / 1000 || 0, 0.05); ultimo = now;
    if (est === "juega") paso(dt);
    if (est !== "fin") pintarHud();
    raf = requestAnimationFrame(bucle);
  }

  function mostrarVelo(html) { velo.innerHTML = html; velo.hidden = false; }
  function inicio() {
    mostrarVelo('<div class="glifo grande">' + ic("cat") + '</div><h3>Una noche muy oscura</h3><p>Mueve la linterna con el dedo. Toca a los gatitos cuando los ilumines, no toques a los fantasmas y recoge luciérnagas para recargar la batería.</p><small>Toca para empezar</small>');
    est = "espera";
  }
  velo.addEventListener("pointerdown", (e) => { if (est === "espera") { e.stopPropagation(); velo.hidden = true; est = "juega"; ultimo = performance.now(); G.sfx.tap(); } });
  function perder(msg) {
    if (est !== "juega") return; est = "fin"; derrotas++; G.sel.gatosDerrotas = derrotas; G.guardar(); G.sfx.error(); G.vibrar(80); limpiar();
    setTimeout(() => {
      mostrarVelo('<div class="glifo grande">' + ic("cat") + '</div><h3>' + msg + '</h3><p>Encontraste ' + hallados + " de " + TOTAL + " gatitos. " + (derrotas >= 2 ? "La próxima vez tendrás más tiempo, más vidas y la batería durará más." : "Se reinicia todo, pero ya conoces sus trucos.") + '</p><button class="btn" id="g-re">' + ic("refresh") + ' Reintentar</button>');
      $("#g-re").addEventListener("pointerdown", (e) => { e.stopPropagation(); reiniciar(); velo.hidden = true; est = "juega"; ultimo = performance.now(); });
    }, 500);
  }
  function ganar() {
    est = "fin"; limpiar(); esc.classList.add("luz-total"); const dor = tiempo > 25 || perdidas === 0;
    G.listo("gatos", { dorada: dor }); G.premio("gatos"); G.sfx.magia(); G.lluvia(24); $("#g-fin").hidden = false;
    setTimeout(() => G.pergamino("La junta de los gatitos", HISTORIA_G), 2600);
    setTimeout(() => {
      mostrarVelo('<div class="glifo grande">' + ic("cat") + '</div><h3>Los 8 están a salvo</h3><p>Terminaste con ' + Math.ceil(tiempo) + " s de sobra y " + vidas + (vidas === 1 ? " vida" : " vidas") + '. Tienes ojo de gata, ' + NOMBRE + ': se nota que los gatitos te buscan a ti.' + (dor ? " Tu carta salió dorada." : "") + '</p><button class="btn sec" id="g-otra">' + ic("refresh") + ' Jugar otra vez</button>');
      $("#g-otra").addEventListener("pointerdown", (e) => { e.stopPropagation(); reiniciar(); velo.hidden = true; est = "juega"; ultimo = performance.now(); });
    }, 1300);
  }

  $("#g-fin").addEventListener("click", () => G.ir("mapa"));
  reiniciar(); inicio(); raf = requestAnimationFrame(bucle);
  G.dbg = {
    get est() { return est; }, get hallados() { return hallados; }, get vidas() { return vidas; }, get bat() { return bat; },
    set tiempo(v) { tiempo = v; }, get tiempo() { return tiempo; },
    activos() { const r = esc.getBoundingClientRect(); return activos.map((e) => ({ tipo: e.tipo, x: r.left + e.x / 100 * r.width, y: r.top + e.y / 100 * r.height })); },
    luci() { const r = esc.getBoundingClientRect(); return luci.map((e) => ({ x: r.left + e.x / 100 * r.width, y: r.top + e.y / 100 * r.height })); }
  };
  return () => { cancelAnimationFrame(raf); clearTimeout(tt); G.dbg = null; };
} };
