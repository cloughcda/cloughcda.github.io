export type Lang = 'en' | 'id';

export const SITE_URL = 'https://cloughcda.github.io';

export const FAIRCLOUGH_URLS = {
  wikipedia: 'https://en.wikipedia.org/wiki/Norman_Fairclough',
  goodreads: 'https://www.goodreads.com/author/list/345425.Norman_Fairclough',
  googleScholar: 'https://scholar.google.com/citations?user=v_YEleIAAAAJ&hl=en',
} as const;

export const FAIRCLOUGH_SAME_AS: string[] = [
  FAIRCLOUGH_URLS.wikipedia,
  FAIRCLOUGH_URLS.goodreads,
  FAIRCLOUGH_URLS.googleScholar,
];

export type StaticRouteKey =
  | 'home'
  | 'start-here'
  | 'framework'
  | 'method'
  | 'fairclough'
  | 'books'
  | 'case-studies'
  | 'glossary'
  | 'about';

export type CollectionRouteKey = 'books' | 'case-studies' | 'glossary';

export const STATIC_ROUTES: Record<StaticRouteKey, Record<Lang, string>> = {
  home: { en: '/', id: '/id/' },
  'start-here': { en: '/start-here/', id: '/id/start-here/' },
  framework: { en: '/framework/', id: '/id/framework/' },
  method: { en: '/framework/method/', id: '/id/framework/method/' },
  fairclough: { en: '/fairclough/', id: '/id/fairclough/' },
  books: { en: '/books/', id: '/id/books/' },
  'case-studies': { en: '/case-studies/', id: '/id/case-studies/' },
  glossary: { en: '/glossary/', id: '/id/glossary/' },
  about: { en: '/about/', id: '/id/about/' },
};

export function ensureTrailingSlash(pathname: string): string {
  if (!pathname.startsWith('/')) {
    pathname = `/${pathname}`;
  }
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function toAbsoluteUrl(pathname: string): string {
  return `${SITE_URL}${ensureTrailingSlash(pathname)}`;
}

export function getStaticPath(key: StaticRouteKey, lang: Lang): string {
  return STATIC_ROUTES[key][lang];
}

export function getCollectionPath(
  collection: CollectionRouteKey,
  slugId: string,
  lang: Lang
): string {
  return lang === 'id'
    ? `/id/${collection}/${slugId}/`
    : `/${collection}/${slugId}/`;
}

export function getStaticAlternatePaths(key: StaticRouteKey): {
  enPath: string;
  idPath: string;
} {
  return {
    enPath: STATIC_ROUTES[key].en,
    idPath: STATIC_ROUTES[key].id,
  };
}

export function getCollectionAlternatePaths<
  T extends { data: { lang: Lang; translationKey: string; slugId: string } }
>(
  collection: CollectionRouteKey,
  translationKey: string,
  entries: T[]
): { enPath: string; idPath: string } {
  const enEntry = entries.find(
    (e) => e.data.translationKey === translationKey && e.data.lang === 'en'
  );
  const idEntry = entries.find(
    (e) => e.data.translationKey === translationKey && e.data.lang === 'id'
  );
  const fallbackSlug = enEntry?.data.slugId ?? idEntry?.data.slugId ?? translationKey;
  return {
    enPath: getCollectionPath(collection, enEntry?.data.slugId ?? fallbackSlug, 'en'),
    idPath: getCollectionPath(collection, idEntry?.data.slugId ?? fallbackSlug, 'id'),
  };
}

const DETAIL_SEO_TITLES: Record<CollectionRouteKey, Record<string, Record<Lang, string>>> = {
  books: {
    'language-and-power': {
      en: 'Language and Power (1989) CDA Summary & Guide | CloughCDA',
      id: 'Language and Power (1989): Ringkasan Buku AWK | CloughCDA',
    },
    'discourse-and-social-change': {
      en: 'Discourse and Social Change (1992) CDA Guide | CloughCDA',
      id: 'Discourse and Social Change (1992) Ulasan AWK | CloughCDA',
    },
    'media-discourse': {
      en: 'Media Discourse (1995) Fairclough Book Guide | CloughCDA',
      id: 'Media Discourse (1995): Ringkasan Buku AWK | CloughCDA',
    },
    'analysing-discourse': {
      en: 'Analysing Discourse (2003) Textual CDA Guide | CloughCDA',
      id: 'Analysing Discourse (2003) Panduan Buku AWK | CloughCDA',
    },
  },
  'case-studies': {
    'passive-voice-news-headlines': {
      en: 'Passive Voice in News Headlines: A CDA Study | CloughCDA',
      id: 'Kalimat Pasif di Judul Berita: Studi Kasus AWK | CloughCDA',
    },
    'corporate-apology-synthetic-personalisation': {
      en: 'Why Corporate Apologies Sound Fake: CDA Study | CloughCDA',
      id: 'Permintaan Maaf Korporasi Palsu: Analisis AWK | CloughCDA',
    },
    'indonesian-ruu-pilkada-headline-framing': {
      en: 'ANTARA vs Kompas: RUU Pilkada CDA Case Study | CloughCDA',
      id: 'ANTARA vs Kompas: Pembingkaian RUU Pilkada AWK | CloughCDA',
    },
    'google-2023-layoff-memo-cda': {
      en: 'Google’s 2023 Layoff Memo: Fairclough CDA Study | CloughCDA',
      id: 'Memo PHK Google 2023: Bedah AWK 3D Fairclough | CloughCDA',
    },
  },
  glossary: {
    'critical-discourse-analysis': {
      en: 'Critical Discourse Analysis (CDA) Explained | CloughCDA',
      id: 'Apa Itu Analisis Wacana Kritis (AWK / CDA)? | CloughCDA',
    },
    'three-dimensional-model': {
      en: 'Fairclough’s Three-Dimensional Model Glossary | CloughCDA',
      id: 'Model Tiga Dimensi Fairclough: Glosarium AWK | CloughCDA',
    },
    'synthetic-personalisation': {
      en: 'Synthetic Personalisation in CDA Explained | CloughCDA',
      id: 'Personalisasi Sintetik dalam AWK Fairclough | CloughCDA',
    },
    intertextuality: {
      en: 'Intertextuality in Fairclough’s CDA Explained | CloughCDA',
      id: 'Intertekstualitas dalam AWK Norman Fairclough | CloughCDA',
    },
    hegemony: {
      en: 'Hegemony in Critical Discourse Analysis Guide | CloughCDA',
      id: 'Hegemoni dalam Analisis Wacana Kritis (AWK) | CloughCDA',
    },
    'technologisation-of-discourse': {
      en: 'Technologisation of Discourse CDA Definition | CloughCDA',
      id: 'Teknologisasi Wacana: Istilah AWK Fairclough | CloughCDA',
    },
    'order-of-discourse': {
      en: 'Order of Discourse in Fairclough’s CDA | CloughCDA',
      id: 'Tatanan Wacana (Order of Discourse) AWK | CloughCDA',
    },
    semiosis: {
      en: 'Semiosis in Fairclough’s CDA Explained | CloughCDA',
      id: 'Semiosis dalam AWK Norman Fairclough | CloughCDA',
    },
    genre: {
      en: 'Genre in Critical Discourse Analysis Guide | CloughCDA',
      id: 'Genre dalam Analisis Wacana Kritis (AWK) | CloughCDA',
    },
    style: {
      en: 'Style in Fairclough’s CDA: Ways of Being | CloughCDA',
      id: 'Gaya (Style) dalam AWK Norman Fairclough | CloughCDA',
    },
    ideology: {
      en: 'Ideology in Critical Discourse Analysis | CloughCDA',
      id: 'Ideologi dalam Analisis Wacana Kritis AWK | CloughCDA',
    },
    naturalisation: {
      en: 'Naturalisation & Common Sense in CDA Guide | CloughCDA',
      id: 'Naturalisasi & Akal Sehat dalam AWK | CloughCDA',
    },
    opacity: {
      en: 'Opacity in Fairclough’s CDA Explained | CloughCDA',
      id: 'Opasitas dalam Analisis Wacana Kritis AWK | CloughCDA',
    },
    marketisation: {
      en: 'Marketisation of Public Discourse in CDA | CloughCDA',
      id: 'Marketisasi Wacana Publik dalam AWK | CloughCDA',
    },
    conversationalisation: {
      en: 'Conversationalisation in Fairclough’s CDA | CloughCDA',
      id: 'Konversasionalisasi dalam AWK Fairclough | CloughCDA',
    },
    recontextualisation: {
      en: 'Recontextualisation in Fairclough’s CDA | CloughCDA',
      id: 'Rekontekstualisasi dalam AWK Fairclough | CloughCDA',
    },
  },
};

export function getDetailSeoTitle(
  collection: CollectionRouteKey,
  translationKey: string,
  fallbackTitle: string,
  lang: Lang
): string {
  const custom = DETAIL_SEO_TITLES[collection]?.[translationKey]?.[lang];
  if (custom) return custom;
  const maxBase = 46;
  const base =
    fallbackTitle.length > maxBase
      ? `${fallbackTitle.slice(0, maxBase - 1).trim()}…`
      : fallbackTitle;
  return `${base} | CloughCDA`;
}
