document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileMenu.classList.contains('hidden')) {
            icon.setAttribute('data-lucide', 'menu');
        } else {
            icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
    });

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuToggle.querySelector('i').setAttribute('data-lucide', 'menu');
            lucide.createIcons();
        });
    });

    // Hero Stars
    const heroStarsContainer = document.getElementById('hero-stars');
    for (let i = 0; i < 5; i++) {
        const star = document.createElement('i');
        star.setAttribute('data-lucide', 'star');
        star.className = 'h-3.5 w-3.5 fill-[hsl(var(--accent))] text-[hsl(var(--accent))]';
        heroStarsContainer.appendChild(star);
    }
    lucide.createIcons();

    // Testimonials Data and Injection
  
   

    const testimonialContainer = document.getElementById('testimonial-container');
    testimonials.forEach(t => {
        const initials = t.name.split(' ').map(n => n[0]).join('');
        const card = document.createElement('div');
        card.className = 'relative rounded-2xl bg-card border border-border p-8 transition-shadow hover:shadow-md';
        card.innerHTML = `
            <i data-lucide="quote" class="absolute top-6 right-6 h-8 w-8 text-primary/20"></i>
            <div class="flex gap-1 star-container"></div>
            <p class="mt-4 text-base leading-relaxed text-foreground">"${t.quote}"</p>
            <div class="mt-6 flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    ${initials}
                </div>
                <div>
                    <p class="text-sm font-semibold text-foreground">${t.name}</p>
                    <p class="text-xs text-muted-foreground">${t.role}</p>
                </div>
            </div>
        `;

        const starContainer = card.querySelector('.star-container');
        for (let i = 0; i < t.rating; i++) {
            const star = document.createElement('i');
            star.setAttribute('data-lucide', 'star');
            star.className = 'h-4 w-4 fill-[hsl(var(--accent))] text-[hsl(var(--accent))]';
            starContainer.appendChild(star);
        }

        testimonialContainer.appendChild(card);
    });
    lucide.createIcons();

    function openModal(container) {
  const img = container.querySelector('img');
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');

  modalImg.src = img.src;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}
    // Gallery Lightbox
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxContainer = document.getElementById('lightbox-container');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const src = item.getAttribute('data-src');
            lightboxImg.src = src;
            lightbox.classList.remove('hidden');
            setTimeout(() => {
                lightboxContainer.classList.remove('scale-95');
                lightboxContainer.classList.add('scale-100');
            }, 10);
        });
    });

    const closeLightbox = () => {
        lightboxContainer.classList.remove('scale-100');
        lightboxContainer.classList.add('scale-95');
        setTimeout(() => {
            lightbox.classList.add('hidden');
        }, 300);
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });

    // Copyright Year
    document.getElementById('year').textContent = new Date().getFullYear();
    document.querySelectorAll('.before-after').forEach(container => {
  const afterImg = container.querySelector('.after-img');
  const divider = container.querySelector('.divider');

  let dragging = false;

  divider.addEventListener('mousedown', () => dragging = true);
  window.addEventListener('mouseup', () => dragging = false);

  container.addEventListener('mousemove', e => {
    if (!dragging) return;

    const rect = container.getBoundingClientRect();
    let x = e.clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));

    afterImg.style.width = `${x}px`;
    divider.style.left = `${x}px`;
  });
});

});
