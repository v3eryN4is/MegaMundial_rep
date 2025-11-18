document.addEventListener("DOMContentLoaded", () => {

  /*PAGINA PRINCIPAL - ANIMACIÓN TARJETAS*/
  const cards = document.querySelectorAll(".card");

  if (cards.length > 0) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.2 });

    cards.forEach(card => observer.observe(card));
  }

  /*PAGINA PRINCIPAL - IR A PAGINA DE CATEGORÍAS*/
  if (cards.length > 0) {
    cards.forEach(card => {
      card.addEventListener("click", () => {
        const anio = card.getAttribute("data-anio");
        window.location.href = `PorMundial.html?anio=${anio}`;
      });
    });
  }

  /*HEADER - MODO CLARO/OSCURO*/
  const themeToggle = document.getElementById("themeToggle");

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
    });
  }

  /*HEADER - MENÚ DE HAMBURGUESA*/
  const menuBtn = document.getElementById("menuBtn");
  const menuOptions = document.getElementById("menuOptions");

  if (menuBtn && menuOptions) {
    menuBtn.addEventListener("click", () => {
      menuOptions.style.display =
        menuOptions.style.display === "block" ? "none" : "block";
    });
  }

  /*HEADER - BUSCADOR DE LA PAGINA PRINCIPAL*/
  const searchBar = document.getElementById("search");

  if (searchBar && cards.length > 0 && window.location.pathname.includes("MegaMundial.html")) {
    searchBar.addEventListener("input", e => {
      const val = e.target.value.toLowerCase();
      cards.forEach(card => {
        card.style.display =
          card.textContent.toLowerCase().includes(val) ? "flex" : "none";
      });
    });
  }

  /*PAGINA PRINCIPAL - CONTADOR*/
  if (window.location.pathname.includes("MegaMundial.html")) {
    const countdown = document.getElementById("countdown");

    if (countdown) {
      const fecha = new Date("June 11, 2026 00:00:00").getTime();

      function actualizarCuentaRegresiva() {
        const diff = fecha - Date.now();

        if (diff <= 0) {
          countdown.textContent = "¡El Mundial ha comenzado!";
          return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / (1000 * 60)) % 60);
        const s = Math.floor((diff / 1000) % 60);

        countdown.textContent = `${d}d : ${h}h : ${m}m : ${s}s`;

        requestAnimationFrame(actualizarCuentaRegresiva);
      }

      actualizarCuentaRegresiva();
    }
  }

  /*PAGINA POR MUNDIAL - DATOS*/
  const mundiales = {
    1930: {
      titulo: "Mundial 1930",
      fondo: "../Imagenes/Mundiales/Mundial1930.jpg",
      bandera: "Imagenes/Banderas/uruguay.jpg",
      sede: "Uruguay",
      resena:
        "Primer Mundial de la historia, disputado con 13 selecciones. Uruguay se coronó campeón en el Estadio Centenario."
    },
    1934: {
      titulo: "Mundial 1934",
      fondo: "../Imagenes/Mundiales/Mundial1934.jpg",
      bandera: "Imagenes/Banderas/italia.jpg",
      sede: "Italia",
      resena:
        "Segundo Mundial, primero con eliminatorias. Italia se coronó campeona bajo el gobierno de Mussolini."
    },
    1938: {
      titulo: "Mundial 1938",
      fondo: "../Imagenes/Mundiales/Mundial1938.jpg",
      bandera: "Imagenes/Banderas/francia.jpg",
      sede: "Francia",
      resena:
        "Último Mundial antes de la Segunda Guerra Mundial. Italia logró su segundo título consecutivo."
    },
    1950: {
      titulo: "Mundial 1950",
      fondo: "../Imagenes/Mundiales/Mundial1950.jpg",
      bandera: "Imagenes/Banderas/brasil.jpg",
      sede: "Brasil",
      resena:
        "Recordado por el 'Maracanazo'. Uruguay sorprendió a Brasil en el Estadio Maracaná y ganó su segundo título."
    },
    1954: {
      titulo: "Mundial 1954",
      fondo: "../Imagenes/Mundiales/Mundial1954.jpg",
      bandera: "Imagenes/Banderas/suiza.jpg",
      sede: "Suiza",
      resena:
        "Alemania Federal venció a la poderosa Hungría en la final conocida como 'El Milagro de Berna'."
    },
    1958: {
      titulo: "Mundial 1958",
      fondo: "../Imagenes/Mundiales/Mundial1958.jpg",
      bandera: "Imagenes/Banderas/suecia.jpg",
      sede: "Suecia",
      resena:
        "Apareció Pelé con solo 17 años. Brasil ganó su primer título mundial."
    },
    1962: {
      titulo: "Mundial 1962",
      fondo: "../Imagenes/Mundiales/Mundial1962.jpg",
      bandera: "Imagenes/Banderas/chile.jpg",
      sede: "Chile",
      resena:
        "Brasil logró su segundo título consecutivo. Mundial muy físico, recordado por la 'Batalla de Santiago'."
    },
    1966: {
      titulo: "Mundial 1966",
      fondo: "../Imagenes/Mundiales/Mundial1966.jpg",
      bandera: "Imagenes/Banderas/inglaterra.jpg",
      sede: "Inglaterra",
      resena:
        "Inglaterra ganó su único mundial. La final quedó marcada por el polémico gol fantasma de Hurst."
    },
    1970: {
      titulo: "Mundial 1970",
      fondo: "../Imagenes/Mundiales/Mundial1970.jpg",
      bandera: "Imagenes/Banderas/mexico.jpg",
      sede: "México",
      resena:
        "Considerado uno de los mejores mundiales. Brasil ganó su tercer título con Pelé. Primer torneo televisado en color."
    },
    1974: {
      titulo: "Mundial 1974",
      fondo: "../Imagenes/Mundiales/Mundial1974.jpg",
      bandera: "Imagenes/Banderas/alemania.jpg",
      sede: "Alemania Federal",
      resena:
        "Alemania Federal venció a la mítica 'Naranja Mecánica' de Cruyff y ganó su segundo título."
    },
    1978: {
      titulo: "Mundial 1978",
      fondo: "../Imagenes/Mundiales/Mundial1978.jpg",
      bandera: "Imagenes/Banderas/argentina.jpg",
      sede: "Argentina",
      resena:
        "Argentina ganó su primer mundial en un torneo envuelto en polémicas durante la dictadura militar."
    },
    1982: {
      titulo: "Mundial 1982",
      fondo: "../Imagenes/Mundiales/Mundial1982.jpg",
      bandera: "Imagenes/Banderas/espana.jpg",
      sede: "España",
      resena:
        "Italia se coronó campeona. Destacó Paolo Rossi como figura del torneo."
    },
    1986: {
      titulo: "Mundial 1986",
      fondo: "../Imagenes/Mundiales/Mundial1986.jpg",
      bandera: "Imagenes/Banderas/mexico.jpg",
      sede: "México",
      resena:
        "Maradona brilló con actuaciones históricas. Argentina ganó su segundo título."
    },
    1990: {
      titulo: "Mundial 1990",
      fondo: "../Imagenes/Mundiales/Mundial1990.jpg",
      bandera: "Imagenes/Banderas/italia.jpg",
      sede: "Italia",
      resena:
        "Alemania Federal venció a Argentina en una final muy disputada. Mundial de pocos goles."
    },
    1994: {
      titulo: "Mundial 1994",
      fondo: "../Imagenes/Mundiales/Mundial1994.jpg",
      bandera: "Imagenes/Banderas/usa.jpg",
      sede: "Estados Unidos",
      resena:
        "Brasil ganó su cuarto título. La final se definió por penales y es recordada por el fallo de Roberto Baggio."
    },
    1998: {
      titulo: "Mundial 1998",
      fondo: "../Imagenes/Mundiales/Mundial1998.jpg",
      bandera: "Imagenes/Banderas/francia.jpg",
      sede: "Francia",
      resena:
        "Francia ganó su primer mundial, con Zidane como figura en la final ante Brasil."
    },
    2002: {
      titulo: "Mundial 2002",
      fondo: "../Imagenes/Mundiales/Mundial2002.png",
      bandera: "Imagenes/Banderas/corea-japon.jpg",
      sede: "Corea del Sur y Japón",
      resena:
        "Primer mundial disputado en dos países. Brasil ganó su quinto título con Ronaldo como goleador."
    },
    2006: {
      titulo: "Mundial 2006",
      fondo: "../Imagenes/Mundiales/Mundial2006.jpg",
      bandera: "Imagenes/Banderas/alemania.jpg",
      sede: "Alemania",
      resena:
        "Italia ganó su cuarto mundial. La final quedará marcada por el cabezazo de Zidane a Materazzi."
    },
    2010: {
      titulo: "Mundial 2010",
      fondo: "../Imagenes/Mundiales/Mundial2010.jpg",
      bandera: "Imagenes/Banderas/sudafrica.jpg",
      sede: "Sudáfrica",
      resena:
        "Primer mundial en África. España ganó su primer título con gol de Iniesta en la final."
    },
    2014: {
      titulo: "Mundial 2014",
      fondo: "../Imagenes/Mundiales/Mundial2014.jpg",
      bandera: "Imagenes/Banderas/brasil.jpg",
      sede: "Brasil",
      resena:
        "Alemania ganó su cuarto título. Recordado por el 7-1 frente a Brasil en semifinales."
    },
    2018: {
      titulo: "Mundial 2018",
      fondo: "../Imagenes/Mundiales/Mundial2018.jpg",
      bandera: "Imagenes/Banderas/rusia.jpg",
      sede: "Rusia",
      resena:
        "Francia se coronó campeona. Fue el primer mundial donde se utilizó el VAR."
    },
    2022: {
      titulo: "Mundial 2022",
      fondo: "../Imagenes/Mundiales/Mundial2022.jpg",
      bandera: "Imagenes/Banderas/qatar.jpg",
      sede: "Catar",
      resena:
        "Argentina ganó su tercer título en una final épica ante Francia, con Messi como figura."
    }
  };

  /*PAGINA POR MUNDIAL - CARGA DE INFORMACIÓN*/
  if (window.location.pathname.includes("PorMundial.html")) {
    const tituloEl = document.getElementById("tituloMundial");
    const banderaEl = document.getElementById("bandera");
    const bannerEl = document.getElementById("banner");

    if (tituloEl && banderaEl && bannerEl) {
      const params = new URLSearchParams(window.location.search);
      const anio = params.get("anio");
      const data = mundiales[anio];

      if (!data) {
        tituloEl.textContent = "Mundial no encontrado";
      } else {
        tituloEl.textContent = data.titulo;
        banderaEl.src = data.bandera;
        bannerEl.style.backgroundImage = `url('${data.fondo}')`;
      }
    }
  }

  /*PAGINA POR MUNDIAL - BUSCADOR DE CATEGORÍAS*/
  if (window.location.pathname.includes("PorMundial.html") && searchBar) {
    const categorias = document.querySelectorAll(".section");

    searchBar.addEventListener("input", e => {
      const val = e.target.value.toLowerCase();

      categorias.forEach(sec => {
        sec.style.display =
          sec.textContent.toLowerCase().includes(val) ? "block" : "none";
      });
    });
  }

});

/´PAGINA POR MUNDIAL - FUNCION GLOBAL PARA REDIRIGIR*/
function irACategoria(cat) {
  const params = new URLSearchParams(window.location.search);
  const anio = params.get("anio");

  window.location.href = `publicaciones.html?categoria=${cat}&anio=${anio}`;
}
