// SEO texts from "Tekstet SEO ZEROZERO.docx": the home page's logo alt text and the full
// year-end tax article (title tag, meta description, H1, body) in every language.
// The URLs and slugs are not touched here.
import type { Locale } from './site'

export const YEAR_END_SLUG = 'how-to-prepare-for-year-end-taxes'

export type YearEndArticle = {
  title: string // <title>, already ends with the brand
  description: string // meta description
  h1: string
  intro: string
  steps: Array<{ title: string; text: string }>
  outro: string
}

export const LOGO_ALT: Record<Locale, string> = {
  sq: 'Logoja e ZEROZERO ACCOUNTING',
  en: 'ZEROZERO ACCOUNTING logo',
  de: 'Logo von ZEROZERO ACCOUNTING',
  tr: 'ZEROZERO ACCOUNTING logosu',
}

export const YEAR_END_ARTICLE: Record<Locale, YearEndArticle> = {
  sq: {
    title: 'Përgatitja për tatimet e fundvitit në Kosovë | ZEROZERO ACCOUNTING',
    description: 'Listë praktike për bizneset në Kosovë: barazimet, stoqet, pagat, mjetet themelore dhe afatet para mbylljes së vitit tatimor.',
    h1: 'Si të përgatiteni për tatimet e fundvitit',
    intro: 'Mbyllja e vitit shkon më lehtë kur dokumentet janë në rregull para se të afrohen afatet. Kjo listë ju ndihmon të mos harroni hapat kryesorë.',
    steps: [
      { title: 'Barazoni llogaritë', text: 'Krahasoni librat me pasqyrat bankare dhe arkën. Kontrolloni kartelat e klientëve e furnitorëve dhe sqaroni faturat e hapura ose të dyfishta.' },
      { title: 'Regjistroni stoqet', text: 'Numëroni mallrat në fund të vitit dhe regjistroni gjendjen në stoqe deri më 10 janar.' },
      { title: 'Kontrolloni pagat', text: 'Verifikoni që pagat, tatimi i ndalur dhe kontributet pensionale përputhen me deklarimet mujore.' },
      { title: 'Shikoni mjetet themelore', text: 'Mblidhni faturat e blerjeve gjatë vitit dhe kontrolloni llogaritjen e zhvlerësimit.' },
      { title: 'Planifikoni afatet', text: 'Deklarata vjetore tatimore dorëzohet deri më 31 mars të vitit pasues. Mos e lini përgatitjen për javën e fundit.' },
    ],
    outro: 'Keni nevojë për ndihmë me mbylljen e vitit? Na kontaktoni: +383 49 140 450, info@zerozero-ks.com.',
  },
  en: {
    title: 'How to Prepare for Year-End Taxes in Kosovo | ZEROZERO ACCOUNTING',
    description: 'A practical checklist for businesses in Kosovo: reconciliations, stock count, payroll, fixed assets and deadlines before closing the tax year.',
    h1: 'How to prepare for year-end taxes',
    intro: 'Closing the year is easier when your records are in order before the deadlines get close. This checklist covers the main steps.',
    steps: [
      { title: 'Reconcile your accounts', text: 'Compare your books with bank statements and cash. Check customer and supplier balances and clear up open or duplicate invoices.' },
      { title: 'Record your stock', text: 'Count your goods at year end and register the stock balance by 10 January.' },
      { title: 'Check payroll', text: 'Make sure salaries, withheld tax and pension contributions match the monthly declarations.' },
      { title: 'Review fixed assets', text: 'Collect the invoices for assets bought during the year and check the depreciation calculation.' },
      { title: 'Plan for the deadlines', text: 'The annual tax return is due by 31 March of the following year. Do not leave the preparation to the last week.' },
    ],
    outro: 'Need help closing your year? Contact us: +383 49 140 450, info@zerozero-ks.com.',
  },
  de: {
    title: 'Jahresabschluss und Steuern im Kosovo vorbereiten | ZEROZERO ACCOUNTING',
    description: 'Checkliste für Unternehmen im Kosovo: Kontenabstimmung, Inventur, Löhne, Anlagevermögen und Fristen vor dem Abschluss des Steuerjahres.',
    h1: 'So bereiten Sie die Jahressteuer vor',
    intro: 'Der Jahresabschluss gelingt leichter, wenn die Unterlagen vor den Fristen geordnet sind. Diese Checkliste nennt die wichtigsten Schritte.',
    steps: [
      { title: 'Konten abstimmen', text: 'Vergleichen Sie die Bücher mit den Kontoauszügen und der Kasse. Prüfen Sie Kunden- und Lieferantensalden sowie offene oder doppelte Rechnungen.' },
      { title: 'Bestände erfassen', text: 'Führen Sie zum Jahresende eine Inventur durch und erfassen Sie den Warenbestand bis zum 10. Januar.' },
      { title: 'Löhne prüfen', text: 'Gehälter, einbehaltene Steuer und Rentenbeiträge müssen mit den monatlichen Meldungen übereinstimmen.' },
      { title: 'Anlagevermögen prüfen', text: 'Sammeln Sie die Rechnungen der im Jahr gekauften Anlagen und prüfen Sie die Abschreibung.' },
      { title: 'Fristen planen', text: 'Die jährliche Steuererklärung ist bis zum 31. März des Folgejahres einzureichen. Beginnen Sie rechtzeitig.' },
    ],
    outro: 'Brauchen Sie Hilfe beim Jahresabschluss? Kontakt: +383 49 140 450, info@zerozero-ks.com.',
  },
  tr: {
    title: "Kosova'da Yıl Sonu Vergilerine Hazırlık | ZEROZERO ACCOUNTING",
    description: "Kosova'daki işletmeler için kontrol listesi: hesap mutabakatı, stok sayımı, bordro, sabit kıymetler ve vergi yılı kapanış tarihleri.",
    h1: 'Yıl sonu vergilerine nasıl hazırlanılır?',
    intro: 'Belgeler son tarihlerden önce düzenliyse yıl kapanışı daha kolay olur. Bu liste temel adımları özetler.',
    steps: [
      { title: 'Hesapları mutabık hale getirin', text: 'Defterleri banka ekstreleri ve kasa ile karşılaştırın. Müşteri ve tedarikçi bakiyelerini, açık veya mükerrer faturaları kontrol edin.' },
      { title: 'Stokları kaydedin', text: "Yıl sonunda mal sayımı yapın ve stok durumunu 10 Ocak'a kadar kaydedin." },
      { title: 'Bordroyu kontrol edin', text: 'Maaşlar, stopaj vergisi ve emeklilik katkıları aylık beyannamelerle uyumlu olmalıdır.' },
      { title: 'Sabit kıymetleri gözden geçirin', text: 'Yıl içinde alınan varlıkların faturalarını toplayın ve amortisman hesabını kontrol edin.' },
      { title: 'Son tarihleri planlayın', text: 'Yıllık vergi beyannamesi takip eden yılın 31 Mart tarihine kadar verilir. Hazırlığı son haftaya bırakmayın.' },
    ],
    outro: 'Yıl sonu kapanışında yardıma mı ihtiyacınız var? Bize ulaşın: +383 49 140 450, info@zerozero-ks.com.',
  },
}

// Languages where the article has its own text (the others still show English).
export const ARTICLE_HAS_TR = new Set([YEAR_END_SLUG])
