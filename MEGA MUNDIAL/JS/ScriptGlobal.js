document.addEventListener("DOMContentLoaded", () => {
	/* HEADER – MODO CLARO/OSCURO */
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
	
	/* HEADER – MENÚ HAMBURGUESA */
	const menuBtn = document.getElementById("menuBtn");
	const menuOptions = document.getElementById("menuOptions");
	
	if (menuBtn && menuOptions) {
		menuBtn.addEventListener("click", () => {
		menuOptions.style.display =
			menuOptions.style.display === "block" ? "none" : "block";
		});
	}
});
