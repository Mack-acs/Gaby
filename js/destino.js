// Cartas del destino: cada estación da una carta con una predicción. Si juegas muy bien, la carta es dorada
// y cambia el tema con el que se arma tu predicción final.
const DESTINO = {
  planeta: { n: "La Estrella Guía", i: "planet", t: ["magia", "luz"], p: "Un día de 2027 algo saldrá mejor de lo que esperabas. Lo tenías todo, solo faltaba que te lo creyeras.", d: "Y ojo: los planetas giran alrededor de algo, y a ti los buenos momentos te giran alrededor." },
  tarot: { n: "La Lectora", i: "eye", t: ["magia", "magia"], p: "Vas a intuir algo antes de que pase. Confía en esa corazonada: casi nunca te falla.", d: "Tu intuición ya es nivel experta. Las cartas solo te estaban dando la razón." },
  botellas: { n: "El Mensaje en la Botella", i: "bottle", t: ["mar", "luz"], p: "Alguien piensa en ti más de lo que imaginas, y casi siempre con una sonrisa.", d: "Pescaste todas sin perder ni una vida. Tienes buena mano para las cosas bonitas." },
  dragon: { n: "La Dragona del Faro", i: "dragon", t: ["valentia", "luz"], p: "Vas a atreverte a algo que llevas tiempo posponiendo, y te va a salir mejor que bien.", d: "Llegaste al faro con estrellas de sobra. Es difícil no admirar eso." },
  gatos: { n: "La Gata de la Noche", i: "cat", t: ["calma", "magia"], p: "Tienes buen ojo para encontrar lo bonito en la oscuridad. Este año lo vas a usar mucho.", d: "Los gatitos te encontraron antes de que los encontraras. Ya eres una de ellos." },
  bola: { n: "La Bola del Destino", i: "ball", t: ["risa", "luz"], p: "Se viene una risa de esas que duelen la panza. Va a ser por algo muy tonto, justo como te gusta.", d: "Hasta la bola mágica se rindió y te dijo lo que de verdad pensaba: que eres encantadora." },
  gustos: { n: "La Que Sabe Lo Que Quiere", i: "cards", t: ["luz", "luz"], p: "Tu gusto es buenísimo, y 2027 lo va a notar: llegarán cosas que van contigo.", d: "Y para qué negarlo: tu gusto también incluye elegir muy bien a las personas." },
  choco: { n: "El Chocolate Cósmico", i: "cup", t: ["calma", "risa"], p: "Vienen tardes tranquilas con algo caliente entre las manos. Te las ganaste.", d: "Cero tazas perdidas. Con esa puntería, el café de la galaxia te contrata." },
  arbol: { n: "El Árbol Encendido", i: "tree", t: ["luz", "magia"], p: "Estás iluminando más cosas de las que ves. Sigue encendida.", d: "Atrapaste deseos al vuelo. Pide los que quieras, que contigo sí se cumplen." },
  carillon: { n: "Las Campanas", i: "bell", t: ["magia", "calma"], p: "Una buena noticia va a sonar cuando menos la esperes.", d: "Ni una nota fallada. Tienes oído de artista y paciencia de santa." },
  ramo: { n: "El Ramo", i: "flower", t: ["luz", "mar"], p: "Vas a recibir un detalle sin motivo, de esos que hacen que el día cambie de color.", d: "Armaste un ramo enorme. Mereces uno de verdad, y más de uno." },
  memorama: { n: "La Memoria de las Estrellas", i: "moon", t: ["magia", "valentia"], p: "Vas a recordar este diciembre como uno de los buenos.", d: "Memoria de elefante y sonrisa de gato. Combinación peligrosa." },
  trivia: { n: "La Astronauta", i: "rocket", t: ["valentia", "magia"], p: "Vas a aprender algo nuevo que te va a encantar, y lo vas a presumir con toda la razón.", d: "Casi todas bien. Eres lista, y eso se nota a kilómetros." },
  horoscopo: { n: "La Luna de Cáncer", i: "cancer", t: ["mar", "calma"], p: "El mar y la Luna están de tu lado en 2027. Y yo también, por si hacía falta.", d: "Leíste todos tus astros. Cáncer entero te aplaude." }
};
const TEMAS = {
  luz: { n: "luz", t: "Un año de luz", p: "En 2027 vas a iluminar sin darte cuenta: un cuarto, un mal día, una conversación. La gente se siente mejor a tu lado, como ya pasa." },
  risa: { n: "risa", t: "Un año de risa", p: "Vienen chistes internos, mensajes absurdos y carcajadas imposibles de explicar. Tú tienes talento de sobra para provocarlas." },
  mar: { n: "mar", t: "Un año de mar", p: "Mucha calma por dentro y buenas olas por fuera. Habrá un día de playa que se volverá tu recuerdo favorito del año." },
  magia: { n: "magia", t: "Un año de magia", p: "Te van a pasar coincidencias bonitas: la canción justa, el mensaje justo, la persona justa. Las cartas ya lo veían venir." },
  valentia: { n: "valentía", t: "Un año de valentía", p: "Vas a decir que sí a algo que te da un poquito de miedo, y saldrá mejor de lo que pensabas. Siempre te sale." },
  calma: { n: "calma", t: "Un año de calma", p: "Tardes tranquilas, buenos cafés y gatos cerca. Te lo ganaste a pulso." }
};
// Cuenta los temas de las cartas que juntó y devuelve el orden de mayor a menor.
G.lectura = () => {
  const cuenta = {}; Object.keys(TEMAS).forEach((k) => (cuenta[k] = 0));
  Object.entries(G.sel.cartas || {}).forEach(([id, v]) => { const d = DESTINO[id]; if (d) cuenta[d.t[v === 2 ? 1 : 0]] += v === 2 ? 1.5 : 1; });
  const orden = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a]);
  return { cuenta, orden, doradas: Object.values(G.sel.cartas || {}).filter((v) => v === 2).length };
};
