document.addEventListener('DOMContentLoaded', function() {
function inicializarUsuariosDefault() {
    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    if (usuarios.length === 0) {
        usuarios = [
            {
                id: 1,
                nombre: "Super Admin",
                email: "admin@megamundial.com",
                password: "Admin123",
                foto: "",
                rol: "admin",
                fechaRegistro: new Date().toISOString()
            },
            {
                id: 2,
                nombre: "María González",
                email: "maria@gmail.com",
                password: "Maria123",
                foto: "../Imagenes/Otros/Messi.jpg",
                rol: "usuario",
                fechaRegistro: new Date().toISOString()
            },
            {
                id: 3,
                nombre: "Usuario Ejemplo",
                email: "usuario@ejemplo.com",
                password: "Password123",
                foto: "",
                rol: "usuario",
                fechaRegistro: new Date().toISOString()
            }
        ];

        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        console.log("Usuarios iniciales creados en localStorage ✔");
    } else {
        console.log("Usuarios ya existían en localStorage ✔");
    }
}

inicializarUsuariosDefault();
    const form = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const successMessage = document.getElementById('successMessage');
    const facebookBtn = document.getElementById('facebookBtn');
    const googleBtn = document.getElementById('googleBtn');
    const appleBtn = document.getElementById('appleBtn');
    const inputs = form.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        input.addEventListener('input', function() {
            clearFieldError(this.id);
        });
    });
    facebookBtn.addEventListener('click', function() {
        socialLogin('Facebook');
    });
    googleBtn.addEventListener('click', function() {
        socialLogin('Google');
    });
    appleBtn.addEventListener('click', function() {
        socialLogin('Apple');
    });
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            submitLogin();
        }
    });
    function validateForm() {
        let isValid = true;
        if (!validateEmail()) isValid = false;
        if (!validatePassword()) isValid = false;
        return isValid;
    }
    
    function validateField(field) {
        const validators = {
            loginEmail: validateEmail,
            loginPassword: validatePassword
        };
        if (validators[field.id]) {
            validators[field.id]();
        }
    }
    
    function validateEmail() {
        const email = document.getElementById('loginEmail');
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
        showSuccess(email, errorElement);
        return true;
    }
    function validatePassword() {
        const password = document.getElementById('loginPassword');
        const errorElement = document.getElementById('passwordError');
        if (!password.value) {
            showError(password, errorElement, 'La contraseña es requerida');
            return false;
        }
        if (password.value.length < 6) {
            showError(password, errorElement, 'La contraseña debe tener al menos 6 caracteres');
            return false;
        }
        showSuccess(password, errorElement);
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
        const errorElement = document.getElementById(fieldId.replace('login', '').toLowerCase() + 'Error');
        if (field && errorElement) {
            field.classList.remove('error');
            errorElement.textContent = '';
        }
    }
    function socialLogin(provider) {
        setLoading(true);
        
        setTimeout(() => {
            setLoading(false);
            showSuccessMessage(`¡Inicio de sesión exitoso con ${provider}! Redirigiendo...`);
            const usuarioSocial = {
                email: `usuario_${provider.toLowerCase()}@ejemplo.com`,
                nombre: `Usuario ${provider}`,
                provider: provider,
                fechaLogin: new Date().toISOString(),
                esAdmin: false
            };
            localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioSocial));
            setTimeout(() => {
                console.log('Redirigiendo a perfil desde social login...');
                window.location.href = 'perfil.html';
            }, 2000);
        }, 1500);
    }

async function submitLogin() {
    setLoading(true);
    try {
        const resultado = await simulateLoginApiCall();
        const usuario = {
            ...resultado.user,
            fechaLogin: new Date().toISOString()
        };
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuario));
        showSuccessMessage('¡Inicio de sesión exitoso! Redirigiendo...');
        setTimeout(() => {
            console.log('Usuario logueado:', usuario);
            if (usuario.esAdmin) {
                console.log('Usuario es ADMIN - Redirigiendo a admin.html');
                window.location.href = 'admin.html';
            } else {
                console.log('Usuario normal - Redirigiendo a perfil.html');
                window.location.href = 'perfil.html';
            }
        }, 2000);
    } catch (error) {
        showLoginError();
    } finally {
        setLoading(false);
    }
}

function socialLogin(provider) {
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        showSuccessMessage(`¡Inicio de sesión exitoso con ${provider}! Redirigiendo...`);
        const usuarioSocial = {
            email: `usuario_${provider.toLowerCase()}@ejemplo.com`,
            nombre: `Usuario ${provider}`,
            provider: provider,
            fechaLogin: new Date().toISOString(),
            esAdmin: false 
        };
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioSocial));
        setTimeout(() => {
            console.log('Usuario social - Redirigiendo a perfil.html');
            window.location.href = 'perfil.html';
        }, 2000);
    }, 1500);
}
function simulateLoginApiCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const validCredentials = [
                { 
                    email: 'admin@megamundial.com', 
                    password: 'Admin123', 
                    name: 'Administrador Principal',
                    esAdmin: true 
                },
                { 
                    email: 'moderador@megamundial.com', 
                    password: 'Mod123', 
                    name: 'Moderador',
                    esAdmin: true 
                },
                { 
                    email: 'usuario@ejemplo.com', 
                    password: 'Password123', 
                    name: 'Usuario Demo',
                    esAdmin: false 
                },
                { 
                    email: 'test@test.com', 
                    password: 'Test123', 
                    name: 'Usuario Test',
                    esAdmin: false 
                }
            ];
            const usuarioValido = validCredentials.find(cred => 
                cred.email === email && cred.password === password
            );
            if (usuarioValido) {
                resolve({ 
                    success: true, 
                    user: { 
                        name: usuarioValido.name, 
                        email: usuarioValido.email,
                        esAdmin: usuarioValido.esAdmin,
                        rol: usuarioValido.esAdmin ? 'Administrador' : 'Usuario'
                    } 
                });
            } else if (Math.random() > 0.3) {
                const esAdmin = email.includes('admin') || email.includes('moderador');
                resolve({ 
                    success: true, 
                    user: { 
                        name: email.split('@')[0], 
                        email: email,
                        esAdmin: esAdmin,
                        rol: esAdmin ? 'Administrador' : 'Usuario'
                    } 
                });
            } else {
                reject(new Error('Credenciales incorrectas'));
            }
        }, 1500);
    });
}

function setLoading(loading) {
    if (loading) {
		loginBtn.disabled = true;
        loginBtn.classList.add('loading');
    } else {
        loginBtn.disabled = false;
        loginBtn.classList.remove('loading');
    }
}
    
function showSuccessMessage(message) {
    successMessage.textContent = message;
    successMessage.classList.add('show');
}
    
function showLoginError() {
    const errorElement = document.getElementById('passwordError');
    errorElement.textContent = 'Email o contraseña incorrectos. Intenta nuevamente.';
    document.getElementById('loginEmail').classList.add('error');
    document.getElementById('loginPassword').classList.add('error');
}
    
function clearAllValidations() {
    const inputs = form.querySelectorAll('input');
    const errorElements = form.querySelectorAll('.error-message'); 
    inputs.forEach(input => {
        input.classList.remove('error', 'success');
    });
    errorElements.forEach(element => {
        element.textContent = '';
    }); 
    successMessage.classList.remove('show');
}
    
function loadRememberedCredentials() {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
        document.getElementById('loginEmail').value = rememberedEmail;
        const rememberMeCheckbox = document.getElementById('rememberMe');
        if (rememberMeCheckbox) {
            rememberMeCheckbox.checked = true;
        }
}
    
function saveCredentialsIfRemembered() {
    const rememberMeCheckbox = document.getElementById('rememberMe');
    if (!rememberMeCheckbox) return;
    const rememberMe = rememberMeCheckbox.checked;
    const email = document.getElementById('loginEmail').value;
    if (rememberMe && email) {
        localStorage.setItem('rememberedEmail', email);
    } else {
        localStorage.removeItem('rememberedEmail');
    }
}
    
const originalSubmitLogin = submitLogin;
submitLogin = function() {
    saveCredentialsIfRemembered();
    originalSubmitLogin();
};
    loadRememberedCredentials();
    console.log('Login script cargado correctamente');
});