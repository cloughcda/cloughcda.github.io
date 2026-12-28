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
  searchSuggestionsHeading: string;
  searchZeroHint: string;
  searchSuggestions: string[];
  themeToggleLabel: string;
  langSwitchLabel: string;
  languageLabel: string;
  externalNewTab: string;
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
    aboutLink: string;
    methodLink: string;
    exploreHeading: string;
    referencesHeading: string;
    goodreadsLabel: string;
    languagesHeading: string;
    externalNote: string;
    copyright: string;
  };
  booksUi: {
    filterAriaLabel: string;
    allLabel: string;
    readTimeSuffix: string;
    readSummaryCta: string;
    goodreadsListingLabel: string;
    studyCompanionNote: string;
  };
  caseStudyUi: {
    compositeBadge: string;
    sourcedBadge: string;
    sourceBlockHeading: string;
    eventDateLabel: string;
    methodLabel: string;
    referencesLabel: string;
  };
  glossaryGroups: Record<
    'core-framework' | 'text-and-discourse' | 'power-and-society' | 'research-and-change',
    string
  >;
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
    searchShortcutLabel: 'Search (Ctrl+K)',
    searchPlaceholder: 'Search concepts, books, case studies...',
    searchTitle: 'Search CloughCDA',
    searchClose: 'Close search',
    searchDevNotice:
      'Search index is generated during production builds. Run npm run build and npm run preview to query Pagefind locally.',
    searchSuggestionsHeading: 'Popular topics',
    searchZeroHint: 'Try one of these topics instead:',
    searchSuggestions: ['hegemony', 'naturalisation', 'marketisation', 'research method', 'layoff memo'],
    themeToggleLabel: 'Toggle light and dark theme',
    langSwitchLabel: 'ID — Switch language to Bahasa Indonesia',
    languageLabel: 'Language',
    externalNewTab: 'opens in a new tab',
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
      aboutLink: 'About & Editorial Note',
      methodLink: 'Research Method & Evolution',
      exploreHeading: 'Explore',
      referencesHeading: 'External Links',
      goodreadsLabel: 'Goodreads — Community book listings',
      languagesHeading: 'Language Editions',
      externalNote: 'External links open in a new tab.',
      copyright: 'CloughCDA · Independent Educational Study Companion on Fairclough’s CDA.',
    },
    booksUi: {
      filterAriaLabel: 'Filter books by publication year',
      allLabel: 'All',
      readTimeSuffix: 'min read',
      readSummaryCta: 'Read summary & citations',
      goodreadsListingLabel: 'Community book listings',
      studyCompanionNote:
        'Study companion note: This guide summarizes the first edition cited above. Always verify exact page numbers and edition details against your own copy before submitting formal academic citations.',
    },
    caseStudyUi: {
      compositeBadge: 'Illustrative Composite',
      sourcedBadge: 'Sourced Real-World Case',
      sourceBlockHeading: 'Primary Source, Date & Method',
      eventDateLabel: 'Event / Publication Date',
      methodLabel: 'Analytical Method',
      referencesLabel: 'Primary References',
    },
    glossaryGroups: {
      'core-framework': 'Core Framework',
      'text-and-discourse': 'Text & Discourse',
      'power-and-society': 'Power & Society',
      'research-and-change': 'Change & Analysis',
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
    searchShortcutLabel: 'Cari (Ctrl+K)',
    searchPlaceholder: 'Cari konsep, buku, studi kasus...',
    searchTitle: 'Cari di CloughCDA',
    searchClose: 'Tutup pencarian',
    searchDevNotice:
      'Indeks pencarian dibuat saat build produksi. Jalankan npm run build lalu npm run preview untuk mencoba Pagefind secara lokal.',
    searchSuggestionsHeading: 'Topik populer',
    searchZeroHint: 'Coba salah satu topik berikut:',
    searchSuggestions: ['hegemoni', 'naturalisasi', 'marketisasi', 'metode riset', 'RUU Pilkada'],
    themeToggleLabel: 'Ganti tema terang atau gelap',
    langSwitchLabel: 'EN — Ganti bahasa ke English',
    languageLabel: 'Bahasa',
    externalNewTab: 'terbuka di tab baru',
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
      aboutLink: 'Tentang & Catatan Redaksi',
      methodLink: 'Metode Riset & Evolusi',
      exploreHeading: 'Jelajahi',
      referencesHeading: 'Tautan Eksternal',
      goodreadsLabel: 'Goodreads — Daftar buku komunitas',
      languagesHeading: 'Edisi Bahasa',
      externalNote: 'Tautan eksternal terbuka di tab baru.',
      copyright: 'CloughCDA · Pendamping Belajar Independen AWK Norman Fairclough.',
    },
    booksUi: {
      filterAriaLabel: 'Saring buku berdasarkan tahun terbit',
      allLabel: 'Semua',
      readTimeSuffix: 'menit baca',
      readSummaryCta: 'Baca ringkasan & sitasi',
      goodreadsListingLabel: 'Daftar buku komunitas',
      studyCompanionNote:
        'Catatan pendamping belajar: Ringkasan ini merujuk edisi pertama pada kotak sitasi di atas. Selalu periksa nomor halaman dan rincian edisi sesuai buku pegangan Anda sebelum menyusun sitasi akademik resmi.',
    },
    caseStudyUi: {
      compositeBadge: 'Contoh Komposit Ilustratif',
      sourcedBadge: 'Studi Kasus Bersumber Nyata',
      sourceBlockHeading: 'Sumber Primer, Tanggal & Metode',
      eventDateLabel: 'Tanggal Peristiwa / Terbit',
      methodLabel: 'Metode Analisis',
      referencesLabel: 'Rujukan Primer',
    },
    glossaryGroups: {
      'core-framework': 'Kerangka Inti',
      'text-and-discourse': 'Teks & Wacana',
      'power-and-society': 'Kuasa & Masyarakat',
      'research-and-change': 'Perubahan & Analisis',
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
