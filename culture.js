/* ── Culture Guide Logic ── */
(function () {
    const keys = Object.keys(cultureData);
    let lang = 'en', activeCountry = keys[0], quizAnswered = [];

    /* ── Tabs ── */
    const tabsEl = document.getElementById('tabs-inner');
    keys.forEach(k => {
        const d = cultureData[k];
        const b = document.createElement('button');
        b.className = 'tab-btn' + (k === activeCountry ? ' active' : '');
        b.textContent = d.flag + ' ' + d.label.en;
        b.dataset.country = k;
        b.onclick = () => switchCountry(k);
        tabsEl.appendChild(b);
    });

    function switchCountry(k) {
        activeCountry = k;
        quizAnswered = [];
        document.querySelectorAll('.tab-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.country === k);
        });
        /* Update hero background */
        const heroBg = document.querySelector('.culture-hero-bg');
        if (heroBg) {
            heroBg.style.opacity = '0';
            setTimeout(() => {
                heroBg.style.backgroundImage = `url('https://images.unsplash.com/${cultureData[k].heroImg}?w=1400&q=80')`;
                heroBg.style.opacity = '1';
            }, 300);
        }
        render();
    }

    /* ── Main Render ── */
    function render() {
        const d = cultureData[activeCountry];
        const s = uiStrings[lang];
        const body = document.getElementById('culture-body');
        let h = '';

        /* Do's & Don'ts */
        h += `<h2 class="section-heading"><span class="section-heading-icon">📋</span>${s['c-dos']} & ${s['c-donts']}</h2>`;
        h += `<div class="dd-grid"><div>`;
        h += `<div class="dd-col-title">${s['c-dos']}</div>`;
        d.dos[lang].forEach(t => { h += `<div class="dd-card dd-do"><span class="dd-icon">✅</span><span>${t}</span></div>`; });
        h += `</div><div>`;
        h += `<div class="dd-col-title">${s['c-donts']}</div>`;
        d.donts[lang].forEach(t => { h += `<div class="dd-card dd-dont"><span class="dd-icon">❌</span><span>${t}</span></div>`; });
        h += `</div></div>`;

        /* Foods */
        h += `<h2 class="section-heading"><span class="section-heading-icon">🍽️</span>${s['c-foods']}</h2>`;
        h += `<div class="food-strip">`;
        d.foods.forEach(f => {
            const spice = f.spice > 0 ? '🌶️'.repeat(f.spice) : '—';
            h += `<div class="food-card">
      <img class="food-img" src="https://images.unsplash.com/${f.img}?w=500&q=80" alt="${f.name}" loading="lazy"/>
      <div class="food-body">
        <div class="food-name">${f.name}</div>
        <div class="food-desc">${f.desc[lang]}</div>
        <div class="food-spice" title="${s['c-spice']}">${spice}</div>
      </div>
    </div>`;
        });
        h += `</div>`;

        /* Phrases */
        h += `<h2 class="section-heading"><span class="section-heading-icon">🗣️</span>${s['c-phrases']}</h2>`;
        h += `<table class="phrases-table"><thead><tr><th>${s['c-en']}</th><th>${s['c-local']}</th><th>${s['c-pron']}</th></tr></thead><tbody>`;
        d.phrases.forEach(p => {
            h += `<tr><td>${p.en}</td><td>${p.local}</td><td>${p.pron}</td></tr>`;
        });
        h += `</tbody></table>`;

        /* Dress Code */
        h += `<h2 class="section-heading"><span class="section-heading-icon">👔</span>${s['c-dress']}</h2>`;
        h += `<div class="dress-grid">`;
        const dressTypes = [
            { key: 'formal', emoji: '👔', label: s['c-formal'] },
            { key: 'casual', emoji: '👕', label: s['c-casual'] },
            { key: 'religious', emoji: '🛕', label: s['c-religious'] }
        ];
        dressTypes.forEach(dt => {
            h += `<div class="dress-card">
      <div class="dress-emoji">${dt.emoji}</div>
      <div class="dress-label">${dt.label}</div>
      <div class="dress-text">${d.dress[dt.key][lang]}</div>
    </div>`;
        });
        h += `</div>`;

        /* Tipping */
        h += `<h2 class="section-heading"><span class="section-heading-icon">💰</span>${s['c-tipping']}</h2>`;
        h += `<div class="tip-wrap">
    <div class="tip-bar-track">
      <div class="tip-bar-fill" style="width:0%" id="tip-fill"></div>
      <div class="tip-pct" id="tip-pct">${d.tipping.pct}% — ${d.tipping.ctx[lang]}</div>
    </div>
    <div class="tip-labels"><span>${s['c-tip-low']}</span><span>${s['c-tip-high']}</span></div>
    <div class="tip-context">${d.tipping.ctx[lang]}</div>
  </div>`;

        /* Quiz */
        h += `<div class="quiz-section">`;
        h += `<h2 class="section-heading"><span class="section-heading-icon">🧠</span>${s['c-quiz-title']}</h2>`;
        d.quiz.forEach((q, i) => {
            h += `<div class="quiz-card" id="qcard-${i}">
      <div class="quiz-q">${i + 1}. ${q.q[lang]}</div>
      <div class="quiz-actions">
        <button class="quiz-btn quiz-btn-true" onclick="answerQuiz(${i},true)">${s['c-true']}</button>
        <button class="quiz-btn quiz-btn-false" onclick="answerQuiz(${i},false)">${s['c-false']}</button>
      </div>
      <div class="quiz-feedback" id="qfb-${i}"></div>
    </div>`;
        });
        h += `<div class="quiz-result" id="quiz-result">
    <div class="score-ring-wrap">
      <svg class="score-ring" viewBox="0 0 120 120" width="120" height="120">
        <defs><linearGradient id="tealGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#00D2FF"/><stop offset="100%" stop-color="#3A7BD5"/></linearGradient></defs>
        <circle class="score-ring-bg" cx="60" cy="60" r="50"/>
        <circle class="score-ring-fill" id="score-ring" cx="60" cy="60" r="50"/>
      </svg>
      <div class="score-text" id="score-text">0/5</div>
    </div>
    <div class="score-message" id="score-msg"></div>
    <button class="retry-btn" onclick="retryQuiz()">${s['c-retry']}</button>
  </div>`;
        h += `</div>`;

        body.innerHTML = h;

        /* Animate tip bar */
        requestAnimationFrame(() => {
            const fill = document.getElementById('tip-fill');
            const pct = document.getElementById('tip-pct');
            if (fill) {
                fill.style.width = d.tipping.level + '%';
                pct.style.left = d.tipping.level + '%';
            }
        });
    }

    /* ── Quiz Logic ── */
    window.answerQuiz = function (i, ans) {
        const d = cultureData[activeCountry];
        const correct = d.quiz[i].a === ans;
        const card = document.getElementById('qcard-' + i);
        const fb = document.getElementById('qfb-' + i);
        const s = uiStrings[lang];

        card.classList.add(correct ? 'correct' : 'wrong');
        card.querySelectorAll('.quiz-btn').forEach(b => b.disabled = true);

        fb.classList.add('show', correct ? 'is-correct' : 'is-wrong');
        if (correct) {
            fb.textContent = '✓ ' + (lang === 'mr' ? 'बरोबर!' : 'Correct!');
        } else {
            fb.textContent = '✗ ' + (lang === 'mr' ? 'चुकीचे! बरोबर उत्तर: ' : 'Wrong! Answer: ') + (d.quiz[i].a ? (s['c-true']) : (s['c-false']));
        }

        quizAnswered.push(correct);
        if (quizAnswered.length === 5) showScore();
    };

    function showScore() {
        const s = uiStrings[lang];
        const score = quizAnswered.filter(Boolean).length;
        const result = document.getElementById('quiz-result');
        result.classList.add('show');
        document.getElementById('score-text').textContent = score + '/5';
        document.getElementById('score-msg').textContent = s['c-score'] + ' ' + score + ' ' + s['c-outof'];

        const ring = document.getElementById('score-ring');
        const circumference = 2 * Math.PI * 50;
        const offset = circumference - (score / 5) * circumference;
        requestAnimationFrame(() => { ring.style.strokeDashoffset = offset; });
    }

    window.retryQuiz = function () {
        quizAnswered = [];
        render();
        document.querySelector('.quiz-section').scrollIntoView({ behavior: 'smooth' });
    };

    /* ── i18n ── */
    window.setLang = function (l) {
        lang = l;
        document.getElementById('btn-en').classList.toggle('active', l === 'en');
        document.getElementById('btn-mr').classList.toggle('active', l === 'mr');
        document.getElementById('btn-en').setAttribute('aria-pressed', l === 'en');
        document.getElementById('btn-mr').setAttribute('aria-pressed', l === 'mr');

        /* Update tabs */
        document.querySelectorAll('.tab-btn').forEach(b => {
            const k = b.dataset.country;
            b.textContent = cultureData[k].flag + ' ' + cultureData[k].label[l];
        });

        /* Update static i18n */
        const s = uiStrings[l];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (s[k] !== undefined) el.textContent = s[k];
        });

        render();
    };

    /* ── Init ── */
    render();

    /* Navbar scroll effect */
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
    });
})();
