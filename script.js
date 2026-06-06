// ============================================================
//  ALGUCCI²O — script.js
// ============================================================

const nav       = document.getElementById('nav');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Nav: glassmorphism on scroll
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
    });
});

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Stagger delay for tech stages (must be set before observer)
document.querySelectorAll('.tech-stages .stage').forEach((stage, i) => {
    stage.style.transitionDelay = `${i * 0.12}s`;
});

// Intersection Observer — reveal animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============================================================
//  Scroll Rockets
// ============================================================

const ROCKET_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 58" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M14 2 Q21 7 21 16 L21 42 Q21 47 14 50 Q7 47 7 42 L7 16 Q7 7 14 2Z"/>
  <path d="M7 20 L2 27 L7 29"/>
  <path d="M21 20 L26 27 L21 29"/>
  <path d="M7 36 L1 46 L7 43"/>
  <path d="M21 36 L27 46 L21 43"/>
  <ellipse cx="14" cy="50" rx="5" ry="2.5"/>
  <circle cx="14" cy="21" r="3.5"/>
</svg>`;

const ROCKET_COLORS = [
    'rgba(200, 151, 90, VAL)',
    'rgba(74, 168, 216, VAL)',
    'rgba(245, 245, 247, VAL)',
];

let rocketThrottle = false;

function createRocket() {
    const el       = document.createElement('div');
    const size     = 18 + Math.random() * 22;
    const startX   = Math.random() * window.innerWidth;
    const startY   = Math.random() * window.innerHeight;
    const angle    = Math.random() * 360;
    const dist     = 160 + Math.random() * 260;
    const spins    = (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 3) * 360;
    const duration = 1.2 + Math.random() * 1.8;
    const color    = ROCKET_COLORS[Math.floor(Math.random() * ROCKET_COLORS.length)]
                        .replace('VAL', (0.55 + Math.random() * 0.45).toFixed(2));

    const rad      = angle * Math.PI / 180;
    const perpRad  = rad + Math.PI / 2;
    const curveMag = (Math.random() > 0.5 ? 1 : -1) * (60 + Math.random() * 90);
    const mx       = Math.cos(rad) * dist * 0.45 + Math.cos(perpRad) * curveMag;
    const my       = Math.sin(rad) * dist * 0.45 + Math.sin(perpRad) * curveMag;
    const ex       = Math.cos(rad) * dist;
    const ey       = Math.sin(rad) * dist;

    const id       = `r${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
    const styleEl  = document.createElement('style');
    styleEl.textContent = `@keyframes ${id} {
        0%   { transform: translate(0px,0px) rotate(${angle}deg) scale(0.35); opacity:1; }
        40%  { transform: translate(${mx}px,${my}px) rotate(${angle + spins * 0.4}deg) scale(1.1); opacity:0.9; }
        100% { transform: translate(${ex}px,${ey}px) rotate(${angle + spins}deg) scale(0.4); opacity:0; }
    }`;
    document.head.appendChild(styleEl);

    el.innerHTML     = ROCKET_SVG;
    el.style.cssText = `position:fixed;left:${startX - size / 2}px;top:${startY - size / 2}px;`
        + `width:${size}px;height:${(size * 58 / 28).toFixed(1)}px;color:${color};`
        + `pointer-events:none;z-index:9999;`
        + `animation:${id} ${duration}s cubic-bezier(0.25,0.46,0.45,0.94) forwards;`;

    document.body.appendChild(el);
    setTimeout(() => { el.remove(); styleEl.remove(); }, (duration + 0.15) * 1000);
}

window.addEventListener('scroll', () => {
    if (rocketThrottle) return;
    rocketThrottle = true;
    setTimeout(() => { rocketThrottle = false; }, 75);
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) setTimeout(createRocket, i * 35);
}, { passive: true });

// ============================================================
//  Waitlist form
document.getElementById('waitlistForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const input  = this.querySelector('input');
    const btn    = this.querySelector('button');

    btn.textContent  = 'YOU\'RE IN ✓';
    btn.disabled     = true;
    input.disabled   = true;
    input.value      = '';
    input.placeholder = 'Request confirmed.';
});
