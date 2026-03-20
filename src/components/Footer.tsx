import Image from 'next/image';
import Link from 'next/link';

interface FooterLink {
    href: string;
    label: string;
}

interface socialLink {
    name: string;
    icon: string;
    href: string;
}

interface FooterProps {
    siteName: string;
    tagline: string;
    copyright: string;
    quickLinks: FooterLink[];
    categories: string[];
    contactEmail: string;
    contactPhone: string;
    contactAddress: string;
}

const socialLinks: socialLink[] = [
    { name: 'Facebook', icon: '/images/social/facebook.svg', href: '#' },
    { name: 'LinkedIn', icon: '/images/social/linkedin.svg', href: '#' },
    { name: 'YouTube', icon: '/images/social/youtube.svg', href: '#' },
    { name: 'Instagram', icon: '/images/social/instagram.svg', href: '#' },
];

export default function Footer({
    siteName,
    tagline,
    copyright,
    quickLinks,
    categories,
    contactEmail,
    contactPhone,
    contactAddress,
}: FooterProps) {
    return (
        <footer className="bg-secondary text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex flex-col items-center w-fit mb-6">
                            <div className="relative w-32 h-32">
                                <Image
                                    src="/logo_white_trans.png"
                                    alt="RR Enterprise Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <div className="relative w-48 h-10 -mt-6 z-10">
                                <Image src="/Comp_name.png" alt="RR Enterprise Name" fill className="object-contain" />
                            </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">{tagline}</p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <Link
                                    key={social.name}
                                    href={social.href}
                                    className="w-10 h-10 rounded-full bg-primary border border-primary flex items-center justify-center text-white hover:bg-primary-dark hover:border-primary-dark transition-all duration-300 group overflow-hidden shadow-lg shadow-primary/20"
                                    aria-label={social.name}
                                >
                                    <div className="relative w-5 h-5 transition-transform duration-300 group-hover:scale-110">
                                        <Image
                                            src={social.icon}
                                            alt={social.name}
                                            fill
                                            className="object-contain brightness-0 invert"
                                        />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 after:block after:w-8 after:h-0.5 after:bg-primary after:mt-2">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-400 text-sm hover:text-primary-light transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all duration-200" />
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 after:block after:w-8 after:h-0.5 after:bg-primary after:mt-2">
                            Product Categories
                        </h4>
                        <ul className="space-y-3">
                            {categories.map((cat) => (
                                <li key={cat}>
                                    <Link
                                        href="/products"
                                        className="text-gray-400 text-sm hover:text-primary-light transition-colors duration-200 flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 bg-primary rounded-full group-hover:w-2 transition-all duration-200" />
                                        {cat}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5 after:block after:w-8 after:h-0.5 after:bg-primary after:mt-2">
                            Contact Us
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="text-primary mt-0.5 flex-shrink-0">📍</span>
                                <span className="text-gray-400 text-sm leading-relaxed">{contactAddress}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-primary">📞</span>
                                <a
                                    href={`tel:${contactPhone}`}
                                    className="text-gray-400 text-sm hover:text-primary-light transition-colors"
                                >
                                    {contactPhone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="text-primary">✉</span>
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="text-gray-400 text-sm hover:text-primary-light transition-colors"
                                >
                                    {contactEmail}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">{copyright}</p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-gray-500 text-xs hover:text-gray-300 transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
