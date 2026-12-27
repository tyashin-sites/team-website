/**
 * This site's Tyashin brand kit, read at RUNTIME (server only): a logo or colour
 * changed in the Tyashin admin reaches every page within about 5 minutes, with
 * no rebuild. Brand kit first, the site's own design as fallback
 * (tyashin-platform CLAUDE.md §15h). Never throws.
 */
import { cache } from 'react';
import { parseBrandKit, type BrandKit, type SitePalette } from './brand-kit-css';

/** This site's Tyashin project (a public id). */
const TYASHIN_PROJECT_ID = '6ae21dd2ed7cd90c621c0237';
const EMPTY: BrandKit = { logo: {}, colors: {} };

export const getBrandKit = cache(async (): Promise<BrandKit> => {
  const origin = (process.env.TYASHIN_API_URL || 'https://website-api.tyashin.com').replace(/\/+$/, '');
  try {
    const res = await fetch(`${origin}/api/v1/public/brand-kit.json?projectId=${TYASHIN_PROJECT_ID}`, {
      next: { revalidate: 300 },
      // A cold API answers in about 5 s. This runs at build or in background
      // revalidation, so wait: a short timeout bakes the fallback into the page.
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? parseBrandKit(await res.json()) : EMPTY;
  } catch {
    return EMPTY;
  }
});

/** Which of this site's tokens each brand-kit colour drives. */
export const SITE_PALETTE: SitePalette = {
  designed: {
    primary: '#0070E6',
    accent: '#455A64',
    surface: '#F2F8FF',
    text: '#263238',
    textMuted: '#455A64',
    border: '#DCE8F5',
  },
  tokens: {
    primary: ['--brand-primary'],
    primaryContrast: ['--brand-primary-contrast'],
    accent: ['--brand-accent'],
    background: ['--brand-bg'],
    surface: ['--brand-surface'],
    text: ['--brand-text'],
    textMuted: ['--brand-text-muted'],
    border: ['--brand-border'],
  },
};
