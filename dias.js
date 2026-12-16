// ✏️ Aquí se personaliza todo. Una entrada por día.
const CONFIG = {
  titulo: "Calendario de Adviento",
  para: "Para la supertentrella",
  firma: "Con cariño, Alex",
  whatsapp: "34640961497"
};

// Tipos: carta, curiosidad, imagen, audio, video, acertijo, cuestionario, puzzle, tarea
const DIAS = [
  { dia: 1, tipo: "carta", titulo: "Para empezar, ¡¡Mucho ánimo en los exámenes!!",
    texto: "Este va a ser tu calendario de adviento personalizado:\n\nAquí cada día tendrás una nueva casilla para abrir.\n\nCon diferentes imagenes, videos, puzzles, preguntas y acertijos." },
  { dia: 2, tipo: "imagen", titulo: "El segundo dia: Empezamos con un recuerdo.",
    archivo: "img/imagen1.jpg", pie: "Como suelen decir una imagen vale más que mil palabras.", descargable: true },
  { dia: 3, tipo: "video", titulo: "Vengaaa, el primer regalo.",
    archivo: "video/SISI.mp4", descargable: true },
  { dia: 4, tipo: "audio", titulo: "Un audio curioso... jsjsjsjs",
    archivo: "audio/Aitana - SUPERESTRELLA.mp3", descargable: true },
  { dia: 5, tipo: "puzzle", titulo: "Un puzzle curiosito", archivo: "img/puzzle1.jpg" },
  { dia: 6, tipo: "curiosidad", titulo: "Sabías que...",
    texto: "A Alexander le flipa el monte.\n\nEl dato de verdad:\n\nHay 128 cimas para subir en Bizkaia. Y las vamos a subir TODAS." },
  { dia: 7, tipo: "cuestionario", titulo: "¿Algunas preguntitas?",
    preguntas: [
      { p: "¿Cuál es mi saga de pelícukas favorita?", o: ["Marvel", "Star Wars", "El señor de los anillos"], c: 0 },
      { p: "¿Qué es lo mejor de la Navidad?", o: ["Los Regalos", "La Familia", "COMER"], c: 1 }
    ] },
  { dia: 8, tipo: "video", titulo: "Un vídeo de un AImigo",
    archivo: "video/Olentzero.mp4", descargable: true },
  { dia: 9, tipo: "tarea", titulo: "Un pequeño reto",
    texto: "Hoy toca: ponerte tu música favorita, bailarla y grabarte. jejejeje" },
  { dia: 10, tipo: "preguntas", titulo: "Imagina:",
    preguntas: ["Piensa en tú de niña y pon 3 cosas que pedirías y otras 3 que pedirías ahora?"]},
  { dia: 11, tipo: "acertijo", titulo: "Un acertijo",
    pregunta: "Tengo ciudades pero no casas, montañas pero no árboles, agua pero no peces. ¿Qué soy?",
    respuestas: ["mapa", "un mapa"], pista: "Te ayuda a no perderte.", final: "¡Exacto, un mapa!" },
  { dia: 12, tipo: "carta", titulo: "Sabado sabadete:",
    texto: "Y este es un poema que me salio de la mente:\n\nEl primer día\nSentí intriga por esa chica\nEl siguiente\nMe invadió la mente\nNo entendía\nQue es lo que sentía\nQue tu bella cara otra vez vería." },
  { dia: 13, tipo: "cuestionario", titulo: "Sigamos con preguntas curiosas:",
    preguntas: [
      { p: "¿Que numero llevo en la espalda?", o: ["43", "52", "11", "53"], c: 3 },
      { p: "¿Como es 2 en binario?", o: ["0002", "0010", "0100"], c: 1 },
      { p: "¿Superheroe favorito?", o: ["Flash", "Batman", "Cualquier ser humano con empatía", "Spider-Man"], c: 3 }
    ]},
  { dia: 14, tipo: "imagen", titulo: "Imagenes sacadas por la NASA.",
    archivo: "img/Nagore.png", pie: "Estas son fotos sacadas por satelites, solo para tí.", descargable: true },
  { dia: 15, tipo: "preguntas", titulo: "Recuerda:",
     preguntas: ["Hablame de 3 libros o historias que te encanten, adelante te quiero leer jsjsjsjsjs."]},
  { dia: 16, tipo: "acertijo", titulo: "Otro acertijo",
    pregunta: "Hay algo que, aunque es tuyo, la gente lo utiliza más que tú. ¿Qué es?",
    respuestas: ["Nagore", "yo", "mi nombre"], pista: "Es muy bonito.", final: "Siiii, es el nombre mas bonito!!" },
  { dia: 17, tipo: "tarea", titulo: "Vale ahora te toca a tí",
    texto: "Haz una figura de origami, la que tu quieras, pero que mole hehe." },
  { dia: 18, tipo: "carta", titulo: "Se que no te gustan las mates, pero esto te va a gustar.",
    texto: "((x / 5)² + (y / 5 + 0.3)² - 1)³ - ((x - a) / k)² ((y - b) / k + 0.3)³ = 0\n\nEntra en https://www.geogebra.org/classic y pega la formula, ya verás." },
  { dia: 19, tipo: "imagen", titulo: "Una carta muy guaaaay",
    archivo: "img/pokegore.jpg", pie: "Esto si que es un buen pokemon.", descargable: true },
  { dia: 20, tipo: "imagen", titulo: "AIIIBAAAAA.",
    archivo: "img/Pingu.png", pie: "No se ni como ni por que, pero ahora tienes a un pingüino que se llama como tú.", descargable: true },
  { dia: 21, tipo: "carta", titulo: "Un poemita para esta personita.",
    texto: "Cuando pienso en tí,\n\npienso en la inmensidad del universo.\n\nEn las estrellas y supertentrellas\n\nque adornan nuestro cielo,\n\nen qué como es posible,\n\nque lo más bello\n\nesté aquí, tan cerca del infierno." },
  { dia: 22, tipo: "audio", titulo: "Un villancico, que se acerca el dia muejejejej.",
    archivo: "audio/Ole-Olentzero.mp3", descargable: true },
  { dia: 23, tipo: "puzzle", titulo: "Imagen exclusiva.", archivo: "img/Vergu.jpg"},
  { dia: 24, tipo: "enlace", titulo: "Tu regalo final", especial: true,
    texto: "Has llegado hasta aquí… y esto es lo último. Feliz Navidad 🎄",
    boton: "Abrir mi regalo 🎁",
    url: "https://judgealexander11-tech.github.io/Web-provisional/juegos.html" },
];

// Los días sin personalizar quedan como carta pendiente
for (let n = 1; n <= 24; n++) {
  if (!DIAS.some(d => d.dia === n))
    DIAS.push({ dia: n, tipo: "carta", titulo: "Día " + n, texto: "Esta casilla aún está por rellenar 🎄" });
}
DIAS.sort((a, b) => a.dia - b.dia);
