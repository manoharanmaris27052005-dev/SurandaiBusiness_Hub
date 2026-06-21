const businesses = [
    {
        id: 'marimuthu-farm',
        name: 'Marimuthu Nadar Thottam',
        owner: 'M. Marimuthu Nadar & Sons',
        category: 'Agriculture',
        tagline: 'From Our Fields to Your Family',
        image: 'assets/projects/marimuthu_farm.png',
        about: 'Marimuthu Nadar Thottam is a traditional agricultural farm located in Surandai, Tenkasi. The farm produces fresh and quality agricultural products using sustainable farming practices and traditional values.',
        mission: 'To provide naturally grown farm products directly to customers while preserving agricultural traditions.',
        vision: 'To become a trusted farming brand known for quality, sustainability, and customer satisfaction.',
        products: [
            { name: 'Paddy', benefit: 'Pure organic grains', usage: 'Daily meals' },
            { name: 'Coconut', benefit: 'Natural hydration', usage: 'Cooking & Health' },
            { name: 'Banana', benefit: 'Energy boost', usage: 'Health snack' },
            { name: 'Lemon & Chilli', benefit: 'Fresh & spicy', usage: 'Pickles & Cooking' }
        ],
        stats: { customers: '500+', projects: '40 Years', rating: '4.9' },
        gallery: [
            'assets/projects/marimuthu_farm.png',
            'assets/projects/fresh_produce.png'],
        faq: [
            { q: 'Do you offer bulk supply?', a: 'Yes, we supply bulk orders for shops and distributors.' },
            { q: 'Can we visit the farm?', a: 'We welcome farm visits with prior appointment.' }
        ],
        phone: '+919965380380'
    },
    {
        id: 'kaykani-farms',
        name: 'Kaykani Farms & Fresh Produce',
        owner: 'M. Basker',
        category: 'Fruits & Vegetables',
        tagline: 'Fresh from Farm, Healthy for Life',
        image: 'assets/projects/fresh_produce.png',
        about: 'Kaykani supplies fresh vegetables and fruits directly from farms to homes, retailers, hotels, and businesses in Surandai and Tenkasi.',
        mission: 'Supplying the freshest produce to every kitchen in the region.',
        vision: 'A healthier community through organic and fresh food accessibility.',
        products: [
            { name: 'Tomato & Onion', benefit: 'Essential cooking base', usage: 'Curries & Salads' },
            { name: 'Greens', benefit: 'Iron rich', usage: 'Healthy sides' },
            { name: 'Mango & Orange', benefit: 'Vitamin C rich', usage: 'Natural desserts' }
        ],
        stats: { customers: '800+', projects: '15 Years', rating: '4.8' },
        gallery: [
            'assets/projects/fresh_produce.png'],
        faq: [
            { q: 'Do you deliver to hotels?', a: 'Yes, we specialize in bulk hotel and restaurant supply.' }
        ],
        phone: '+916380357668'
    },
    {
        id: 'sorna-pickles',
        name: 'Sorna Pickles',
        owner: 'Manoharan M',
        category: 'Pickles',
        tagline: 'Traditional Taste in Every Spoon',
        image: 'assets/projects/sorna_pickle_branded.png',
        about: 'Sorna Pickles manufactures traditional homemade pickles using quality ingredients sourced from local farms. We use traditional recipes passed down through generations.',
        mission: 'Keeping traditional flavors alive through authentic pickling methods.',
        vision: 'To be the favorite pickle brand in every household.',
        products: [
            { name: 'Mango & Lemon', benefit: 'Classic spicy zest', usage: 'Side dish' },
            { name: 'Garlic & Citron', benefit: 'Authentic Indian flavors', usage: 'Side dish' },
            { name: 'Nellikai (Amla)', benefit: 'Rich in Vitamin C', usage: 'Side dish' }
        ],
        stats: { customers: '1200+', projects: '10 Years', rating: '5.0' },
        gallery: [
            'assets/projects/sorna_pickle_branded.png'],
        faq: [
            { q: 'Are these homemade?', a: 'Yes, all our pickles are 100% homemade with no artificial preservatives.' }
        ],
        phone: '+919025634881'
    },
    {
        id: 'mano-masala',
        name: 'Mano Masala',
        owner: 'Manoharan M',
        category: 'Masala Products',
        tagline: 'Pure Spices, Authentic Flavor',
        image: 'assets/projects/mano_masala.png',
        about: 'Mano Masala produces high-quality spice powders and masala products using carefully selected ingredients for the perfect taste.',
        mission: 'Providing pure and unadulterated spices to every kitchen.',
        vision: 'The global standard for authentic Indian spice powders.',
        products: [
            { name: 'Chilli & Turmeric', benefit: 'Pure & vibrant color', usage: 'All Indian dishes' },
            { name: 'Coriander Powder', benefit: 'Freshly ground aroma', usage: 'Curries' },
            { name: 'Garam Masala', benefit: 'Secret blend of spices', usage: 'Premium dishes' }
        ],
        stats: { customers: '1500+', projects: '8 Years', rating: '4.9' },
        gallery: [
            'assets/projects/mano_masala.png'],
        faq: [
            { q: 'Are there any added chemicals?', a: 'Absolutely not. Our masala is 100% pure ground spices.' }
        ],
        phone: '+919976739214'
    },
    {
        id: 'samy-store',
        name: 'Samy Store',
        owner: 'Pakiyaraj',
        category: 'Grocery',
        tagline: 'Everything You Need Under One Roof',
        image: 'assets/projects/samy_store.png',
        about: 'Samy Store is a trusted grocery and retail store providing daily essentials and household products for more than a decade.',
        mission: 'Providing quality essentials at the most affordable prices.',
        vision: 'Growth through community trust and reliable service.',
        products: [
            { name: 'Premium Rice', benefit: 'Top grade harvest', usage: 'Daily meals' },
            { name: 'Snacks & Beverages', benefit: 'Wide variety', usage: 'Events & Fun' },
            { name: 'Daily Essentials', benefit: 'Trusted brands', usage: 'Household needs' }
        ],
        stats: { customers: '2000+', projects: '20 Years', rating: '4.7' },
        gallery: [
            'assets/projects/samy_store.png'],
        faq: [
            { q: 'Do you offer home delivery?', a: 'Yes, we provide home delivery within a 5km radius.' }
        ],
        phone: '+919965380380'
    },
    {
        id: 'srivel-auto',
        name: 'Srivel Auto Consulting',
        owner: 'Selvaraja M',
        category: 'Automobile Services',
        tagline: 'Trusted Vehicle Solutions',
        image: 'assets/projects/bike_consulting.png',
        about: 'Srivel Auto Consulting providing complete vehicle registration, insurance assistance, and RC transfer services with 100% trust.',
        mission: 'Making vehicle paperwork easy and stress-free for everyone.',
        vision: 'The most reliable vehicle consultant in Tenkasi district.',
        products: [
            { name: 'Vehicle Registration', benefit: 'Fast processing', usage: 'New & Old vehicles' },
            { name: 'Insurance Assistance', benefit: 'Best premium rates', usage: 'Safety & Compliance' },
            { name: 'RC Transfer', benefit: 'Lawful ownership change', usage: 'Used vehicle sales' }
        ],
        stats: { customers: '3000+', projects: '12 Years', rating: '4.9' },
        gallery: [
            'assets/projects/bike_consulting.png'],
        faq: [
            { q: 'How long does RC transfer take?', a: 'Usually 7-10 working days once documents are submitted.' }
        ],
        phone: '+919566677646'
    },
    {
        id: 'srivel-service',
        name: 'Srivel Bike & Car Service',
        owner: 'M.P.V. Kathirvel',
        category: 'Automobile Services',
        tagline: 'Complete Care for Every Ride and Drive',
        image: 'assets/projects/bike_service.png',
        about: 'Srivel Bike & Car Service offers expert mechanical solutions for all types of two-wheelers and four-wheelers with experienced technicians.',
        mission: 'Your safety on the road is our top priority.',
        vision: 'To become the region’s premier multi-brand service center.',
        products: [
            { name: 'General Service', benefit: 'Improved performance', usage: 'Every 3000km' },
            { name: 'Engine Repair', benefit: 'Restored power', usage: 'Major repairs' },
            { name: 'Oil & Brake Service', benefit: 'Essential safety', usage: 'Regular maintenance' }
        ],
        stats: { customers: '2500+', projects: '18 Years', rating: '4.8' },
        gallery: [
            'assets/projects/bike_service.png',
            'assets/projects/bike_consulting.png'],
        faq: [
            { q: 'Do you offer pickup/drop service?', a: 'Yes, we have free pickup and drop within Surandai town.' }
        ],
        phone: '+919025791414'
    },
    {
        id: 'rtp-construction',
        name: 'RTP Construction',
        owner: 'R. Thangaraj',
        category: 'Construction',
        tagline: 'Building Dreams with Quality and Trust',
        image: 'assets/projects/construction_site.png',
        about: 'RTP Construction is a premier civil contracting firm specializing in modern house construction, interiors, and renovations.',
        mission: 'Building structures that stand the test of time and quality.',
        vision: 'Defining the skyline of Surandai and Tenkasi with architecture.',
        products: [
            { name: 'House Construction', benefit: 'Durable & modern', usage: 'Residential' },
            { name: 'Interior Works', benefit: 'Aesthetic & functional', usage: 'Modern living' },
            { name: 'Renovations', benefit: 'Old to New again', usage: 'Modernization' }
        ],
        stats: { customers: '100+', projects: '150 Projects', rating: '5.0' },
        gallery: [
            'assets/projects/construction_site.png'],
        faq: [
            { q: 'What is the cost per sq.ft?', a: 'Starting from ₹1800, depending on materials and design.' }
        ],
        phone: '+916379000985'
    },
    {
        id: 'mrs-beedi',
        name: 'MRS Beedi Business',
        owner: 'Ravikumar M',
        category: 'Manufacturing',
        tagline: 'Tradition, Quality and Trust',
        image: 'assets/projects/mrs_beedi_premium.png',
        about: 'MRS Beedi Business provides high-quality hand-rolled beedis through a vast distribution network, supporting local artisans.',
        mission: 'Sustaining local manufacturing traditions with quality products.',
        vision: 'Leadership in the regional tobacco manufacturing industry.',
        products: [
            { name: 'Premium Beedis', benefit: 'Hand-rolled quality', usage: 'Wholesale' },
            { name: 'Dealer Network', benefit: 'Strong supply chain', usage: 'Retailers' }
        ],
        stats: { customers: '500+ Dealers', projects: '25 Years', rating: '4.6' },
        gallery: [
            'assets/projects/mrs_beedi_premium.png'],
        faq: [
            { q: 'How can I become a dealer?', a: 'Call us to discuss network opportunities.' }
        ],
        phone: '+917558104414'
    }
];

// SPA Router
function initRouter() {
    const navLinks = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.spa-page');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPageId = link.getAttribute('data-page');
            showPage(targetPageId);
            
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('nav-active');
            document.querySelector('.hamburger').classList.remove('toggle');
        });
    });

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
            if (page.id === `page-${pageId}`) {
                page.classList.add('active');
            }
        });

        // Update Nav Link Active Class
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });

        window.scrollTo(0, 0);
    }
}

// Render Directory
function renderDirectory(data = businesses) {
    const grid = document.getElementById('business-grid');
    if (!grid) return;

    grid.innerHTML = '';
    data.forEach(biz => {
        const card = document.createElement('div');
        card.className = 'business-card';
        card.innerHTML = `
            <div class="card-img">
                <img src="${biz.image}" alt="${biz.name}">
                <div class="card-badge">${biz.category}</div>
            </div>
            <div class="card-content">
                <h3>${biz.name}</h3>
                <p class="card-tagline">${biz.tagline}</p>
                <p class="card-desc">${biz.about}</p>
                <div class="card-actions">
                    <a href="#" class="profile-btn" data-biz-id="${biz.id}">
                        View Profile <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    // Add Profile Click Event
    grid.querySelectorAll('.profile-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-biz-id');
            openBusinessProfile(id);
        });
    });
}

// Open Business Profile
function openBusinessProfile(id) {
    const biz = businesses.find(b => b.id === id);
    if (!biz) return;

    const container = document.getElementById('profile-container');
    container.innerHTML = `
        <div class="profile-hero" style="background-image: url('${biz.image}')">
            <div class="container profile-header">
                <div class="badge">${biz.category}</div>
                <h1>${biz.name}</h1>
                <p class="card-tagline" style="color: var(--gold)">${biz.tagline}</p>
                <div class="hero-btns" style="margin-top: 30px">
                    <a href="tel:${biz.phone}" class="btn primary"><i class="fas fa-phone"></i> Call Now</a>
                    <a href="https://wa.me/${biz.phone.replace('+', '')}?text=Hi ${biz.name}, I'm interested in your services." target="_blank" class="btn secondary"><i class="fab fa-whatsapp"></i> WhatsApp</a>
                </div>
            </div>
        </div>

        <div class="container" style="padding-top: 50px">
            <div class="profile-stats">
                <div class="stat-item">
                    <h4>${biz.stats.customers}</h4>
                    <p>Happy Customers</p>
                </div>
                <div class="stat-item">
                    <h4>${biz.stats.projects}</h4>
                    <p>Track Record</p>
                </div>
                <div class="stat-item">
                    <h4>${biz.stats.rating} <i class="fas fa-star" style="color: var(--gold)"></i></h4>
                    <p>Trust Score</p>
                </div>
            </div>

            <div class="profile-sections" style="margin-top: 80px">
                <div class="profile-main">
                    <div class="info-block">
                        <h3>About Us</h3>
                        <p>${biz.about}</p>
                        
                        <div class="mvv-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 30px">
                            <div class="mvv-card">
                                <h4><i class="fas fa-bullseye"></i> Our Mission</h4>
                                <p>${biz.mission}</p>
                            </div>
                            <div class="mvv-card">
                                <h4><i class="fas fa-eye"></i> Our Vision</h4>
                                <p>${biz.vision}</p>
                            </div>
                        </div>
                    </div>

                    <div class="info-block">
                        <h3>Products & Services</h3>
                        <div class="products-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px">
                            ${biz.products.map(p => `
                                <div class="product-item" style="background: #f9f9f9; padding: 20px; border-radius: 10px; border-left: 4px solid var(--gold)">
                                    <h4 style="color: var(--forest-green)">${p.name}</h4>
                                    <p style="font-size: 0.85rem; margin: 5px 0"><strong>Benefit:</strong> ${p.benefit}</p>
                                    <p style="font-size: 0.85rem"><strong>Usage:</strong> ${p.usage}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="info-block">
                        <h3>Customer Trust</h3>
                        <div class="gallery-grid">
                            ${biz.gallery.map(img => `
                                <div class="gallery-item">
                                    <img src="${img}" alt="Gallery">
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="profile-side">
                    <div class="info-block glass" style="background: var(--forest-green); color: white">
                        <h3>Business Info</h3>
                        <ul style="list-style: none">
                            <li style="margin-bottom: 15px"><i class="fas fa-user-tie" style="color: var(--gold)"></i> <strong>Owner:</strong><br>${biz.owner}</li>
                            <li style="margin-bottom: 15px"><i class="fas fa-phone-alt" style="color: var(--gold)"></i> <strong>Contact:</strong><br>${biz.phone}</li>
                            <li style="margin-bottom: 15px"><i class="fas fa-map-marker-alt" style="color: var(--gold)"></i> <strong>Address:</strong><br>Surandai & Tenkasi</li>
                        </ul>
                    </div>

                    <div class="info-block">
                        <h3>Frequent Questions</h3>
                        ${biz.faq.map(f => `
                            <div class="faq-item">
                                <p class="faq-q">${f.q}</p>
                                <p class="faq-a" style="font-size: 0.9rem; color: #666">${f.a}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <div style="text-align: center; margin: 50px 0">
                <a href="#" class="btn secondary" style="color: var(--forest-green); border-color: var(--forest-green)" onclick="event.preventDefault(); document.getElementById('page-businesses').classList.add('active'); document.getElementById('page-business-profile').classList.remove('active');">Back to Directory</a>
            </div>
        </div>
    `;

    // Show profile page
    document.querySelectorAll('.spa-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-business-profile').classList.add('active');
    window.scrollTo(0, 0);
}

// Render Gallery
function renderMainGallery() {
    const grid = document.getElementById('main-gallery-grid');
    if (!grid) return;

    grid.innerHTML = '';
    businesses.forEach(biz => {
        biz.gallery.forEach(img => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            item.innerHTML = `<img src="${img}" alt="${biz.name} Gallery">`;
            grid.appendChild(item);
        });
    });
}

// Render Filters
function renderFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    const categories = ['All', ...new Set(businesses.map(b => b.category))];
    container.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'All' ? 'active' : ''}" data-cat="${cat}">${cat}</button>
    `).join('');

    container.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-cat');
            const filtered = cat === 'All' ? businesses : businesses.filter(b => b.category === cat);
            renderDirectory(filtered);
        });
    });
}

// Handle Search
function initSearch() {
    const searchInput = document.getElementById('business-search');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = businesses.filter(b => 
            b.name.toLowerCase().includes(term) || 
            b.category.toLowerCase().includes(term) ||
            b.tagline.toLowerCase().includes(term) ||
            b.products.some(p => p.name.toLowerCase().includes(term))
        );
        renderDirectory(filtered);
    });
}

// Mobile Menu
function initMobileMenu() {
    const ham = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav-links');

    if (ham) {
        ham.addEventListener('click', () => {
            nav.classList.toggle('nav-active');
            ham.classList.toggle('toggle');
        });
    }
}

// Featured Farmer Home
function renderFeaturedFarmer() {
    const container = document.getElementById('featured-farmer-home');
    if (!container) return;

    const farmer = businesses[0]; // Marimuthu Nadar Thottam
    container.innerHTML = `
        <h2 class="section-title">Featured Farmer</h2>
        <div class="about-grid">
            <div class="about-image">
                <img src="${farmer.image}" alt="${farmer.name}">
            </div>
            <div class="about-text">
                <div class="badge" style="background: var(--gold); color: white; display: inline-block; padding: 5px 15px; border-radius: 50px; margin-bottom: 15px">Tradition Since 1980s</div>
                <h3 style="font-size: 2rem; margin-bottom: 20px">${farmer.name}</h3>
                <p>${farmer.about}</p>
                <div style="margin-top: 30px">
                    <a href="#" class="btn primary profile-btn" data-biz-id="${farmer.id}">View Farm Profile</a>
                </div>
            </div>
        </div>
    `;

    container.querySelector('.profile-btn').addEventListener('click', (e) => {
        e.preventDefault();
        openBusinessProfile(farmer.id);
    });
}

// Featured Businesses Home
function renderFeaturedBusinesses() {
    const grid = document.getElementById('featured-business-grid');
    if (!grid) return;

    // Handpick some top businesses for the homepage
    const featuredIds = ['rtp-construction', 'samy-store', 'srivel-auto'];
    const featured = businesses.filter(b => featuredIds.includes(b.id));

    grid.innerHTML = '';
    featured.forEach(biz => {
        const card = document.createElement('div');
        card.className = 'business-card';
        card.innerHTML = `
            <div class="card-img">
                <img src="${biz.image}" alt="${biz.name}">
                <div class="card-badge">${biz.category}</div>
            </div>
            <div class="card-content">
                <h3>${biz.name}</h3>
                <p class="card-tagline">${biz.tagline}</p>
                <div class="card-actions" style="margin-top:20px;">
                    <a href="#" class="profile-btn" data-biz-id="${biz.id}">
                        View Profile <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll('.profile-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = btn.getAttribute('data-biz-id');
            openBusinessProfile(id);
        });
    });
}

// About Us Multi-Image Matrix
function renderAboutUsGallery() {
    const container = document.getElementById('about-us-gallery');
    if (!container) return;

    // Pick 4 diverse images for the "About Us" page representation
    const imgs = [
        businesses.find(b => b.id === 'kaykani-farms').image,
        businesses.find(b => b.id === 'sorna-pickles').image,
        businesses.find(b => b.id === 'srivel-auto').image,
        businesses.find(b => b.id === 'rtp-construction').image
    ];

    container.innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; height: 100%;">
            ${imgs.map(img => `
                <div style="border-radius: 15px; overflow: hidden; box-shadow: 0 10px 20px rgba(0,0,0,0.1); height: 200px;">
                    <img src="${img}" style="width: 100%; height: 100%; object-fit: cover;" alt="Surandai Business">
                </div>
            `).join('')}
        </div>
    `;
}


function initContactForm() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Your message has been sent successfully!');
            form.reset();
        });
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initRouter();
    renderDirectory();
    renderFilters();
    renderMainGallery();
    initSearch();
    initMobileMenu();
    renderFeaturedFarmer();
    renderFeaturedBusinesses();
    renderAboutUsGallery();
    initContactForm();
});
