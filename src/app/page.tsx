import Link from 'next/link';
import Image from 'next/image';
import { getSiteConfig } from '@/lib/config';
import { getSiteContents } from '@/lib/content';
import { getFeaturedProducts } from '@/data/products';
import StatsSection from '@/components/StatsSection';
import ProductCard from '@/components/ProductCard';
import TestimonialCard from '@/components/TestimonialCard';
import ContactForm from '@/components/ContactForm';

export default async function HomePage() {
  const [config, contents] = await Promise.all([getSiteConfig(), getSiteContents()]);
  const featuredProducts = getFeaturedProducts(config.ui.featuredProductsCount);

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden bg-secondary"
      >
        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-72 h-72 bg-primary/20 rounded-full filter blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-coir/15 rounded-full filter blur-3xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-32 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Column: Text */}
            <div className="text-left">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                Premium Natural Coir Products
              </div>

              <h1
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {contents.hero.headline}
              </h1>

              <p
                className="text-xl sm:text-2xl text-accent font-medium mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {contents.hero.subheadline}
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
                {contents.hero.tagline}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-red-900/30 hover:shadow-red-900/50 hover:scale-105 text-base"
                >
                  {contents.hero.ctaPrimary}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-all duration-300 text-base"
                >
                  {contents.hero.ctaSecondary}
                </a>
              </div>
            </div>

            {/* Right Column: Hero Image */}
            <div className="relative h-[400px] lg:h-[600px] w-full rounded-3xl overflow-hidden bg-gray-800 border border-white/10 shadow-2xl flex items-center justify-center">
              <Image
                src="/images/hero-bg.jpg"
                alt="Company Picture"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-coir-muted/10" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <span className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-4">
                {contents.about.sectionLabel}
              </span>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary mb-6 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {contents.about.heading}
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-5">
                {contents.about.description}
              </p>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                {contents.about.paragraph2}
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-200 shadow-md hover:shadow-lg"
              >
                Explore Our Products
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {contents.about.values.map((value, index) => (
                <div
                  key={index}
                  className="bg-site-bg rounded-2xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {value.icon}
                  </div>
                  <h3 className="font-semibold text-secondary text-base mb-2">{value.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <StatsSection
        sectionLabel={contents.stats.sectionLabel}
        heading={contents.stats.heading}
        items={contents.stats.items}
      />

      {/* ===== FEATURED PRODUCTS SECTION ===== */}
      <section id="products" className="py-24 bg-site-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              {contents.featuredProducts.sectionLabel}
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-secondary mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {contents.featuredProducts.heading}
            </h2>
            <p className="text-gray-500 text-base max-w-2xl mx-auto">
              {contents.featuredProducts.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-white transition-all duration-300"
            >
              View All Products
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS SECTION ===== */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-site-bg opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <span className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              {contents.testimonials.sectionLabel}
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-secondary"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {contents.testimonials.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {contents.testimonials.items.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section id="contact" className="py-24 bg-site-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-primary text-sm font-semibold uppercase tracking-widest mb-3">
              {contents.contact.sectionLabel}
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-secondary mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {contents.contact.heading}
            </h2>
            <p className="text-gray-500 text-base max-w-xl mx-auto">
              {contents.contact.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Address */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Our Address</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{contents.contact.info.address}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Phone</h4>
                  <a href={`tel:${contents.contact.info.phone}`} className="text-gray-500 text-sm hover:text-primary transition-colors">
                    {contents.contact.info.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Email</h4>
                  <a href={`mailto:${contents.contact.info.email}`} className="text-gray-500 text-sm hover:text-primary transition-colors">
                    {contents.contact.info.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-secondary mb-1">Business Hours</h4>
                  <p className="text-gray-500 text-sm">{contents.contact.info.hours}</p>
                </div>
              </div>

              {/* Map */}
              <div className="h-64 w-full relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm mt-4">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d831.9415432617769!2d80.2287856379871!3d12.880970678378773!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b9e80aa23dd%3A0x138c7e0069d31e05!2sIndia%20Post!5e0!3m2!1sen!2sin!4v1774032723311!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
              <h3
                className="text-2xl font-bold text-secondary mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Send Us a Message
              </h3>
              <ContactForm formData={contents.contact.form} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
