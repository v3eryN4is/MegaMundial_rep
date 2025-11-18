document.addEventListener('DOMContentLoaded', () => {

    
    // 1. Manejo del Dropdown (Alternar visibilidad)
    const addInterestButtons = document.querySelectorAll('.add-interest-btn');
    const dropdownLists = document.querySelectorAll('.dropdown-list');

    // Asigna el evento de clic a todos los botones "+ Agregar..."
    addInterestButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation(); // Previene que el clic cierre inmediatamente el dropdown
            
            const group = e.target.dataset.group;
            const dropdown = document.querySelector(`.dropdown-list[data-group="${group}"]`);

            // Oculta todos los demás dropdowns
            dropdownLists.forEach(list => {
                if (list !== dropdown) {
                    list.classList.remove('active');
                }
            });

            // Alterna el dropdown actual (lo muestra o lo oculta)
            dropdown.classList.toggle('active');
        });
    });

    // Ocultar el dropdown al hacer clic fuera de él
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-container')) {
            dropdownLists.forEach(list => list.classList.remove('active'));
        }
    });

    // 2. Manejo de la Adición de Elementos (Seguir)
    dropdownLists.forEach(list => {
        list.addEventListener('click', (e) => {
            if (e.target.tagName === 'LI') {
                const itemText = e.target.textContent;
                const groupId = e.target.parentNode.dataset.group;
                const followedContainer = document.getElementById(`followed-${groupId}`);

                // 2a. Crea el nuevo elemento a seguir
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


    // 2. Manejo del Botón de Perfil en el Header
    const perfilButton = document.getElementById('perfil');

    if (perfilButton) {
        perfilButton.addEventListener('click', () => {
            // Redirigir al usuario a la página de perfil (simulación de navegación)
            console.log('Navegando a la página de perfil...');
            // window.location.href = 'perfil.html'; // Descomentar para navegación real
        });
    }

    // 3. Manejo de otros botones de navegación (Ejemplo: Logo)
    const logoButton = document.querySelector('.text-logo');
    if (logoButton) {
        logoButton.addEventListener('click', () => {
            console.log('Navegando a la página de inicio...');
            // window.location.href = 'index.html'; // Descomentar para navegación real
        });
    }

    // 4. Manejo de la Lógica "Seguir" en Sugerencias (follow-btn)
    const followButtons = document.querySelectorAll('.follow-btn');

    followButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (button.textContent.trim() === '+ Seguir') {
                button.textContent = 'Siguiendo';
                button.classList.add('following');
                console.log('Sugerencia seguida: ' + button.parentNode.querySelector('.suggestion-name').textContent);
            } else {
                button.textContent = '+ Seguir';
                button.classList.remove('following');
                console.log('Sugerencia dejada de seguir');
            }
            // Aquí iría la llamada al API para actualizar el estado en el servidor.
        });
    });

});
