// ==========================================================================
// SUDHARSHAN MOBILES - CORE SCRIPT (2026)
// Handles data rendering, search filtering, EMI calculations, and Admin CRUD
// ==========================================================================

// --- Seed Data representing Trending 2026 Inventory ---
const SEED_PRODUCTS = [
    // --- APPLE ---
    {
        id: "apple-iphone17promax",
        name: "iPhone 17 Pro Max",
        brand: "Apple",
        category: "phone",
        price: 159900,
        originBrand: "United States",
        originModel: "India",
        accentColor: "#f5f5f7",
        images: {
            front: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Apple A19 Pro (3nm Node)",
            camera: "48MP Quad-pixel Main + 48MP UltraWide + 48MP 5x Telephoto",
            battery: "4800 mAh with 35W USB-C Wired Fast Charge & MagSafe"
        }
    },
    {
        id: "apple-iphone17",
        name: "iPhone 17",
        brand: "Apple",
        category: "phone",
        price: 89900,
        originBrand: "United States",
        originModel: "India",
        accentColor: "#d2d3d5",
        images: {
            front: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Apple A19 Bionic (3nm Node)",
            camera: "48MP Fusion Camera + 12MP UltraWide with Focus Pixels",
            battery: "3870 mAh with 25W USB-C Wired Fast Charge & MagSafe"
        }
    },
    {
        id: "apple-airpodspro3",
        name: "AirPods Pro 3",
        brand: "Apple",
        category: "airpods",
        price: 24900,
        originBrand: "United States",
        originModel: "Vietnam",
        accentColor: "#ffffff",
        images: {
            front: "https://images.unsplash.com/photo-1588449668338-d13417f16ccf?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1627834136628-64c5d3d4b679?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Apple H3 Headphone Chipset",
            camera: "Adaptive Active Noise Cancellation (Up to 50dB)",
            battery: "6 Hours single charge (30 Hours total with USB-C MagSafe case)"
        }
    },
    {
        id: "apple-airpodsmax2",
        name: "AirPods Max 2 Wireless Headset",
        brand: "Apple",
        category: "headset",
        price: 59900,
        originBrand: "United States",
        originModel: "Vietnam",
        accentColor: "#e5e7eb",
        images: {
            front: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Dual Apple H2 Audio Processors",
            camera: "Custom Dynamic Drivers (40mm) & Pro ANC",
            battery: "Up to 20 Hours playback with ANC and Spatial Audio active"
        }
    },
    {
        id: "apple-20wcharger",
        name: "20W USB-C Power Adapter",
        brand: "Apple",
        category: "charger",
        price: 1900,
        originBrand: "United States",
        originModel: "China",
        accentColor: "#9ca3af",
        images: {
            front: "https://images.unsplash.com/photo-1622445262465-248197576550?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1619140306132-094fa5abec0d?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "USB-PD (Power Delivery) Protocol Support",
            camera: "Compact Wall Plug - Type-C Output Port",
            battery: "Provides 50% battery in 30 minutes for compatible devices"
        }
    },

    // --- SAMSUNG ---
    {
        id: "samsung-galaxys26ultra",
        name: "Galaxy S26 Ultra",
        brand: "Samsung",
        category: "phone",
        price: 144999,
        originBrand: "South Korea",
        originModel: "India",
        accentColor: "#3b82f6",
        images: {
            front: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Snapdragon 8 Gen 5 for Galaxy (3nm)",
            camera: "200MP Main + 50MP Periscope (5x) + 12MP UltraWide + 10MP Telephoto",
            battery: "5000 mAh with 45W Super Fast Charging 2.0"
        }
    },
    {
        id: "samsung-galaxyzfold8",
        name: "Galaxy Z Fold 8",
        brand: "Samsung",
        category: "phone",
        price: 164999,
        originBrand: "South Korea",
        originModel: "South Korea",
        accentColor: "#60a5fa",
        images: {
            front: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Snapdragon 8 Gen 5 Mobile Platform",
            camera: "50MP Triple Camera setup + Dual under-display camera (4MP & 10MP)",
            battery: "4400 mAh with 25W Fast Charge & Wireless PowerShare"
        }
    },
    {
        id: "samsung-galaxybuds3pro",
        name: "Galaxy Buds3 Pro Bluetooth TWS",
        brand: "Samsung",
        category: "airpods",
        price: 19999,
        originBrand: "South Korea",
        originModel: "Vietnam",
        accentColor: "#2563eb",
        images: {
            front: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1558089687-f282ffcbd1d5?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Samsung Seamless Hi-Fi Codec (24-bit)",
            camera: "Enhanced 2-way Speakers with Planar Tweeter & ANC",
            battery: "Up to 7 Hours ANC On (30 Hours total with Charging Case)"
        }
    },
    {
        id: "samsung-45wcharger",
        name: "45W Super Fast Charger (Type-C)",
        brand: "Samsung",
        category: "charger",
        price: 3499,
        originBrand: "South Korea",
        originModel: "Vietnam",
        accentColor: "#1d4ed8",
        images: {
            front: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1622445262465-248197576550?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1619140306132-094fa5abec0d?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "PD 3.0 PPS (Programmable Power Supply)",
            camera: "Single Type-C Port (Power Delivery protocol)",
            battery: "Charges Galaxy S26 Ultra to 65% in 30 minutes"
        }
    },

    // --- XIAOMI ---
    {
        id: "xiaomi-16ultra",
        name: "Xiaomi 16 Ultra",
        brand: "Xiaomi",
        category: "phone",
        price: 109999,
        originBrand: "China",
        originModel: "China",
        accentColor: "#ff6700",
        images: {
            front: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Snapdragon 8 Gen 5 Octa-Core",
            camera: "Leica 50MP 1-inch sensor Quad Camera setup with stepless aperture",
            battery: "5500 mAh with 120W HyperCharge Wired & 80W Wireless"
        }
    },
    {
        id: "xiaomi-redminote15pro",
        name: "Redmi Note 15 Pro+",
        brand: "Xiaomi",
        category: "phone",
        price: 34999,
        originBrand: "China",
        originModel: "India",
        accentColor: "#f97316",
        images: {
            front: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "MediaTek Dimensity 8400 (4nm)",
            camera: "200MP Primary with OIS + 8MP UltraWide + 2MP Macro",
            battery: "5000 mAh with 120W SonicCharge 3.0 (100% in 19 mins)"
        }
    },
    {
        id: "xiaomi-buds5",
        name: "Xiaomi Buds 5 Bluetooth Earbuds",
        brand: "Xiaomi",
        category: "airpods",
        price: 7999,
        originBrand: "China",
        originModel: "China",
        accentColor: "#ea580c",
        images: {
            front: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1558089687-f282ffcbd1d5?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Qualcomm S3 Gen 2 Sound Chipset",
            camera: "11mm Dual-magnetic Drivers with Hi-Res Audio Wireless",
            battery: "Up to 6.5 Hours on earbuds (39 Hours total with Case)"
        }
    },
    {
        id: "xiaomi-sonicbass2",
        name: "Redmi SonicBass Wireless 2 Neckband",
        brand: "Xiaomi",
        category: "headset",
        price: 1599,
        originBrand: "China",
        originModel: "India",
        accentColor: "#c2410c",
        images: {
            front: "https://images.unsplash.com/photo-1578319275327-ab7c5c63d57d?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Bluetooth v5.2 Audio Controller",
            camera: "9.2mm Bass-boosted dynamic sound drivers",
            battery: "Up to 16 Hours playback (Quick Charge: 10 mins = 2 Hours)"
        }
    },

    // --- VIVO ---
    {
        id: "vivo-x110pro",
        name: "Vivo X110 Pro+",
        brand: "Vivo",
        category: "phone",
        price: 99999,
        originBrand: "China",
        originModel: "India",
        accentColor: "#00e5ff",
        images: {
            front: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "MediaTek Dimensity 9500 (3nm Ultimate)",
            camera: "Zeiss 50MP 1-inch Main + 50MP Portrait + 50MP UltraWide + 64MP Periscope",
            battery: "5500 mAh with 100W FlashCharge Wired & 50W Wireless"
        }
    },
    {
        id: "vivo-v35pro",
        name: "Vivo V35 Pro",
        brand: "Vivo",
        category: "phone",
        price: 42999,
        originBrand: "China",
        originModel: "India",
        accentColor: "#06b6d4",
        images: {
            front: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "MediaTek Dimensity 8300 (4nm)",
            camera: "50MP Aura Light OIS Main + 50MP Portrait + 50MP UltraWide",
            battery: "5000 mAh with 80W FlashCharge Wired"
        }
    },
    {
        id: "vivo-tws5neo",
        name: "Vivo TWS 5 Neo Earbuds",
        brand: "Vivo",
        category: "airpods",
        price: 5499,
        originBrand: "China",
        originModel: "China",
        accentColor: "#0891b2",
        images: {
            front: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "High-Performance Dual-Core Audio DSP",
            camera: "12.2mm Drivers, Deep ANC up to 45dB with Smart Wind Cut",
            battery: "Up to 10 Hours single charge (40 Hours total with Charging Case)"
        }
    },
    {
        id: "vivo-80wcharger",
        name: "Vivo 80W FlashCharge Adapter",
        brand: "Vivo",
        category: "charger",
        price: 2499,
        originBrand: "China",
        originModel: "China",
        accentColor: "#0e7490",
        images: {
            front: "https://images.unsplash.com/photo-1619140306132-094fa5abec0d?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1622445262465-248197576550?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Vivo FlashCharge Safe Protocol Chipset",
            camera: "USB-A Output (Backwards compatible with 66W/44W)",
            battery: "Charges Vivo V35 Pro to 70% in 22 minutes safely"
        }
    },

    // --- OPPO ---
    {
        id: "oppo-findx9pro",
        name: "Find X9 Pro",
        brand: "Oppo",
        category: "phone",
        price: 104999,
        originBrand: "China",
        originModel: "China",
        accentColor: "#00b0ff",
        images: {
            front: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "Snapdragon 8 Gen 5 Premium Platform",
            camera: "Hasselblad 50MP 1-inch Main + 50MP Multi-Focal Portrait + 50MP Periscope",
            battery: "5400 mAh with 100W SuperVOOC Flash Charge"
        }
    },
    {
        id: "oppo-reno13pro",
        name: "Oppo Reno 13 Pro",
        brand: "Oppo",
        category: "phone",
        price: 39999,
        originBrand: "China",
        originModel: "India",
        accentColor: "#0ea5e9",
        images: {
            front: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=600",
            back: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600",
            side: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        specifications: {
            processor: "MediaTek Dimensity 8300-MAX Custom",
            camera: "50MP Sony Main with OIS + 50MP Telephoto + 8MP UltraWide",
            battery: "5000 mAh with 80W SuperVOOC Flash Charge"
        }
    },
    {
        id: "oppo-encox3",
        name: "Oppo Enco X3 Bluetooth Earbuds",
        brand: "Oppo",
        category: "airpods",
        price: 11999,
        originBrand: "China",
        originModel: "China",
        accentColor: "#0284c7",
        images: {
            front: "https://images.unsplash.com/photo-1644982695090-89e2c029f2aa?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1608156639585-b3a032ef9689?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Dynaudio Tuned Sound Engine v3",
            camera: "Dual coaxial drivers (11mm woofer + 6mm tweeter) & 49dB ANC",
            battery: "Up to 9 Hours playback (44 Hours total runtime with case)"
        }
    },
    {
        id: "oppo-encom33",
        name: "Oppo Enco M33 ANC Neckband",
        brand: "Oppo",
        category: "headset",
        price: 2499,
        originBrand: "China",
        originModel: "China",
        accentColor: "#0369a1",
        images: {
            front: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1578319275327-ab7c5c63d57d?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "Custom BES Audio Chipset",
            camera: "12.4mm Large Drivers, Active Noise Cancellation (45dB)",
            battery: "Up to 28 Hours playback (Charging: 10 mins = 20 Hours)"
        }
    },
    {
        id: "oppo-100wcharger",
        name: "Oppo 100W SuperVOOC Power Adapter",
        brand: "Oppo",
        category: "charger",
        price: 3999,
        originBrand: "China",
        originModel: "China",
        accentColor: "#075985",
        images: {
            front: "https://images.unsplash.com/photo-1609592424085-d602377b212f?w=600&auto=format&fit=crop&q=80",
            back: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80",
            side: "https://images.unsplash.com/photo-1619140306132-094fa5abec0d?w=600&auto=format&fit=crop&q=80"
        },
        specifications: {
            processor: "SuperVOOC Smart Heat Monitoring Controller",
            camera: "Dual Port (Type-C + USB-A output options)",
            battery: "Powers Find X9 Pro from 0 to 100% in 26 minutes"
        }
    }
];

// --- Application State Manager ---
const STATE = {
    products: [],
    filters: {
        category: "all",
        brand: "all",
        search: "",
        sortBy: "featured"
    },
    currentDetailProductId: null,
    isAdminLoggedIn: false
};

// --- DOM Elements Cache ---
const DOM = {
    productGrid: document.getElementById("product-grid"),
    emptyState: document.getElementById("empty-state"),
    itemCount: document.getElementById("item-count"),
    
    // Header controls
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    adminTriggerBtn: document.getElementById("admin-trigger-btn"),
    adminFooterBtn: document.getElementById("admin-footer-btn"),
    
    // Filter controls
    categoryBtns: document.querySelectorAll(".category-tabs .tab-btn"),
    brandPills: document.querySelectorAll(".brand-pills .brand-pill"),
    sortSelect: document.getElementById("sort-select"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    
    // Details Modal
    detailsModal: document.getElementById("details-modal"),
    closeDetailsBtn: document.getElementById("close-details-btn"),
    modalWatermark: document.getElementById("modal-watermark"),
    modalVisualRep: document.getElementById("modal-visual-rep"),
    modalOriginBrand: document.getElementById("modal-origin-brand"),
    modalOriginModel: document.getElementById("modal-origin-model"),
    modalBrandBadge: document.getElementById("modal-brand-badge"),
    modalCategoryBadge: document.getElementById("modal-category-badge"),
    modalProductName: document.getElementById("modal-product-name"),
    modalPriceVal: document.getElementById("modal-price-val"),
    modalSpecsList: document.getElementById("modal-specs-list"),
    modalProductGlow: document.getElementById("modal-product-glow"),
    modalGallerySelector: document.getElementById("modal-gallery-selector"),
    modalSideDetailsOverlay: document.getElementById("modal-side-details-overlay"),
    
    // EMI Widget
    emiTenureSelect: document.getElementById("emi-tenure-select"),
    downpaymentInput: document.getElementById("downpayment-input"),
    calcMonthlyEmi: document.getElementById("calc-monthly-emi"),
    calcTotalPayable: document.getElementById("calc-total-payable"),
    calcInterestCharge: document.getElementById("calc-interest-charge"),
    emiInfoBtn: document.getElementById("emi-info-btn"),

    // Admin Auth
    adminLoginModal: document.getElementById("admin-login-modal"),
    closeAuthBtn: document.getElementById("close-auth-btn"),
    adminLoginForm: document.getElementById("admin-login-form"),
    adminPassword: document.getElementById("admin-password"),
    togglePasswordVisibility: document.getElementById("toggle-password-visibility"),
    loginErrorMsg: document.getElementById("login-error-msg"),
    
    // Admin Dashboard Modal
    adminDashboardModal: document.getElementById("admin-dashboard-modal"),
    closeDashboardBtn: document.getElementById("close-dashboard-btn"),
    resetDefaultsBtn: document.getElementById("reset-defaults-btn"),
    adminListCount: document.getElementById("admin-list-count"),
    adminTableBody: document.getElementById("admin-table-body"),
    
    // Admin Form
    formActionTitle: document.getElementById("form-action-title"),
    productCrudForm: document.getElementById("product-crud-form"),
    editProductId: document.getElementById("edit-product-id"),
    prodCategory: document.getElementById("prod-category"),
    prodBrand: document.getElementById("prod-brand"),
    prodName: document.getElementById("prod-name"),
    prodOriginBrand: document.getElementById("prod-origin-brand"),
    prodOriginModel: document.getElementById("prod-origin-model"),
    prodPrice: document.getElementById("prod-price"),
    prodAccentColor: document.getElementById("prod-accent-color"),
    prodImgFront: document.getElementById("prod-img-front"),
    prodImgBack: document.getElementById("prod-img-back"),
    prodImgSide: document.getElementById("prod-img-side"),
    prodImgFrontUrl: document.getElementById("prod-img-front-url"),
    prodImgBackUrl: document.getElementById("prod-img-back-url"),
    prodImgSideUrl: document.getElementById("prod-img-side-url"),
    uploadZoneFront: document.getElementById("upload-zone-front"),
    uploadZoneBack: document.getElementById("upload-zone-back"),
    uploadZoneSide: document.getElementById("upload-zone-side"),
    previewFront: document.getElementById("preview-front"),
    previewBack: document.getElementById("preview-back"),
    previewSide: document.getElementById("preview-side"),
    
    // Spec groups
    phoneSpecsGroup: document.querySelector(".phone-specs-only"),
    accessorySpecsGroup: document.querySelector(".accessory-specs-only"),
    specProcessor: document.getElementById("spec-processor"),
    specCamera: document.getElementById("spec-camera"),
    specBattery: document.getElementById("spec-battery"),
    specAccDriver: document.getElementById("spec-acc-driver"),
    specAccAnc: document.getElementById("spec-acc-anc"),
    specAccBattery: document.getElementById("spec-acc-battery"),
    submitCrudBtn: document.getElementById("submit-crud-btn"),
    cancelEditBtn: document.getElementById("cancel-edit-btn")
};

// --- Initialization ---
function init() {
    // 1. Load data from LocalStorage or initialize with Seed Data
    const storedProducts = localStorage.getItem("sudha_mobiles_products_2026");
    if (storedProducts) {
        try {
            STATE.products = JSON.parse(storedProducts);
            // Check if upgrade to image-enabled or new category version is needed
            const needsUpgrade = STATE.products.some(p => {
                const isSeed = SEED_PRODUCTS.some(sp => sp.id === p.id);
                return (isSeed && !p.images) || p.category === "accessory";
            });
            if (needsUpgrade) {
                console.log("Upgrading database to include product image URLs...");
                STATE.products = [...SEED_PRODUCTS];
                localStorage.setItem("sudha_mobiles_products_2026", JSON.stringify(STATE.products));
            }
        } catch (e) {
            console.error("Error parsing stored products. Resetting...", e);
            STATE.products = [...SEED_PRODUCTS];
            localStorage.setItem("sudha_mobiles_products_2026", JSON.stringify(STATE.products));
        }
    } else {
        STATE.products = [...SEED_PRODUCTS];
        localStorage.setItem("sudha_mobiles_products_2026", JSON.stringify(STATE.products));
    }
    
    // 2. Setup Event Listeners
    setupEventListeners();
    
    // 3. Render Catalog
    renderCatalog();
}

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Search input
    DOM.searchInput.addEventListener("input", (e) => {
        STATE.filters.search = e.target.value.trim().toLowerCase();
        DOM.clearSearch.style.display = STATE.filters.search ? "block" : "none";
        renderCatalog();
    });
    
    // Clear search
    DOM.clearSearch.addEventListener("click", () => {
        DOM.searchInput.value = "";
        STATE.filters.search = "";
        DOM.clearSearch.style.display = "none";
        DOM.searchInput.focus();
        renderCatalog();
    });

    // Category Tabs filtering
    DOM.categoryBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            DOM.categoryBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            STATE.filters.category = btn.getAttribute("data-category");
            renderCatalog();
        });
    });

    // Brand Pills filtering
    DOM.brandPills.forEach(pill => {
        pill.addEventListener("click", () => {
            DOM.brandPills.forEach(p => p.classList.remove("active"));
            pill.classList.add("active");
            STATE.filters.brand = pill.getAttribute("data-brand");
            renderCatalog();
        });
    });

    // Sort select change
    DOM.sortSelect.addEventListener("change", (e) => {
        STATE.filters.sortBy = e.target.value;
        renderCatalog();
    });

    // Footer brand click filters
    document.querySelectorAll(".brand-footer-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const brand = link.getAttribute("data-brand");
            // Set active pill
            DOM.brandPills.forEach(p => {
                if (p.getAttribute("data-brand") === brand) {
                    p.classList.add("active");
                } else {
                    p.classList.remove("active");
                }
            });
            STATE.filters.brand = brand;
            renderCatalog();
        });
    });

    // Reset filters empty state button
    DOM.resetFiltersBtn.addEventListener("click", resetAllFilters);
    DOM.resetFiltersBtn.addEventListener("click", () => {
        document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    // Modal close details
    DOM.closeDetailsBtn.addEventListener("click", () => {
        DOM.detailsModal.style.display = "none";
        document.body.style.overflow = "auto";
        STATE.currentDetailProductId = null;
    });

    // Modal overlay close clicks
    window.addEventListener("click", (e) => {
        if (e.target === DOM.detailsModal) {
            DOM.detailsModal.style.display = "none";
            document.body.style.overflow = "auto";
            STATE.currentDetailProductId = null;
        }
        if (e.target === DOM.adminLoginModal) {
            DOM.adminLoginModal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });

    // Dynamic EMI calculation triggers
    DOM.emiTenureSelect.addEventListener("change", recalculateModalEMI);
    DOM.downpaymentInput.addEventListener("input", recalculateModalEMI);
    DOM.downpaymentInput.addEventListener("change", (e) => {
        if (e.target.value < 0 || !e.target.value) e.target.value = 0;
    });
    
    // Quick Finance Requirements scroll
    DOM.emiInfoBtn.addEventListener("click", () => {
        document.querySelector(".finance-banner").scrollIntoView({ behavior: "smooth" });
    });

    // Gallery thumbnail clicks
    DOM.modalGallerySelector.querySelectorAll(".gallery-thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            if (!STATE.currentDetailProductId) return;
            const p = STATE.products.find(item => item.id === STATE.currentDetailProductId);
            if (!p || !p.images) return;

            const view = thumb.getAttribute("data-view");
            const imgUrl = p.images[view];
            if (!imgUrl) return;

            // Update active thumbnail class
            DOM.modalGallerySelector.querySelectorAll(".gallery-thumb").forEach(t => t.classList.remove("active"));
            thumb.classList.add("active");

            // Update main product image source
            const modalImg = DOM.modalVisualRep.querySelector(".modal-product-img");
            if (modalImg) {
                modalImg.src = imgUrl;
                modalImg.style.display = "block";
                const fallback = DOM.modalVisualRep.querySelector(".fallback-mockup");
                if (fallback) fallback.style.display = "none";
            }

            // Toggle side details overlay if side view is selected
            if (view === "side") {
                const formattedPrice = new Intl.NumberFormat('en-IN', {
                    style: 'currency',
                    currency: 'INR',
                    maximumFractionDigits: 0
                }).format(p.price);

                const spec1Val = p.specifications.processor || p.specifications.driver || "N/A";
                const spec2Val = p.specifications.camera || p.specifications.anc || "N/A";
                const spec3Val = p.specifications.battery || p.specifications.runtime || "N/A";

                const isPhone = p.category === "phone";
                const icon1 = isPhone ? "fa-microchip" : "fa-music";
                const icon2 = isPhone ? "fa-camera" : "fa-sliders";
                const icon3 = isPhone ? "fa-battery-three-quarters" : "fa-plug-circle-bolt";

                DOM.modalSideDetailsOverlay.innerHTML = `
                    <div class="side-details-label">Quick Profile</div>
                    <h4 class="side-details-title">${p.name}</h4>
                    <div class="side-details-price">${formattedPrice}</div>
                    <div class="side-details-divider"></div>
                    <div class="side-details-spec-item">
                        <i class="fa-solid ${icon1}"></i>
                        <span>${spec1Val}</span>
                    </div>
                    <div class="side-details-spec-item">
                        <i class="fa-solid ${icon2}"></i>
                        <span>${spec2Val}</span>
                    </div>
                    <div class="side-details-spec-item">
                        <i class="fa-solid ${icon3}"></i>
                        <span>${spec3Val}</span>
                    </div>
                `;
                DOM.modalSideDetailsOverlay.classList.add("active");
            } else {
                DOM.modalSideDetailsOverlay.classList.remove("active");
            }
        });
    });

    // Admin login triggers
    DOM.adminTriggerBtn.addEventListener("click", openAdminAuthModal);
    DOM.adminFooterBtn.addEventListener("click", openAdminAuthModal);
    DOM.closeAuthBtn.addEventListener("click", () => {
        DOM.adminLoginModal.style.display = "none";
        document.body.style.overflow = "auto";
    });

    // Password visibility toggle
    DOM.togglePasswordVisibility.addEventListener("click", () => {
        const type = DOM.adminPassword.getAttribute("type") === "password" ? "text" : "password";
        DOM.adminPassword.setAttribute("type", type);
        const icon = DOM.togglePasswordVisibility.querySelector("i");
        icon.classList.toggle("fa-eye");
        icon.classList.toggle("fa-eye-slash");
    });

    // Handle Admin Auth Form Submission
    DOM.adminLoginForm.addEventListener("submit", handleAdminLoginSubmit);

    // Close Admin Dashboard Modal
    DOM.closeDashboardBtn.addEventListener("click", () => {
        DOM.adminDashboardModal.style.display = "none";
        document.body.style.overflow = "auto";
    });

    // Reset Defaults Button
    DOM.resetDefaultsBtn.addEventListener("click", resetDatabaseToDefaults);

    // Product CRUD Category Switch (swaps specification inputs)
    DOM.prodCategory.addEventListener("change", (e) => {
        const val = e.target.value;
        if (val === "phone") {
            DOM.phoneSpecsGroup.style.display = "block";
            DOM.accessorySpecsGroup.style.display = "none";
            // Set required attributes accordingly
            DOM.specProcessor.setAttribute("placeholder", "e.g., Apple A19 Pro 3nm");
            DOM.specCamera.setAttribute("placeholder", "e.g., 48MP Triple Cam with OIS");
            DOM.specBattery.setAttribute("placeholder", "e.g., 4500mAh, 35W wired, MagSafe");
        } else {
            DOM.phoneSpecsGroup.style.display = "none";
            DOM.accessorySpecsGroup.style.display = "block";
            DOM.specAccDriver.setAttribute("placeholder", "e.g., Dual-dynamic Drivers, Type-C");
            DOM.specAccAnc.setAttribute("placeholder", "e.g., Active Noise Cancellation (48dB)");
            DOM.specAccBattery.setAttribute("placeholder", "e.g., Up to 30 Hours, 10 min charge = 5 hours");
        }
    });

    // Handle CRUD Form Submission
    DOM.productCrudForm.addEventListener("submit", handleCrudFormSubmit);

    // Image Upload Event Listeners
    setupImageUploadListeners();

    // Cancel Edit Button
    DOM.cancelEditBtn.addEventListener("click", cancelProductEdit);
}

// --- Filter Reset Helper ---
function resetAllFilters() {
    DOM.searchInput.value = "";
    STATE.filters.search = "";
    DOM.clearSearch.style.display = "none";
    
    DOM.categoryBtns.forEach(b => {
        if (b.getAttribute("data-category") === "all") b.classList.add("active");
        else b.classList.remove("active");
    });
    STATE.filters.category = "all";

    DOM.brandPills.forEach(p => {
        if (p.getAttribute("data-brand") === "all") p.classList.add("active");
        else p.classList.remove("active");
    });
    STATE.filters.brand = "all";

    DOM.sortSelect.value = "featured";
    STATE.filters.sortBy = "featured";

    renderCatalog();
}

// --- Renders main catalog section ---
function renderCatalog() {
    // 1. Filters logic
    let filtered = STATE.products.filter(item => {
        // Filter by category
        const catMatch = STATE.filters.category === "all" || item.category === STATE.filters.category;
        
        // Filter by brand
        const brandMatch = STATE.filters.brand === "all" || item.brand.toLowerCase() === STATE.filters.brand.toLowerCase();
        
        // Filter by search string
        let searchMatch = true;
        if (STATE.filters.search) {
            const query = STATE.filters.search;
            const nameCheck = item.name.toLowerCase().includes(query);
            const brandCheck = item.brand.toLowerCase().includes(query);
            const originBrandCheck = item.originBrand.toLowerCase().includes(query);
            const originModelCheck = item.originModel.toLowerCase().includes(query);
            const processorCheck = item.specifications.processor && item.specifications.processor.toLowerCase().includes(query);
            const cameraCheck = item.specifications.camera && item.specifications.camera.toLowerCase().includes(query);
            
            searchMatch = nameCheck || brandCheck || originBrandCheck || originModelCheck || processorCheck || cameraCheck;
        }
        
        return catMatch && brandMatch && searchMatch;
    });

    // 2. Sorting logic
    if (STATE.filters.sortBy === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (STATE.filters.sortBy === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (STATE.filters.sortBy === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
        // Featured default (retains order of Seed array)
        // Keep order matching the original list
        const origIds = STATE.products.map(p => p.id);
        filtered.sort((a, b) => origIds.indexOf(a.id) - origIds.indexOf(b.id));
    }

    // 3. Render items into Grid
    DOM.productGrid.innerHTML = "";
    DOM.itemCount.textContent = filtered.length;
    
    if (filtered.length === 0) {
        DOM.emptyState.style.display = "block";
        DOM.productGrid.style.display = "none";
    } else {
        DOM.emptyState.style.display = "none";
        DOM.productGrid.style.display = "grid";
        
        filtered.forEach(product => {
            const cardHtml = createProductCardHtml(product);
            DOM.productGrid.insertAdjacentHTML("beforeend", cardHtml);
        });
        
        // Add click listeners to newly created card action buttons
        document.querySelectorAll(".view-details-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.getAttribute("data-id");
                openDetailsModal(id);
            });
        });
    }
}

// --- Create Single Product Card HTML String ---
function createProductCardHtml(p) {
    // Generate card CSS variables inline for brand accent colors
    const brandRGB = getBrandRgb(p.brand);
    const cardAccent = p.accentColor || `rgb(${brandRGB})`;
    
    // Check key specifications formatting (phones vs accessories)
    const spec1 = p.category === "phone" ? "Processor" : "Tech/Driver";
    const spec2 = p.category === "phone" ? "Camera" : "Features";
    const spec3 = p.category === "phone" ? "Battery" : "Power/Battery";
    
    const specVal1 = p.specifications.processor || p.specifications.driver || "N/A";
    const specVal2 = p.specifications.camera || p.specifications.anc || "N/A";
    const specVal3 = p.specifications.battery || p.specifications.runtime || "N/A";

    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(p.price);

    // Initial calculated EMI (3-months interest free)
    const initialEmi = Math.round(p.price / 3);
    const formattedEmi = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(initialEmi);

    // Create an elegant CSS visual representation or render image
    let mockupContent = "";
    const displayImg = p.images && p.images.front ? p.images.front : p.imageUrl;
    if (displayImg) {
        mockupContent = `
            <img class="product-card-img" src="${displayImg}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="fallback-mockup" style="display: none; width: 100%; height: 100%; justify-content: center; align-items: center;">
                ${p.category === "phone" ? `
                    <div class="css-mockup-phone" style="--card-brand-color: ${cardAccent};">
                        <div class="screen">
                            <div class="camera-lens"></div>
                            <div class="brand-logo-glow" style="--card-brand-color: ${cardAccent};">
                                <i class="${getBrandIcon(p.brand)}"></i>
                            </div>
                            <div class="screen-info">2026 Core</div>
                        </div>
                    </div>
                ` : `
                    <div class="css-mockup-accessory" style="--card-brand-color: ${cardAccent};">
                        <i class="${getAccessoryIcon(p.name)}"></i>
                    </div>
                `}
            </div>
        `;
    } else {
        if (p.category === "phone") {
            mockupContent = `
                <div class="css-mockup-phone" style="--card-brand-color: ${cardAccent};">
                    <div class="screen">
                        <div class="camera-lens"></div>
                        <div class="brand-logo-glow" style="--card-brand-color: ${cardAccent};">
                            <i class="${getBrandIcon(p.brand)}"></i>
                        </div>
                        <div class="screen-info">2026 Core</div>
                    </div>
                </div>
            `;
        } else {
            mockupContent = `
                <div class="css-mockup-accessory" style="--card-brand-color: ${cardAccent};">
                    <i class="${getAccessoryIcon(p.name)}"></i>
                </div>
            `;
        }
    }

    return `
        <div class="product-card" style="--card-brand-color: ${cardAccent};">
            <div class="brand-accent-glow" style="background: ${cardAccent};"></div>
            
            <div class="product-card-visual">
                <div class="product-card-glow" style="background: ${cardAccent};"></div>
                <div class="card-origin-tag">
                    <i class="fa-solid fa-plane-departure"></i> Origin: ${p.originModel}
                </div>
                <div class="card-mockup-wrap">
                    ${mockupContent}
                </div>
            </div>

            <div class="product-card-body">
                <div class="card-brand-row">
                    <span class="card-brand" style="--card-brand-color: ${cardAccent};">${p.brand}</span>
                    <span class="card-category-badge">${getCategoryLabel(p.category)}</span>
                </div>
                <h3 class="card-title">${p.name}</h3>
                
                <div class="card-specs-preview">
                    <div class="card-spec-item" title="${spec1}">
                        <i class="fa-solid fa-microchip" style="--card-brand-color: ${cardAccent};"></i>
                        <span>${truncateText(specVal1, 35)}</span>
                    </div>
                    <div class="card-spec-item" title="${spec2}">
                        <i class="fa-solid fa-camera" style="--card-brand-color: ${cardAccent};"></i>
                        <span>${truncateText(specVal2, 35)}</span>
                    </div>
                    <div class="card-spec-item" title="${spec3}">
                        <i class="fa-solid fa-battery-three-quarters" style="--card-brand-color: ${cardAccent};"></i>
                        <span>${truncateText(specVal3, 35)}</span>
                    </div>
                </div>

                <div class="card-price-row">
                    <div class="card-price">
                        <span class="price-lbl">Approx Price</span>
                        <span class="price-num">${formattedPrice}</span>
                    </div>
                    <div class="card-emi-badge">
                        EMI from ${formattedEmi}/mo
                    </div>
                </div>

                <button class="btn btn-primary btn-full view-details-btn" data-id="${p.id}">
                    <i class="fa-solid fa-eye"></i> View Details & EMI
                </button>
            </div>
        </div>
    `;
}

// --- Opens Product Detail Modal ---
function openDetailsModal(id) {
    const p = STATE.products.find(item => item.id === id);
    if (!p) return;

    STATE.currentDetailProductId = id;
    const brandRGB = getBrandRgb(p.brand);
    const cardAccent = p.accentColor || `rgb(${brandRGB})`;

    // Set branding
    DOM.detailsModal.style.setProperty('--card-brand-color', cardAccent);
    DOM.modalProductGlow.style.background = cardAccent;
    DOM.modalWatermark.textContent = p.brand;
    DOM.modalBrandBadge.textContent = p.brand;
    DOM.modalBrandBadge.style.color = cardAccent;
    DOM.modalCategoryBadge.textContent = getCategoryLabel(p.category);
    DOM.modalProductName.textContent = p.name;
    
    // Format Price
    const formattedPrice = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(p.price);
    DOM.modalPriceVal.textContent = formattedPrice;

    // Set Origin Details
    DOM.modalOriginBrand.textContent = p.originBrand;
    DOM.modalOriginModel.textContent = p.originModel;

    // Renders visual pane graphics or renders image
    let mockupContent = "";
    const hasGallery = p.images && (p.images.front || p.images.back || p.images.side);
    const defaultImg = hasGallery ? (p.images.front || p.images.back || p.images.side) : p.imageUrl;

    if (defaultImg) {
        mockupContent = `
            <img class="modal-product-img" src="${defaultImg}" alt="${p.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="fallback-mockup" style="display: none; width: 100%; height: 100%; justify-content: center; align-items: center;">
                ${p.category === "phone" ? `
                    <div class="css-mockup-phone" style="--card-brand-color: ${cardAccent};">
                        <div class="screen">
                            <div class="camera-lens"></div>
                            <div class="brand-logo-glow" style="--card-brand-color: ${cardAccent};">
                                <i class="${getBrandIcon(p.brand)}"></i>
                            </div>
                            <div class="screen-info">2026 Edition</div>
                        </div>
                    </div>
                ` : `
                    <div class="css-mockup-accessory" style="--card-brand-color: ${cardAccent};">
                        <i class="${getAccessoryIcon(p.name)}"></i>
                    </div>
                `}
            </div>
        `;
    } else {
        if (p.category === "phone") {
            mockupContent = `
                <div class="css-mockup-phone" style="--card-brand-color: ${cardAccent};">
                    <div class="screen">
                        <div class="camera-lens"></div>
                        <div class="brand-logo-glow" style="--card-brand-color: ${cardAccent};">
                            <i class="${getBrandIcon(p.brand)}"></i>
                        </div>
                        <div class="screen-info">2026 Edition</div>
                    </div>
                </div>
            `;
        } else {
            mockupContent = `
                <div class="css-mockup-accessory" style="--card-brand-color: ${cardAccent};">
                    <i class="${getAccessoryIcon(p.name)}"></i>
                </div>
            `;
        }
    }
    DOM.modalVisualRep.innerHTML = mockupContent;

    // Toggle gallery visibility and configure buttons
    if (hasGallery) {
        DOM.modalGallerySelector.style.display = "flex";
        const thumbs = DOM.modalGallerySelector.querySelectorAll(".gallery-thumb");
        thumbs.forEach(thumb => {
            const view = thumb.getAttribute("data-view");
            // Set active class to the button representing the displayed image
            if (view === "front" && p.images.front) {
                thumb.classList.add("active");
            } else if (view === "back" && !p.images.front && p.images.back) {
                thumb.classList.add("active");
            } else if (view === "side" && !p.images.front && !p.images.back && p.images.side) {
                thumb.classList.add("active");
            } else {
                thumb.classList.remove("active");
            }
            
            // Only show thumbnails that have valid image URLs
            if (p.images[view]) {
                thumb.style.display = "flex";
            } else {
                thumb.style.display = "none";
            }
        });
    } else {
        DOM.modalGallerySelector.style.display = "none";
    }

    // Load Tech Specs
    const spec1 = p.category === "phone" ? "Processor" : "Sound / Port";
    const specIcon1 = p.category === "phone" ? "fa-microchip" : "fa-music";
    const spec2 = p.category === "phone" ? "Camera Setup" : "Main Features";
    const specIcon2 = p.category === "phone" ? "fa-camera" : "fa-sliders";
    const spec3 = p.category === "phone" ? "Battery & Power" : "Runtime / Charging";
    const specIcon3 = p.category === "phone" ? "fa-battery-three-quarters" : "fa-plug-circle-bolt";

    const specVal1 = p.specifications.processor || p.specifications.driver || "N/A";
    const specVal2 = p.specifications.camera || p.specifications.anc || "N/A";
    const specVal3 = p.specifications.battery || p.specifications.runtime || "N/A";

    DOM.modalSpecsList.innerHTML = `
        <div class="spec-node">
            <div class="spec-node-icon"><i class="fa-solid ${specIcon1}"></i></div>
            <div class="spec-node-texts">
                <span class="spec-node-lbl">${spec1}</span>
                <span class="spec-node-val">${specVal1}</span>
            </div>
        </div>
        <div class="spec-node">
            <div class="spec-node-icon"><i class="fa-solid ${specIcon2}"></i></div>
            <div class="spec-node-texts">
                <span class="spec-node-lbl">${spec2}</span>
                <span class="spec-node-val">${specVal2}</span>
            </div>
        </div>
        <div class="spec-node">
            <div class="spec-node-icon"><i class="fa-solid ${specIcon3}"></i></div>
            <div class="spec-node-texts">
                <span class="spec-node-lbl">${spec3}</span>
                <span class="spec-node-val">${specVal3}</span>
            </div>
        </div>
        <div class="spec-node">
            <div class="spec-node-icon"><i class="fa-solid fa-building-flag"></i></div>
            <div class="spec-node-texts">
                <span class="spec-node-lbl">Company Origin</span>
                <span class="spec-node-val">${p.originBrand}</span>
            </div>
        </div>
    `;

    // Reset and compute initial EMI
    DOM.emiTenureSelect.value = "3";
    DOM.downpaymentInput.value = 0;
    DOM.downpaymentInput.max = p.price - 1000;
    recalculateModalEMI();

    // Hide side details overlay by default on open
    DOM.modalSideDetailsOverlay.classList.remove("active");

    // Show Modal
    DOM.detailsModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// --- EMI Calculation Logic ---
function recalculateModalEMI() {
    if (!STATE.currentDetailProductId) return;
    const p = STATE.products.find(item => item.id === STATE.currentDetailProductId);
    if (!p) return;

    const tenure = parseInt(DOM.emiTenureSelect.value);
    let downpayment = parseFloat(DOM.downpaymentInput.value) || 0;

    // Business rule checks
    if (downpayment < 0) downpayment = 0;
    if (downpayment >= p.price) {
        downpayment = p.price - 1000;
        DOM.downpaymentInput.value = downpayment;
    }

    const principal = p.price - downpayment;

    let monthlyEMI = 0;
    let totalPayable = 0;
    let interestCost = 0;
    let interestText = "";

    // Interest rate calculations (0% EMI for 3, 6, 9 months)
    if (tenure <= 9) {
        monthlyEMI = principal / tenure;
        totalPayable = principal;
        interestCost = 0;
        interestText = "₹0 (0% Interest EMI)";
    } else {
        // 12 months: 12% p.a. (1% per month)
        // 18 months: 13.5% p.a. (1.125% per month)
        // 24 months: 15% p.a. (1.25% per month)
        let annualRate = 12;
        if (tenure === 18) annualRate = 13.5;
        if (tenure === 24) annualRate = 15;

        const monthlyRate = (annualRate / 12) / 100;
        
        // Compound interest EMI formula
        monthlyEMI = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenure)) / (Math.pow(1 + monthlyRate, tenure) - 1);
        totalPayable = monthlyEMI * tenure;
        interestCost = totalPayable - principal;
        interestText = `${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(interestCost)} (${annualRate}% p.a.)`;
    }

    // Format output
    DOM.calcMonthlyEmi.textContent = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(Math.round(monthlyEMI));

    DOM.calcTotalPayable.textContent = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(Math.round(totalPayable + downpayment));

    DOM.calcInterestCharge.textContent = interestText;
    if (interestCost === 0) {
        DOM.calcInterestCharge.className = "res-value success-text";
    } else {
        DOM.calcInterestCharge.className = "res-value warning-text";
    }
}

// --- Admin Section Management ---

function openAdminAuthModal() {
    DOM.adminPassword.value = "";
    DOM.loginErrorMsg.style.display = "none";
    DOM.adminLoginModal.style.display = "flex";
    document.body.style.overflow = "hidden";
    DOM.adminPassword.focus();
}

function handleAdminLoginSubmit(e) {
    e.preventDefault();
    const pw = DOM.adminPassword.value;
    
    // Front-end security check (Simulator password)
    if (pw === "sudha2026") {
        STATE.isAdminLoggedIn = true;
        DOM.adminLoginModal.style.display = "none";
        openAdminDashboard();
    } else {
        DOM.loginErrorMsg.style.display = "block";
        DOM.adminPassword.select();
    }
}

function openAdminDashboard() {
    // Reset form
    cancelProductEdit();
    
    // Render product listing table
    renderAdminProductTable();

    // Show dashboard modal
    DOM.adminDashboardModal.style.display = "flex";
    document.body.style.overflow = "hidden";
}

function renderAdminProductTable() {
    DOM.adminListCount.textContent = STATE.products.length;
    DOM.adminTableBody.innerHTML = "";

    STATE.products.forEach(p => {
        const formattedPrice = new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(p.price);

        const brandRGB = getBrandRgb(p.brand);
        const cardAccent = p.accentColor || `rgb(${brandRGB})`;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${p.name}</strong></td>
            <td class="table-brand-cell" style="color: ${cardAccent}">${p.brand}</td>
            <td><span class="card-category-badge">${getCategoryLabel(p.category)}</span></td>
            <td>${formattedPrice}</td>
            <td><small>${p.originBrand} / ${p.originModel}</small></td>
            <td class="actions-cell">
                <button class="btn btn-primary btn-sm edit-btn" data-id="${p.id}" title="Edit Product">
                    <i class="fa-solid fa-pencil"></i>
                </button>
                <button class="btn btn-danger btn-sm delete-btn" data-id="${p.id}" title="Delete Product">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        DOM.adminTableBody.appendChild(tr);
    });

    // Attach CRUD action triggers
    DOM.adminTableBody.querySelectorAll(".edit-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            editProduct(id);
        });
    });

    DOM.adminTableBody.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            if (confirm("Are you sure you want to delete this product from the inventory?")) {
                deleteProduct(id);
            }
        });
    });
}

// --- Image Upload Handler Setup ---
function setupImageUploadListeners() {
    const imageInputs = document.querySelectorAll(".image-input");
    
    imageInputs.forEach(input => {
        const view = input.getAttribute("data-view");
        const uploadZone = document.getElementById(`upload-zone-${view}`);
        const preview = document.getElementById(`preview-${view}`);
        const removeBtn = preview.querySelector(".remove-image-btn");

        // Click to upload
        uploadZone.addEventListener("click", () => input.click());

        // File selected
        input.addEventListener("change", (e) => handleImageSelect(e, view));

        // Drag and drop
        uploadZone.addEventListener("dragover", (e) => {
            e.preventDefault();
            uploadZone.classList.add("drag-over");
        });

        uploadZone.addEventListener("dragleave", () => {
            uploadZone.classList.remove("drag-over");
        });

        uploadZone.addEventListener("drop", (e) => {
            e.preventDefault();
            uploadZone.classList.remove("drag-over");
            if (e.dataTransfer.files.length > 0) {
                input.files = e.dataTransfer.files;
                handleImageSelect({target: input}, view);
            }
        });

        // Remove image
        removeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            removeImagePreview(view);
        });
    });
}

// --- Handle Image Selection ---
function handleImageSelect(e, view) {
    const input = e.target;
    const file = input.files[0];
    
    if (!file) return;

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
        alert("File size must be less than 2MB");
        input.value = "";
        return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image file");
        input.value = "";
        return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onload = (event) => {
        const base64Data = event.target.result;
        displayImagePreview(view, base64Data);
        // Store in a temporary object for form submission
        window.uploadedImages = window.uploadedImages || {};
        window.uploadedImages[view] = base64Data;
    };
    reader.readAsDataURL(file);
}

// --- Display Image Preview ---
function displayImagePreview(view, imageData) {
    const uploadZone = document.getElementById(`upload-zone-${view}`);
    const preview = document.getElementById(`preview-${view}`);
    const img = preview.querySelector("img");

    img.src = imageData;
    uploadZone.style.display = "none";
    preview.style.display = "flex";
}

// --- Remove Image Preview ---
function removeImagePreview(view) {
    const input = document.getElementById(`prod-img-${view}`);
    const uploadZone = document.getElementById(`upload-zone-${view}`);
    const preview = document.getElementById(`preview-${view}`);

    input.value = "";
    uploadZone.style.display = "flex";
    preview.style.display = "none";

    // Clear from uploaded images storage
    if (window.uploadedImages) {
        delete window.uploadedImages[view];
    }
}

function handleCrudFormSubmit(e) {
    e.preventDefault();

    const id = DOM.editProductId.value;
    const category = DOM.prodCategory.value;
    const brand = DOM.prodBrand.value;
    const name = DOM.prodName.value.trim();
    const originBrand = DOM.prodOriginBrand.value.trim();
    const originModel = DOM.prodOriginModel.value.trim();
    const price = parseFloat(DOM.prodPrice.value);
    const accentColor = DOM.prodAccentColor.value;
    
    // Use uploaded images (base64) if available, otherwise use URL inputs
    const images = {
        front: (window.uploadedImages && window.uploadedImages.front) || DOM.prodImgFrontUrl.value.trim() || "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
        back: (window.uploadedImages && window.uploadedImages.back) || DOM.prodImgBackUrl.value.trim() || "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
        side: (window.uploadedImages && window.uploadedImages.side) || DOM.prodImgSideUrl.value.trim() || "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80"
    };

    // Gather specs based on active category
    let specs = {};
    if (category === "phone") {
        specs = {
            processor: DOM.specProcessor.value.trim() || "Multi-Core Dynamic Processor",
            camera: DOM.specCamera.value.trim() || "Ultra High-Res Camera",
            battery: DOM.specBattery.value.trim() || "Standard Long-life battery"
        };
    } else {
        specs = {
            processor: DOM.specAccDriver.value.trim() || "Type-C sound charging system",
            camera: DOM.specAccAnc.value.trim() || "Standard accessories features",
            battery: DOM.specAccBattery.value.trim() || "Reliable playback backup"
        };
    }

    if (id) {
        // Edit existing product
        const idx = STATE.products.findIndex(p => p.id === id);
        if (idx !== -1) {
            STATE.products[idx] = {
                id,
                name,
                brand,
                category,
                price,
                originBrand,
                originModel,
                accentColor,
                images,
                specifications: specs
            };
        }
    } else {
        // Add new product
        const newId = `${brand.toLowerCase()}-${name.toLowerCase().replace(/[^a-z0-9]/g, "")}-${Date.now()}`;
        STATE.products.unshift({
            id: newId,
            name,
            brand,
            category,
            price,
            originBrand,
            originModel,
            accentColor,
            images,
            specifications: specs
        });
    }

    // Save state
    saveStateToLocalStorage();
    
    // Reset view
    cancelProductEdit();
    renderAdminProductTable();
    renderCatalog();
}

function editProduct(id) {
    const p = STATE.products.find(item => item.id === id);
    if (!p) return;

    // Set UI form state to Edit Mode
    DOM.formActionTitle.innerHTML = `<i class="fa-solid fa-pencil"></i> Edit Product: ${p.name}`;
    DOM.editProductId.value = p.id;
    DOM.prodCategory.value = p.category;
    DOM.prodBrand.value = p.brand;
    DOM.prodName.value = p.name;
    DOM.prodOriginBrand.value = p.originBrand;
    DOM.prodOriginModel.value = p.originModel;
    DOM.prodPrice.value = p.price;
    DOM.prodAccentColor.value = p.accentColor || "#3b82f6";
    
    // Set URL fallback inputs
    DOM.prodImgFrontUrl.value = (p.images && p.images.front) || p.imageUrl || "";
    DOM.prodImgBackUrl.value = (p.images && p.images.back) || "";
    DOM.prodImgSideUrl.value = (p.images && p.images.side) || "";
    
    // Clear file inputs and previews
    DOM.prodImgFront.value = "";
    DOM.prodImgBack.value = "";
    DOM.prodImgSide.value = "";
    
    // Hide all previews and show upload zones
    ["front", "back", "side"].forEach(view => {
        document.getElementById(`upload-zone-${view}`).style.display = "flex";
        document.getElementById(`preview-${view}`).style.display = "none";
    });
    
    // Clear uploaded images storage
    window.uploadedImages = {};

    // Trigger category change visual alignment manually
    const event = new Event("change");
    DOM.prodCategory.dispatchEvent(event);

    // Populate spec inputs
    if (p.category === "phone") {
        DOM.specProcessor.value = p.specifications.processor || "";
        DOM.specCamera.value = p.specifications.camera || "";
        DOM.specBattery.value = p.specifications.battery || "";
    } else {
        DOM.specAccDriver.value = p.specifications.processor || "";
        DOM.specAccAnc.value = p.specifications.camera || "";
        DOM.specAccBattery.value = p.specifications.battery || "";
    }

    // Show cancel button, alter submit button text
    DOM.cancelEditBtn.style.display = "block";
    DOM.submitCrudBtn.textContent = "Update Product Info";
    
    // Scroll form into focus on smaller screens
    DOM.productCrudForm.scrollIntoView({ behavior: "smooth" });
}

function deleteProduct(id) {
    STATE.products = STATE.products.filter(p => p.id !== id);
    saveStateToLocalStorage();
    renderAdminProductTable();
    renderCatalog();
}

function cancelProductEdit() {
    DOM.formActionTitle.innerHTML = `<i class="fa-solid fa-plus"></i> Add New Product`;
    DOM.editProductId.value = "";
    DOM.productCrudForm.reset();
    
    // Reset image uploads
    DOM.prodImgFront.value = "";
    DOM.prodImgBack.value = "";
    DOM.prodImgSide.value = "";
    
    // Show upload zones and hide previews
    ["front", "back", "side"].forEach(view => {
        document.getElementById(`upload-zone-${view}`).style.display = "flex";
        document.getElementById(`preview-${view}`).style.display = "none";
    });
    
    // Clear uploaded images storage
    window.uploadedImages = {};
    
    // Trigger reset category visuals
    DOM.prodCategory.value = "phone";
    const event = new Event("change");
    DOM.prodCategory.dispatchEvent(event);

    DOM.cancelEditBtn.style.display = "none";
    DOM.submitCrudBtn.textContent = "Save Product";
}

function resetDatabaseToDefaults() {
    if (confirm("This will overwrite all additions/deletions and reset the storefront catalog to the default 2026 seed list. Continue?")) {
        STATE.products = [...SEED_PRODUCTS];
        saveStateToLocalStorage();
        cancelProductEdit();
        renderAdminProductTable();
        renderCatalog();
    }
}

function resetDatabaseToDefaultsEmpty() {
    // Hidden shortcut for testing reset catalog
    STATE.products = [...SEED_PRODUCTS];
    saveStateToLocalStorage();
    renderCatalog();
}

// --- Storage Helper ---
function saveStateToLocalStorage() {
    localStorage.setItem("sudha_mobiles_products_2026", JSON.stringify(STATE.products));
}


// ==========================================================================
// --- UTILITY/HELPER FUNCTIONS ---
// ==========================================================================

function truncateText(text, maxChars) {
    if (!text) return "";
    return text.length > maxChars ? text.slice(0, maxChars - 3) + "..." : text;
}

function getBrandIcon(brand) {
    switch (brand.toLowerCase()) {
        case "apple": return "fa-brands fa-apple";
        case "samsung": return "fa-solid fa-atom"; // stylized representative logo icon
        case "xiaomi": return "fa-solid fa-bolt";
        case "vivo": return "fa-solid fa-v";
        case "oppo": return "fa-solid fa-circle-notch";
        default: return "fa-solid fa-mobile-screen";
    }
}

function getAccessoryIcon(name) {
    const lowName = name.toLowerCase();
    if (lowName.includes("airpods") || lowName.includes("buds") || lowName.includes("earbuds") || lowName.includes("tws")) {
        return "fa-solid fa-headphones-simple";
    }
    if (lowName.includes("neckband")) {
        return "fa-solid fa-rotate";
    }
    if (lowName.includes("headset") || lowName.includes("headphones")) {
        return "fa-solid fa-headphones";
    }
    if (lowName.includes("charger") || lowName.includes("adapter") || lowName.includes("power")) {
        return "fa-solid fa-plug-circle-bolt";
    }
    return "fa-solid fa-bluetooth";
}

function getBrandRgb(brand) {
    switch (brand.toLowerCase()) {
        case "apple": return "245, 245, 247";
        case "samsung": return "59, 130, 246";
        case "xiaomi": return "255, 103, 0";
        case "vivo": return "0, 229, 255";
        case "oppo": return "0, 176, 255";
        default: return "99, 102, 241"; // Default Indigo
    }
}

function getCategoryLabel(category) {
    switch (category) {
        case "phone": return "Original Mobile";
        case "airpods": return "AirPods & Earbuds";
        case "headset": return "Headset & Neckband";
        case "charger": return "Charger & Adapter";
        default: return "Accessory";
    }
}

// Start application
window.addEventListener("DOMContentLoaded", init);
