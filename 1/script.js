document.addEventListener('DOMContentLoaded', () => {
    // Данные для меню
    const menuItems = [
        {
            name: 'Эспрессо',
            price: '15 000 сум',
            image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=400&q=80',
            category: 'Кофе'
        },
        {
            name: 'Капучино',
            price: '25 000 сум',
            image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80',
            category: 'Кофе'
        },
        {
            name: 'Латте Макиато',
            price: '28 000 сум',
            image: 'https://images.unsplash.com/photo-1599398054066-846f28917f38?auto=format&fit=crop&w=400&q=80',
            category: 'Кофе'
        },
        {
            name: 'Круассан',
            price: '18 000 сум',
            image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80',
            category: 'Выпечка'
        },
        {
            name: 'Чизкейк',
            price: '30 000 сум',
            image: 'https://images.unsplash.com/photo-1524351199679-46cddf3307ec?auto=format&fit=crop&w=400&q=80',
            category: 'Десерты'
        },
        {
            name: 'Раф Кофе',
            price: '32 000 сум',
            image: 'https://images.unsplash.com/photo-1572286258217-027f393848b6?auto=format&fit=crop&w=400&q=80',
            category: 'Кофе'
        }
    ];

    // Отрисовка меню
    const menuContainer = document.getElementById('menu-container');
    if (menuContainer) {
        menuItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card scroll-reveal';
            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p class="category">${item.category}</p>
                <p class="price">${item.price}</p>
            `;
            menuContainer.appendChild(card);
        });
    }

    // Бургер-меню
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Слайдер (автопереключение)
    const track = document.querySelector('.slider__track');
    const slides = document.querySelectorAll('.slider__track img');
    if (track && slides.length > 0) {
        let index = 0;
        setInterval(() => {
            index = (index + 1) % slides.length;
            track.style.transform = `translateX(-${index * 100}%)`;
        }, 3000);
    }

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .menu-card, .review-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Валидация формы
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            contactForm.reset();
        });
    }
});
