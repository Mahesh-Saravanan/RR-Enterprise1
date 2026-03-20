import { TestimonialItem } from '@/lib/content';

interface TestimonialCardProps {
    testimonial: TestimonialItem;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <div className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 relative flex flex-col">
            {/* Quote icon */}
            <div className="absolute top-5 right-6 text-5xl text-primary/10 font-serif leading-none select-none">
                &ldquo;
            </div>

            {/* Stars */}
            <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <span key={i} className="text-accent text-lg">
                        ★
                    </span>
                ))}
            </div>

            {/* Text */}
            <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-sm">
                    <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                </div>
                <div>
                    <p className="font-semibold text-secondary text-sm">{testimonial.name}</p>
                    <p className="text-gray-400 text-xs">{testimonial.location}</p>
                </div>
            </div>
        </div>
    );
}
