/* ═══════════════════════════════════════════════════════════════
   Travator — Shared Navbar Component  
   Include this script on every page: <script src="navbar.js"></script>
   It will replace the <nav id="navbar"> element with the full navbar.
   ═══════════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ─── PAGE MAP: filename → link id ─── */
    const PAGE_MAP = {
        'index.html': 'home', '': 'home',
        'destinations.html': 'explore',
        'trip-planner.html': 'planner',
        'weather.html': 'weather',
        'budget.html': 'budget',
        'culture.html': 'culture',
        'packing.html': 'packing',
        'reviews.html': 'reviews',
        'about.html': 'about',
        'contact.html': 'contact',
        'login.html': 'login',
    };

    /* ─── NAV LINKS DATA (no icons on desktop, icons in mobile) ─── */
    const NAV_LINKS = [
        { id: 'home', href: 'index.html', label: 'Home', icon: '🏠', i18n: 'nav-home' },
        { id: 'explore', href: 'destinations.html', label: 'Explore', icon: '🌍', i18n: 'nav-explore' },
        { id: 'planner', href: 'trip-planner.html', label: 'Planner', icon: '📋', i18n: 'nav-planner' },
        { id: 'weather', href: 'weather.html', label: 'Weather', icon: '🌤️', i18n: 'nav-weather' },
        { id: 'budget', href: 'budget.html', label: 'Budget', icon: '💰', i18n: 'nav-budget' },
        { id: 'culture', href: 'culture.html', label: 'Culture', icon: '🎭', i18n: 'nav-culture' },
        { id: 'packing', href: 'packing.html', label: 'Packing', icon: '🧳', i18n: 'nav-packing' },
        { id: 'reviews', href: 'reviews.html', label: 'Reviews', icon: '⭐', i18n: 'nav-reviews' },
        { id: 'about', href: 'about.html', label: 'About', icon: 'ℹ️', i18n: 'nav-about' },
        { id: 'contact', href: 'contact.html', label: 'Contact', icon: '📞', i18n: 'nav-contact' },
    ];

    /* ─── DETECT CURRENT PAGE ─── */
    const filename = location.pathname.split('/').pop() || 'index.html';
    const currentPage = PAGE_MAP[filename] || 'home';
    const isLoginPage = filename === 'login.html';

    /* ─── CHECK LOGIN STATE ─── */
    function getUser() {
        try { return JSON.parse(localStorage.getItem('travator_user')); } catch { return null; }
    }

    function getInitials(name) {
        if (!name) return '?';
        return name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
    }

    /* ─── BUILD NAVBAR HTML ─── */
    function buildNavbar() {
        const user = getUser();
        const isLoggedIn = user && user.loggedIn;

        /* Desktop nav links */
        const desktopLinks = NAV_LINKS.map(l =>
            `<li><a href="${l.href}" data-nav-id="${l.id}" data-i18n="${l.i18n}" class="${l.id === currentPage ? 'active' : ''}">${l.label}</a></li>`
        ).join('');

        /* Mobile nav links (icon + label) */
        const mobileLinks = NAV_LINKS.map(l =>
            `<a href="${l.href}" class="mobile-nav-link ${l.id === currentPage ? 'active' : ''}" data-nav-id="${l.id}" data-i18n="${l.i18n}">
        <span class="mobile-nav-icon">${l.icon}</span><span>${l.label}</span>
      </a>`
        ).join('');

        /* Right side auth */
        let authHTML = '';
        if (isLoggedIn) {
            const initials = getInitials(user.name);
            const firstName = user.name ? user.name.split(' ')[0] : 'User';
            authHTML = `
        <div class="nav-user" id="navUser">
          <div class="nav-avatar">${initials}</div>
          <span class="nav-user-name">${firstName}</span>
          <svg class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>
          <div class="nav-dropdown" id="navDropdown">
            <a href="#" data-i18n="nav-trips">My Trips</a>
            <a href="#" data-i18n="nav-myreviews">My Reviews</a>
            <a href="#" data-i18n="nav-profile">My Profile</a>
            <a href="#" data-i18n="nav-settings">Settings</a>
            <div class="dropdown-divider"></div>
            <a href="#" id="signOutBtn" class="sign-out-link" data-i18n="nav-signout">Sign Out</a>
          </div>
        </div>`;
        } else {
            authHTML = `<a href="login.html" class="nav-auth-btn ${isLoginPage ? 'nav-auth-active' : ''}" data-i18n="nav-signin">Sign In / Register</a>`;
        }

        /* Mobile bottom auth */
        let mobileAuth = '';
        if (isLoggedIn) {
            const firstName = user.name ? user.name.split(' ')[0] : 'User';
            mobileAuth = `
        <div class="mobile-user-info">
          <div class="nav-avatar">${getInitials(user.name)}</div>
          <span>${firstName}</span>
        </div>
        <a href="#" class="mobile-signout" id="mobileSignOut" data-i18n="nav-signout">Sign Out</a>`;
        } else {
            mobileAuth = `<a href="login.html" class="mobile-auth-btn" data-i18n="nav-signin">Sign In / Register</a>`;
        }

        return `
      <a href="index.html" class="nav-logo" aria-label="Travator Home">
        <img src="Travatar Logo.png" alt="Travator" class="logo-img" />
      </a>

      <ul class="nav-links">${desktopLinks}</ul>

      <div class="nav-right">
        <div class="lang-toggle" role="group" aria-label="Language selector">
          <button class="lang-btn active" id="btn-en" aria-pressed="true" onclick="setLang('en')">EN</button>
          <button class="lang-btn" id="btn-mr" aria-pressed="false" onclick="setLang('mr')">मराठी</button>
        </div>
        ${authHTML}
        <button class="hamburger" id="hamburgerBtn" aria-label="Open menu">
          <span></span><span></span><span></span>
        </button>
      </div>

      <!-- Mobile Menu Overlay -->
      <div class="mobile-menu" id="mobileMenu">
        <div class="mobile-menu-header">
          <a href="index.html" class="nav-logo" aria-label="Travator Home">
            <img src="Travatar Logo.png" alt="Travator" class="logo-img" />
          </a>
          <button class="mobile-close" id="mobileCloseBtn" aria-label="Close menu">✕</button>
        </div>
        <div class="mobile-nav-links">${mobileLinks}</div>
        <div class="mobile-bottom">
          ${mobileAuth}
          <div class="mobile-lang-toggle">
            <button class="lang-btn active" id="btn-en-mob" onclick="setLang('en')">EN</button>
            <button class="lang-btn" id="btn-mr-mob" onclick="setLang('mr')">मराठी</button>
          </div>
        </div>
      </div>`;
    }

    /* ─── INJECT ─── */
    const nav = document.getElementById('navbar');
    if (!nav) return;
    nav.innerHTML = buildNavbar();

    /* ─── HAMBURGER TOGGLE ─── */
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileCloseBtn');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
            hamburger.classList.add('is-active');
        });
    }

    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        hamburger.classList.remove('is-active');
    }

    if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);

    /* Close mobile menu when clicking a link */
    document.querySelectorAll('.mobile-nav-link').forEach(l =>
        l.addEventListener('click', closeMobileMenu)
    );

    /* ─── USER DROPDOWN ─── */
    const navUser = document.getElementById('navUser');
    if (navUser) {
        navUser.addEventListener('click', (e) => {
            e.stopPropagation();
            navUser.classList.toggle('open');
        });
        document.addEventListener('click', () => navUser.classList.remove('open'));
    }

    /* ─── SIGN OUT ─── */
    function handleSignOut(e) {
        e.preventDefault();
        localStorage.removeItem('travator_user');
        window.location.reload();
    }

    const signOutBtn = document.getElementById('signOutBtn');
    if (signOutBtn) signOutBtn.addEventListener('click', handleSignOut);
    const mobileSignOut = document.getElementById('mobileSignOut');
    if (mobileSignOut) mobileSignOut.addEventListener('click', handleSignOut);

    /* ─── ACTIVE LINK ON HASH CHANGE ─── */
    window.addEventListener('hashchange', () => {
        /* For pages that use hash-based sections, we keep the page active */
        /* This is mostly for index.html hash links */
    });

    /* ─── SYNC LANG BUTTONS (mobile + desktop) ─── */
    const origSetLang = window.setLang;
    window.setLang = function (lang) {
        document.querySelectorAll('.lang-btn').forEach(b => {
            const isEN = b.id.startsWith('btn-en');
            const isMR = b.id.startsWith('btn-mr');
            b.classList.toggle('active', (lang === 'en' && isEN) || (lang === 'mr' && isMR));
        });
        if (typeof origSetLang === 'function') origSetLang(lang);
    };

})();
