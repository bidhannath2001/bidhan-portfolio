export interface PageTheme {
  id: string;
  page: string;
  label: string;
  name: string;
  bgHex: string;
  isLight: boolean;
  textHex: string;
  mutedTextHex: string;
  borderHex: string;
  highlightHex: string;
  navBgHex: string;
  navBorderHex: string;
}

/**
 * Exact 8-page gradual dark-to-light color progression from
 * Dark Espresso (#17130F) to Soft Limestone (#F0E9DD).
 */
export const PAGE_THEMES: readonly PageTheme[] = [
  {
    id: 'home',
    page: '01',
    label: 'HOME',
    name: 'Dark Espresso',
    bgHex: '#17130F',
    isLight: false,
    textHex: '#F0E9DD',
    mutedTextHex: '#B09B84',
    borderHex: 'rgba(214, 198, 175, 0.16)',
    highlightHex: '#D6C6AF',
    navBgHex: 'rgba(23, 19, 15, 0.8)',
    navBorderHex: 'rgba(176, 155, 132, 0.18)',
  },
  {
    id: 'about',
    page: '02',
    label: 'ABOUT',
    name: 'Roasted Umber',
    bgHex: '#282019',
    isLight: false,
    textHex: '#F0E9DD',
    mutedTextHex: '#B09B84',
    borderHex: 'rgba(214, 198, 175, 0.18)',
    highlightHex: '#D6C6AF',
    navBgHex: 'rgba(40, 32, 25, 0.8)',
    navBorderHex: 'rgba(176, 155, 132, 0.2)',
  },
  {
    id: 'work',
    page: '03',
    label: 'MY WORK',
    name: 'Deep Walnut',
    bgHex: '#403126',
    isLight: false,
    textHex: '#F0E9DD',
    mutedTextHex: '#D6C6AF',
    borderHex: 'rgba(214, 198, 175, 0.2)',
    highlightHex: '#F0E9DD',
    navBgHex: 'rgba(64, 49, 38, 0.82)',
    navBorderHex: 'rgba(214, 198, 175, 0.22)',
  },
  {
    id: 'skills',
    page: '04',
    label: 'SKILLS',
    name: 'Smoked Taupe',
    bgHex: '#625044',
    isLight: false,
    textHex: '#F0E9DD',
    mutedTextHex: '#D6C6AF',
    borderHex: 'rgba(240, 233, 221, 0.22)',
    highlightHex: '#F0E9DD',
    navBgHex: 'rgba(98, 80, 68, 0.84)',
    navBorderHex: 'rgba(240, 233, 221, 0.22)',
  },
  {
    id: 'cp',
    page: '05',
    label: 'CP',
    name: 'Warm Mocha',
    bgHex: '#897667',
    isLight: true,
    textHex: '#17130F',
    mutedTextHex: '#282019',
    borderHex: 'rgba(23, 19, 15, 0.16)',
    highlightHex: '#F0E9DD',
    navBgHex: 'rgba(137, 118, 103, 0.84)',
    navBorderHex: 'rgba(23, 19, 15, 0.16)',
  },
  {
    id: 'research',
    page: '06',
    label: 'RESEARCH',
    name: 'Muted Sand',
    bgHex: '#B09B84',
    isLight: true,
    textHex: '#17130F',
    mutedTextHex: '#403126',
    borderHex: 'rgba(23, 19, 15, 0.15)',
    highlightHex: '#282019',
    navBgHex: 'rgba(176, 155, 132, 0.86)',
    navBorderHex: 'rgba(23, 19, 15, 0.15)',
  },
  {
    id: 'journey',
    page: '07',
    label: 'JOURNEY',
    name: 'Champagne Beige',
    bgHex: '#D6C6AF',
    isLight: true,
    textHex: '#17130F',
    mutedTextHex: '#403126',
    borderHex: 'rgba(40, 32, 25, 0.14)',
    highlightHex: '#403126',
    navBgHex: 'rgba(214, 198, 175, 0.88)',
    navBorderHex: 'rgba(40, 32, 25, 0.14)',
  },
  {
    id: 'contact',
    page: '08',
    label: 'CONTACT',
    name: 'Soft Limestone',
    bgHex: '#F0E9DD',
    isLight: true,
    textHex: '#17130F',
    mutedTextHex: '#625044',
    borderHex: 'rgba(40, 32, 25, 0.14)',
    highlightHex: '#625044',
    navBgHex: 'rgba(240, 233, 221, 0.9)',
    navBorderHex: 'rgba(40, 32, 25, 0.14)',
  },
] as const;

export function getPageTheme(sectionId: string): PageTheme {
  return PAGE_THEMES.find((p) => p.id === sectionId) ?? PAGE_THEMES[0];
}
