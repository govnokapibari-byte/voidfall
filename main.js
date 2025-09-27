document.addEventListener('DOMContentLoaded', () => {

    // --- ЛОГИКА ДЛЯ АНИМАЦИИ (ТОЛЬКО ЕСЛИ ЕСТЬ ANIME.JS) ---
    const splashTitle = document.querySelector('.splash-title');
    
    // Проверяем, загружена ли библиотека anime.js
    if (typeof anime !== 'undefined' && splashTitle) {
        
        // Создаем блик, но пока прячем его
        const highlight = document.createElement('span');
        highlight.classList.add('highlight');
        splashTitle.appendChild(highlight);
        
        // ФАЗА 1: Падение букв
        anime({
        targets: '.splash-title .letter',
        translateY: [ -200, 0 ],
        rotateZ: [ 20, 0 ],
        opacity: [ 0, 1 ],
        easing: 'easeOutElastic(1, .8)',
        duration: 2000,
        delay: anime.stagger(100),
        complete: function() {
            // ФАЗА 2: Сжатие
            anime({
                targets: '.splash-title', // Цель - весь заголовок
                letterSpacing: ['15px', '5px'],
                duration: 500,
                easing: 'easeOutQuad',
                complete: function() {
                    // ФАЗА 3: Акцент (увеличение и блик)
                    anime({
                        targets: '.splash-title',
                        scale: [1, 1.05, 1],
                        duration: 800,
                        easing: 'easeInOutSine'
                    });
                    
                    // Анимация блика (САМАЯ НАДЕЖНАЯ ВЕРСИЯ)
                    anime({
                        targets: '.highlight',
                        
                        /* ↓↓↓ ГЛАВНОЕ ИЗМЕНЕНИЕ ↓↓↓ */
                        left: '150%', // Анимируем свойство left
                        
                        duration: 700,
                        easing: 'easeInOutSine',
                        delay: 100
                    });
                }
            });
        }
    });
    }

    // --- ЛОГИКА ДЛЯ SPLASH SCREEN ---
    const splashScreen = document.getElementById('splash-screen');
    const splashButton = document.querySelector('.splash-button');
    const mainContent = document.getElementById('main-content'); 
    const siteHeader = document.querySelector('.site-header');
    const siteFooter = document.querySelector('.site-footer');

    if (splashScreen && splashButton && mainContent) {
        splashButton.addEventListener('click', () => {
            splashScreen.classList.add('hidden');
            document.querySelector('.content-wrapper').classList.add('scrollable');
            mainContent.classList.add('visible');
            siteHeader.classList.add('visible');
            siteFooter.classList.add('visible');
            
            // Делаем видимой первую секцию сразу (для UX)
            const firstSection = document.querySelector('.content-section');
            if (firstSection) {
                firstSection.classList.add('is-visible');
            }
            setTimeout(() => {
                splashScreen.remove();
            }, 1500);
        });
    }

    // --- ЛОГИКА ДЛЯ CANVAS ---
    const canvas = document.getElementById('interactive-bg');
    if (!canvas) return; 
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const numberOfParticles = 200;
    const mouse = { x: 0, y: 0 };

    window.addEventListener('mousemove', (event) => {
        mouse.x = event.x;
        mouse.y = event.y;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.parallaxFactor = this.size * 0.015;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = 'white';
            ctx.fill();
        }
        update() {
            let offsetX = (mouse.x - canvas.width / 2) * this.parallaxFactor;
            let offsetY = (mouse.y - canvas.height / 2) * this.parallaxFactor;
            this.x += offsetX * 0.01;
            this.y += offsetY * 0.01;
            if(this.x < -50) this.x = canvas.width + 50;
            if(this.x > canvas.width + 50) this.x = -50;
            if(this.y < -50) this.y = canvas.height + 50;
            if(this.y > canvas.height + 50) this.y = -50;
            this.draw();
        }
    }

    function initParticles() {
        particles = [];
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const particle of particles) {
            particle.update();
        }
        requestAnimationFrame(animate);
    }

    initParticles();
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    // --- ЛОГИКА ДЛЯ АККОРДЕОНА ---
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    accordionButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault();
            button.classList.toggle('active');
        });
    });

    // --- ЛОГИКА ДЛЯ АНИМАЦИИ ПРИ СКРОЛЛЕ ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 }); // Запускать, когда 10% секции видно

    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
});