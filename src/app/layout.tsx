import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getSiteConfig } from '@/lib/config';
import { getSiteContents } from '@/lib/content';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RR Enterprise – Premium Coir & Natural Bedding Products',
  description:
    "RR Enterprise offers premium coir mattresses, natural latex beds, eco-friendly bedding accessories, and household coir products. Experience nature's comfort.",
  keywords: 'coir mattress, natural latex mattress, ortho mattress, eco bedding, RR Enterprise',
  openGraph: {
    title: 'RR Enterprise – Premium Coir & Natural Bedding Products',
    description:
      'Experience the perfect balance of nature and comfort with our handcrafted coir products.',
    type: 'website',
  },
};

// Helper to convert #HEX to "R G B" format for Tailwind opacity support
function hexToRgb(hex: string): string {
  let h = hex.replace('#', '');
  if (h.length === 3) {
    h = h.split('').map((c) => c + c).join('');
  }
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r} ${g} ${b}`;
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const config = await getSiteConfig();
  const contents = await getSiteContents();

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body
        className="antialiased"
        style={{
          fontFamily: 'var(--font-inter, Inter, sans-serif)',
          backgroundColor: 'rgb(var(--color-site-bg))',
          '--color-primary': hexToRgb(config.theme.colors.primary),
          '--color-primary-dark': hexToRgb(config.theme.colors.primaryDark),
          '--color-primary-light': hexToRgb(config.theme.colors.primaryLight),
          '--color-secondary': hexToRgb(config.theme.colors.secondary),
          '--color-accent': hexToRgb(config.theme.colors.accent),
          '--color-site-bg': hexToRgb(config.theme.colors.background),
          '--color-surface': hexToRgb(config.theme.colors.surface),
          '--color-text': hexToRgb(config.theme.colors.text),
          '--color-text-muted': hexToRgb(config.theme.colors.textMuted),
          '--color-coir': hexToRgb(config.theme.colors.coir),
          '--color-coir-light': hexToRgb(config.theme.colors.coirLight),
          '--color-coir-muted': hexToRgb(config.theme.colors.coirMuted),
        } as React.CSSProperties}
      >
        <Navbar
          siteName={config.site.name}
          logo={config.site.logo}
          navLinks={config.site.navLinks}
        />
        <main>{children}</main>
        <Footer
          siteName={config.site.name}
          tagline={contents.footer.tagline}
          copyright={contents.footer.copyright}
          quickLinks={contents.footer.quickLinks}
          categories={contents.footer.categories}
          contactEmail={contents.contact.info.email}
          contactPhone={contents.contact.info.phone}
          contactAddress={contents.contact.info.address}
        />
      </body>
    </html>
  );
}
