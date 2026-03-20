import type { Metadata } from 'next';
import ProductsClient from './ProductsClient';

export const metadata: Metadata = {
    title: 'Products – RR Enterprise | Coir Mattresses & Bedding',
    description:
        'Browse our full catalogue of premium coir mattresses, natural latex beds, mattress protectors, and eco-friendly household products.',
};

export default function ProductsPage() {
    return (
        <>
            {/* Page Header */}
            <div className="bg-primary pt-32 pb-16 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 right-20 w-64 h-64 bg-primary rounded-full filter blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-full h-24 bg-site-bg" />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span className="inline-block text-red-300 text-xs font-semibold uppercase tracking-widest mb-3">
                        Our Catalogue
                    </span>
                    <h1
                        className="text-4xl md:text-5xl font-bold text-white mb-4"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        All Products
                    </h1>
                    <p className="text-gray-300 text-base max-w-xl mx-auto">
                        Explore our complete range of natural coir mattresses, eco bedding accessories,
                        and sustainable household products.
                    </p>
                </div>
            </div>

            {/* Products with Filter */}
            <div className="bg-site-bg min-h-screen">
                <ProductsClient />
            </div>
        </>
    );
}
