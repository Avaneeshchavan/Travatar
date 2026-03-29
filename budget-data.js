/* Travator Budget Data – 12 destinations */
const DEST_DATA = {
    goa: { n: "Goa", nr: "गोवा", c: "India", flight: 5500, hotel: { budget: 800, mid: 2500, luxury: 8000 }, food: { backpacker: 400, comfort: 1200, premium: 3000 }, activities: { backpacker: 500, comfort: 1500, premium: 4000 }, transport: { backpacker: 200, comfort: 600, premium: 1800 }, shopping: { backpacker: 300, comfort: 1000, premium: 3500 } },
    delhi: { n: "Delhi", nr: "दिल्ली", c: "India", flight: 4500, hotel: { budget: 700, mid: 2200, luxury: 7500 }, food: { backpacker: 350, comfort: 1000, premium: 2800 }, activities: { backpacker: 400, comfort: 1200, premium: 3500 }, transport: { backpacker: 150, comfort: 500, premium: 1500 }, shopping: { backpacker: 400, comfort: 1200, premium: 4000 } },
    mumbai: { n: "Mumbai", nr: "मुंबई", c: "India", flight: 5000, hotel: { budget: 900, mid: 2800, luxury: 9000 }, food: { backpacker: 400, comfort: 1100, premium: 3200 }, activities: { backpacker: 500, comfort: 1400, premium: 4500 }, transport: { backpacker: 180, comfort: 550, premium: 1600 }, shopping: { backpacker: 500, comfort: 1500, premium: 5000 } },
    kerala: { n: "Kerala", nr: "केरळ", c: "India", flight: 6000, hotel: { budget: 600, mid: 2000, luxury: 7000 }, food: { backpacker: 300, comfort: 900, premium: 2500 }, activities: { backpacker: 600, comfort: 1800, premium: 5000 }, transport: { backpacker: 200, comfort: 600, premium: 2000 }, shopping: { backpacker: 250, comfort: 800, premium: 2500 } },
    rajasthan: { n: "Rajasthan", nr: "राजस्थान", c: "India", flight: 4800, hotel: { budget: 500, mid: 1800, luxury: 6500 }, food: { backpacker: 280, comfort: 800, premium: 2200 }, activities: { backpacker: 400, comfort: 1300, premium: 4000 }, transport: { backpacker: 200, comfort: 500, premium: 1500 }, shopping: { backpacker: 400, comfort: 1200, premium: 4000 } },
    manali: { n: "Manali", nr: "मनाली", c: "India", flight: 5500, hotel: { budget: 600, mid: 2000, luxury: 6000 }, food: { backpacker: 300, comfort: 900, premium: 2500 }, activities: { backpacker: 500, comfort: 1500, premium: 4500 }, transport: { backpacker: 150, comfort: 400, premium: 1200 }, shopping: { backpacker: 200, comfort: 600, premium: 2000 } },
    bali: { n: "Bali", nr: "बाली", c: "Indonesia", flight: 22000, hotel: { budget: 1200, mid: 3500, luxury: 12000 }, food: { backpacker: 500, comfort: 1500, premium: 4000 }, activities: { backpacker: 800, comfort: 2500, premium: 7000 }, transport: { backpacker: 300, comfort: 800, premium: 2500 }, shopping: { backpacker: 500, comfort: 1500, premium: 5000 } },
    paris: { n: "Paris", nr: "पॅरिस", c: "France", flight: 45000, hotel: { budget: 3000, mid: 8000, luxury: 25000 }, food: { backpacker: 1500, comfort: 4000, premium: 10000 }, activities: { backpacker: 1000, comfort: 3000, premium: 8000 }, transport: { backpacker: 500, comfort: 1200, premium: 3500 }, shopping: { backpacker: 1000, comfort: 3000, premium: 10000 } },
    tokyo: { n: "Tokyo", nr: "टोकियो", c: "Japan", flight: 42000, hotel: { budget: 2500, mid: 7000, luxury: 22000 }, food: { backpacker: 1200, comfort: 3500, premium: 9000 }, activities: { backpacker: 800, comfort: 2500, premium: 7000 }, transport: { backpacker: 600, comfort: 1500, premium: 4000 }, shopping: { backpacker: 1000, comfort: 3000, premium: 8000 } },
    dubai: { n: "Dubai", nr: "दुबई", c: "UAE", flight: 25000, hotel: { budget: 2000, mid: 6000, luxury: 20000 }, food: { backpacker: 1000, comfort: 3000, premium: 8000 }, activities: { backpacker: 1500, comfort: 4000, premium: 12000 }, transport: { backpacker: 400, comfort: 1200, premium: 3500 }, shopping: { backpacker: 2000, comfort: 5000, premium: 15000 } },
    london: { n: "London", nr: "लंडन", c: "UK", flight: 48000, hotel: { budget: 3500, mid: 9000, luxury: 28000 }, food: { backpacker: 1800, comfort: 4500, premium: 11000 }, activities: { backpacker: 1200, comfort: 3500, premium: 9000 }, transport: { backpacker: 600, comfort: 1500, premium: 4000 }, shopping: { backpacker: 1500, comfort: 4000, premium: 12000 } },
    newyork: { n: "New York", nr: "न्यूयॉर्क", c: "USA", flight: 55000, hotel: { budget: 4000, mid: 10000, luxury: 30000 }, food: { backpacker: 2000, comfort: 5000, premium: 12000 }, activities: { backpacker: 1500, comfort: 4000, premium: 10000 }, transport: { backpacker: 500, comfort: 1200, premium: 3500 }, shopping: { backpacker: 2000, comfort: 5000, premium: 15000 } }
};

const TIPS = {
    backpacker: {
        en: [{ t: "🏠 Stay in Hostels", d: "Dormitory beds save up to 70% vs hotels. Use Hostelworld for verified reviews." }, { t: "🍜 Eat Local", d: "Street food and local markets offer authentic flavors at a fraction of restaurant prices." }, { t: "🚶 Walk Everywhere", d: "Most cities are walkable. Use free walking tours to explore and save on transport." }],
        mr: [{ t: "🏠 हॉस्टेलमध्ये राहा", d: "डॉर्म बेड हॉटेलपेक्षा ७०% स्वस्त. Hostelworld वापरा." }, { t: "🍜 स्थानिक खा", d: "स्ट्रीट फूड आणि स्थानिक बाजार स्वस्त आणि चवदार." }, { t: "🚶 चालत फिरा", d: "बहुतेक शहरे चालण्यायोग्य. मोफत वॉकिंग टूर वापरा." }]
    },
    comfort: {
        en: [{ t: "📅 Book Early", d: "Reserve flights & hotels 2-3 months ahead for the best deals and availability." }, { t: "🎫 City Passes", d: "Multi-attraction passes save 25-40% on sightseeing. Check local tourism boards." }, { t: "🍽️ Mix Dining", d: "Alternate between fine restaurants and local gems. Lunch menus are often cheaper than dinner." }],
        mr: [{ t: "📅 लवकर बुक करा", d: "२-३ महिने आधी विमान व हॉटेल बुक केल्यास उत्तम सवलती." }, { t: "🎫 सिटी पास", d: "मल्टी-अट्रॅक्शन पास २५-४०% बचत करतात." }, { t: "🍽️ मिश्र जेवण", d: "फाइन डाइनिंग आणि स्थानिक ठिकाणी बदलून जेवा." }]
    },
    premium: {
        en: [{ t: "✈️ Business Class Deals", d: "Use points, miles, or last-minute upgrade auctions for premium flights at reduced rates." }, { t: "🏨 Loyalty Programs", d: "Join hotel loyalty programs for room upgrades, late checkouts, and exclusive amenities." }, { t: "🎯 Private Experiences", d: "Book private guided tours for personalized, crowd-free cultural immersion." }],
        mr: [{ t: "✈️ बिझनेस क्लास डील", d: "पॉइंट्स, मैल किंवा अपग्रेड लिलाव वापरून प्रीमियम फ्लाइट्स." }, { t: "🏨 लॉयल्टी प्रोग्राम", d: "रूम अपग्रेड, लेट चेकआउट यांसाठी हॉटेल प्रोग्राम जॉईन करा." }, { t: "🎯 खाजगी अनुभव", d: "वैयक्तिक आणि गर्दी-मुक्त सांस्कृतिक अनुभवांसाठी खाजगी टूर बुक करा." }]
    }
};

const RATES = { USD: 0.01190, EUR: 0.01095, GBP: 0.00942, AED: 0.04371, JPY: 1.7857 };
const CUR_SYM = { USD: '$', EUR: '€', GBP: '£', AED: 'د.إ', JPY: '¥' };
