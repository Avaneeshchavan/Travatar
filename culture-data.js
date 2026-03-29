const cultureData = {
    india: {
        flag: "🇮🇳", label: { en: "India", mr: "भारत" },
        heroImg: "photo-1524492412937-b28074a5d7da",
        dos: {
            en: [
                "Remove shoes before entering homes and temples",
                "Use your right hand for eating and greetings",
                "Greet with 'Namaste' — palms together",
                "Dress modestly at religious sites",
                "Bargain politely at street markets",
                "Try street food from busy stalls (safer)"
            ], mr: [
                "घरात आणि मंदिरात प्रवेश करण्यापूर्वी चपला काढा",
                "खाण्यासाठी आणि अभिवादनासाठी उजवा हात वापरा",
                "'नमस्ते' ने अभिवादन करा — हात जोडून",
                "धार्मिक स्थळांवर साधे कपडे घाला",
                "रस्त्यावरच्या बाजारात सभ्यपणे भाव करा",
                "गर्दीच्या स्टॉलवरचे स्ट्रीट फूड ट्राय करा"
            ]
        },
        donts: {
            en: [
                "Don't point feet at people or religious icons",
                "Don't wear revealing clothing at temples",
                "Don't use your left hand for giving/receiving",
                "Don't touch someone's head — it's considered sacred",
                "Don't disrespect cows — they are revered",
                "Don't public display of affection"
            ], mr: [
                "लोकांकडे किंवा धार्मिक मूर्तींकडे पाय दाखवू नका",
                "मंदिरात उघडे कपडे घालू नका",
                "डाव्या हाताने देणे/घेणे टाळा",
                "कोणाचे डोके स्पर्श करू नका — ते पवित्र मानले जाते",
                "गायींचा अनादर करू नका — त्या पूज्य आहेत",
                "सार्वजनिक ठिकाणी प्रेमाचे प्रदर्शन टाळा"
            ]
        },
        foods: [
            { name: "Butter Chicken", desc: { en: "Creamy tomato-based curry with tender chicken", mr: "मलईदार टोमॅटो करी तंदूर चिकनसह" }, spice: 2, img: "photo-1603894584373-5ac82b2ae328" },
            { name: "Masala Dosa", desc: { en: "Crispy rice crepe with spiced potato filling", mr: "मसालेदार बटाट्याच्या भरणासह कुरकुरीत डोसा" }, spice: 2, img: "photo-1630383249896-424e482df921" },
            { name: "Biryani", desc: { en: "Fragrant layered rice with meat and spices", mr: "मसाल्यांसह सुगंधित बिर्याणी" }, spice: 3, img: "photo-1563379091339-03b21ab4a4f8" },
            { name: "Pani Puri", desc: { en: "Crispy shells filled with spiced water & chutney", mr: "मसाला पाणी आणि चटणीने भरलेली पुरी" }, spice: 3, img: "photo-1601050690597-df0568f70950" },
            { name: "Gulab Jamun", desc: { en: "Deep-fried milk dumplings in sugar syrup", mr: "साखरेच्या पाकात तळलेले गुलाब जामुन" }, spice: 0, img: "photo-1666190077489-2bbb8cb8e397" }
        ],
        phrases: [
            { en: "Hello", local: "नमस्ते (Namaste)", pron: "nuh-MUS-tay" },
            { en: "Thank you", local: "धन्यवाद (Dhanyavaad)", pron: "dhun-yuh-VAAD" },
            { en: "Yes / No", local: "हां / नहीं (Haan / Nahi)", pron: "haan / nuh-HEE" },
            { en: "How much?", local: "कितना? (Kitna?)", pron: "kit-NAH" },
            { en: "Water", local: "पानी (Paani)", pron: "PAA-nee" },
            { en: "Delicious!", local: "बहुत स्वादिष्ट! (Bahut Swadisht!)", pron: "buh-HOOT swaa-DISHT" },
            { en: "Sorry", local: "माफ कीजिए (Maaf Kijiye)", pron: "maaf kee-JI-yay" }
        ],
        dress: {
            formal: { en: "Men: Kurta-pajama or suits. Women: Saree or salwar kameez.", mr: "पुरुष: कुर्ता-पायजामा. स्त्रिया: साडी किंवा सलवार." },
            casual: { en: "Light cottons, loose fits. Jeans acceptable in cities.", mr: "हलके सुती कपडे. शहरांत जीन्स चालतात." },
            religious: { en: "Cover shoulders and knees. Remove shoes. Head covering at Gurudwaras.", mr: "खांदे आणि गुडघे झाका. चपला काढा. गुरुद्वारात डोके झाका." }
        },
        tipping: { pct: 10, level: 40, ctx: { en: "10% at restaurants; round up for rickshaws/taxis.", mr: "रेस्टॉरंटमध्ये 10%; रिक्षा/टॅक्सीसाठी गोळा करा." } },
        quiz: [
            { q: { en: "Cows are considered sacred in India.", mr: "भारतात गायी पवित्र मानल्या जातात." }, a: true },
            { q: { en: "You should always use your left hand to eat.", mr: "तुम्ही नेहमी डाव्या हाताने खावे." }, a: false },
            { q: { en: "Namaste is a common Indian greeting.", mr: "नमस्ते हे सामान्य भारतीय अभिवादन आहे." }, a: true },
            { q: { en: "Shoes are welcome inside Indian temples.", mr: "भारतीय मंदिरांमध्ये चपला घालून जाता येते." }, a: false },
            { q: { en: "Bargaining is common in Indian street markets.", mr: "भारतीय बाजारात भाव करणे सामान्य आहे." }, a: true }
        ]
    },
    japan: {
        flag: "🇯🇵", label: { en: "Japan", mr: "जपान" },
        heroImg: "photo-1493976040374-85c8e12f0c0e",
        dos: {
            en: [
                "Bow when greeting — the deeper, the more respectful",
                "Say 'Itadakimasu' before eating — it means 'I humbly receive'",
                "Remove shoes before entering homes and ryokans",
                "Queue patiently — line discipline is sacred",
                "Carry a small towel — many restrooms lack paper towels",
                "Return items to their place after use"
            ], mr: [
                "अभिवादन करताना वाकून नमस्कार करा",
                "जेवण्यापूर्वी 'इतादाकिमासू' म्हणा",
                "घरात आणि र्‍योकानमध्ये प्रवेश करण्यापूर्वी चपला काढा",
                "रांगेत धीराने थांबा",
                "एक छोटा टॉवेल सोबत ठेवा",
                "वापरल्यानंतर वस्तू जागेवर ठेवा"
            ]
        },
        donts: {
            en: [
                "Don't tip — it can be considered rude",
                "Don't eat or drink while walking",
                "Don't talk loudly on public transport",
                "Don't stick chopsticks upright in rice",
                "Don't blow your nose in public",
                "Don't enter a bath without washing first"
            ], mr: [
                "टीप देऊ नका — ते असभ्य मानले जाते",
                "चालताना खाऊ किंवा पिऊ नका",
                "सार्वजनिक वाहतुकीत मोठ्याने बोलू नका",
                "भाताच्या वाटीत चॉपस्टिक्स उभे ठेवू नका",
                "सार्वजनिक ठिकाणी नाक शिंकू नका",
                "आंघोळ न करता बाथमध्ये जाऊ नका"
            ]
        },
        foods: [
            { name: "Sushi", desc: { en: "Vinegared rice with fresh raw fish", mr: "व्हिनेगर भाताबरोबर ताजे कच्चे मासे" }, spice: 0, img: "photo-1579871494447-9811cf80d66c" },
            { name: "Ramen", desc: { en: "Rich broth noodle soup with pork & egg", mr: "पोर्क आणि अंड्यासह समृद्ध नूडल सूप" }, spice: 1, img: "photo-1569718212165-3a8278d5f624" },
            { name: "Takoyaki", desc: { en: "Crispy octopus balls with tangy sauce", mr: "तिखट सॉससह कुरकुरीत ऑक्टोपस बॉल" }, spice: 1, img: "photo-1615361200098-9e630ec29b4e" },
            { name: "Matcha Dessert", desc: { en: "Green tea flavored sweets and cakes", mr: "ग्रीन टी फ्लेवर्ड मिठाई" }, spice: 0, img: "photo-1563805042-7684c019e1cb" }
        ],
        phrases: [
            { en: "Hello", local: "こんにちは (Konnichiwa)", pron: "kohn-NEE-chee-wah" },
            { en: "Thank you", local: "ありがとう (Arigatou)", pron: "ah-ree-GAH-toh" },
            { en: "Excuse me", local: "すみません (Sumimasen)", pron: "soo-mee-mah-SEN" },
            { en: "Yes / No", local: "はい / いいえ (Hai / Iie)", pron: "hai / ee-eh" },
            { en: "How much?", local: "いくら? (Ikura?)", pron: "ee-KOO-rah" },
            { en: "Delicious!", local: "美味しい! (Oishii!)", pron: "oy-SHEE" }
        ],
        dress: {
            formal: { en: "Dark suits for business. Modest, clean attire.", mr: "व्यवसायासाठी गडद सूट. साधे, स्वच्छ कपडे." },
            casual: { en: "Neat casual — Japan values presentation.", mr: "निटनेटके कॅज्युअल — जपानमध्ये सादरीकरण महत्त्वाचे." },
            religious: { en: "Cover shoulders at shrines. Remove shoes at temple halls.", mr: "देवळांवर खांदे झाका. मंदिरात चपला काढा." }
        },
        tipping: { pct: 0, level: 5, ctx: { en: "Tipping is generally not done and may cause confusion.", mr: "टिपिंग सामान्यतः केले जात नाही." } },
        quiz: [
            { q: { en: "Tipping is expected in Japanese restaurants.", mr: "जपानी रेस्टॉरंटमध्ये टिप अपेक्षित आहे." }, a: false },
            { q: { en: "Bowing is a common form of greeting in Japan.", mr: "जपानमध्ये वाकून नमस्कार करणे सामान्य आहे." }, a: true },
            { q: { en: "It's polite to slurp noodles in Japan.", mr: "जपानमध्ये नूडल्स सुरपून खाणे सभ्य मानले जाते." }, a: true },
            { q: { en: "You can eat while walking on Japanese streets.", mr: "जपानी रस्त्यावर चालताना खाता येते." }, a: false },
            { q: { en: "Shoes should be removed before entering homes in Japan.", mr: "जपानमध्ये घरात प्रवेश करण्यापूर्वी चपला काढाव्यात." }, a: true }
        ]
    },
    france: {
        flag: "🇫🇷", label: { en: "France", mr: "फ्रान्स" },
        heroImg: "photo-1502602898657-3e91760cbb34",
        dos: {
            en: [
                "Greet shopkeepers with 'Bonjour' when entering",
                "Use formal 'vous' with strangers, not 'tu'",
                "Savor meals slowly — dining is an art",
                "Dress stylishly — the French notice fashion",
                "Learn basic French phrases — it shows respect",
                "Keep voice low in public spaces"
            ], mr: [
                "दुकानात प्रवेश करताना 'बोंजूर' म्हणा",
                "अनोळखी लोकांशी 'vous' वापरा",
                "जेवणाचा हळूहळू आनंद घ्या",
                "स्टायलिश कपडे घाला",
                "मूलभूत फ्रेंच वाक्ये शिका",
                "सार्वजनिक ठिकाणी हळू बोला"
            ]
        },
        donts: {
            en: [
                "Don't skip the greeting — it's considered very rude",
                "Don't rush through a meal or ask for the check too early",
                "Don't speak loudly in restaurants or metro",
                "Don't expect shops to be open on Sundays",
                "Don't only speak English without attempting French first",
                "Don't touch produce at markets without asking"
            ], mr: [
                "अभिवादन विसरू नका — ते अतिशय असभ्य मानले जाते",
                "जेवणात घाई करू नका",
                "रेस्टॉरंट किंवा मेट्रोमध्ये मोठ्याने बोलू नका",
                "रविवारी दुकाने उघडी असतील अशी अपेक्षा करू नका",
                "फ्रेंच न बोलता फक्त इंग्रजी बोलू नका",
                "बाजारात विचारल्याशिवाय फळे स्पर्श करू नका"
            ]
        },
        foods: [
            { name: "Croissant", desc: { en: "Buttery, flaky layered pastry", mr: "लोणीयुक्त, कुरकुरीत पेस्ट्री" }, spice: 0, img: "photo-1555507036-ab1f4038024a" },
            { name: "Coq au Vin", desc: { en: "Chicken braised in red wine with mushrooms", mr: "रेड वाईनमध्ये शिजवलेले चिकन" }, spice: 1, img: "photo-1600891964092-4316c288032e" },
            { name: "Crème Brûlée", desc: { en: "Rich custard with caramelized sugar top", mr: "कॅरमलाइज्ड साखरेसह समृद्ध कस्टर्ड" }, spice: 0, img: "photo-1470124182917-cc6e71b22ecc" },
            { name: "Ratatouille", desc: { en: "Provençal stewed vegetables", mr: "प्रोव्हेन्सल शैलीत शिजवलेल्या भाज्या" }, spice: 1, img: "photo-1572453800999-e8d2d1589b7c" }
        ],
        phrases: [
            { en: "Hello", local: "Bonjour", pron: "bohn-ZHOOR" },
            { en: "Thank you", local: "Merci", pron: "mair-SEE" },
            { en: "Please", local: "S'il vous plaît", pron: "seel voo PLEH" },
            { en: "Excuse me", local: "Excusez-moi", pron: "ex-koo-ZAY mwah" },
            { en: "Yes / No", local: "Oui / Non", pron: "wee / nohn" },
            { en: "Goodbye", local: "Au revoir", pron: "oh ruh-VWAHR" }
        ],
        dress: {
            formal: { en: "Smart casual to chic. Dark tones are preferred.", mr: "स्मार्ट कॅज्युअल ते शिक. गडद रंग पसंत." },
            casual: { en: "Stylish but understated. Avoid sportswear in the city.", mr: "स्टायलिश पण साधे. शहरात स्पोर्ट्सवेअर टाळा." },
            religious: { en: "Cover shoulders and knees in churches.", mr: "चर्चमध्ये खांदे आणि गुडघे झाका." }
        },
        tipping: { pct: 5, level: 30, ctx: { en: "Service is included (service compris). Small tips for great service.", mr: "सर्व्हिस समाविष्ट आहे. उत्तम सेवेसाठी छोटी टीप." } },
        quiz: [
            { q: { en: "You should greet shopkeepers with 'Bonjour' in France.", mr: "फ्रान्समध्ये दुकानदारांना 'बोंजूर' म्हणावे." }, a: true },
            { q: { en: "Tipping 20% is expected in French restaurants.", mr: "फ्रेंच रेस्टॉरंटमध्ये 20% टीप अपेक्षित आहे." }, a: false },
            { q: { en: "The French appreciate when tourists try to speak French.", mr: "पर्यटक फ्रेंच बोलण्याचा प्रयत्न करतात तेव्हा फ्रेंच लोक कौतुक करतात." }, a: true },
            { q: { en: "Most shops in France are open on Sundays.", mr: "फ्रान्समधील बहुतेक दुकाने रविवारी उघडी असतात." }, a: false },
            { q: { en: "Dining is considered an art form in French culture.", mr: "फ्रेंच संस्कृतीत जेवण ही एक कला मानली जाते." }, a: true }
        ]
    },
    thailand: {
        flag: "🇹🇭", label: { en: "Thailand", mr: "थायलंड" },
        heroImg: "photo-1528181304800-259b08848526",
        dos: {
            en: [
                "Greet with a 'Wai' — palms together with a slight bow",
                "Show deep respect for the Royal Family",
                "Remove shoes before entering homes and temples",
                "Dress modestly when visiting temples",
                "Smile — Thailand is the 'Land of Smiles'",
                "Try local street food — it's world-famous"
            ], mr: [
                "'वाई' ने अभिवादन करा — हात जोडून थोडे वाकून",
                "राजघराण्याबद्दल आदर दाखवा",
                "घरात आणि मंदिरात चपला काढा",
                "मंदिरात साधे कपडे घाला",
                "हसा — थायलंड हा 'स्मितांचा देश' आहे",
                "स्थानिक स्ट्रीट फूड ट्राय करा"
            ]
        },
        donts: {
            en: [
                "Don't touch anyone's head — it's the most sacred part",
                "Don't point feet at Buddha images or people",
                "Don't disrespect the monarchy — it's a serious offense",
                "Don't raise your voice or show anger publicly",
                "Don't touch monks if you are female",
                "Don't step on the door threshold of temples"
            ], mr: [
                "कोणाचे डोके स्पर्श करू नका — ते सर्वात पवित्र आहे",
                "बुद्ध मूर्तींकडे किंवा लोकांकडे पाय दाखवू नका",
                "राजेशाहीचा अनादर करू नका — हा गंभीर गुन्हा आहे",
                "सार्वजनिकपणे आवाज चढवू नका",
                "स्त्रियांनी भिक्खूंना स्पर्श करू नका",
                "मंदिराच्या उंबरठ्यावर पाय ठेवू नका"
            ]
        },
        foods: [
            { name: "Pad Thai", desc: { en: "Stir-fried noodles with shrimp and peanuts", mr: "कोळंबी आणि शेंगदाण्यांसह स्टर-फ्राय नूडल्स" }, spice: 2, img: "photo-1559314809-0d155014e29e" },
            { name: "Tom Yum Goong", desc: { en: "Spicy-sour shrimp soup with lemongrass", mr: "लेमनग्रास सह तिखट-आंबट कोळंबी सूप" }, spice: 4, img: "photo-1548943487-a2e4e43b4853" },
            { name: "Green Curry", desc: { en: "Coconut milk curry with Thai basil", mr: "नारळाच्या दुधाची करी थाई तुळशीसह" }, spice: 3, img: "photo-1455619452474-d2be8b1e70cd" },
            { name: "Mango Sticky Rice", desc: { en: "Sweet sticky rice with fresh mango", mr: "ताज्या आंब्यासह गोड चिकट भात" }, spice: 0, img: "photo-1621996346565-e3dbc646d9a9" }
        ],
        phrases: [
            { en: "Hello", local: "สวัสดี (Sawasdee)", pron: "sah-wah-DEE" },
            { en: "Thank you", local: "ขอบคุณ (Khob Khun)", pron: "kohp-KOON" },
            { en: "Yes / No", local: "ใช่ / ไม่ (Chai / Mai)", pron: "chai / mai" },
            { en: "How much?", local: "เท่าไหร่ (Thao rai?)", pron: "tao-RAI" },
            { en: "Delicious!", local: "อร่อย! (Aroi!)", pron: "ah-ROY" },
            { en: "Sorry", local: "ขอโทษ (Kho thot)", pron: "koh-TOHT" }
        ],
        dress: {
            formal: { en: "Light suits or smart casual. Modest, respectful.", mr: "हलके सूट किंवा स्मार्ट कॅज्युअल." },
            casual: { en: "Light cotton, breathable fabrics. Shorts OK in tourist areas.", mr: "हलके सुती कपडे. पर्यटन स्थळी शॉर्ट्स चालतात." },
            religious: { en: "Cover knees & shoulders at all temples. No revealing clothes.", mr: "सर्व मंदिरांमध्ये गुडघे आणि खांदे झाका." }
        },
        tipping: { pct: 10, level: 45, ctx: { en: "Round up at restaurants. 20-50 baht for good service.", mr: "रेस्टॉरंटमध्ये गोळा करा. चांगल्या सेवेसाठी 20-50 बाट." } },
        quiz: [
            { q: { en: "The head is considered the most sacred part of the body in Thailand.", mr: "थायलंडमध्ये डोके शरीराचा सर्वात पवित्र भाग मानले जाते." }, a: true },
            { q: { en: "It's fine to point your feet at a Buddha statue.", mr: "बुद्ध मूर्तीकडे पाय दाखवणे ठीक आहे." }, a: false },
            { q: { en: "Thailand is known as the 'Land of Smiles.'", mr: "थायलंड 'स्मितांचा देश' म्हणून ओळखला जातो." }, a: true },
            { q: { en: "Women can freely touch monks in Thailand.", mr: "स्त्रिया थायलंडमध्ये भिक्खूंना मोकळेपणाने स्पर्श करू शकतात." }, a: false },
            { q: { en: "The 'Wai' is a traditional Thai greeting.", mr: "'वाई' हे पारंपरिक थाई अभिवादन आहे." }, a: true }
        ]
    },
    italy: {
        flag: "🇮🇹", label: { en: "Italy", mr: "इटली" },
        heroImg: "photo-1552832230-c0197dd311b5",
        dos: {
            en: [
                "Greet with a handshake or cheek kisses among friends",
                "Dress well — Italians take fashion seriously",
                "Order espresso at the bar for local prices",
                "Learn to say 'Permesso' when squeezing through crowds",
                "Eat pizza with your hands — it's the Italian way",
                "Compliment the food — chefs appreciate it"
            ], mr: [
                "हस्तांदोलन किंवा गालावर किसने अभिवादन करा",
                "छान कपडे घाला — इटालियन फॅशन गांभीर्याने घेतात",
                "बारवर एस्प्रेसो ऑर्डर करा — स्थानिक किंमत मिळते",
                "गर्दीतून जाताना 'Permesso' म्हणा",
                "पिझ्झा हाताने खा — ही इटालियन पद्धत आहे",
                "जेवणाची स्तुती करा"
            ]
        },
        donts: {
            en: [
                "Don't order cappuccino after 11 AM — it's a breakfast drink",
                "Don't add cheese to seafood pasta",
                "Don't skip the 'coperto' (cover charge) — it's normal",
                "Don't wear shorts or tank tops in churches",
                "Don't rush meals — lunch is at least an hour",
                "Don't overtip — it's not expected"
            ], mr: [
                "सकाळी 11 नंतर कॅपुचिनो ऑर्डर करू नका",
                "सीफूड पास्तावर चीज घालू नका",
                "कव्हर चार्ज ('coperto') स्किप करू नका",
                "चर्चमध्ये शॉर्ट्स किंवा टँक टॉप घालू नका",
                "जेवणात घाई करू नका",
                "जास्त टीप देऊ नका — ते अपेक्षित नाही"
            ]
        },
        foods: [
            { name: "Margherita Pizza", desc: { en: "Classic pizza with tomato, mozzarella & basil", mr: "टोमॅटो, मोझारेला आणि तुळशीसह क्लासिक पिझ्झा" }, spice: 0, img: "photo-1574071318508-1cdbab80d002" },
            { name: "Pasta Carbonara", desc: { en: "Egg, pecorino cheese, guanciale & pepper", mr: "अंडे, पेकोरिनो चीज, गुआन्चियाले आणि मिरपूड" }, spice: 1, img: "photo-1612874742237-6526221588e3" },
            { name: "Gelato", desc: { en: "Italian-style ice cream, denser & smoother", mr: "इटालियन-शैली आईस्क्रीम, घट्ट आणि मऊ" }, spice: 0, img: "photo-1501443762994-82bd5dace89a" },
            { name: "Tiramisu", desc: { en: "Coffee-soaked ladyfingers with mascarpone cream", mr: "कॉफीत भिजवलेल्या बिस्किटांसह मस्कारपोन क्रीम" }, spice: 0, img: "photo-1571877227200-a0d98ea607e9" }
        ],
        phrases: [
            { en: "Hello", local: "Ciao / Buongiorno", pron: "chow / bwon-JOOR-noh" },
            { en: "Thank you", local: "Grazie", pron: "GRAH-tsee-eh" },
            { en: "Please", local: "Per favore", pron: "pair fah-VOH-reh" },
            { en: "Excuse me", local: "Scusi", pron: "SKOO-zee" },
            { en: "Yes / No", local: "Sì / No", pron: "see / noh" },
            { en: "Cheers!", local: "Salute!", pron: "sah-LOO-teh" }
        ],
        dress: {
            formal: { en: "Well-tailored suits, elegant dresses. Dark colors.", mr: "चांगले शिवलेले सूट, सुंदर ड्रेस." },
            casual: { en: "Smart casual — avoid sporty looks in cities.", mr: "स्मार्ट कॅज्युअल — शहरात स्पोर्टी लुक टाळा." },
            religious: { en: "No bare shoulders or shorts in churches — strict policy.", mr: "चर्चमध्ये उघडे खांदे किंवा शॉर्ट्स नाहीत — कडक नियम." }
        },
        tipping: { pct: 5, level: 25, ctx: { en: "Leave 1-2€ at cafés. Round up at restaurants.", mr: "कॅफेमध्ये 1-2€ सोडा. रेस्टॉरंटमध्ये गोळा करा." } },
        quiz: [
            { q: { en: "Cappuccino is commonly ordered after dinner in Italy.", mr: "इटलीमध्ये रात्रीच्या जेवणानंतर कॅपुचिनो ऑर्डर केली जाते." }, a: false },
            { q: { en: "Adding cheese to seafood pasta is acceptable in Italy.", mr: "इटलीमध्ये सीफूड पास्तावर चीज घालणे स्वीकार्य आहे." }, a: false },
            { q: { en: "'Ciao' is both a greeting and a farewell in Italian.", mr: "'Ciao' हे इटालियनमध्ये अभिवादन आणि निरोप दोन्ही आहे." }, a: true },
            { q: { en: "Tipping 20% is the norm in Italian restaurants.", mr: "इटालियन रेस्टॉरंटमध्ये 20% टीप देणे सामान्य आहे." }, a: false },
            { q: { en: "Pizza should be eaten with a knife and fork in Italy.", mr: "इटलीमध्ये पिझ्झा चाकू आणि काट्याने खावा." }, a: false }
        ]
    },
    uae: {
        flag: "🇦🇪", label: { en: "UAE", mr: "संयुक्त अरब अमिराती" },
        heroImg: "photo-1512453979798-5ea266f8880c",
        dos: {
            en: [
                "Dress modestly — especially outside tourist zones",
                "Accept tea or coffee when offered — it's hospitality",
                "Use right hand for eating and greetings",
                "Respect prayer times — many shops close briefly",
                "Say 'As-salaam alaikum' as a greeting",
                "Stand when the national anthem plays"
            ], mr: [
                "साधे कपडे घाला — विशेषत: पर्यटन क्षेत्राबाहेर",
                "चहा किंवा कॉफी ऑफर केल्यास स्वीकारा",
                "उजव्या हाताने खा आणि अभिवादन करा",
                "नमाज वेळेचा आदर करा",
                "'अस्सलाम अलैकुम' म्हणा",
                "राष्ट्रगीत वाजताना उभे रहा"
            ]
        },
        donts: {
            en: [
                "Don't drink alcohol in public — only licensed venues",
                "Don't photograph people without consent",
                "Don't show public displays of affection",
                "Don't eat, drink, or smoke publicly during Ramadan daylight hours",
                "Don't use your left hand for greetings",
                "Don't disrespect Islam or local customs"
            ], mr: [
                "सार्वजनिक ठिकाणी दारू पिऊ नका",
                "परवानगीशिवाय लोकांचे फोटो काढू नका",
                "सार्वजनिक प्रेम प्रदर्शन टाळा",
                "रमजानमध्ये दिवसा सार्वजनिक ठिकाणी खाऊ-पिऊ नका",
                "डाव्या हाताने अभिवादन करू नका",
                "इस्लाम किंवा स्थानिक चालीरीतींचा अनादर करू नका"
            ]
        },
        foods: [
            { name: "Shawarma", desc: { en: "Spit-roasted meat in warm pita with garlic sauce", mr: "गार्लिक सॉससह उबदार पिटामध्ये भाजलेले मांस" }, spice: 1, img: "photo-1529006557810-274b9b2fc783" },
            { name: "Hummus", desc: { en: "Creamy chickpea dip with olive oil & tahini", mr: "ऑलिव्ह ऑइलसह मलईदार चणा डिप" }, spice: 0, img: "photo-1547516508-a5c1e1e29a2d" },
            { name: "Al Machboos", desc: { en: "Spiced rice with meat — UAE's national dish", mr: "मांसासह मसालेदार भात — UAE चा राष्ट्रीय पदार्थ" }, spice: 2, img: "photo-1585937421612-70a008356fbe" },
            { name: "Luqaimat", desc: { en: "Sweet fried dumplings drizzled with date syrup", mr: "खजूर सिरपसह गोड तळलेले डंप्लिंग्ज" }, spice: 0, img: "photo-1579888944880-d98341245702" }
        ],
        phrases: [
            { en: "Hello", local: "السلام عليكم (As-salaam alaikum)", pron: "as-sah-LAAM ah-LAY-kum" },
            { en: "Thank you", local: "شكراً (Shukran)", pron: "SHOOK-ran" },
            { en: "Yes / No", local: "نعم / لا (Na'am / La)", pron: "nah-AM / lah" },
            { en: "How much?", local: "بكم? (Bikam?)", pron: "bee-KAM" },
            { en: "God willing", local: "إن شاء الله (Inshallah)", pron: "in-SHAH-lah" },
            { en: "Welcome", local: "أهلاً وسهلاً (Ahlan wa sahlan)", pron: "AH-lan wah SAH-lan" }
        ],
        dress: {
            formal: { en: "Men: Kandura or suits. Women: Abaya in public or elegant attire.", mr: "पुरुष: कंदुरा किंवा सूट. स्त्रिया: अबाया." },
            casual: { en: "Modest clothing covering knees & shoulders.", mr: "गुडघे आणि खांदे झाकणारे साधे कपडे." },
            religious: { en: "Full coverage at mosques. Women: headscarf required.", mr: "मशिदींमध्ये पूर्ण कव्हरेज. स्त्रिया: हेडस्कार्फ आवश्यक." }
        },
        tipping: { pct: 15, level: 55, ctx: { en: "10-15% at restaurants. Tip hotel staff, valets.", mr: "रेस्टॉरंटमध्ये 10-15%. हॉटेल स्टाफला टीप द्या." } },
        quiz: [
            { q: { en: "Public displays of affection are widely accepted in the UAE.", mr: "UAE मध्ये सार्वजनिक प्रेमप्रदर्शन मोठ्या प्रमाणावर स्वीकारले जाते." }, a: false },
            { q: { en: "You should use your right hand for greetings in the UAE.", mr: "UAE मध्ये अभिवादनासाठी उजवा हात वापरावा." }, a: true },
            { q: { en: "During Ramadan, tourists can eat publicly during the day.", mr: "रमजानमध्ये पर्यटक दिवसा सार्वजनिकपणे खाऊ शकतात." }, a: false },
            { q: { en: "It's polite to accept tea when offered by an Emirati host.", mr: "अमिराती यजमानाने चहा ऑफर केल्यास स्वीकारणे सभ्यतेचे आहे." }, a: true },
            { q: { en: "Photography is freely allowed everywhere in the UAE.", mr: "UAE मध्ये सर्वत्र फोटोग्राफी मुक्तपणे परवानगी आहे." }, a: false }
        ]
    },
    usa: {
        flag: "🇺🇸", label: { en: "USA", mr: "अमेरिका" },
        heroImg: "photo-1485738422979-f5c462d49f04",
        dos: {
            en: [
                "Tip 15-20% at restaurants — it's expected",
                "Make eye contact during conversations",
                "Respect personal space — arm's length distance",
                "Be punctual — time is highly valued",
                "Say 'please' and 'thank you' frequently",
                "Wait in line patiently — cutting is very rude"
            ], mr: [
                "रेस्टॉरंटमध्ये 15-20% टीप द्या — ते अपेक्षित आहे",
                "संभाषणात डोळ्यांत डोळे ठेवा",
                "वैयक्तिक जागेचा आदर करा",
                "वेळेवर या — वेळ अत्यंत महत्त्वाचा आहे",
                "वारंवार 'please' आणि 'thank you' म्हणा",
                "रांगेत धीराने थांबा"
            ]
        },
        donts: {
            en: [
                "Don't skip tipping — servers rely on tips",
                "Don't stare at people — it makes them uncomfortable",
                "Don't discuss politics, religion, or salary casually",
                "Don't smoke inside buildings — it's illegal most places",
                "Don't jaywalk — pedestrian laws are enforced",
                "Don't be late for appointments"
            ], mr: [
                "टीप देणे सोडू नका — सर्व्हर टीपवर अवलंबून असतात",
                "लोकांकडे एकटक पाहू नका",
                "राजकारण, धर्म किंवा पगाराबद्दल बोलू नका",
                "इमारतींमध्ये धूम्रपान करू नका",
                "रस्ता ओलांडताना नियम पाळा",
                "भेटीच्या वेळेला उशीर करू नका"
            ]
        },
        foods: [
            { name: "Burger & Fries", desc: { en: "Classic American cheeseburger with crispy fries", mr: "क्लासिक अमेरिकन चीझबर्गर कुरकुरीत फ्राइजसह" }, spice: 0, img: "photo-1568901346375-23c9450c58cd" },
            { name: "BBQ Ribs", desc: { en: "Slow-smoked pork ribs with tangy BBQ sauce", mr: "मंद आचेवर शिजवलेल्या पोर्क रिब्ज" }, spice: 1, img: "photo-1544025162-d76694265947" },
            { name: "New York Cheesecake", desc: { en: "Dense, creamy cheesecake with graham crust", mr: "घट्ट, मलईदार चीझकेक" }, spice: 0, img: "photo-1524351199678-941a58a3df50" },
            { name: "Clam Chowder", desc: { en: "Rich, creamy New England-style clam soup", mr: "समृद्ध, मलईदार क्लॅम सूप" }, spice: 0, img: "photo-1588123190131-1c3fac394f4b" }
        ],
        phrases: [
            { en: "Hello", local: "Hi / Hey", pron: "hai / hey" },
            { en: "Thank you", local: "Thanks / Thank you", pron: "thanks" },
            { en: "Excuse me", local: "Excuse me / Pardon", pron: "ex-KYOOZ mee" },
            { en: "How are you?", local: "How's it going?", pron: "howz it GOH-ing" },
            { en: "Check please", local: "Can I get the check?", pron: "kan ai get thuh chek" },
            { en: "Sorry", local: "My bad / Sorry", pron: "my bad" }
        ],
        dress: {
            formal: { en: "Business suits for meetings. Evening dress for upscale venues.", mr: "मीटिंगसाठी बिझनेस सूट. उच्च रेस्टॉरंटसाठी ईव्हनिंग ड्रेस." },
            casual: { en: "Very casual — jeans, t-shirts, sneakers accepted widely.", mr: "अत्यंत कॅज्युअल — जीन्स, टी-शर्ट चालतात." },
            religious: { en: "Modest attire at churches. No specific rules at most places.", mr: "चर्चमध्ये साधे कपडे. बहुतेक ठिकाणी विशेष नियम नाहीत." }
        },
        tipping: { pct: 20, level: 85, ctx: { en: "18-20% at restaurants. Tip bartenders, valets, hotel staff.", mr: "रेस्टॉरंटमध्ये 18-20%. बारटेंडर, हॉटेल स्टाफला टीप द्या." } },
        quiz: [
            { q: { en: "Tipping 15-20% is expected at US restaurants.", mr: "अमेरिकेतील रेस्टॉरंटमध्ये 15-20% टीप अपेक्षित आहे." }, a: true },
            { q: { en: "It's common to discuss salary with new acquaintances in the USA.", mr: "अमेरिकेत नवीन ओळखीच्या लोकांशी पगाराबद्दल बोलणे सामान्य आहे." }, a: false },
            { q: { en: "Being 15 minutes late is considered acceptable in the USA.", mr: "अमेरिकेत 15 मिनिटे उशीर करणे स्वीकार्य मानले जाते." }, a: false },
            { q: { en: "Americans value personal space during conversations.", mr: "अमेरिकन संभाषणात वैयक्तिक जागेला महत्त्व देतात." }, a: true },
            { q: { en: "Eye contact during conversation is considered respectful in the USA.", mr: "अमेरिकेत संभाषणात डोळ्यांत डोळे ठेवणे आदरपूर्ण मानले जाते." }, a: true }
        ]
    },
    peru: {
        flag: "🇵🇪", label: { en: "Peru", mr: "पेरू" },
        heroImg: "photo-1526392060635-9d6019884377",
        dos: {
            en: [
                "Greet with a kiss on the cheek (one cheek for women)",
                "Try ceviche — Peru's national dish",
                "Learn basic Spanish phrases",
                "Bring a gift when visiting someone's home",
                "Respect Andean traditions and indigenous cultures",
                "Chew coca leaves for altitude sickness at high elevations"
            ], mr: [
                "गालावर किस देऊन अभिवादन करा",
                "सेविचे ट्राय करा — पेरूचा राष्ट्रीय पदार्थ",
                "मूलभूत स्पॅनिश वाक्ये शिका",
                "कोणाच्या घरी जाताना भेटवस्तू आणा",
                "अंडियन परंपरा आणि स्थानिक संस्कृतींचा आदर करा",
                "उंचीवरील आजारासाठी कोका पाने चावा"
            ]
        },
        donts: {
            en: [
                "Don't be offended if people are late — time is flexible",
                "Don't refuse food when offered — it's impolite",
                "Don't disrespect ancient ruins — heavy fines apply",
                "Don't drink tap water — stick to bottled",
                "Don't photograph locals without asking first",
                "Don't compare Peru to other South American countries"
            ], mr: [
                "लोक उशीरा आल्यास नाराज होऊ नका — वेळ लवचिक आहे",
                "अन्न ऑफर केल्यास नकार देऊ नका",
                "प्राचीन अवशेषांचा अनादर करू नका — भारी दंड",
                "नळाचे पाणी पिऊ नका — बाटलीबंद पाणी पिया",
                "विचारल्याशिवाय स्थानिकांचे फोटो काढू नका",
                "पेरूची तुलना इतर दक्षिण अमेरिकन देशांशी करू नका"
            ]
        },
        foods: [
            { name: "Ceviche", desc: { en: "Fresh raw fish cured in citrus juices with chili", mr: "लिंबू रसात मॅरिनेट केलेले ताजे कच्चे मासे" }, spice: 2, img: "photo-1535399831218-d5bd36d1a6b3" },
            { name: "Lomo Saltado", desc: { en: "Stir-fried beef with onions, tomatoes & fries", mr: "कांदे, टोमॅटो आणि फ्राइजसह स्टर-फ्राय बीफ" }, spice: 1, img: "photo-1544025162-d76694265947" },
            { name: "Anticuchos", desc: { en: "Grilled beef heart skewers with spicy sauce", mr: "मसालेदार सॉससह ग्रिल्ड बीफ हार्ट स्क्युअर्स" }, spice: 2, img: "photo-1555939594-58d7cb561ad1" },
            { name: "Pisco Sour", desc: { en: "Classic Peruvian cocktail with grape brandy & lime", mr: "ग्रेप ब्रँडी आणि लाइमसह क्लासिक पेरूव्हियन कॉकटेल" }, spice: 0, img: "photo-1514362545857-3bc16c4c7d1b" }
        ],
        phrases: [
            { en: "Hello", local: "¡Hola!", pron: "OH-lah" },
            { en: "Thank you", local: "Gracias", pron: "GRAH-see-ahs" },
            { en: "Please", local: "Por favor", pron: "por fah-VOR" },
            { en: "How much?", local: "¿Cuánto cuesta?", pron: "KWAHN-toh KWEHS-tah" },
            { en: "Yes / No", local: "Sí / No", pron: "see / noh" },
            { en: "Cheers!", local: "¡Salud!", pron: "sah-LOOD" }
        ],
        dress: {
            formal: { en: "Smart casual for nice restaurants. Layers for altitude.", mr: "चांगल्या रेस्टॉरंटसाठी स्मार्ट कॅज्युअल. उंचीसाठी लेयर्स." },
            casual: { en: "Comfortable layers — weather changes quickly in mountains.", mr: "आरामदायक लेयर्स — पर्वतांत हवामान लवकर बदलते." },
            religious: { en: "Modest dress at churches. Cover shoulders.", mr: "चर्चमध्ये साधे कपडे. खांदे झाका." }
        },
        tipping: { pct: 10, level: 45, ctx: { en: "10% at restaurants. Tip tour guides & porters generously.", mr: "रेस्टॉरंटमध्ये 10%. टूर गाइड आणि पोर्टर्सना उदारपणे टीप द्या." } },
        quiz: [
            { q: { en: "Ceviche is the national dish of Peru.", mr: "सेविचे हा पेरूचा राष्ट्रीय पदार्थ आहे." }, a: true },
            { q: { en: "Peruvians are very strict about punctuality.", mr: "पेरूवासी वेळेबद्दल अत्यंत कडक असतात." }, a: false },
            { q: { en: "Coca leaves are used to help with altitude sickness in Peru.", mr: "पेरूमध्ये उंचीच्या आजारासाठी कोका पाने वापरली जातात." }, a: true },
            { q: { en: "It's OK to refuse food when offered in Peru.", mr: "पेरूमध्ये ऑफर केलेले अन्न नाकारणे ठीक आहे." }, a: false },
            { q: { en: "Pisco Sour is originally from Peru.", mr: "पिस्को सॉअर मूळ पेरूचे आहे." }, a: true }
        ]
    }
};

const uiStrings = {
    en: {
        "c-hero-title": "Local Culture Guide", "c-hero-sub": "Respect the culture, embrace the journey",
        "c-dos": "Do's", "c-donts": "Don'ts", "c-foods": "Must-Try Foods", "c-phrases": "Basic Phrases",
        "c-dress": "Dress Code", "c-tipping": "Tipping Culture", "c-quiz-title": "Test Your Knowledge",
        "c-formal": "Formal", "c-casual": "Casual", "c-religious": "Religious Sites",
        "c-en": "English", "c-local": "Local Language", "c-pron": "Pronunciation",
        "c-tip-low": "Not Expected", "c-tip-high": "Always Tip", "c-true": "True", "c-false": "False",
        "c-score": "You got", "c-outof": "out of 5!", "c-retry": "Try Again",
        "nav-home": "Home", "nav-destinations": "Destinations", "nav-packages": "Packages",
        "nav-hotels": "Hotels", "nav-blog": "Blog", "nav-contact": "Contact", "nav-book-now": "Book Now",
        "footer-desc": "Your trusted companion for extraordinary travel experiences. We make every journey a story worth telling.",
        "footer-company-title": "Company", "fc-about": "About Us", "fc-team": "Our Team", "fc-careers": "Careers", "fc-press": "Press", "fc-partners": "Partners",
        "footer-services-title": "Services", "fs-holiday": "Holiday Packages", "fs-hotel": "Hotel Booking", "fs-flight": "Flight Booking", "fs-visa": "Visa Assistance", "fs-insurance": "Travel Insurance",
        "footer-newsletter-title": "Stay in the Loop", "footer-newsletter-desc": "Get exclusive deals, travel tips, and destination inspiration delivered to your inbox.",
        "newsletter-btn-text": "Subscribe", "c-spice": "Spice Level"
    },
    mr: {
        "c-hero-title": "स्थानिक संस्कृती मार्गदर्शक", "c-hero-sub": "संस्कृतीचा आदर करा, प्रवासाचा आनंद घ्या",
        "c-dos": "करा", "c-donts": "करू नका", "c-foods": "आवश्यक-खाद्यपदार्थ", "c-phrases": "मूलभूत वाक्ये",
        "c-dress": "ड्रेस कोड", "c-tipping": "टिपिंग संस्कृती", "c-quiz-title": "तुमचे ज्ञान तपासा",
        "c-formal": "औपचारिक", "c-casual": "कॅज्युअल", "c-religious": "धार्मिक स्थळे",
        "c-en": "इंग्रजी", "c-local": "स्थानिक भाषा", "c-pron": "उच्चार",
        "c-tip-low": "अपेक्षित नाही", "c-tip-high": "नेहमी टीप द्या", "c-true": "खरे", "c-false": "खोटे",
        "c-score": "तुम्हाला मिळाले", "c-outof": "५ पैकी!", "c-retry": "पुन्हा प्रयत्न करा",
        "nav-home": "मुख्यपृष्ठ", "nav-destinations": "गंतव्ये", "nav-packages": "पॅकेजेस",
        "nav-hotels": "हॉटेल्स", "nav-blog": "ब्लॉग", "nav-contact": "संपर्क", "nav-book-now": "आत्ता बुक करा",
        "footer-desc": "अविस्मरणीय प्रवास अनुभवांसाठी तुमचा विश्वसनीय साथीदार.",
        "footer-company-title": "कंपनी", "fc-about": "आमच्याबद्दल", "fc-team": "आमची टीम", "fc-careers": "करिअर", "fc-press": "प्रेस", "fc-partners": "भागीदार",
        "footer-services-title": "सेवा", "fs-holiday": "हॉलिडे पॅकेजेस", "fs-hotel": "हॉटेल बुकिंग", "fs-flight": "फ्लाइट बुकिंग", "fs-visa": "व्हिसा सहाय्य", "fs-insurance": "प्रवास विमा",
        "footer-newsletter-title": "माहिती मिळवा", "footer-newsletter-desc": "विशेष डील्स, ट्रॅव्हल टिप्स आणि प्रेरणा मिळवा.",
        "newsletter-btn-text": "सदस्यता घ्या", "c-spice": "तिखटपणा"
    }
};
