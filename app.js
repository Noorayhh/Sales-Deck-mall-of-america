// Initialize Lucide Icons
lucide.createIcons();

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

document.addEventListener("DOMContentLoaded", () => {
    
    // --- Fullscreen/Slide-out Menu ---
    const menuTrigger = document.querySelector('.menu-trigger');
    const fullscreenMenu = document.querySelector('.fullscreen-menu');
    const menuOverlay = document.querySelector('.menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    function toggleMenu() {
        document.body.classList.toggle('menu-open');
        fullscreenMenu.classList.toggle('active');
    }

    menuTrigger.addEventListener('click', toggleMenu);
    menuOverlay.addEventListener('click', toggleMenu); // Close menu when clicking the background overlay

    // Close menu when link is clicked
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            toggleMenu();
            gsap.to(window, {
                duration: 1.2,
                scrollTo: { y: targetId, offsetY: 80 },
                ease: "power4.inOut"
            });
        });
    });

    // Scroll to action on main page buttons
    document.querySelectorAll('.scroll-to-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = btn.getAttribute('href');
            gsap.to(window, {
                duration: 1.2,
                scrollTo: { y: targetId, offsetY: 80 },
                ease: "power4.inOut"
            });
        });
    });

    // --- Interactive Tab System (Attractions) ---
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            // Remove active classes
            tabTriggers.forEach(t => t.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to current trigger
            trigger.classList.add('active');

            // Find matching pane
            const tabId = trigger.getAttribute('data-tab');
            const targetPane = document.getElementById(tabId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // --- Accordion System (Events) ---
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const title = item.querySelector('.accordion-title');
        title.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            accordionItems.forEach(i => i.classList.remove('active'));

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // --- GSAP Scroll Animations ---

    // 1. Hero Content Entrance Timeline
    const heroTl = gsap.timeline();
    heroTl.fromTo(".gold-badge", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.3 }
    )
    .fromTo(".hero-title-main", 
        { y: 40, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.8"
    )
    .fromTo(".hero-subtitle", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
        "-=0.9"
    )
    .fromTo(".hero-cta-group",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" },
        "-=0.8"
    )
    .fromTo(".hero-footer-stats",
        { opacity: 0 },
        { opacity: 1, duration: 1.5 },
        "-=0.5"
    );

    // 2. Numerical Counter Trigger (Stats Section)
    const counters = document.querySelectorAll('.counter-number');
    counters.forEach(counter => {
        const targetVal = parseFloat(counter.getAttribute('data-val'));
        
        ScrollTrigger.create({
            trigger: counter,
            start: "top 90%",
            once: true,
            onEnter: () => {
                gsap.to(counter, {
                    innerHTML: targetVal,
                    duration: 2.2,
                    ease: "power3.out",
                    snap: { innerHTML: targetVal % 1 === 0 ? 1 : 0.1 },
                    onUpdate: function() {
                        if (targetVal % 1 !== 0) {
                            counter.innerHTML = Number(this.targets()[0].innerHTML).toFixed(1);
                        }
                    }
                });
            }
        });
    });

    // 3. Smooth Fade-in Reveal for sections
    const fadeRevelations = document.querySelectorAll('.section-badge, .section-title-luxury, .section-desc-luxury, .demographic-card, .frame-decor, .leasing-card-luxury');
    fadeRevelations.forEach(el => {
        gsap.fromTo(el,
            { y: 40, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

});
