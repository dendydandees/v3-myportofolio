(function () {
  const isMobile = window.matchMedia('(hover: none), (max-width: 768px)').matches;

  /* ============================================================
     MOBILE MENU TOGGLE
     ============================================================ */
  const menuBtn = document.getElementById('menu-btn');
  const menuOverlay = document.getElementById('menu-overlay');

  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('active');
      menuOverlay.classList.toggle('active');
      document.body.style.overflow = menuOverlay.classList.contains('active') ? 'hidden' : '';
    });

    menuOverlay.querySelectorAll('.menu-overlay-link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============================================================
     SMOOTH SCROLL FOR ANCHOR LINKS
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ============================================================
     GSAP SCROLLTRIGGER ANIMATIONS
     ============================================================ */
  function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    const heroHeadline = document.querySelector('.hero-headline');
    const heroMeta = document.querySelector('.hero-meta');

    const heroTl = gsap.timeline();

    if (heroHeadline) {
      heroTl.from(heroHeadline.children, {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
      });
    }

    if (heroMeta) {
      heroTl.from(heroMeta.children, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out'
      }, '-=0.3');
    }

    const manifestoEls = document.querySelectorAll('.manifesto-text p');
    manifestoEls.forEach(el => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    gsap.from('.manifesto-label', {
      scrollTrigger: {
        trigger: '.manifesto-label',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    });

    gsap.from('.category-title', {
      scrollTrigger: {
        trigger: '.category-divider',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      x: -60,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out'
    });

    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.12,
        ease: 'power3.out'
      });
    });

    const editorialEls = document.querySelectorAll('.editorial-quote, .editorial-text');
    editorialEls.forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: '.editorial',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: i * 0.15,
        ease: 'power3.out'
      });
    });

    const footerCols = document.querySelectorAll('.footer-col');
    footerCols.forEach((col, i) => {
      gsap.from(col, {
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: 'power2.out'
      });
    });

    gsap.from('.footer-ghost', {
      scrollTrigger: {
        trigger: '.footer-bottom',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }

  /* ============================================================
     PARALLAX TILT ON PRODUCT CARDS (DESKTOP)
     ============================================================ */
  function initProductTilt() {
    if (isMobile) return;

    document.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const img = card.querySelector('.product-img-inner, .product-img-placeholder');
        if (img) {
          img.style.transform = `scale(1.05) translate(${x * -8}px, ${y * -8}px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        const img = card.querySelector('.product-img-inner, .product-img-placeholder');
        if (img) {
          img.style.transform = '';
        }
      });
    });
  }

  /* ============================================================
     NEWSLETTER SUBMIT
     ============================================================ */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input && input.value.trim()) {
        input.value = '';
        input.placeholder = 'Thank you.';
        setTimeout(() => {
          input.placeholder = 'Your email address';
        }, 2000);
      }
    });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    initProductTilt();
    if (typeof gsap !== 'undefined') {
      initAnimations();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
