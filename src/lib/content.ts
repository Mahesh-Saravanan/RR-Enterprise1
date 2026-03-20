import fs from 'fs';
import path from 'path';
import { parseStringPromise } from 'xml2js';

export interface HeroContent {
    headline: string;
    subheadline: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
}

export interface AboutValue {
    icon: string;
    title: string;
    description: string;
}

export interface AboutContent {
    sectionLabel: string;
    heading: string;
    description: string;
    paragraph2: string;
    values: AboutValue[];
}

export interface StatItem {
    value: string;
    label: string;
    description: string;
}

export interface StatsContent {
    sectionLabel: string;
    heading: string;
    items: StatItem[];
}

export interface FeaturedProductsContent {
    sectionLabel: string;
    heading: string;
    subheading: string;
}

export interface TestimonialItem {
    name: string;
    location: string;
    rating: number;
    text: string;
    avatar: string;
}

export interface TestimonialsContent {
    sectionLabel: string;
    heading: string;
    items: TestimonialItem[];
}

export interface ContactInfo {
    address: string;
    phone: string;
    email: string;
    whatsapp: string;
    hours: string;
}

export interface ContactForm {
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    messagePlaceholder: string;
    submitLabel: string;
}

export interface ContactContent {
    sectionLabel: string;
    heading: string;
    subheading: string;
    info: ContactInfo;
    form: ContactForm;
}

export interface FooterContent {
    tagline: string;
    copyright: string;
    quickLinks: Array<{ href: string; label: string }>;
    categories: string[];
}

export interface SiteContents {
    hero: HeroContent;
    about: AboutContent;
    stats: StatsContent;
    featuredProducts: FeaturedProductsContent;
    testimonials: TestimonialsContent;
    contact: ContactContent;
    footer: FooterContent;
}

let cachedContents: SiteContents | null = null;

function s(obj: unknown): string {
    if (typeof obj === 'string') return obj;
    if (Array.isArray(obj)) return String(obj[0]);
    return String(obj);
}

export async function getSiteContents(): Promise<SiteContents> {
    if (cachedContents) return cachedContents;

    const xmlPath = path.join(process.cwd(), 'contents.xml');
    const xmlContent = fs.readFileSync(xmlPath, 'utf-8');
    const parsed = await parseStringPromise(xmlContent, { explicitArray: false });
    const raw = parsed.contents;

    // About values
    const valuesRaw = raw.about.values.value;
    const values: AboutValue[] = (Array.isArray(valuesRaw) ? valuesRaw : [valuesRaw]).map(
        (v: { $: { icon: string; title: string; description: string } }) => ({
            icon: v.$.icon,
            title: v.$.title,
            description: v.$.description,
        })
    );

    // Stats
    const statsRaw = raw.stats.items.stat;
    const statItems: StatItem[] = (Array.isArray(statsRaw) ? statsRaw : [statsRaw]).map(
        (st: { $: { value: string; label: string; description: string } }) => ({
            value: st.$.value,
            label: st.$.label,
            description: st.$.description,
        })
    );

    // Testimonials
    const testRaw = raw.testimonials.items.testimonial;
    const testimonialItems: TestimonialItem[] = (Array.isArray(testRaw) ? testRaw : [testRaw]).map(
        (t: Record<string, unknown>) => ({
            name: s(t.name),
            location: s(t.location),
            rating: parseInt(s(t.rating), 10),
            text: s(t.text),
            avatar: s(t.avatar),
        })
    );

    // Footer quick links
    const footerLinksRaw = raw.footer.quickLinks.link;
    const footerLinks = (Array.isArray(footerLinksRaw) ? footerLinksRaw : [footerLinksRaw]).map(
        (l: { $: { href: string; label: string } }) => ({ href: l.$.href, label: l.$.label })
    );

    // Footer categories
    const catsRaw = raw.footer.categories.category;
    const categories: string[] = Array.isArray(catsRaw) ? catsRaw.map(s) : [s(catsRaw)];

    cachedContents = {
        hero: {
            headline: s(raw.hero.headline),
            subheadline: s(raw.hero.subheadline),
            tagline: s(raw.hero.tagline),
            ctaPrimary: s(raw.hero.ctaPrimary),
            ctaSecondary: s(raw.hero.ctaSecondary),
        },
        about: {
            sectionLabel: s(raw.about.sectionLabel),
            heading: s(raw.about.heading),
            description: s(raw.about.description),
            paragraph2: s(raw.about.paragraph2),
            values,
        },
        stats: {
            sectionLabel: s(raw.stats.sectionLabel),
            heading: s(raw.stats.heading),
            items: statItems,
        },
        featuredProducts: {
            sectionLabel: s(raw.featuredProducts.sectionLabel),
            heading: s(raw.featuredProducts.heading),
            subheading: s(raw.featuredProducts.subheading),
        },
        testimonials: {
            sectionLabel: s(raw.testimonials.sectionLabel),
            heading: s(raw.testimonials.heading),
            items: testimonialItems,
        },
        contact: {
            sectionLabel: s(raw.contact.sectionLabel),
            heading: s(raw.contact.heading),
            subheading: s(raw.contact.subheading),
            info: {
                address: s(raw.contact.info.address),
                phone: s(raw.contact.info.phone),
                email: s(raw.contact.info.email),
                whatsapp: s(raw.contact.info.whatsapp),
                hours: s(raw.contact.info.hours),
            },
            form: {
                namePlaceholder: s(raw.contact.form.namePlaceholder),
                emailPlaceholder: s(raw.contact.form.emailPlaceholder),
                phonePlaceholder: s(raw.contact.form.phonePlaceholder),
                messagePlaceholder: s(raw.contact.form.messagePlaceholder),
                submitLabel: s(raw.contact.form.submitLabel),
            },
        },
        footer: {
            tagline: s(raw.footer.tagline),
            copyright: s(raw.footer.copyright),
            quickLinks: footerLinks,
            categories,
        },
    };

    return cachedContents;
}
