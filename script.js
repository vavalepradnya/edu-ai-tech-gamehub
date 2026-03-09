document.addEventListener('DOMContentLoaded', () => {
    // Brand Orbit Animation Logic
    const orbitItems = document.querySelectorAll('.orbit-item');
    const finalBrand = document.querySelector('.final-brand-content');

    // Run orbit for 4 seconds, then converge
    setTimeout(() => {
        orbitItems.forEach(item => {
            item.classList.add('converge');
        });
        
        // After items converge (1.5s transition), show final brand
        setTimeout(() => {
            finalBrand.classList.add('visible');
        }, 800);
    }, 4000);

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.replace('fa-bars', 'fa-times');
            } else {
                icon.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Close mobile menu when a link is clicked
        const navLinksItems = document.querySelectorAll('.nav-links a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const icon = menuBtn.querySelector('i');
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            });
        });
    }

    // Navbar Background Change on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.height = '70px';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.height = '80px';
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Apply animations to sections and cards
    const animatedElements = document.querySelectorAll('section, .card, .about-image, .hero-image');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Custom Popup Modal Logic
    const modal = document.getElementById('contactModal');
    const cardBtns = document.querySelectorAll('.card-btn');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-btn');

    // Function to play notification sound
    const playPopSound = () => {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine'; // Professional soft sound
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); // High pitch for "ping"
        oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);

        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.3);
    };

    if (modal) {
        cardBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Reset modal content to default in case it was used for success message
                const modalTitle = modal.querySelector('h3');
                const modalBody = modal.querySelector('.modal-body p');
                if (modalTitle) modalTitle.textContent = 'Information';
                if (modalBody) modalBody.textContent = 'Please contact us or email us to request a demo or learn more. Our team will guide you and provide all the necessary details.';
                
                // Show modal with a slight delay for better UX
                setTimeout(() => {
                    modal.classList.add('show');
                    playPopSound();
                }, 300);
            });
        });

        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.classList.remove('show');
            });
        });

        // Close modal when clicking outside content
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('show');
            }
        });
    }

    // Hero Image Slider with Touch Support
    const slider = document.querySelector('.hero-slider');
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;
    let slideInterval;
    let touchStartX = 0;
    let touchEndX = 0;

    const showSlide = (n) => {
        if (slides.length === 0) return;
        slides[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    const startSlideShow = () => {
        if (slides.length > 0) {
            slideInterval = setInterval(nextSlide, 5000);
        }
    };

    const stopSlideShow = () => {
        clearInterval(slideInterval);
    };

    if (slides.length > 0) {
        startSlideShow();

        // Touch Events for Swipe
        if (slider) {
            slider.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
                stopSlideShow();
            }, { passive: true });

            slider.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
                startSlideShow();
            }, { passive: true });

            const handleSwipe = () => {
                const swipeDistance = touchEndX - touchStartX;
                if (swipeDistance > 50) {
                    prevSlide();
                } else if (swipeDistance < -50) {
                    nextSlide();
                }
            };
        }
    }
});

// Add CSS for fade-in animations via JS (to keep CSS cleaner if JS is disabled)
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease-out, transform 0.8s ease-out;
    }
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    .card.fade-in {
        transition-delay: 0.2s;
    }
`;
document.head.appendChild(style);
