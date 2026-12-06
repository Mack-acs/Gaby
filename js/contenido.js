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
    t: "Valiente y siempre lista para probar algo nuevo. Cuando algo te emociona, lo vives al máximo. Y entre dinosaurio o hada, tú podrías ser las dos.",
    dato: "Tiene el volcán más grande del sistema solar, el Monte Olimpo, con más del doble de altura que el Everest." }
};
const PREGS = [
  ["¿Qué prefieres ser?", [["Un dinosaurio con moñito", "marte"], ["Un hada con alas moradas", "venus"], ["Un dinosaurio hada, sin discusión", "jupiter"]]],
  ["Sábado ideal…", [["En la playa viendo el atardecer", "neptuno"], ["Leyendo cartas con algo calientito", "saturno"], ["Con gatitos y una manta", "venus"], ["Descubriendo un lugar nuevo", "marte"]]],
  ["Tu superpoder sería…", [["Hablar con los gatos", "jupiter"], ["Leer la mente (solo para los chismes buenos)", "saturno"], ["Respirar bajo el agua", "neptuno"], ["Volar a donde quieras", "marte"]]],
  ["Elige un color de la noche", [["Morado profundo", "saturno"], ["Rosa chicle", "venus"], ["Azul mar", "neptuno"], ["Dorado de estrella", "jupiter"]]]
];

const CARTAS = [
  { i: "cat", n: "El Gato que Duerme Todo el Día", k: ["Descanso", "Pausa", "Sin culpa"], t: "Descansar también es productivo. Lo importante puede esperar a que despiertes." },
  { i: "wave", n: "La Sirena de la Playa", k: ["Calma", "Mar", "Libertad"], t: "Hay calma en camino, con sonido de olas y sin pendientes." },
  { i: "star", n: "La Estrella de Navidad", k: ["Sorpresa", "Luz", "Buenas noticias"], t: "Algo que parecía lejano se acerca. Mantén el celular cerca." },
  { i: "dino", n: "El Dinosaurio Elegante", k: ["Estilo", "Resistencia", "Autenticidad"], t: "Sobrevivió millones de años y con estilo. No cambies tu forma de ser: funciona." },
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
    ["Fantasía", "Fantasía, claro. Con hadas, dinosaurios y todo."],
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
  { corto: "Mi dinosaurio", q: "Dinosaurio favorito. Sin pensarlo mucho.", op: [
    ["T. rex", "Pequeños brazos, enorme personalidad."],
    ["Triceratops", "Tres cuernos y actitud de líder."],
    ["Brontosaurio", "Tranquilo y alto, ve el mundo desde arriba."],
    ["Velociraptor", "Rápido, listo y un poco travieso."]] }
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
  aventura: { t: "Espíritu de dinosaurio con mochila", i: "dino", d: "Te mueves entre planes sorpresa e ideas raras. Contigo nunca falta de qué hablar ni a dónde ir." },
  mistica: { t: "Bruja moderna", i: "eye", d: "Cartas, constelaciones y mucha intuición. Pregúntale a la Luna: seguro ya sabía lo que ibas a decidir." },
  mar: { t: "Sirena de tiempo completo", i: "wave", d: "Tu lugar feliz tiene sal en el aire. Si hay mar, estás en tu elemento, y hasta el helado en invierno te parece buen plan." },
  mezcla: { t: "Hada dinosaurio", i: "wings", d: "Empate perfecto: eres un poco de todo y justo por eso no hay nadie igual. Muy tú." }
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
