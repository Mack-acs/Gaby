// Horóscopo de Cáncer: medidores, fase lunar, rueda de áreas, amuleto de la suerte y compatibilidad con elementos.
G.escenas.horoscopo = { titulo: "Horóscopo", montar(c) {
  const AREAS = [
    ["Amistad", "wave", "Esta semana alguien te va a escribir justo cuando lo necesitabas. Es que tienes de esas presencias que se extrañan."],
    ["Suerte", "sparkle", "Vas a llegar a un lugar y justo habrá lugar para ti. La suerte te quiere, y no la culpo."],
    ["Creatividad", "palette", "Se te va a ocurrir algo buenísimo mientras haces otra cosa. Tu cabeza trae ideas bonitas de fábrica."],
    ["Diversión", "ball", "Una tontería te va a dar risa por mucho más tiempo del normal. Tu risa, por cierto, es de las mejores cosas del día."],
    ["Energía", "flame", "Tu energía va a rendir más de lo que piensas. Cuando te animas, contagias a todo el que está cerca."],
    ["Intuición", "eye", "Una corazonada va a tener razón, otra vez. Eres lista, y se nota hasta en cómo preguntas las cosas."]
  ];
  const COLORES = [["Violeta", "#8b5cf6", "El color de tu casa en el cielo. Hoy todo lo morado juega a tu favor."], ["Rosa", "#ff9ccf", "Color de gente con buen corazón. Se te nota, no lo disimules."], ["Plata", "#d9d6e8", "El color de la Luna, tu regente. Brillas sin hacer ruido."], ["Azul mar", "#4f8cff", "Para días de playa, de calma y de pensamientos largos."], ["Dorado", "#ffe08a", "Color de las cosas que valen la pena. Y de ti, sin exagerar."]];
  const ANIMALES = [["Gato", "cat", "Curioso, independiente y con cara de que ya lo sabe todo. Te queda."], ["Dragón", "dragon", "Cuida tesoros y escupe fuego solo cuando hace falta. Tú igual."], ["Pulpo", "octopus", "Ocho brazos para abrazar ideas. Hace mil cosas a la vez y le salen bien."], ["Pez", "fish", "Va con la corriente, pero sabe a dónde llega. Sabias decisiones."], ["Búho", "wings", "Despierta cuando todos duermen y ve lo que los demás no ven."]];
  const ELEMENTOS = [
    ["Agua", "wave", "Doble agua: ustedes dos se entienden sin hablar. Eso sí, cuidado con inundar el cuarto de sentimientos. Pero tu sensibilidad es de lo más bonito que tienes."],
    ["Tierra", "leaf", "La Tierra te da los pies en el suelo y tú le das el color. Una buena mezcla: tú eres la parte divertida, y eso es un halago."],
    ["Fuego", "flame", "Fuego y agua: mucho vapor y mucho drama, pero qué buena sopa sale. Contigo cualquier chispa se vuelve algo agradable."],
    ["Aire", "snow", "El Aire te trae ideas y tú las vuelves bonitas. Se llevan genial: tú inspiras, él despeina. Perfecto."]
  ];
  c.innerHTML =
    '<div class="centro"><div class="glifo grande">' + ic("cancer") + '</div><h2>Cáncer</h2><p class="sub">24 de junio</p></div>' +
    '<div class="datos-c">' + DATOS_CANCER.map(([a, b]) => "<span class='chip'><b>" + a + ":</b> " + b + "</span>").join("") + "</div>" +
    '<p class="sub centro" id="h-guia">Toca cada medidor para leer tu día.</p><div class="medidores" id="med"></div><div id="h-txt"></div>' +
    '<div class="tarjeta luna-msg"><span class="kicker">Mensaje de la Luna</span><p id="h-luna">Toca el botón para recibir uno.</p><button class="btn sec" id="h-btn">' + ic("moon") + " Pedir mensaje</button></div>" +
    '<section class="h-sec" id="h-fase" hidden><span class="kicker centro">Paso 1 · La Luna</span><h3 class="centro">Llévala a luna llena</h3>' +
    '<div class="luna-caja" id="lc"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="lg" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#f1d99a"/></radialGradient></defs><circle cx="50" cy="50" r="42" fill="#1d1040" stroke="#ffffff30" stroke-width="1"/><path id="lz" fill="url(#lg)" d=""/></svg></div>' +
    '<p class="centro fase-n" id="fn">Luna nueva</p><input type="range" id="fs" class="deslizador" min="0" max="100" value="0" aria-label="Fase de la Luna"><p class="sub centro peq" id="fm">Desliza para que crezca.</p></section>' +
    '<section class="h-sec" id="h-areas" hidden><span class="kicker centro">Paso 2 · Tu semana</span><h3 class="centro">La rueda de áreas</h3><p class="sub centro peq" id="ar-c">Voltea las 6 cartas: 0 de 6</p><div class="areas" id="ar"></div></section>' +
    '<section class="h-sec" id="h-amu" hidden><span class="kicker centro">Paso 3 · Suerte</span><h3 class="centro">Tu amuleto de la suerte</h3>' +
    '<div class="tragaperras" id="tp"><div class="rodillo" id="r1"><span>?</span></div><div class="rodillo" id="r2"><span>?</span></div><div class="rodillo" id="r3"><span>?</span></div></div>' +
    '<div class="centro"><button class="btn" id="tp-b">' + ic("sparkle") + ' Girar</button></div><div id="tp-r"></div></section>' +
    '<section class="h-sec" id="h-ele" hidden><span class="kicker centro">Extra · Compatibilidad del día</span><h3 class="centro">Tu cielo hoy, con cada elemento</h3><p class="sub centro peq" id="el-c">Toca los 4 elementos: 0 de 4</p>' +
    '<div class="elementos" id="el"></div><div id="el-t"></div></section>' +
    '<div class="centro"><button class="btn" id="h-fin" hidden>' + ic("compass") + " Volver al mapa</button></div>";
  let vistos = 0, ult = -1, faseOk = false, areasV = 0, amuletoOk = false, eleV = new Set(), nucleo = false;
  const tiempos = [];
  const t = (f, ms) => { const r = setTimeout(f, ms); tiempos.push(r); return r; };
  const revisar = () => {
    if (!nucleo && vistos >= 3 && faseOk && areasV >= 6 && amuletoOk) {
      nucleo = true; G.listo("horoscopo", { dorada: eleV.size >= 4 }); G.sfx.magia(); G.lluvia(18); $("#h-fin").hidden = false;
      $("#h-ele").hidden = false; $("#h-ele").scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (nucleo && eleV.size >= 4) G.listo("horoscopo", { dorada: true });
  };
  const mostrar = (id) => { const s = $("#" + id); s.hidden = false; s.classList.add("entra"); t(() => s.scrollIntoView({ behavior: reducido ? "auto" : "smooth", block: "start" }), 120); };

  // Medidores (lo de siempre)
  HORO.forEach((h) => {
    const m = el("button", "medidor",
      '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="fondo" cx="50" cy="50" r="42"/><circle class="valor" cx="50" cy="50" r="42" pathLength="100"/></svg><span class="ico">' + ic(h.i) + '</span><b class="num"></b><small>' + h.n + "</small>");
    m.addEventListener("click", () => {
      if (m.classList.contains("on")) return; m.classList.add("on"); G.sfx.nota(vistos + 2); G.vibrar(10); G.chispasEn(m, 8);
      $(".valor", m).style.strokeDashoffset = 100 - h.v; $(".num", m).textContent = h.v + "%";
      $("#h-txt").insertAdjacentHTML("beforeend", '<div class="tarjeta"><span class="kicker">' + h.n + "</span><p>" + h.t + "</p></div>");
      vistos++;
      if (vistos === 3) { $("#h-guia").textContent = "Tu día está leído. Ahora, la Luna."; G.sfx.ok(); mostrar("h-fase"); }
    });
    $("#med").appendChild(m);
  });
  $("#h-btn").addEventListener("click", () => { let k; do k = Math.floor(Math.random() * MENSAJES_LUNA.length); while (k === ult); ult = k; $("#h-luna").textContent = MENSAJES_LUNA[k]; G.sfx.magia(); G.chispasEn($("#h-btn"), 8); });

  // (a) Fase lunar
  const fase = (v) => {
    const f = v / 100, rx = 42 * Math.abs(1 - 2 * f), sw = f < 0.5 ? 0 : 1;
    $("#lz").setAttribute("d", f <= 0.01 ? "" : "M50 8A42 42 0 0 1 50 92A" + rx.toFixed(2) + " 42 0 0 " + sw + " 50 8Z");
    $("#fn").textContent = v < 8 ? "Luna nueva" : v < 40 ? "Luna creciente" : v < 60 ? "Cuarto creciente" : v < 94 ? "Gibosa creciente" : "Luna llena";
  };
  const MSG_LLENA = "Luna llena en Cáncer. Es tu momento: hoy el cielo entero brilla porque tú pasaste por aquí.";
  $("#fs").addEventListener("input", (e) => {
    const v = +e.target.value; fase(v); if (v % 10 === 0) G.sfx.nota(v / 10);
    if (v >= 97 && !faseOk) {
      faseOk = true; $("#lc").classList.add("llena"); $("#fs").disabled = true; $("#fm").textContent = MSG_LLENA; G.sfx.magia(); G.vibrar(30); G.lluvia(14); G.chispasEn($("#lc"), 16);
      t(() => mostrar("h-areas"), 1400); revisar();
    }
  });
  fase(0);

  // (b) Rueda de áreas
  AREAS.forEach(([n, ico, txt]) => {
    const k0 = el("div", "area-c", '<span class="a-cara a-frente">' + ic(ico) + "<b>" + n + '</b></span><span class="a-cara a-dorso"><small>' + n + "</small><p>" + txt + "</p></span>"); const k = k0; k.setAttribute("role", "button"); k.tabIndex = 0; k.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); k.click(); } });
    k.addEventListener("click", () => {
      if (k.classList.contains("v")) return; k.classList.add("v"); areasV++; G.sfx.nota(areasV); G.vibrar(10); G.chispasEn(k, 8);
      $("#ar-c").textContent = areasV < 6 ? "Voltea las 6 cartas: " + areasV + " de 6" : "Las 6 cartas leídas. Qué semana.";
      if (areasV === 6) { t(() => mostrar("h-amu"), 1500); revisar(); }
    });
    $("#ar").appendChild(k);
  });

  // (c) Amuleto tipo tragamonedas
  let girando = false;
  const rodillos = [COLORES.map((x) => x[0]), Array.from({ length: 12 }, () => String(1 + Math.floor(Math.random() * 99))), ANIMALES.map((x) => x[0])];
  $("#tp-b").addEventListener("click", () => {
    if (girando) return; girando = true; $("#tp-b").disabled = true; $("#tp-r").innerHTML = ""; G.sfx.tap();
    const col = COLORES[Math.floor(Math.random() * COLORES.length)], num = 1 + Math.floor(Math.random() * 99), ani = ANIMALES[Math.floor(Math.random() * ANIMALES.length)];
    const final = [col[0], String(num), ani[0]];
    [0, 1, 2].forEach((i) => {
      const r = $("#r" + (i + 1)), sp = r.firstChild; r.classList.add("gira"); let n = 0;
      const iv = setInterval(() => { const lst = rodillos[i]; sp.textContent = lst[Math.floor(Math.random() * lst.length)]; if (i === 0) r.style.setProperty("--c", COLORES[Math.floor(Math.random() * COLORES.length)][1]); G.sfx.tap(); n++; }, 90);
      tiempos.push(iv);
      t(() => { clearInterval(iv); r.classList.remove("gira"); sp.textContent = final[i]; if (i === 0) r.style.setProperty("--c", col[1]); r.classList.add("fija"); G.sfx.nota(i * 3 + 2); G.vibrar(14); },
        reducido ? 200 : 1100 + i * 700);
    });
    t(() => {
      girando = false; $("#tp-b").disabled = false; $("#tp-b").lastChild.textContent = " Girar otra vez"; G.sfx.magia(); G.chispasEn($("#tp"), 14);
      const par = num % 2 === 0 ? "par: te toca estabilidad y cosas que cuadran" : "impar: te toca sorpresa y algo fuera de plan";
      $("#tp-r").innerHTML = '<div class="tarjeta amuleto" style="--c:' + col[1] + '"><span class="kicker">Tu amuleto</span><div class="amu-ico">' + ic(ani[1]) + '</div><h3>' + ani[0] + " " + col[0].toLowerCase() + " número " + num + "</h3><p>" + col[2] + "</p><p>" + ani[2] + "</p><p class='sub peq'>El " + num + " es " + par + ".</p></div>";
      if (!amuletoOk) { amuletoOk = true; t(() => { mostrar("h-ele"); }, 400); revisar(); if (!nucleo) $("#h-ele").hidden = true; }
    }, reducido ? 900 : 3600);
  });

  // (d) Compatibilidad con elementos
  ELEMENTOS.forEach(([n, ico, txt]) => {
    const b = el("button", "elem", ic(ico) + "<span>" + n + "</span>");
    b.addEventListener("click", () => {
      G.sfx.nota(eleV.size + 3); G.vibrar(10); G.chispasEn(b, 8); b.classList.add("on");
      $("#el-t").innerHTML = '<div class="tarjeta lectura-e"><span class="kicker">Tú y el elemento ' + n + "</span><p>" + txt + "</p></div>";
      eleV.add(n); $("#el-c").textContent = eleV.size < 4 ? "Toca los 4 elementos: " + eleV.size + " de 4" : "Los 4 elementos, completos.";
      if (eleV.size === 4) { G.sfx.magia(); G.lluvia(20); revisar(); }
    });
    $("#el").appendChild(b);
  });
  $("#h-fin").addEventListener("click", () => G.ir("mapa"));
  return () => tiempos.forEach((x) => { clearTimeout(x); clearInterval(x); });
} };
