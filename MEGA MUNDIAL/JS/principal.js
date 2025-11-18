document.addEventListener('DOMContentLoaded', function() {
    if (!localStorage.getItem('usuarios')) {
        const adminDefault = {
            email: "admin@mega.com",
            password: "123456",
            nombre: "Admin Mega",
            firstName: "Admin",
            lastName: "Mega",
            esAdmin: true,
            rol: "Admin",
            fechaRegistro: new Date().toISOString(),
            cuentaCompletada: true,
            foto: "",
        };
        localStorage.setItem('usuarios', JSON.stringify([adminDefault]));
    }

    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');
    const photoUpload = document.getElementById('photoUpload');
    const photoInput = document.getElementById('photo');
    const facebookBtn = document.getElementById('facebookBtn');
    const googleBtn = document.getElementById('googleBtn');
    const appleBtn = document.getElementById('appleBtn');
    photoUpload.addEventListener('click', function() {
        photoInput.click();
    });
    photoInput.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            photoUpload.innerHTML = `<i class="fas fa-check-circle" style="color: #4CAF50;"></i><p>${fileName}</p>`;
            clearFieldError('photo');
        }
    });

    const birthDateInput = document.getElementById('birthDate');

    birthDateInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) value = value.substring(0, 2) + '/' + value.substring(2);
        if (value.length >= 5) value = value.substring(0, 5) + '/' + value.substring(5, 9);
        e.target.value = value;
    });
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        if (input.type !== 'file') {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            input.addEventListener('input', function() {
                clearFieldError(this.id);
            });
        }
    });
    facebookBtn.addEventListener('click', function() {
        socialRegister('Facebook');
    });
    googleBtn.addEventListener('click', function() {
        socialRegister('Google');
    });
    appleBtn.addEventListener('click', function() {
        socialRegister('Apple');
    });
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            submitForm();
        }
    });
    function validateForm() {
        let isValid = true;
        if (!validateEmail()) isValid = false;
        if (!validatePassword()) isValid = false;
        if (!validateName('firstName')) isValid = false;
        if (!validateName('lastName')) isValid = false;
        if (!validateBirthDate()) isValid = false;
        if (!validateSelect('gender')) isValid = false;
        if (!validateSelect('birthCountry')) isValid = false;
        if (!validateSelect('nationality')) isValid = false;
        if (!validatePhoto()) isValid = false;
        return isValid;
    }

    function validateField(field) {
        const validators = {
            email: validateEmail,
            password: validatePassword,
            firstName: () => validateName('firstName'),
            lastName: () => validateName('lastName'),
            birthDate: validateBirthDate,
            gender: () => validateSelect('gender'),
            birthCountry: () => validateSelect('birthCountry'),
            nationality: () => validateSelect('nationality'),
            photo: validatePhoto
        };
        if (validators[field.id]) validators[field.id]();
    }

    function validateEmail() {
        const email = document.getElementById('email');
        const errorElement = document.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showError(email, errorElement, 'El email es requerido');
            return false;
        }
        if (!emailRegex.test(email.value.trim())) {
            showError(email, errorElement, 'Por favor ingresa un email válido');
            return false;
        }
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        if (usuarios.some(u => u.email === email.value.trim())) {
            showError(email, errorElement, 'Este correo ya está registrado');
            return false;
        }
        showSuccess(email, errorElement);
        return true;
    }
    function validatePassword() {
        const password = document.getElementById('password');
        const errorElement = document.getElementById('passwordError');
        if (!password.value) {
            showError(password, errorElement, 'La contraseña es requerida');
            return false;
        }
        if (password.value.length < 6) {
            showError(password, errorElement, 'La contraseña debe tener al menos 6 caracteres');
            return false;
        }
        if (!/(?=.*[a-z])(?=.*[A-Z])/.test(password.value)) {
            showError(password, errorElement, 'Debe contener al menos una mayúscula y una minúscula');
            return false;
        }
        showSuccess(password, errorElement);
        return true;
    }

    function validateName(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        const value = field.value.trim();
        if (!value) {
            showError(field, errorElement, 'Este campo es requerido');
            return false;
        }
        if (value.length < 2) {
            showError(field, errorElement, 'Debe tener al menos 2 caracteres');
            return false;
        }
        if (!/^[a-zA-ZáéíóúñÑ\s]+$/.test(value)) {
            showError(field, errorElement, 'Solo puede contener letras y espacios');
            return false;
        }
        showSuccess(field, errorElement);
        return true;
    }

    function validateBirthDate() {
        const birthDate = document.getElementById('birthDate');
        const errorElement = document.getElementById('birthDateError');
        const value = birthDate.value.trim();
        if (!value) {
            showError(birthDate, errorElement, 'La fecha de nacimiento es requerida');
            return false;
        }
        const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
        if (!dateRegex.test(value)) {
            showError(birthDate, errorElement, 'Formato inválido. Use DD/MM/AAAA');
            return false;
        }
        const parts = value.split('/');
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);
        const date = new Date(year, month - 1, day);
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
            showError(birthDate, errorElement, 'Fecha inválida');
            return false;
        }
        const today = new Date();
        const minDate = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
        if (date > minDate) {
            showError(birthDate, errorElement, 'Debes tener al menos 13 años');
            return false;
        }
        showSuccess(birthDate, errorElement);
        return true;
    }
    function validateSelect(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        if (!field.value) {
            showError(field, errorElement, 'Este campo es requerido');
            return false;
        }
        showSuccess(field, errorElement);
        return true;
    }

    function validatePhoto() {
        const errorElement = document.getElementById('photoError');
        if (!photoInput.files || photoInput.files.length === 0) {
            showError(photoUpload, errorElement, 'La foto es requerida');
            return false;
        }
        const file = photoInput.files[0];
        const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
        const maxSize = 5 * 1024 * 1024;
        if (!validTypes.includes(file.type)) {
            showError(photoUpload, errorElement, 'Formato no válido. Use JPG, PNG o GIF');
            return false;
        }
        if (file.size > maxSize) {
            showError(photoUpload, errorElement, 'La imagen es demasiado grande (máx. 5MB)');
            return false;
        }
        showSuccess(photoUpload, errorElement);
        return true;
    }
	
    function showError(field, errorElement, message) {
        field.classList.add('error');
        field.classList.remove('success');
        errorElement.textContent = message;
    }
	
    function showSuccess(field, errorElement) {
        field.classList.remove('error');
        field.classList.add('success');
        errorElement.textContent = '';
    }
	
    function clearFieldError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(fieldId + 'Error');
        if (field && errorElement) {
            field.classList.remove('error');
            errorElement.textContent = '';
        }
    }
	
    function socialRegister(provider) {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            const usuarioSocial = {
                email: `usuario_${provider.toLowerCase()}@ejemplo.com`,
                password: null,
                nombre: `Usuario ${provider}`,
                firstName: 'Usuario',
                lastName: provider,
                provider,
                fechaRegistro: new Date().toISOString(),
                esAdmin: false,
                rol: 'Usuario',
                cuentaCompletada: true,
                socialLogin: true,
                foto: ""
            };
            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
            usuarios.push(usuarioSocial);
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
            localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioSocial));
            showSuccessMessage(`¡Cuenta creada con ${provider}!`);
            setTimeout(() => window.location.href = 'perfil.html', 2000);
        }, 1500);
    }

    async function submitForm() {
        setLoading(true);
        try {
            await simulateApiCall();
            const fotoBase64 = await fileToBase64(photoInput.files[0]);
            const usuario = {
                email: document.getElementById('email').value,
                password: document.getElementById('password').value,
                nombre: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
                firstName: document.getElementById('firstName').value,
                lastName: document.getElementById('lastName').value,
                fechaNacimiento: document.getElementById('birthDate').value,
                genero: document.getElementById('gender').value,
                paisNacimiento: document.getElementById('birthCountry').value,
                nacionalidad: document.getElementById('nationality').value,
                fechaRegistro: new Date().toISOString(),
                esAdmin: false,
                rol: 'Usuario',
                cuentaCompletada: true,
                foto: fotoBase64
            };
            localStorage.setItem('avatarUsuario', usuario.foto);
            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
            usuarios.push(usuario);
            localStorage.setItem('usuarios', JSON.stringify(usuarios));
            localStorage.setItem('usuarioLogueado', JSON.stringify(usuario));
            const interesesIniciales = {
                equipos: [],
                competiciones: [],
                jugadores: []
            };
            localStorage.setItem('interesesUsuario', JSON.stringify(interesesIniciales));
            showSuccessMessage('¡Cuenta creada exitosamente! Redirigiendo...');
            setTimeout(() => window.location.href = 'perfil.html', 2000);
        } catch (error) {
            showApiError();
        } finally {
            setLoading(false);
        }
    }
	
    function fileToBase64(file) {
        return new Promise(resolve => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
        });
    }

    function simulateApiCall() {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.1) resolve(true);
                else reject(new Error());
            }, 2000);
        });
    }

    function setLoading(loading) {
        if (loading) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    }

    function showSuccessMessage(message) {
        successMessage.textContent = message;
        successMessage.classList.add('show');
    }

    function showApiError() {
        const errorElement = document.getElementById('emailError');
        errorElement.textContent = 'Error al crear la cuenta. Intenta nuevamente.';
    }

});
