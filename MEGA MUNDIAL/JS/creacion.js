document.addEventListener('DOMContentLoaded', () => {
    const categoryInput = document.getElementById('category-name');
    const acceptCategoryBtn = document.getElementById('accept-category');

    acceptCategoryBtn.addEventListener('click', () => {
        const name = categoryInput.value.trim();
        if (!name) {
            alert('Por favor, ingrese el nombre de la categoría.');
            return;
        }

        let listas = JSON.parse(localStorage.getItem("listas")) || { categorias: [], mundiales: [] };

        if (!listas.categorias.includes(name)) {
            listas.categorias.push(name);
            localStorage.setItem("listas", JSON.stringify(listas));
            alert(`Categoría "${name}" creada correctamente.`);
            categoryInput.value = '';
        } else {
            alert(`La categoría "${name}" ya existe.`);
        }
    });

    const createMundialBtn = document.getElementById('create-mundial');
    const cancelMundialBtn = document.getElementById('cancel-mundial');

    const resetMundialForm = () => {
        document.getElementById('mundial-year').value = '';
        document.getElementById('mundial-review').value = '';
        document.getElementById('mundial-sede').value = '';
        document.getElementById('mundial-image').value = '';
        const uploadArea = document.querySelector('.file-upload-area');
        uploadArea.style.borderColor = '#b3e6b3';
        uploadArea.querySelector('p').innerHTML = 'Arrastre o cargue desde su dispositivo <br> un archivo PNG o JPG';
    }

    createMundialBtn.addEventListener('click', async () => {
        const year = document.getElementById('mundial-year').value.trim();
        const review = document.getElementById('mundial-review').value.trim();
        const sede = document.getElementById('mundial-sede').value.trim();
        const imageFile = document.getElementById('mundial-image').files[0];

        if (!year || !review || !sede || !imageFile) {
            alert('Por favor, complete todos los campos y cargue una imagen para el Mundial.');
            return;
        }

        const convertirArchivoBase64 = (archivo) => {
            return new Promise((resolve, reject) => {
                const lector = new FileReader();
                lector.readAsDataURL(archivo);
                lector.onload = () => resolve(lector.result);
                lector.onerror = (error) => reject(error);
            });
        }

        const base64Image = await convertirArchivoBase64(imageFile);
        let mundiales = JSON.parse(localStorage.getItem("mundiales")) || {};
        if (mundiales[year]) {
            alert(`Ya existe un Mundial para el año ${year}.`);
            return;
        }

        mundiales[year] = {
            titulo: `Mundial ${year}`,
            sede,
            resena: review,
            fondo: base64Image,
            bandera: ""
        };

        localStorage.setItem("mundiales", JSON.stringify(mundiales));
        let listas = JSON.parse(localStorage.getItem("listas")) || { categorias: [], mundiales: [] };
        listas.mundiales.push(year);
        localStorage.setItem("listas", JSON.stringify(listas));

        alert(`Mundial ${year} creado correctamente.`);
        resetMundialForm();
    });

    cancelMundialBtn.addEventListener('click', () => {
        if (confirm("¿Desea cancelar la creación del Mundial? Se perderán los datos.")) {
            resetMundialForm();
        }
    });

    const fileInput = document.getElementById('mundial-image');
    const uploadArea = document.querySelector('.file-upload-area');

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            uploadArea.style.borderColor = '#2ecc71';
            uploadArea.querySelector('p').innerHTML = `Archivo seleccionado: <strong>${fileInput.files[0].name}</strong>`;
        } else {
            uploadArea.style.borderColor = '#b3e6b3';
            uploadArea.querySelector('p').innerHTML = 'Arrastre o cargue desde su dispositivo <br> un archivo PNG o JPG';
        }
    });

    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#d9f7d9';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.backgroundColor = '#f0fff0';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#f0fff0';
        if (e.dataTransfer.files.length > 0) {
            fileInput.files = e.dataTransfer.files;
            uploadArea.style.borderColor = '#2ecc71';
            uploadArea.querySelector('p').innerHTML = `Archivo seleccionado: <strong>${fileInput.files[0].name}</strong>`;
        }
    });

});
