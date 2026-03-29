/* ═══════════════════════════════════════════════
   TRAVATOR — Budget Calculator Logic (budget.js)
   ═══════════════════════════════════════════════ */

/* ── i18n ── */
const strings = {
    en: {
        'nav-home': 'Home', 'nav-destinations': 'Destinations', 'nav-packages': 'Packages', 'nav-hotels': 'Hotels', 'nav-blog': 'Blog', 'nav-contact': 'Contact', 'nav-book-now': 'Book Now',
        'b-hero-title': 'Budget Calculator', 'b-hero-sub': 'Travel smart, spend right', 'b-plan': 'Plan Your Budget',
        'b-dest': '📍 Destination', 'b-choose': 'Choose destination...', 'b-duration': '🌙 Trip Duration', 'b-nights': 'nights',
        'b-travelers': '👥 Travelers', 'b-accom': '🏨 Accommodation', 'b-style': '✨ Travel Style',
        'b-budget': 'Budget', 'b-mid': 'Mid-range', 'b-luxury': 'Luxury', 'b-backpacker': 'Backpacker', 'b-comfort': 'Comfort', 'b-premium': 'Premium',
        'b-calc': 'Calculate Budget', 'b-placeholder': 'Select a destination and hit Calculate!', 'b-breakdown': 'Budget Breakdown',
        'b-total': 'Total', 'b-itemized': 'Itemized Costs', 'b-cat': 'Category', 'b-unit': 'Unit Cost', 'b-units': 'Units', 'b-total-col': 'Total',
        'b-compare': 'Compare up to 3 destinations', 'b-add-dest': '+ Add destination', 'b-converter': 'Currency Converter',
        'b-tips-title': 'Smart Travel Tips', 'b-export': '📥 Export Budget',
        'footer-desc': 'Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.',
        'footer-company-title': 'Company', 'footer-services-title': 'Services', 'footer-newsletter-title': 'Stay in the Loop',
        'footer-newsletter-desc': 'Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.',
        'newsletter-btn-text': 'Subscribe', 'fc-about': 'About Us', 'fc-team': 'Our Team', 'fc-careers': 'Careers', 'fc-press': 'Press', 'fc-partners': 'Partners',
        'fs-holiday': 'Holiday Packages', 'fs-hotel': 'Hotel Booking', 'fs-flight': 'Flight Booking', 'fs-visa': 'Visa Assistance', 'fs-insurance': 'Travel Insurance'
    },
    mr: {
        'nav-home': 'मुखपृष्ठ', 'nav-destinations': 'गंतव्ये', 'nav-packages': 'पॅकेजेस', 'nav-hotels': 'हॉटेल्स', 'nav-blog': 'ब्लॉग', 'nav-contact': 'संपर्क', 'nav-book-now': 'आत्ताच बुक करा',
        'b-hero-title': 'बजेट कॅल्क्युलेटर', 'b-hero-sub': 'हुशारीने प्रवास करा, योग्य खर्च करा', 'b-plan': 'तुमचे बजेट ठरवा',
        'b-dest': '📍 गंतव्य', 'b-choose': 'गंतव्य निवडा...', 'b-duration': '🌙 प्रवास कालावधी', 'b-nights': 'रात्री',
        'b-travelers': '👥 प्रवासी', 'b-accom': '🏨 निवास', 'b-style': '✨ प्रवास शैली',
        'b-budget': 'बजेट', 'b-mid': 'मध्यम', 'b-luxury': 'लक्झरी', 'b-backpacker': 'बॅकपॅकर', 'b-comfort': 'कम्फर्ट', 'b-premium': 'प्रीमियम',
        'b-calc': 'बजेट मोजा', 'b-placeholder': 'गंतव्य निवडा आणि मोजा बटण दाबा!', 'b-breakdown': 'बजेट तपशील',
        'b-total': 'एकूण', 'b-itemized': 'तपशीलवार खर्च', 'b-cat': 'श्रेणी', 'b-unit': 'एकक किंमत', 'b-units': 'एकके', 'b-total-col': 'एकूण',
        'b-compare': '३ गंतव्यांची तुलना करा', 'b-add-dest': '+ गंतव्य जोडा', 'b-converter': 'चलन रूपांतरक',
        'b-tips-title': 'स्मार्ट प्रवास टिप्स', 'b-export': '📥 बजेट एक्सपोर्ट करा',
        'footer-desc': 'असाधारण प्रवास अनुभवांसाठी तुमचा विश्वासू साथीदार.',
        'footer-company-title': 'कंपनी', 'footer-services-title': 'सेवा', 'footer-newsletter-title': 'माहितीत राहा',
        'footer-newsletter-desc': 'एक्स्क्लुझिव्ह डील, प्रवास टिप्स इनबॉक्समध्ये मिळवा.',
        'newsletter-btn-text': 'सदस्यता घ्या', 'fc-about': 'आमच्याबद्दल', 'fc-team': 'आमची टीम', 'fc-careers': 'करिअर', 'fc-press': 'प्रेस', 'fc-partners': 'भागीदार',
        'fs-holiday': 'सुट्टी पॅकेजेस', 'fs-hotel': 'हॉटेल बुकिंग', 'fs-flight': 'विमान बुकिंग', 'fs-visa': 'व्हिसा सहाय्य', 'fs-insurance': 'प्रवास विमा'
    }
};
let currentLang = 'en';
function applyTranslations(l) { document.querySelectorAll('[data-i18n]').forEach(el => { const k = el.getAttribute('data-i18n'); if (strings[l] && strings[l][k] !== undefined) el.textContent = strings[l][k]; }); renderTips(); }
function setLang(l) { currentLang = l; document.getElementById('btn-en').classList.toggle('active', l === 'en'); document.getElementById('btn-en').setAttribute('aria-pressed', l === 'en'); document.getElementById('btn-mr').classList.toggle('active', l === 'mr'); document.getElementById('btn-mr').setAttribute('aria-pressed', l === 'mr'); applyTranslations(l); }

/* ── Navbar scroll ── */
window.addEventListener('scroll', () => { document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 30); });

/* ── State ── */
let accomType = 'mid', styleType = 'comfort', budgetResult = null;
const COLORS = ['#00C49F', '#008272', '#4ECDC4', '#20B2AA', '#2D3748', '#73E8DE'];
const CATS_EN = ['✈️ Flights', '🏨 Hotel', '🍜 Food', '🎯 Activities', '🚌 Transport', '🛍️ Shopping'];
const CATS_MR = ['✈️ विमान', '🏨 हॉटेल', '🍜 जेवण', '🎯 क्रियाकलाप', '🚌 वाहतूक', '🛍️ खरेदी'];

/* ── Duration Slider ── */
const slider = document.getElementById('duration-slider'), sliderVal = document.getElementById('duration-val');
slider.addEventListener('input', () => { const n = slider.value; sliderVal.innerHTML = n + ' <span data-i18n="b-nights">' + (currentLang === 'mr' ? 'रात्री' : 'nights') + '</span>'; });

/* ── Stepper ── */
const travVal = document.getElementById('trav-val');
document.getElementById('trav-minus').addEventListener('click', () => { let v = parseInt(travVal.textContent); if (v > 1) travVal.textContent = v - 1; });
document.getElementById('trav-plus').addEventListener('click', () => { let v = parseInt(travVal.textContent); if (v < 20) travVal.textContent = v + 1; });

/* ── Toggle Cards ── */
document.getElementById('accom-row').addEventListener('click', e => { const card = e.target.closest('.toggle-card'); if (!card) return; document.querySelectorAll('#accom-row .toggle-card').forEach(c => c.classList.remove('selected')); card.classList.add('selected'); accomType = card.dataset.val; });
document.getElementById('style-row').addEventListener('click', e => { const card = e.target.closest('.toggle-card'); if (!card) return; document.querySelectorAll('#style-row .toggle-card').forEach(c => c.classList.remove('selected')); card.classList.add('selected'); styleType = card.dataset.val; renderTips(); });

/* ── Calculate ── */
document.getElementById('calc-btn').addEventListener('click', calculate);
function calculate() {
    const destId = document.getElementById('dest-select').value;
    if (!destId) return;
    const d = DEST_DATA[destId], nights = parseInt(slider.value), travelers = parseInt(travVal.textContent);
    const flight = d.flight * travelers;
    const hotel = d.hotel[accomType] * nights * Math.ceil(travelers / 2);
    const food = d.food[styleType] * nights * travelers;
    const act = d.activities[styleType] * nights * travelers;
    const trans = d.transport[styleType] * nights * travelers;
    const shop = d.shopping[styleType] * travelers;
    budgetResult = {
        destId, nights, travelers, items: [
            { cat: 0, unit: d.flight, units: travelers, total: flight },
            { cat: 1, unit: d.hotel[accomType], units: nights * Math.ceil(travelers / 2), total: hotel },
            { cat: 2, unit: d.food[styleType], units: nights * travelers, total: food },
            { cat: 3, unit: d.activities[styleType], units: nights * travelers, total: act },
            { cat: 4, unit: d.transport[styleType], units: nights * travelers, total: trans },
            { cat: 5, unit: d.shopping[styleType], units: travelers, total: shop }
        ]
    };
    renderOutput();
}

function getGrandTotal() { return budgetResult.items.reduce((s, i) => s + i.total, 0); }

function renderOutput() {
    document.getElementById('output-placeholder').style.display = 'none';
    document.getElementById('output-content').style.display = 'block';
    const grand = getGrandTotal();
    document.getElementById('chart-total').textContent = '₹' + grand.toLocaleString('en-IN');
    renderDonut(grand); renderLegend(grand); renderTable();
}

/* ── Donut Chart (Pure Canvas) ── */
function renderDonut(grand) {
    const canvas = document.getElementById('donut-canvas'), ctx = canvas.getContext('2d');
    const cx = 130, cy = 130, R = 110, r = 70;
    ctx.clearRect(0, 0, 260, 260);
    let startAngle = -Math.PI / 2;
    const angles = budgetResult.items.map(i => ({ frac: i.total / grand, color: COLORS[i.cat] }));
    let progress = 0; const totalFrames = 40;
    function frame() {
        progress++; const t = Math.min(progress / totalFrames, 1);
        ctx.clearRect(0, 0, 260, 260);
        let a = -Math.PI / 2;
        angles.forEach(seg => {
            const sweep = seg.frac * Math.PI * 2 * t;
            ctx.beginPath(); ctx.arc(cx, cy, R, a, a + sweep); ctx.arc(cx, cy, r, a + sweep, a, true); ctx.closePath();
            ctx.fillStyle = seg.color; ctx.fill();
            a += sweep;
        });
        if (t < 1) requestAnimationFrame(frame);
    }
    frame();
}

/* ── Legend ── */
function renderLegend(grand) {
    const cats = currentLang === 'mr' ? CATS_MR : CATS_EN;
    document.getElementById('legend').innerHTML = budgetResult.items.map(i => {
        const pct = grand ? Math.round(i.total / grand * 100) : 0;
        return `<div class="legend-item"><span class="legend-dot" style="background:${COLORS[i.cat]}"></span>${cats[i.cat]}<span class="legend-amt">₹${i.total.toLocaleString('en-IN')}</span><span class="legend-pct">${pct}%</span></div>`;
    }).join('');
}

/* ── Itemized Table ── */
function renderTable() {
    const cats = currentLang === 'mr' ? CATS_MR : CATS_EN;
    document.getElementById('cost-tbody').innerHTML = budgetResult.items.map((it, idx) =>
        `<tr><td>${cats[it.cat]}</td><td>₹${it.unit.toLocaleString('en-IN')}</td><td>${it.units}</td><td class="editable-cell" data-idx="${idx}" onclick="startEdit(this)">₹${it.total.toLocaleString('en-IN')}</td></tr>`
    ).join('');
}

/* ── Inline Edit ── */
window.startEdit = function (td) {
    const idx = parseInt(td.dataset.idx);
    const cur = budgetResult.items[idx].total;
    td.innerHTML = `<input class="edit-input" type="number" value="${cur}" onblur="finishEdit(this,${idx})" onkeydown="if(event.key==='Enter')this.blur()">`;
    td.querySelector('input').focus();
};
window.finishEdit = function (inp, idx) {
    const v = parseInt(inp.value) || 0;
    budgetResult.items[idx].total = v;
    const grand = getGrandTotal();
    document.getElementById('chart-total').textContent = '₹' + grand.toLocaleString('en-IN');
    renderDonut(grand); renderLegend(grand); renderTable();
};

/* ── Compare Destinations ── */
const compDests = []; const addBtn = document.getElementById('add-dest-btn');
addBtn.addEventListener('click', () => { if (compDests.length >= 3) return; compDests.push('goa'); renderCompare(); });

function renderCompare() {
    const ctrl = document.getElementById('compare-controls');
    ctrl.innerHTML = '';
    compDests.forEach((did, i) => {
        const wrap = document.createElement('div'); wrap.style.display = 'flex'; wrap.style.alignItems = 'center'; wrap.style.gap = '6px';
        const sel = document.createElement('select'); sel.className = 'comp-select';
        Object.keys(DEST_DATA).forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = currentLang === 'mr' ? DEST_DATA[k].nr : DEST_DATA[k].n; if (k === did) o.selected = true; sel.appendChild(o); });
        sel.addEventListener('change', () => { compDests[i] = sel.value; renderCompareTable(); });
        const rm = document.createElement('button'); rm.className = 'comp-remove'; rm.textContent = '✕';
        rm.addEventListener('click', () => { compDests.splice(i, 1); renderCompare(); });
        wrap.appendChild(sel); wrap.appendChild(rm); ctrl.appendChild(wrap);
    });
    if (compDests.length < 3) { const btn = document.createElement('button'); btn.className = 'add-dest-btn'; btn.textContent = currentLang === 'mr' ? '+ गंतव्य जोडा' : '+ Add destination'; btn.addEventListener('click', () => { compDests.push('goa'); renderCompare(); }); ctrl.appendChild(btn); }
    renderCompareTable();
}

function renderCompareTable() {
    if (!compDests.length) { document.getElementById('compare-table-wrap').style.display = 'none'; return; }
    document.getElementById('compare-table-wrap').style.display = 'block';
    const cats = currentLang === 'mr' ? CATS_MR : CATS_EN;
    const keys = ['flight', 'hotel', 'food', 'activities', 'transport', 'shopping'];
    let html = '<thead><tr><th>' + (currentLang === 'mr' ? 'श्रेणी' : 'Category') + '</th>';
    compDests.forEach(did => { html += '<th>' + (currentLang === 'mr' ? DEST_DATA[did].nr : DEST_DATA[did].n) + '</th>'; });
    html += '</tr></thead><tbody>';
    keys.forEach((key, ki) => {
        const vals = compDests.map(did => {
            const d = DEST_DATA[did];
            if (key === 'flight') return d.flight;
            if (key === 'hotel') return d.hotel[accomType];
            return d[key][styleType];
        });
        const minV = Math.min(...vals);
        html += '<tr><td>' + cats[ki] + '</td>';
        vals.forEach(v => { html += '<td class="' + (v === minV ? 'cheapest' : '') + '">₹' + v.toLocaleString('en-IN') + '</td>'; });
        html += '</tr>';
    });
    const totals = compDests.map(did => { const d = DEST_DATA[did]; return d.flight + (d.hotel[accomType]) + (d.food[styleType]) + (d.activities[styleType]) + (d.transport[styleType]) + (d.shopping[styleType]); });
    const minT = Math.min(...totals);
    html += '<tr style="font-weight:700"><td>' + (currentLang === 'mr' ? 'एकूण (प्रतिदिन)' : 'Total (per day)') + '</td>';
    totals.forEach(t => { html += '<td class="' + (t === minT ? 'cheapest' : '') + '">₹' + t.toLocaleString('en-IN') + '</td>'; });
    html += '</tr></tbody>';
    document.getElementById('compare-table').innerHTML = html;
}

/* ── Currency Converter ── */
const convInp = document.getElementById('conv-input'), convSel = document.getElementById('conv-select'), convRes = document.getElementById('conv-result');
function convert() { const amt = parseFloat(convInp.value) || 0; const cur = convSel.value; const r = RATES[cur]; const sym = CUR_SYM[cur]; convRes.textContent = '≈ ' + sym + (amt * r).toFixed(2); }
convInp.addEventListener('input', convert); convSel.addEventListener('change', convert); convert();

/* ── Tips ── */
function renderTips() {
    const tips = TIPS[styleType][currentLang];
    document.getElementById('tips-grid').innerHTML = tips.map(t => `<div class="tip-card"><h4>${t.t}</h4><p>${t.d}</p></div>`).join('');
}
renderTips();

/* ── Export ── */
document.getElementById('export-btn').addEventListener('click', () => {
    if (!budgetResult) return;
    const d = DEST_DATA[budgetResult.destId]; const cats = CATS_EN; const grand = getGrandTotal();
    let h = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Travator Budget – ${d.n}</title><style>body{font-family:'Outfit',Arial,sans-serif;background:#1A202C;color:#fff;padding:40px}h1{color:#00C49F}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{padding:12px;text-align:left;border-bottom:1px solid #2D3748}th{color:#A0AEC0;font-size:.8rem;text-transform:uppercase}.total{font-size:1.4rem;font-weight:700;color:#00C49F;margin-top:24px}</style></head><body>`;
    h += `<h1>🧮 Travator Budget Report</h1><p>Destination: <strong>${d.n}, ${d.c}</strong></p><p>Duration: ${budgetResult.nights} nights · ${budgetResult.travelers} travelers</p>`;
    h += '<table><tr><th>Category</th><th>Unit Cost</th><th>Units</th><th>Total</th></tr>';
    budgetResult.items.forEach(it => { h += `<tr><td>${cats[it.cat]}</td><td>₹${it.unit.toLocaleString('en-IN')}</td><td>${it.units}</td><td>₹${it.total.toLocaleString('en-IN')}</td></tr>`; });
    h += `</table><p class="total">Grand Total: ₹${grand.toLocaleString('en-IN')}</p><p style="color:#A0AEC0;margin-top:40px;font-size:.8rem;">Generated by Travator · ${new Date().toLocaleDateString()}</p></body></html>`;
    const blob = new Blob([h], { type: 'text/html' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `travator-budget-${d.n.toLowerCase()}.html`; a.click();
});
