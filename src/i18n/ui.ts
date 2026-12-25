import type { Lang } from './routes';

export interface UILexicon {
  siteName: string;
  tagline: string;
  skipToContent: string;
  navLabel: string;
  mobileMenuLabel: string;
  searchButton: string;
  searchShortcutLabel: string;
  searchPlaceholder: string;
  searchTitle: string;
  searchClose: string;
  searchDevNotice: string;
  themeToggleLabel: string;
  langSwitchLabel: string;
  nav: {
    startHere: string;
    framework: string;
    caseStudies: string;
    books: string;
    glossary: string;
    fairclough: string;
  };
  tldr: {
    badge: string;
    readTimeSuffix: string;
    jumpDefault: string;
  };
  citation: {
    heading: string;
    copy: string;
    copied: string;
    apaLabel: string;
    mlaLabel: string;
  };
  deepDive: {
    badge: string;
    hint: string;
  };
  breadcrumbs: {
    ariaLabel: string;
    home: string;
  };
  footer: {
    about: string;
    exploreHeading: string;
    referencesHeading: string;
    languagesHeading: string;
    verifiedNote: string;
    copyright: string;
  };
  filters: {
    all: string;
    resultsCount: string;
  };
  categories: Record<'Media' | 'Corporate PR' | 'Social Media' | 'Politics', string>;
}

export const UI: Record<Lang, UILexicon> = {
  en: {
    siteName: 'CloughCDA',
    tagline: 'Critical Discourse Analysis, decoded in 3 minutes.',
    skipToContent: 'Skip to main content',
    navLabel: 'Primary navigation',
    mobileMenuLabel: 'Toggle navigation menu',
    searchButton: 'Search',
    searchShortcutLabel: 'Open search (Ctrl+K)',
    searchPlaceholder: 'Search concepts, books, case studies...',
    searchTitle: 'Search CloughCDA',
    searchClose: 'Close search',
    searchDevNotice:
      'Search index is generated during production builds. Run npm run build and npm run preview to query Pagefind locally.',
    themeToggleLabel: 'Toggle light and dark theme',
    langSwitchLabel: 'Switch language to Bahasa Indonesia',
    nav: {
      startHere: 'Start Here',
      framework: '3D Model',
      caseStudies: 'Case Studies',
      books: 'Books',
      glossary: 'Glossary',
      fairclough: 'Fairclough',
    },
    tldr: {
      badge: '60-Second TL;DR',
      readTimeSuffix: 'min read',
      jumpDefault: 'Jump to example',
    },
    citation: {
      heading: 'Cite this work',
      copy: 'Copy Citation',
      copied: 'Copied!',
      apaLabel: 'APA 7th',
      mlaLabel: 'MLA 9th',
    },
    deepDive: {
      badge: 'Academic Deep Dive',
      hint: 'Expand scholarly lineage and citations',
    },
    breadcrumbs: {
      ariaLabel: 'Breadcrumb',
      home: 'Home',
    },
    footer: {
      about:
        'An independent bilingual knowledge hub decoding Norman Fairclough’s Critical Discourse Analysis for fast learners, students, and researchers.',
      exploreHeading: 'Explore',
      referencesHeading: 'Authoritative Profiles',
      languagesHeading: 'Language Editions',
      verifiedNote: 'External academic links open in a new tab.',
      copyright: 'CloughCDA · Educational Knowledge Hub on Norman Fairclough’s CDA.',
    },
    filters: {
      all: 'All',
      resultsCount: 'items',
    },
    categories: {
      Media: 'Media',
      'Corporate PR': 'Corporate PR',
      'Social Media': 'Social Media',
      Politics: 'Politics',
    },
  },
  id: {
    siteName: 'CloughCDA',
    tagline: 'Analisis Wacana Kritis, dipahami dalam 3 menit.',
    skipToContent: 'Langsung ke konten utama',
    navLabel: 'Navigasi utama',
    mobileMenuLabel: 'Buka atau tutup menu navigasi',
    searchButton: 'Cari',
    searchShortcutLabel: 'Buka pencarian (Ctrl+K)',
    searchPlaceholder: 'Cari konsep, buku, studi kasus...',
    searchTitle: 'Cari di CloughCDA',
    searchClose: 'Tutup pencarian',
    searchDevNotice:
      'Indeks pencarian dibuat saat build produksi. Jalankan npm run build lalu npm run preview untuk mencoba Pagefind secara lokal.',
    themeToggleLabel: 'Ganti tema terang atau gelap',
    langSwitchLabel: 'Ganti bahasa ke English',
    nav: {
      startHere: 'Mulai di Sini',
      framework: 'Model 3D',
      caseStudies: 'Studi Kasus',
      books: 'Buku',
      glossary: 'Glosarium',
      fairclough: 'Fairclough',
    },
    tldr: {
      badge: 'Ringkasan 60 Detik',
      readTimeSuffix: 'menit baca',
      jumpDefault: 'Lihat contoh',
    },
    citation: {
      heading: 'Sitasi karya ini',
      copy: 'Salin Sitasi',
      copied: 'Tersalin!',
      apaLabel: 'APA ke-7',
      mlaLabel: 'MLA ke-9',
    },
    deepDive: {
      badge: 'Pendalaman Akademis',
      hint: 'Buka silsilah teori dan rujukan ilmiah',
    },
    breadcrumbs: {
      ariaLabel: 'Jejak navigasi',
      home: 'Beranda',
    },
    footer: {
      about:
        'Pusat pengetahuan dwibahasa independen yang membedah Analisis Wacana Kritis Norman Fairclough untuk pembaca sibuk, mahasiswa, dan peneliti.',
      exploreHeading: 'Jelajahi',
      referencesHeading: 'Profil Otoritatif',
      languagesHeading: 'Edisi Bahasa',
      verifiedNote: 'Tautan akademis eksternal terbuka di tab baru.',
      copyright: 'CloughCDA · Pusat Pengetahuan Edukatif tentang AWK Norman Fairclough.',
    },
    filters: {
      all: 'Semua',
      resultsCount: 'item',
    },
    categories: {
      Media: 'Media',
      'Corporate PR': 'PR Korporat',
      'Social Media': 'Media Sosial',
      Politics: 'Politik',
    },
  },
};
