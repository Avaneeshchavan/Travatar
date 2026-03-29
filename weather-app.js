/* Travator — Weather Dashboard Logic */
const strings = {
    en: {
        'nav-home': 'Home', 'nav-destinations': 'Destinations', 'nav-packages': 'Packages', 'nav-hotels': 'Hotels', 'nav-blog': 'Blog', 'nav-contact': 'Contact', 'nav-book-now': 'Book Now',
        'w-hero-title': 'Weather Dashboard', 'w-hero-sub': 'Know before you go', 'w-search-ph': 'Enter a city or destination...', 'w-check': 'Check Weather',
        'w-forecast': '7-Day Forecast', 'w-best-time': 'Best Time to Visit', 'w-climate': 'Climate', 'w-packing': 'Pack These',
        'footer-desc': 'Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.',
        'footer-company-title': 'Company', 'footer-services-title': 'Services', 'footer-newsletter-title': 'Stay in the Loop',
        'footer-newsletter-desc': 'Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.',
        'newsletter-btn-text': 'Subscribe', 'fc-about': 'About Us', 'fc-team': 'Our Team', 'fc-careers': 'Careers', 'fc-press': 'Press', 'fc-partners': 'Partners',
        'fs-holiday': 'Holiday Packages', 'fs-hotel': 'Hotel Booking', 'fs-flight': 'Flight Booking', 'fs-visa': 'Visa Assistance', 'fs-insurance': 'Travel Insurance'
    },
    mr: {
        'nav-home': 'मुखपृष्ठ', 'nav-destinations': 'गंतव्ये', 'nav-packages': 'पॅकेजेस', 'nav-hotels': 'हॉटेल्स', 'nav-blog': 'ब्लॉग', 'nav-contact': 'संपर्क', 'nav-book-now': 'आत्ताच बुक करा',
        'w-hero-title': 'हवामान डॅशबोर्ड', 'w-hero-sub': 'जाण्यापूर्वी जाणून घ्या', 'w-search-ph': 'शहर किंवा गंतव्य टाका...', 'w-check': 'हवामान तपासा',
        'w-forecast': '७-दिवसांचा अंदाज', 'w-best-time': 'भेटीसाठी सर्वोत्तम वेळ', 'w-climate': 'हवामान', 'w-packing': 'हे सामान न्या',
        'footer-desc': 'असाधारण प्रवास अनुभवांसाठी तुमचा विश्वासू साथीदार.',
        'footer-company-title': 'कंपनी', 'footer-services-title': 'सेवा', 'footer-newsletter-title': 'माहितीत राहा',
        'footer-newsletter-desc': 'एक्स्क्लुझिव्ह डील, प्रवास टिप्स इनबॉक्समध्ये मिळवा.',
        'newsletter-btn-text': 'सदस्यता घ्या', 'fc-about': 'आमच्याबद्दल', 'fc-team': 'आमची टीम', 'fc-careers': 'करिअर', 'fc-press': 'प्रेस', 'fc-partners': 'भागीदार',
        'fs-holiday': 'सुट्टी पॅकेजेस', 'fs-hotel': 'हॉटेल बुकिंग', 'fs-flight': 'विमान बुकिंग', 'fs-visa': 'व्हिसा सहाय्य', 'fs-insurance': 'प्रवास विमा'
    }
};

let currentLang = 'en';
function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (strings[lang] && strings[lang][k] !== undefined) el.textContent = strings[lang][k]; });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { const k = el.getAttribute('data-i18n-placeholder'); if (strings[lang] && strings[lang][k] !== undefined) el.placeholder = strings[lang][k]; });
    if (activeCity) renderAll(activeCity);
}
function setLang(lang) {
    currentLang = lang;
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-en').setAttribute('aria-pressed', lang === 'en');
    document.getElementById('btn-mr').classList.toggle('active', lang === 'mr');
    document.getElementById('btn-mr').setAttribute('aria-pressed', lang === 'mr');
    applyTranslations(lang);
}

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => { document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30); });

/* ── Autocomplete ── */
const inp = document.getElementById('city-input'), drop = document.getElementById('ac-drop');
inp.addEventListener('input', () => {
    const v = inp.value.trim().toLowerCase();
    if (!v) { drop.classList.remove('open'); drop.innerHTML = ''; return; }
    const matches = CITIES.filter(c => c.n.toLowerCase().includes(v) || c.nr.includes(v));
    if (!matches.length) { drop.classList.remove('open'); return; }
    drop.innerHTML = matches.map(c => `<div class="ac-item" data-id="${c.id}">${currentLang === 'mr' ? c.nr : c.n}, ${currentLang === 'mr' ? c.cr : c.c}</div>`).join('');
    drop.classList.add('open');
    drop.querySelectorAll('.ac-item').forEach(item => { item.onclick = () => { const city = CITIES.find(ci => ci.id === item.dataset.id); if (city) { inp.value = currentLang === 'mr' ? city.nr : city.n; drop.classList.remove('open'); showWeather(city); } } });
});
document.addEventListener('click', e => { if (!e.target.closest('.weather-search-wrap')) drop.classList.remove('open'); });

/* ── Check Weather Button ── */
document.getElementById('check-btn').addEventListener('click', () => {
    const v = inp.value.trim().toLowerCase();
    const city = CITIES.find(c => c.n.toLowerCase() === v || c.nr === v || c.id === v);
    if (city) showWeather(city);
    drop.classList.remove('open');
});

let activeCity = null;
function showWeather(city) {
    activeCity = city;
    renderAll(city);
    ['weather-main-wrap', 'forecast-section', 'heatmap-section', 'climate-section'].forEach(id => document.getElementById(id).classList.add('visible'));
    document.getElementById('weather-main-wrap').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderAll(city) {
    const mr = currentLang === 'mr';
    /* Main card */
    document.getElementById('wm-city').textContent = mr ? city.nr : city.n;
    document.getElementById('wm-country').textContent = mr ? city.cr : city.c;
    document.getElementById('wm-emoji').textContent = city.emoji;
    animateCount('wm-temp', city.temp, '°C');
    const statsData = [
        { icon: '💧', val: city.hum + '%', label: mr ? 'आर्द्रता' : 'Humidity' },
        { icon: '💨', val: city.wind + ' km/h', label: mr ? 'वारा' : 'Wind Speed' },
        { icon: '🌡️', val: city.feel + '°C', label: mr ? 'जाणवते' : 'Feels Like' },
        { icon: '👁️', val: city.vis + ' km', label: mr ? 'दृश्यता' : 'Visibility' },
        { icon: '☀️', val: city.uv, label: mr ? 'UV निर्देशांक' : 'UV Index' },
        { icon: '🌅', val: city.rise, label: mr ? 'सूर्योदय' : 'Sunrise' }
    ];
    document.getElementById('wm-stats').innerHTML = statsData.map(s => `<div class="stat-chip"><div class="stat-chip-icon">${s.icon}</div><div class="stat-chip-val">${s.val}</div><div class="stat-chip-label">${s.label}</div></div>`).join('');
    document.getElementById('wm-condition').textContent = (mr ? city.condMr : city.cond);

    /* Forecast */
    document.getElementById('forecast-strip').innerHTML = city.forecast.map((f, i) => `<div class="fc-card${i === 0 ? ' today' : ''}"><div class="fc-day">${f.d}</div><div class="fc-emoji">${f.e}</div><div class="fc-temps"><span class="fc-hi">${f.hi}°</span> / <span class="fc-lo">${f.lo}°</span></div><div class="fc-rain-bar"><div class="fc-rain-fill" style="width:${f.rain}%"></div></div></div>`).join('');

    /* Heatmap */
    document.getElementById('heatmap-row').innerHTML = city.heatmap.map((h, i) => {
        let bg;
        if (h.s <= 3) bg = '#2D3748'; else if (h.s <= 6) bg = 'rgba(0,210,255,0.3)'; else if (h.s <= 8) bg = 'rgba(0,210,255,0.6)'; else bg = '#00D2FF';
        const tip = mr ? `सर्वोत्तम: ${h.act}` : `Best for: ${h.act}`;
        return `<div class="hm-tile" style="background:${bg};animation-delay:${i * 0.08}s"><div class="hm-tooltip">${tip}<br>${h.tmp} · ${h.crowd}</div><div class="hm-month">${h.m}</div><div class="hm-score">${h.s}</div></div>`;
    }).join('');

    /* Climate */
    const climates = mr ? city.climateMr : city.climate;
    document.getElementById('climate-badges').innerHTML = climates.map(c => `<span class="climate-pill">${c}</span>`).join('');
    const packs = mr ? city.packingMr : city.packing;
    document.getElementById('packing-chips').innerHTML = packs.map(p => `<span class="pack-chip">${p}</span>`).join('');
}

/* Count-up animation */
function animateCount(elId, target, suffix) {
    const el = document.getElementById(elId);
    let cur = 0; const step = Math.ceil(target / 30); const neg = target < 0;
    if (neg) { cur = target; el.textContent = cur + suffix; return; }
    const iv = setInterval(() => { cur += step; if (cur >= target) { cur = target; clearInterval(iv); } el.textContent = cur + suffix; }, 30);
}
