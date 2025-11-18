const publicarForm = document.getElementById("publicarForm");
const fileInput = document.getElementById("media");
const uploadArea = document.getElementById("uploadArea");
const categoriaSelect = document.getElementById("categoria");
const mundialSelect = document.getElementById("mundial");

function cargarCombos() {
    const listas = JSON.parse(localStorage.getItem("listas")) || { categorias: [], mundiales: [] };
    categoriaSelect.innerHTML = "";
    mundialSelect.innerHTML = "";
    const placeholderCat = document.createElement("option");
    placeholderCat.value = "";
    placeholderCat.textContent = "Selecciona una categoría";
    placeholderCat.disabled = true;
    placeholderCat.selected = true;
    categoriaSelect.appendChild(placeholderCat);
    const placeholderMun = document.createElement("option");
    placeholderMun.value = "";
    placeholderMun.textContent = "Selecciona un mundial";
    placeholderMun.disabled = true;
    placeholderMun.selected = true;
    mundialSelect.appendChild(placeholderMun);
    listas.categorias.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat.toLowerCase();
        option.textContent = cat;
        categoriaSelect.appendChild(option);
    });

    listas.mundiales.forEach(año => {
        const option = document.createElement("option");
        option.value = año;
        option.textContent = año;
        mundialSelect.appendChild(option);
    });
}

function convertirArchivoBase64(archivo) {
    return new Promise((resolve, reject) => {
        const lector = new FileReader();
        lector.readAsDataURL(archivo);
        lector.onload = () => resolve(lector.result);
        lector.onerror = error => reject(error);
    });
}

publicarForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const sesion = JSON.parse(localStorage.getItem("sesion"));
    if (!sesion) {
        alert("Debes iniciar sesión para publicar.");
        return;
    }
    const categoria = categoriaSelect.value;
    const mundial = mundialSelect.value;
    const descripcion = document.getElementById("descripcion").value;
    const archivo = fileInput.files[0];
    if (!categoria || !mundial) {
        alert("Debes seleccionar categoría y mundial.");
        return;
    }
    if (!archivo) {
        alert("Debes subir una imagen o un video.");
        return;
    }
    const base64Media = await convertirArchivoBase64(archivo);
    let pendientes = JSON.parse(localStorage.getItem("pendientes")) || [];
    pendientes.push({
        id: Date.now(),
        autor: sesion.user,
        categoria,
        mundial,
        descripcion,
        mediaNombre: archivo.name,
        mediaTipo: archivo.type,
        mediaContenido: base64Media,
        revisada: false,
        fecha: new Date().toISOString()
    });

    localStorage.setItem("pendientes", JSON.stringify(pendientes));
    alert("Tu publicación ha sido enviada para revisión.");

    publicarForm.reset();
    uploadArea.style.borderColor = "#1a237e";
    uploadArea.querySelector("p").innerHTML =
        'Arrastra aquí tu archivo o haz clic para seleccionar';
});

uploadArea.addEventListener("click", () => fileInput.click());

fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
        uploadArea.style.borderColor = '#2ecc71';
        uploadArea.querySelector('p').innerHTML =
            `Archivo seleccionado: <strong>${fileInput.files[0].name}</strong>`;
    } else {
        uploadArea.style.borderColor = '#1a237e';
        uploadArea.querySelector('p').innerHTML =
            'Arrastra aquí tu archivo o haz clic para seleccionar';
    }
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add("hover");
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove("hover");
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove("hover");

    if (e.dataTransfer.files.length > 0) {
        fileInput.files = e.dataTransfer.files;

        uploadArea.style.borderColor = '#2ecc71';
        uploadArea.querySelector('p').innerHTML =
            `Archivo seleccionado: <strong>${fileInput.files[0].name}</strong>`;
    }
});

cargarCombos();
