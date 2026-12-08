const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();


// Filter featured mattresses by brand.
const filterButtons = document.querySelectorAll('.filter-chip');
const brandCards = document.querySelectorAll('.brand-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    brandCards.forEach(card => { card.hidden = selected !== 'all' && card.dataset.brand !== selected; });
  });
});

// Reflect the selected brand in the contact panel.
document.querySelectorAll('.brand-enquire').forEach(link => {
  link.addEventListener('click', () => {
    const brand = link.dataset.brandName;
    const heading = document.querySelector('.contact-panel h3');
    if (heading && brand) heading.textContent = `Enquire about ${brand} mattresses.`;
  });
});

// Filter the three premium mattress collections.
const collectionFilterButtons = document.querySelectorAll('.collection-filter');
const collectionCards = document.querySelectorAll('.premium-product-card');
collectionFilterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.collectionFilter;
    collectionFilterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    collectionCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.collection !== selected;
    });
  });
});


// Accessible homepage promotional slider.
(() => {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const dots = Array.from(slider.querySelectorAll('.hero-slider-dot'));
  const previous = slider.querySelector('.hero-slider-prev');
  const next = slider.querySelector('.hero-slider-next');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let timer = null;
  const interval = 6000;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function stopAutoplay() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || document.hidden) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), interval);
  }

  previous?.addEventListener('click', () => {
    showSlide(activeIndex - 1);
    startAutoplay();
  });
  next?.addEventListener('click', () => {
    showSlide(activeIndex + 1);
    startAutoplay();
  });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.goTo));
      startAutoplay();
    });
  });

  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', event => {
    if (!slider.contains(event.relatedTarget)) startAutoplay();
  });
  document.addEventListener('visibilitychange', startAutoplay);
  reducedMotion.addEventListener?.('change', startAutoplay);

  showSlide(0);
  startAutoplay();
})();


// Compact premium pillow collection slider.
(() => {
  const slider = document.querySelector('.pillow-product-slider');
  if (!slider) return;
  const track = slider.querySelector('.pillow-slider-track');
  const slides = Array.from(slider.querySelectorAll('.pillow-product-slide'));
  const dots = Array.from(slider.querySelectorAll('.pillow-slider-dot'));
  const previous = slider.querySelector('.pillow-slider-prev');
  const next = slider.querySelector('.pillow-slider-next');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let timer = null;
  const interval = 4500;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }
  function stopAutoplay() { if (timer) window.clearInterval(timer); timer = null; }
  function startAutoplay() {
    stopAutoplay();
    if (reducedMotion.matches || document.hidden) return;
    timer = window.setInterval(() => showSlide(activeIndex + 1), interval);
  }
  previous?.addEventListener('click', () => { showSlide(activeIndex - 1); startAutoplay(); });
  next?.addEventListener('click', () => { showSlide(activeIndex + 1); startAutoplay(); });
  dots.forEach(dot => dot.addEventListener('click', () => {
    showSlide(Number(dot.dataset.pillowSlide));
    startAutoplay();
  }));
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', startAutoplay);
  slider.addEventListener('focusin', stopAutoplay);
  slider.addEventListener('focusout', event => { if (!slider.contains(event.relatedTarget)) startAutoplay(); });
  document.addEventListener('visibilitychange', startAutoplay);
  reducedMotion.addEventListener?.('change', startAutoplay);
  let touchStartX = 0;
  slider.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].screenX; }, {passive:true});
  slider.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 45) { showSlide(activeIndex + (delta < 0 ? 1 : -1)); startAutoplay(); }
  }, {passive:true});
  showSlide(0);
  startAutoplay();
})();


// Shared accessible scroll-reveal motion for the homepage and About page.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;
  document.documentElement.classList.add('js-motion');
  const selectors = [
    '.section-heading', '.brand-heading', '.product-card', '.premium-product-card',
    '.brand-card', '.pillow-section-copy', '.pillow-product-slider', '.quality-section',
    '.about-story-label', '.about-story-content', '.about-stats > div',
    '.about-brands-heading', '.about-brand-card', '.about-custom-image',
    '.about-custom-copy', '.about-location-heading', '.location-card', '.about-final-cta'
  ];
  const elements = Array.from(document.querySelectorAll(selectors.join(',')));
  elements.forEach((element, index) => {
    element.classList.add('motion-reveal');
    if (element.matches('.product-card,.premium-product-card,.brand-card,.about-brand-card,.location-card,.about-stats > div')) {
      element.dataset.motionDelay = String((index % 4));
    }
  });
  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  elements.forEach(element => observer.observe(element));
})();


// Auto-scrolling customer testimonials carousel with manual controls.
(() => {
  const section = document.querySelector('.testimonials');
  const viewport = section?.querySelector('.testimonial-viewport');
  const track = section?.querySelector('.testimonial-grid');
  if (!section || !viewport || !track) return;
  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  const prev = section.querySelector('.testimonial-prev');
  const next = section.querySelector('.testimonial-next');
  const count = section.querySelector('.testimonial-count');
  const progress = section.querySelector('.testimonial-progress-bar');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer = null;
  const interval = 3800;

  function visibleCards() {
    if (window.matchMedia('(max-width: 600px)').matches) return 1;
    if (window.matchMedia('(max-width: 900px)').matches) return 2;
    return 3;
  }
  function maxIndex() { return Math.max(0, cards.length - visibleCards()); }
  function update() {
    index = Math.min(index, maxIndex());
    const card = cards[0];
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const step = card ? card.getBoundingClientRect().width + gap : 0;
    track.style.transform = `translate3d(-${index * step}px,0,0)`;
    const shown = Math.min(index + visibleCards(), cards.length);
    if (count) count.textContent = `${String(shown).padStart(2,'0')} / ${String(cards.length).padStart(2,'0')}`;
    if (progress) progress.style.width = `${(shown / cards.length) * 100}%`;
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index >= maxIndex();
  }
  function move(direction) {
    const max = maxIndex();
    index += direction;
    if (index > max) index = 0;
    if (index < 0) index = max;
    update();
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (reducedMotion.matches || document.hidden || cards.length <= visibleCards()) return;
    timer = window.setInterval(() => move(1), interval);
  }
  prev?.addEventListener('click', () => { move(-1); start(); });
  next?.addEventListener('click', () => { move(1); start(); });
  section.addEventListener('mouseenter', stop);
  section.addEventListener('mouseleave', start);
  section.addEventListener('focusin', stop);
  section.addEventListener('focusout', event => { if (!section.contains(event.relatedTarget)) start(); });
  document.addEventListener('visibilitychange', start);
  window.addEventListener('resize', () => { update(); start(); });
  reducedMotion.addEventListener?.('change', start);
  update();
  start();
})();


// Seamless auto-scrolling featured mattress brand strip.
(() => {
  const track = document.querySelector('.hero-brand-track');
  if (!track || track.dataset.loopReady) return;
  track.dataset.loopReady = 'true';
  Array.from(track.children).forEach(item => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });
})();


// Show the Book Now form three seconds after the page opens.
(() => {
  const modal = document.getElementById('booking-modal');
  const form = document.getElementById('booking-form');
  if (!modal || !form) return;
  let previousFocus = null;
  const openModal = () => {
    previousFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('booking-modal-open');
    window.setTimeout(() => document.getElementById('booking-name')?.focus(), 80);
  };
  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('booking-modal-open');
    previousFocus?.focus?.();
  };
  window.setTimeout(openModal, 3000);
  document.querySelectorAll('[data-booking-open]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      openModal();
    });
  });
  modal.querySelectorAll('[data-booking-close]').forEach(button => button.addEventListener('click', closeModal));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const location = form.elements.location.value.trim();
    const product = form.elements.product.value;
    const message = `Hello iBED Bahrain, I would like to make an enquiry.\n\nName: ${name}\nLocation: ${location}\nInterested in: ${product}\n\nPlease share the available options, details and prices. `;
    const whatsappUrl = `https://wa.me/97332332007?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    closeModal();
    form.reset();
  });
})();
