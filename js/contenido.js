// Todos los textos viven aquí. Cámbialos sin tocar el resto.
const NOMBRE = "Gaby";
const FIRMA = ""; // Si quieres firmar, escribe aquí algo como "De parte de ..."

const PLANETAS = {
  venus: { n: "Venus", c: "radial-gradient(circle at 35% 30%,#ffe9c4,#e8a96b 60%,#b86a3a)", g: "#ffb36b", claves: ["Brillante", "Con estilo", "Inolvidable"],
    t: "El primero que aparece al atardecer. Tienes un estilo propio y haces que lo cotidiano se vea especial. Eso sí, opinas con mucha seguridad sobre el color de las cosas, y casi siempre tienes razón.",
    dato: "En Venus un día dura más que su año: tarda más en girar sobre sí mismo que en dar la vuelta al Sol." },
  jupiter: { n: "Júpiter", c: "repeating-linear-gradient(8deg,#e7c9a0 0 14px,#c98f61 14px 26px,#f2e0c6 26px 36px)", g: "#e8b87a", claves: ["Enorme", "Ocurrente", "Contagia ánimo"],
    t: "El más grande de todos, con tormentas de mucha personalidad. Das ánimos, haces reír y siempre tienes una ocurrencia lista. Una de tus preguntas raras basta para cambiarle el día a alguien.",
    dato: "Su Gran Mancha Roja es una tormenta más grande que la Tierra, y lleva siglos activa." },
  saturno: { n: "Saturno", anillo: 1, c: "radial-gradient(circle at 35% 30%,#fbefc9,#e2c27a 60%,#a88a46)", g: "#f3dfa8", claves: ["Elegante", "Misteriosa", "Con anillos"],
    t: "Con anillos y todo. Elegante y con mucho misterio: parece tranquila, pero guarda mil ideas. Tarde o temprano todos terminan mirándola.",
    dato: "Es tan poco denso que, si existiera una bañera gigante, Saturno flotaría." },
  neptuno: { n: "Neptuno", c: "radial-gradient(circle at 35% 30%,#b9d7ff,#4a78e0 60%,#23399a)", g: "#6a9bff", claves: ["Profunda", "Soñadora", "Alma de mar"],
    t: "Azul, profundo y con alma de mar, justo lo tuyo. Tranquilo por fuera y con un mundo entero por dentro. Si pudieras vivir junto a la playa, no lo pensarías dos veces.",
    dato: "Tiene los vientos más veloces del sistema solar, de más de 1,500 km/h." },
  marte: { n: "Marte", c: "radial-gradient(circle at 35% 30%,#ffb79a,#d9553a 60%,#8e2a1a)", g: "#ff7a5a", claves: ["Valiente", "Aventurera", "Intensa"],
    t: "Valiente y siempre lista para probar algo nuevo. Cuando algo te emociona, lo vives al máximo. Y entre dragón o hada, tú podrías ser las dos.",
    dato: "Tiene el volcán más grande del sistema solar, el Monte Olimpo, con más del doble de altura que el Everest." }
};
const PREGS = [
  ["¿Qué prefieres ser?", [["Un dragón con moñito", "marte"], ["Un hada con alas moradas", "venus"], ["Un dragón hada, sin discusión", "jupiter"]]],
  ["Sábado ideal…", [["En la playa viendo el atardecer", "neptuno"], ["Leyendo cartas con algo calientito", "saturno"], ["Con gatitos y una manta", "venus"], ["Descubriendo un lugar nuevo", "marte"]]],
  ["Tu superpoder sería…", [["Hablar con los gatos", "jupiter"], ["Leer la mente (solo para los chismes buenos)", "saturno"], ["Respirar bajo el agua", "neptuno"], ["Volar a donde quieras", "marte"]]],
  ["Elige un color de la noche", [["Morado profundo", "saturno"], ["Rosa chicle", "venus"], ["Azul mar", "neptuno"], ["Dorado de estrella", "jupiter"]]]
];

const CARTAS = [
  { i: "cat", n: "El Gato que Duerme Todo el Día", k: ["Descanso", "Pausa", "Sin culpa"], t: "Descansar también es productivo. Lo importante puede esperar a que despiertes." },
  { i: "wave", n: "La Sirena de la Playa", k: ["Calma", "Mar", "Libertad"], t: "Hay calma en camino, con sonido de olas y sin pendientes." },
  { i: "star", n: "La Estrella de Navidad", k: ["Sorpresa", "Luz", "Buenas noticias"], t: "Algo que parecía lejano se acerca. Mantén el celular cerca." },
  { i: "dragon", n: "El Dragón Elegante", k: ["Estilo", "Resistencia", "Autenticidad"], t: "Cuida su tesoro, vuela alto y lo hace con estilo. No cambies tu forma de ser: funciona." },
  { i: "moon", n: "La Luna de Cáncer", k: ["Intuición", "Sensibilidad", "Confianza"], t: "Confía en tu instinto. Esta temporada casi siempre tiene razón." },
  { i: "octopus", n: "El Pulpo Multitarea", k: ["Energía", "Ocho planes", "Orden"], t: "Ocho brazos, ocho planes. Puedes con todo, pero elige un café y respira." },
  { i: "cup", n: "La Taza de Chocolate", k: ["Calidez", "Disfrutar", "Lo simple"], t: "Un momento calientito se acerca. Disfrútalo despacio, sin mirar la hora." },
  { i: "lighthouse", n: "El Faro de la Playa", k: ["Guía", "Claridad", "Rumbo"], t: "Alguien o algo te sirve de guía. Camina hacia la luz con confianza." },
  { i: "wings", n: "El Hada Rebelde", k: ["Magia", "Atrevimiento", "Ligereza"], t: "Un poco de magia no le hace daño a nadie. Atrévete a hacer eso que dejaste pendiente." }
];
const POSICIONES = ["Pasado", "Presente", "Futuro"];

const BOTELLAS = [
  { corto: "Género de mi vida", q: "Si tu vida fuera una película, ¿de qué género sería?", op: [
    ["Comedia", "Comedia: entonces ya sé quién se va a robar las mejores escenas."],
    ["Fantasía", "Fantasía, claro. Con hadas, dragones y todo."],
    ["Misterio", "Misterio: guardas más secretos de los que aparentas."],
    ["Aventura", "Aventura. Tiene pinta de tener varias secuelas."]] },
  { corto: "Mi playa", q: "Puedes vivir un mes en una playa. ¿Cómo la eliges?", op: [
    ["Tranquila y solitaria", "Perfecta para leer cartas con el sonido de las olas."],
    ["Con mucha vida", "Música, gente y helado. Ya me imaginé el plan."],
    ["Con acantilados y misterio", "Una playa con historia. Me gusta."],
    ["Con tortugas y arrecifes", "Una playa que siempre trae sorpresas."]] },
  { corto: "Mi gato famoso", q: "¿Qué gato famoso serías?", op: [
    ["Hello Kitty", "Un clásico que nunca falla."],
    ["Garfield", "Flojera con estilo y un buen gusto por la comida."],
    ["El Gato con Botas", "Encanto, espada y mirada de súplica."],
    ["Un gato de la calle", "Libre, independiente y con su propia agenda."]] },
  { corto: "Mi canción de entrada", q: "Entras a un lugar y empieza a sonar tu canción. ¿Cómo suena?", op: [
    ["Épica de película", "Música de orquesta. Todos voltean."],
    ["Pop para bailar", "Hay que despejar la pista."],
    ["Algo suave y misterioso", "Elegante y enigmática. Funciona."],
    ["Apertura de anime", "Pelo al viento y pose. Obvio."]] },
  { corto: "Mi dragón", q: "Dragón favorito. Sin pensarlo mucho.", op: [
    ["Dragón de fuego", "Dramático, brillante y siempre hace entrada."],
    ["Dragón de hielo", "Elegante y tranquilo. Congela el drama."],
    ["Dragón de mar", "Alma de playa con escamas. Muy tú."],
    ["Dragón de estrellas", "Vuela de noche y colecciona constelaciones."]] }
];

const GATOS = ["Michi Saturno", "Luna", "Sir Bigotes", "Copito", "Galleta", "Miau Navideño"];

const GUSTOS = [
  ["moon", "Dormir hasta tarde sin culpa", "calma"],
  ["gift", "Un plan sorpresa", "aventura"],
  ["eye", "Leer las cartas antes de decidir algo", "mistica"],
  ["wave", "Caminar descalza por la orilla del mar", "mar"],
  ["cat", "Un gato durmiendo encima de ti", "calma"],
  ["sparkle", "Buscar constelaciones en el cielo", "mistica"],
  ["compass", "Probar algo que da miedo pero se ve divertido", "aventura"],
  ["snow", "Comer helado en pleno invierno", "mar"]
];
const PERFILES = {
  calma: { t: "Alma de gato en la ventana", i: "cat", d: "Lo tuyo es lo tranquilo: mantita, algo calientito y buena compañía. Ves el mundo con calma y no se te escapa nada." },
  aventura: { t: "Espíritu de dragón con mochila", i: "dragon", d: "Te mueves entre planes sorpresa e ideas raras. Contigo nunca falta de qué hablar ni a dónde ir." },
  mistica: { t: "Bruja moderna", i: "eye", d: "Cartas, constelaciones y mucha intuición. Pregúntale a la Luna: seguro ya sabía lo que ibas a decidir." },
  mar: { t: "Sirena de tiempo completo", i: "wave", d: "Tu lugar feliz tiene sal en el aire. Si hay mar, estás en tu elemento, y hasta el helado en invierno te parece buen plan." },
  mezcla: { t: "Hada dragón", i: "wings", d: "Empate perfecto: eres un poco de todo y justo por eso no hay nadie igual. Muy tú." }
};

const HORO = [
  { n: "Ánimo", i: "sun", v: 92, t: "La Luna te sube el ánimo: hoy los detalles pequeños te van a alegrar más de lo normal." },
  { n: "Suerte", i: "sparkle", v: 87, t: "Suerte de las raras: vas a encontrar justo lo que no estabas buscando." },
  { n: "Energía", i: "wave", v: 78, t: "Energía de mar: va y viene, y está bien descansar entre ola y ola." }
];
const DATOS_CANCER = [["Elemento", "Agua"], ["Regente", "La Luna"], ["Piedra", "Piedra luna"], ["Colores", "Plata y violeta"]];
const MENSAJES_LUNA = [
  "Hoy hazle caso a tu intuición, aunque no puedas explicarla.",
  "Un poco de silencio también es un plan.",
  "Alguien se acordó de ti hoy. Seguramente por algo gracioso.",
  "Lo que te pesa hoy va a pesar menos mañana.",
  "Tómate un chocolate caliente, así lo dice la Luna.",
  "Hay una idea tuya que merece una oportunidad."
];

const PRED = [
  "Recibirás una pregunta absurda de alguien que tiene mejores ideas de lo que parece.",
  "Un gato se cruzará en tu camino. Salúdalo, es buena señal.",
  "Habrá un día perfecto de playa, aunque tengas que inventarlo.",
  "Descubrirás una canción nueva que pondrás en repeat veinte veces.",
  "Te vas a reír tanto de algo tonto que no podrás explicarlo después.",
  "Una conversación inesperada te dará una idea que llevaba tiempo esperando."
];

// ---- Insignias y cartas secretas ----
const INSIGNIAS = {
  tarot: { n: "Lectora de cartas", i: "eye", d: "Terminaste tu primera tirada de tarot." },
  mar: { n: "Alma de mar", i: "wave", d: "Leíste todos los mensajes de las botellas." },
  gatos: { n: "Cazagatos", i: "paw", d: "Encontraste a todos los gatitos escondidos." },
  dragon: { n: "Domadora de dragones", i: "dragon", d: "Llegaste al faro cruzando la playa." },
  luna: { n: "Guardiana de la Luna", i: "star", d: "Defendiste la Luna de la lluvia de meteoritos." },
  carillon: { n: "Oído de estrella", i: "bell", d: "Tocaste el carillón completo, las 8 rondas." },
  memorama: { n: "Memoria de estrella", i: "moon", d: "Completaste el memorama de constelaciones." },
  trivia: { n: "Astronauta", i: "rocket", d: "Terminaste la trivia sin perder todas las vidas." },
  regalos: { n: "Repartidora navideña", i: "gift", d: "Repartiste todos los regalos de la noche." },
  ramo: { n: "Florista cósmica", i: "flower", d: "Armaste un ramo y leíste todos sus mensajes." },
  secreto: { n: "Curiosa", i: "sparkle", d: "Encontraste el secreto escondido en el mapa.", h: "Pista: en el mapa, el título tiene más curiosidad de la que parece. Prueba tocarlo varias veces." },
  cielo: { n: "Constelación propia", i: "star", d: "Uniste la constelación sin nombre y pediste un deseo." },
  completa: { n: "Lectura completa", i: "star", d: "Abriste los tres sobres de la predicción." }
};
// Cartas secretas del tarot: se desbloquean al ganar una insignia.
const SECRETAS = [
  { id: "dragon", i: "dragon", n: "La Dragona de la Playa", k: ["Fuego", "Mar", "Libertad"], t: "Vuela sobre las olas y no se despeina. Esta carta dice que ya tienes lo que se necesita para ir más lejos." },
  { id: "gatos", i: "cat", n: "La Gata Cósmica", k: ["Intuición", "Curiosidad", "Siete vidas"], t: "Nada se le escapa, ni en la oscuridad. Confía en lo que ves cuando los demás no ven nada." },
  { id: "secreto", i: "star", n: "La Estrella Fugaz", k: ["Deseo", "Sorpresa", "Suerte"], t: "Aparece rápido y solo para quien está mirando. Pide un deseo antes de que se vaya." }
];

// ---- Bola mágica ----
const BOLA = [
  "Las estrellas dicen que sí, pero con helado.",
  "Pregúntale a un gato. Ellos saben.",
  "Definitivamente sí. Hasta Júpiter está de acuerdo.",
  "Mejor mañana. La Luna está en pausa.",
  "Sí, aunque tendrás que improvisar.",
  "Por ahora no, pero tampoco te rindas.",
  "Las cartas dicen que sí. El café dice que quizá.",
  "Todo apunta a que sí. Ve con estilo.",
  "Respuesta nublada. Pregunta otra vez, con más fe.",
  "Un dragón me dijo que no, y con los dragones no se discute.",
  "Sí. Y lleva algo morado.",
  "Eso se arregla con una siesta.",
  "Ni idea, pero suena a una gran aventura.",
  "El mar dice que sí. El mar nunca se equivoca."
];
const BOLA_IDEAS = ["¿Será un buen año?", "¿Hoy toca playa?", "¿Hay que pedir pizza?", "¿Soy más dragón o más hada?", "¿Me conviene una siesta?"];

// ---- Chocolate caliente cósmico ----
const INGREDIENTES = [
  { id: "leche", n: "Leche", i: "milk", f: "Cremoso como luna llena.", adj: "Luna Llena", c: "#f1dfc9" },
  { id: "cacao", n: "Cacao", i: "cocoa", f: "Intenso y de verdad.", adj: "Medianoche", c: "#5a2e1d" },
  { id: "canela", n: "Canela", i: "cinnamon", f: "Huele a Navidad.", adj: "Invierno Morado", c: "#a8643a" },
  { id: "malvavisco", n: "Malvaviscos", i: "marsh", f: "Con nubecitas derritiéndose.", adj: "Nube de Saturno", c: "#ffd8ec" },
  { id: "menta", n: "Menta", i: "leaf", f: "Fresco, como brisa de mar.", adj: "Aurora Boreal", c: "#7fe0b8" },
  { id: "estrella", n: "Estrella", i: "star", f: "Brilla un poquito en cada sorbo.", adj: "Vía Láctea", c: "#ffe08a" }
];

// ---- Trivia del espacio ----
const TRIVIA = [
  { q: "¿Cuál es el planeta más caliente del sistema solar?", o: ["Mercurio", "Venus", "Marte"], r: 1, e: "Es Venus: su atmósfera atrapa el calor y llega a unos 460 °C, más que Mercurio, aunque Mercurio esté más cerca del Sol." },
  { q: "¿Qué provoca las mareas del mar?", o: ["El viento", "La Luna", "Los peces"], r: 1, e: "La gravedad de la Luna jala el agua de los océanos. Por eso hay pleamar y bajamar." },
  { q: "¿Qué es un año luz?", o: ["Una distancia", "Un tiempo muy largo", "Una velocidad"], r: 0, e: "Es la distancia que recorre la luz en un año: casi 9.5 billones de kilómetros." },
  { q: "¿Cuál planeta gira prácticamente de lado?", o: ["Urano", "Saturno", "Venus"], r: 0, e: "Urano está inclinado casi 98°, así que rueda alrededor del Sol como una pelota." },
  { q: "¿Cuál es el planeta más grande?", o: ["Saturno", "Neptuno", "Júpiter"], r: 2, e: "Júpiter: caben más de mil Tierras dentro de él." },
  { q: "¿Qué astro rige al signo de Cáncer?", o: ["El Sol", "La Luna", "Mercurio"], r: 1, e: "La Luna, que también manda en las mareas. Cuadra bastante con tu alma de mar." },
  { q: "¿Qué gata fue la primera de su especie en viajar al espacio?", o: ["Felicette", "Garfield", "Luna"], r: 0, e: "Felicette, una gata francesa, subió en un cohete en 1963 y regresó sana y salva." },
  { q: "¿Cuánto tarda la luz del Sol en llegar a la Tierra?", o: ["8 segundos", "8 minutos", "8 horas"], r: 1, e: "Unos 8 minutos y 20 segundos. Lo que ves del Sol ya pasó hace un ratito." },
  { q: "¿A qué elemento pertenece el signo de Cáncer?", o: ["Fuego", "Aire", "Agua"], r: 2, e: "Agua, igual que Escorpio y Piscis. Por eso tanta sensibilidad y tanto mar." },
  { q: "¿Qué es una luna azul?", o: ["Una luna de color azul", "La segunda luna llena de un mismo mes", "Un eclipse"], r: 1, e: "Es la segunda luna llena que cae en un mismo mes. De azul no tiene nada, solo es rara." },
  { q: "¿Qué animal fue el primero en orbitar la Tierra, en 1957?", o: ["Un chimpancé", "Un perro llamado Laika", "Una tortuga"], r: 1, e: "Laika, una perrita, viajó en el Sputnik 2. Fue pionera aunque nadie le preguntó." },
  { q: "¿Cuál es el planeta más cercano al Sol?", o: ["Venus", "Mercurio", "Marte"], r: 1, e: "Mercurio. Da una vuelta al Sol en solo 88 días terrestres." }
];
const TRIVIA_NIVELES = [
  [0, "Grumete espacial", "Apenas despegando. Hay mucho cielo por explorar."],
  [4, "Piloto de cohete", "Ya sabes moverte por el sistema solar."],
  [6, "Astronauta nivel 3", "Conoces el cielo mejor que muchos telescopios."],
  [8, "Comandante de la Luna", "Ni un error. La NASA llamó, pero le dije que estabas ocupada."]
];

// ---- Árbol ----
const REGALOS_ARBOL = [
  "Deseo: que tengas un día de playa sin prisas.",
  "Chiste: ¿Qué hace un gato en el árbol de Navidad? Maulladas de colores.",
  "Deseo: que esta semana te salude al menos un gato.",
  "Deseo: una canción nueva que te acompañe todo enero.",
  "Chiste: ¿Cómo se despide un dragón en Navidad? Fuego, nos vemos."
];

// ---- Colorear ----
const PINTURAS = ["#8b5cf6", "#d8c8ff", "#ff9ccf", "#e0479e", "#ffe08a", "#ff9f6e", "#ff5a6a", "#4f8cff", "#4fd1c5", "#3ecf8e", "#ffffff", "#2b1362"];


// ---- Ramo: cada flor trae una frase (t: "bonita" o "broma") ----
const RAMO_TXT = {
  girasol: { n: "Girasol", t: "bonita", p: "Siempre voltea hacia la luz. Ojalá este año te toque mucha." },
  lavanda: { n: "Lavanda", t: "bonita", p: "Huele a calma. Te la mando para los días largos." },
  nochebuena: { n: "Nochebuena", t: "broma", p: "Solo sale en diciembre y ya es la protagonista de todas las fotos. Diva, pero con razón." },
  hortensia: { n: "Hortensia", t: "bonita", p: "Cambia de color según la tierra donde crece y sigue siendo preciosa. Qué talento." },
  margarita: { n: "Margarita", t: "broma", p: "Flor oficial de quienes dicen 'ya voy' y siguen en pijama." },
  tulipan: { n: "Tulipán", t: "bonita", p: "Se abre con el sol y se cierra cuando hace frío. Respeto a quien sabe cuándo descansar." },
  eucalipto: { n: "Eucalipto", t: "broma", p: "No es flor, pero se coló al ramo con muchísima seguridad. Admiro eso." },
  pino: { n: "Rama de pino", t: "bonita", p: "Huele a que ya empezó la Navidad en todas partes." },
  rosa: { n: "Rosa morada", t: "bonita", p: "Las rosas moradas son rarísimas, así que esta hay que cuidarla." },
  peonia: { n: "Peonía", t: "bonita", p: "Tarda en abrirse, pero cuando lo hace nadie lo olvida. Sin prisa." },
  gato: { n: "Cola de gato", t: "broma", p: "Se llama así y es planta de verdad. Los gatos todavía no la aprueban." }
};
const RAMO_FINAL = {
  serio: ["Ramo sereno", "Armaste un ramo de los que calman: de los que se dejan en la mesa para que el cuarto entero se sienta mejor."],
  risa: ["Ramo con humor", "Este ramo se ríe de sí mismo, y eso lo hace mejor. Huele bien y además tiene buen chiste."],
  mixto: ["Ramo equilibrado", "Mitad risa, mitad calma. Es la mezcla que mejor funciona para casi todo."],
  cierre: "Quien arma un ramo así tiene buen ojo para lo bonito. Feliz Navidad, "
};

// ---- Café cósmico: pedidos con requisitos (chk devuelve la pista si el pedido está mal) ----
const PEDIDOS = [
  { de: "Un gato con prisa", i: "cat", txt: "Quiere algo dulce, con cacao y malvaviscos. Y sin menta, que lo marea.", seg: 45,
    chk: (l) => !l.includes("cacao") ? "Le falta cacao." : !l.includes("malvavisco") ? "Pidió malvaviscos." : l.includes("menta") ? "Nada de menta, lo marea." : "" },
  { de: "Una astronauta dormida", i: "rocket", txt: "Algo fresco y suave: leche y menta, pero nada de cacao.", seg: 40,
    chk: (l) => !l.includes("leche") ? "Le falta la leche." : !l.includes("menta") ? "Pidió menta." : l.includes("cacao") ? "Sin cacao, que no se duerme." : "" },
  { de: "La Luna", i: "moon", txt: "Lo más mágico de la carta: estrella, canela y leche. Máximo 4 ingredientes.", seg: 35,
    chk: (l) => !l.includes("estrella") ? "Le falta una estrella." : !l.includes("canela") ? "Pidió canela." : !l.includes("leche") ? "Le falta la leche." : l.length > 4 ? "Son demasiados ingredientes." : "" }
];

// ---- Mensajes que aparecen al encender cada estrella del mapa ----
const MICRO = {
  planeta: "Ya sabemos de qué planeta eres. El cielo toma nota.",
  tarot: "Las cartas hablaron. Ahora falta ver si les haces caso.",
  botellas: "Las botellas llegaron a la orilla correcta.",
  dragon: "El faro encendió su luz. Esa playa ya es tuya.",
  gatos: "Todos los gatitos están a salvo, y tú sin asustarte.",
  luna: "La Luna sigue en su lugar, gracias a ti.",
  gustos: "Tus gustos quedaron anotados. Buenísimos, por cierto.",
  regalos: "Todos los regalos llegaron. Ya se siente Navidad.",
  carillon: "Las campanas ya conocen tu ritmo.",
  ramo: "Un ramo con tu sello. Esa mezcla solo la arma quien tiene buen ojo.",
  colorear: "Tu obra ya cuelga en la galería de la noche.",
  trivia: "Misión cumplida: sabes más del cielo que ayer.",
  horoscopo: "Cáncer, la Luna y el mar te mandan saludos."
};

// ---- Recado final (puedes editar este texto) ----
const CARTA_FINAL = [
  "Hace un mes no sabía de qué planeta eras, ni si eras más dragón o más hada. Ahora sé que eres de las personas que mandan preguntas raras a media tarde, y que esas preguntas se vuelven lo mejor de la conversación.",
  "Este regalo es un pequeño universo armado con lo que he notado que te gusta: el mar, los gatos, el morado, las cartas y el cielo.",
  "Ojalá 2027 te traiga buena luz, buenos planes y muchos gatos."
];

// ---- Capítulo secreto "Una última cosa" (puedes editar estos textos) ----
const CIELO = {
  intro: "Antes de irte: el cielo guardó una constelación que todavía no tiene nombre. Únela tocando las estrellas que brillan, en orden.",
  nombrada: "Nueva constelación descubierta. Solo se deja ver por quien sabe dónde mirar, y por quien se queda a mirar un rato.",
  deseo: "Una estrella fugaz acaba de pasar. Pide un deseo. Lo que escribas se queda en tu teléfono; nadie más lo va a leer.",
  respuesta: [
    "Listo. Ya quedó en el cielo.",
    "Yo también pedí uno. No te voy a decir cuál todavía.",
    "Quizá algún día, con calma y sin prisa, nos los contamos."
  ],
  cierre: [
    "Gracias por dejarme ser parte de tu diciembre.",
    "Eres de las personas más bonitas que conozco, por fuera y por dentro, y quería que lo supieras de alguna forma bonita.",
    "Lo que venga después, que sea con calma, con risa y con tiempo. Feliz Navidad, " + NOMBRE + "."
  ]
};
