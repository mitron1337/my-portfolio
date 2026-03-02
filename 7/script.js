document.addEventListener('DOMContentLoaded', () => {
    // Tabs Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.onclick = () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const target = btn.dataset.tab;
            document.getElementById(target).classList.add('active');
        };
    });

    // Slider Logic
    const track = document.getElementById('cases-track');
    const prevBtn = document.getElementById('prev-case');
    const nextBtn = document.getElementById('next-case');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.case-card').length;

    function moveSlider() {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    nextBtn.onclick = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        moveSlider();
    };

    prevBtn.onclick = () => {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        moveSlider();
    };

    // Stats Counter Animation
    const stats = document.querySelectorAll('.stat span');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.innerText);
                let current = 0;
                const step = countTo / 50;

                const timer = setInterval(() => {
                    current += step;
                    if (current >= countTo) {
                        target.innerText = countTo + (target.innerText.includes('+') ? '+' : '');
                        clearInterval(timer);
                    } else {
                        target.innerText = Math.floor(current) + (target.innerText.includes('+') ? '+' : '');
                    }
                }, 30);
                observer.unobserve(target);
            }
        });
    }, { threshold: 1 });

    stats.forEach(s => observer.observe(s));

    // Scroll Reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .section-title, .case-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
        revealObserver.observe(el);
    });

    // Custom Scroll Behavior (Revealing elements)
    window.addEventListener('scroll', () => {
        document.querySelectorAll('.reveal').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    });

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
