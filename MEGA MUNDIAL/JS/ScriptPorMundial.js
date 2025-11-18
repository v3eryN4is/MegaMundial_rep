document.addEventListener("DOMContentLoaded", () => {
	if (!window.location.pathname.includes("PorMundial.html")) return;
	const tituloEl = document.getElementById("tituloMundial");
	const banderaEl = document.getElementById("bandera");
	const bannerEl = document.getElementById("banner");
	const searchBar = document.getElementById("search");
	
	/* CARGAR INFO DEL MUNDIAL */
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
	
	/* BUSCADOR DE CATEGORÍAS */
	if (searchBar) {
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

/* FUNCIÓN GLOBAL */
function irACategoria(cat) {
	const params = new URLSearchParams(window.location.search);
	const anio = params.get("anio");
	window.location.href = `HacerPublicacion.html?categoria=${cat}&anio=${anio}`;
}
