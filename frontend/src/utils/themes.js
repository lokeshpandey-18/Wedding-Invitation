export const THEMES = {
  'royal-maroon': {
    id: 'royal-maroon',
    name: 'Royal Maroon & Gold',
    description: 'Imperial Rajasthani palace aesthetic with deep royal maroon, antique gold and ivory.',
    primary: '#681C2D',
    secondary: '#C5A15B',
    accent: '#FFF9EF',
    bg: '#FFF9EF',
    cardBg: '#FFFFFF',
    textDark: '#39271F',
    textLight: '#FFF9EF',
    bannerBg: '#42121F',
    borderGold: '#C5A15B',
    accentRed: '#B63B2E'
  },
  'ivory-champagne': {
    id: 'ivory-champagne',
    name: 'Ivory & Champagne',
    description: 'Subtle, regal, sophisticated champagne gold on warm ivory silk tones.',
    primary: '#5C4033',
    secondary: '#DCC38A',
    accent: '#FCF8F2',
    bg: '#FCF8F2',
    cardBg: '#FFFFFF',
    textDark: '#33241C',
    textLight: '#FCF8F2',
    bannerBg: '#453229',
    borderGold: '#DCC38A',
    accentRed: '#9E3D34'
  },
  'traditional-red': {
    id: 'traditional-red',
    name: 'Traditional Red & Gold',
    description: 'Classic auspicious Sindoor red, vibrant vermilion, and radiant yellow gold.',
    primary: '#8A141A',
    secondary: '#D4AF37',
    accent: '#FFFBF5',
    bg: '#FFFBF5',
    cardBg: '#FFFFFF',
    textDark: '#2E1114',
    textLight: '#FFFBF5',
    bannerBg: '#5C0D12',
    borderGold: '#D4AF37',
    accentRed: '#B63B2E'
  },
  'rajasthani-royal': {
    id: 'rajasthani-royal',
    name: 'Rajasthani Royal Wedding',
    description: 'Grand royal heritage palette with deep crimson, desert saffron, and regal ochre.',
    primary: '#7A1F3D',
    secondary: '#E07A28',
    accent: '#FFF8F0',
    bg: '#FFF8F0',
    cardBg: '#FFFFFF',
    textDark: '#361822',
    textLight: '#FFF8F0',
    bannerBg: '#4A1124',
    borderGold: '#C5A15B',
    accentRed: '#C23B22'
  },
  'floral-pastel': {
    id: 'floral-pastel',
    name: 'Floral Pastel Wedding',
    description: 'Contemporary elegant floral harmony with blush rose, warm cream, and rose gold.',
    primary: '#6D3843',
    secondary: '#C88A75',
    accent: '#FDF7F4',
    bg: '#FDF7F4',
    cardBg: '#FFFFFF',
    textDark: '#382329',
    textLight: '#FDF7F4',
    bannerBg: '#4E242D',
    borderGold: '#D49E8D',
    accentRed: '#A94442'
  },
  'temple-traditional': {
    id: 'temple-traditional',
    name: 'Temple-Inspired Traditional',
    description: 'Sacred South Indian & Vedic temple style with Kanjeevaram maroon, temple gold and turmeric.',
    primary: '#541212',
    secondary: '#E5A93C',
    accent: '#FFF9EE',
    bg: '#FFF9EE',
    cardBg: '#FFFFFF',
    textDark: '#2D160C',
    textLight: '#FFF9EE',
    bannerBg: '#3B0909',
    borderGold: '#E5A93C',
    accentRed: '#B32D15'
  }
};

export function getTheme(themeId) {
  return THEMES[themeId] || THEMES['royal-maroon'];
}
