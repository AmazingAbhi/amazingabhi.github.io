import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Ink & Signal — the site's brand theme.
 *
 * Warm paper in light mode, deep ink in dark, one saturated pine accent.
 * Every colour is a [light, dark] tuple so the Theme mode switch works.
 */
export const siteTheme = defineTheme({
  name: 'ink-signal',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.28},
    body: {
      family: 'Inter',
      fallbacks:
        'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    },
    heading: {
      family: 'Inter Tight',
      fallbacks: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif',
    },
    code: {
      family: 'JetBrains Mono',
      fallbacks: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
  },
  radius: {base: 8, multiplier: 1.15},
  tokens: {
    '--color-accent': ['#0E6B55', '#5BE0AC'],
    '--color-background-body': ['#FBFAF6', '#0A0D0C'],
    '--color-background-surface': ['#FFFFFF', '#111514'],
    '--color-background-card': ['#FFFFFF', '#151A18'],
    '--color-background-muted': ['#F2F0E9', '#171D1B'],
    '--color-border': ['#DED9CA', '#2B3431'],
    '--color-border-emphasized': ['#CFCBBB', '#3A4541'],
    '--color-text-primary': ['#101613', '#F1F4F1'],
    '--color-text-secondary': ['#5A635D', '#9CA8A2'],
  },
});

export type SiteTheme = typeof siteTheme;
