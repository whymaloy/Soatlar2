// --- Product Data ---
const products = [
    {
        id: "p1",
        brand: "Patek Philippe",
        name: "Grandmaster Chime",
        price: "$2,600,000",
        image: "https://images.pexels.com/photos/2113994/pexels-photo-2113994.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: "p2",
        brand: "Rolex",
        name: "Daytona Platinum",
        price: "$75,000",
        image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: "p3",
        brand: "Audemars Piguet",
        name: "Royal Oak Concept",
        price: "$250,000",
        image: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: "p4",
        brand: "Richard Mille",
        name: "RM 56-02 Sapphire",
        price: "$2,020,000",
        image: "https://images.pexels.com/photos/2783873/pexels-photo-2783873.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
        id: "p5",
        brand: "Vacheron Constantin",
        name: "Traditionnelle",
        price: "$145,000",
        image: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=600" 
    },
    {
        id: "p6",
        brand: "A. Lange & Söhne",
        name: "Zeitwerk Minute",
        price: "$460,000",
        image: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
];

// --- i18n Translations ---
const translations = {
    en: {
        nav_collections: "Collections",
        nav_about: "About",
        nav_contact: "Contact",
        hero_title: "Elegance In Every <br><i>Second</i>",
        hero_subtitle: "Curating the world's finest, rarest, and most exclusive timepieces for the true connoisseur. A legacy of horology tailored for the distinguished.",
        hero_cta: "Explore Collection",
        exclusive_selection: "Exclusive Selection",
        featured_timepieces: "Featured Timepieces",
        about_title: "The Aethelgard Legacy",
        about_text: "Founded on the principles of immaculate craftsmanship and timeless luxury, Aethelgard Timepieces bridges the gap between historical significance and modern opulence. Each watch in our vault is an archetype of Old Money aesthetics—unapologetically rich, deeply historical, and flawlessly crafted.",
        footer_tagline: "Time is the ultimate luxury.",
        footer_explore: "Explore",
        footer_brands: "Brands",
        footer_services: "Services",
        footer_journal: "Journal"
    },
    ru: {
        nav_collections: "Коллекции",
        nav_about: "О нас",
        nav_contact: "Контакты",
        hero_title: "Элегантность в каждой <br><i>Секунде</i>",
        hero_subtitle: "Мы собираем лучшие, редчайшие и самые эксклюзивные часы для истинных ценителей. Наследие часового искусства для избранных.",
        hero_cta: "Изучить коллекцию",
        exclusive_selection: "Эксклюзивный выбор",
        featured_timepieces: "Лучшие Часы",
        about_title: "Наследие Aethelgard",
        about_text: "Основанные на принципах безупречного мастерства и вечной роскоши, часы Aethelgard преодолевают разрыв между исторической значимостью и современной роскошью. Каждые часы в нашем хранилище — это архетип эстетики 'Old Money': бескомпромиссно богатые, с глубокой историей и безупречным исполнением.",
        footer_tagline: "Время — величайшая роскошь.",
        footer_explore: "Исследовать",
        footer_brands: "Бренды",
        footer_services: "Услуги",
        footer_journal: "Журнал"
    },
    uz: {
        nav_collections: "Kolleksiyalar",
        nav_about: "Biz Haqimizda",
        nav_contact: "Aloqa",
        hero_title: "Har Bir Soniya <br><i>Nafosat</i>",
        hero_subtitle: "Haqiqiy san'at asarini qadrlaydiganlar uchun dunyodagi eng noyob, ajoyib va eksklyuziv soatlarni taqdim etamiz. Aslzodalar uchun yaratilgan meros.",
        hero_cta: "Kolleksiyani Ko'rish",
        exclusive_selection: "Maxsus Tanlov",
        featured_timepieces: "Mashhur Soatlar",
        about_title: "Aethelgard Merosi",
        about_text: "Mukammal hunarmandchilik va abadiy bashanglik tamoyillariga asoslangan Aethelgard soatlari tarixiy ahamiyat va zamonaviy dabdaba o'rtasidagi ko'prikdir. Bizning kolleksiyamizdagi har bir soat 'Old Money' (Klassik Boylik) estetikasining namunasidir — mutlaqo bebaho, chuqur tarixga ega va beg'ubor ishlangan.",
        footer_tagline: "Vaqt - eng oliy dabdaba.",
        footer_explore: "Kashf etish",
        footer_brands: "Brendlar",
        footer_services: "Xizmatlar",
        footer_journal: "Jurnal"
    }
};

// --- DOM Content Loaded ---
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Render Products
    const productGrid = document.getElementById('productGrid');
    products.forEach((product, index) => {
        const delayClass = `style="transition-delay: ${index * 0.1}s"`;
        const cardHtml = `
            <div class="product-card" ${delayClass}>
                <img src="${product.image}" alt="${product.name}" class="card-img" crossorigin="anonymous">
                <div class="card-body">
                    <p class="brand-name">${product.brand}</p>
                    <h3 class="watch-name">${product.name}</h3>
                    <p class="watch-price">${product.price}</p>
                </div>
            </div>
        `;
        productGrid.insertAdjacentHTML('beforeend', cardHtml);
    });

    // 2. Language Switcher Logic
    const langButtons = document.querySelectorAll('.lang-btn');
    const translateElements = document.querySelectorAll('[data-i18n]');

    const setLanguage = (lang) => {
        const dict = translations[lang];
        if(!dict) return;
        
        // Update DOM elements with data-i18n
        translateElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) {
                el.innerHTML = dict[key];
            }
        });

        // Update active class on buttons
        langButtons.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.getAttribute('data-lang');
            setLanguage(lang);
        });
    });

    // 3. Current Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 4. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, observerOptions);

    // After rendering products, select them for observing
    setTimeout(() => {
        const fadeElements = document.querySelectorAll('.fade-on-scroll, .product-card');
        fadeElements.forEach(el => {
            scrollObserver.observe(el);
        });
    }, 100);

    // 5. Custom Cursor Glow (Desktop Only)
    const glow = document.querySelector('.cursor-glow');
    let isMoving = false;
    
    document.addEventListener('mousemove', (e) => {
        if (!isMoving) {
            window.requestAnimationFrame(() => {
                glow.style.left = e.clientX + 'px';
                glow.style.top = e.clientY + 'px';
                isMoving = false;
            });
            isMoving = true;
        }
    });

    // Add hover effects for cursor glow
    setTimeout(() => {
        const interactables = document.querySelectorAll('a, button, .product-card');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                glow.style.width = '200px';
                glow.style.height = '200px';
                glow.style.background = 'radial-gradient(circle, rgba(197, 160, 89, 0.15) 0%, rgba(0,0,0,0) 70%)';
            });
            el.addEventListener('mouseleave', () => {
                glow.style.width = '600px';
                glow.style.height = '600px';
                glow.style.background = 'radial-gradient(circle, rgba(197, 160, 89, 0.05) 0%, rgba(0,0,0,0) 70%)';
            });
        });
    }, 200);
});
