document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    /* ==========================================================================
       THEME TOGGLING (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preferences
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.add('light-mode');
    } else {
        body.classList.remove('light-mode');
    }

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        const currentTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('theme', currentTheme);
    });

    /* ==========================================================================
       MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerBtn.addEventListener('click', () => {
        const isExpanded = hamburgerBtn.getAttribute('aria-expanded') === 'true';
        hamburgerBtn.setAttribute('aria-expanded', !isExpanded);
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburgerBtn.setAttribute('aria-expanded', 'false');
            hamburgerBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       HEADER SCROLL STATE
       ========================================================================== */
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once in case user loads page scrolled down

    /* ==========================================================================
       HERO TYPING TEXT ANIMATION
       ========================================================================== */
    const typedTextEl = document.getElementById('typed-text');
    const phrases = ['Full Stack Engineer.', 'Creative Programmer.', 'Cloud Architect.', 'UI/UX Enthusiast.'];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    const typeAnimation = () => {
        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            typedTextEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
            typeSpeed = 50; // Faster deletion
        } else {
            typedTextEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
            typeSpeed = 100; // Normal typing
        }

        // Handle states
        if (!isDeleting && charIdx === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at the end of typing
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            typeSpeed = 500; // Pause before typing next phrase
        }

        setTimeout(typeAnimation, typeSpeed);
    };

    if (typedTextEl) {
        setTimeout(typeAnimation, 1000);
    }

    /* ==========================================================================
       SCROLLSPY ACTIVE NAV HIGHLIGHT
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    const scrollspy = () => {
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', scrollspy);

    /* ==========================================================================
       ANIMATED SKILL BARS (IntersectionObserver)
       ========================================================================== */
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetWidth = entry.target.style.width;
                // Temporarily set to 0 and re-animate for visual appeal
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = targetWidth;
                }, 50);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    /* ==========================================================================
       PROJECT CARD DYNAMIC FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from buttons, add to current
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Card transitions
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    /* ==========================================================================
       DYNAMIC AMBIENT GLOW MOUSE TRACKING
       ========================================================================== */
    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');
    
    // Check if device supports hover events (desktop) to avoid sluggishness on mobile
    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            
            // Subtly attract glows to cursor
            if (glow1) {
                glow1.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            }
            if (glow2) {
                glow2.style.transform = `translate(${-x * 0.1}px, ${-y * 0.1}px)`;
            }
        });
    }

    /* ==========================================================================
       CONTACT FORM VALIDATION & HANDLING
       ========================================================================== */
    const contactForm = document.getElementById('portfolio-contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Inputs
            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            let isValid = true;

            // Simple validation functions
            const setError = (element, hasError) => {
                const formGroup = element.closest('.form-group');
                if (hasError) {
                    formGroup.classList.add('has-error');
                    isValid = false;
                } else {
                    formGroup.classList.remove('has-error');
                }
            };

            const validateEmail = (email) => {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(String(email).toLowerCase());
            };

            // Name verification
            if (nameInput.value.trim() === '') {
                setError(nameInput, true);
            } else {
                setError(nameInput, false);
            }

            // Email verification
            if (emailInput.value.trim() === '' || !validateEmail(emailInput.value)) {
                setError(emailInput, true);
            } else {
                setError(emailInput, false);
            }

            // Message verification
            if (messageInput.value.trim() === '') {
                setError(messageInput, true);
            } else {
                setError(messageInput, false);
            }

            // Perform submission if forms are valid
            if (isValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Sending...</span> <i data-lucide="loader" class="animate-spin"></i>`;
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }

                // Simulate server request
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    
                    formStatus.textContent = 'Thank you! Your message was sent successfully.';
                    formStatus.className = 'form-status success';
                    
                    // Reset form
                    contactForm.reset();
                    
                    // Clear status after 5s
                    setTimeout(() => {
                        formStatus.textContent = '';
                        formStatus.className = 'form-status';
                    }, 5000);
                }, 2000);
            }
        });
    }

    /* ==========================================================================
       DYNAMIC FOOTER YEAR
       ========================================================================== */
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
