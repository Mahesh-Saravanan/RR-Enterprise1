import { StatItem } from '@/lib/content';

interface StatsSectionProps {
    sectionLabel: string;
    heading: string;
    items: StatItem[];
}

export default function StatsSection({ sectionLabel, heading, items }: StatsSectionProps) {
    return (
        <section className="py-20 bg-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl" />
                <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-white rounded-full filter blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-14">
                    <span className="inline-block text-red-200 text-sm font-semibold uppercase tracking-widest mb-3">
                        {sectionLabel}
                    </span>
                    <h2
                        className="text-3xl md:text-4xl font-bold text-white"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        {heading}
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {items.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center group p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300"
                        >
                            <div
                                className="text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300"
                                style={{ fontFamily: "'Playfair Display', serif" }}
                            >
                                {stat.value}
                            </div>
                            <div className="text-red-100 font-semibold text-base mb-2">{stat.label}</div>
                            <div className="text-red-200/80 text-xs leading-relaxed">{stat.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
