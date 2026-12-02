import placeholder0 from "/src/assets/Shopcart/placeholder0.png";
import menParkaFront from "../assets/products/men/men_parka_front.png";
import menParkaBack from "../assets/products/men/men_parka_back.png";
import menParkaSide from "../assets/products/men/men_parka_side.png";
import menParkaDetail from "../assets/products/men/men_parka_detail.png";
import menCargoFront from "../assets/products/men/men_cargo_front.png";
import menCargoBack from "../assets/products/men/men_cargo_back.png";
import menCargoSide from "../assets/products/men/men_cargo_side.png";
import menCargoDetail from "../assets/products/men/men_cargo_detail.png";
import shoeStrataFront from "../assets/products/footwear/shoe_strata_front.png";
import shoeStrataBack from "../assets/products/footwear/shoe_strata_back.png";
import shoeStrataSide from "../assets/products/footwear/shoe_strata_side.png";
import shoeStrataDetail from "../assets/products/footwear/shoe_strata_detail.png";
import menTeeFront from "../assets/products/men/men_tee_front.png";
import menTeeBack from "../assets/products/men/men_tee_back.png";
import menTeeSide from "../assets/products/men/men_tee_side.png";
import menTeeDetail from "../assets/products/men/men_tee_detail.png";
import womenJacketFront from "../assets/products/woman/women_jacket_front.png";
import womenJacketBack from "../assets/products/woman/women_jacket_back.png";
import womenJacketSide from "../assets/products/woman/women_jacket_side.png";
import womenJacketDetail from "../assets/products/woman/women_jacket_detail.png";
import womenPantsFront from "../assets/products/woman/women_pants_front.png";
import womenPantsBack from "../assets/products/woman/women_pants_back.png";
import womenPantsSide from "../assets/products/woman/women_pants_side.png";
import womenPantsDetail from "../assets/products/woman/women_pants_detail.png";
import womenTeeFront from "../assets/products/woman/women_tee_front.png";
import womenTeeBack from "../assets/products/woman/women_tee_back.png";
import womenTeeSide from "../assets/products/woman/women_tee_side.png";
import womenTeeDetail from "../assets/products/woman/women_tee_detail.png";
import accSlingFront from "../assets/products/accessories/acc_sling_front.png";
import accSlingBack from "../assets/products/accessories/acc_sling_back.png";
import accSlingSide from "../assets/products/accessories/acc_sling_side.png";
import accSlingDetail from "../assets/products/accessories/acc_sling_detail.png";
import accCrossbodyFront from "../assets/products/accessories/acc_crossbody_front.png";
import accCrossbodyBack from "../assets/products/accessories/acc_crossbody_back.png";
import accCrossbodySide from "../assets/products/accessories/acc_crossbody_side.png";
import accCrossbodyDetail from "../assets/products/accessories/acc_crossbody_detail.png";
import shoeApexFront from "../assets/products/footwear/shoe_apex_front.png";
import shoeApexBack from "../assets/products/footwear/shoe_apex_back.png";
import shoeApexSide from "../assets/products/footwear/shoe_apex_side.png";
import shoeApexDetail from "../assets/products/footwear/shoe_apex_detail.png";
import shoeTerraFront from "../assets/products/footwear/shoe_terra_front.png";
import shoeTerraBack from "../assets/products/footwear/shoe_terra_back.png";
import shoeTerraSide from "../assets/products/footwear/shoe_terra_side.png";
import shoeTerraDetail from "../assets/products/footwear/shoe_terra_detail.png";
// --------------------------------------------------
// PRODUCT CATALOG
// Single source of truth for the entire application
// --------------------------------------------------

function createProduct(data) {
    return {
        currency: "USD",
        minQuantity: 1,
        maxQuantity: 10,
        addToCartLabel: "ADD TO CART",

        sizeGuideLabel: "SIZE GUIDE",
        sizeLabel: "SELECT SIZE",

        colors: [
            {
                id: 1,
                name: "ONYX",
                description: "BLACK",
                className: "bg-black",
            },
        ],

        sizes: [
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
            { name: "XL", available: true },
        ],

        gallery: [
            { id: 1, image: placeholder0, label: "FRONT VIEW" },
            { id: 2, image: placeholder0, label: "DETAIL VIEW" },
            { id: 3, image: placeholder0, label: "SIDE VIEW" },
            { id: 4, image: placeholder0, label: "BACK VIEW" },
        ],

        galleryInfo: {
            materialLabel: "TECHNICAL MATERIAL",
            specification: "ENGINEERED PERFORMANCE",
            serialNumber: "URB-0000",
        },

        perks: [
            {
                id: 1,
                title: "GLOBAL EXPRESS",
                text: "Worldwide shipping",
            },
            {
                id: 2,
                title: "EASY RETURNS",
                text: "30-day return policy",
            },
            {
                id: 3,
                title: "CONSCIOUS DESIGN",
                text: "Responsible production",
            },
        ],

        stats: [
            {
                label: "MATERIAL",
                value: "TECHNICAL",
                note: "Engineered performance fabric",
            },
            {
                label: "CONSTRUCTION",
                value: "PREMIUM",
                note: "Built for everyday use",
            },
        ],

        features: [
            "Functional design for everyday use",
            "Durable construction",
            "Premium materials",
            "Designed for modern urban environments",
        ],

        layers: [
            "01. PREMIUM EXTERIOR MATERIAL",
            "02. TECHNICAL CONSTRUCTION",
            "03. COMFORT ENGINEERED INTERIOR",
        ],

        blueprint: {
            title: "PRODUCT CONSTRUCTION // URBANOVA",
            fabricWeight: "PREMIUM",
            footer: "ENGINEERED FOR EVERYDAY MOVEMENT",
        },

        careInstructions: {
            care: "FOLLOW GARMENT CARE LABEL",
            made: "DESIGNED FOR EVERYDAY USE",
        },

        measurements: [
            {
                size: "S",
                chest: "—",
                shoulder: "—",
                length: "—",
                sleeve: "—",
            },
            {
                size: "M",
                chest: "—",
                shoulder: "—",
                length: "—",
                sleeve: "—",
            },
            {
                size: "L",
                chest: "—",
                shoulder: "—",
                length: "—",
                sleeve: "—",
            },
            {
                size: "XL",
                chest: "—",
                shoulder: "—",
                length: "—",
                sleeve: "—",
            },
        ],

        fitLabel: "REGULAR FIT",
        fitDescription: "Designed for everyday comfort.",

        ...data,
    };
}

export const products = [

    // ==================================================
    // MEN
    // ==================================================

    createProduct({
        id: 1,
        title: "VEKTOR ASYMMETRIC MODULAR SHELL PARKA",
        collectionTag: "TECHNICAL SERIES",
        size: "M",
        color: "ONYX",
        badge: "TECHNICAL SHELL",
        badgeStyle: "bg-slate-900 text-white",
        rating: "4.9 (480 REVIEWS)", // sample
        spec: "DWR RIPSTOP NYLON",
        text: "Engineered for volatile atmospheric transitions, the Vektor Asymmetric Parka combines technical protection, modular utility, and modern urban design.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: menParkaFront,
        image: menParkaFront,
        type: "men",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: menParkaFront, label: "FRONT VIEW" },
            { id: 2, image: menParkaBack, label: "BACK VIEW" },
            { id: 3, image: menParkaSide, label: "SIDE VIEW" },
            { id: 4, image: menParkaDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "TECHNICAL SERIES",
        lotNumber: "VN-9942",

        name: "VEKTOR ASYMMETRIC MODULAR SHELL PARKA",
        price: 380,

        category: "Men",
        categoryLabel: "MEN // OUTERWEAR",
        tag: "TECHNICAL SHELL",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            {
                id: 1,
                name: "ONYX",
                description: "BLACK",
                className: "bg-black",
            },
            {
                id: 2,
                name: "GHOST",
                description: "BONE",
                className: "bg-[#e5e0d5]",
            },
            {
                id: 3,
                name: "FOREST",
                description: "GREEN",
                className: "bg-[#34483b]",
            },
        ],

        sizes: [
            { name: "XS", available: true },
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
            { name: "XL", available: true },
            { name: "XXL", available: false },
        ],

        description:
            "Engineered for volatile atmospheric transitions, the Vektor Asymmetric Parka combines technical protection, modular utility, and modern urban design.",

        stats: [
            {
                label: "WATERPROOF RATING",
                value: "20,000 mm",
                note: "Designed for demanding wet conditions",
            },
            {
                label: "BREATHABILITY",
                value: "20,000",
                note: "Technical moisture management",
            },
        ],

        features: [
            "Full perimeter heat-welded interior seams",
            "Water-resistant zipper construction",
            "Six-pocket modular layout",
            "Reflective details for low-light visibility",
        ],

        layers: [
            "01. DWR RIPSTOP NYLON EXTERIOR",
            "02. MICRO-POROUS WATERPROOF MEMBRANE",
            "03. LIGHTWEIGHT COMFORT LINING",
        ],

        blueprint: {
            title: "CROSS-SECTION SCHEMATIC // T-99",
            fabricWeight: "165 GSM",
            footer: "ZERO COMPROMISE WEATHER ARMOR",
        },

        careInstructions: {
            care: "MACHINE WASH COLD / HANG DRY",
            made: "ENGINEERED IN JAPAN",
        },

        measurements: [
            { size: "XS", chest: "102 cm", shoulder: "44 cm", length: "66 cm", sleeve: "60 cm" },
            { size: "S", chest: "108 cm", shoulder: "46 cm", length: "68 cm", sleeve: "62 cm" },
            { size: "M", chest: "114 cm", shoulder: "48 cm", length: "70 cm", sleeve: "64 cm" },
            { size: "L", chest: "120 cm", shoulder: "50 cm", length: "72 cm", sleeve: "66 cm" },
            { size: "XL", chest: "126 cm", shoulder: "52 cm", length: "74 cm", sleeve: "68 cm" },
            { size: "XXL", chest: "132 cm", shoulder: "54 cm", length: "76 cm", sleeve: "70 cm" },
        ],

        fitLabel: "OVERSIZED FIT",
        fitDescription: "Relaxed modular silhouette designed for layering.",
    }),

    createProduct({
        id: 2,
        title: "AERO MODULAR CARGO TROUSER",
        collectionTag: "UTILITY SERIES",
        size: "M",
        color: "ONYX",
        badge: "IN STOCK",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "220 GSM RIPSTOP",
        text: "A modular cargo trouser designed for movement, utility, and a clean technical silhouette.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: menCargoFront,
        image: menCargoFront,
        type: "men",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: menCargoFront, label: "FRONT VIEW" },
            { id: 2, image: menCargoBack, label: "BACK VIEW" },
            { id: 3, image: menCargoSide, label: "SIDE VIEW" },
            { id: 4, image: menCargoDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "UTILITY SERIES",
        lotNumber: "AC-2201",

        name: "AERO MODULAR CARGO TROUSER",
        price: 220,

        category: "Men",
        categoryLabel: "MEN // BOTTOMS",
        tag: "IN STOCK",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "STONE", description: "GREY", className: "bg-[#8b8b85]" },
            { id: 3, name: "OLIVE", description: "GREEN", className: "bg-[#596044]" },
        ],

        sizes: [
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
            { name: "XL", available: true },
        ],

        description:
            "A modular cargo trouser designed for movement, utility, and a clean technical silhouette.",

        stats: [
            { label: "FABRIC", value: "RIPSTOP", note: "Durable lightweight construction" },
            { label: "STORAGE", value: "6 POCKETS", note: "Functional modular storage" },
        ],

        features: [
            "Multi-pocket cargo construction",
            "Adjustable waist system",
            "Reinforced knee panels",
            "Adjustable leg opening",
        ],

        layers: [
            "01. LIGHTWEIGHT RIPSTOP SHELL",
            "02. REINFORCED UTILITY PANELS",
            "03. BREATHABLE INTERIOR",
        ],

        blueprint: {
            title: "CARGO CONSTRUCTION // A-02",
            fabricWeight: "220 GSM",
            footer: "UTILITY WITHOUT COMPROMISE",
        },

        measurements: [
            { size: "S", chest: "76 cm", shoulder: "—", length: "100 cm", sleeve: "—" },
            { size: "M", chest: "82 cm", shoulder: "—", length: "102 cm", sleeve: "—" },
            { size: "L", chest: "88 cm", shoulder: "—", length: "104 cm", sleeve: "—" },
            { size: "XL", chest: "94 cm", shoulder: "—", length: "106 cm", sleeve: "—" },
        ],

        fitLabel: "RELAXED FIT",
        fitDescription: "Relaxed leg with adjustable ankle construction.",
    }),

    createProduct({
        id: 4,
        title: "ECHO DISTORTION HEAVY TEE",
        collectionTag: "CORE SERIES",
        size: "M",
        color: "ONYX",
        badge: "ORGANIC COTTON",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "300 GSM COTTON",
        text: "A heavyweight cotton tee with a relaxed silhouette and understated graphic identity.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: menTeeFront,
        image: menTeeFront,
        type: "men",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: menTeeFront, label: "FRONT VIEW" },
            { id: 2, image: menTeeBack, label: "BACK VIEW" },
            { id: 3, image: menTeeSide, label: "SIDE VIEW" },
            { id: 4, image: menTeeDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "CORE SERIES",
        lotNumber: "EC-3004",

        name: "ECHO DISTORTION HEAVY TEE",
        price: 95,

        category: "Men",
        categoryLabel: "MEN // TOPS",
        tag: "ORGANIC COTTON",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "BONE", description: "WHITE", className: "bg-[#e8e2d8]" },
            { id: 3, name: "ASH", description: "GREY", className: "bg-[#888888]" },
        ],

        sizes: [
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
            { name: "XL", available: true },
        ],

        description:
            "A heavyweight cotton tee with a relaxed silhouette and understated graphic identity.",

        stats: [
            { label: "FABRIC WEIGHT", value: "300 GSM", note: "Heavyweight cotton jersey" },
            { label: "MATERIAL", value: "100% COTTON", note: "Soft durable fabric" },
        ],

        features: [
            "Heavyweight cotton construction",
            "Relaxed shoulder silhouette",
            "Ribbed neckline",
            "Durable reinforced stitching",
        ],

        layers: [
            "01. HEAVYWEIGHT COTTON JERSEY",
            "02. REINFORCED SEAM CONSTRUCTION",
            "03. RIBBED COTTON NECKLINE",
        ],

        blueprint: {
            title: "GARMENT SPECIFICATION // E-04",
            fabricWeight: "300 GSM",
            footer: "HEAVYWEIGHT DAILY UNIFORM",
        },

        measurements: [
            { size: "S", chest: "104 cm", shoulder: "48 cm", length: "68 cm", sleeve: "22 cm" },
            { size: "M", chest: "110 cm", shoulder: "50 cm", length: "71 cm", sleeve: "23 cm" },
            { size: "L", chest: "116 cm", shoulder: "52 cm", length: "74 cm", sleeve: "24 cm" },
            { size: "XL", chest: "122 cm", shoulder: "54 cm", length: "77 cm", sleeve: "25 cm" },
        ],

        fitLabel: "OVERSIZED FIT",
        fitDescription: "Relaxed body and dropped shoulders.",
    }),

    // ==================================================
    // FOOTWEAR
    // ==================================================

    createProduct({
        id: 3,
        title: "STRATA HYPER-TRACTION SHOE",
        collectionTag: "FOOTWEAR LAB",
        size: "42",
        color: "ONYX",
        badge: "LIMITED DROP",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "HIGH-TRACTION RUBBER",
        text: "A technical footwear silhouette engineered with a high-traction outsole and supportive construction.",
        stock: "LOW STOCK // LIMITED DROP", // sample
        img: shoeStrataFront,
        image: shoeStrataFront,
        type: "shoes",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: shoeStrataFront, label: "FRONT VIEW" },
            { id: 2, image: shoeStrataBack, label: "BACK VIEW" },
            { id: 3, image: shoeStrataSide, label: "SIDE VIEW" },
            { id: 4, image: shoeStrataDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "FOOTWEAR LAB",
        lotNumber: "ST-3003",

        name: "STRATA HYPER-TRACTION SHOE",
        price: 295,

        category: "Footwear",
        categoryLabel: "FOOTWEAR // LAB",
        tag: "LIMITED DROP",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "BONE", description: "WHITE", className: "bg-[#e8e2d8]" },
            { id: 3, name: "ASH", description: "GREY", className: "bg-[#888888]" },
        ],

        sizes: [
            { name: "40", available: true },
            { name: "41", available: true },
            { name: "42", available: true },
            { name: "43", available: true },
            { name: "44", available: true },
            { name: "45", available: true },
        ],

        description:
            "A technical footwear silhouette engineered with a high-traction outsole and supportive construction.",

        stats: [
            { label: "OUTSOLE", value: "HIGH TRACTION", note: "Grip-focused tread design" },
            { label: "UPPER", value: "TECHNICAL", note: "Supportive engineered materials" },
        ],

        features: [
            "High-traction outsole",
            "Supportive engineered upper",
            "Cushioned footbed",
            "Durable reinforced toe construction",
        ],

        layers: [
            "01. TECHNICAL UPPER",
            "02. CUSHIONED SUPPORT SYSTEM",
            "03. HIGH-TRACTION RUBBER OUTSOLE",
        ],

        blueprint: {
            title: "FOOTWEAR ENGINEERING // S-03",
            fabricWeight: "PERFORMANCE",
            footer: "ENGINEERED FOR EVERY TERRAIN",
        },

        measurements: [
            { size: "40", chest: "—", shoulder: "—", length: "25 cm", sleeve: "—" },
            { size: "41", chest: "—", shoulder: "—", length: "25.5 cm", sleeve: "—" },
            { size: "42", chest: "—", shoulder: "—", length: "26 cm", sleeve: "—" },
            { size: "43", chest: "—", shoulder: "—", length: "27 cm", sleeve: "—" },
            { size: "44", chest: "—", shoulder: "—", length: "27.5 cm", sleeve: "—" },
            { size: "45", chest: "—", shoulder: "—", length: "28 cm", sleeve: "—" },
        ],

        fitLabel: "TRUE TO SIZE",
        fitDescription: "Choose your regular footwear size.",
    }),

    createProduct({
        id: 8,
        title: "APEX RUNNER SNEAKER",
        collectionTag: "RUNNING LAB",
        size: "42",
        color: "WHITE",
        badge: "NEW ARRIVAL",
        badgeStyle: "bg-slate-900 text-white",
        rating: "4.8 (190 REVIEWS)", // sample
        spec: "BREATHABLE MESH",
        text: "A lightweight everyday runner combining breathable construction and responsive cushioning.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: shoeApexFront,
        image: shoeApexFront,
        type: "shoes",
        isNew: true,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: shoeApexFront, label: "FRONT VIEW" },
            { id: 2, image: shoeApexBack, label: "BACK VIEW" },
            { id: 3, image: shoeApexSide, label: "SIDE VIEW" },
            { id: 4, image: shoeApexDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "RUNNING LAB",
        lotNumber: "AR-8008",

        name: "APEX RUNNER SNEAKER",
        price: 185,

        category: "Footwear",
        categoryLabel: "FOOTWEAR // PERFORMANCE",
        tag: "NEW ARRIVAL",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "WHITE", description: "BONE", className: "bg-[#e8e2d8]" },
            { id: 2, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 3, name: "VOLT", description: "GREEN", className: "bg-[#a6ce39]" },
        ],

        sizes: [
            { name: "40", available: true },
            { name: "41", available: true },
            { name: "42", available: true },
            { name: "43", available: true },
            { name: "44", available: true },
            { name: "45", available: true },
        ],

        description:
            "A lightweight everyday runner combining breathable construction and responsive cushioning.",

        stats: [
            { label: "WEIGHT", value: "LIGHTWEIGHT", note: "Designed for daily movement" },
            { label: "CUSHIONING", value: "RESPONSIVE", note: "Comfort-focused midsole" },
        ],

        features: [
            "Breathable mesh upper",
            "Responsive cushioning",
            "Lightweight outsole",
            "Reinforced heel support",
        ],

        layers: [
            "01. BREATHABLE MESH UPPER",
            "02. RESPONSIVE CUSHION MIDSOLE",
            "03. LIGHTWEIGHT RUBBER OUTSOLE",
        ],

        blueprint: {
            title: "RUNNING SYSTEM // A-08",
            fabricWeight: "LIGHTWEIGHT",
            footer: "DAILY MOVEMENT. MAXIMUM COMFORT.",
        },

        measurements: [
            { size: "40", chest: "—", shoulder: "—", length: "25 cm", sleeve: "—" },
            { size: "41", chest: "—", shoulder: "—", length: "25.5 cm", sleeve: "—" },
            { size: "42", chest: "—", shoulder: "—", length: "26 cm", sleeve: "—" },
            { size: "43", chest: "—", shoulder: "—", length: "27 cm", sleeve: "—" },
            { size: "44", chest: "—", shoulder: "—", length: "27.5 cm", sleeve: "—" },
            { size: "45", chest: "—", shoulder: "—", length: "28 cm", sleeve: "—" },
        ],

        fitLabel: "TRUE TO SIZE",
        fitDescription: "Lightweight running-inspired everyday fit.",
    }),

    createProduct({
        id: 9,
        title: "TERRA ALL-TERRAIN BOOT",
        collectionTag: "OUTDOOR SERIES",
        size: "42",
        color: "ONYX",
        badge: "WATER RESISTANT",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "TERRAIN-GRIP OUTSOLE",
        text: "An all-terrain boot with durable construction, supportive ankle coverage, and a rugged outsole.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: shoeTerraFront,
        image: shoeTerraFront,
        type: "shoes",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: shoeTerraFront, label: "FRONT VIEW" },
            { id: 2, image: shoeTerraBack, label: "BACK VIEW" },
            { id: 3, image: shoeTerraSide, label: "SIDE VIEW" },
            { id: 4, image: shoeTerraDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "OUTDOOR SERIES",
        lotNumber: "TB-9009",

        name: "TERRA ALL-TERRAIN BOOT",
        price: 260,

        category: "Footwear",
        categoryLabel: "FOOTWEAR // OUTDOOR",
        tag: "WATER RESISTANT",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "EARTH", description: "BROWN", className: "bg-[#70533d]" },
            { id: 3, name: "SAND", description: "BEIGE", className: "bg-[#c4b49b]" },
        ],

        sizes: [
            { name: "40", available: true },
            { name: "41", available: true },
            { name: "42", available: true },
            { name: "43", available: true },
            { name: "44", available: true },
            { name: "45", available: true },
        ],

        description:
            "An all-terrain boot with durable construction, supportive ankle coverage, and a rugged outsole.",

        stats: [
            { label: "OUTSOLE", value: "TERRAIN GRIP", note: "Designed for uneven surfaces" },
            { label: "UPPER", value: "REINFORCED", note: "Durable outdoor construction" },
        ],

        features: [
            "Reinforced toe and heel",
            "Supportive ankle construction",
            "Rugged traction outsole",
            "Protective upper material",
        ],

        layers: [
            "01. DURABLE OUTDOOR UPPER",
            "02. SUPPORTIVE ANKLE STRUCTURE",
            "03. TERRAIN-GRIP OUTSOLE",
        ],

        blueprint: {
            title: "ALL-TERRAIN SYSTEM // T-09",
            fabricWeight: "DURABLE",
            footer: "READY FOR THE UNPREDICTABLE",
        },

        measurements: [
            { size: "40", chest: "—", shoulder: "—", length: "25 cm", sleeve: "—" },
            { size: "41", chest: "—", shoulder: "—", length: "25.5 cm", sleeve: "—" },
            { size: "42", chest: "—", shoulder: "—", length: "26 cm", sleeve: "—" },
            { size: "43", chest: "—", shoulder: "—", length: "27 cm", sleeve: "—" },
            { size: "44", chest: "—", shoulder: "—", length: "27.5 cm", sleeve: "—" },
            { size: "45", chest: "—", shoulder: "—", length: "28 cm", sleeve: "—" },
        ],

        fitLabel: "TRUE TO SIZE",
        fitDescription: "Supportive fit designed for outdoor use.",
    }),

    // ==================================================
    // ACCESSORIES
    // ==================================================

    createProduct({
        id: 5,
        title: "VECTOR MODULAR HOLSTER SLING",
        collectionTag: "CARRY SYSTEM",
        size: "OS",
        color: "ONYX",
        badge: "FIDLOCK® SPEC",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "MODULAR TECHNICAL SHELL",
        text: "A modular sling designed for everyday carry with compact storage and adjustable attachment systems.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: accSlingFront,
        image: accSlingFront,
        type: "accessories",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: accSlingFront, label: "FRONT VIEW" },
            { id: 2, image: accSlingBack, label: "BACK VIEW" },
            { id: 3, image: accSlingSide, label: "SIDE VIEW" },
            { id: 4, image: accSlingDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "CARRY SYSTEM",
        lotNumber: "VS-5005",

        name: "VECTOR MODULAR HOLSTER SLING",
        price: 140,

        category: "Accessories",
        categoryLabel: "ACCESSORIES // GEAR",
        tag: "FIDLOCK® SPEC",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "OLIVE", description: "GREEN", className: "bg-[#596044]" },
            { id: 3, name: "SAND", description: "BEIGE", className: "bg-[#c4b49b]" },
        ],

        sizes: [
            { name: "OS", available: true },
        ],

        description:
            "A modular sling designed for everyday carry with compact storage and adjustable attachment systems.",

        stats: [
            { label: "CAPACITY", value: "MODULAR", note: "Flexible everyday storage" },
            { label: "CLOSURE", value: "MAGNETIC", note: "Quick-access closure system" },
        ],

        features: [
            "Adjustable shoulder strap",
            "Modular attachment points",
            "Quick-access storage",
            "Durable water-resistant exterior",
        ],

        layers: [
            "01. DURABLE TECHNICAL SHELL",
            "02. MODULAR STORAGE COMPARTMENTS",
            "03. REINFORCED STRAP SYSTEM",
        ],

        blueprint: {
            title: "CARRY SYSTEM // V-05",
            fabricWeight: "UTILITY",
            footer: "CARRY YOUR EVERYDAY ESSENTIALS",
        },

        measurements: [
            { size: "OS", chest: "—", shoulder: "—", length: "—", sleeve: "—" },
        ],

        fitLabel: "ONE SIZE",
        fitDescription: "Adjustable strap designed for versatile carry.",
    }),

    createProduct({
        id: 10,
        title: "TACTICAL CROSSBODY BAG",
        collectionTag: "CARRY SERIES",
        size: "OS",
        color: "ONYX",
        badge: "NEW ARRIVAL",
        badgeStyle: "bg-slate-900 text-white",
        rating: "5.0 (310 REVIEWS)", // sample
        spec: "TECHNICAL NYLON",
        text: "A compact crossbody bag with organized compartments and an adjustable strap for daily essentials.",
        stock: "LOW STOCK // 14 LEFT", // sample
        img: accCrossbodyFront,
        image: accCrossbodyFront,
        type: "accessories",
        isNew: true,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: accCrossbodyFront, label: "FRONT VIEW" },
            { id: 2, image: accCrossbodyBack, label: "BACK VIEW" },
            { id: 3, image: accCrossbodySide, label: "SIDE VIEW" },
            { id: 4, image: accCrossbodyDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "CARRY SERIES",
        lotNumber: "CB-1010",

        name: "TACTICAL CROSSBODY BAG",
        price: 110,

        category: "Accessories",
        categoryLabel: "ACCESSORIES // CARRY",
        tag: "NEW ARRIVAL",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "STONE", description: "GREY", className: "bg-[#8b8b85]" },
            { id: 3, name: "OLIVE", description: "GREEN", className: "bg-[#596044]" },
        ],

        sizes: [
            { name: "OS", available: true },
        ],

        description:
            "A compact crossbody bag with organized compartments and an adjustable strap for daily essentials.",

        stats: [
            { label: "CAPACITY", value: "COMPACT", note: "Everyday essentials" },
            { label: "STORAGE", value: "3 ZONES", note: "Organized compartments" },
        ],

        features: [
            "Adjustable crossbody strap",
            "Three storage compartments",
            "Secure zip closure",
            "Lightweight durable shell",
        ],

        layers: [
            "01. TECHNICAL NYLON SHELL",
            "02. ORGANIZED STORAGE COMPARTMENTS",
            "03. ADJUSTABLE STRAP SYSTEM",
        ],

        blueprint: {
            title: "CROSSBODY SYSTEM // C-10",
            fabricWeight: "LIGHTWEIGHT",
            footer: "EVERYDAY CARRY. ORGANIZED.",
        },

        measurements: [
            { size: "OS", chest: "—", shoulder: "—", length: "—", sleeve: "—" },
        ],

        fitLabel: "ONE SIZE",
        fitDescription: "Adjustable strap for crossbody or shoulder carry.",
    }),

    // ==================================================
    // WOMEN
    // ==================================================

    createProduct({
        id: 12,
        title: "AURA CROPPED TECH JACKET",
        collectionTag: "WOMEN'S TECH SERIES",
        size: "M",
        color: "ONYX",
        badge: "NEW ARRIVAL",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "LIGHTWEIGHT TECH SHELL",
        text: "A cropped technical jacket combining a clean silhouette, adjustable details, and lightweight protection.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: womenJacketFront,
        image: womenJacketFront,
        type: "women",
        isNew: true,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: womenJacketFront, label: "FRONT VIEW" },
            { id: 2, image: womenJacketBack, label: "BACK VIEW" },
            { id: 3, image: womenJacketSide, label: "SIDE VIEW" },
            { id: 4, image: womenJacketDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "WOMEN'S TECH SERIES",
        lotNumber: "AU-1212",

        name: "AURA CROPPED TECH JACKET",
        price: 245,

        category: "Women",
        categoryLabel: "WOMEN // OUTERWEAR",
        tag: "NEW ARRIVAL",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "STONE", description: "GREY", className: "bg-[#8b8b85]" },
            { id: 3, name: "SAND", description: "BEIGE", className: "bg-[#c4b49b]" },
        ],

        sizes: [
            { name: "XS", available: true },
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
        ],

        description:
            "A cropped technical jacket combining a clean silhouette, adjustable details, and lightweight protection.",

        stats: [
            { label: "FABRIC", value: "TECHNICAL", note: "Lightweight woven shell" },
            { label: "CONSTRUCTION", value: "MODULAR", note: "Adjustable functional details" },
        ],

        features: [
            "Cropped silhouette",
            "Adjustable hem",
            "Technical zip closure",
            "Lightweight protective construction",
        ],

        layers: [
            "01. LIGHTWEIGHT TECHNICAL SHELL",
            "02. REINFORCED ZIPPER CONSTRUCTION",
            "03. COMFORT INTERIOR",
        ],

        blueprint: {
            title: "WOMEN'S OUTERWEAR // A-12",
            fabricWeight: "LIGHTWEIGHT",
            footer: "TECHNICAL FORM. MODERN SILHOUETTE.",
        },

        measurements: [
            { size: "XS", chest: "88 cm", shoulder: "38 cm", length: "48 cm", sleeve: "58 cm" },
            { size: "S", chest: "92 cm", shoulder: "40 cm", length: "50 cm", sleeve: "59 cm" },
            { size: "M", chest: "98 cm", shoulder: "42 cm", length: "52 cm", sleeve: "60 cm" },
            { size: "L", chest: "104 cm", shoulder: "44 cm", length: "54 cm", sleeve: "61 cm" },
        ],

        fitLabel: "CROPPED FIT",
        fitDescription: "Cropped body with a relaxed upper silhouette.",
    }),

    createProduct({
        id: 13,
        title: "NOVA WIDE-LEG CARGO PANTS",
        collectionTag: "WOMEN'S UTILITY SERIES",
        size: "M",
        color: "ONYX",
        badge: "UTILITY SERIES",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "220 GSM WOVEN",
        text: "Wide-leg cargo pants with functional storage, adjustable details, and a relaxed contemporary silhouette.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: womenPantsFront,
        image: womenPantsFront,
        type: "women",
        isNew: false,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: womenPantsFront, label: "FRONT VIEW" },
            { id: 2, image: womenPantsBack, label: "BACK VIEW" },
            { id: 3, image: womenPantsSide, label: "SIDE VIEW" },
            { id: 4, image: womenPantsDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "WOMEN'S UTILITY SERIES",
        lotNumber: "NP-1313",

        name: "NOVA WIDE-LEG CARGO PANTS",
        price: 175,

        category: "Women",
        categoryLabel: "WOMEN // BOTTOMS",
        tag: "UTILITY SERIES",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "OLIVE", description: "GREEN", className: "bg-[#596044]" },
            { id: 3, name: "SAND", description: "BEIGE", className: "bg-[#c4b49b]" },
        ],

        sizes: [
            { name: "XS", available: true },
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
        ],

        description:
            "Wide-leg cargo pants with functional storage, adjustable details, and a relaxed contemporary silhouette.",

        stats: [
            { label: "FIT", value: "WIDE LEG", note: "Relaxed silhouette" },
            { label: "STORAGE", value: "6 POCKETS", note: "Functional utility design" },
        ],

        features: [
            "Wide-leg silhouette",
            "Multi-pocket cargo construction",
            "Adjustable waist",
            "Durable lightweight fabric",
        ],

        layers: [
            "01. TECHNICAL WOVEN FABRIC",
            "02. CARGO POCKET CONSTRUCTION",
            "03. ADJUSTABLE WAIST SYSTEM",
        ],

        blueprint: {
            title: "WOMEN'S UTILITY // N-13",
            fabricWeight: "220 GSM",
            footer: "UTILITY MEETS MODERN FORM",
        },

        measurements: [
            { size: "XS", chest: "64 cm", shoulder: "—", length: "98 cm", sleeve: "—" },
            { size: "S", chest: "68 cm", shoulder: "—", length: "100 cm", sleeve: "—" },
            { size: "M", chest: "72 cm", shoulder: "—", length: "102 cm", sleeve: "—" },
            { size: "L", chest: "76 cm", shoulder: "—", length: "104 cm", sleeve: "—" },
        ],

        fitLabel: "WIDE-LEG FIT",
        fitDescription: "Relaxed wide-leg silhouette.",
    }),

    createProduct({
        id: 14,
        title: "ECHO FITTED TECH TEE",
        collectionTag: "WOMEN'S CORE SERIES",
        size: "M",
        color: "ONYX",
        badge: "ORGANIC COTTON",
        badgeStyle: "bg-slate-900 text-white",
        rating: "0.0 (0 REVIEWS)", // sample
        spec: "220 GSM COTTON",
        text: "A fitted everyday tee with a soft cotton construction and a minimal technical aesthetic.",
        stock: "IN STOCK // FAST SHIP", // sample
        img: womenTeeFront,
        image: womenTeeFront,
        type: "women",
        isNew: true,
        isSale: false,
        oldPrice: null,
        gallery: [
            { id: 1, image: womenTeeFront, label: "FRONT VIEW" },
            { id: 2, image: womenTeeBack, label: "BACK VIEW" },
            { id: 3, image: womenTeeSide, label: "SIDE VIEW" },
            { id: 4, image: womenTeeDetail, label: "DETAIL VIEW" },
        ],
        brand: "URBANOVA",
        edition: "WOMEN'S CORE SERIES",
        lotNumber: "ET-1414",

        name: "ECHO FITTED TECH TEE",
        price: 85,

        category: "Women",
        categoryLabel: "WOMEN // TOPS",
        tag: "ORGANIC COTTON",
        shippingLabel: "GLOBAL EXPRESS",

        colorLabel: "COLOR",
        colorCount: 3,

        colors: [
            { id: 1, name: "ONYX", description: "BLACK", className: "bg-black" },
            { id: 2, name: "BONE", description: "WHITE", className: "bg-[#e8e2d8]" },
            { id: 3, name: "ASH", description: "GREY", className: "bg-[#888888]" },
        ],

        sizes: [
            { name: "XS", available: true },
            { name: "S", available: true },
            { name: "M", available: true },
            { name: "L", available: true },
        ],

        description:
            "A fitted everyday tee with a soft cotton construction and a minimal technical aesthetic.",

        stats: [
            { label: "FABRIC", value: "COTTON", note: "Soft breathable material" },
            { label: "FIT", value: "FITTED", note: "Body-conscious silhouette" },
        ],

        features: [
            "Soft cotton construction",
            "Fitted silhouette",
            "Ribbed neckline",
            "Clean minimal design",
        ],

        layers: [
            "01. SOFT COTTON JERSEY",
            "02. BODY-CONSCIOUS CONSTRUCTION",
            "03. RIBBED NECKLINE",
        ],

        blueprint: {
            title: "WOMEN'S CORE // E-14",
            fabricWeight: "220 GSM",
            footer: "EVERYDAY ESSENTIAL. REFINED.",
        },

        measurements: [
            { size: "XS", chest: "78 cm", shoulder: "34 cm", length: "52 cm", sleeve: "15 cm" },
            { size: "S", chest: "84 cm", shoulder: "36 cm", length: "54 cm", sleeve: "16 cm" },
            { size: "M", chest: "90 cm", shoulder: "38 cm", length: "56 cm", sleeve: "17 cm" },
            { size: "L", chest: "96 cm", shoulder: "40 cm", length: "58 cm", sleeve: "18 cm" },
        ],

        fitLabel: "FITTED",
        fitDescription: "Fitted silhouette with comfortable stretch.",
    }),
];

// --------------------------------------------------
// REUSABLE DATA HELPERS
// --------------------------------------------------

export function getProductById(id) {
    for (let i = 0; i < products.length; i++) {
        if (products[i].id === Number(id)) {
            return products[i];
        }
    }

    return null;
}

export function getProductsByCategory(category) {
    const result = [];

    for (let i = 0; i < products.length; i++) {
        if (products[i].category === category) {
            result.push(products[i]);
        }
    }

    return result;
}

export function getProductsByType(type) {
    return products.filter((product) => product.type === type);
}

export function getNewArrivals() {
    return products.filter((product) => product.isNew);
}

export function getSaleProducts() {
    return products.filter((product) => product.isSale);
}