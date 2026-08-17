/**
 * Semantic design tokens synced from the Tsai Travel web artifact
 * (artifacts/tsai-travel/src/index.css).
 */

const colors = {
  light: {
    // Legacy aliases (kept for backward compatibility)
    text: '#092544',
    tint: '#f26430',

    // Core surfaces
    background: '#f8f6f1',
    foreground: '#092544',

    // Cards / elevated surfaces
    card: '#fbfaf7',
    cardForeground: '#092544',

    // Primary action color (buttons, links, active states)
    primary: '#f26430',
    primaryForeground: '#ffffff',

    // Secondary / less-emphasis interactive surfaces
    secondary: '#f1ede5',
    secondaryForeground: '#092544',

    // Muted / subdued elements (dividers, timestamps, placeholders)
    muted: '#e9e5dc',
    mutedForeground: '#5b6a7c',

    // Accent highlights (badges, selected items, focus rings)
    accent: '#f7a27f',
    accentForeground: '#092544',

    // Destructive actions (delete, error states)
    destructive: '#b53f1d',
    destructiveForeground: '#ffffff',

    // Borders and input outlines
    border: '#ddd7ca',
    input: '#ddd7ca',

    // Brand extras
    navy: '#092544',
    navyForeground: '#f8f6f1',
    navyMuted: 'rgba(248, 246, 241, 0.62)',
    overlay: 'rgba(9, 37, 68, 0.45)',
    success: '#3c7a52',
    successSurface: '#e2ece3',
  },

  // Border radius (in px). Synced from the web artifact's --radius (.5rem).
  radius: 8,
};

export default colors;
