// Text of the "Business Setup" page in all languages.
// DRAFT: the Turkish and German texts must be checked by native speakers before publishing.
import type { Locale } from './site'

export type BusinessSetupCopy = {
  navLabel: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  h1: string
  subtitle: string
  doTitle: string
  doItems: string[]
  whyTitle: string
  why: Array<{ title: string; text: string }>
  howTitle: string
  steps: string[]
  faqTitle: string
  faq: Array<{ question: string; answer: string }>
  ctaTitle: string
  ctaText: string
  consultButton: string
  whatsappButton: string
  whatsappMessage: string
  emailButton: string
  breadcrumb: string
}

export const BUSINESS_SETUP: Record<Locale, BusinessSetupCopy> = {
  sq: {
    navLabel: 'Hap Biznes',
    metaTitle: 'Hapja e Biznesit në Kosovë | ZEROZERO ACCOUNTING',
    metaDescription:
      'Hapni dhe menaxhoni biznesin në Kosovë me një partner. Regjistrim biznesi, kontabilitet, tatime dhe paga në shqip, anglisht dhe turqisht.',
    keywords: ['hapje biznesi Kosovë', 'regjistrim biznesi ARBK', 'biznes për të huaj Kosovë', 'SH.P.K. Kosovë', 'kontabilitet Prishtinë'],
    h1: 'Hapni biznesin tuaj në Kosovë me besim',
    subtitle:
      'Regjistrim i biznesit, kontabilitet, tatime dhe paga në një vend. Ne e menaxhojmë procesin, ju përqendroheni te biznesi.',
    doTitle: 'Çfarë bëjmë',
    doItems: [
      'Regjistrimi i biznesit në ARBK',
      'Përgatitja e dokumentacionit dhe autorizimeve',
      'Regjistrimi tatimor, përfshirë TVSH kur kërkohet',
      'Hapja dhe organizimi i kontabilitetit',
      'Pagat dhe deklarimet mujore',
      'Konsultime tatimore dhe biznesi',
      'Mbështetje pas regjistrimit, ndryshime të kompanisë dhe mbyllje',
    ],
    whyTitle: 'Pse ZEROZERO ACCOUNTING?',
    why: [
      { title: 'Një pikë kontakti.', text: 'Nuk keni nevojë të kërkoni disa kompani për ta hapur dhe menaxhuar biznesin.' },
      { title: 'Komunikim i qartë.', text: 'Punojmë në shqip, anglisht dhe turqisht, nga mesazhi i parë deri te raportet mujore.' },
      { title: 'Njohje lokale.', text: 'Kontabilist i certifikuar dhe ekspert gjyqësor financiar, me përvojë të përditshme në rregullat tatimore dhe të kompanive në Kosovë.' },
      { title: 'Çmim transparent.', text: 'E dini koston para se të fillojmë.' },
    ],
    howTitle: 'Si funksionon?',
    steps: [
      'Konsultë fillestare falas',
      'Përgatisim dokumentet',
      'Regjistrimi i biznesit',
      'Setup tatimor dhe bankar',
      'Kontabilitet mujor, paga dhe deklarime tatimore',
    ],
    faqTitle: 'Pyetje të shpeshta',
    faq: [
      { question: 'Mund të hapë një i huaj biznes në Kosovë?', answer: 'Po. Investitorët e huaj mund të regjistrojnë biznes në Kosovë dhe ne ju udhëheqim me dokumentet e nevojshme për situatën tuaj.' },
      { question: 'Duhet të jem në Kosovë për regjistrim?', answer: 'Varet nga rasti. Na kontaktoni dhe do t’ju shpjegojmë opsionet për situatën tuaj.' },
      { question: 'Cilën formë kompanie të zgjedh?', answer: 'Shumica e investitorëve të huaj zgjedhin shoqërinë me përgjegjësi të kufizuar (SH.P.K.). Ju ndihmojmë t’i krahasoni opsionet para se të vendosni.' },
      { question: 'Çfarë ndodh pas regjistrimit?', answer: 'Mbeten detyrimet mujore si libra, paga dhe deklarime tatimore. I marrim përsipër edhe ato.' },
    ],
    ctaTitle: 'Na tregoni idenë tuaj',
    ctaText: 'Na tregoni idenë tuaj të biznesit dhe do t’ju përgjigjemi me hapat, dokumentet dhe koston.',
    consultButton: 'Kërko Konsultim',
    whatsappButton: 'Shkruani në WhatsApp',
    whatsappMessage: 'Përshëndetje, dua të hap biznes në Kosovë.',
    emailButton: 'Dërgoni email',
    breadcrumb: 'Hap Biznes',
  },
  en: {
    navLabel: 'Business Setup',
    metaTitle: 'Foreign-Owned Company Setup in Kosovo | ZEROZERO ACCOUNTING',
    metaDescription:
      'Register and run a company with foreign owners in Kosovo: business registration, accounting, VAT, payroll and tax declarations in English, Turkish and Albanian.',
    keywords: ['company registration Kosovo', 'start a business in Kosovo', 'KBRA registration', 'foreign investors Kosovo', 'accounting Prishtina'],
    h1: 'Start Your Business in Kosovo with Confidence',
    subtitle:
      'Business registration, accounting, VAT, payroll and tax declarations for companies with foreign owners in Kosovo. We work in English, Turkish and Albanian and manage the process, so you can focus on your business.',
    doTitle: 'What we do',
    doItems: [
      'Company registration with the Kosovo Business Registration Agency (KBRA)',
      'Preparing documents and authorizations',
      'Tax registration, including VAT where required',
      'Setting up and organizing your accounting',
      'Payroll and monthly declarations',
      'Tax consulting and business advice',
      'Support after registration, company changes and closure',
    ],
    whyTitle: 'Why ZEROZERO ACCOUNTING?',
    why: [
      { title: 'One point of contact.', text: 'You do not need to search for several companies to open and run your business.' },
      { title: 'Clear communication.', text: 'We work with you in English, Turkish and Albanian, from the first message to the monthly reports.' },
      { title: 'Local expertise.', text: 'Certified accountant and court-appointed financial expert, with daily experience in Kosovo tax and company rules.' },
      { title: 'Transparent pricing.', text: 'You know the cost before we start.' },
    ],
    howTitle: 'How it works',
    steps: [
      'Free initial consultation',
      'We prepare the documents',
      'Company registration',
      'Tax and bank setup',
      'Monthly accounting, payroll and tax declarations',
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { question: 'Can a foreigner open a company in Kosovo?', answer: 'Yes. Foreign investors can register a business in Kosovo, and we guide you through the documents required for your situation.' },
      { question: 'Do I need to be in Kosovo to register?', answer: 'It depends on your case. Contact us and we will explain the options for your situation.' },
      { question: 'Which company type is right for me?', answer: 'Most foreign investors choose a limited liability company (SH.P.K.). We help you compare the options before you decide.' },
      { question: 'What happens after the company is registered?', answer: 'You still have monthly obligations such as bookkeeping, payroll and tax declarations. We take care of these as well.' },
    ],
    ctaTitle: 'Tell us about your idea',
    ctaText: 'Tell us about your business idea and we will reply with the steps, documents and cost.',
    consultButton: 'Book a Consultation',
    whatsappButton: 'Message us on WhatsApp',
    whatsappMessage: 'Hello, I would like to start a business in Kosovo.',
    emailButton: 'Send an email',
    breadcrumb: 'Business Setup',
  },
  tr: {
    navLabel: 'Şirket Kuruluşu',
    metaTitle: "Kosova'da Yabancı Sermayeli Şirket Kuruluşu | ZEROZERO ACCOUNTING",
    metaDescription:
      "Kosova'da yabancı sermayeli şirketinizi kurun ve yönetin: şirket kaydı, muhasebe, KDV (TVSH), bordro ve vergi beyannameleri. Türkçe, İngilizce ve Arnavutça.",
    keywords: ["Kosova'da şirket kuruluşu", "Kosova'da şirket kurmak", 'ARBK şirket kaydı', "Kosova'da yabancı yatırımcı", 'Priştine muhasebe'],
    h1: "Kosova'da İşinizi Güvenle Kurun",
    subtitle:
      "Kosova'da yabancı sermayeli şirketler için şirket kaydı, muhasebe, KDV (TVSH), bordro ve vergi beyannameleri. Türkçe, İngilizce ve Arnavutça çalışıyor, süreci biz yönetiyoruz, siz işinize odaklanın.",
    doTitle: 'Hizmetlerimiz',
    doItems: [
      'Kosova İşletme Kayıt Ajansı (ARBK) nezdinde şirket kuruluşu',
      'Belgelerin ve yetkilendirmelerin hazırlanması',
      'Vergi kaydı ve gerekli durumlarda KDV (TVSH) kaydı',
      'Muhasebenin kurulması ve düzenlenmesi',
      'Bordro ve aylık beyannameler',
      'Vergi danışmanlığı ve iş danışmanlığı',
      'Kuruluş sonrası destek, şirket değişiklikleri ve kapanış işlemleri',
    ],
    whyTitle: 'Neden ZEROZERO ACCOUNTING?',
    why: [
      { title: 'Tek muhatap.', text: 'İşinizi kurmak ve yönetmek için birden fazla firma aramanıza gerek yok.' },
      { title: 'Net iletişim.', text: 'Size Türkçe, İngilizce ve Arnavutça hizmet veriyoruz, ilk mesajdan aylık raporlara kadar.' },
      { title: 'Yerel uzmanlık.', text: 'Sertifikalı muhasebeci ve mahkeme tarafından atanan mali bilirkişi olarak Kosova vergi ve şirket mevzuatında günlük deneyim.' },
      { title: 'Şeffaf fiyat.', text: 'Başlamadan önce maliyeti bilirsiniz.' },
    ],
    howTitle: 'Nasıl çalışıyoruz?',
    steps: [
      'Ücretsiz ön görüşme',
      'Belgelerin hazırlanması',
      'Şirket kaydı',
      'Vergi ve banka işlemleri',
      'Aylık muhasebe, bordro ve vergi beyannameleri',
    ],
    faqTitle: 'Sık sorulan sorular',
    faq: [
      { question: "Yabancı biri Kosova'da şirket kurabilir mi?", answer: "Evet. Yabancı yatırımcılar Kosova'da işletme kaydı yaptırabilir. Durumunuza göre gerekli belgeler konusunda size yol göstereriz." },
      { question: "Kayıt için Kosova'da bulunmam gerekir mi?", answer: 'Bu, her durumda farklıdır. Bizimle iletişime geçin, durumunuza uygun seçenekleri açıklayalım.' },
      { question: 'Hangi şirket türü bana uygun?', answer: 'Yabancı yatırımcıların çoğu limited şirket (SH.P.K.) tercih ediyor. Karar vermeden önce seçenekleri birlikte karşılaştırırız.' },
      { question: 'Şirket kurulduktan sonra neler yapılması gerekir?', answer: 'Defter tutma, bordro ve vergi beyannameleri gibi aylık yükümlülükler devam eder. Bunları da biz üstleniriz.' },
    ],
    ctaTitle: 'İş fikrinizi anlatın',
    ctaText: 'İş fikrinizi bize anlatın, size adımları, gerekli belgeleri ve maliyeti iletelim.',
    consultButton: 'Danışmanlık Talep Edin',
    whatsappButton: "WhatsApp'tan yazın",
    whatsappMessage: "Merhaba, Kosova'da şirket kurmak istiyorum.",
    emailButton: 'E-posta gönderin',
    breadcrumb: 'Şirket Kuruluşu',
  },
  de: {
    navLabel: 'Unternehmensgründung',
    metaTitle: 'Firmengründung im Kosovo | ZEROZERO ACCOUNTING',
    metaDescription:
      'Gründen und führen Sie Ihr Unternehmen im Kosovo mit einem Partner. Firmengründung, Buchhaltung, Steuern und Lohn auf Englisch, Türkisch und Albanisch.',
    keywords: ['Firmengründung Kosovo', 'Unternehmen gründen Kosovo', 'Handelsregister Kosovo ARBK', 'ausländische Investoren Kosovo', 'Buchhaltung Prishtina'],
    h1: 'Gründen Sie Ihr Unternehmen im Kosovo mit Zuversicht',
    subtitle:
      'Firmengründung, Buchhaltung, Steuern und Lohnabrechnung an einem Ort. Wir steuern den Prozess, Sie konzentrieren sich auf Ihr Geschäft.',
    doTitle: 'Was wir tun',
    doItems: [
      'Firmengründung bei der kosovarischen Agentur für Unternehmensregistrierung (ARBK)',
      'Vorbereitung der Unterlagen und Genehmigungen',
      'Steuerliche Registrierung, einschließlich MwSt., wo erforderlich',
      'Einrichtung und Organisation Ihrer Buchhaltung',
      'Lohnabrechnung und monatliche Erklärungen',
      'Steuer- und Unternehmensberatung',
      'Unterstützung nach der Gründung, Änderungen der Gesellschaft und Liquidation',
    ],
    whyTitle: 'Warum ZEROZERO ACCOUNTING?',
    why: [
      { title: 'Ein Ansprechpartner.', text: 'Sie müssen nicht mehrere Firmen suchen, um Ihr Unternehmen zu gründen und zu führen.' },
      { title: 'Klare Kommunikation.', text: 'Wir arbeiten mit Ihnen auf Englisch, Türkisch und Albanisch, von der ersten Nachricht bis zu den Monatsberichten.' },
      { title: 'Lokale Expertise.', text: 'Zertifizierter Buchhalter und gerichtlich bestellter Finanzsachverständiger, mit täglicher Erfahrung in den Steuer- und Gesellschaftsregeln des Kosovo.' },
      { title: 'Transparente Preise.', text: 'Sie kennen die Kosten, bevor wir beginnen.' },
    ],
    howTitle: 'So funktioniert es',
    steps: [
      'Kostenloses Erstgespräch',
      'Wir bereiten die Unterlagen vor',
      'Firmengründung',
      'Einrichtung bei Steuerbehörde und Bank',
      'Monatliche Buchhaltung, Lohnabrechnung und Steuererklärungen',
    ],
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      { question: 'Kann ein Ausländer im Kosovo ein Unternehmen gründen?', answer: 'Ja. Ausländische Investoren können im Kosovo ein Unternehmen registrieren, und wir führen Sie durch die Unterlagen, die für Ihre Situation erforderlich sind.' },
      { question: 'Muss ich für die Registrierung im Kosovo sein?', answer: 'Das hängt vom Einzelfall ab. Kontaktieren Sie uns, und wir erklären Ihnen die Möglichkeiten für Ihre Situation.' },
      { question: 'Welche Gesellschaftsform ist die richtige für mich?', answer: 'Die meisten ausländischen Investoren wählen die Gesellschaft mit beschränkter Haftung (SH.P.K.). Wir helfen Ihnen, die Optionen zu vergleichen, bevor Sie sich entscheiden.' },
      { question: 'Was passiert nach der Registrierung des Unternehmens?', answer: 'Es bleiben monatliche Pflichten wie Buchführung, Lohnabrechnung und Steuererklärungen. Auch diese übernehmen wir.' },
    ],
    ctaTitle: 'Erzählen Sie uns von Ihrer Idee',
    ctaText: 'Erzählen Sie uns von Ihrer Geschäftsidee, und wir antworten mit den Schritten, Unterlagen und Kosten.',
    consultButton: 'Beratung anfragen',
    whatsappButton: 'Schreiben Sie uns auf WhatsApp',
    whatsappMessage: 'Guten Tag, ich möchte im Kosovo ein Unternehmen gründen.',
    emailButton: 'E-Mail senden',
    breadcrumb: 'Unternehmensgründung',
  },
}
