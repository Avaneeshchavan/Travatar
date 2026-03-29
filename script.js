/* ============================================================
   Travator — script.js
   Features:
   1. Language toggle (EN | मराठी) — 300ms fade, data-i18n
   2. Destination cards — drag to scroll horizontally
   3. Stats counter — count-up on scroll (Intersection Observer)
   4. Scroll reveal — Why Choose Us cards (Intersection Observer)
   5. Navbar — solid background after 80px scroll
   ============================================================ */

/* ──────────────────────────────────────────────────────────────
   1. BILINGUAL TOGGLE
   ────────────────────────────────────────────────────────────── */
const strings = {
  en: {
    /* Hero */
    'hero-badge-text': 'Trusted by 50,000+ Travellers',
    'hero-headline':   'Discover the World',
    'hero-accent':     'Your Way',
    'hero-subtitle':   'Handcrafted travel experiences that turn your dream destinations into unforgettable memories.',
    'label-dest':      '📍 Destination',
    'label-month':     '📅 Travel Month',
    'label-guests':    '👥 Guests',
    'search-btn-text': 'Explore',
    /* Why */
    'why-tag':    'Why Travator',
    'why-title':  'Travel Smarter, Live Better',
    'why-desc':   'We go beyond booking — crafting journeys that match your heart, budget and curiosity.',
    'wc1-title':  '200+ Destinations',
    'wc1-desc':   'From bustling cityscapes to serene island escapes — our curated network spans every corner of the globe.',
    'wc2-title':  'Premium Packages',
    'wc2-desc':   'Luxury experiences at competitive prices. Every package is handpicked by our travel experts for unmatched value.',
    'wc3-title':  'Safe & Secure',
    'wc3-desc':   'Travel worry-free with 24/7 support, comprehensive travel insurance, and verified local partners worldwide.',
    'wc4-title':  'Instant Booking',
    'wc4-desc':   'Confirm your dream holiday in minutes. Our AI-powered system finds the best deals and books instantly for you.',
    /* Destinations */
    'dest-tag':      'Explore',
    'dest-title':    'Popular Destinations',
    'dest-desc':     'Handpicked favourites loved by thousands of Travator adventurers.',
    'dest-view-all': 'View All →',
    /* Stats labels */
    'stat1-label': 'Happy Travellers',
    'stat2-label': 'Destinations',
    'stat3-label': 'Satisfaction Rate',
    'stat4-label': 'Years of Experience',
    /* Nav */
    'nav-home':         'Home',
    'nav-destinations': 'Destinations',
    'nav-packages':     'Packages',
    'nav-hotels':       'Hotels',
    'nav-blog':         'Blog',
    'nav-contact':      'Contact',
    'nav-book-now':     'Book Now',
    /* Footer */
    'footer-desc':             'Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.',
    'footer-company-title':    'Company',
    'footer-services-title':   'Services',
    'footer-newsletter-title': 'Stay in the Loop',
    'footer-newsletter-desc':  'Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.',
    'newsletter-btn-text':     'Subscribe',
    /* Footer company links */
    'fc-about':    'About Us',
    'fc-team':     'Our Team',
    'fc-careers':  'Careers',
    'fc-press':    'Press',
    'fc-partners': 'Partners',
    /* Footer service links */
    'fs-holiday':    'Holiday Packages',
    'fs-hotel':      'Hotel Booking',
    'fs-flight':     'Flight Booking',
    'fs-visa':       'Visa Assistance',
    'fs-insurance':  'Travel Insurance',
  },
  mr: {
    /* Hero */
    'hero-badge-text': '५०,०००+ प्रवाशांचा विश्वास',
    'hero-headline':   'जग शोधा',
    'hero-accent':     'तुमच्या पद्धतीने',
    'hero-subtitle':   'तुमच्या स्वप्नातील गंतव्यस्थाने अविस्मरणीय आठवणींमध्ये बदलणारे अनुभव.',
    'label-dest':      '📍 गंतव्य',
    'label-month':     '📅 प्रवासाचा महिना',
    'label-guests':    '👥 प्रवासी',
    'search-btn-text': 'शोधा',
    /* Why */
    'why-tag':    'ट्रॅव्हॅटर का?',
    'why-title':  'हुशारीने प्रवास करा, चांगले जगा',
    'why-desc':   'आम्ही केवळ बुकिंगच्या पलीकडे जातो — तुमच्या मनाला साजेशा प्रवासाची रचना करतो.',
    'wc1-title':  '२०० हून अधिक गंतव्ये',
    'wc1-desc':   'जगाच्या कानाकोपऱ्यांतून निवडलेली सर्वोत्तम ठिकाणे.',
    'wc2-title':  'प्रीमियम पॅकेजेस',
    'wc2-desc':   'स्पर्धात्मक किमतीत लक्झरी अनुभव. प्रत्येक पॅकेज तज्ञांनी निवडलेले.',
    'wc3-title':  'सुरक्षित प्रवास',
    'wc3-desc':   '२४/७ सहाय्य, विमा आणि विश्वसनीय स्थानिक भागीदारांसह निश्चिंत प्रवास.',
    'wc4-title':  'तत्काळ बुकिंग',
    'wc4-desc':   'मिनिटांमध्ये तुमची सुट्टी निश्चित करा. आमची AI प्रणाली सर्वोत्तम डील शोधते.',
    /* Destinations */
    'dest-tag':      'अन्वेषण करा',
    'dest-title':    'लोकप्रिय गंतव्ये',
    'dest-desc':     'हजारो ट्रॅव्हॅटर साहसींच्या आवडत्या ठिकाणांची निवड.',
    'dest-view-all': 'सर्व पहा →',
    /* Stats labels */
    'stat1-label': 'आनंदी प्रवासी',
    'stat2-label': 'गंतव्यस्थाने',
    'stat3-label': 'समाधान दर',
    'stat4-label': 'वर्षांचा अनुभव',
    /* Nav */
    'nav-home':         'मुखपृष्ठ',
    'nav-destinations': 'गंतव्ये',
    'nav-packages':     'पॅकेजेस',
    'nav-hotels':       'हॉटेल्स',
    'nav-blog':         'ब्लॉग',
    'nav-contact':      'संपर्क',
    'nav-book-now':     'आत्ताच बुक करा',
    /* Footer */
    'footer-desc':             'असाधारण प्रवास अनुभवांसाठी तुमचा विश्वासू साथीदार.',
    'footer-company-title':    'कंपनी',
    'footer-services-title':   'सेवा',
    'footer-newsletter-title': 'माहितीत राहा',
    'footer-newsletter-desc':  'एक्स्क्लुझिव्ह डील, प्रवास टिप्स आणि गंतव्य प्रेरणा थेट इनबॉक्समध्ये मिळवा.',
    'newsletter-btn-text':     'सदस्यता घ्या',
    /* Footer company links */
    'fc-about':    'आमच्याबद्दल',
    'fc-team':     'आमची टीम',
    'fc-careers':  'करिअर',
    'fc-press':    'प्रेस',
    'fc-partners': 'भागीदार',
    /* Footer service links */
    'fs-holiday':   'सुट्टी पॅकेजेस',
    'fs-hotel':     'हॉटेल बुकिंग',
    'fs-flight':    'विमान बुकिंग',
    'fs-visa':      'व्हिसा सहाय्य',
    'fs-insurance': 'प्रवास विमा',
  }
};

let currentLang = 'en';

function applyTranslations(lang) {
  const t = strings[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });
  /* Update lang-btn states */
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-mr').classList.toggle('active', lang === 'mr');
  document.getElementById('btn-en').setAttribute('aria-pressed', String(lang === 'en'));
  document.getElementById('btn-mr').setAttribute('aria-pressed', String(lang === 'mr'));
  document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
}

function setLang(lang) {
  if (lang === currentLang) return;
  currentLang = lang;

  /* 300ms opacity fade-out → swap → fade-in */
  document.body.style.transition = 'opacity 0.15s ease';
  document.body.style.opacity   = '0';

  setTimeout(() => {
    applyTranslations(lang);
    document.body.style.opacity = '1';
  }, 150);
}

/* Init EN on load */
document.addEventListener('DOMContentLoaded', () => applyTranslations('en'));


/* ──────────────────────────────────────────────────────────────
   2. DESTINATION CARDS — DRAG TO SCROLL
   ────────────────────────────────────────────────────────────── */
(function initDragScroll() {
  const slider = document.querySelector('.dest-scroll-wrapper');
  if (!slider) return;

  let isDown    = false;
  let startX    = 0;
  let scrollLeft = 0;
  let hasMoved  = false;

  slider.addEventListener('mousedown', e => {
    isDown     = true;
    hasMoved   = false;
    startX     = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
    slider.classList.add('is-dragging');
  });

  slider.addEventListener('mouseleave', () => {
    isDown = false;
    slider.classList.remove('is-dragging');
  });

  slider.addEventListener('mouseup', () => {
    isDown = false;
    slider.classList.remove('is-dragging');
  });

  slider.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x    = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.4;     /* drag speed multiplier */
    if (Math.abs(walk) > 4) hasMoved = true;
    slider.scrollLeft = scrollLeft - walk;
  });

  /* Prevent click on child cards after a drag */
  slider.addEventListener('click', e => {
    if (hasMoved) e.stopPropagation();
  }, true);
})();


/* ──────────────────────────────────────────────────────────────
   3. STATS COUNTER — COUNT-UP ON SCROLL
   ────────────────────────────────────────────────────────────── */
(function initStatsCounter() {
  const DURATION = 1500; /* ms */

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function countUp(el, target, suffix, prefix) {
    const start = performance.now();
    function frame(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / DURATION, 1);
      const value    = Math.round(easeOutQuart(progress) * target);
      el.textContent = prefix + value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* Each .stat-num element carries data-count, data-suffix, data-prefix */
  const statNums = document.querySelectorAll('.stat-num');
  let triggered  = false;

  const observer = new IntersectionObserver(entries => {
    if (triggered) return;
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        triggered = true;
        observer.disconnect();
        statNums.forEach(el => {
          const target = parseInt(el.getAttribute('data-count'), 10);
          const suffix = el.getAttribute('data-suffix') || '';
          const prefix = el.getAttribute('data-prefix') || '';
          countUp(el, target, suffix, prefix);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats');
  if (statsSection) observer.observe(statsSection);
})();


/* ──────────────────────────────────────────────────────────────
   4. SCROLL REVEAL — WHY CHOOSE US CARDS
   ────────────────────────────────────────────────────────────── */
(function initScrollReveal() {
  const cards = document.querySelectorAll('.why-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); /* fire once */
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
})();


/* ──────────────────────────────────────────────────────────────
   5. NAVBAR — SOLID BACKGROUND AFTER 80px
   ────────────────────────────────────────────────────────────── */
(function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); /* run once on load in case page is already scrolled */
})();
