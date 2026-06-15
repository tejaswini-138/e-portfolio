document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       THEME TOGGLER (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load saved theme or fall back to system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersLight) {
        htmlElement.setAttribute('data-theme', 'light');
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
    }

    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });


    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    const navToggleBtn = document.getElementById('nav-toggle');
    const navbarMenu = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        navToggleBtn.classList.toggle('active');
        navbarMenu.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
    };

    const closeMenu = () => {
        navToggleBtn.classList.remove('active');
        navbarMenu.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
    };

    navToggleBtn.addEventListener('click', toggleMenu);

    // Close menu when clicking navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu when clicking outside of navbar area
    document.addEventListener('click', (e) => {
        if (navbarMenu.classList.contains('active') && 
            !navbarMenu.contains(e.target) && 
            !navToggleBtn.contains(e.target)) {
            closeMenu();
        }
    });


    /* ==========================================================================
       SCROLL PROGRESS BAR & ACTIVE SECTION MARKER
       ========================================================================== */
    const scrollProgressBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section');

    const trackScrollProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        scrollProgressBar.style.width = `${scrollPercent}%`;
    };

    const markActiveNavLink = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // offset header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', () => {
        trackScrollProgress();
        markActiveNavLink();
    });


    /* ==========================================================================
       TYPING EFFECT ON HERO SECTION
       ========================================================================== */
    const typingTextEl = document.getElementById('typing-text');
    const phrases = [
        "Artificial Intelligence Student.",
        "Data Science Enthusiast.",
        "Python & C Developer.",
        "REVA University Student.",
        "Future AI Engineer."
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const playTypingEffect = () => {
        const currentPhrase = phrases[phraseIdx];
        
        if (isDeleting) {
            typingTextEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingTextEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let runTimeout = isDeleting ? 40 : 80;

        if (!isDeleting && charIdx === currentPhrase.length) {
            // Finished typing word, wait before deleting
            runTimeout = 1800;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            // Finished deleting word, move to next word
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
            runTimeout = 500;
        }

        setTimeout(playTypingEffect, runTimeout);
    };

    if (typingTextEl) {
        setTimeout(playTypingEffect, 1000);
    }


    /* ==========================================================================
       INTERSECTION OBSERVER - SCROLL REVEALS & SKILL FILL & STAT COUNTER
       ========================================================================== */
    
    // 1. General Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Animated Skills Progress Bar filling
    const skillSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const animateSkills = () => {
        skillBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.width = progress;
        });
    };

    if (skillSection) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkills();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        skillsObserver.observe(skillSection);
    }

    // 3. Stats Counter Increments
    const statsSection = document.querySelector('.stats-section');
    const statCounters = document.querySelectorAll('.stat-number');

    const animateStats = () => {
        statCounters.forEach(counter => {
            const targetVal = parseInt(counter.getAttribute('data-target'), 10);
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateNumber = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad formula
                const easeValue = progress * (2 - progress);
                const currentVal = Math.floor(easeValue * targetVal);
                
                counter.textContent = currentVal;

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    counter.textContent = targetVal;
                }
            };
            requestAnimationFrame(updateNumber);
        });
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        
        statsObserver.observe(statsSection);
    }


    /* ==========================================================================
       PROJECTS FILTERING SYSTEM
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Switch active classes
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Animate card transition
                card.style.transform = 'scale(0.85)';
                card.style.opacity = '0';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        // Trigger reflow/repaint to ensure animation plays
                        card.offsetHeight;
                        card.style.transform = 'scale(1)';
                        card.style.opacity = '1';
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });


    /* ==========================================================================
       SCROLL-TO-TOP BUTTON
       ========================================================================== */
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.add('active');
        } else {
            scrollToTopBtn.classList.remove('active');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* ==========================================================================
       CONTACT FORM VALIDATION & INTERACTIVE TOAST
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const toastMessage = document.getElementById('form-toast');

    const validateField = (element, errorElement, errorMessage) => {
        const parent = element.closest('.form-group');
        let isValid = true;

        if (element.value.trim() === '') {
            isValid = false;
        } else if (element.type === 'email') {
            // Standard simple regex for email patterns
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(element.value.trim());
        }

        if (!isValid) {
            parent.classList.add('error');
            errorElement.textContent = errorMessage;
        } else {
            parent.classList.remove('error');
        }

        return isValid;
    };

    if (contactForm) {
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');

        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        // Real-time blur inputs clean errors
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
            input.addEventListener('blur', () => {
                const parent = input.closest('.form-group');
                parent.classList.remove('error');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform form validations
            const isNameValid = validateField(nameInput, nameError, 'Please enter your name');
            const isEmailValid = validateField(emailInput, emailError, 'Please enter a valid email address');
            const isSubjectValid = validateField(subjectInput, subjectError, 'Please enter a subject');
            const isMessageValid = validateField(messageInput, messageError, 'Please enter your message');

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                const submitBtn = document.getElementById('submit-btn');
                const initialBtnText = submitBtn.innerHTML;

                // Simple loading state
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-circle-notch fa-spin"></i>';

                setTimeout(() => {
                    // Success, open custom toast message
                    toastMessage.classList.add('active');
                    contactForm.reset();

                    // Revert submit btn
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = initialBtnText;

                    // Close success toast after 4 seconds
                    setTimeout(() => {
                        toastMessage.classList.remove('active');
                    }, 4000);
                }, 1200);
            }
        });
    }
});
