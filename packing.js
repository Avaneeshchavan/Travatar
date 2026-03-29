/* ── Packing List Generator Logic ── */
(function () {
    let lang = 'en', generatedItems = [], listKey = '';

    /* ── i18n Strings ── */
    const ui = {
        en: {
            "p-hero-title": "Packing List Generator", "p-hero-sub": "Never forget the essentials",
            "p-climate": "🌦️ Climate", "p-trip-type": "✈️ Trip Type", "p-duration": "📅 Duration",
            "p-traveler": "👤 Traveler Type", "p-generate": "Generate My Packing List ✈️",
            "p-days": "days", "p-check-all": "Check All", "p-uncheck-all": "Uncheck All",
            "p-print": "Print List", "p-add-item": "+ Add custom item", "p-packed": "items packed",
            "p-of": "of",
            "p-cl-hot": "☀️ Hot & Sunny", "p-cl-cold": "❄️ Cold & Snowy", "p-cl-tropical": "🌴 Tropical",
            "p-cl-rainy": "🌧️ Rainy", "p-cl-mild": "🍂 Mild",
            "p-tt-beach": "Beach", "p-tt-business": "Business", "p-tt-adventure": "Adventure",
            "p-tt-city": "City Break", "p-tt-honeymoon": "Honeymoon", "p-tt-family": "Family",
            "p-tr-solo": "Solo", "p-tr-couple": "Couple", "p-tr-family": "Family with Kids", "p-tr-senior": "Senior",
            "nav-home": "Home", "nav-destinations": "Destinations", "nav-packages": "Packages",
            "nav-hotels": "Hotels", "nav-blog": "Blog", "nav-contact": "Contact", "nav-book-now": "Book Now",
            "footer-desc": "Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.",
            "footer-company-title": "Company", "fc-about": "About Us", "fc-team": "Our Team",
            "fc-careers": "Careers", "fc-press": "Press", "fc-partners": "Partners",
            "footer-services-title": "Services", "fs-holiday": "Holiday Packages", "fs-hotel": "Hotel Booking",
            "fs-flight": "Flight Booking", "fs-visa": "Visa Assistance", "fs-insurance": "Travel Insurance",
            "footer-newsletter-title": "Stay in the Loop",
            "footer-newsletter-desc": "Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.",
            "newsletter-btn-text": "Subscribe",
            "cat-clothing": "Clothing", "cat-toiletries": "Toiletries", "cat-health": "Health & Medicine",
            "cat-electronics": "Electronics", "cat-documents": "Documents", "cat-accessories": "Accessories",
            "cat-entertainment": "Entertainment",
            "p-print-title": "My Packing List", "p-print-trip": "Trip Summary"
        },
        mr: {
            "p-hero-title": "सामान यादी तयार करा", "p-hero-sub": "आवश्यक गोष्टी कधीही विसरू नका",
            "p-climate": "🌦️ हवामान", "p-trip-type": "✈️ प्रवास प्रकार", "p-duration": "📅 कालावधी",
            "p-traveler": "👤 प्रवासी प्रकार", "p-generate": "माझी सामान यादी तयार करा ✈️",
            "p-days": "दिवस", "p-check-all": "सर्व निवडा", "p-uncheck-all": "सर्व रद्द करा",
            "p-print": "यादी प्रिंट करा", "p-add-item": "+ सानुकूल वस्तू जोडा", "p-packed": "वस्तू पॅक",
            "p-of": "पैकी",
            "p-cl-hot": "☀️ गरम आणि सनी", "p-cl-cold": "❄️ थंड आणि बर्फाळ", "p-cl-tropical": "🌴 उष्णकटिबंधीय",
            "p-cl-rainy": "🌧️ पावसाळी", "p-cl-mild": "🍂 सौम्य",
            "p-tt-beach": "बीच", "p-tt-business": "व्यवसाय", "p-tt-adventure": "साहस",
            "p-tt-city": "शहर भ्रमण", "p-tt-honeymoon": "हनीमून", "p-tt-family": "कुटुंब",
            "p-tr-solo": "एकटा", "p-tr-couple": "जोडपे", "p-tr-family": "मुलांसह कुटुंब", "p-tr-senior": "ज्येष्ठ",
            "nav-home": "मुख्यपृष्ठ", "nav-destinations": "गंतव्ये", "nav-packages": "पॅकेजेस",
            "nav-hotels": "हॉटेल्स", "nav-blog": "ब्लॉग", "nav-contact": "संपर्क", "nav-book-now": "आत्ता बुक करा",
            "footer-desc": "अविस्मरणीय प्रवास अनुभवांसाठी तुमचा विश्वसनीय साथीदार.",
            "footer-company-title": "कंपनी", "fc-about": "आमच्याबद्दल", "fc-team": "आमची टीम",
            "fc-careers": "करिअर", "fc-press": "प्रेस", "fc-partners": "भागीदार",
            "footer-services-title": "सेवा", "fs-holiday": "हॉलिडे पॅकेजेस", "fs-hotel": "हॉटेल बुकिंग",
            "fs-flight": "फ्लाइट बुकिंग", "fs-visa": "व्हिसा सहाय्य", "fs-insurance": "प्रवास विमा",
            "footer-newsletter-title": "माहिती मिळवा",
            "footer-newsletter-desc": "विशेष डील्स, ट्रॅव्हल टिप्स आणि प्रेरणा मिळवा.",
            "newsletter-btn-text": "सदस्यता घ्या",
            "cat-clothing": "कपडे", "cat-toiletries": "प्रसाधने", "cat-health": "आरोग्य आणि औषधे",
            "cat-electronics": "इलेक्ट्रॉनिक्स", "cat-documents": "कागदपत्रे", "cat-accessories": "अॅक्सेसरीज",
            "cat-entertainment": "मनोरंजन",
            "p-print-title": "माझी सामान यादी", "p-print-trip": "प्रवास सारांश"
        }
    };

    /* ── Category Definitions ── */
    const CAT = [
        { id: 'clothing', emoji: '👕', key: 'cat-clothing' },
        { id: 'toiletries', emoji: '🧴', key: 'cat-toiletries' },
        { id: 'health', emoji: '💊', key: 'cat-health' },
        { id: 'electronics', emoji: '📱', key: 'cat-electronics' },
        { id: 'documents', emoji: '📄', key: 'cat-documents' },
        { id: 'accessories', emoji: '🎒', key: 'cat-accessories' },
        { id: 'entertainment', emoji: '🎮', key: 'cat-entertainment' }
    ];

    /* ── Item Database (base items by category) ── */
    const BASE = {
        clothing: {
            base: [
                { n: 'T-shirts', q: 'daily' }, { n: 'Underwear', q: 'daily+1' },
                { n: 'Socks', q: 'daily' }, { n: 'Pajamas', q: 1 },
                { n: 'Comfortable Walking Shoes', q: 1 }
            ],
            hot: [{ n: 'Shorts', q: 'half' }, { n: 'Sunglasses', q: 1 }, { n: 'Flip Flops', q: 1 }, { n: 'Tank Tops', q: 'half' }, { n: 'Sun Hat', q: 1 }],
            cold: [{ n: 'Heavy Jacket', q: 1 }, { n: 'Thermal Underwear', q: 2 }, { n: 'Gloves', q: 1 }, { n: 'Beanie', q: 1 }, { n: 'Warm Scarf', q: 1 }, { n: 'Sweaters', q: 3 }, { n: 'Boots', q: 1 }],
            tropical: [{ n: 'Shorts', q: 'half' }, { n: 'Light Dresses', q: 2 }, { n: 'Flip Flops', q: 1 }, { n: 'Swimsuit', q: 2 }, { n: 'Beach Cover-up', q: 1 }],
            rainy: [{ n: 'Rain Jacket', q: 1 }, { n: 'Waterproof Shoes', q: 1 }, { n: 'Quick-dry Pants', q: 2 }, { n: 'Umbrella', q: 1 }],
            mild: [{ n: 'Light Jacket', q: 1 }, { n: 'Jeans', q: 2 }, { n: 'Long Sleeve Shirts', q: 3 }],
            beach: [{ n: 'Swimsuits', q: 2 }, { n: 'Beach Towel', q: 1 }, { n: 'Sarong', q: 1 }],
            business: [{ n: 'Formal Suits', q: 2 }, { n: 'Dress Shoes', q: 1 }, { n: 'Ties', q: 2 }, { n: 'Dress Shirts', q: 3 }],
            adventure: [{ n: 'Hiking Boots', q: 1 }, { n: 'Quick-dry Clothes', q: 3 }, { n: 'Fleece Jacket', q: 1 }],
            city: [{ n: 'Casual Outfits', q: 3 }, { n: 'Sneakers', q: 1 }],
            honeymoon: [{ n: 'Evening Wear', q: 2 }, { n: 'Swimsuit', q: 2 }],
            family: [{ n: 'Kids Outfits', q: 'daily' }, { n: 'Kids Pajamas', q: 2 }]
        },
        toiletries: {
            base: [
                { n: 'Toothbrush & Toothpaste', q: 1 }, { n: 'Shampoo & Conditioner', q: 1 },
                { n: 'Deodorant', q: 1 }, { n: 'Face Wash', q: 1 },
                { n: 'Razor & Shaving Cream', q: 1 }, { n: 'Lip Balm', q: 1 }
            ],
            hot: [{ n: 'Sunscreen SPF 50+', q: 2 }, { n: 'Aloe Vera Gel', q: 1 }],
            cold: [{ n: 'Moisturizer (heavy)', q: 1 }, { n: 'Hand Cream', q: 1 }],
            tropical: [{ n: 'Sunscreen SPF 50+', q: 2 }, { n: 'Insect Repellent', q: 1 }, { n: 'After-sun Lotion', q: 1 }],
            rainy: [{ n: 'Waterproof Sunscreen', q: 1 }],
            mild: [{ n: 'Sunscreen SPF 30', q: 1 }]
        },
        health: {
            base: [
                { n: 'First Aid Kit', q: 1 }, { n: 'Prescription Medications', q: 1 },
                { n: 'Pain Relievers', q: 1 }, { n: 'Band-Aids', q: 1 },
                { n: 'Hand Sanitizer', q: 1 }, { n: 'Motion Sickness Pills', q: 1 }
            ],
            tropical: [{ n: 'Anti-malaria Tablets', q: 1 }, { n: 'Rehydration Salts', q: 1 }],
            adventure: [{ n: 'Blister Pads', q: 1 }, { n: 'Muscle Rub Cream', q: 1 }],
            senior: [{ n: 'Blood Pressure Monitor', q: 1 }, { n: 'Extra Prescriptions', q: 1 }],
            'family-kids': [{ n: 'Kids Medication', q: 1 }, { n: 'Thermometer', q: 1 }]
        },
        electronics: {
            base: [
                { n: 'Phone & Charger', q: 1 }, { n: 'Power Bank', q: 1 },
                { n: 'Universal Adapter', q: 1 }, { n: 'Earphones / Headphones', q: 1 },
                { n: 'Camera', q: 1 }
            ],
            business: [{ n: 'Laptop & Charger', q: 1 }, { n: 'USB Drive', q: 1 }],
            adventure: [{ n: 'GoPro / Action Camera', q: 1 }, { n: 'Headlamp', q: 1 }]
        },
        documents: {
            base: [
                { n: 'Passport', q: 1 }, { n: 'Travel Insurance Papers', q: 1 },
                { n: 'Flight Tickets (printed)', q: 1 }, { n: 'Hotel Reservations', q: 1 },
                { n: 'ID Card / Driving License', q: 1 }, { n: 'Emergency Contacts List', q: 1 },
                { n: 'Credit / Debit Cards', q: 1 }, { n: 'Local Currency Cash', q: 1 }
            ],
            business: [{ n: 'Business Cards', q: 1 }, { n: 'Meeting Documents', q: 1 }],
            'family-kids': [{ n: 'Kids Passport/ID', q: 1 }, { n: 'Vaccination Records', q: 1 }]
        },
        accessories: {
            base: [
                { n: 'Day Backpack', q: 1 }, { n: 'Travel Pillow', q: 1 },
                { n: 'Luggage Lock', q: 1 }, { n: 'Reusable Water Bottle', q: 1 },
                { n: 'Packing Cubes', q: 1 }
            ],
            hot: [{ n: 'Cooling Towel', q: 1 }],
            cold: [{ n: 'Hand Warmers', q: 2 }, { n: 'Thermos Flask', q: 1 }],
            rainy: [{ n: 'Waterproof Bag Cover', q: 1 }, { n: 'Zip-lock Bags', q: 1 }],
            adventure: [{ n: 'Trekking Poles', q: 1 }, { n: 'Compass / GPS', q: 1 }, { n: 'Dry Bags', q: 1 }],
            beach: [{ n: 'Waterproof Phone Pouch', q: 1 }, { n: 'Snorkel Set', q: 1 }],
            honeymoon: [{ n: 'Wine Opener', q: 1 }],
            'family-kids': [{ n: 'Stroller (if needed)', q: 1 }, { n: 'Baby Carrier', q: 1 }]
        },
        entertainment: {
            base: [
                { n: 'Book / E-reader', q: 1 }, { n: 'Travel Journal & Pen', q: 1 },
                { n: 'Downloaded Music / Podcasts', q: 1 }, { n: 'Card Games', q: 1 }
            ],
            'family-kids': [{ n: 'Kids Toys', q: 2 }, { n: 'Coloring Books & Crayons', q: 1 }, { n: 'Tablet with Kids Apps', q: 1 }],
            adventure: [{ n: 'Binoculars', q: 1 }],
            beach: [{ n: 'Beach Ball', q: 1 }]
        }
    };

    /* ── Quantity Calculator ── */
    function calcQty(q, days) {
        if (typeof q === 'number') return q;
        if (q === 'daily') return Math.min(days, 10);
        if (q === 'daily+1') return Math.min(days + 1, 11);
        if (q === 'half') return Math.max(2, Math.ceil(days / 2));
        return 1;
    }

    /* ── Build Items for Current Selection ── */
    function buildItems(climate, tripType, traveler, days) {
        const items = [];
        CAT.forEach(cat => {
            const db = BASE[cat.id] || {};
            const catItems = [];
            const seen = new Set();
            function add(arr) {
                if (!arr) return;
                arr.forEach(it => {
                    if (!seen.has(it.n)) { seen.add(it.n); catItems.push({ name: it.n, qty: calcQty(it.q, days), checked: false, custom: false }); }
                });
            }
            add(db.base);
            add(db[climate]);
            add(db[tripType]);
            add(db[traveler]);
            items.push({ catId: cat.id, emoji: cat.emoji, nameKey: cat.key, items: catItems });
        });
        return items;
    }

    /* ── Radio Card Interactions ── */
    document.querySelectorAll('.radio-cards').forEach(group => {
        group.querySelectorAll('.radio-card').forEach(card => {
            card.addEventListener('click', () => {
                group.querySelectorAll('.radio-card').forEach(c => c.classList.remove('active'));
                card.classList.add('active');
            });
        });
    });

    /* ── Slider ── */
    const slider = document.getElementById('duration-slider');
    const sliderVal = document.getElementById('slider-val');
    slider.addEventListener('input', () => {
        const s = ui[lang];
        sliderVal.innerHTML = slider.value + ' <span>' + s['p-days'] + '</span>';
    });

    /* ── Generate List ── */
    window.generateList = function () {
        const climate = document.getElementById('climate-select').value;
        const tripType = document.querySelector('input[name="trip-type"]:checked').value;
        const traveler = document.querySelector('input[name="traveler"]:checked').value;
        const days = parseInt(slider.value);

        listKey = 'pack_' + climate + '_' + tripType + '_' + traveler + '_' + days;
        const saved = localStorage.getItem(listKey);

        if (saved) {
            generatedItems = JSON.parse(saved);
        } else {
            generatedItems = buildItems(climate, tripType, traveler, days);
        }

        renderOutput();

        const out = document.getElementById('pack-output');
        out.classList.add('show');
        document.getElementById('bottom-bar').classList.add('show');
        setTimeout(() => out.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    };

    /* ── Render Output ── */
    function renderOutput() {
        const s = ui[lang];
        const container = document.getElementById('categories-container');

        /* Print header */
        let printH = `<div class="print-header"><h2>${s['p-print-title']}</h2><p>${s['p-print-trip']}</p></div>`;

        let html = printH;
        generatedItems.forEach((cat, ci) => {
            const checked = cat.items.filter(i => i.checked).length;
            html += `<div class="cat-accordion" id="cat-${ci}">
                <div class="cat-header" onclick="toggleCat(${ci})">
                    <span class="cat-emoji">${cat.emoji}</span>
                    <span class="cat-name">${s[cat.nameKey]}</span>
                    <span class="cat-count">${checked}/${cat.items.length}</span>
                    <span class="cat-arrow">▼</span>
                </div>
                <div class="cat-body">`;

            cat.items.forEach((item, ii) => {
                html += `<div class="item-row" id="row-${ci}-${ii}">
                    <label class="item-check">
                        <input type="checkbox" ${item.checked ? 'checked' : ''} onchange="toggleItem(${ci},${ii})"/>
                        <span class="checkmark">${item.checked ? '✓' : ''}</span>
                    </label>
                    <span class="item-name ${item.checked ? 'checked' : ''}">${item.name}</span>
                    <span class="item-qty">×${item.qty}</span>
                    <button class="item-delete" onclick="deleteItem(${ci},${ii})" title="Remove">✕</button>
                </div>`;
            });

            html += `<button class="add-item-btn" onclick="addCustomItem(${ci})">${s['p-add-item']}</button>
                </div></div>`;
        });

        container.innerHTML = html;
        updateProgress();
    }

    /* ── Toggle Item ── */
    window.toggleItem = function (ci, ii) {
        generatedItems[ci].items[ii].checked = !generatedItems[ci].items[ii].checked;
        saveState();
        renderOutput();
    };

    /* ── Delete Item ── */
    window.deleteItem = function (ci, ii) {
        generatedItems[ci].items.splice(ii, 1);
        saveState();
        renderOutput();
    };

    /* ── Add Custom Item ── */
    window.addCustomItem = function (ci) {
        const s = ui[lang];
        const body = document.querySelector(`#cat-${ci} .cat-body`);
        const addBtn = body.querySelector('.add-item-btn');

        const row = document.createElement('div');
        row.className = 'item-row';
        row.innerHTML = `<input class="custom-input" type="text" placeholder="${lang === 'mr' ? 'वस्तू नाव टाइप करा...' : 'Type item name...'}" autofocus />`;
        body.insertBefore(row, addBtn);

        const inp = row.querySelector('.custom-input');
        inp.focus();

        function commit() {
            const val = inp.value.trim();
            if (val) {
                generatedItems[ci].items.push({ name: val, qty: 1, checked: false, custom: true });
                saveState();
            }
            renderOutput();
        }
        inp.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') renderOutput(); });
        inp.addEventListener('blur', commit);
    };

    /* ── Toggle Category ── */
    window.toggleCat = function (ci) {
        document.getElementById('cat-' + ci).classList.toggle('collapsed');
    };

    /* ── Check / Uncheck All ── */
    window.checkAll = function () {
        generatedItems.forEach(cat => cat.items.forEach(i => i.checked = true));
        saveState(); renderOutput();
    };
    window.uncheckAll = function () {
        generatedItems.forEach(cat => cat.items.forEach(i => i.checked = false));
        saveState(); renderOutput();
    };

    /* ── Progress Bar ── */
    function updateProgress() {
        let total = 0, checked = 0;
        generatedItems.forEach(cat => { total += cat.items.length; checked += cat.items.filter(i => i.checked).length; });
        const pct = total ? Math.round((checked / total) * 100) : 0;
        const s = ui[lang];

        document.getElementById('progress-text').textContent = checked + ' ' + s['p-of'] + ' ' + total + ' ' + s['p-packed'];
        document.getElementById('progress-pct').textContent = pct + '%';
        document.getElementById('progress-fill').style.width = pct + '%';
    }

    /* ── Save to localStorage ── */
    function saveState() {
        if (listKey) localStorage.setItem(listKey, JSON.stringify(generatedItems));
    }

    /* ── Print ── */
    window.printList = function () {
        window.print();
    };

    /* ── i18n ── */
    window.setLang = function (l) {
        lang = l;
        document.getElementById('btn-en').classList.toggle('active', l === 'en');
        document.getElementById('btn-mr').classList.toggle('active', l === 'mr');
        document.getElementById('btn-en').setAttribute('aria-pressed', l === 'en');
        document.getElementById('btn-mr').setAttribute('aria-pressed', l === 'mr');

        const s = ui[l];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (s[k] !== undefined) el.textContent = s[k];
        });

        /* Update select options */
        document.querySelectorAll('[data-i18n-opt]').forEach(opt => {
            const k = opt.getAttribute('data-i18n-opt');
            if (s[k] !== undefined) opt.textContent = s[k];
        });

        /* Update slider label */
        sliderVal.innerHTML = slider.value + ' <span>' + s['p-days'] + '</span>';

        /* Re-render output if visible */
        if (generatedItems.length > 0) renderOutput();
    };

    /* ── Navbar scroll ── */
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    });
})();
