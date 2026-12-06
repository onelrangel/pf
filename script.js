// ===== LOADER =====
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loader').classList.add('hidden'), 800);
});

// ===== MENÚ MÓVIL =====
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    sidebar.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        sidebar.classList.remove('active');
    });
});

// ===== NAV ACTIVO AL SCROLL =====
window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight / 3;
    document.querySelectorAll('section[id]').forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        }
    });
});

// ===== LIGHTBOX CON SOPORTE TÁCTIL (SWIPE) =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

let currentGroupImages = [];
let currentIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

function openLightbox(element) {
    const groupContainer = element.closest('.group-layout');
    const images = groupContainer.querySelectorAll('img');
    currentGroupImages = Array.from(images);
    currentIndex = currentGroupImages.indexOf(element.querySelector('img'));
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function updateLightboxContent() {
    const img = currentGroupImages[currentIndex];
    lightboxImg.src = img.src;
    const groupTitle = img.closest('.gallery-group').querySelector('.group-title');
    lightboxCaption.textContent = `${groupTitle ? groupTitle.textContent : ''} · ${currentIndex + 1} / ${currentGroupImages.length}`;
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentGroupImages.length;
    updateLightboxContent();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + currentGroupImages.length) % currentGroupImages.length;
    updateLightboxContent();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Botones del lightbox
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
document.getElementById('lightboxNext').addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });

// Cerrar al tocar fuera de la imagen
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxImg) closeLightbox();
});

// ===== DETECTAR DESLIZAMIENTO (SWIPE) EN MÓVIL =====
lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const swipeThreshold = 50; // Mínimo de píxeles para considerar un swipe
    if (touchEndX < touchStartX - swipeThreshold) {
        nextImage(); // Deslizar a la izquierda = siguiente foto
    }
    if (touchEndX > touchStartX + swipeThreshold) {
        prevImage(); // Deslizar a la derecha = foto anterior
    }
}

// Navegación con teclado (PC)
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// ===== REVEAL AL SCROLL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.gallery-section, .about-section, .gallery-group').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});

// ===== PARALLAX HERO =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero-bg');
    if (hero) hero.style.transform = `scale(1.1) translateY(${window.scrollY * 0.3}px)`;
});