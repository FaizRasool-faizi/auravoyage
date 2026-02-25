/**
 * AuraVoyage | Core JavaScript V2.0
 * Architecture: Vanilla JS (ES6+)
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll Reveal Engine (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" 
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 4. Animated Number Counters
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                runCounters();
                hasCounted = true; 
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    if (counters.length > 0) {
        counterObserver.observe(document.querySelector('.stats-section'));
    }

    function runCounters() {
        counters.forEach(counter => {
            counter.innerText = '0';
            
            const updateCounter = () => {
                const target = +counter.getAttribute('data-target');
                const c = +counter.innerText;
                const increment = target / 100;
                
                if (c < target) {
                    counter.innerText = `${Math.ceil(c + increment)}`;
                    setTimeout(updateCounter, 20);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCounter();
        });
    }

    // 5. Hardware-Accelerated Parallax Engine
    const heroBg = document.getElementById('hero-bg');
    const heroContent = document.querySelector('.hero-content');
    
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateParallax = () => {
        // Only run calculations if the hero is visible (saves CPU)
        if (lastScrollY < window.innerHeight) {
            // Background moves slightly slower than user scrolls
            const yPosBg = lastScrollY * 0.4;
            // Text moves down and fades out
            const yPosText = lastScrollY * 0.3;
            const textOpacity = 1 - (lastScrollY / 500);

            // Use translate3d to force GPU acceleration
            if(heroBg) heroBg.style.transform = `translate3d(0, ${yPosBg}px, 0) scale(1.05)`;
            if(heroContent) {
                heroContent.style.transform = `translate3d(0, ${yPosText}px, 0)`;
                heroContent.style.opacity = textOpacity > 0 ? textOpacity : 0;
            }
        }
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }, { passive: true }); // passive listener for scroll performance

    // Trigger initial calculation
    updateParallax();
});