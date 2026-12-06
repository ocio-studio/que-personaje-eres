const $ = (id) => document.getElementById(id);

let genero = null;
let animeElegido = null;

const inputNombre = $("input-nombre");
const botonesGenero = document.querySelectorAll(".opcion-genero");
const lista = $("lista-animes");
const btnSiguiente = $("btn-siguiente");

function validar() {
  btnSiguiente.disabled = !(inputNombre.value.trim() && genero && animeElegido);
}

inputNombre.addEventListener("input", validar);

botonesGenero.forEach((boton) => {
  boton.addEventListener("click", () => {
    genero = boton.dataset.genero;
    botonesGenero.forEach((b) => b.setAttribute("aria-pressed", String(b === boton)));
    validar();
  });
});

// Recordar nombre y género
try {
  const nombreGuardado = sessionStorage.getItem("nombre");
  const generoGuardado = sessionStorage.getItem("genero");

  if (nombreGuardado) inputNombre.value = nombreGuardado;

  if (generoGuardado === "mujer" || generoGuardado === "hombre") {
    genero = generoGuardado;
    botonesGenero.forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.genero === genero));
    });
  }
} catch (e) {}

validar();

const fondo = $("fondo-anime");
let fondoActual = "";

function ponerFondo(url) {
  if (url === fondoActual) return;
  const prueba = new Image();
  prueba.onload = () => {
    fondoActual = url;
    fondo.classList.remove("visible");
    setTimeout(() => {
      if (!animeElegido || fondoActual !== url) return;
      fondo.style.backgroundImage =
        'linear-gradient(rgba(0, 0, 0, .55), rgba(0, 0, 0, .75)), url("' + url + '")';
      fondo.classList.add("visible");
    }, 350);
  };
  prueba.src = url;
}

function deseleccionarAnime() {
  if (!animeElegido) return;
  animeElegido = null;
  lista.querySelectorAll(".tarjeta-anime").forEach((b) => b.setAttribute("aria-pressed", "false"));
  fondo.classList.remove("visible");
  fondoActual = "";
  validar();
}

document.addEventListener("click", (e) => {
  if (e.target.closest("#carrusel, #btn-siguiente, #input-nombre, .opcion-genero")) return;
  deseleccionarAnime();
});

const tarjetas = [];

ANIMES.forEach((anime) => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "tarjeta-anime";
  boton.disabled = !anime.disponible;
  boton.setAttribute("aria-pressed", "false");
  boton.style.setProperty("--c1", anime.colores[0]);
  boton.style.setProperty("--c2", anime.colores[1]);
  boton.style.setProperty("--brillo", anime.brillo || "#fff");

  if (anime.imagen) {
    const img = document.createElement("img");
    img.src = anime.imagen;
    img.alt = "";
    img.addEventListener("error", () => img.remove());
    boton.appendChild(img);
  }

  const nombre = document.createElement("span");
  nombre.className = "nombre-anime";
  nombre.textContent = anime.nombre;
  boton.appendChild(nombre);

  if (!anime.disponible) {
    const aviso = document.createElement("span");
    aviso.className = "aviso";
    aviso.textContent = "Próximamente";
    boton.appendChild(aviso);
  }

  boton.addEventListener("click", () => {
    animeElegido = anime;
    lista.querySelectorAll(".tarjeta-anime").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === boton));
    });
    ponerFondo(anime.fondo);
    boton.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    validar();
  });

  tarjetas.push(boton);

  lista.appendChild(boton);
});

// Flechas: avanzan una tarjeta
function paso() {
  const tarjeta = lista.querySelector(".tarjeta-anime");
  const espacio = parseFloat(getComputedStyle(lista).columnGap) || 0;
  return tarjeta ? tarjeta.offsetWidth + espacio : 200;
}

function moverFlecha(direccion) {
  if (animeElegido) {
    let i = ANIMES.indexOf(animeElegido) + direccion;
    while (i >= 0 && i < ANIMES.length) {
      if (ANIMES[i].disponible) {
        tarjetas[i].click();
        return;
      }
      i += direccion;
    }
  }
  lista.scrollBy({ left: direccion * paso(), behavior: "smooth" });
}

$("flecha-izq").addEventListener("click", () => moverFlecha(-1));
$("flecha-der").addEventListener("click", () => moverFlecha(1));

btnSiguiente.addEventListener("click", () => {
  if (!animeElegido) return;
  sessionStorage.setItem("nombre", inputNombre.value.trim());
  sessionStorage.setItem("genero", genero);
  sessionStorage.setItem("anime", animeElegido.id);
  window.location.href = animeElegido.carpeta + "/index.html";
});
