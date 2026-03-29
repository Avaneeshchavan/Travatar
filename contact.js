/* ════════════════════════════════════════════════════════════
   Contact & FAQ — contact.js
   Features:
   1. Bilingual toggle (EN | मराठी)
   2. Contact form validation + submit
   3. FAQ accordion tabs
   4. Live chat bubble
   5. Newsletter confetti
   ════════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────────
   1. BILINGUAL STRINGS
   ────────────────────────────────────────────────────────────── */
const strings = {
    en: {
        'nav-home': 'Home', 'nav-destinations': 'Destinations', 'nav-packages': 'Packages',
        'nav-hotels': 'Hotels', 'nav-blog': 'Blog', 'nav-contact': 'Contact', 'nav-book-now': 'Book Now',
        'contact-hero-title': 'Get in Touch',
        'contact-hero-sub': 'We\'re here to help plan your perfect escape',
        'form-title': 'Send a Message',
        'form-name': 'Full Name', 'form-email': 'Email', 'form-phone': 'Phone',
        'form-subject': 'Subject', 'form-message': 'Message', 'form-attach': 'Attach a file',
        'form-select-default': 'Select a topic', 'form-opt-trip': 'Trip Planning',
        'form-opt-budget': 'Budget Help', 'form-opt-tech': 'Technical Issue',
        'form-opt-partner': 'Partnership', 'form-opt-other': 'Other',
        'err-name': 'Please enter your name', 'err-email': 'Enter a valid email',
        'err-phone': 'Enter a valid 10-digit number', 'err-subject': 'Please select a subject',
        'err-message': 'Please enter a message',
        'form-send': 'Send Message ✈️',
        'success-title': 'Message Sent!', 'success-desc': 'We\'ll get back within 24 hours',
        'info-email-label': 'Email', 'info-phone-label': 'Phone', 'info-office-label': 'Office',
        'map-open': 'Open in Maps →',
        'faq-title': 'Frequently Asked Questions',
        'faq-tab-general': 'General', 'faq-tab-planning': 'Planning', 'faq-tab-payments': 'Payments',
        'faq-g1-q': 'What is Travator?',
        'faq-g1-a': 'Travator is an AI-powered travel platform that helps you plan, book, and experience your dream vacations effortlessly.',
        'faq-g2-q': 'Is Travator free to use?',
        'faq-g2-a': 'Yes! Browsing destinations, using the trip planner, and getting quotes is completely free. You only pay when you book.',
        'faq-g3-q': 'How do I create an account?',
        'faq-g3-a': 'Click \'Book Now\' and follow the simple sign-up process. You can also sign in with Google or Apple ID.',
        'faq-g4-q': 'Which destinations do you cover?',
        'faq-g4-a': 'We cover 200+ destinations across Asia, Europe, Americas, Africa, and Oceania with curated local experiences.',
        'faq-g5-q': 'Can I contact support 24/7?',
        'faq-g5-a': 'Absolutely! Our support team is available round the clock via chat, email, and phone.',
        'faq-p1-q': 'How does the AI trip planner work?',
        'faq-p1-a': 'Enter your interests, budget, and dates — our AI generates a personalized itinerary with hotels, activities, and transport in seconds.',
        'faq-p2-q': 'Can I customize a package?',
        'faq-p2-a': 'Yes, every package is fully customizable. Swap hotels, add activities, or extend your stay with a few clicks.',
        'faq-p3-q': 'Do you handle visas?',
        'faq-p3-a': 'We provide visa guidance and can connect you with our partner agencies for hassle-free visa processing.',
        'faq-p4-q': 'What about travel insurance?',
        'faq-p4-a': 'We offer comprehensive travel insurance add-ons covering medical, cancellation, and baggage protection.',
        'faq-p5-q': 'Can I plan group trips?',
        'faq-p5-a': 'Absolutely! Our group trip feature lets you coordinate with friends, split costs, and vote on activities together.',
        'faq-pay1-q': 'What payment methods do you accept?',
        'faq-pay1-a': 'We accept UPI, credit/debit cards, net banking, wallets, and EMI options through Razorpay.',
        'faq-pay2-q': 'Is my payment information secure?',
        'faq-pay2-a': 'Yes. All transactions are encrypted with 256-bit SSL and processed through PCI-DSS compliant gateways.',
        'faq-pay3-q': 'What is the cancellation policy?',
        'faq-pay3-a': 'Free cancellation up to 48 hours before departure. Partial refunds apply for later cancellations depending on the package.',
        'faq-pay4-q': 'Can I pay in installments?',
        'faq-pay4-a': 'Yes! We offer no-cost EMI options on select credit cards for bookings above ₹15,000.',
        'faq-pay5-q': 'How do refunds work?',
        'faq-pay5-a': 'Refunds are processed within 5–7 business days to the original payment method after approval.',
        'nl-title': 'Get Travel Inspiration Weekly',
        'nl-subscribe': 'Subscribe', 'nl-success': '✓ You\'re on the list!',
        'chat-online': 'Online',
        'footer-desc': 'Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.',
        'footer-company-title': 'Company', 'footer-services-title': 'Services',
        'footer-newsletter-title': 'Stay in the Loop',
        'footer-newsletter-desc': 'Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.',
        'newsletter-btn-text': 'Subscribe',
        'fc-about': 'About Us', 'fc-team': 'Our Team', 'fc-careers': 'Careers', 'fc-press': 'Press', 'fc-partners': 'Partners',
        'fs-holiday': 'Holiday Packages', 'fs-hotel': 'Hotel Booking', 'fs-flight': 'Flight Booking', 'fs-visa': 'Visa Assistance', 'fs-insurance': 'Travel Insurance',
    },
    mr: {
        'nav-home': 'मुखपृष्ठ', 'nav-destinations': 'गंतव्ये', 'nav-packages': 'पॅकेजेस',
        'nav-hotels': 'हॉटेल्स', 'nav-blog': 'ब्लॉग', 'nav-contact': 'संपर्क', 'nav-book-now': 'आत्ताच बुक करा',
        'contact-hero-title': 'संपर्क करा',
        'contact-hero-sub': 'तुमचा परिपूर्ण प्रवास नियोजित करण्यासाठी आम्ही येथे आहोत',
        'form-title': 'संदेश पाठवा',
        'form-name': 'पूर्ण नाव', 'form-email': 'ईमेल', 'form-phone': 'फोन',
        'form-subject': 'विषय', 'form-message': 'संदेश', 'form-attach': 'फाइल जोडा',
        'form-select-default': 'विषय निवडा', 'form-opt-trip': 'प्रवास नियोजन',
        'form-opt-budget': 'बजेट मदत', 'form-opt-tech': 'तांत्रिक समस्या',
        'form-opt-partner': 'भागीदारी', 'form-opt-other': 'इतर',
        'err-name': 'कृपया नाव प्रविष्ट करा', 'err-email': 'वैध ईमेल प्रविष्ट करा',
        'err-phone': 'वैध १० अंकी क्रमांक प्रविष्ट करा', 'err-subject': 'कृपया विषय निवडा',
        'err-message': 'कृपया संदेश प्रविष्ट करा',
        'form-send': 'संदेश पाठवा ✈️',
        'success-title': 'संदेश पाठवला!', 'success-desc': 'आम्ही २४ तासांच्या आत उत्तर देऊ',
        'info-email-label': 'ईमेल', 'info-phone-label': 'फोन', 'info-office-label': 'कार्यालय',
        'map-open': 'मॅप्स मध्ये उघडा →',
        'faq-title': 'वारंवार विचारले जाणारे प्रश्न',
        'faq-tab-general': 'सामान्य', 'faq-tab-planning': 'नियोजन', 'faq-tab-payments': 'पेमेंट',
        'faq-g1-q': 'Travator म्हणजे काय?',
        'faq-g1-a': 'Travator हे AI-आधारित प्रवास प्लॅटफॉर्म आहे जे तुम्हाला तुमच्या स्वप्नातील सुट्ट्यांचे नियोजन, बुकिंग आणि अनुभव सहजपणे करण्यात मदत करते.',
        'faq-g2-q': 'Travator वापरणे विनामूल्य आहे का?',
        'faq-g2-a': 'होय! गंतव्यस्थाने ब्राउझ करणे, ट्रिप प्लॅनर वापरणे आणि कोट्स मिळवणे पूर्णपणे विनामूल्य आहे.',
        'faq-g3-q': 'खाते कसे तयार करावे?',
        'faq-g3-a': '\'Book Now\' वर क्लिक करा आणि सोप्या साइन-अप प्रक्रियेचे अनुसरण करा.',
        'faq-g4-q': 'तुम्ही कोणत्या गंतव्यस्थानांचा समावेश करता?',
        'faq-g4-a': 'आम्ही आशिया, युरोप, अमेरिका, आफ्रिका आणि ओशनियामधील २००+ गंतव्यस्थानांचा समावेश करतो.',
        'faq-g5-q': 'मी २४/७ सपोर्टशी संपर्क करू शकतो का?',
        'faq-g5-a': 'नक्कीच! आमची सपोर्ट टीम चॅट, ईमेल आणि फोनद्वारे चोवीस तास उपलब्ध आहे.',
        'faq-p1-q': 'AI ट्रिप प्लॅनर कसा काम करतो?',
        'faq-p1-a': 'तुमच्या आवडी, बजेट आणि तारखा प्रविष्ट करा — आमचे AI सेकंदात वैयक्तिकृत प्रवास योजना तयार करते.',
        'faq-p2-q': 'मी पॅकेज कस्टमाइझ करू शकतो का?',
        'faq-p2-a': 'होय, प्रत्येक पॅकेज पूर्णपणे कस्टमाइझ करता येते.',
        'faq-p3-q': 'तुम्ही व्हिसा हाताळता का?',
        'faq-p3-a': 'आम्ही व्हिसा मार्गदर्शन प्रदान करतो आणि सोयीस्कर व्हिसा प्रक्रियेसाठी भागीदार एजन्सींशी जोडू शकतो.',
        'faq-p4-q': 'प्रवास विम्याबद्दल काय?',
        'faq-p4-a': 'आम्ही वैद्यकीय, रद्दीकरण आणि सामान संरक्षण समाविष्ट करणारे सर्वसमावेशक प्रवास विमा ॲड-ऑन ऑफर करतो.',
        'faq-p5-q': 'मी ग्रुप ट्रिप प्लॅन करू शकतो का?',
        'faq-p5-a': 'नक्कीच! आमचे ग्रुप ट्रिप फीचर मित्रांसोबत समन्वय साधण्यात, खर्च विभागण्यात मदत करते.',
        'faq-pay1-q': 'तुम्ही कोणत्या पेमेंट पद्धती स्वीकारता?',
        'faq-pay1-a': 'आम्ही UPI, क्रेडिट/डेबिट कार्ड, नेट बँकिंग, वॉलेट आणि EMI पर्याय स्वीकारतो.',
        'faq-pay2-q': 'माझी पेमेंट माहिती सुरक्षित आहे का?',
        'faq-pay2-a': 'होय. सर्व व्यवहार 256-bit SSL सह एन्क्रिप्ट केलेले आहेत.',
        'faq-pay3-q': 'रद्दीकरण धोरण काय आहे?',
        'faq-pay3-a': 'प्रस्थानापूर्वी ४८ तासांपर्यंत विनामूल्य रद्दीकरण. नंतरच्या रद्दीकरणासाठी आंशिक परतावा लागू.',
        'faq-pay4-q': 'मी हप्त्यांमध्ये पैसे भरू शकतो का?',
        'faq-pay4-a': 'होय! ₹१५,००० पेक्षा जास्तीच्या बुकिंगवर निवडक क्रेडिट कार्डवर नो-कॉस्ट EMI पर्याय उपलब्ध.',
        'faq-pay5-q': 'रिफंड कसे काम करतात?',
        'faq-pay5-a': 'मंजुरीनंतर ५–७ कामकाजाच्या दिवसांत मूळ पेमेंट पद्धतीवर रिफंड प्रक्रिया केली जाते.',
        'nl-title': 'साप्ताहिक प्रवास प्रेरणा मिळवा',
        'nl-subscribe': 'सदस्यता घ्या', 'nl-success': '✓ तुम्ही यादीत आहात!',
        'chat-online': 'ऑनलाइन',
        'footer-desc': 'असाधारण प्रवास अनुभवांसाठी तुमचा विश्वासू साथीदार.',
        'footer-company-title': 'कंपनी', 'footer-services-title': 'सेवा',
        'footer-newsletter-title': 'माहितीत राहा',
        'footer-newsletter-desc': 'एक्स्क्लुझिव्ह डील, प्रवास टिप्स आणि गंतव्य प्रेरणा थेट इनबॉक्समध्ये मिळवा.',
        'newsletter-btn-text': 'सदस्यता घ्या',
        'fc-about': 'आमच्याबद्दल', 'fc-team': 'आमची टीम', 'fc-careers': 'करिअर', 'fc-press': 'प्रेस', 'fc-partners': 'भागीदार',
        'fs-holiday': 'सुट्टी पॅकेजेस', 'fs-hotel': 'हॉटेल बुकिंग', 'fs-flight': 'विमान बुकिंग', 'fs-visa': 'व्हिसा सहाय्य', 'fs-insurance': 'प्रवास विमा',
    }
};

const placeholders = {
    en: { 'nl-placeholder': 'Enter your email', 'chat-placeholder': 'Type a message...' },
    mr: { 'nl-placeholder': 'तुमचा ईमेल प्रविष्ट करा', 'chat-placeholder': 'संदेश टाइप करा...' }
};

let currentLang = 'en';

function applyTranslations(lang) {
    const t = strings[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.textContent = t[key];
    });
    const ph = placeholders[lang];
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (ph[key]) el.placeholder = ph[key];
    });
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-mr').classList.toggle('active', lang === 'mr');
    document.getElementById('btn-en').setAttribute('aria-pressed', String(lang === 'en'));
    document.getElementById('btn-mr').setAttribute('aria-pressed', String(lang === 'mr'));
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
}

window.setLang = function (lang) {
    if (lang === currentLang) return;
    currentLang = lang;
    document.body.style.transition = 'opacity 0.2s ease';
    document.body.style.opacity = '0';
    setTimeout(() => { applyTranslations(lang); document.body.style.opacity = '1'; }, 200);
};


/* ──────────────────────────────────────────────────────────────
   2. CONTACT FORM VALIDATION & SUBMIT
   ────────────────────────────────────────────────────────────── */
(function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const rules = {
        'c-name': v => v.trim().length >= 2,
        'c-email': v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        'c-phone': v => v === '' || /^\d{10}$/.test(v),
        'c-subject': v => v !== '',
        'c-message': v => v.trim().length >= 5
    };

    Object.keys(rules).forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener('blur', () => validateField(id));
        el.addEventListener('input', () => {
            const group = el.closest('.field-group');
            if (group.classList.contains('has-error')) validateField(id);
        });
    });

    function validateField(id) {
        const el = document.getElementById(id);
        const group = el.closest('.field-group');
        const valid = rules[id](el.value);
        group.classList.toggle('has-error', !valid);
        group.classList.toggle('is-valid', valid && el.value !== '');
        return valid;
    }

    form.addEventListener('submit', e => {
        e.preventDefault();
        let allValid = true;
        Object.keys(rules).forEach(id => {
            if (!validateField(id)) allValid = false;
        });
        if (!allValid) return;

        const btn = document.getElementById('submit-btn');
        btn.classList.add('loading');
        btn.disabled = true;

        setTimeout(() => {
            form.style.display = 'none';
            document.getElementById('success-card').classList.add('show');
        }, 1500);
    });

    /* Attach zone */
    const zone = document.getElementById('attach-zone');
    const fileInput = document.getElementById('file-input');
    const attachName = document.getElementById('attach-name');
    if (zone && fileInput) {
        zone.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', () => {
            if (fileInput.files.length) attachName.textContent = fileInput.files[0].name;
        });
    }
})();


/* ──────────────────────────────────────────────────────────────
   3. FAQ TABS & ACCORDION
   ────────────────────────────────────────────────────────────── */
(function initFaq() {
    /* Tabs */
    const tabs = document.querySelectorAll('.faq-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            document.querySelectorAll('.faq-panel').forEach(p => p.classList.remove('active'));
            const target = document.getElementById('panel-' + tab.dataset.tab);
            if (target) target.classList.add('active');
            /* Close all open accordions when switching tab */
            document.querySelectorAll('.accordion-item.open').forEach(item => closeAccordion(item));
        });
    });

    /* Accordion */
    document.querySelectorAll('.accordion-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.accordion-item');
            const panel = item.closest('.faq-panel');
            const isOpen = item.classList.contains('open');
            /* Close all in this panel */
            panel.querySelectorAll('.accordion-item.open').forEach(i => closeAccordion(i));
            if (!isOpen) openAccordion(item);
        });
    });

    function openAccordion(item) {
        const body = item.querySelector('.accordion-body');
        item.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
    }

    function closeAccordion(item) {
        const body = item.querySelector('.accordion-body');
        item.classList.remove('open');
        body.style.maxHeight = '0';
    }
})();


/* ──────────────────────────────────────────────────────────────
   4. LIVE CHAT BUBBLE
   ────────────────────────────────────────────────────────────── */
(function initChat() {
    const toggle = document.getElementById('chat-toggle');
    const win = document.getElementById('chat-window');
    const closeBtn = document.getElementById('chat-close');
    const sendBtn = document.getElementById('chat-send');
    const input = document.getElementById('chat-input');
    const body = document.getElementById('chat-body');

    toggle.addEventListener('click', () => {
        win.classList.toggle('open');
    });

    closeBtn.addEventListener('click', () => {
        win.classList.remove('open');
    });

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;
        appendMsg('user', text);
        input.value = '';
        setTimeout(() => appendMsg('bot', botReply(text)), 1000);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

    function appendMsg(type, text) {
        const div = document.createElement('div');
        div.className = 'chat-msg ' + type;
        const span = document.createElement('span');
        span.textContent = text;
        div.appendChild(span);
        body.appendChild(div);
        body.scrollTop = body.scrollHeight;
    }

    function botReply(msg) {
        const m = msg.toLowerCase();
        if (m.includes('budget') || m.includes('price') || m.includes('cost'))
            return '💰 Check out our Budget Calculator! It helps you plan trips across different price ranges.';
        if (m.includes('destination') || m.includes('place') || m.includes('where'))
            return '🌍 We have 200+ destinations! Head to our Destinations page to explore options.';
        if (m.includes('weather') || m.includes('climate') || m.includes('rain'))
            return '🌤️ Visit our Weather Guide to check forecasts, best seasons, and packing tips for any destination.';
        if (m.includes('hello') || m.includes('hi') || m.includes('hey'))
            return 'Hey there! 👋 How can I assist you with your travel plans today?';
        if (m.includes('thank'))
            return 'You\'re welcome! Happy to help. ✨ Anything else?';
        return '😊 I can help with budgets, destinations, weather, and more. Try asking about any of these!';
    }
})();


/* ──────────────────────────────────────────────────────────────
   5. NEWSLETTER CONFETTI
   ────────────────────────────────────────────────────────────── */
(function initNewsletter() {
    const btn = document.getElementById('nl-btn');
    const wrap = document.getElementById('nl-form-wrap');
    const success = document.getElementById('nl-success');
    const input = document.getElementById('nl-email');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const email = input.value.trim();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            input.style.borderColor = '#FF6B6B';
            setTimeout(() => { input.style.borderColor = ''; }, 1500);
            return;
        }
        /* Confetti burst */
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const colors = ['#00D2FF', '#4ECDC4', '#3A7BD5', '#FFFFFF'];
        for (let i = 0; i < 30; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = cx + 'px';
            piece.style.top = cy + 'px';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.setProperty('--cx', (Math.random() - 0.5) * 300 + 'px');
            piece.style.setProperty('--cy', (Math.random() - 1) * 250 - 50 + 'px');
            piece.style.setProperty('--cr', Math.random() * 720 - 360 + 'deg');
            document.body.appendChild(piece);
            setTimeout(() => piece.remove(), 1300);
        }
        /* Swap UI */
        wrap.classList.add('hidden');
        success.classList.add('show');
    });
})();


/* ──────────────────────────────────────────────────────────────
   6. NAVBAR SCROLL
   ────────────────────────────────────────────────────────────── */
(function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
})();


/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => applyTranslations('en'));
