document.addEventListener("DOMContentLoaded", () => {
	if (!window.location.pathname.includes("MegaMundial.html")) return;
	const cards = document.querySelectorAll(".card");
	const searchBar = document.getElementById("search");

	/* ANIMACIÓN DE LAS TARJETAS */
	if (cards.length > 0) {
		const observer = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) entry.target.classList.add("visible");
		});
		}, { threshold: 0.2 });
		cards.forEach(card => observer.observe(card));
	}
	
	/*DIRIGE A LA PAGINA POR MUNDIAL*/
	cards.forEach(card => {
		card.addEventListener("click", () => {
		const anio = card.getAttribute("data-anio");
		window.location.href = `PorMundial.html?anio=${anio}`;
		});
	});

	/* BUSCADOR POR AÑO DE MUNDIAL*/
	if (searchBar) {
		searchBar.addEventListener("input", e => {
		const val = e.target.value.toLowerCase();
		cards.forEach(card => {
			card.style.display =
			card.textContent.toLowerCase().includes(val) ? "flex" : "none";
		});
		});
	}

	/* CONTADOR HASTA EL DIA DEL MUDNIAL 2026*/
	const countdown = document.getElementById("countdown");
	if (countdown) {
		const fecha = new Date("June 11, 2026 00:00:00").getTime();
		function actualizar() {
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
		requestAnimationFrame(actualizar);
		}
		actualizar();
	}

});
