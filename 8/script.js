document.addEventListener('DOMContentLoaded', () => {
    // Countdown Timer
    const countdownDate = new Date("Oct 15, 2024 09:00:00").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countdownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(timerInterval);
            document.getElementById("countdown").innerHTML = "СОБЫТИЕ НАЧАЛОСЬ!";
        }
    };

    const timerInterval = setInterval(updateCountdown, 1000);
    updateCountdown();

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Handling
    const regForm = document.getElementById('reg-form');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = regForm.querySelector('button');
            btn.innerText = 'Обработка...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Поздравляем! Вы успешно зарегистрированы на FUTURE-CONF 2024. Билет отправлен на вашу почту.');
                btn.innerText = 'Зарегистрироваться';
                btn.disabled = false;
                regForm.reset();
            }, 2000);
        });
    }

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.speaker-card, .reg-box, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 1s ease-out';
        observer.observe(el);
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
