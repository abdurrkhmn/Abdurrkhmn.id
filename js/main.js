// ==========================================
// MAIN APPLICATION LOGIC
// ==========================================

// 0. Initialize Lucide Icons
lucide.createIcons();

// Set current copyright year
document.getElementById('current-year').textContent = new Date().getFullYear();

// ------------------------------------------
// 1. Dark / Light Mode Toggle
// ------------------------------------------
const htmlEl = document.documentElement;
const themeToggleBtn = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'light') {
    htmlEl.classList.remove('dark');
} else {
    htmlEl.classList.add('dark');
}

themeToggleBtn.addEventListener('click', () => {
    htmlEl.classList.toggle('dark');
    const isDark = htmlEl.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// ------------------------------------------
// 2. Mobile Navigation Menu
// ------------------------------------------
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIconOpen = document.getElementById('menu-icon-open');
const menuIconClose = document.getElementById('menu-icon-close');

mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIconOpen.classList.add('hidden');
        menuIconClose.classList.remove('hidden');
    } else {
        closeMobileMenu();
    }
});

function closeMobileMenu() {
    mobileMenu.classList.add('hidden');
    menuIconOpen.classList.remove('hidden');
    menuIconClose.classList.add('hidden');
}

// ------------------------------------------
// 3. Language Switcher (EN / IT / RU)
// ------------------------------------------
function setLanguage(lang, silent = false) {
    const langButtons = {
        en: document.getElementById('lang-en'),
        it: document.getElementById('lang-it'),
        ru: document.getElementById('lang-ru')
    };

    const activeClass = "px-2 sm:px-2.5 py-1 rounded-lg bg-white dark:bg-stone-800 text-brand-600 dark:text-brand-400 shadow-sm transition-all";
    const inactiveClass = "px-2 sm:px-2.5 py-1 rounded-lg text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white transition-all";

    Object.keys(langButtons).forEach(key => {
        if (langButtons[key]) {
            langButtons[key].className = key === lang ? activeClass : inactiveClass;
        }
    });

    document.documentElement.lang = lang;
    localStorage.setItem('lang', lang);

    document.title = lang === 'ru'
        ? 'Абдуррахман — Аналитик данных, экономист и специалист ИТ-проектов'
        : 'Abdurrahman — Data Analyst, Economist & IT Project Specialist';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (key === 'lang_story_heading') {
                el.innerHTML = translations[lang][key].replace('\n', '<br>');
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-list]').forEach(ul => {
        const key = ul.getAttribute('data-i18n-list');
        const items = experienceListTranslations[lang][key];
        if (items) {
            ul.innerHTML = items.map(item => `<li>${item}</li>`).join('');
        }
    });

    // Re-apply active filter state after language change (fix)
    const activeFilter = document.querySelector('.filter-btn.active');
    if (activeFilter) {
        applyFilter(activeFilter.getAttribute('data-filter'));
    }

    if (!silent) {
        const toastMessages = {
            en: 'Language switched to English',
            it: 'Lingua impostata su Italiano',
            ru: 'Язык изменён на русский (Абдуррахман)'
        };
        showToast(toastMessages[lang], 'info');
    }
}

// Load persisted language preference
const savedLang = localStorage.getItem('lang');
if (savedLang && ['en', 'it', 'ru'].includes(savedLang)) {
    setLanguage(savedLang, true);
}

// ------------------------------------------
// 4. Publication Category Filter
// ------------------------------------------
function applyFilter(filter) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const pubCards = document.querySelectorAll('.pub-card');

    filterButtons.forEach(b => {
        const isActive = b.getAttribute('data-filter') === filter;
        b.classList.toggle('active', isActive);
        if (isActive) {
            b.classList.remove('bg-white', 'dark:bg-stone-900', 'text-stone-600', 'dark:text-stone-300', 'border', 'border-stone-200', 'dark:border-stone-800');
            b.classList.add('bg-brand-600', 'text-white', 'shadow-sm');
        } else {
            b.classList.remove('bg-brand-600', 'text-white', 'shadow-sm');
            b.classList.add('bg-white', 'dark:bg-stone-900', 'text-stone-600', 'dark:text-stone-300', 'border', 'border-stone-200', 'dark:border-stone-800');
        }
    });

    pubCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || filter === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-filter'));
    });
});

// ------------------------------------------
// 5. Copy-to-Clipboard Email
// ------------------------------------------
function copyEmail() {
    const emailEl = document.getElementById('email-text');
    const email = emailEl ? emailEl.textContent.trim() : 'abdurrahmansy25@gmail.com';
    const copyLabel = document.getElementById('copy-label');
    const currentLang = document.documentElement.lang;

    const tempInput = document.createElement('textarea');
    tempInput.value = email;
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();

    const copiedText = { en: 'Copied!', it: 'Copiato!', ru: 'Скопировано!' }[currentLang] || 'Copied!';
    const copyText = { en: 'Copy', it: 'Copia', ru: 'Копировать' }[currentLang] || 'Copy';
    const toastText = { en: 'Email copied: ', it: 'Email copiata: ', ru: 'Email скопирован: ' }[currentLang] || 'Email copied: ';
    const failText = { en: 'Failed to copy email address.', it: 'Copia email fallita.', ru: 'Не удалось скопировать email.' }[currentLang] || 'Failed to copy email address.';

    try {
        document.execCommand('copy');
        if (copyLabel) copyLabel.textContent = copiedText;
        showToast(toastText + email, 'success');
        setTimeout(() => {
            if (copyLabel) copyLabel.textContent = copyText;
        }, 2000);
    } catch (err) {
        showToast(failText, 'error');
    }

    document.body.removeChild(tempInput);
}

// ------------------------------------------
// 6. Contact Form Submission (mailto fallback)
// ------------------------------------------
function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const submitBtn = document.getElementById('submit-btn');
    const originalHTML = submitBtn.innerHTML;
    const currentLang = document.documentElement.lang;

    const sendingText = { en: 'Sending...', it: 'Invio...', ru: 'Отправка...' }[currentLang] || 'Sending...';
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span> <span>${sendingText}</span>`;

    const data = new FormData(form);
    const name = data.get('name');
    const email = data.get('email');
    const subject = data.get('subject');
    const message = data.get('message');

    setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        lucide.createIcons();

        const mailto = `mailto:abdurrahmansy25@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
        window.location.href = mailto;

        form.reset();

        const msg = currentLang === 'ru'
            ? 'Сообщение отправлено Абдуррахману! Спасибо за обращение.'
            : currentLang === 'it'
            ? 'Messaggio inviato ad Abdurrahman! Grazie per avermi contattato.'
            : 'Message sent to Abdurrahman! Thank you for reaching out.';
        showToast(msg, 'success');
    }, 900);
}

// ------------------------------------------
// 7. Toast Notification Helper
// ------------------------------------------
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');

    const borderColor = type === 'success'
        ? 'border-emerald-500/40'
        : type === 'error' ? 'border-rose-500/40' : 'border-brand-500/40';
    const iconColor = type === 'success'
        ? 'text-emerald-500'
        : type === 'error' ? 'text-rose-500' : 'text-brand-500';
    const iconName = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'info';

    toast.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 dark:bg-stone-900/95 backdrop-blur-md border ${borderColor} shadow-xl text-xs sm:text-sm font-medium text-stone-800 dark:text-stone-100 transform translate-y-4 opacity-0 transition-all duration-300`;
    toast.innerHTML = `
        <i data-lucide="${iconName}" class="w-4 h-4 ${iconColor} shrink-0"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    lucide.createIcons();

    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
        toast.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ------------------------------------------
// 8. Smooth Scroll to Top
// ------------------------------------------
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}