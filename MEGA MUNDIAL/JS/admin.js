document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DE PERFIL: DROPDOWN Y SEGUIMIENTO DE INTERESES ---
    
    const addInterestButtons = document.querySelectorAll('.add-interest-btn');
    const dropdownLists = document.querySelectorAll('.dropdown-list');

    // 1. Manejo del Dropdown (Alternar visibilidad)
    addInterestButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); 
            const group = e.target.dataset.group;
            const dropdown = document.querySelector(`.dropdown-list[data-group="${group}"]`);

            // Oculta todos los demás dropdowns
            dropdownLists.forEach(list => {
                if (list !== dropdown) {
                    list.classList.remove('active');
                }
            });

            // Alterna el dropdown actual
            dropdown.classList.toggle('active');
        });
    });

    // Ocultar el dropdown al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-container')) {
            dropdownLists.forEach(list => list.classList.remove('active'));
        }
    });


    // 2. Manejo de la Adición de Elementos (Seguir y agregar tarjeta)
    dropdownLists.forEach(list => {
        list.addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                const itemText = e.target.textContent;
                const groupId = e.target.parentNode.dataset.group;
                const followedContainer = document.getElementById(`followed-${groupId}`);

                // 2a. Crea el nuevo elemento a seguir (la tarjeta verde)
                const newItem = document.createElement('span');
                newItem.className = 'followed-item';
                newItem.textContent = itemText;
                newItem.dataset.id = e.target.dataset.id;
                
                // 2b. Verifica si ya existe para evitar duplicados
                const existingItem = followedContainer.querySelector(`[data-id="${newItem.dataset.id}"]`);
                if (!existingItem) {
                    followedContainer.appendChild(newItem);
                    console.log(`Elemento agregado: ${itemText} al grupo ${groupId}`);

                    // Oculta el elemento de la lista desplegable después de seguirlo
                    e.target.style.display = 'none'; 
                }
                
                // 2c. Oculta el dropdown
                list.classList.remove('active');
            }
        });
    });

    
    // --- LÓGICA DE PERFIL: ELIMINAR PUBLICACIÓN PROPIA ---
    const deleteButtonsProfile = document.querySelectorAll('.delete-post-btn');

    deleteButtonsProfile.forEach(button => {
        button.addEventListener('click', (e) => {
            const postCard = e.target.closest('.post-card'); 
            
            if (postCard) {
                const confirmation = confirm("¿Estás seguro de que quieres eliminar esta publicación?");
                
                if (confirmation) {
                    postCard.remove(); 
                    console.log("Publicación propia eliminada.");
                }
            }
        });
    });


    // --- LÓGICA DE ADMINISTRADOR: MODERACIÓN Y CREACIÓN ---
    
    // 3. Manejo de la Moderación (Aceptar/Eliminar)
    const acceptButtons = document.querySelectorAll('.accept-btn');
    const deleteButtonsAdmin = document.querySelectorAll('.delete-btn');

    const handleModeration = (button, action) => {
        const postCard = button.closest('.moderation-card');
        const postId = postCard ? postCard.dataset.postId : 'N/A';
        const userName = postCard ? postCard.querySelector('.post-username').textContent : 'Desconocido';

        const confirmation = confirm(`¿Estás seguro de ${action} la publicación de ${userName} (ID: ${postId})?`);

        if (confirmation && postCard) {
            console.log(`Acción: ${action} realizada en el Post ID: ${postId} (de ${userName})`);
            postCard.remove(); 
        }
    };

    acceptButtons.forEach(button => {
        button.addEventListener('click', () => {
            handleModeration(button, 'ACEPTAR');
        });
    });

    deleteButtonsAdmin.forEach(button => {
        button.addEventListener('click', () => {
            handleModeration(button, 'ELIMINAR');
        });
    });
    
    // 4. Manejo del Botón Crear Categoría/Mundial
    const createCategoryBtn = document.querySelector('.create-category-btn');

    if (createCategoryBtn) {
        createCategoryBtn.addEventListener('click', () => {
            const categoryName = prompt("Introduce el nombre de la nueva Categoría/Mundial:");
            
            if (categoryName) {
                console.log(`Petición para crear nueva categoría/mundial: ${categoryName}`);
                alert(`Solicitud de creación enviada para: ${categoryName}`);
                // Aquí se integraría la llamada a la API
            } else {
                console.log("Creación de categoría cancelada.");
            }
        });
    }
    
    // --- LÓGICA DE NAVEGACIÓN (General) ---
    // (Mantenemos esta lógica si existe en tu proyecto)
    const perfilButton = document.getElementById('perfil');
    if (perfilButton) {
        perfilButton.addEventListener('click', () => {
            console.log('Navegando a la página de perfil...');
        });
    }

    const logoButton = document.querySelector('.text-logo');
    if (logoButton) {
        logoButton.addEventListener('click', () => {
            console.log('Navegando a la página de inicio...');
        });
    }
});