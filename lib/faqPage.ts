// Text of the "Questions and answers" page (/<lang>/faq) from "Pyetje e pergjigje ZEROZERO.docx".
// h1, questions and answers are the document's text. The meta title/description were written
// to match it (the document gives none).
import type { Locale } from './site'

export type FaqPageCopy = {
  navLabel: string
  metaTitle: string
  metaDescription: string
  h1: string
  faq: Array<{ question: string; answer: string }>
  contactLabel: string
}

export const FAQ_PAGE: Record<Locale, FaqPageCopy> = {
  sq: {
    navLabel: 'Pyetje e përgjigje',
    metaTitle: 'Pyetje e përgjigje për kontabilitetin në Kosovë | ZEROZERO ACCOUNTING',
    metaDescription: 'Përgjigje për çmimin e kontabilistit, hapjen e biznesit nga një i huaj, regjistrimin në TVSH, deklarimet dhe kontabilitetin online në Kosovë.',
    h1: 'Pyetje e përgjigje për kontabilitetin në Kosovë',
    contactLabel: 'Kontakt',
    faq: [
      { question: 'Sa kushton kontabilisti në Kosovë?', answer: 'Çmimi varet nga lloji i biznesit, numri i dokumenteve dhe punëtorëve dhe nëse jeni në TVSH. Na kontaktoni për ofertë.' },
      { question: 'Si hapet biznesi në Kosovë nga një i huaj?', answer: 'Biznesi regjistrohet në ARBK, zakonisht si SH.P.K. ose biznes individual. Duhet dokumenti i identifikimit, p.sh. pasaporta, dhe të dhënat e biznesit. Leja e qëndrimit është procedurë e veçantë. Nëse jeni jashtë Kosovës, na kontaktoni për autorizimin dhe dokumentet.' },
      { question: 'Kur duhet regjistrimi në TVSH?', answer: 'Kur qarkullimi kalon 30.000 € brenda një viti kalendarik. Kërkesa bëhet brenda 15 ditëve nga kalimi i pragut. Lejohet edhe regjistrimi vullnetar. Disa raste, si personat që nuk janë të vendosur në Kosovë, regjistrohen pa marrë parasysh pragun.' },
      { question: 'Cilat deklarime i ka një biznes i ri?', answer: 'Sipas rastit: pagat dhe kontributet pensionale deri më 15 të muajit pasues; TVSH deri më 20, nëse jeni të regjistruar; pagesat tremujore më 15 prill, 15 korrik, 15 tetor dhe 15 janar; deklarata vjetore deri më 31 mars. Kur afati bie në fundjavë ose festë, shtyhet në ditën e parë të punës.' },
      { question: 'A mund të mbahet kontabiliteti online?', answer: 'Po. Dokumentet mund të dërgohen elektronikisht dhe deklarimet bëhen online. Takimet në zyrë në Prishtinë bëhen sipas nevojës.' },
    ],
  },
  en: {
    navLabel: 'Questions and answers',
    metaTitle: 'Questions and Answers About Accounting in Kosovo | ZEROZERO ACCOUNTING',
    metaDescription: 'Answers on accountant fees, how a foreigner can open a business, when VAT registration is required, which declarations apply and online bookkeeping in Kosovo.',
    h1: 'Questions and answers about accounting in Kosovo',
    contactLabel: 'Contact',
    faq: [
      { question: 'How much does an accountant cost in Kosovo?', answer: 'The price depends on the type of business, the number of documents and employees, and VAT status. Contact us for an offer.' },
      { question: 'How can a foreigner open a business in Kosovo?', answer: 'The business is registered with the Kosovo Business Registration Agency (ARBK), usually as a limited liability company (SH.P.K.) or an individual business. You need an identity document, such as a passport, and the business details. A residence permit is a separate procedure. If you are outside Kosovo, contact us about the authorization and documents.' },
      { question: 'Do you work with companies owned by foreigners?', answer: 'Yes. We provide accounting for companies with foreign owners in Kosovo: bookkeeping, VAT, payroll, tax declarations and business registration. We work with you in English, Turkish and Albanian.' },
      { question: 'When is VAT registration required?', answer: 'When turnover exceeds EUR 30,000 within a calendar year. The application is made within 15 days of passing the threshold. Voluntary registration is also possible. Some cases, such as persons not established in Kosovo, must register regardless of the threshold.' },
      { question: 'Which declarations does a new business have?', answer: 'Depending on the case: payroll and pension contributions by the 15th of the following month; VAT by the 20th, if registered; quarterly payments on 15 April, 15 July, 15 October and 15 January; the annual return by 31 March. A deadline on a weekend or holiday moves to the next working day.' },
      { question: 'Can bookkeeping be done online?', answer: 'Yes. Documents can be sent electronically and declarations are filed online. Meetings at our office in Prishtina take place when needed.' },
    ],
  },
  de: {
    navLabel: 'Fragen und Antworten',
    metaTitle: 'Fragen und Antworten zur Buchhaltung im Kosovo | ZEROZERO ACCOUNTING',
    metaDescription: 'Antworten zu Buchhalterkosten, Firmengründung durch Ausländer, Mehrwertsteuerregistrierung, Meldungen neuer Unternehmen und Online-Buchhaltung im Kosovo.',
    h1: 'Fragen und Antworten zur Buchhaltung im Kosovo',
    contactLabel: 'Kontakt',
    faq: [
      { question: 'Was kostet ein Buchhalter im Kosovo?', answer: 'Der Preis hängt von der Art des Unternehmens, der Anzahl der Belege und Mitarbeiter und der Mehrwertsteuerpflicht ab. Fragen Sie uns nach einem Angebot.' },
      { question: 'Wie gründet ein Ausländer ein Unternehmen im Kosovo?', answer: 'Das Unternehmen wird bei der Registrierungsagentur ARBK eingetragen, meist als GmbH (SH.P.K.) oder Einzelunternehmen. Benötigt werden ein Ausweisdokument, zum Beispiel der Reisepass, und die Unternehmensdaten. Die Aufenthaltserlaubnis ist ein eigenes Verfahren. Wenn Sie im Ausland sind, fragen Sie uns nach Vollmacht und Unterlagen.' },
      { question: 'Wann ist die Mehrwertsteuerregistrierung Pflicht?', answer: 'Wenn der Umsatz innerhalb eines Kalenderjahres 30.000 € übersteigt. Der Antrag erfolgt innerhalb von 15 Tagen nach Überschreiten der Grenze. Eine freiwillige Registrierung ist möglich. In manchen Fällen, etwa bei nicht im Kosovo ansässigen Personen, gilt die Pflicht ohne Umsatzgrenze.' },
      { question: 'Welche Meldungen hat ein neues Unternehmen?', answer: 'Je nach Fall: Lohnsteuer und Rentenbeiträge bis zum 15. des Folgemonats; Mehrwertsteuer bis zum 20., falls registriert; Quartalszahlungen am 15. April, 15. Juli, 15. Oktober und 15. Januar; die Jahreserklärung bis zum 31. März. Fällt eine Frist auf ein Wochenende oder einen Feiertag, gilt der nächste Werktag.' },
      { question: 'Kann die Buchhaltung online geführt werden?', answer: 'Ja. Belege können elektronisch gesendet werden und die Meldungen erfolgen online. Termine in unserem Büro in Prishtina finden bei Bedarf statt.' },
    ],
  },
  tr: {
    navLabel: 'Sorular ve cevaplar',
    metaTitle: "Kosova'da Muhasebe Hakkında Sorular ve Cevaplar | ZEROZERO ACCOUNTING",
    metaDescription: "Kosova'da muhasebeci ücreti, yabancıların şirket kurması, zorunlu KDV kaydı, yeni işletmelerin beyannameleri ve online muhasebe hakkında cevaplar.",
    h1: "Kosova'da muhasebe hakkında sorular ve cevaplar",
    contactLabel: 'İletişim',
    faq: [
      { question: "Kosova'da muhasebeci ücreti ne kadar?", answer: 'Ücret, işletme türüne, belge ve çalışan sayısına ve KDV durumuna bağlıdır. Teklif için bize ulaşın.' },
      { question: "Yabancılar Kosova'da nasıl şirket kurar?", answer: "İşletme, Kosova İşletme Kayıt Ajansı'na (ARBK) genellikle limited şirket (SH.P.K.) veya şahıs işletmesi olarak kaydedilir. Pasaport gibi bir kimlik belgesi ve işletme bilgileri gerekir. Oturum izni ayrı bir işlemdir. Kosova dışındaysanız vekaletname ve belgeler için bize ulaşın." },
      { question: 'Yabancı sermayeli şirketlerle çalışıyor musunuz?', answer: "Evet. Kosova'da yabancı sermayeli şirketlere muhasebe hizmeti veriyoruz: defter tutma, KDV (TVSH), bordro, vergi beyannameleri ve şirket kaydı. Size Türkçe, İngilizce ve Arnavutça hizmet veriyoruz." },
      { question: 'KDV kaydı ne zaman zorunludur?', answer: "Ciro bir takvim yılı içinde 30.000 € tutarını aştığında. Başvuru, sınır aşıldıktan sonra 15 gün içinde yapılır. Gönüllü kayıt da mümkündür. Kosova'da yerleşik olmayanlar gibi bazı durumlarda sınır aranmadan kayıt gerekir." },
      { question: 'Yeni bir işletmenin hangi beyannameleri vardır?', answer: "Duruma göre: bordro ve emeklilik katkıları takip eden ayın 15'ine kadar; kayıtlıysanız KDV 20'sine kadar; üç aylık ödemeler 15 Nisan, 15 Temmuz, 15 Ekim ve 15 Ocak; yıllık beyanname 31 Mart'a kadar. Son gün hafta sonu veya tatile denk gelirse ilk iş gününe kayar." },
      { question: 'Muhasebe online tutulabilir mi?', answer: "Evet. Belgeler elektronik olarak gönderilebilir ve beyannameler online verilir. Gerektiğinde Priştine'deki ofisimizde görüşülür." },
    ],
  },
}
