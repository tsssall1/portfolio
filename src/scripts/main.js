document.addEventListener('DOMContentLoaded', function () {
    const ourProjectsSwiper = new Swiper('.our-projects-swiper', {
        // Бесконечная петля
        loop: true,

        // Количество видимых слайдов
        slidesPerView: 1,
        spaceBetween: 20,

        // Центрирование активного слайда
        centeredSlides: true,

        // Навигационные кнопки
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        // Пагинация
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },

        // Эффекты перехода
        effect: 'slide', // 'slide' или 'coverflow', 'fade', 'cube' для крутых эффектов

        // Скорость анимации
        speed: 600,

        // Автопрокрутка (опционально)
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },

        // Управление с клавиатуры
        keyboard: {
            enabled: false,
            onlyInViewport: true,
        },

        // Управление колесом мыши
        mousewheel: {
            forceToAxis: true,
        },

        // Адаптивные настройки
        breakpoints: {
            // при 640px и выше
            640: {
                slidesPerView: 1,
                spaceBetween: 20
            },
            // при 1024px и выше
            1024: {
                slidesPerView: 2,
                spaceBetween: 25
            },
            // при 1280px и выше
            1280: {
                slidesPerView: 3,
                spaceBetween: 30
            }
        },

        // События
        on: {
            init: function () {
            },
        }
    });

    // Пауза автопрокрутки при наведении (если включена автопрокрутка)
    const swiperContainer = document.querySelector('.our-projects-swiper');

    if (swiperContainer) {


        swiperContainer.addEventListener('mouseenter', function () {
            ourProjectsSwiper.autoplay.stop();
        });

        swiperContainer.addEventListener('mouseleave', function () {
            ourProjectsSwiper.autoplay.start();
        });
    }



    // формы

    // Функция для отправки формы в Telegram
    async function sendToTelegram(formData) {
        const url = 'https://tsssall1.pythonanywhere.com/send-form';

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Ошибка отправки:', error);
            return { success: false, error: 'Ошибка соединения' };
        }
    }

    // Функция для показа уведомления
    function showNotification(message, isSuccess = true) {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = `notification ${isSuccess ? 'success' : 'error'}`;
        notification.textContent = message;
        notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${isSuccess ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;

        // Добавляем стили для анимации
        const style = document.createElement('style');
        style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
        document.head.appendChild(style);

        document.body.appendChild(notification);

        // Автоматически скрываем через 5 секунд
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Обработчик отправки всех форм
    // Вешаем обработчик на все формы с классом telegram-form
    const forms = document.querySelectorAll('.telegram-form');

    forms.forEach(form => {
        form.addEventListener('submit', async function (event) {
            event.preventDefault(); // Отменяем стандартную отправку

            // Получаем данные формы
            const formData = {
                name: this.querySelector('[name="name"]').value.trim(),
                phone: this.querySelector('[name="phone"]').value.trim(),
                pageUrl: window.location.href.trim()

            };

            // Валидация
            if (!formData.name || !formData.phone) {
                showNotification('Заполните все поля', false);
                return;
            }

            // Блокируем кнопку отправки
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Отправка...';
            submitBtn.disabled = true;

            // Отправляем данные
            const result = await sendToTelegram(formData);

            // Обрабатываем результат
            if (result.success) {
                showNotification('Заявка отправлена! Мы скоро с вами свяжемся.');
                form.reset(); // Очищаем форму

                // Закрываем диалог, если он открыт
                if (dialog && dialog.open) {
                    dialog.close();
                }
            } else {
                showNotification(result.error || 'Ошибка отправки. Попробуйте еще раз.', false);
            }

            // Разблокируем кнопку
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
    });
});

const dialog = document.getElementById('formDialog');
const dialogContainer = document.querySelector('.form-container')

function showMainDialog() {
    dialog.showModal();
}

function closeMainDialog() {
    dialog.close();
}

if (dialog) {
    dialog.addEventListener('click', (e) => {
        if (!dialogContainer.contains(e.target)) {
            dialog.close();
        }
    })
}