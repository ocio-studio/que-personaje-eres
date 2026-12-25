// Orden de los rasgos en cada lista: [energía, exigencia, cuidado, liderazgo, estrategia, reserva, brillo]

const PREGUNTAS = [
  {
    texto: "Alguien te entrega de golpe una gran responsabilidad que no pediste. ¿Qué haces?",
    opciones: [
      { texto: "La acepto y aprendo sobre la marcha", pts: [2, 1, 0, 1, 0, 0, 0] },
      { texto: "La acepto, pero antes investigo qué hay detrás", pts: [0, 0, 0, 0, 2, 1, 0] },
      { texto: "La tomo muy en serio y me exijo hacerla perfecta", pts: [0, 2, 0, 1, 0, 0, 0] },
      { texto: "Busco apoyo en quienes puedan ayudarme", pts: [0, 0, 2, 1, 0, 0, 0] },
    ]
  },
  {
    texto: "Alguien que no te cae bien te pide ayuda. ¿Qué haces?",
    opciones: [
      { texto: "Le ayudo, aunque me cueste", pts: [1, 0, 2, 0, 0, 0, 0] },
      { texto: "Le ayudo, pero dejo claro que me debe una", pts: [0, 1, 0, 0, 2, 0, 0] },
      { texto: "Le ayudo en silencio, sin hacer comentarios", pts: [0, 1, 1, 0, 0, 2, 0] },
      { texto: "Le ayudo con una broma para aligerar el ambiente", pts: [1, 0, 0, 0, 0, 0, 2] },
    ]
  },
  {
    texto: "Descubres que alguien cercano te ocultó un secreto. ¿Cómo reaccionas?",
    opciones: [
      { texto: "Le pregunto directamente, sin rodeos", pts: [2, 1, 0, 0, 0, 0, 0] },
      { texto: "Investigo por mi cuenta antes de decir nada", pts: [0, 0, 0, 0, 2, 1, 0] },
      { texto: "Prefiero no confrontarle y tomar distancia", pts: [0, 1, 0, 0, 0, 2, 0] },
      { texto: "Intento comprender por qué sintió que debía ocultármelo", pts: [0, 0, 2, 0, 0, 1, 0] },
    ]
  },
  {
    texto: "Tienes que elegir entre lo que quieres y lo que se espera de ti. ¿Qué haces?",
    opciones: [
      { texto: "Cumplo con lo que se espera y luego veo", pts: [0, 2, 0, 1, 0, 0, 0] },
      { texto: "Sigo lo que quiero, aunque cueste", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Busco una forma de lograr las dos cosas", pts: [0, 0, 0, 0, 2, 0, 1] },
      { texto: "Pienso en quién saldría más afectado y decido por eso", pts: [0, 0, 2, 1, 0, 0, 0] },
    ]
  },
  {
    texto: "Cuando sientes algo que te cuesta admitir...",
    opciones: [
      { texto: "Lo dejo caer con bromas o indirectas", pts: [1, 0, 0, 0, 1, 0, 2] },
      { texto: "Lo niego, aunque sea evidente", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "Lo guardo hasta estar {seguro|segura}", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "Se lo cuento a alguien de confianza", pts: [0, 0, 2, 0, 0, 0, 1] },
    ]
  },
  {
    texto: "Lo que más dirían tus amigos de ti es que...",
    opciones: [
      { texto: "contagias las ganas", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "eres {orgulloso|orgullosa} y no te dejas ayudar", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "siempre estás pendiente de los demás", pts: [0, 0, 2, 1, 0, 0, 0] },
      { texto: "eres {misterioso|misteriosa} y difícil de leer", pts: [0, 0, 0, 0, 1, 2, 0] },
    ]
  },
  {
    texto: "Te invitan a una fiesta enorme donde todos te conocen. ¿Qué haces?",
    opciones: [
      { texto: "Me mezclo con todos y disfruto del ambiente", pts: [1, 0, 0, 0, 0, 0, 2] },
      { texto: "Busco a mis conocidos y paso el rato con ellos", pts: [0, 0, 1, 0, 0, 2, 0] },
      { texto: "Voy con un plan de con quienes hablar y cuándo irme", pts: [0, 0, 0, 1, 2, 0, 0] },
      { texto: "Ayudo a los anfitriones a que todo salga bien", pts: [1, 0, 2, 1, 0, 0, 0] },
    ]
  },
  {
    texto: "Alguien a quien aprecias empieza a alejarse de ti. ¿Qué haces?",
    opciones: [
      { texto: "Voy a buscarle y le pregunto qué pasa", pts: [2, 0, 1, 0, 0, 0, 0] },
      { texto: "Le doy espacio, pero sigo pendiente desde lejos", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Intento encontrar la manera de acercarme sin presionarle", pts: [0, 0, 1, 0, 2, 0, 0] },
      { texto: "Finjo que no me importa", pts: [0, 2, 0, 0, 0, 1, 0] },
    ]
  },
  {
    texto: "Te toca empezar de cero en un lugar nuevo. ¿Cómo lo enfrentas?",
    opciones: [
      { texto: "Me lanzo a explorar y descubrir todo lo que pueda", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Con paciencia observo el lugar y me familiarizo con él", pts: [0, 0, 0, 0, 2, 1, 0] },
      { texto: "Me organizo y establezco una rutina desde el principio", pts: [0, 2, 0, 1, 0, 0, 0] },
      { texto: "Buscando a alguien que me acompañe", pts: [0, 0, 2, 0, 0, 0, 1] },
    ]
  },
  {
    texto: "Alguien que desconfía de ti te pone a prueba. ¿Qué haces?",
    opciones: [
      { texto: "Me esfuerzo en demostrarle de lo que soy capaz", pts: [1, 2, 0, 0, 0, 0, 0] },
      { texto: "No le doy importancia y sigo con lo mío", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "Gano su confianza con ayuda y buen trato", pts: [0, 0, 2, 1, 0, 0, 0] },
      { texto: "Le respondo con humor y encanto", pts: [1, 0, 0, 0, 0, 0, 2] },
    ]
  },
  {
    texto: "Tienes que guardar un secreto importante. ¿Cómo lo manejas?",
    opciones: [
      { texto: "No digo nada, aunque me insistan", pts: [0, 1, 0, 0, 0, 2, 0] },
      { texto: "Lo guardo, pero lo uso a mi favor cuando conviene", pts: [0, 0, 0, 1, 2, 0, 0] },
      { texto: "Me cuesta, pero lo hago por proteger a esa persona", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Se me escapa en algún momento", pts: [2, 0, 0, 0, 0, 0, 1] },
    ]
  },
  {
    texto: "Después de un día muy largo, lo que más necesitas es...",
    opciones: [
      { texto: "Desconectarme de todo y hacer algo que disfrute", pts: [1, 0, 1, 0, 0, 0, 2] },
      { texto: "Tener tranquilidad y disfrutar de mi propio espacio", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "Compartir un momento agradable con alguien especial", pts: [1, 0, 2, 0, 0, 0, 0] },
      { texto: "Sentir que aproveché el día y dejar todo en orden", pts: [0, 2, 0, 1, 0, 0, 0] },
    ]
  },
];

const PERFILES = {
  Nanami: [4, 3, 5, 3, 1, 1, 3],
  Tomoe: [2, 5, 3, 3, 3, 4, 2],
  Mizuki: [2, 1, 4, 0, 3, 3, 2],
  Kurama: [4, 1, 2, 2, 3, 0, 5],
  Mikage: [1, 1, 3, 3, 5, 5, 2],
  Onikiri: [4, 2, 5, 0, 0, 1, 3],
};
