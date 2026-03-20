'use client';

import { useState, useMemo } from 'react';
import { products, CATEGORIES } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';

export default function ProductsClient() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filteredProducts = useMemo(() => {
        let result = products;

        if (selectedCategory !== 'all') {
            result = result.filter((p) => p.categorySlug === selectedCategory);
        }

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    p.category.toLowerCase().includes(query) ||
                    p.tags.some((t) => t.toLowerCase().includes(query))
            );
        }

        return result;
    }, [searchQuery, selectedCategory]);

    return (
        <div>
            {/* Filters Bar */}
            <div className="bg-white border-b border-gray-100 shadow-sm sticky top-16 lg:top-20 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                        <div className="w-full sm:w-72 flex-shrink-0">
                            <SearchBar
                                value={searchQuery}
                                onChange={setSearchQuery}
                                placeholder="Search products..."
                            />
                        </div>
                        <div className="flex-1 overflow-x-auto pb-1">
                            <CategoryFilter
                                categories={CATEGORIES}
                                selected={selectedCategory}
                                onChange={setSelectedCategory}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {/* Result count */}
                <div className="flex items-center justify-between mb-8">
                    <p className="text-gray-500 text-sm">
                        Showing{' '}
                        <span className="font-semibold text-secondary">{filteredProducts.length}</span>{' '}
                        {filteredProducts.length === 1 ? 'product' : 'products'}
                        {selectedCategory !== 'all' && (
                            <>
                                {' '}in{' '}
                                <span className="font-semibold text-primary">
                                    {CATEGORIES.find((c) => c.slug === selectedCategory)?.label}
                                </span>
                            </>
                        )}
                        {searchQuery && (
                            <>
                                {' '}for{' '}
                                <span className="font-semibold text-primary">&quot;{searchQuery}&quot;</span>
                            </>
                        )}
                    </p>
                    {(searchQuery || selectedCategory !== 'all') && (
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                            }}
                            className="text-xs text-gray-400 hover:text-primary transition-colors underline"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-24">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-xl font-semibold text-secondary mb-2">No products found</h3>
                        <p className="text-gray-500 text-sm mb-6">
                            Try adjusting your search or filter to find what you&#8217;re looking for.
                        </p>
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setSelectedCategory('all');
                            }}
                            className="px-6 py-3 bg-primary text-white rounded-full text-sm font-semibold hover:bg-primary-dark transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
