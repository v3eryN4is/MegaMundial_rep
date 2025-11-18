
const categoriasBase = [
    { id: "equipos", nombre: "Equipos" },
    { id: "entrevistas", nombre: "Entrevistas" },
    { id: "partidos", nombre: "Partidos" },
    { id: "polemicas", nombre: "Polémicas" },
    { id: "asistentes", nombre: "Asistentes" },
    { id: "incidentes", nombre: "Incidentes" },
    { id: "noticias", nombre: "Noticias" },
    { id: "goles", nombre: "Golazos y Jugadas" }
];

const publicaciones = [
    {
        categoria: "noticias",
        usuario: "Bisontes Femenil",
        texto: "¡¡Bisontes Femenil gana los intraescolares 2025!!",
        imagen: "../Imagenes/Publicaciones/BisontesFoto.jpg",
        comentarios: [
            { user: "Dereck", msg: "Felicidades" },
            { user: "Mia Kelly", msg: "q cracks" },
            { user: "Emma Watson", msg: "Buen juego" }
        ]
    }
];

function renderCategorias() {
    const cont = document.getElementById("categorias");
    cont.innerHTML = "";

    categoriasBase.forEach(cat => {
        const div = document.createElement("div");
        div.classList.add("categoria-item");
        div.textContent = cat.nombre;
        div.dataset.id = cat.id;

        div.addEventListener("click", () => {
            document.querySelectorAll('.categoria-item').forEach(el => el.classList.remove('activa'));
            div.classList.add('activa');
            renderPublicaciones(cat.id);
        });

        cont.appendChild(div);
    });
}

function renderPublicaciones(categoria) {
    const sec = document.getElementById("publicaciones");
    sec.innerHTML = "";

    publicaciones.filter(p => p.categoria === categoria).forEach(p => {
        const card = document.createElement("div");
        card.classList.add("post-card");

        card.innerHTML = `
            <div class="post-user">${p.usuario}</div>
            <p>${p.texto}</p>
            <img src="${p.imagen}" class="post-img" />

            <div class="comentarios">
                ${p.comentarios.map(c => `
                    <div class="comentario">
                        <strong>${c.user}</strong>
                        <span>${c.msg}</span>
                    </div>
                `).join("")}
            </div>
        `;

        sec.appendChild(card);
    });
}
renderCategorias();
renderPublicaciones("goles");