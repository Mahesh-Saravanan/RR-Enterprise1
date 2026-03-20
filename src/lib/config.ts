import fs from 'fs';
import path from 'path';
import { parseStringPromise } from 'xml2js';

export interface SiteConfig {
  theme: {
    colors: {
      primary: string;
      primaryDark: string;
      primaryLight: string;
      secondary: string;
      accent: string;
      background: string;
      surface: string;
      text: string;
      textMuted: string;
      textLight: string;
      border: string;
      success: string;
      coir: string;
      coirLight: string;
      coirMuted: string;
    };
    fonts: {
      heading: string;
      body: string;
      accent: string;
      googleFonts: string;
    };
    borderRadius: Record<string, string>;
    shadows: Record<string, string>;
  };
  site: {
    name: string;
    logo: string;
    taglineShort: string;
    navLinks: Array<{ href: string; label: string }>;
  };
  ui: {
    heroHeight: string;
    sectionPadding: string;
    containerMaxWidth: string;
    cardHoverScale: string;
    animationDuration: string;
    productsPerPage: number;
    featuredProductsCount: number;
  };
}

let cachedConfig: SiteConfig | null = null;

function extractString(obj: Record<string, unknown>): string {
  if (typeof obj === 'string') return obj;
  if (Array.isArray(obj)) return String(obj[0]);
  return String(obj);
}

export async function getSiteConfig(): Promise<SiteConfig> {
  if (cachedConfig) return cachedConfig;

  const xmlPath = path.join(process.cwd(), 'config.xml');
  const xmlContent = fs.readFileSync(xmlPath, 'utf-8');
  const parsed = await parseStringPromise(xmlContent, { explicitArray: false });

  const raw = parsed.config;

  const navLinksRaw = raw.site.navLinks.link;
  const navLinks = (Array.isArray(navLinksRaw) ? navLinksRaw : [navLinksRaw]).map(
    (l: { $: { href: string; label: string } }) => ({ href: l.$.href, label: l.$.label })
  );

  cachedConfig = {
    theme: {
      colors: {
        primary: extractString(raw.theme.colors.primary),
        primaryDark: extractString(raw.theme.colors.primaryDark),
        primaryLight: extractString(raw.theme.colors.primaryLight),
        secondary: extractString(raw.theme.colors.secondary),
        accent: extractString(raw.theme.colors.accent),
        background: extractString(raw.theme.colors.background),
        surface: extractString(raw.theme.colors.surface),
        text: extractString(raw.theme.colors.text),
        textMuted: extractString(raw.theme.colors.textMuted),
        textLight: extractString(raw.theme.colors.textLight),
        border: extractString(raw.theme.colors.border),
        success: extractString(raw.theme.colors.success),
        coir: extractString(raw.theme.colors.coir),
        coirLight: extractString(raw.theme.colors.coirLight),
        coirMuted: extractString(raw.theme.colors.coirMuted),
      },
      fonts: {
        heading: extractString(raw.theme.fonts.heading),
        body: extractString(raw.theme.fonts.body),
        accent: extractString(raw.theme.fonts.accent),
        googleFonts: extractString(raw.theme.fonts.googleFonts),
      },
      borderRadius: {
        sm: extractString(raw.theme.borderRadius.sm),
        md: extractString(raw.theme.borderRadius.md),
        lg: extractString(raw.theme.borderRadius.lg),
        xl: extractString(raw.theme.borderRadius.xl),
        full: extractString(raw.theme.borderRadius.full),
      },
      shadows: {
        card: extractString(raw.theme.shadows.card),
        cardHover: extractString(raw.theme.shadows.cardHover),
        nav: extractString(raw.theme.shadows.nav),
      },
    },
    site: {
      name: extractString(raw.site.name),
      logo: extractString(raw.site.logo),
      taglineShort: extractString(raw.site.taglineShort),
      navLinks,
    },
    ui: {
      heroHeight: extractString(raw.ui.heroHeight),
      sectionPadding: extractString(raw.ui.sectionPadding),
      containerMaxWidth: extractString(raw.ui.containerMaxWidth),
      cardHoverScale: extractString(raw.ui.cardHoverScale),
      animationDuration: extractString(raw.ui.animationDuration),
      productsPerPage: parseInt(extractString(raw.ui.productsPerPage), 10),
      featuredProductsCount: parseInt(extractString(raw.ui.featuredProductsCount), 10),
    },
  };

  return cachedConfig;
}
