(function () {
    /* ── i18n ── */
    let lang = 'en';
    const S = {
        en: {
            "nav-home": "Home", "nav-destinations": "Destinations", "nav-packages": "Packages",
            "nav-hotels": "Hotels", "nav-blog": "Blog", "nav-contact": "Contact", "nav-book-now": "Book Now",
            "rv-title": "Traveler Reviews", "rv-sub": "Real experiences, honest stories",
            "rv-based": "Based on 2,431 reviews", "rv-all": "All", "rv-all-dest": "All Destinations",
            "rv-sort-newest": "Newest", "rv-sort-highest": "Highest Rated", "rv-sort-helpful": "Most Helpful",
            "rv-no-results": "No reviews match your filter.",
            "rv-write": "Write a Review", "rv-modal-title": "Share Your Experience",
            "rv-your-name": "Your Name", "rv-destination": "Destination", "rv-rating": "Your Rating",
            "rv-your-review": "Your Review", "rv-upload": "Drag & drop photos here or click to browse",
            "rv-upload-note": "JPG, PNG — visual only", "rv-submit": "Submit Review",
            "rv-verified": "✓ Verified", "rv-helpful": "👍 Helpful", "rv-read-more": "Read more", "rv-read-less": "Read less",
            "rv-new-tag": "Just Now",
            "footer-desc": "Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.",
            "footer-company-title": "Company", "fc-about": "About Us", "fc-team": "Our Team", "fc-careers": "Careers", "fc-press": "Press", "fc-partners": "Partners",
            "footer-services-title": "Services", "fs-holiday": "Holiday Packages", "fs-hotel": "Hotel Booking", "fs-flight": "Flight Booking", "fs-visa": "Visa Assistance", "fs-insurance": "Travel Insurance",
            "footer-newsletter-title": "Stay in the Loop", "footer-newsletter-desc": "Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.", "newsletter-btn-text": "Subscribe"
        },
        mr: {
            "nav-home": "मुख्यपृष्ठ", "nav-destinations": "गंतव्ये", "nav-packages": "पॅकेजेस",
            "nav-hotels": "हॉटेल्स", "nav-blog": "ब्लॉग", "nav-contact": "संपर्क", "nav-book-now": "आत्ता बुक करा",
            "rv-title": "प्रवाशांची पुनरावलोकने", "rv-sub": "खरे अनुभव, प्रामाणिक कथा",
            "rv-based": "२,४३१ पुनरावलोकनांवर आधारित", "rv-all": "सर्व", "rv-all-dest": "सर्व गंतव्ये",
            "rv-sort-newest": "नवीनतम", "rv-sort-highest": "सर्वोच्च मूल्यांकन", "rv-sort-helpful": "सर्वाधिक उपयुक्त",
            "rv-no-results": "कोणतेही पुनरावलोकन जुळत नाही.",
            "rv-write": "पुनरावलोकन लिहा", "rv-modal-title": "तुमचा अनुभव शेअर करा",
            "rv-your-name": "तुमचे नाव", "rv-destination": "गंतव्य", "rv-rating": "तुमचे मूल्यांकन",
            "rv-your-review": "तुमचे पुनरावलोकन", "rv-upload": "फोटो येथे ड्रॅग करा किंवा ब्राउझ करा",
            "rv-upload-note": "JPG, PNG — दृश्य फक्त", "rv-submit": "पुनरावलोकन सबमिट करा",
            "rv-verified": "✓ सत्यापित", "rv-helpful": "👍 उपयुक्त", "rv-read-more": "अधिक वाचा", "rv-read-less": "कमी करा",
            "rv-new-tag": "आत्ताच",
            "footer-desc": "अविस्मरणीय प्रवास अनुभवांसाठी तुमचा विश्वसनीय साथीदार.",
            "footer-company-title": "कंपनी", "fc-about": "आमच्याबद्दल", "fc-team": "आमची टीम", "fc-careers": "करिअर", "fc-press": "प्रेस", "fc-partners": "भागीदार",
            "footer-services-title": "सेवा", "fs-holiday": "हॉलिडे पॅकेजेस", "fs-hotel": "हॉटेल बुकिंग", "fs-flight": "फ्लाइट बुकिंग", "fs-visa": "व्हिसा सहाय्य", "fs-insurance": "प्रवास विमा",
            "footer-newsletter-title": "माहिती मिळवा", "footer-newsletter-desc": "विशेष डील्स, ट्रॅव्हल टिप्स आणि प्रेरणा मिळवा.", "newsletter-btn-text": "सदस्यता घ्या"
        }
    };

    /* ── Review Data (12 hardcoded) ── */
    const REVIEWS = [
        { id: 1, name: "Priya Sharma", initials: "PS", dest: "Bali", rating: 5, date: "2026-03-15", helpful: 47, text: "Bali was an absolute dream. The temples, the rice terraces, the food — everything exceeded my expectations. Travator arranged everything flawlessly; transfers, accommodation, even a surprise couples spa. I've never felt so pampered abroad. Cannot wait to come back!" },
        { id: 2, name: "Marco Ricci", initials: "MR", dest: "Japan", rating: 5, date: "2026-03-10", helpful: 63, text: "Japan is unlike anywhere else on Earth. Cherry blossoms in Kyoto, ramen at midnight in Tokyo, bullet trains — Travator's itinerary hit every highlight. The cultural tips they provided made all the difference. Truly a 5-star service from start to finish." },
        { id: 3, name: "Sophie Laurier", initials: "SL", dest: "Paris", rating: 4, date: "2026-03-08", helpful: 29, text: "Paris in spring is magical. The hotel Travator selected was walking distance from the Eiffel Tower. My only minor gripe was a slight delay with the airport transfer, but the team sorted it within minutes. Overall a wonderful trip I'd recommend to anyone." },
        { id: 4, name: "Ravi Kulkarni", initials: "RK", dest: "Maldives", rating: 5, date: "2026-02-28", helpful: 81, text: "I proposed to my partner here! The overwater villa Travator booked was breathtaking — turquoise lagoon, private deck, sunsets that look photoshopped. The team even arranged champagne and petals. Best decision of my life (both the proposal and using Travator)!" },
        { id: 5, name: "Yuki Tanaka", initials: "YT", dest: "Santorini", rating: 5, date: "2026-02-20", helpful: 55, text: "Santorini's caldera views are something no photo can truly capture. The villa had its own infinity pool overlooking the sea. Travator's local guide knew every hidden gem — secret restaurants, photography spots, the best wine. Highly, highly recommend." },
        { id: 6, name: "James O'Brien", initials: "JO", dest: "New York", rating: 4, date: "2026-02-14", helpful: 22, text: "NYC never sleeps and neither did we! Times Square at night, Central Park in the morning, Broadway shows in the evening. Travator's city guide was excellent. The hotel was right in Midtown Manhattan. A must-do bucket list trip — just be ready to walk miles!" },
        { id: 7, name: "Aisha Al-Farsi", initials: "AA", dest: "Dubai", rating: 5, date: "2026-02-10", helpful: 39, text: "Dubai is jaw-dropping — the Burj Khalifa at sunset, desert safari at dusk, the souks at night. Travator's package was comprehensive and worth every rupee. Their local contact was incredibly responsive. Already recommending them to my whole family." },
        { id: 8, name: "Elena Vasquez", initials: "EV", dest: "Peru", rating: 4, date: "2026-01-30", helpful: 17, text: "Machu Picchu was on my bucket list for a decade. The train journey through the mountains is something I'll never forget. Altitude sickness was a challenge on day two, but Travator's guide was prepared with medication. The Cusco food scene is also incredible." },
        { id: 9, name: "Karan Mehta", initials: "KM", dest: "Bali", rating: 5, date: "2026-01-22", helpful: 44, text: "My second Bali trip and somehow better than the first, all thanks to Travator's new itinerary. They took us off the beaten path to local villages and hidden waterfalls. The rice field sunrise trekking was magical. Service is truly world-class." },
        { id: 10, name: "Camille Dupont", initials: "CD", dest: "Japan", rating: 3, date: "2026-01-18", helpful: 8, text: "Japan is incredible but the schedule Travator set was a bit rushed. We barely had time to breathe between temples and cities. The hotels were great quality. I wish there was more flexibility built in. Would still travel with them again with a more relaxed itinerary." },
        { id: 11, name: "Amit Joshi", initials: "AJ", dest: "Maldives", rating: 5, date: "2026-01-10", helpful: 72, text: "Absolute paradise. We stayed at a seaplane-accessed resort that left us speechless. Travator handled everything — the domestic transfer, meal plans, water sports bookings. The reef snorkeling was the highlight of our honeymoon. 10/10 no question." },
        { id: 12, name: "Natalia Kowalski", initials: "NK", dest: "Santorini", rating: 4, date: "2025-12-28", helpful: 31, text: "New Year's Eve in Santorini was spectacular. Watching fireworks over the caldera from our private terrace was magical. Some logistical hiccups due to the holiday crowds, but Travator's team was always just a WhatsApp message away. Beautiful memories." }
    ];

    /* ── Featured Reviews (3) ── */
    const FEATURED = [REVIEWS[3], REVIEWS[1], REVIEWS[0]];
    let currentSlide = 0, slideTimer;
    let activeRating = 'all', activeDest = 'all', activeSort = 'newest';
    let helpfulState = {}; // id → boolean
    let expandedState = {}; // id → boolean

    /* ── INIT ── */
    function init() {
        renderCarousel();
        renderRatingBars();
        renderGrid();
        setupStarPicker();
        initNavScroll();
        startCarouselAuto();
    }

    /* ── Rating Bars Animate ── */
    function renderRatingBars() {
        setTimeout(() => {
            document.querySelectorAll('.bar-fill').forEach(el => {
                el.style.width = el.dataset.w + '%';
            });
        }, 200);
    }

    /* ── Carousel ── */
    function renderCarousel() {
        const track = document.getElementById('carousel-track');
        const dots = document.getElementById('carousel-dots');
        track.innerHTML = FEATURED.map(r => `
            <div class="carousel-slide">
                <div class="feat-card">
                    <div class="feat-quote">"</div>
                    <p class="feat-text">${r.text}</p>
                    <div class="feat-author">
                        <div class="feat-avatar">${r.initials}</div>
                        <div>
                            <div class="feat-name">${r.name}</div>
                            <div class="feat-dest">${r.dest}</div>
                            <div class="feat-stars">${'★'.repeat(r.rating)}</div>
                        </div>
                    </div>
                </div>
            </div>`).join('');
        dots.innerHTML = FEATURED.map((_, i) => `<button class="carousel-dot ${i === 0 ? 'active' : ''}" onclick="goSlide(${i})"></button>`).join('');
    }

    window.goSlide = function (n) {
        currentSlide = n;
        document.getElementById('carousel-track').style.transform = `translateX(-${n * 100}%)`;
        document.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === n));
        restartAuto();
    };

    function startCarouselAuto() {
        slideTimer = setInterval(() => {
            currentSlide = (currentSlide + 1) % FEATURED.length;
            goSlide(currentSlide);
        }, 4000);
    }

    function restartAuto() {
        clearInterval(slideTimer);
        startCarouselAuto();
    }

    /* ── Filter ── */
    window.setRatingFilter = function (el, val) {
        document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
        el.classList.add('active');
        activeRating = val;
        applyFilters();
    };

    window.applyFilters = function () {
        activeDest = document.getElementById('dest-filter').value;
        activeSort = document.getElementById('sort-filter').value;
        const q = document.getElementById('review-search').value.toLowerCase();
        let list = REVIEWS.filter(r => {
            if (activeRating !== 'all' && r.rating !== +activeRating) return false;
            if (activeDest !== 'all' && r.dest !== activeDest) return false;
            if (q && !r.text.toLowerCase().includes(q) && !r.name.toLowerCase().includes(q) && !r.dest.toLowerCase().includes(q)) return false;
            return true;
        });
        if (activeSort === 'highest') list.sort((a, b) => b.rating - a.rating);
        else if (activeSort === 'helpful') list.sort((a, b) => b.helpful - a.helpful);
        renderGrid(list);
    };

    /* ── Grid ── */
    function renderGrid(list) {
        list = list || REVIEWS;
        const grid = document.getElementById('reviews-grid');
        const noRes = document.getElementById('no-results');
        if (!list.length) { grid.innerHTML = ''; noRes.style.display = 'block'; return; }
        noRes.style.display = 'none';
        const s = S[lang];
        grid.innerHTML = list.map(r => cardHTML(r, s)).join('');
    }

    function cardHTML(r, s) {
        const helped = helpfulState[r.id] || false;
        const hCount = r.helpful + (helped ? 1 : 0);
        return `<div class="rv-card" id="card-${r.id}">
            <div class="rv-top">
                <div class="rv-avatar">${r.initials}</div>
                <span class="rv-name">${r.name}</span>
                <span class="rv-verified">${s['rv-verified']}</span>
            </div>
            <div class="rv-meta">
                <span class="rv-dest">${r.dest}</span>
                <span class="rv-date">${r.date}</span>
            </div>
            <div class="rv-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
            <p class="rv-text ${expandedState[r.id] ? 'expanded' : ''}" id="rvt-${r.id}">${r.text}</p>
            <button class="rv-readmore" onclick="toggleExpand(${r.id})">${expandedState[r.id] ? s['rv-read-less'] : s['rv-read-more']}</button>
            <div class="rv-bottom">
                <button class="rv-helpful ${helped ? 'active' : ''}" onclick="markHelpful(${r.id})">${s['rv-helpful']} (${hCount})</button>
            </div>
        </div>`;
    }

    window.toggleExpand = function (id) {
        expandedState[id] = !expandedState[id];
        applyFilters();
    };

    window.markHelpful = function (id) {
        helpfulState[id] = !helpfulState[id];
        applyFilters();
    };

    /* ── Modal ── */
    let pickedStar = 0;

    function setupStarPicker() {
        const stars = document.querySelectorAll('.sp-star');
        stars.forEach(s => {
            s.addEventListener('mouseenter', () => stars.forEach((st, i) => st.classList.toggle('hover', i < +s.dataset.v)));
            s.addEventListener('mouseleave', () => stars.forEach(st => st.classList.remove('hover')));
            s.addEventListener('click', () => {
                pickedStar = +s.dataset.v;
                stars.forEach((st, i) => st.classList.toggle('selected', i < pickedStar));
            });
        });
    }

    window.openModal = function () {
        document.getElementById('modal-overlay').classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    window.closeModal = function (e) {
        if (e && e.target !== document.getElementById('modal-overlay')) return;
        document.getElementById('modal-overlay').classList.remove('open');
        document.body.style.overflow = '';
    };

    window.updateCharCount = function () {
        const v = document.getElementById('m-review').value.length;
        document.getElementById('char-count').textContent = v + ' / 500';
    };

    window.submitReview = function () {
        const name = document.getElementById('m-name').value.trim();
        const dest = document.getElementById('m-dest').value;
        const text = document.getElementById('m-review').value.trim();
        if (!name || !dest || !pickedStar || text.length < 50) {
            alert(lang === 'mr' ? 'कृपया सर्व माहिती भरा (किमान ५० अक्षरे).' : 'Please fill all fields (min 50 characters for review).');
            return;
        }
        const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
        const newReview = { id: Date.now(), name, initials, dest, rating: pickedStar, date: new Date().toISOString().split('T')[0], helpful: 0, text };
        REVIEWS.unshift(newReview);

        closeModal(null);
        applyFilters();

        // Mint flash on new card
        setTimeout(() => {
            const card = document.getElementById('card-' + newReview.id);
            if (card) { card.classList.add('new-card'); setTimeout(() => card.classList.remove('new-card'), 900); }
        }, 100);

        // Reset modal
        document.getElementById('m-name').value = '';
        document.getElementById('m-dest').value = '';
        document.getElementById('m-review').value = '';
        document.getElementById('char-count').textContent = '0 / 500';
        pickedStar = 0;
        document.querySelectorAll('.sp-star').forEach(s => s.classList.remove('selected', 'hover'));
    };

    /* ── i18n ── */
    window.setLang = function (l) {
        lang = l;
        document.getElementById('btn-en').classList.toggle('active', l === 'en');
        document.getElementById('btn-mr').classList.toggle('active', l === 'mr');
        document.getElementById('btn-en').setAttribute('aria-pressed', l === 'en');
        document.getElementById('btn-mr').setAttribute('aria-pressed', l === 'mr');
        const s = S[l];
        document.querySelectorAll('[data-i18n]').forEach(el => { if (s[el.dataset.i18n]) el.textContent = s[el.dataset.i18n]; });
        applyFilters();
    };

    /* ── Navbar Scroll ── */
    function initNavScroll() {
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('navbar');
            if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
        });
    }

    document.addEventListener('DOMContentLoaded', init);
})();
