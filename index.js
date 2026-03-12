document.addEventListener('DOMContentLoaded', () => {
    // ===== Scroll Progress Bar =====
    const scrollProgressBar = document.querySelector('.scroll-progress-bar');
    
    window.addEventListener('scroll', () => {
        const windowScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (windowScroll / windowHeight) * 100;
        scrollProgressBar.style.width = scrolled + '%';
    });

    // ===== Back to Top Button =====
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== Active Navigation =====
    const navItems = document.querySelectorAll('.nav-links li a');
    const allSections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        allSections.forEach(section => {
            const sectionTop = section.offsetTop;
if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });

    // ===== Custom Cursor =====
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #0ea5e9;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: transform 0.1s ease, width 0.2s, height 0.2s;
            mix-blend-mode: difference;
            display: none;
        }
        @media (pointer: fine) { .custom-cursor { display: block; } }
        .custom-cursor.hover { width: 50px; height: 50px; background: rgba(14, 165, 233, 0.2); }
    `;
    document.head.appendChild(cursorStyle);

    document.querySelectorAll('a, button, .skill-item, .project-card, .service-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // ===== Floating Particles =====
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    document.body.appendChild(particlesContainer);

    const particlesStyle = document.createElement('style');
    particlesStyle.textContent = `
        .particles { position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; overflow: hidden; }
        .particle { position: absolute; width: 4px; height: 4px; background: rgba(14, 165, 233, 0.6); border-radius: 50%; animation: floatParticle 15s infinite; }
        @keyframes floatParticle { 0% { transform: translateY(100vh) rotate(0deg); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(-100vh) rotate(720deg); opacity: 0; } }
    `;
    document.head.appendChild(particlesStyle);

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }

    // ===== Navbar Scroll Effect =====
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ===== Mobile Navigation =====
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // ===== Typing Effect =====
    const typedText = document.querySelector('.typed-text');
    const phrases = ['Modern Web Apps', 'Scalable Solutions', 'Creative Ideas', 'Digital Experiences'];
    let phraseIndex = 0, charIndex = 0, isDeleting = false;
    
    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        typedText.textContent = isDeleting ? currentPhrase.substring(0, charIndex - 1) : currentPhrase.substring(0, charIndex + 1);
        if (!isDeleting) charIndex++;
        else charIndex--;
        
        let typeSpeed = isDeleting ? 50 : 100;
        if (!isDeleting && charIndex === currentPhrase.length) { typeSpeed = 2000; isDeleting = true; }
        else if (isDeleting && charIndex === 0) { isDeleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; typeSpeed = 500; }
        setTimeout(typeEffect, typeSpeed);
    }
    typeEffect();

    // ===== Scroll Reveal Animations =====
    const revealElements = document.querySelectorAll('.hero-text, .hero-visual, .about-image, .about-text, .service-card, .skill-category, .project-card, .testimonial-card, .contact-info, .contact-form');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('revealed'); });
    }, { threshold: 0.1 });
    revealElements.forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });

    const revealStyle = document.createElement('style');
    revealStyle.textContent = `.reveal { opacity: 0; transform: translateY(40px); transition: all 0.8s cubic-bezier(0.5, 0, 0, 1); } .reveal.revealed { opacity: 1; transform: translateY(0); }`;
    document.head.appendChild(revealStyle);

    // ===== Animated Counter =====
    const stats = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    const animateStats = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let current = 0;
            const updateCounter = () => {
                current += target / 125;
                if (current < target) { stat.textContent = Math.floor(current); requestAnimationFrame(updateCounter); }
                else { stat.textContent = target; }
            };
            updateCounter();
        });
    };
    const aboutSection = document.querySelector('#about');
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) { statsAnimated = true; animateStats(); }
    }, { threshold: 0.3 });
    if (aboutSection) statsObserver.observe(aboutSection);

    // ===== Skills Progress Bars =====
    const skillBars = document.querySelectorAll('.skill-fill');
    let skillsAnimated = false;
    const animateSkillBars = () => {
        skillBars.forEach(bar => { bar.style.width = bar.getAttribute('data-width') + '%'; });
    };
    const skillsSection = document.querySelector('#skills');
    const skillsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !skillsAnimated) { skillsAnimated = true; animateSkillBars(); }
    }, { threshold: 0.2 });
    if (skillsSection) skillsObserver.observe(skillsSection);

    // ===== Tilt Effect for Cards =====
    document.querySelectorAll('.project-card, .service-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            const centerX = rect.width / 2, centerY = rect.height / 2;
            card.style.transform = `perspective(1000px) rotateX(${(y - centerY) / 15}deg) rotateY(${(centerX - x) / 15}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)'; });
    });

    // ===== Projects Filter =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // ===== Testimonials Carousel =====
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    const prevBtn = document.querySelector('.testimonial-btn.prev');
    const nextBtn = document.querySelector('.testimonial-btn.next');
    let currentSlide = 0;
    const totalSlides = document.querySelectorAll('.testimonial-card').length;

    function goToSlide(index) {
        currentSlide = index;
        if (currentSlide >= totalSlides) currentSlide = 0;
        if (currentSlide < 0) currentSlide = totalSlides - 1;
        if (track) track.style.transform = `translateX(-${currentSlide * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => goToSlide(index)));
    setInterval(() => { if (document.querySelector('.testimonials')) goToSlide(currentSlide + 1); }, 5000);

    // ===== Form Validation & Submission =====
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.querySelectorAll('.form-group').forEach(group => {
            const input = group.querySelector('input, textarea');
            if (input) {
                input.addEventListener('blur', () => group.classList.toggle('valid', input.value.trim() !== ''));
            }
        });
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            if (name) {
                contactForm.querySelector('.form-status').innerHTML = '<span style="color: #22c55e;"><i class="fas fa-check-circle"></i> Thank you, ' + name + '! Your message has been sent successfully.</span>';
                contactForm.reset();
                setTimeout(() => { contactForm.querySelector('.form-status').innerHTML = ''; }, 5000);
            }
        });
    }

    // ===== Skill Items Animation =====
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => { item.style.opacity = '0'; item.style.transform = 'translateY(20px)'; item.style.transition = 'all 0.3s ease'; });
    const skillItemsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            skillItems.forEach((item, index) => { setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, index * 50); });
        }
    }, { threshold: 0.2 });
    if (skillsSection) skillItemsObserver.observe(skillsSection);

    // ===== Smooth Scroll for Anchor Links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        });
    });

    // ===== Prevent default for empty links =====
    document.querySelectorAll('a[href="#"]').forEach(link => {
        link.addEventListener('click', (e) => e.preventDefault());
    });

    // ===== Console Welcome Message =====
    console.log('%c👋 Welcome to Yasser\'s Portfolio!', 'font-size: 20px; color: #0ea5e9; font-weight: bold;');
    console.log('%cBuilt with 💙 and lots of ☕', 'color: #64748b;');
});

