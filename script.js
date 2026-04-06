// Функция для переключения между страницами
function showPage(pageId) {
    // Скрыть все страницы
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Показать выбранную страницу
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        // Прокрутить вверх страницы
        window.scrollTo(0, 0);
    }
}

// Обработчик формы контактов
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Получить значения формы
            const formData = new FormData(contactForm);
            
            // Показать сообщение об успешной отправке
            alert('Спасибо за вашу заявку! Я свяжусь с вами в ближайшее время.');
            
            // Очистить форму
            contactForm.reset();
        });
    }

    // По умолчанию показывать главную страницу
    showPage('home');
});

// Навигация по нажатию Enter в поле ввода
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type === 'email') {
        // Не отправляем форму, если это поле email
        return;
    }
});
