// Orden de los rasgos en cada lista: [energía, exigencia, cuidado, liderazgo, estrategia, reserva, brillo]

const PREGUNTAS = [
  {
    texto: "Un peligro enorme aparece y nadie se atreve a entrar. ¿Qué haces?",
    opciones: [
      { texto: "Entro yo primero, sin pensarlo demasiado", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Estudio el lugar y busco el punto débil antes de moverme", pts: [0, 1, 0, 0, 2, 1, 0] },
      { texto: "Organizo al grupo y reparto los puestos", pts: [0, 0, 0, 2, 1, 0, 0] },
      { texto: "Me aseguro de que todos tengan una salida segura", pts: [0, 0, 2, 0, 0, 1, 0] },
    ]
  },
  {
    texto: "Todos te subestiman. ¿Cómo reaccionas?",
    opciones: [
      { texto: "Entreno en silencio hasta que no puedan ignorarme", pts: [0, 2, 0, 0, 1, 2, 0] },
      { texto: "Les demuestro de lo que soy capaz delante de todos", pts: [1, 0, 0, 1, 0, 0, 2] },
      { texto: "No me afecta y sigo con lo mío", pts: [0, 1, 0, 0, 0, 2, 0] },
      { texto: "Aprovecho que me subestimen porque me da ventaja", pts: [0, 0, 0, 0, 2, 1, 0] },
    ]
  },
  {
    texto: "Para proteger a alguien que quieres, ¿hasta dónde llegarías?",
    opciones: [
      { texto: "Hasta donde haga falta, aunque me cueste todo", pts: [2, 1, 1, 0, 0, 0, 0] },
      { texto: "Me esfuerzo cada día para ser lo bastante fuerte", pts: [0, 2, 1, 0, 0, 0, 0] },
      { texto: "Hago un plan para que nadie corra riesgos", pts: [0, 0, 1, 1, 2, 0, 0] },
      { texto: "Estoy a su lado y le doy ánimo para que no se rinda", pts: [0, 0, 2, 0, 0, 0, 1] },
    ]
  },
  {
    texto: "Te ofrecen un puesto de mucho poder dentro de un grupo. ¿Qué haces?",
    opciones: [
      { texto: "Lo acepto, sé que puedo dirigir", pts: [0, 0, 0, 2, 0, 0, 1] },
      { texto: "Lo acepto, pero solo para proteger al grupo", pts: [0, 0, 1, 2, 0, 0, 0] },
      { texto: "Lo rechazo porque prefiero trabajar a mi ritmo", pts: [0, 1, 0, 0, 0, 2, 0] },
      { texto: "Lo acepto y aprovecho para ganar prestigio", pts: [0, 0, 0, 1, 1, 0, 2] },
    ]
  },
  {
    texto: "Se acerca una prueba decisiva. ¿Cómo te preparas?",
    opciones: [
      { texto: "Repito la rutina en silencio hasta dominarla", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "Me lanzo de cabeza y corrijo sobre la marcha", pts: [2, 0, 0, 0, 0, 0, 1] },
      { texto: "Analizo cada escenario para tener ventaja", pts: [0, 1, 0, 0, 2, 1, 0] },
      { texto: "Entreno con otros para motivarnos entre todos", pts: [1, 0, 2, 0, 0, 0, 1] },
    ]
  },
  {
    texto: "Lo que más dirían tus amigos de ti es que...",
    opciones: [
      { texto: "contagias las ganas", pts: [2, 0, 0, 0, 0, 0, 2] },
      { texto: "eres muy exigente contigo", pts: [0, 2, 0, 0, 0, 1, 0] },
      { texto: "siempre estás ahí cuando se te necesita", pts: [0, 0, 2, 1, 0, 0, 0] },
      { texto: "hablas poco, pero siempre das en el clavo", pts: [0, 0, 0, 0, 1, 2, 0] },
    ]
  },
  {
    texto: "Te reconocen públicamente por un gran logro. ¿Cómo lo vives?",
    opciones: [
      { texto: "Lo disfruto, me gusta que se vea lo que valgo", pts: [1, 0, 0, 0, 0, 0, 2] },
      { texto: "Lo agradezco, pero prefiero pasar {desapercibido|desapercibida}", pts: [0, 0, 0, 0, 0, 2, 0] },
      { texto: "Lo comparto con quienes me ayudaron", pts: [0, 0, 2, 1, 0, 0, 0] },
      { texto: "Lo uso para abrir puertas que me convienen", pts: [0, 0, 0, 1, 2, 0, 1] },
    ]
  },
  {
    texto: "Tu equipo está agotado y la misión no ha terminado. ¿Qué haces?",
    opciones: [
      { texto: "Sigo adelante yo primero para que me sigan", pts: [2, 1, 0, 0, 0, 0, 1] },
      { texto: "Les recuerdo por qué lo hacemos", pts: [0, 0, 1, 2, 0, 0, 1] },
      { texto: "Cuido a quien más lo necesita", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Reorganizo el plan para que descansen sin perder mucho tiempo", pts: [0, 0, 0, 1, 2, 0, 0] },
    ]
  },
  {
    texto: "Descubres que tienes una oportunidad que nadie más tiene. ¿Qué haces con ella?",
    opciones: [
      { texto: "La aprovecho al máximo, sin perder un día", pts: [0, 2, 0, 0, 1, 0, 0] },
      { texto: "La guardo en secreto y la uso con cuidado", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "La uso para proteger a los míos", pts: [0, 0, 2, 1, 0, 0, 0] },
      { texto: "Se lo cuento a todos mis conocidos", pts: [1, 0, 1, 0, 0, 0, 2] },
    ]
  },
  {
    texto: "¿Cuál es tu mayor miedo?",
    opciones: [
      { texto: "No estar a la altura de lo que esperan de mí", pts: [0, 2, 0, 1, 0, 0, 0] },
      { texto: "Perder a quienes quiero", pts: [0, 0, 2, 0, 0, 1, 0] },
      { texto: "Quedarme atrás mientras los demás avanzan", pts: [2, 1, 0, 0, 0, 0, 1] },
      { texto: "Que mis decisiones perjudiquen a mucha gente", pts: [0, 0, 0, 2, 1, 0, 0] },
    ]
  },
  {
    texto: "Tienes una tarea muy difícil. ¿Cómo prefieres hacerla?",
    opciones: [
      { texto: "Prefiero hacerlo {solo|sola}", pts: [0, 1, 1, 0, 0, 2, 0] },
      { texto: "En equipo, donde cada uno aporta lo suyo", pts: [0, 0, 1, 2, 0, 0, 0] },
      { texto: "Con alguien de confianza que me complemente", pts: [0, 0, 2, 0, 1, 0, 1] },
      { texto: "Depende de la persona, analizo quién me conviene más", pts: [0, 0, 0, 0, 2, 1, 0] },
    ]
  },
  {
    texto: "Después de un día muy duro, lo que más necesitas es...",
    opciones: [
      { texto: "Reírme y salir con mis amigos", pts: [1, 0, 1, 0, 0, 0, 2] },
      { texto: "Entrenar o hacer algo para sentirme más fuerte", pts: [1, 2, 0, 0, 0, 0, 0] },
      { texto: "Silencio y un rato a solas", pts: [0, 0, 0, 0, 1, 2, 0] },
      { texto: "Estar con mi familia", pts: [0, 0, 2, 0, 0, 1, 0] },
    ]
  },
];

const PERFILES = {
  Jinwoo: [3, 5, 4, 2, 4, 4, 1],
  HaeIn: [3, 4, 3, 3, 2, 4, 2],
  Yoonho: [4, 4, 3, 4, 1, 2, 2],
  JongIn: [3, 3, 1, 4, 3, 1, 5],
  Gunhee: [1, 3, 4, 5, 4, 4, 2],
  Jinho: [4, 1, 4, 1, 2, 0, 4],
  Jinah: [3, 2, 5, 0, 1, 2, 2],
};
