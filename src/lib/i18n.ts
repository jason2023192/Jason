export const locales = ['zh', 'en', 'id'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'zh';

export const dictionary = {
  zh: {
    nav: {
      about: '關於我們',
      services: '服務',
      faq: '常見問題',
      contact: '聯絡',
      workerForm: '工人申請表',
      employerForm: '僱主需求表',
      admin: '管理後台'
    },
    heroTitle: '專業、可信賴的外傭配對服務',
    heroSubtitle: 'BEELITE 以高標準流程和透明溝通，協助香港家庭快速找到合適外傭。',
    ctaPrimary: '立即尋找外傭',
    ctaSecondary: '工人即時申請',
    trust: ['持牌中介流程', '清晰收費', '多語言支援'],
    processTitle: '4步完成配對',
    process: ['提交需求', '精選配對', '面試確認', '簽約上工']
  },
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      faq: 'FAQ',
      contact: 'Contact',
      workerForm: 'Worker Form',
      employerForm: 'Employer Form',
      admin: 'Admin'
    },
    heroTitle: 'Trusted Domestic Helper Matching for Hong Kong Families',
    heroSubtitle: 'BEELITE delivers professional screening and transparent support from first contact to onboarding.',
    ctaPrimary: 'Find a Helper',
    ctaSecondary: 'Apply as Worker',
    trust: ['Licensed agency process', 'Transparent pricing', 'Multilingual support'],
    processTitle: 'Our 4-Step Process',
    process: ['Submit needs', 'Shortlisted profiles', 'Interview & confirm', 'Contract & onboarding']
  },
  id: {
    nav: {
      about: 'Tentang Kami',
      services: 'Layanan',
      faq: 'FAQ',
      contact: 'Kontak',
      workerForm: 'Form Pekerja',
      employerForm: 'Form Majikan',
      admin: 'Admin'
    },
    heroTitle: 'Jasa Penempatan Pekerja Rumah Tangga yang Tepercaya',
    heroSubtitle: 'BEELITE membantu keluarga Hong Kong mendapatkan pekerja yang tepat dengan proses profesional.',
    ctaPrimary: 'Cari Pekerja',
    ctaSecondary: 'Daftar Sebagai Pekerja',
    trust: ['Proses agen berlisensi', 'Biaya transparan', 'Dukungan multibahasa'],
    processTitle: '4 Langkah Penempatan',
    process: ['Kirim kebutuhan', 'Profil terpilih', 'Wawancara', 'Kontrak & mulai kerja']
  }
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
