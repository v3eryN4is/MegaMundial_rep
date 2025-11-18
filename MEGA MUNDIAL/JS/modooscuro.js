// =============================================
// SISTEMA DE MODO OSCURO
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el modo oscuro
    inicializarModoOscuro();
});

function inicializarModoOscuro() {
    const toggleSwitch = document.querySelector('tgswitch');
    
    // Crear el switch si no existe
    if (!toggleSwitch) {
        crearToggleSwitch();
    } else {
        configurarToggleSwitchExistente();
    }
    
    // Aplicar el modo guardado al cargar la página
    aplicarModoGuardado();
}

function crearToggleSwitch() {
    const hbuttons = document.querySelector('hbuttons');
    if (!hbuttons) return;
    
    // Crear el switch con mejor estilo
    const switchContainer = document.createElement('div');
    switchContainer.className = 'theme-switch-wrapper';
    switchContainer.innerHTML = `
        <label class="theme-switch" for="checkbox">
            <input type="checkbox" id="checkbox" />
            <div class="slider round"></div>
        </label>
        <span class="theme-label">Modo Oscuro</span>
    `;
    
    // Insertar al inicio de hbuttons
    hbuttons.insertBefore(switchContainer, hbuttons.firstChild);
    
    // Configurar event listener
    const checkbox = switchContainer.querySelector('#checkbox');
    checkbox.addEventListener('change', function() {
        toggleModoOscuro(this.checked);
    });
    
    // Establecer estado inicial
    const modoOscuroGuardado = localStorage.getItem('modoOscuro') === 'true';
    checkbox.checked = modoOscuroGuardado;
}

function configurarToggleSwitchExistente() {
    const tgswitch = document.querySelector('tgswitch');
    if (!tgswitch) return;
    
    // Convertir el tgswitch existente en un toggle funcional
    tgswitch.innerHTML = '';
    tgswitch.className = 'theme-switch-wrapper';
    tgswitch.innerHTML = `
        <label class="theme-switch" for="checkbox">
            <input type="checkbox" id="checkbox" />
            <div class="slider round"></div>
        </label>
        <span class="theme-label">Modo Oscuro</span>
    `;
    
    // Configurar event listener
    const checkbox = tgswitch.querySelector('#checkbox');
    checkbox.addEventListener('change', function() {
        toggleModoOscuro(this.checked);
    });
    
    // Establecer estado inicial
    const modoOscuroGuardado = localStorage.getItem('modoOscuro') === 'true';
    checkbox.checked = modoOscuroGuardado;
}

function toggleModoOscuro(isDark) {
    if (isDark) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('modoOscuro', 'true');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('modoOscuro', 'false');
    }
}

function aplicarModoGuardado() {
    const modoOscuro = localStorage.getItem('modoOscuro') === 'true';
    const checkbox = document.querySelector('#checkbox');
    
    if (checkbox) {
        checkbox.checked = modoOscuro;
    }
    
    if (modoOscuro) {
        document.body.classList.add('dark-mode');
    }
}

// Función global para cambiar modo desde otros lugares
window.cambiarModoOscuro = function(activar) {
    toggleModoOscuro(activar);
    const checkbox = document.querySelector('#checkbox');
    if (checkbox) {
        checkbox.checked = activar;
    }
};