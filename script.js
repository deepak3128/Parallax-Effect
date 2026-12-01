(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Parallax hero ---------- */
    const heroCopy = document.querySelector('.hero-copy');
    const leaf = document.getElementById('leaf');
    const hill1 = document.getElementById('hill1');
    const hill4 = document.getElementById('hill4');
    const hill5 = document.getElementById('hill5');
    const MAX_SCROLL = 500;
    let ticking = false;

    function move(element, x, y) {
        if (element) {
            element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        }
    }

    function updateParallax() {
        const value = Math.max(0, Math.min(window.scrollY, MAX_SCROLL));

        move(heroCopy, 0, value * 2.5);
        move(leaf, value * 1.5, value * -1.5);
        move(hill5, value * 1.5, 0);
        move(hill4, value * -1.5, 0);
        move(hill1, 0, value);
    }

    function updateActiveNav() {
        const links = Array.from(document.querySelectorAll('.navigation a'));
        const sections = links
            .map((link) => document.querySelector(link.getAttribute('href')))
            .filter(Boolean);

        let currentId = sections.length ? sections[0].id : '';

        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 180 && rect.bottom > 180) {
                currentId = section.id;
            }
        });

        links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    }

    function onScroll() {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
            if (!prefersReducedMotion) updateParallax();
            updateActiveNav();
            ticking = false;
        });
    }

    if (!prefersReducedMotion) {
        updateParallax();
    }
    updateActiveNav();
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ---------- Mobile navigation ---------- */
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.menu-toggle');

    function closeMenu() {
        if (!header || !menuToggle) return;
        header.classList.remove('nav-open');
        menuToggle.setAttribute('aria-expanded', 'false');
    }

    if (menuToggle && header) {
        menuToggle.addEventListener('click', () => {
            const isOpen = header.classList.toggle('nav-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        });

        header.querySelectorAll('.navigation a').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMenu();
        });
    }

    /* ---------- Contact form ---------- */
    const form = document.querySelector('.contact-form form');

    if (form) {
        const status = form.querySelector('.form-status');

        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const data = new FormData(form);
            const name = String(data.get('name') || '').trim();
            const email = String(data.get('email') || '').trim();
            const message = String(data.get('message') || '').trim();

            if (!status) return;

            if (!name || !email || !message) {
                status.textContent = 'Please fill in all fields before sending.';
                status.className = 'form-status error';
                return;
            }

            status.textContent = `Thanks, ${name}! This demo has no backend yet — connect a mail service to deliver your message.`;
            status.className = 'form-status success';
            form.reset();
        });
    }

    /* ---------- Footer year ---------- */
    const year = document.getElementById('year');
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
})();
