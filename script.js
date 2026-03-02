const projects = [
    {
        id: 1,
        title: 'Cafe Aromat',
        desc: 'Лендинг для уютной кофейни с меню и слайдером.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './1/index.html',
        span: 'span-2-2',
        img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 2,
        title: 'MK Portfolio',
        desc: 'Сайт фотографа с галереей и фильтрами.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './2/index.html',
        span: '',
        img: 'https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 3,
        title: 'Freelancer',
        desc: 'Сайт-визитка с анимациями и шкалой навыков.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './3/index.html',
        span: '',
        img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 4,
        title: 'Fitness Club',
        desc: 'Промо-страница с видео-фоном и FAQ.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './4/index.html',
        span: 'span-2-1',
        img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 5,
        title: 'Eco Store',
        desc: 'Мини-магазин одежды с корзиной.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './5/index.html',
        span: '',
        img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 6,
        title: 'Travel Blog',
        desc: 'Блог о путешествиях с masonry-сеткой.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './6/index.html',
        span: 'span-1-2',
        img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 7,
        title: 'IT Agency',
        desc: 'Корпоративный сайт с кейсами и услугами.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './7/index.html',
        span: 'span-2-1',
        img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 8,
        title: 'Future Conf',
        desc: 'Event-лендинг с таймером обратного отсчета.',
        tag: 'Vanilla JS',
        type: 'vanilla',
        link: './8/index.html',
        span: '',
        img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 9,
        title: 'Beauty Salon (React)',
        desc: 'React приложение с календарем бронирования.',
        tag: 'React',
        type: 'react',
        link: './9/build/index.html', // Linking to build for production
        span: '',
        img: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 10,
        title: 'Eco Store (React)',
        desc: 'Полноценный магазин на React с Context API.',
        tag: 'React',
        type: 'react',
        link: './10/build/index.html', // Linking to build for production
        span: 'span-2-2',
        img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80'
    }
];

const grid = document.getElementById('project-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

// Interactive Mouse Glow
const glow = document.createElement('div');
glow.className = 'mouse-glow';
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});

// Scroll Reveal Enhanced
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

function renderProjects(filter = 'all') {
    grid.innerHTML = '';

    const filtered = filter === 'all'
        ? projects
        : projects.filter(p => p.type === filter);

    filtered.forEach((p, index) => {
        const card = document.createElement('a');
        card.href = p.link;
        card.className = `project-card ${p.span}`;
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;

        card.innerHTML = `
            <img src="${p.img}" alt="${p.title}" class="bg-img">
            <div class="project-card-content">
                <span class="project-tag">${p.tag}</span>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.desc}</p>
            </div>
        `;
        grid.appendChild(card);
        observer.observe(card);
    });
}

filterBtns.forEach(btn => {
    btn.onclick = () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProjects(btn.dataset.filter);
    };
});

// Initial Render
renderProjects();
