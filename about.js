/* ─── About Us Logic ─── */

const aboutStrings = {
    en: {
        /* Nav */
        'nav-home': 'Home',
        'nav-destinations': 'Destinations',
        'nav-packages': 'Packages',
        'nav-hotels': 'Hotels',
        'nav-blog': 'Blog',
        'nav-contact': 'Contact',
        'nav-book-now': 'Book Now',

        /* Hero */
        'about-hero-title': 'We Make Travel Effortless',
        'about-hero-mission': 'Our mission is to bridge cultures and create memories by simplifying the way the world moves and explores.',
        'about-stat-est': 'Est. 2020',
        'about-stat-travelers': '10K+ Travelers',

        /* Story */
        'about-story-title': 'Our Story',
        'story-2020-title': '🚀 Travator was born from a backpacker\'s frustration',
        'story-2020-desc': 'Founded in the heart of a global shift, we aimed to redefine how travel is planned and experienced.',
        'story-2021-title': '🌍 Expanded to 100+ destinations',
        'story-2021-desc': 'Our network grew rapidly, bringing curated local experiences to travelers worldwide.',
        'story-2022-title': '💡 Launched AI-powered trip planner',
        'story-2022-desc': 'Introduced cutting-edge technology to provide personalized itineraries in seconds.',
        'story-2023-title': '🏆 Won Best Travel Tech Startup award',
        'story-2023-desc': 'Recognized for our innovation and commitment to transforming the travel industry.',
        'story-2024-title': '🌟 Crossed 10,000 happy travelers',
        'story-2024-desc': 'Celebrating a major milestone of spreading joy and adventure across the globe.',

        /* Team */
        'about-team-title': 'Meet the Team',
        'team-role-founder': 'Founder & CEO',
        'team-role-product': 'Head of Product',
        'team-role-tech': 'Lead Developer',
        'team-role-marketing': 'Marketing Head',
        'team-role-ops': 'Operations Manager',
        'team-role-support': 'Customer Success',
        'team-fact-1': 'Has visited 23 countries 🌍',
        'team-fact-2': 'Speaks 5 languages fluently 🗣️',
        'team-fact-3': 'Loves diving in the Maldives 🤿',
        'team-fact-4': 'A professional travel photographer 📸',
        'team-fact-5': 'Has hiked the Himalayas twice 🏔️',
        'team-fact-6': 'Expert on Kyoto\'s hidden cafes ☕',

        /* Values */
        'value-1-name': 'Trust',
        'value-1-desc': 'We prioritize transparency and reliability in every booking and interaction.',
        'value-2-name': 'Innovation',
        'value-2-desc': 'Leveraging AI and data to simplify travel planning for everyone.',
        'value-3-name': 'Community',
        'value-3-desc': 'Building a global network of explorers and local partners.',
        'value-4-name': 'Sustainability',
        'value-4-desc': 'Promoting eco-friendly travel and supporting local environments.',

        /* Partners */
        'about-partners-title': 'Trusted Partners',

        /* CTA */
        'about-cta-title': 'Start Your Journey with Travator',
        'about-cta-action': 'Plan My Trip',

        /* Footer */
        'footer-desc': 'Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.',
        'footer-company-title': 'Company',
        'footer-services-title': 'Services',
        'footer-newsletter-title': 'Stay in the Loop',
        'footer-newsletter-desc': 'Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.',
        'newsletter-btn-text': 'Subscribe',
        'fc-about': 'About Us',
        'fc-team': 'Our Team',
        'fc-careers': 'Careers',
        'fc-press': 'Press',
        'fc-partners': 'Partners',
        'fs-holiday': 'Holiday Packages',
        'fs-hotel': 'Hotel Booking',
        'fs-flight': 'Flight Booking',
        'fs-visa': 'Visa Assistance',
        'fs-insurance': 'Travel Insurance',
    },
    mr: {
        /* Nav */
        'nav-home': 'मुखपृष्ठ',
        'nav-destinations': 'गंतव्ये',
        'nav-packages': 'पॅकेजेस',
        'nav-hotels': 'हॉटेल्स',
        'nav-blog': 'ब्लॉग',
        'nav-contact': 'संपर्क',
        'nav-book-now': 'आत्ताच बुक करा',

        /* Hero */
        'about-hero-title': 'आम्ही प्रवास सहज बनवतो',
        'about-hero-mission': 'जगातील प्रवासाच्या पद्धती सोप्या करून संस्कृतींना जोडणे आणि आठवणी निर्माण करणे हे आमचे ध्येय आहे.',
        'about-stat-est': 'स्थापना २०२०',
        'about-stat-travelers': '१०,०००+ प्रवासी',

        /* Story */
        'about-story-title': 'आमची कहाणी',
        'story-2020-title': '🚀 ट्रॅव्हॅटरचा जन्म एका बॅकपॅकरच्या निराशेमधून झाला',
        'story-2020-desc': 'जागतिक बदलाच्या मध्यभागी स्थापन झालेले, आमचे उद्दिष्ट प्रवास कसा नियोजित आणि अनुभवला जातो हे पुन्हा परिभाषित करणे होते.',
        'story-2021-title': '🌍 १००+ गंतव्यस्थानांपर्यंत विस्तार',
        'story-2021-desc': 'आमचे नेटवर्क वेगाने वाढले, जगभरातील प्रवाशांसाठी निवडक स्थानिक अनुभव घेऊन आले.',
        'story-2022-title': '💡 AI-आधारित ट्रिप प्लॅनर लाँच केले',
        'story-2022-desc': 'सेकंदात वैयक्तिकृत प्रवास योजना प्रदान करण्यासाठी अत्याधुनिक तंत्रज्ञान सादर केले.',
        'story-2023-title': '🏆 सर्वोत्तम ट्रॅव्हल टेक स्टार्टअप पुरस्कार जिंकला',
        'story-2023-desc': 'प्रवास उद्योगात बदल घडवण्यासाठी आमच्या नाविन्यपूर्णतेची आणि वचनबद्धतेची दखल घेण्यात आली.',
        'story-2024-title': '🌟 १०,००० आनंदी प्रवाशांचा टप्पा ओलांडला',
        'story-2024-desc': 'जगभरात आनंद आणि साहसं पसरवण्याचा एक मोठा टप्पा साजरा करत आहोत.',

        /* Team */
        'about-team-title': 'आमच्या टीमला भेटा',
        'team-role-founder': 'संस्थापक आणि CEO',
        'team-role-product': 'उत्पादन प्रमुख',
        'team-role-tech': 'मुख्य डेव्हलपर',
        'team-role-marketing': 'मार्केटिंग प्रमुख',
        'team-role-ops': 'ऑपरेशन्स मॅनेजर',
        'team-role-support': 'ग्राहक यश',
        'team-fact-1': '२३ देशांना भेट दिली आहे 🌍',
        'team-fact-2': '५ भाषा अस्खलितपणे बोलतात 🗣️',
        'team-fact-3': 'मालदीवमध्ये डायव्हिंग करायला आवडते 🤿',
        'team-fact-4': 'एक व्यावसायिक ट्रॅव्हल फोटोग्राफर 📸',
        'team-fact-5': 'हिमालयात दोनदा गिर्यारोहण केले आहे 🏔️',
        'team-fact-6': 'क्योतोच्या लपलेल्या कॅफेमध्ये तज्ञ ☕',

        /* Values */
        'value-1-name': 'विश्वास',
        'value-1-desc': 'आम्ही प्रत्येक बुकिंग आणि संवादात पारदर्शकता आणि विश्वासार्हतेला प्राधान्य देतो.',
        'value-2-name': 'नाविन्यपूर्णता',
        'value-2-desc': 'प्रत्येकासाठी प्रवास नियोजन सुलभ करण्यासाठी AI आणि डेटाचा वापर.',
        'value-3-name': 'समुदाय',
        'value-3-desc': 'अन्वेषक आणि स्थानिक भागीदारांचे जागतिक नेटवर्क तयार करणे.',
        'value-4-name': 'शाश्वतता',
        'value-4-desc': 'पर्यावरणपूरक प्रवासाला प्रोत्साहन देणे आणि स्थानिक पर्यावरणास पाठिंबा देणे.',

        /* Partners */
        'about-partners-title': 'विश्वासू भागीदार',

        /* CTA */
        'about-cta-title': 'Travator सोबत तुमचा प्रवास सुरू करा',
        'about-cta-action': 'माझी सहल प्लॅन करा',

        /* Footer */
        'footer-desc': 'असाधारण प्रवास अनुभवांसाठी तुमचा विश्वासू साथीदार. आम्ही प्रत्येक प्रवासाला सांगण्यासारखी गोष्ट बनवतो.',
        'footer-company-title': 'कंपनी',
        'footer-services-title': 'सेवा',
        'footer-newsletter-title': 'माहितीत राहा',
        'footer-newsletter-desc': 'एक्स्क्लुझिव्ह डील, प्रवास टिप्स आणि गंतव्य प्रेरणा थेट इनबॉक्समध्ये मिळवा.',
        'newsletter-btn-text': 'सदस्यता घ्या',
        'fc-about': 'आमच्याबद्दल',
        'fc-team': 'आमची टीम',
        'fc-careers': 'करिअर',
        'fc-press': 'प्रेस',
        'fc-partners': 'भागीदार',
        'fs-holiday': 'सुट्टी पॅकेजेस',
        'fs-hotel': 'हॉटेल बुकिंग',
        'fs-flight': 'विमान बुकिंग',
        'fs-visa': 'व्हिसा सहाय्य',
        'fs-insurance': 'प्रवास विमा',
    }
};

let currentLang = 'en';

function applyTranslations(lang) {
    const t = aboutStrings[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.textContent = t[key];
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

    setTimeout(() => {
        applyTranslations(lang);
        document.body.style.opacity = '1';
    }, 200);
};

/* ─── Scroll Reveal Animation ─── */
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));
}

/* ─── Navbar Scroll Effect ─── */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    applyTranslations('en');
    initReveal();
    initNavbar();
});
