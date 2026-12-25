// Orden de los rasgos en cada lista: [energía, exigencia, cuidado, liderazgo, estrategia, reserva, brillo]

const PREGUNTAS = [
  {
    texto: "Una amenaza enorme aparece y tu grupo duda. ¿Qué haces?",
    opciones: [
      { texto: "Ataco primero, antes de que el miedo me frene", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Tomo el mando y reparto qué hace cada uno", pts: [0, 0, 0, 2, 1, 0, 0] },
      { texto: "Observo su punto débil antes de moverme", pts: [0, 0, 0, 0, 2, 1, 0] },
      { texto: "Me pongo delante para proteger a los demás", pts: [1, 0, 2, 0, 0, 0, 0] },
    ]
  },
  {
    texto: "En un trabajo en grupo, tú eres {el|la} que...",
    opciones: [
      { texto: "propone ideas y se lanza primero", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "organiza quién hace qué", pts: [0, 1, 0, 2, 0, 0, 0] },
      { texto: "revisa los detalles y avisa los errores", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "busca la forma más lista de resolverlo", pts: [0, 0, 0, 0, 2, 1, 0] },
    ]
  },
  {
    texto: "Debes elegir entre cumplir una orden o salvar a un amigo. ¿Qué haces?",
    opciones: [
      { texto: "Salvo a mi amigo, sin pensarlo", pts: [1, 0, 2, 0, 0, 0, 0] },
      { texto: "Cumplo la orden, el objetivo es más importante", pts: [0, 2, 0, 1, 0, 1, 0] },
      { texto: "Busco una salida que salve a todos", pts: [0, 0, 0, 0, 2, 0, 1] },
      { texto: "Evalúo si aporta al equipo para decidir si lo salvo", pts: [1, 0, 0, 2, 0, 0, 0] },
    ]
  },
  {
    texto: "Cuando algo te sale mal...",
    opciones: [
      { texto: "Me frustro, pero me levanto con más ganas", pts: [1, 2, 0, 0, 0, 0, 0] },
      { texto: "Lo analizo con calma para no repetirlo", pts: [0, 0, 0, 0, 2, 1, 0] },
      { texto: "Me río del error y sigo", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Lo asumo y ayudo a arreglarlo", pts: [0, 0, 2, 1, 0, 0, 0] },
    ]
  },
  {
    texto: "Todos están agotados y quieren rendirse. ¿Qué haces?",
    opciones: [
      { texto: "Les recuerdo por qué estamos luchando", pts: [1, 0, 1, 2, 0, 0, 1] },
      { texto: "Sigo adelante yo primero para que me sigan", pts: [2, 1, 0, 0, 0, 0, 1] },
      { texto: "Cuido a quien más lo necesita", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Planeo cómo descansar sin bajar la guardia", pts: [0, 0, 0, 1, 2, 0, 0] },
    ]
  },
  {
    texto: "Lo que más dirían tus amigos de ti es que...",
    opciones: [
      { texto: "contagias las ganas", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "eres muy exigente contigo", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "tienes un humor sarcástico", pts: [0, 0, 0, 0, 2, 0, 1] },
      { texto: "siempre estás ahí", pts: [0, 0, 2, 1, 0, 0, 0] },
    ]
  },
  {
    texto: "Te asignan una misión muy peligrosa y puede que no vuelvas. ¿Qué haces?",
    opciones: [
      { texto: "Voy con todo, aunque tenga que enfrentarme al peligro", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Me preparo al máximo para reducir cualquier riesgo", pts: [0, 2, 0, 0, 1, 1, 0] },
      { texto: "Me aseguro de que mis seres queridos estén a salvo antes de partir", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Asumo la responsabilidad de guiar al equipo durante la misión", pts: [0, 0, 0, 2, 1, 0, 1] },
    ]
  },
  {
    texto: "Un compañero comete un error grave que pone a todos en peligro. ¿Qué haces?",
    opciones: [
      { texto: "Le exijo que corrija su error inmediatamente", pts: [1, 2, 0, 0, 0, 0, 0] },
      { texto: "Me aseguro de que esté bien antes de ayudarlo a corregirlo", pts: [0, 0, 2, 0, 0, 0, 0] },
      { texto: "Investigo qué falló y cómo evitar que vuelva a ocurrir", pts: [0, 0, 0, 1, 2, 0, 0] },
      { texto: "No digo nada, pero me aseguro de cubrirlo después", pts: [0, 0, 1, 0, 0, 2, 0] },
    ]
  },
  {
    texto: "Descubres que lo que creías cierto de tu mundo era mentira. ¿Cómo reaccionas?",
    opciones: [
      { texto: "Siento rabia y quiero actuar ya", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Investigo hasta entender toda la verdad", pts: [0, 1, 0, 0, 2, 0, 0] },
      { texto: "Se lo cuento al grupo para decidir juntos", pts: [0, 0, 1, 2, 0, 0, 0] },
      { texto: "Guardo la calma y lo proceso en silencio", pts: [0, 1, 0, 0, 0, 2, 0] },
    ]
  },
  {
    texto: "¿Cuál es tu mayor miedo?",
    opciones: [
      { texto: "Quedarme sin poder hacer nada", pts: [2, 1, 0, 0, 0, 0, 0] },
      { texto: "Perder a quienes quiero", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Equivocarme y que otros paguen por mi decisión", pts: [0, 0, 0, 2, 1, 0, 0] },
      { texto: "Que nadie recuerde lo que hice", pts: [0, 1, 0, 0, 0, 0, 2] },
    ]
  },
  {
    texto: "¿Qué te hace seguir cuando todo se pone difícil?",
    opciones: [
      { texto: "La determinación de no rendirme, por más difícil que sea", pts: [2, 1, 0, 0, 0, 0, 0] },
      { texto: "Las personas que quiero", pts: [0, 0, 2, 0, 0, 0, 0] },
      { texto: "El sentido del deber, aunque tenga que hacer sacrificios", pts: [0, 2, 0, 1, 0, 0, 0] },
      { texto: "La necesidad de encontrar respuestas y comprender lo que ocurre", pts: [0, 0, 0, 0, 2, 0, 1] },
    ]
  },
  {
    texto: "Después de un día muy duro, lo que más necesitas es...",
    opciones: [
      { texto: "Una buena comida y reírme con mis amigos", pts: [1, 0, 1, 0, 0, 0, 2] },
      { texto: "Entrenar o hacer algo para sentirme útil", pts: [1, 2, 0, 0, 0, 0, 0] },
      { texto: "Silencio y un rato a solas", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "Hablar con alguien de confianza", pts: [0, 0, 2, 0, 0, 1, 0] },
    ]
  },
];

const PERFILES = {
  Eren: [5, 4, 2, 2, 1, 1, 3],
  Mikasa: [3, 4, 5, 1, 2, 4, 0],
  Armin: [1, 2, 3, 3, 5, 3, 0],
  Levi: [3, 5, 2, 4, 4, 5, 0],
  Erwin: [2, 4, 2, 5, 5, 2, 3],
  Hange: [4, 3, 2, 2, 4, 0, 4],
  Jean: [3, 3, 3, 4, 3, 1, 2],
  Sasha: [4, 0, 3, 0, 2, 1, 5],
  Connie: [3, 2, 4, 1, 1, 1, 3],
  Historia: [1, 3, 5, 4, 2, 3, 1],
};
