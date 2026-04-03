/* ============================================
   EMILIO BEAUFORT — GSAP ANIMATIONS + LOGIC
   ============================================ */

// Wait for DOM + GSAP to load
document.addEventListener('DOMContentLoaded', () => {

  // ==============================
  // GSAP PLUGIN REGISTRATION
  // ==============================
  gsap.registerPlugin(ScrollTrigger);


  // ==============================
  // SMOOTH SCROLL SETUP
  // ==============================
  // Natural browser scroll — no highjacking
  // ScrollTrigger handles all animated enters


  // ==============================
  // NAVBAR SCROLL BEHAVIOR
  // ==============================
  const navbar = document.getElementById('navbar');

  ScrollTrigger.create({
    start: 'top -80px',
    onUpdate: (self) => {
      if (self.scroll() > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    },
  });
  function setupPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    gsap.to(preloader, {
      opacity: 0,
      duration: 0.6,
      delay: 1.8,
      ease: 'power2.inOut',
      onComplete: () => {
        preloader.style.display = 'none';
        document.body.style.overflow = '';
      }
    });
    document.body.style.overflow = 'hidden';
  }
  
  // Actually initialize the preloader
  setupPreloader();

  // Mobile hamburger menu
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('nav-mobile-menu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });


  // ==============================
  // HERO ENTRANCE ANIMATIONS
  // ==============================
  const heroTl = gsap.timeline({ delay: 0.2 });

  heroTl
    .to('#hero-label', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
    })
    .to('#hero-line-1', {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: 'power3.out',
    }, '-=0.6')
    .to('#hero-line-2', {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: 'power3.out',
    }, '-=0.7')
    .to('#hero-subtext', {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power2.out',
    }, '-=0.6')
    .to('#hero-buttons', {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power2.out',
    }, '-=0.6')
    .to('#hero-stats', {
      opacity: 1,
      y: 0,
      duration: 0.85,
      ease: 'power2.out',
    }, '-=0.5')
    .to('#hero-image-wrapper', {
      opacity: 1,
      x: 0,
      duration: 1.2,
      ease: 'power3.out',
    }, '-=1.2');

  // Hero image initial state
  gsap.set('#hero-image-wrapper', { x: 40 });

  // Reset initial states for hero text elements
  gsap.set(['#hero-label', '#hero-line-1', '#hero-line-2', '#hero-subtext', '#hero-buttons', '#hero-stats'], {
    y: 30,
  });


  // ==============================
  // EDITORIAL SECTIONS — SCROLL REVEAL
  // ==============================

  // Image reveals
  document.querySelectorAll('.reveal-img').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.96, y: 30 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Text block reveals
  document.querySelectorAll('.reveal-text').forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });

  // Card reveals (staggered within grids)
  const cardGroups = {
    '.products-grid .reveal-card': '.products-grid',
    '.transform-grid .reveal-card': '.transform-grid',
    '.testimonials-grid .reveal-card': '.testimonials-grid',
  };

  Object.entries(cardGroups).forEach(([cardSelector, triggerSelector]) => {
    const cards = document.querySelectorAll(cardSelector);
    if (!cards.length) return;

    const trigger = document.querySelector(triggerSelector);
    if (!trigger) return;

    gsap.fromTo(cards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: trigger,
          start: 'top 82%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });


  // ==============================
  // EDITORIAL TEXT STAGGER
  // ==============================
  document.querySelectorAll('.editorial-text-inner').forEach((block) => {
    const label = block.querySelector('.editorial-label');
    const heading = block.querySelector('.editorial-heading');
    const bodies = block.querySelectorAll('.editorial-body, .savoir-features');
    const link = block.querySelector('.editorial-link');

    const elements = [label, heading, ...bodies, link].filter(Boolean);

    gsap.fromTo(elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: block,
          start: 'top 82%',
          end: 'top 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });


  // ==============================
  // CTA SECTION
  // ==============================
  const ctaInner = document.querySelector('.cta-inner');
  if (ctaInner) {
    const ctaElements = ctaInner.querySelectorAll('.cta-label, .cta-heading, .cta-subtext, .cta-buttons, .cta-contact-row');

    gsap.fromTo(ctaElements,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power3.out',
        stagger: 0.14,
        scrollTrigger: {
          trigger: ctaInner,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }


  // ==============================
  // HORIZONTAL DIVIDER LINES
  // ==============================
  document.querySelectorAll('.divider-line').forEach((line) => {
    gsap.fromTo(line,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.0,
        ease: 'power3.out',
        transformOrigin: 'left center',
        scrollTrigger: {
          trigger: line,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });


  // ==============================
  // TRUST BADGES STAGGER
  // ==============================
  const badges = document.querySelectorAll('.trust-badge');
  if (badges.length) {
    gsap.fromTo(badges,
      { opacity: 0, y: 20 },
      {
        opacity: 0.7,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.trust-badges',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }


  // ==============================
  // PRODUCT SWATCH INTERACTION
  // ==============================
  document.querySelectorAll('.product-card, .modal-container').forEach((container) => {
    container.querySelectorAll('.swatch').forEach((swatch) => {
      swatch.addEventListener('click', () => {
        const siblings = swatch.closest('.product-swatches, .modal-swatches')
          ?.querySelectorAll('.swatch');
        siblings?.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });
  });


  // ==============================
  // LENGTH BUTTONS (MODAL)
  // ==============================
  function initLengthButtons(container) {
    container.querySelectorAll('.length-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const siblings = btn.closest('.modal-lengths').querySelectorAll('.length-btn');
        siblings.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }


  // ==============================
  // PRODUCT MODAL
  // ==============================
  const products = {
    '1': {
      category: 'Clip-In Extensions',
      name: 'Lumière Naturelle',
      texture: 'Silky Straight · 100% Remy Human Hair',
      price: '₹4,500',
      bgClass: 'product-bg-1',
      description: 'Our flagship Lumière Naturelle clip-in set is crafted from the finest cuticle-aligned Remy human hair. Available in 7 meticulously curated shades, the seamless weft construction ensures an invisible blend with your natural hair for a red-carpet-worthy finish.',
      swatches: ['swatch-1', 'swatch-2', 'swatch-3', 'swatch-4'],
      lengths: ['14"', '16"', '18"', '20"', '22"', '24"'],
    },
    '2': {
      category: 'Tape-In Extensions',
      name: 'Velours Séamless',
      texture: 'Body Wave · 100% Remy Human Hair',
      price: '₹6,200',
      bgClass: 'product-bg-2',
      description: 'The Velours Séamless tape-in extensions redefine the standard for invisible application. Each weft is treated with a medical-grade adhesive that holds firmly for up to 8 weeks while remaining gentle enough to protect your natural hair.',
      swatches: ['swatch-1', 'swatch-2', 'swatch-5'],
      lengths: ['16"', '18"', '20"', '22"'],
    },
    '3': {
      category: 'Halo Extensions',
      name: 'Couronne Dorée',
      texture: 'Deep Wave · 100% Remy Human Hair',
      price: '₹5,800',
      bgClass: 'product-bg-3',
      description: 'The Couronne Dorée halo is our quickest transformation — simply place the invisible wire crown and feel the instant volume. No clips, no tape, no commitment. Just effortless luxury in under 60 seconds.',
      swatches: ['swatch-1', 'swatch-3', 'swatch-4', 'swatch-6'],
      lengths: ['18"', '20"', '22"', '24"'],
    },
  };

  const modalOverlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  function openModal(productId) {
    const p = products[productId];
    if (!p) return;

    const swatchHTML = p.swatches
      .map((cls, i) => `<button class="swatch ${cls}${i === 0 ? ' active' : ''}" aria-label="Shade ${i + 1}" title="Shade ${i + 1}"></button>`)
      .join('');

    const lengthHTML = p.lengths
      .map((l, i) => `<button class="length-btn${i === 0 ? ' active' : ''}">${l}</button>`)
      .join('');

    modalContent.innerHTML = `
      <div class="modal-img-panel ${p.bgClass}">
        <div style="font-family:'Playfair Display',serif;font-size:6rem;font-weight:700;opacity:0.12;color:#0A2EFF;letter-spacing:-0.05em;">EB</div>
      </div>
      <div class="modal-info-panel">
        <span class="product-category">${p.category}</span>
        <h2 class="product-name" style="font-family:'Playfair Display',serif;font-size:2rem;font-weight:600;color:#1A1A1A;margin-bottom:10px;">${p.name}</h2>
        <p class="product-texture">${p.texture}</p>
        <div class="modal-price">${p.price}</div>

        <div class="modal-section-label">Select Shade</div>
        <div class="modal-swatches product-swatches">${swatchHTML}</div>

        <div class="modal-section-label">Select Length</div>
        <div class="modal-lengths">${lengthHTML}</div>

        <p class="modal-description">${p.description}</p>

        <button class="modal-add-btn" onclick="alert('Thank you for your interest! Please contact us to place your order.')">
          Add to Cart — ${p.price}
        </button>
      </div>
    `;

    // Re-init interactions inside modal
    initLengthButtons(modalContent);
    modalContent.querySelectorAll('.swatch').forEach(swatch => {
      swatch.addEventListener('click', () => {
        const siblings = swatch.closest('.modal-swatches').querySelectorAll('.swatch');
        siblings.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
      });
    });

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Quick View buttons
  document.querySelectorAll('.product-quick-view, .product-add-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.product;
      openModal(id);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });


  // ==============================
  // SMOOTH ANCHOR SCROLL
  // ==============================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });


  // ==============================
  // HERO SCROLL INDICATOR FADE
  // ==============================
  const scrollIndicator = document.getElementById('hero-scroll');
  if (scrollIndicator) {
    gsap.to(scrollIndicator, {
      opacity: 0,
      scrollTrigger: {
        start: '100px top',
        end: '250px top',
        scrub: true,
      },
    });
  }


  // ==============================
  // ScrollTrigger refresh on load
  // ==============================
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });

});
