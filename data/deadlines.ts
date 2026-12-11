// Tax deadlines in Kosovo. Edit here when a deadline changes.
// Keep this file free of imports so the tests in /tests can load it directly.
// `label` is shown on the calendar page, `short` on the small card on the home page.

export type DeadlineLabel = { sq: string; en: string; de: string; tr: string }

// Deadlines that repeat every month, on a fixed day of the month.
export const MONTHLY_DEADLINES: Array<{ id: string; day: number; label: DeadlineLabel; short: DeadlineLabel }> = [
  {
    id: 'payroll',
    day: 15,
    label: {
      sq: 'Tatimi në paga dhe kontributet pensionale për muajin paraprak',
      en: 'Payroll tax and pension contributions for the previous month',
      de: 'Lohnsteuer und Rentenbeiträge für den Vormonat',
      tr: "Önceki ay için maaş vergisi ve emeklilik katkıları",
    },
    short: { sq: 'Tatimi në paga dhe kontributet', en: 'Payroll tax and contributions', de: 'Lohnsteuer und Beiträge', tr: 'Maaş vergisi ve katkılar' },
  },
  {
    id: 'withholding',
    day: 15,
    label: {
      sq: 'Tatimi i mbajtur në burim (qiraja etj.) për muajin paraprak',
      en: 'Withholding tax (rent etc.) for the previous month',
      de: 'Quellensteuer (Miete usw.) für den Vormonat',
      tr: "Önceki ay için stopaj vergisi (kira vb.)",
    },
    short: { sq: 'Tatimi i mbajtur në burim', en: 'Withholding tax', de: 'Quellensteuer', tr: 'Stopaj vergisi' },
  },
  {
    id: 'vat',
    day: 20,
    label: {
      sq: 'Deklarimi dhe pagesa e TVSH për muajin paraprak',
      en: 'VAT return and payment for the previous month',
      de: 'MwSt.-Erklärung und Zahlung für den Vormonat',
      tr: "Önceki ay için KDV beyanı ve ödemesi",
    },
    short: { sq: 'TVSH', en: 'VAT', de: 'MwSt.', tr: 'KDV' },
  },
]

// Deadlines on fixed dates of the year (month is 1 to 12).
export const ANNUAL_DEADLINES: Array<{ id: string; month: number; day: number; label: DeadlineLabel; short: DeadlineLabel }> = [
  ...[1, 4, 7, 10].map((month) => ({
    id: `quarterly-${month}`,
    month,
    day: 15,
    label: {
      sq: 'Pagesat tremujore (biznese individuale dhe korporata)',
      en: 'Quarterly payments (sole proprietors and corporations)',
      de: 'Vierteljährliche Vorauszahlungen (Einzelunternehmen und Kapitalgesellschaften)',
      tr: "Üç aylık ödemeler (şahıs işletmeleri ve şirketler)",
    },
    short: { sq: 'Pagesat tremujore', en: 'Quarterly payments', de: 'Vorauszahlungen', tr: 'Üç aylık ödemeler' },
  })),
  {
    id: 'annual-withholding',
    month: 1,
    day: 31,
    label: {
      sq: 'Deklarata vjetore e mbajtjes në burim',
      en: 'Annual withholding tax return',
      de: 'Jährliche Quellensteuererklärung',
      tr: "Yıllık stopaj vergisi beyanı",
    },
    short: { sq: 'Deklarata vjetore e mbajtjes në burim', en: 'Annual withholding return', de: 'Jährliche Quellensteuererklärung', tr: 'Yıllık stopaj beyanı' },
  },
  {
    id: 'annual-income',
    month: 3,
    day: 31,
    label: {
      sq: 'Deklarata vjetore e tatimit në fitim / të ardhura personale',
      en: 'Annual corporate income tax / personal income tax return',
      de: 'Jährliche Körperschaftsteuer- / Einkommensteuererklärung',
      tr: "Yıllık kurumlar vergisi / gelir vergisi beyanı",
    },
    short: { sq: 'Deklarata vjetore e tatimit', en: 'Annual income tax return', de: 'Jährliche Steuererklärung', tr: 'Yıllık vergi beyanı' },
  },
  {
    id: 'financial-statements-atk',
    month: 3,
    day: 31,
    label: {
      sq: 'Pasqyrat financiare vjetore në ATK',
      en: 'Annual financial statements to TAK',
      de: 'Jahresabschluss an die ATK',
      tr: "Yıllık mali tabloların ATK'ya sunulması",
    },
    short: { sq: 'Pasqyrat financiare (ATK)', en: 'Financial statements (TAK)', de: 'Jahresabschluss (ATK)', tr: 'Mali tablolar (ATK)' },
  },
  {
    id: 'financial-statements-kkrf',
    month: 4,
    day: 30,
    label: {
      sq: 'Pasqyrat financiare vjetore në KKRF',
      en: 'Annual financial statements to KCFR',
      de: 'Jahresabschluss an den KCFR',
      tr: "Yıllık mali tabloların KKRF'ye sunulması",
    },
    short: { sq: 'Pasqyrat financiare (KKRF)', en: 'Financial statements (KCFR)', de: 'Jahresabschluss (KCFR)', tr: 'Mali tablolar (KKRF)' },
  },
]
