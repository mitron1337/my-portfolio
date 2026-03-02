document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = [
        { id: 1, category: 'portraits', src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80', alt: 'Портрет 1' },
        { id: 2, category: 'landscapes', src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80', alt: 'Пейзаж 1' },
        { id: 3, category: 'street', src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=600&q=80', alt: 'Улица 1' },
        { id: 4, category: 'portraits', src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80', alt: 'Портрет 2' },
        { id: 5, category: 'landscapes', src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80', alt: 'Пейзаж 2' },
        { id: 6, category: 'street', src: 'https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=600&q=80', alt: 'Улица 2' },
        { id: 7, category: 'portraits', src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=80', alt: 'Портрет 3' },
        { id: 8, category: 'landscapes', src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80', alt: 'Пейзаж 3' }
    ];

    const grid = document.getElementById('gallery-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const closeBtn = document.querySelector('.modal-close');

    // Функция отрисовки галереи
    const renderGallery = (filter = 'all') => {
        grid.innerHTML = '';
        const filteredData = filter === 'all'
            ? galleryItems
            : galleryItems.filter(item => item.category === filter);

        filteredData.forEach(item => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.dataset.category = item.category;
            div.innerHTML = `<img src="${item.src}" alt="${item.alt}">`;

            div.addEventListener('click', () => {
                modal.style.display = 'flex';
                modalImg.src = item.src;
            });

            grid.appendChild(div);
        });
    };

    // Фильтрация
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery(btn.dataset.filter);
        });
    });

    // Модальное окно
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // Initial render
    renderGallery();

    // Intersection Observer for sections
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'all 1s ease';
        observer.observe(section);
        // Burger Logic
        const burger = document.querySelector('.burger');
        const navMenu = document.querySelector('.nav__list');
        if (burger) {
            burger.onclick = () => {
                navMenu.classList.toggle('active');
                burger.classList.toggle('active');
            };
        }
    });
});
