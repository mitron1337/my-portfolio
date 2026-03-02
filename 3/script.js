document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.style.transform = 'scale(2)');
            el.addEventListener('mouseleave', () => cursor.style.transform = 'scale(1)');
        });
    }

    // Scroll Reveal & Progress Bars
    const observerOptions = {
        threshold: 0.2
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progress = entry.target;
                const width = progress.dataset.width;
                progress.style.width = width;
            }
        });
    }, observerOptions);

    // Применяем наблюдатели
    document.querySelectorAll('.reveal, .hero-content > *').forEach(el => {
        el.classList.add('reveal'); // Ensure reveal class
        revealObserver.observe(el);
    });

    document.querySelectorAll('.progress').forEach(p => {
        progressObserver.observe(p);
    });

    // Плавный скролл для якорей
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Обработка формы
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = feedbackForm.querySelector('button');
            const originalText = btn.innerHTML;

            btn.innerHTML = 'Отправка...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.');
                btn.innerHTML = originalText;
                btn.disabled = false;
                feedbackForm.reset();
            }, 1500);
        });
    }

    // Burger Logic
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    if (burger) {
        burger.onclick = () => {
            nav.classList.toggle('active');
            burger.classList.toggle('active');
        };
    }
});
