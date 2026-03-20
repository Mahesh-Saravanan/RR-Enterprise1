'use client';

interface Category {
    label: string;
    slug: string;
}

interface CategoryFilterProps {
    categories: Category[];
    selected: string;
    onChange: (slug: string) => void;
}

export default function CategoryFilter({
    categories,
    selected,
    onChange,
}: CategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
                <button
                    key={cat.slug}
                    onClick={() => onChange(cat.slug)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${selected === cat.slug
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary hover:bg-red-50'
                        }`}
                >
                    {cat.label}
                </button>
            ))}
        </div>
    );
}
