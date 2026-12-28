export const defaultLang = 'en' as const;
export const languages = {
  en: 'English',
  tr: 'Türkçe',
} as const;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    // Navigation
    'nav.experience': 'Experience',
    'nav.projects': 'Case Studies',
    'nav.certifications': 'Certifications',
    'nav.skills': 'Skills',
    'nav.education': 'Education',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.resume': 'Resume',
    'nav.blog': 'Blog',
    'nav.cv': 'Resume',

    // Hero & Badges
    'hero.badge.open': 'Open to opportunities',
    'hero.cta.contact': 'Get in touch',
    'hero.cta.work': 'View Case Studies',
    'hero.cta.resume': 'View Full Resume',
    'hero.cta.blog': 'Engineering Blog',
    'hero.record.title': 'INTEGRATION & API ARCHITECTURE · HIGHLIGHTS',
    'hero.focus.label': 'Core Integration & Engineering Focus',

    // Side Projects / Ventures
    'about.sideProjects.title': 'Ventures, Open Source & Studio',
    'about.sideProjects.badge': 'Founder & Open Source',
    'about.sideProjects.visit': 'Visit',

    // Section Titles & Subtitles
    'section.experience.eyebrow': '01 · Experience',
    'section.experience.title': 'Career & Impact',
    'section.experience.sub':
      'Designing scalable enterprise integrations, API platforms, event-driven backends, and cloud systems across Europe and Turkey.',
    'section.projects.eyebrow': '02 · Selected Work',
    'section.projects.title': 'Featured Case Studies',
    'section.projects.sub':
      'Deep dives into API-led integrations, serverless microservices, event-driven pipelines, and measurable engineering outcomes.',
    'section.certifications.eyebrow': '03 · Credentials',
    'section.certifications.title': 'Licenses & Certifications',
    'section.certifications.sub':
      'Verified MuleSoft, Salesforce, and CI/CD credentials backing hands-on enterprise integration delivery.',
    'section.skills.eyebrow': '04 · Stack',
    'section.skills.title': 'Technical Skills & Ecosystem',
    'section.skills.sub':
      'API protocols, integration patterns, security standards, cloud platforms, databases, and observability tools I work with daily.',
    'section.education.eyebrow': '05 · Education',
    'section.education.title': 'Education',
    'section.education.sub': 'Academic foundation in computer engineering.',
    'section.about.eyebrow': '06 · Profile',
    'section.about.title': 'About Me',
    'section.contact.eyebrow': '07 · Connect',
    'section.contact.title': 'Let’s build something reliable together.',
    'section.contact.sub':
      'Whether you are looking for a Senior Integration & API Engineer, have a complex systems integration challenge, or want to discuss event-driven cloud architecture.',

    // Common labels
    'common.present': 'Present',
    'common.fulltime': 'Full-time',
    'common.contract': 'Contract',
    'common.internship': 'Internship',
    'common.founder': 'Founder',
    'common.viewCredential': 'Verify Credential',
    'common.challenge': 'The Challenge',
    'common.contribution': 'What I Built',
    'common.outcome': 'Business & Tech Impact',
    'common.copied': 'Copied to clipboard!',
    'common.copyEmail': 'Copy email',
    'common.sendEmail': 'Send an email',
    'common.downloadPdf': 'Download PDF',
    'common.systemTheme': 'System',
    'common.lightTheme': 'Light',
    'common.darkTheme': 'Dark',
    'common.themeToggle': 'Toggle color scheme',
    'common.langSwitch': 'Switch language',
    'common.menuOpen': 'Open menu',
    'common.menuClose': 'Close menu',
    'common.backToTop': 'Back to top',
    'common.allRightsReserved': 'All rights reserved.',
    'common.builtWith': 'Engineered with Astro & SLDS Cosmos tokens.',

    // 404
    '404.title': '404 · Page Not Found',
    '404.heading': 'Record not found in database',
    '404.sub': 'The URL you requested does not exist or has been archived.',
    '404.backHome': 'Return to Homepage',

    // Blog
    'blog.eyebrow': 'Engineering Blog',
    'blog.title': 'Deep-Dive Engineering Articles',
    'blog.sub':
      'Architectural write-ups, open-source Salesforce & full-stack tools, and production lessons learned.',
    'blog.readArticle': 'Read article',
    'blog.readingTime': '{min} min read',
    'blog.backToBlog': 'All articles',
    'blog.viewSource': 'View Source on GitHub',
    'blog.copyCode': 'Copy code',
    'blog.copied': 'Copied',
    'blog.copyFailed': 'Copy failed',
    'blog.empty': 'No articles published yet.',
    'blog.tableRegion': 'Article data table',
    'blog.sidebar.label': 'Documentation & Articles navigation',
    'blog.sidebar.toggle': 'Pages & Sections',
    'blog.sidebar.search': 'Filter pages & sections...',
    'blog.sidebar.noResults': 'No matching pages or sections.',
    'blog.sidebar.onThisPage': 'On this page',
    'blog.sidebar.allArticles': 'All Articles & Guides',
    'blog.sidebar.sections': 'Sections ({count})',
    'blog.pagination.prev': 'Previous',
    'blog.pagination.next': 'Next',

    // Resume
    'resume.eyebrow': 'Curriculum Vitae · Engineering Track Record',
    'resume.title': 'Resume & Case Studies',
    'resume.sub':
      'Senior Integration & API Engineer track record — REST/SOAP APIs, OAuth 2.0 & API security, event-driven & AI agent integrations, featured case studies, and verified credentials.',
    'resume.jumpLabel': 'Jump to section',
  },
  tr: {
    // Navigation
    'nav.experience': 'Deneyim',
    'nav.projects': 'Örnek Projeler',
    'nav.certifications': 'Sertifikalar',
    'nav.skills': 'Yetenekler',
    'nav.education': 'Eğitim',
    'nav.about': 'Hakkımda',
    'nav.contact': 'İletişim',
    'nav.resume': 'Özgeçmiş',
    'nav.blog': 'Blog',
    'nav.cv': 'Özgeçmiş',

    // Hero & Badges
    'hero.badge.open': 'Yeni fırsatlara açık',
    'hero.cta.contact': 'İletişime Geç',
    'hero.cta.work': 'Projeleri İncele',
    'hero.cta.resume': 'Özgeçmişi İncele',
    'hero.cta.blog': 'Mühendislik Blogu',
    'hero.record.title': 'ENTEGRASYON VE API MİMARİSİ · ÖNE ÇIKANLAR',
    'hero.focus.label': 'Temel Entegrasyon ve Mühendislik Odağı',

    // Side Projects / Ventures
    'about.sideProjects.title': 'Girişimler, Açık Kaynak ve Stüdyo',
    'about.sideProjects.badge': 'Kurucu & Açık Kaynak',
    'about.sideProjects.visit': 'İncele',

    // Section Titles & Subtitles
    'section.experience.eyebrow': '01 · Deneyim',
    'section.experience.title': 'Kariyer ve Başarılar',
    'section.experience.sub':
      'Avrupa ve Türkiye genelinde ölçeklenebilir kurumsal entegrasyonlar, API platformları, olay güdümlü backend ve bulut sistemleri.',
    'section.projects.eyebrow': '02 · Seçilmiş İşler',
    'section.projects.title': 'Örnek Vaka Analizleri',
    'section.projects.sub':
      'API odaklı entegrasyonlar, sunucusuz mikroservisler, olay güdümlü veri hatları ve somut mühendislik çıktıları.',
    'section.certifications.eyebrow': '03 · Yetkinlikler',
    'section.certifications.title': 'Lisanslar ve Sertifikalar',
    'section.certifications.sub':
      'Kurumsal entegrasyon deneyimini destekleyen doğrulanmış MuleSoft, Salesforce ve CI/CD sertifikaları.',
    'section.skills.eyebrow': '04 · Teknoloji Seti',
    'section.skills.title': 'Teknik Yetenekler ve Ekosistem',
    'section.skills.sub':
      'Günlük projelerimde kullandığım API protokolleri, entegrasyon kalıpları, güvenlik standartları, bulut platformları ve izleme araçları.',
    'section.education.eyebrow': '05 · Eğitim',
    'section.education.title': 'Eğitim',
    'section.education.sub': 'Bilgisayar mühendisliği akademik temeli.',
    'section.about.eyebrow': '06 · Profil',
    'section.about.title': 'Hakkımda',
    'section.contact.eyebrow': '07 · İletişim',
    'section.contact.title': 'Birlikte güvenilir sistemler kuralım.',
    'section.contact.sub':
      'Kıdemli bir Entegrasyon ve API Mühendisi arıyorsanız, karmaşık bir sistem entegrasyonu projeniz varsa ya da olay güdümlü bulut mimarisi üzerine konuşmak isterseniz bana her zaman ulaşabilirsiniz.',

    // Common labels
    'common.present': 'Günümüz',
    'common.fulltime': 'Tam zamanlı',
    'common.contract': 'Sözleşmeli',
    'common.internship': 'Staj',
    'common.founder': 'Kurucu',
    'common.viewCredential': 'Sertifikayı Doğrula',
    'common.challenge': 'Problem / Zorluk',
    'common.contribution': 'Yaptığım Çalışma',
    'common.outcome': 'İş ve Teknik Etkisi',
    'common.copied': 'Panoya kopyalandı!',
    'common.copyEmail': 'E-postayı kopyala',
    'common.sendEmail': 'E-posta gönder',
    'common.downloadPdf': 'PDF İndir',
    'common.systemTheme': 'Sistem',
    'common.lightTheme': 'Açık',
    'common.darkTheme': 'Koyu',
    'common.themeToggle': 'Tema değiştir',
    'common.langSwitch': 'Dili değiştir',
    'common.menuOpen': 'Menüyü aç',
    'common.menuClose': 'Menüyü kapat',
    'common.backToTop': 'Başa dön',
    'common.allRightsReserved': 'Tüm hakları saklıdır.',
    'common.builtWith': 'Astro ve SLDS Cosmos tasarım tokenları ile geliştirildi.',

    // 404
    '404.title': '404 · Sayfa Bulunamadı',
    '404.heading': 'Veritabanında kayıt bulunamadı',
    '404.sub': 'İstediğiniz URL mevcut değil veya arşive kaldırılmış.',
    '404.backHome': 'Ana Sayfaya Dön',

    // Blog
    'blog.eyebrow': 'Mühendislik Blogu',
    'blog.title': 'Teknik Mühendislik Yazıları',
    'blog.sub':
      'Açık kaynak Salesforce ve full-stack araçlar, sistem mimarisi incelemeleri ve üretim ortamı deneyimleri.',
    'blog.readArticle': 'Yazıyı oku',
    'blog.readingTime': '{min} dk okuma',
    'blog.backToBlog': 'Tüm yazılar',
    'blog.viewSource': 'GitHub’da Kaynak Kodunu İncele',
    'blog.copyCode': 'Kodu kopyala',
    'blog.copied': 'Kopyalandı',
    'blog.copyFailed': 'Kopyalanamadı',
    'blog.empty': 'Henüz yayınlanmış yazı bulunmuyor.',
    'blog.tableRegion': 'Yazı veri tablosu',
    'blog.sidebar.label': 'Dokümantasyon ve Yazı Gezgini',
    'blog.sidebar.toggle': 'Sayfalar ve Bölümler',
    'blog.sidebar.search': 'Sayfa veya bölüm ara...',
    'blog.sidebar.noResults': 'Eşleşen sayfa veya bölüm bulunamadı.',
    'blog.sidebar.onThisPage': 'Bu sayfada',
    'blog.sidebar.allArticles': 'Tüm Yazılar ve Rehberler',
    'blog.sidebar.sections': 'Bölümler ({count})',
    'blog.pagination.prev': 'Önceki',
    'blog.pagination.next': 'Sonraki',

    // Resume
    'resume.eyebrow': 'Özgeçmiş · Mühendislik Kariyeri',
    'resume.title': 'Özgeçmiş ve Vaka Analizleri',
    'resume.sub':
      'Kıdemli Entegrasyon ve API Mühendisi kariyer özeti — REST/SOAP API’ler, OAuth 2.0 ve API güvenliği, olay güdümlü ve yapay zekâ ajanı entegrasyonları, vaka analizleri ve doğrulanmış sertifikalar.',
    'resume.jumpLabel': 'Bölüme git',
  },
} as const;

export type UIKey = keyof (typeof ui)[typeof defaultLang];
