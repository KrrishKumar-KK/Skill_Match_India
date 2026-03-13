document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const languageSwitcher = document.getElementById('language-switcher');
    const errorMessage = document.getElementById('error-message');
    const elementsToTranslate = document.querySelectorAll('[data-lang-key]');
    const placeholdersToTranslate = document.querySelectorAll('[data-lang-placeholder-key]');
    const translations = window.translations;

    const setLanguage = (lang) => {
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-lang-key');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        placeholdersToTranslate.forEach(element => {
            const key = element.getAttribute('data-lang-placeholder-key');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });
    };

    let currentLang = localStorage.getItem('lang') || 'en';
    languageSwitcher.value = currentLang;
    setLanguage(currentLang);

    languageSwitcher.addEventListener('change', (event) => {
        currentLang = event.target.value;
        localStorage.setItem('lang', currentLang);
        setLanguage(currentLang);
    });

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        
        if (username === 'user' && password === 'pass') {
            window.location.href = 'dashboard.html';
        } else {
            errorMessage.textContent = 'Invalid username or password.';
            errorMessage.classList.remove('hidden');
        }
    });
});