document.addEventListener('DOMContentLoaded', () => {
    const posts = [
        {
            id: 1,
            title: 'Секреты Исландии: Дорога №1',
            date: '15 Марта 2024',
            image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
            excerpt: 'Путешествие по кольцевой дороге Исландии — это опыт, который меняет жизнь...',
            category: 'Европа'
        },
        {
            id: 2,
            title: 'Токио: Город Будущего и Традиций',
            date: '10 Марта 2024',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80',
            excerpt: 'От неоновых огней Сибуи до тихих храмов Киото. Мой гид по Японии.',
            category: 'Азия'
        },
        {
            id: 3,
            title: 'Альпы: Где небо встречается с землей',
            date: '05 Марта 2024',
            image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
            excerpt: 'Лучшие трекинговые маршруты этого сезона для тех, кто любит горы.',
            category: 'Европа'
        },
        {
            id: 4,
            title: 'Бали: Жизнь в ритме океана',
            date: '01 Марта 2024',
            image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80',
            excerpt: 'Почему Убуд стал моим вторым домом и как найти дзен на пляже.',
            category: 'Азия'
        },
        {
            id: 5,
            title: 'Лиссабон: Улицы, пахнущие корицей',
            date: '25 Февраля 2024',
            image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
            excerpt: 'Прогулка по Алфаме и лучший Pastéis de Belém в моей жизни.',
            category: 'Европа'
        }
    ];

    const grid = document.getElementById('blog-grid');
    const modal = document.getElementById('post-modal');
    const closeBtn = document.querySelector('.close-modal');
    const postDetail = document.getElementById('post-detail');
    const commentForm = document.getElementById('comment-form');
    const commentsList = document.getElementById('comments-list');

    // Отрисовка постов
    function renderPosts(items) {
        grid.innerHTML = '';
        items.forEach(post => {
            const article = document.createElement('article');
            article.className = 'post-card';
            article.innerHTML = `
                <img src="${post.image}" alt="${post.title}">
                <div class="content-p">
                    <span class="date">${post.date} | ${post.category}</span>
                    <h2>${post.title}</h2>
                    <p>${post.excerpt}</p>
                </div>
            `;
            article.onclick = () => openPost(post);
            grid.appendChild(article);
        });
    }

    // Открытие поста
    function openPost(post) {
        postDetail.innerHTML = `
            <img src="${post.image}" alt="${post.title}" style="width:100%; border-radius:8px; margin-bottom:30px;">
            <h1>${post.title}</h1>
            <p style="font-size:1.2rem; margin-bottom:20px;">${post.excerpt.repeat(10)}</p>
        `;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Закрытие модального окна
    closeBtn.onclick = () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    window.onclick = (e) => {
        if (e.target === modal) closeBtn.onclick();
    };

    // Комментарии
    if (commentForm) {
        commentForm.onsubmit = (e) => {
            e.preventDefault();
            const text = commentForm.querySelector('textarea').value;
            const comment = document.createElement('div');
            comment.className = 'comment';
            comment.style.padding = '15px';
            comment.style.background = '#f9f9f9';
            comment.style.marginBottom = '10px';
            comment.innerHTML = `<strong>Гость:</strong> <p>${text}</p>`;
            commentsList.appendChild(comment);
            commentForm.reset();
        };
    }

    // Поиск (фильтрация по названию)
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.oninput = (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = posts.filter(p => p.title.toLowerCase().includes(term));
            renderPosts(filtered);
        };
    }

    // Подписка
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.onsubmit = (e) => {
            e.preventDefault();
            alert('Спасибо за подписку! Проверьте вашу почту.');
            newsletterForm.reset();
        };
    }

    // Burger Logic
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav__list');
    if (burger) {
        burger.onclick = () => {
            navMenu.classList.toggle('active');
            burger.classList.toggle('active');
        };
    }

    renderPosts(posts);
});
