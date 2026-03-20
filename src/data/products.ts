export interface Product {
    id: string;
    name: string;
    category: string;
    categorySlug: string;
    description: string;
    image: string;
    featured: boolean;
    tags: string[];
}

export const CATEGORIES = [
    { label: 'All Products', slug: 'all' },
    { label: 'Mattresses', slug: 'mattresses' },
    { label: 'Mattress Protectors & Bedding', slug: 'mattress-protectors' },
    { label: 'Eco Household Products', slug: 'eco-household' },
    { label: 'Apparel Support Materials', slug: 'apparel-support' },
];

export const products: Product[] = [
    // Mattresses
    {
        id: 'natural-latex-mattress',
        name: 'Natural Latex Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Crafted from 100% natural latex derived from rubber trees, this mattress offers unparalleled pressure relief and breathability, ensuring a cool and restful sleep every night.',
        image: '/images/products/prod1.png',
        featured: true,
        tags: ['latex', 'natural', 'premium'],
    },
    {
        id: 'coir-foam-mattress-single',
        name: 'Coir Foam Mattress – Single Bed',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'A perfect single-bed coir foam mattress combining the firmness of natural coir fibre with the cushioning comfort of foam. Ideal for children and guest rooms.',
        image: '/images/products/Prod2.png',
        featured: true,
        tags: ['coir', 'foam', 'single bed'],
    },
    {
        id: 'coir-foam-mattress-6inch',
        name: 'Coir Foam Mattress – 6 Inch',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'A 6-inch thick coir foam mattress delivering firm support with a comfortable foam layer on top. Suitable for most standard bed frames.',
        image: '/images/products/coir-foam-mattress-6inch.jpg',
        featured: false,
        tags: ['coir', 'foam', '6 inch'],
    },
    {
        id: 'coir-foam-mattress-double',
        name: 'Coir Foam Mattress – Double Bed',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Spacious double-bed variant of our popular coir foam mattress, combining natural coir support with plush foam comfort for couples and families.',
        image: '/images/products/coir-foam-mattress-double.jpg',
        featured: false,
        tags: ['coir', 'foam', 'double bed'],
    },
    {
        id: 'ortho-memory-foam-mattress',
        name: 'Ortho Memory Foam Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Engineered for orthopaedic support, this memory foam mattress contours to your body shape, relieving pressure points and aligning your spine for pain-free mornings.',
        image: '/images/products/prod3.png',
        featured: true,
        tags: ['ortho', 'memory foam', 'back support'],
    },
    {
        id: 'ortho-coir-mattress',
        name: 'Ortho Coir Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'The classic coir mattress redesigned for orthopaedic care. Natural coir fibre provides firm, even support to maintain healthy spinal alignment during sleep.',
        image: '/images/products/prod4.png',
        featured: true,
        tags: ['ortho', 'coir', 'spine support'],
    },
    {
        id: 'pu-foam-mattress',
        name: 'PU Foam Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'A high-density polyurethane foam mattress offering consistent support and long-lasting durability. An economical yet comfortable choice for everyday use.',
        image: '/images/products/pu-foam-mattress.jpg',
        featured: false,
        tags: ['pu foam', 'affordable', 'durable'],
    },
    {
        id: 'sleepwell-double-bed-mattress',
        name: 'Sleepwell Double Bed Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            "A premium double-bed mattress from the Sleepwell range, delivering superior comfort and durability for a restorative night's sleep, every night.",
        image: '/images/products/sleepwell-double-bed-mattress.jpg',
        featured: false,
        tags: ['sleepwell', 'double bed', 'premium'],
    },
    {
        id: 'latex-beds',
        name: 'Latex Beds',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Full latex bed units combining a natural latex mattress with a supportive base, offering a complete sleep system that is breathable, durable, and chemical-free.',
        image: '/images/products/latex-beds.jpg',
        featured: false,
        tags: ['latex', 'bed', 'complete unit'],
    },
    {
        id: 'spine-care-mattress',
        name: 'Spine Care / Back Pain Relief Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Specially designed for individuals with back pain or spinal issues. The firm coir core with targeted comfort zones promotes proper alignment and reduces discomfort.',
        image: '/images/products/prod5.png',
        featured: true,
        tags: ['spine care', 'back pain', 'medical', 'ortho'],
    },
    {
        id: 'hospital-bed-mattress',
        name: 'Hospital Beds Mattress',
        category: 'Mattresses',
        categorySlug: 'mattresses',
        description:
            'Heavy-duty coir mattress designed for hospital and care facility beds. Antimicrobial, firm, and built to withstand extended use, prioritising patient comfort and hygiene.',
        image: '/images/products/hospital-bed-mattress.jpg',
        featured: false,
        tags: ['hospital', 'medical grade', 'antimicrobial'],
    },
    // Mattress Protectors & Bedding Accessories
    {
        id: 'organic-mattress-protector',
        name: 'Organic Mattress Protector',
        category: 'Mattress Protectors & Bedding',
        categorySlug: 'mattress-protectors',
        description:
            'Made from 100% organic cotton, this mattress protector shields your mattress from allergens and dust while keeping the sleeping surface breathable and soft.',
        image: '/images/products/prod6.png',
        featured: true,
        tags: ['organic', 'cotton', 'protector'],
    },
    {
        id: 'waterproof-mattress-protector',
        name: 'Waterproof Mattress Protector',
        category: 'Mattress Protectors & Bedding',
        categorySlug: 'mattress-protectors',
        description:
            'A waterproof yet breathable mattress protector that guards against spills, stains, and moisture. Essential for families with young children or pets.',
        image: '/images/products/waterproof-mattress-protector.jpg',
        featured: false,
        tags: ['waterproof', 'protector', 'family-friendly'],
    },
    {
        id: 'cooling-bed-topper',
        name: 'Cooling Bed Topper',
        category: 'Mattress Protectors & Bedding',
        categorySlug: 'mattress-protectors',
        description:
            'A gel-infused cooling topper that regulates temperature and adds a plush layer of comfort to your existing mattress, perfect for warm climates.',
        image: '/images/products/cooling-bed-topper.jpg',
        featured: false,
        tags: ['cooling', 'topper', 'gel', 'temperature regulation'],
    },
    {
        id: 'memory-foam-mattress-topper',
        name: 'Memory Foam Mattress Topper',
        category: 'Mattress Protectors & Bedding',
        categorySlug: 'mattress-protectors',
        description:
            'Transform your existing mattress with this premium memory foam topper. It conforms to your body for added comfort and relieves pressure points overnight.',
        image: '/images/products/memory-foam-mattress-topper.jpg',
        featured: false,
        tags: ['memory foam', 'topper', 'comfort'],
    },
    // Eco-Friendly Household Products
    {
        id: 'coconut-husk-scrubber',
        name: 'Coconut Husk Scrubber',
        category: 'Eco Household Products',
        categorySlug: 'eco-household',
        description:
            'An all-natural scrubber made from coconut husk fibres. Tough on grime yet safe for surfaces, completely biodegradable and eco-friendly for everyday cleaning.',
        image: '/images/products/coconut-husk-scrubber.jpg',
        featured: false,
        tags: ['eco', 'scrubber', 'biodegradable', 'kitchen'],
    },
    {
        id: 'coir-scrubber-pads',
        name: 'Coir Scrubber Pads',
        category: 'Eco Household Products',
        categorySlug: 'eco-household',
        description:
            'Durable coir scrubber pads for kitchen and bathroom use. A sustainable alternative to plastic scourers — naturally antibacterial and long-lasting.',
        image: '/images/products/coir-scrubber-pads.jpg',
        featured: false,
        tags: ['eco', 'coir', 'scrubber', 'sustainable'],
    },
    // Apparel Support Materials
    {
        id: 'tricot-non-woven',
        name: 'Tricot Non-Woven Interlining',
        category: 'Apparel Support Materials',
        categorySlug: 'apparel-support',
        description:
            'Premium tricot non-woven interlining for garment manufacturing. Provides excellent support, shape retention, and adhesion for a clean, professional finish in apparel.',
        image: '/images/products/tricot-non-woven.jpg',
        featured: false,
        tags: ['interlining', 'tricot', 'non-woven', 'apparel'],
    },
    {
        id: 'microdot-non-woven',
        name: 'Microdot Non-Woven Interlining',
        category: 'Apparel Support Materials',
        categorySlug: 'apparel-support',
        description:
            'Microdot non-woven interlining offering superior bonding with a lightweight feel. Ideal for shirts, blouses, and light outerwear requiring precise, discreet support.',
        image: '/images/products/microdot-non-woven.jpg',
        featured: false,
        tags: ['interlining', 'microdot', 'non-woven', 'lightweight'],
    },
];

export function getFeaturedProducts(count: number = 6): Product[] {
    const featured = products.filter((p) => p.featured);
    return featured.slice(0, count);
}

export function getProductsByCategory(categorySlug: string): Product[] {
    if (categorySlug === 'all') return products;
    return products.filter((p) => p.categorySlug === categorySlug);
}
