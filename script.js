                       // ============================================
// ООО «АКАЛАН» - JavaScript
// Полностью автономный JS без внешних зависимостей
// ============================================

// Глобальные переменные
let pageHistory = ['home'];
let currentTheme = 'light';

// ============================================
// РОУТИНГ
// ============================================

function router(viewId) {
    // Скрываем все секции
    document.querySelectorAll('.section').forEach(el => {
        el.classList.remove('section-active');
        el.classList.add('section-hidden');
    });
    
    // Показываем целевую секцию
    const target = document.getElementById('view-' + viewId);
    if (target) {
        target.classList.remove('section-hidden');
        target.classList.add('section-active');
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
    
    // Обновляем навигацию
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === viewId) {
            link.classList.add('active');
        }
    });
    
    // Закрываем мобильное меню
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    
    // Обновляем историю
    if (pageHistory[pageHistory.length - 1] !== viewId) {
        pageHistory.push(viewId);
    }
    updateBackButton();
}

function goBack() {
    if (pageHistory.length > 1) {
        pageHistory.pop();
        const previousPage = pageHistory[pageHistory.length - 1];
        router(previousPage);
    }
}

function updateBackButton() {
    const backBtn = document.getElementById('back-btn');
    if (pageHistory.length > 1 && pageHistory[pageHistory.length - 1] !== 'home') {
        backBtn.classList.add('visible');
    } else {
        backBtn.classList.remove('visible');
    }
}

// ============================================
// МОБИЛЬНОЕ МЕНЮ
// ============================================

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-menu-overlay');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
}

// ============================================
// МОДАЛЬНОЕ ОКНО
// ============================================

function openModal(serviceName) {
    const modal = document.getElementById('privacy-modal');
    const serviceNameEl = document.getElementById('modal-service-name');
    
    if (serviceName && serviceName !== 'general') {
        serviceNameEl.textContent = 'Услуга: ' + serviceName;
        serviceNameEl.style.display = 'block';
    } else {
        serviceNameEl.style.display = 'none';
    }
    
    modal.classList.add('active');
}

function closeModal(event) {
    if (event && event.target !== event.currentTarget) return;
    const modal = document.getElementById('privacy-modal');
    modal.classList.remove('active');
}

// ============================================
// ФОРМЫ
// ============================================

function handleFormSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<div class="loader"></div>';
    btn.disabled = true;
    
    setTimeout(function() {
        btn.innerHTML = originalText;
        btn.disabled = false;
        e.target.reset();
        showToast('Сообщение отправлено!', 'Мы свяжемся с вами в ближайшее время');
    }, 1500);
}

function handleModalSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<div class="loader"></div>';
    btn.disabled = true;
    
    setTimeout(function() {
        btn.innerHTML = originalText;
        btn.disabled = false;
        e.target.reset();
        closeModal();
        showToast('Заявка отправлена!', 'Мы свяжемся с вами в ближайшее время');
    }, 1500);
}

// ============================================
// TOAST УВЕДОМЛЕНИЯ
// ============================================

function showToast(title, message) {
    const toast = document.getElementById('toast');
    const toastTitle = toast.querySelector('.toast-title');
    const toastMessage = toast.querySelector('.toast-message');
    
    toastTitle.textContent = title;
    toastMessage.textContent = message;
    
    toast.classList.add('show');
    setTimeout(function() {
        toast.classList.remove('show');
    }, 3000);
}

// ============================================
// КОПИРОВАНИЕ В БУФЕР
// ============================================

function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
            showToast('Скопировано!', 'Текст скопирован в буфер обмена');
        }).catch(function(err) {
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showToast('Скопировано!', 'Текст скопирован в буфер обмена');
    } catch (err) {
        console.error('Не удалось скопировать текст: ', err);
    }
    
    document.body.removeChild(textArea);
}

// ============================================
// ТЕМЫ
// ============================================

function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        currentTheme = 'light';
        localStorage.setItem('theme', 'light');
        icon.innerHTML = '<path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>';
    } else {
        body.classList.add('dark');
        currentTheme = 'dark';
        localStorage.setItem('theme', 'dark');
        icon.innerHTML = '<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
    }
}

// Проверка сохранённой темы
function checkTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        currentTheme = 'dark';
        const icon = document.getElementById('theme-icon');
        if (icon) {
            icon.innerHTML = '<path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
        }
    }
}

// ============================================
// COOKIE BANNER
// ============================================

function checkCookies() {
    const accepted = localStorage.getItem('cookiesAccepted');
    if (!accepted) {
        setTimeout(function() {
            const banner = document.getElementById('cookie-banner');
            if (banner) {
                banner.classList.add('show');
            }
        }, 1000);
    }
}

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        banner.classList.remove('show');
    }
}

// ============================================
// ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
// ============================================

function togglePrivacyContent() {
    const content = document.getElementById('policy-content');
    const arrow = document.getElementById('policy-arrow');
    
    if (content && arrow) {
        content.classList.toggle('active');
        arrow.classList.toggle('rotate');
    }
}

// ============================================
// FAQ
// ============================================

function toggleFaq(num) {
    const answer = document.getElementById('faq-answer-' + num);
    const icon = document.getElementById('faq-icon-' + num);
    
    if (answer && icon) {
        answer.classList.toggle('active');
        icon.classList.toggle('rotate');
    }
}

// ============================================
// SCROLL TO TOP
// ============================================

function scrollToTop() {
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Обработчик скролла
window.addEventListener('scroll', function() {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
});

// ============================================
// АНИМАЦИИ ПРИ СКРОЛЛЕ
// ============================================

function initScrollAnimations() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.fade-in, .fade-in-up').forEach(function(el) {
        observer.observe(el);
    });
}

// ============================================
// ЗАГРУЗКА
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Инициализация
    router('home');
    checkTheme();
    checkCookies();
    initScrollAnimations();
    
    // Предзагрузка критических ресурсов
    preloadCriticalResources();
});

function preloadCriticalResources() {
    // Предзагрузка логотипа
    const logo = new Image();
    logo.src = 'logo.png';
}

// ============================================
// ОПТИМИЗАЦИЯ ПРОИЗВОДИТЕЛЬНОСТИ
// ============================================

// Debounce для скролла
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Оптимизированный обработчик скролла
const optimizedScrollHandler = debounce(function() {
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
}, 100);

window.addEventListener('scroll', optimizedScrollHandler, { passive: true });

// ============================================
// ЛОАДЕР
// ============================================

function showLoader(element) {
    element.innerHTML = '<div class="loader"></div>';
    element.disabled = true;
}

function hideLoader(element, originalText) {
    element.innerHTML = originalText;
    element.disabled = false;
}

// ============================================
// ВАЛИДАЦИЯ ФОРМ
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return re.test(phone);
}

// ============================================
// АНАЛИТИКА (ОПЦИОНАЛЬНО)
// ============================================

function trackPageView(page) {
    // Здесь можно добавить свою аналитику
    console.log('Page view:', page);
}

function trackEvent(category, action, label) {
    // Здесь можно добавить свою аналитику
    console.log('Event:', category, action, label);
}

// ============================================
// УТИЛИТЫ
// ============================================

function formatDate(date) {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}.${month}.${year}`;
}

function formatPhone(phone) {
    return phone.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '+7 ($1) $2-$3-$4');
}

function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// ============================================
// PWA SUPPORT (ОПЦИОНАЛЬНО)
// ============================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Можно зарегистрировать service worker для офлайн работы
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ============================================
// ACCESSIBILITY
// ============================================

// Управление фокусом для модальных окон
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// ============================================
// КОНСоль для отладки
// ============================================

console.log('ООО «АКАЛАН» - Сайт загружен');
console.log('Версия: 1.0.0');
console.log('Тема:', currentTheme);
