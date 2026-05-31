// ===========================================
// ПРАКТИЧЕСКАЯ РАБОТА №5: FLEXBOX
// JavaScript для сайта об А.С. Пушкине
// ===========================================

// Глобальные переменные
let totalLikes = 0;

// ========== ПРИ ЗАГРУЗКЕ СТРАНИЦЫ ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт с Flexbox загружен!');
    updatePhotoCount();
    calculateTotalLikes();
    
    // Показываем кнопку "Наверх" при прокрутке
    window.addEventListener('scroll', function() {
        let scrollBtn = document.getElementById('scrollTop');
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
});

// ========== ФУНКЦИИ ДЛЯ ГАЛЕРЕИ ==========

// Функция для кнопки лайка
function likeButton(button) {
    let icon = button.querySelector('i');
    let countSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(countSpan.textContent);
    
    if (button.classList.contains('liked')) {
        // Убираем лайк
        button.classList.remove('liked');
        icon.classList.remove('fas');
        icon.classList.add('far');
        currentLikes--;
        totalLikes--;
    } else {
        // Ставим лайк
        button.classList.add('liked');
        icon.classList.remove('far');
        icon.classList.add('fas');
        currentLikes++;
        totalLikes++;
    }
    
    // Обновляем счётчик
    countSpan.textContent = currentLikes;
    
    // Анимация
    button.style.transform = 'scale(1.2)';
    setTimeout(function() {
        button.style.transform = 'scale(1)';
    }, 200);
    
    // Обновляем общее количество лайков
    updateTotalLikesDisplay();
}

// Функция для подсчёта фотографий
function updatePhotoCount() {
    let galleryCards = document.querySelectorAll('.gallery-card');
    let photoCount = galleryCards.length;
    let countElement = document.getElementById('photo-count');
    
    if (countElement) {
        countElement.textContent = photoCount;
    }
}

// Функция для подсчёта всех лайков
function calculateTotalLikes() {
    let likeCounts = document.querySelectorAll('.like-count');
    totalLikes = 0;
    
    for (let i = 0; i < likeCounts.length; i++) {
        totalLikes += parseInt(likeCounts[i].textContent);
    }
    
    updateTotalLikesDisplay();
}

// Функция для обновления отображения общего количества лайков
function updateTotalLikesDisplay() {
    let totalLikesElement = document.getElementById('total-likes');
    let footerLikesElement = document.getElementById('footer-likes');
    
    if (totalLikesElement) {
        totalLikesElement.textContent = totalLikes;
    }
    
    if (footerLikesElement) {
        footerLikesElement.textContent = totalLikes;
    }
}

// Функция для фильтрации галереи
function filterGallery(category) {
    let cards = document.querySelectorAll('.gallery-card');
    let filterButtons = document.querySelectorAll('.filter-btn');
    
    // Убираем активный класс со всех кнопок
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].classList.remove('active');
    }
    
    // Добавляем активный класс нажатой кнопке
    event.target.classList.add('active');
    
    // Фильтруем карточки
    for (let i = 0; i < cards.length; i++) {
        let card = cards[i];
        let cardCategory = card.getAttribute('data-category');
        
        if (category === 'all') {
            card.style.display = 'block';
        } else {
            if (cardCategory === category) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        }
    }
}

// ========== ФУНКЦИИ ДЛЯ ФОРМЫ КОНТАКТОВ ==========

// Функция для отправки формы
function submitForm() {
    // Получаем значения полей
    let name = document.getElementById('name');
    let email = document.getElementById('email');
    let message = document.getElementById('message');
    let consent = document.getElementById('consent');
    
    let isValid = true;
    let errorMessage = '';
    
    // Проверяем имя
    if (!name.value || name.value.trim() === '') {
        name.style.borderColor = 'red';
        errorMessage += '• Введите имя\n';
        isValid = false;
    } else {
        name.style.borderColor = '#28a745';
    }
    
    // Проверяем email
    if (!email.value || email.value.trim() === '') {
        email.style.borderColor = 'red';
        errorMessage += '• Введите email\n';
        isValid = false;
    } else if (!email.value.includes('@') || !email.value.includes('.')) {
        email.style.borderColor = 'red';
        errorMessage += '• Введите корректный email\n';
        isValid = false;
    } else {
        email.style.borderColor = '#28a745';
    }
    
    // Проверяем сообщение
    if (!message.value || message.value.trim() === '') {
        message.style.borderColor = 'red';
        errorMessage += '• Введите сообщение\n';
        isValid = false;
    } else if (message.value.length < 10) {
        message.style.borderColor = 'red';
        errorMessage += '• Сообщение должно быть не менее 10 символов\n';
        isValid = false;
    } else {
        message.style.borderColor = '#28a745';
    }
    
    // Проверяем чекбокс
    if (!consent.checked) {
        errorMessage += '• Необходимо согласие на обработку данных\n';
        isValid = false;
    }
    
    // Если всё заполнено правильно
    if (isValid) {
        showModal();
        
        // Очищаем форму
        document.getElementById('contactForm').reset();
        
        // Сбрасываем цвета рамок
        name.style.borderColor = '#e8dfc8';
        email.style.borderColor = '#e8dfc8';
        message.style.borderColor = '#e8dfc8';
        
        console.log('Форма успешно отправлена!');
    } else {
        alert('Пожалуйста, исправьте ошибки:\n' + errorMessage);
    }
}

// Функция для показа модального окна
function showModal() {
    let modal = document.getElementById('successModal');
    modal.classList.add('show');
    
    // Автоматически закрываем через 4 секунды
    setTimeout(function() {
        modal.classList.remove('show');
    }, 4000);
}

// Функция для закрытия модального окна
function closeModal() {
    document.getElementById('successModal').classList.remove('show');
}

// ========== ОБЩИЕ ФУНКЦИИ ==========

// Функция для кнопки "Наверх"
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Обновляем год в подвале
let yearElements = document.querySelectorAll('.copyright p');
let currentYear = new Date().getFullYear();

for (let i = 0; i < yearElements.length; i++) {
    let text = yearElements[i].innerHTML;
    if (text.includes('2026')) {
        yearElements[i].innerHTML = text.replace('2026', currentYear);
    }
}