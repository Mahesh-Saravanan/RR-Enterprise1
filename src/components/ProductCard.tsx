'use client';

import { useState } from 'react';
import { Product } from '@/data/products';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
    showEnquireButton?: boolean;
}

export default function ProductCard({ product, showEnquireButton = true }: ProductCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col border border-gray-100 h-full">
                {/* Image */}
                <div 
                    className="relative h-52 bg-gradient-to-br from-coir-muted to-[#E8D5B0] overflow-hidden flex-shrink-0 cursor-pointer"
                    onClick={() => setIsModalOpen(true)}
                >
                {/* Display Image if it's a PNG, otherwise use placeholder */}
                {product.image.toLowerCase().endsWith('.png') ? (
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <div className="text-5xl mb-2">
                            {product.categorySlug === 'mattresses' && '🛏️'}
                            {product.categorySlug === 'mattress-protectors' && '🛡️'}
                            {product.categorySlug === 'eco-household' && '🌿'}
                            {product.categorySlug === 'apparel-support' && '🧵'}
                        </div>
                        <p className="text-coir text-xs font-medium text-center opacity-70">
                            {product.image.split('/').pop()?.replace('.jpg', '')}
                        </p>
                    </div>
                )}
                {/* Category badge */}
                <div className="absolute top-3 left-3">
                    <span className="bg-primary text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        {product.category}
                    </span>
                </div>
                {/* Decorative overlay */}
                <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]"></div>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3
                    className="font-bold text-secondary text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    {product.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
                    {product.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.tags.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="bg-coir-muted text-coir text-xs px-2 py-0.5 rounded-full font-medium"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {showEnquireButton && (
                    <a
                        href="/#contact"
                        className="block w-full text-center py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Enquire Now →
                    </a>
                )}
            </div>
        </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-left">
                    {/* Backdrop */}
                    <div 
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsModalOpen(false)}
                    />
                    
                    {/* Modal Panel */}
                    <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-5xl max-h-[90vh] flex flex-col md:flex-row z-10 animate-in fade-in zoom-in duration-300">
                        {/* Close button */}
                        <button 
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/50 hover:bg-white backdrop-blur-md text-gray-800 rounded-full flex items-center justify-center shadow-lg transition-colors font-bold"
                        >
                            ✕
                        </button>

                        {/* Image Section (Left) */}
                        <div className="w-full md:w-1/2 h-64 md:h-auto min-h-[300px] relative bg-gradient-to-br from-coir-muted to-[#E8D5B0] flex items-center justify-center cursor-pointer" onClick={() => setIsModalOpen(false)}>
                            {product.image.toLowerCase().endsWith('.png') ? (
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-8 drop-shadow-2xl"
                                />
                            ) : (
                                <div className="text-8xl">
                                    {product.categorySlug === 'mattresses' && '🛏️'}
                                    {product.categorySlug === 'mattress-protectors' && '🛡️'}
                                    {product.categorySlug === 'eco-household' && '🌿'}
                                    {product.categorySlug === 'apparel-support' && '🧵'}
                                </div>
                            )}
                        </div>

                        {/* Description Section (Right) */}
                        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center overflow-y-auto">
                            <span className="inline-block text-primary text-xs font-semibold uppercase tracking-widest mb-3">
                                {product.category}
                            </span>
                            <h2 
                                className="text-3xl md:text-4xl font-bold text-secondary mb-6 leading-tight"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                {product.name}
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-8 border-l-4 border-primary pl-4">
                                {product.description}
                            </p>
                            
                            <div className="flex flex-wrap gap-2 mb-8">
                                {product.tags.map(tag => (
                                    <span key={tag} className="bg-site-bg border border-gray-200 text-gray-600 text-sm px-4 py-1.5 rounded-full font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-auto pt-4">
                                <a
                                    href="/#contact"
                                    onClick={() => setIsModalOpen(false)}
                                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                                >
                                    Enquire About This Product →
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
