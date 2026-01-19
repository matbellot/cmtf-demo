// Sistema di autenticazione per la demo
// Gestisce login finto con localStorage

// Credenziali demo
const DEMO_CREDENTIALS = {
    email: 'studente@demo.it',
    password: 'demo123'
};

// Chiavi per localStorage
const STORAGE_KEYS = {
    IS_LOGGED_IN: 'demo_isLoggedIn',
    USER_DATA: 'demo_userData',
    LOGIN_TIME: 'demo_loginTime'
};

// Verifica se l'utente è loggato
function isLoggedIn() {
    const isLogged = localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN);
    const loginTime = localStorage.getItem(STORAGE_KEYS.LOGIN_TIME);

    // Verifica anche se il login non è troppo vecchio (24 ore per demo)
    if (isLogged && loginTime) {
        const now = new Date().getTime();
        const loginTimeMs = parseInt(loginTime);
        const hoursDiff = (now - loginTimeMs) / (1000 * 60 * 60);

        if (hoursDiff > 24) {
            logout(); // Sessione scaduta
            return false;
        }
        return true;
    }

    return false;
}

// Effettua il login
function login(email, password) {
    try {
        // Verifica che i dati siano disponibili
        if (typeof getUserData !== 'function') {
            return { success: false, message: 'Errore di sistema. Ricarica la pagina.' };
        }

        // Verifica credenziali demo
        if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
            // Salva dati di sessione
            localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, 'true');
            localStorage.setItem(STORAGE_KEYS.LOGIN_TIME, new Date().getTime().toString());

            // Salva dati utente (usando i dati mock)
            const userData = getUserData();
            localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));

            return { success: true, message: 'Login effettuato con successo' };
        } else {
            return { success: false, message: 'Credenziali non valide. Riprova.' };
        }
    } catch (error) {
        console.error('Errore durante il login:', error);
        return { success: false, message: 'Errore di sistema. Ricarica la pagina.' };
    }
}

// Effettua il logout
function logout() {
    // Rimuovi tutti i dati di sessione
    localStorage.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    localStorage.removeItem(STORAGE_KEYS.LOGIN_TIME);

    // Reindirizza a login
    window.location.href = 'login.html';
}

// Ottiene i dati utente dalla sessione
function getCurrentUser() {
    const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (userData) {
        return JSON.parse(userData);
    }
    return null;
}

// Reindirizza alla dashboard se già loggato
function redirectIfLoggedIn() {
    if (isLoggedIn()) {
        window.location.href = 'pages/dashboard.html';
    }
}

// Reindirizza al login se non loggato
function requireLogin() {
    if (!isLoggedIn()) {
        window.location.href = '../login.html';
    }
}

// Gestione form di login
function initLoginForm() {
    const loginForm = document.getElementById('loginForm');
    const loginError = document.getElementById('loginError');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const result = login(email, password);

            if (result.success) {
                // Redirect alla dashboard
                window.location.href = 'pages/dashboard.html';
            } else {
                // Mostra errore
                if (loginError) {
                    loginError.textContent = result.message;
                    loginError.classList.remove('hidden');
                }
            }
        });
    }
}

// Inizializza l'autenticazione quando il DOM è pronto
document.addEventListener('DOMContentLoaded', function() {
    // Verifica se siamo nella pagina di login
    const isLoginPage = window.location.pathname.includes('login.html') ||
                       window.location.href.includes('login.html') ||
                       document.querySelector('.login-page') !== null;

    if (isLoginPage) {
        initLoginForm();
        redirectIfLoggedIn(); // Se già loggato, vai alla dashboard
    } else {
        // Se siamo in altre pagine, verifica il login
        requireLogin();
    }
});

// Esporta funzioni per uso globale
window.Auth = {
    isLoggedIn: isLoggedIn,
    login: login,
    logout: logout,
    getCurrentUser: getCurrentUser,
    requireLogin: requireLogin
};
