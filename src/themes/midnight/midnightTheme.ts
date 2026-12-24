import { defineTheme } from '@astryxdesign/core/theme';
import { neutralTheme } from '@astryxdesign/theme-neutral';

/**
 * Midnight: deep navy surfaces with one teal accent, dark by default with a light mode.
 * Teal marks links, the primary action and the numbers that matter; everything else is
 * navy-tinted neutral. Each colour is [light, dark].
 */
export const midnightTheme = defineTheme({
  name: 'midnight',
  extends: neutralTheme,
  typography: {
    body: { family: 'Plus Jakarta Sans', fallbacks: 'ui-sans-serif, system-ui, sans-serif' },
    heading: {
      family: 'Plus Jakarta Sans',
      fallbacks: 'ui-sans-serif, system-ui, sans-serif',
    },
  },
  tokens: {
    '--font-family-code':
      "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",

    '--color-background-body': ['#F5F7FA', '#0B1220'],
    '--color-background-surface': ['#FFFFFF', '#111A2E'],
    '--color-background-card': ['#FFFFFF', '#0F1729'],
    '--color-background-popover': ['#FFFFFF', '#111A2E'],
    '--color-background-muted': ['#EEF2F7', '#0E1626'],

    '--color-accent': ['#0F766E', '#2DD4BF'],
    '--color-accent-muted': ['#0F766E14', '#2DD4BF1F'],
    '--color-on-accent': ['#FFFFFF', '#04211D'],
    '--color-text-accent': ['#0F766E', '#5EEAD4'],
    '--color-icon-accent': ['#0F766E', '#5EEAD4'],

    '--color-text-primary': ['#0B1220', '#E6EDF7'],
    '--color-text-secondary': ['#4A5A70', '#8FA3BF'],
    '--color-icon-primary': ['#0B1220', '#E6EDF7'],
    '--color-icon-secondary': ['#4A5A70', '#8FA3BF'],

    '--color-border': ['#0B122017', '#8FA3BF29'],
    '--color-border-emphasized': ['#C9D3E0', '#2A3A57'],
    '--color-border-control': ['#C9D3E0', '#2A3A57'],

    // Display sizes: the hero name and the section heads under it.
    '--text-display-1-size': 'clamp(2.5rem, 1.6rem + 2.6vw, 3.5rem)',
    '--text-display-1-leading': '1.05',
    '--text-display-1-weight': '700',
    '--text-display-3-size': 'clamp(1.75rem, 1.2rem + 1.3vw, 2.5rem)',
    '--text-display-3-leading': '1.15',
    '--text-display-3-weight': '700',
  },
  components: {
    button: {
      'size:lg': { minHeight: '44px', paddingInline: '20px' },
    },
    'top-nav-heading': {
      base: { fontSize: '16px', fontWeight: '700' },
    },
    // The project disclosures are tap targets on a phone: give them a full 44px row.
    'collapsible-trigger': {
      base: { minHeight: '44px' },
    },
  },
});
