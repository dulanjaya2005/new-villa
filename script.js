/* ============================================================
   CEYLON LUXE — Premium Sri Lanka Tourism
   JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Loader ──────────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 800);
    });
    setTimeout(() => loader.classList.add('hidden'), 3000);
  }

  /* ── Navbar ──────────────────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      scrollTopBtn && scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  // Active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ── Hero Slider ─────────────────────────────────────────── */
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.hero-indicators button');
  let current = 0, sliderTimer;

  function goToSlide(n) {
    slides[current].classList.remove('active');
    indicators[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    indicators[current]?.classList.add('active');
  }

  if (slides.length) {
    sliderTimer = setInterval(() => goToSlide(current + 1), 5500);
    indicators.forEach((btn, i) => btn.addEventListener('click', () => {
      clearInterval(sliderTimer);
      goToSlide(i);
      sliderTimer = setInterval(() => goToSlide(current + 1), 5500);
    }));
  }

  /* ── Scroll Top ──────────────────────────────────────────── */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Scroll Reveal ───────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 0.1 + 's';
    observer.observe(el);
  });

  /* ── Counter Animation ───────────────────────────────────── */
  const counters = document.querySelectorAll('.stat-number[data-count]');
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        countObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current) + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }
  counters.forEach(c => countObserver.observe(c));

  /* ── Gallery Filters ─────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-full-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      galleryItems.forEach(item => {
        if (cat === 'all' || item.dataset.cat === cat) {
          item.style.display = '';
          setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          setTimeout(() => { item.style.display = 'none'; }, 300);
        }
      });
    });
  });

  /* ── Lightbox ────────────────────────────────────────────── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let lightboxImages = [];
  let lightboxIdx = 0;

  function openLightbox(images, idx) {
    lightboxImages = images;
    lightboxIdx = idx;
    lightboxImg.src = images[idx];
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox?.classList.remove('open');
    document.body.style.overflow = '';
  }
  function prevLightbox() {
    lightboxIdx = (lightboxIdx - 1 + lightboxImages.length) % lightboxImages.length;
    lightboxImg.src = lightboxImages[lightboxIdx];
  }
  function nextLightbox() {
    lightboxIdx = (lightboxIdx + 1) % lightboxImages.length;
    lightboxImg.src = lightboxImages[lightboxIdx];
  }

  if (lightbox) {
    document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lightboxPrev')?.addEventListener('click', prevLightbox);
    document.getElementById('lightboxNext')?.addEventListener('click', nextLightbox);
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
    document.addEventListener('keydown', e => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
    });
  }

  // Gallery items click
  const allGalleryItems = document.querySelectorAll('.gallery-full-item, .gallery-item[data-src]');
  allGalleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => {
      const srcs = [...allGalleryItems].map(i => i.dataset.src || i.querySelector('img')?.src);
      openLightbox(srcs, idx);
    });
  });

  // Gallery preview items
  document.querySelectorAll('.gallery-item').forEach((item, idx) => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.querySelector('img')?.src;
      if (src) openLightbox([src], 0);
    });
  });

  /* ── Booking Form Validation ─────────────────────────────── */
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'bName',    msg: 'Please enter your full name.' },
        { id: 'bEmail',   msg: 'Please enter a valid email.', regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
        { id: 'bPhone',   msg: 'Please enter your phone number.' },
        { id: 'bService', msg: 'Please select a service.' },
        { id: 'bDate',    msg: 'Please pick a travel date.' },
      ];

      fields.forEach(f => {
        const input = document.getElementById(f.id);
        const err   = document.getElementById(f.id + 'Err');
        if (!input) return;
        const val = input.value.trim();
        const bad = !val || (f.regex && !f.regex.test(val));
        input.classList.toggle('error', bad);
        if (err) { err.textContent = f.msg; err.classList.toggle('visible', bad); }
        if (bad) valid = false;
      });

      if (valid) {
        bookingForm.style.opacity = '0.5';
        setTimeout(() => {
          bookingForm.style.opacity = '1';
          bookingForm.reset();
          document.getElementById('successMsg')?.classList.add('visible');
          setTimeout(() => document.getElementById('successMsg')?.classList.remove('visible'), 5000);
        }, 1200);
      }
    });

    // Live clear errors
    bookingForm.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => {
        el.classList.remove('error');
        const err = document.getElementById(el.id + 'Err');
        if (err) err.classList.remove('visible');
      });
    });
  }

  /* ── Contact Form ────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      contactForm.style.opacity = '0.5';
      setTimeout(() => {
        contactForm.style.opacity = '1';
        contactForm.reset();
        document.getElementById('contactSuccess')?.classList.add('visible');
        setTimeout(() => document.getElementById('contactSuccess')?.classList.remove('visible'), 5000);
      }, 1000);
    });
  }

  /* ── Smooth Scroll for anchor links ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

});