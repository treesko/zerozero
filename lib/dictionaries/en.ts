export function dictionary() {
  return {
    brand: 'ZEROZERO ACCOUNTING',
    legalName: 'ZEROZERO ACCOUNTING L.L.C.',
    slogan: 'Precision. Clarity. Confidence.',
    metaTitle: 'Accountant in Pristina for Foreign Companies | ZEROZERO',
    metaDescription: 'Accountant in Pristina for foreign-owned companies in Kosovo: VAT, payroll, tax declarations and business registration. English, Turkish and Albanian.',
    metaKeywords: [
      'accounting Kosovo', 'accountant Prishtina', 'bookkeeping Kosovo',
      'tax filings Kosovo', 'TAK', 'VAT Kosovo', 'payroll Kosovo',
      'business registration Kosovo', 'audit Kosovo', 'financial expertise',
      'court-appointed financial expert', 'salary calculator Kosovo',
      'VAT calculator Kosovo', 'tax deadlines Kosovo', 'ZEROZERO ACCOUNTING',
    ],
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      tools: 'Tools',
      salaryCalc: 'Salary Calculator',
      vatCalc: 'VAT Calculator',
      deadlines: 'Deadline Calendar',
      resources: 'Resources',
      faq: 'FAQ',
      contact: 'Contact',
      cta: 'Book a Consultation',
      call: 'Call',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      badge: 'Precision. Clarity. Confidence.',
      title: 'Accounting that turns numbers into clear decisions.',
      subtitle: 'Accountant in Pristina for companies with foreign owners in Kosovo: accounting, VAT, payroll, tax declarations, business registration and financial expertise. We work with you in English, Turkish and Albanian.',
      primaryCta: 'Book a Free Consultation',
      servicesCta: 'See Our Services',
      secondaryCta: 'Learn More About Me',
    },
    heroCard: {
      label: 'Next deadline',
      then: 'Then',
      viewAll: 'See the deadline calendar →',
      today: 'Today',
      tomorrow: 'Tomorrow',
      inDays: 'In {n} days',
    },
    highlights: [
      'Certified Accountant',
      'Court-Appointed Financial Expert',
      'Filings on time',
      'First consultation free',
    ],
    services: {
      title: 'Our Services',
      intro: 'From bookkeeping to financial expertise, we give you complete financial clarity.',
      items: [
        {
          title: 'Accounting',
          desc: 'Orderly, accurate books, month after month.',
          subs: ['Bookkeeping', 'Purchase and sales ledgers', 'Annual financial statements'],
        },
        {
          title: 'Taxes and TAK filings',
          desc: 'Accurate filings on time, without delays or penalties.',
          subs: ['VAT', 'Payroll tax', 'Withholding tax (rent etc.)', 'Quarterly and annual returns', 'VAT refunds'],
        },
        {
          title: 'Payroll and contributions',
          desc: 'Calculation and filing of salaries and pension contributions.',
          subs: ['Payroll list', 'Filing with TAK and Trust', 'Hiring through Superpuna'],
        },
        {
          title: 'Business registration and activation',
          desc: 'From registration to your first working day.',
          subs: ['Registration with KBRA', 'Activation with TAK', 'Guidance for getting started'],
        },
        {
          title: 'Audit',
          desc: 'Independent review of your books and financial statements.',
          subs: [] as string[],
        },
        {
          title: 'Financial advisory',
          desc: 'Clear advice on business decisions, taxes and liquidity.',
          subs: [] as string[],
        },
        {
          title: 'Financial expertise',
          desc: 'Financial expert reports for courts and parties, by a court-appointed financial expert.',
          subs: [] as string[],
        },
      ],
    },
    about: {
      title: 'Why ZEROZERO ACCOUNTING?',
      p1: 'ZEROZERO ACCOUNTING was founded by Hafiz Bajraktari, a certified accountant and court-appointed financial expert. Our goal is simple: every business owner should have orderly books, filings on time and numbers they understand.',
      p2: 'With us you work directly, without intermediaries. We remind you of deadlines, explain every obligation and stand by you at every step, from opening your business to the annual financial statements.',
      bullets: [
        { title: 'Precision', desc: 'every entry and every filing is checked carefully.' },
        { title: 'Clarity', desc: 'your numbers are explained simply, without unnecessary jargon.' },
        { title: 'Trust', desc: 'you work directly with a certified professional.' },
      ],
    },
    credential: {
      name: 'Hafiz Bajraktari',
      role: 'CEO · Certified Accountant · Court-Appointed Financial Expert',
      company: 'ZEROZERO ACCOUNTING · Prishtina',
    },
    process: {
      title: 'How does working with us start?',
      intro: 'Four simple steps, no complications.',
      steps: [
        { title: 'Contact us', desc: 'call us, write to us or fill in the form.' },
        { title: 'Meeting', desc: 'we talk at our office or by phone about your business and your needs.' },
        { title: 'Offer', desc: 'you get a clear offer, based on the size and volume of the work.' },
        { title: 'We start', desc: 'we take over your books and filings and remind you of every deadline.' },
      ],
    },
    industries: {
      title: 'We serve every line of business',
      intro: 'We work with sole proprietors, limited liability companies and organisations from every sector, across Kosovo.',
      items: ['Trade', 'Hospitality', 'Construction', 'Transport', 'Services', 'Education', 'Tourism', 'Manufacturing', 'Sports'],
      more: 'and many more',
    },
    resources: {
      title: 'Resources and Tips',
      intro: 'Free tools and practical guidance from our team.',
      readMore: 'Read more',
      exploreAll: 'Explore all resources →',
      openTool: 'Open the tool →',
      tools: {
        salary: { title: 'Salary Calculator', desc: 'Calculate net or gross salary at the current rates.' },
        vat: { title: 'VAT Calculator', desc: 'Calculate the net amount, VAT and total at 18% or 8%.' },
        deadlines: { title: 'Tax Deadline Calendar', desc: 'Filing deadlines for every month.' },
      },
    },
    contact: {
      title: 'Let’s Talk About Your Numbers',
      intro: 'Tell us a little about your business and we will contact you for a free consultation.',
      fields: { name: 'Name*', company: 'Company', email: 'Email*', phone: 'Phone', size: 'Company size', message: 'Message*' },
      sizePlaceholder: 'Select',
      sizeOptions: ['1 to 5 employees', '6 to 20 employees', '21 to 50 employees', '51 to 200 employees', 'Over 200 employees'],
      checkbox: 'I agree to the privacy policy',
      submit: 'Send Message',
      sending: 'Preparing...',
      success: 'Thank you! Your email app has opened with the message ready for info@zerozero-ks.com. Press "Send" so that it reaches us.',
      error: 'The message could not be prepared. Write to us directly at info@zerozero-ks.com or call us on 049 140 450.',
      mailSubject: 'Consultation request from the website',
      errors: {
        name: 'Please enter your name',
        email: 'Please enter your email',
        emailInvalid: 'Please enter a valid email',
        message: 'Please enter your message',
        agree: 'Please agree to the privacy policy',
      },
      placeholders: {
        name: 'First and last name',
        company: 'Company name',
        email: 'email@example.com',
        phone: '+383 44 123 456',
        message: 'Tell us about your business and how we can help...',
      },
      info: {
        title: 'Find us here',
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        hours: 'Office hours',
        hoursValue: 'Monday to Friday, 09:00 to 17:00',
        openMaps: 'Open in Google Maps',
        mapTitle: 'Map of the ZEROZERO ACCOUNTING office',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      linksTitle: 'Website',
      toolsTitle: 'Tools',
      contactTitle: 'Contact',
    },
    calculator: {
      metaTitle: 'Kosovo Salary Calculator: Gross to Net | ZEROZERO ACCOUNTING',
      metaDescription: 'Calculate gross to net or net to gross salary in Kosovo. Free calculator for payroll tax and pension contributions, with examples and no registration.',
      metaKeywords: ['salary calculator Kosovo', 'payroll calculator Kosovo', 'gross salary', 'net salary', 'gross to net', 'net to gross', 'payroll tax Kosovo', 'pension contributions Kosovo'],
      h1: 'Kosovo Salary Calculator: Gross to Net and Net to Gross',
      intro: [
        'Calculate your net salary from gross, or your gross salary from net, quickly and easily with the free ZEROZERO ACCOUNTING calculator.',
        'The calculator follows the Kosovo payroll tax system and lets you calculate for a primary or secondary employer, with or without pension contributions.',
        'Free to use, no registration.',
      ],
      gross: {
        title: 'What are gross salary and net salary?',
        paragraphs: [
          'Gross salary is the salary amount before the employee pension contribution and payroll tax are deducted.',
          'Net salary is the amount the employee receives after those deductions.',
          'The difference between gross and net depends on the pension contributions and the tax that apply in the specific case.',
        ],
      },
      how: {
        title: 'How is salary calculated in Kosovo?',
        intro: 'A salary calculation in Kosovo includes pension contributions and payroll tax.',
        pensionTitle: 'Pension contributions',
        pensionIntro: 'The calculator uses these rates:',
        pension: ['5% pension contribution from the employee.', '5% pension contribution from the employer.'],
        pensionNote: 'The employee contribution is deducted from the gross salary. The employer contribution is an additional cost for the employer.',
        taxTitle: 'Payroll tax',
        taxIntro: 'For the primary employer, the calculator uses these tax brackets:',
        tax: ['0% up to €250.', '8% on the part from €250 to €450.', '10% on the part above €450.'],
        taxNote: 'For a secondary employer, a flat 10% applies to the full taxable income, as implemented in the calculator.',
      },
      employer: {
        title: 'Primary and secondary employer: the difference',
        paragraphs: [
          'Primary and secondary employers are treated differently when payroll tax is calculated.',
          'For this reason, choose the category that matches the employment relationship.',
        ],
      },
      can: {
        title: 'What can you calculate?',
        intro: 'With the ZEROZERO ACCOUNTING salary calculator you can:',
        items: [
          'Calculate net salary from gross.',
          'Calculate gross salary from net.',
          'Calculate the employee pension contribution.',
          'Calculate the employer pension contribution.',
          'Calculate payroll tax.',
          'Run calculations for a primary or secondary employer.',
          'Use the option with or without pension contributions.',
        ],
      },
      examples: {
        title: 'Gross and net salary examples',
        note: 'Monthly amounts with 5% + 5% pension contributions, calculated with this calculator.',
        columns: ['Employer', 'Gross salary', 'Net salary', 'Total employer cost'],
        rows: [
          ['Primary', '€500.00', '€456.50', '€525.00'],
          ['Primary', '€784.80', '€700.00', '€824.04'],
          ['Primary', '€800.00', '€713.00', '€840.00'],
          ['Primary', '€1,000.00', '€884.00', '€1,050.00'],
          ['Secondary', '€500.00', '€427.50', '€525.00'],
        ],
      },
      faqTitle: 'Frequently asked questions',
      faq: [
        { question: 'How do I calculate net salary from gross in Kosovo?', answer: 'Enter the gross salary in the calculator and choose the relevant settings. The calculator shows the net salary after the pension contribution and payroll tax are deducted.' },
        { question: 'How do I calculate gross salary from net?', answer: 'Choose net to gross, enter the net salary you want to receive, and the calculator works out the corresponding gross amount.' },
        { question: 'How much is the pension contribution in Kosovo?', answer: 'With the standard settings of the calculator, the pension contribution is 5% from the employee and 5% from the employer.' },
        { question: 'How much is payroll tax in Kosovo?', answer: 'The calculator uses the 0%, 8% and 10% brackets for the primary employer and a 10% rate for a secondary employer, according to its settings.' },
        { question: 'What is the difference between a primary and a secondary employer?', answer: 'The difference lies in how payroll tax is applied. The calculator lets you choose the relevant category.' },
        { question: 'Can I calculate a salary without pension contributions?', answer: 'Yes. The calculator has an option with or without pension contributions. Use it only in cases where it is appropriate.' },
        { question: 'Is the salary calculator free?', answer: 'Yes. The ZEROZERO ACCOUNTING calculator is free and needs no registration.' },
        { question: 'Can I use the calculator for my employees\' salaries?', answer: 'Yes. You can use it for individual, indicative calculations. For monthly payroll lists and filings with TAK, you can ask ZEROZERO ACCOUNTING for professional services.' },
      ],
      services: {
        title: 'Do you run a business and need professional payroll management?',
        intro: 'ZEROZERO ACCOUNTING provides professional accounting and financial administration services for businesses in Kosovo.',
        listIntro: 'Our services include:',
        items: [
          'Preparing and calculating payroll lists.',
          'Calculating payroll tax and pension contributions.',
          'Filing tax obligations with TAK.',
          'Managing financial documentation.',
          'Financial and tax advisory.',
        ],
        button: 'CONTACT ZEROZERO ACCOUNTING',
        phone: 'Phone',
        email: 'Email',
        website: 'Website',
      },
      sources: {
        title: 'Official sources',
        links: [
          { label: 'Tax Administration of Kosovo (TAK)', href: 'https://www.atk-ks.org/en/' },
          { label: 'Tax legislation on the TAK website (Albanian)', href: 'https://www.atk-ks.org/legjislacioni/ligjet/' },
          { label: 'Official Gazette of the Republic of Kosovo', href: 'https://gzk.rks-gov.net/' },
          { label: 'Kosovo Pension Savings Trust', href: 'https://trusti.org/en/' },
        ],
        author: 'This content is prepared and reviewed by ZEROZERO ACCOUNTING, a provider of professional accounting and financial advisory services in Kosovo.',
      },
    },
    tvsh: {
      "metaTitle": "Kosovo VAT Calculator: 18% and 8% | ZEROZERO ACCOUNTING",
      "metaDescription": "Calculate 18% or 8% VAT in Kosovo from the net amount, from the total including VAT or from the VAT amount itself. Free, with examples and PDF.",
      "metaKeywords": [
        "VAT calculator Kosovo",
        "Kosovo VAT",
        "VAT 18%",
        "VAT 8%",
        "net amount from total",
        "TVSH calculator",
        "VAT registration",
        "voluntary VAT registration"
      ],
      "h1": "Kosovo VAT Calculator: Net, VAT and Total",
      "intro": [
        "Enter any one of the three amounts (net, VAT or total) and the calculator finds the other two.",
        "Choose the standard 18% rate or the reduced 8% rate. Free, no registration."
      ],
      "how": {
        "title": "How is VAT calculated?",
        "intro": "The formula depends on the amount you have. The examples use 18%; for 8% replace 1.18 with 1.08 and 0.18 with 0.08.",
        "ways": [
          {
            "title": "From the net amount (excluding VAT)",
            "formula": "VAT = Net × 0.18, Total = Net + VAT",
            "text": "Use this when you know the price without VAT and want to know what the customer pays."
          },
          {
            "title": "From the total (including VAT)",
            "formula": "Net = Total / 1.18, VAT = Total minus Net",
            "text": "Use this when you have the final price. Do not subtract 18% from the total: the 18% is calculated on the net amount."
          },
          {
            "title": "From the VAT amount",
            "formula": "Net = VAT / 0.18, Total = Net + VAT",
            "text": "Use this when you only know the VAT and want the net amount and the total."
          }
        ]
      },
      "examples": {
        "title": "Practical examples at 18% and 8%",
        "note": "Calculated with this calculator. The \"From\" column shows the amount that is known.",
        "columns": [
          "Rate",
          "From",
          "Net",
          "VAT",
          "Total"
        ],
        "rows": [
          [
            "18%",
            "Net",
            "€100.00",
            "€18.00",
            "€118.00"
          ],
          [
            "18%",
            "Total",
            "€84.75",
            "€15.25",
            "€100.00"
          ],
          [
            "18%",
            "VAT",
            "€100.00",
            "€18.00",
            "€118.00"
          ],
          [
            "8%",
            "Net",
            "€100.00",
            "€8.00",
            "€108.00"
          ],
          [
            "8%",
            "Total",
            "€92.59",
            "€7.41",
            "€100.00"
          ],
          [
            "18%",
            "Total",
            "€847.46",
            "€152.54",
            "€1,000.00"
          ]
        ]
      },
      "faqTitle": "Common VAT questions",
      "faq": [
        {
          "question": "What is the VAT rate in Kosovo?",
          "answer": "The standard rate is 18%. The reduced 8% rate applies only to goods and services defined by law."
        },
        {
          "question": "When do I have to register for VAT?",
          "answer": "VAT registration is compulsory when a business’s turnover within the calendar year exceeds the threshold of €30,000. Businesses with turnover below this threshold may register voluntarily. From registration, the business charges VAT on its invoices and declares it to TAK every month."
        },
        {
          "question": "How do I find the net amount from a total that includes VAT?",
          "answer": "Divide the total by 1.18 for the 18% rate, or by 1.08 for the 8% rate. The VAT is the total minus the net amount."
        },
        {
          "question": "Why can I not just subtract 18% from the total?",
          "answer": "Because the 18% is calculated on the net amount. For €100.00 including VAT the net amount is €84.75, not €82.00."
        },
        {
          "question": "How do I know whether 18% or 8% applies to my sale?",
          "answer": "It depends on the kind of goods or service under the VAT law. If you are not sure, check before you invoice."
        },
        {
          "question": "When is VAT declared and paid?",
          "answer": "The return and payment for the previous month are due by the 20th of the following month. When the date falls on a weekend or public holiday, it moves to the next working day."
        },
        {
          "question": "Why might my invoice differ by 1 cent from the calculator?",
          "answer": "The calculator works on a single amount. An invoice with several lines may round VAT line by line, so the total can differ slightly."
        },
        {
          "question": "Does this result replace an invoice or a filing with TAK?",
          "answer": "No. The result and the PDF are for information only."
        }
      ],
      "links": {
        "deadlines": "Tax Deadline Calendar",
        "salary": "Salary Calculator"
      },
      "services": {
        "title": "Need help with VAT?",
        "intro": "ZEROZERO ACCOUNTING looks after your business VAT:",
        "items": [
          "Accounting and purchase and sales ledgers",
          "VAT filing with TAK",
          "VAT refunds",
          "Tax advisory"
        ],
        "button": "CONTACT ZEROZERO ACCOUNTING"
      },
      "sources": {
        "title": "Official sources",
        "author": "This content is prepared and reviewed by ZEROZERO ACCOUNTING, a provider of professional accounting and financial advisory services in Kosovo.",
        "links": [
          {
            "label": "Tax Administration of Kosovo (TAK)",
            "href": "https://www.atk-ks.org/en/"
          },
          {
            "label": "Tax legislation on the TAK website (Albanian)",
            "href": "https://www.atk-ks.org/legjislacioni/ligjet/"
          },
          {
            "label": "Official Gazette of the Republic of Kosovo",
            "href": "https://gzk.rks-gov.net/"
          }
        ]
      }
    },
    deadlines: {
      metaTitle: 'Tax Deadline Calendar | ZEROZERO ACCOUNTING',
      metaDescription: 'Tax deadlines in Kosovo for this month and the next two: VAT, payroll tax, withholding tax and annual returns, with dates moved for weekends and holidays.',
      h1: 'Tax Deadline Calendar',
      intro: 'Filing and payment deadlines with TAK for this month and the next two. When a deadline falls on a weekend or a public holiday, we show the date it moves to.',
      next: 'Next deadline',
      passed: 'Passed',
      empty: 'No deadlines this month.',
      cta: 'Contact us about your filings',
      disclaimer: 'This calendar is for information only. For your specific case, contact ZEROZERO ACCOUNTING.',
    },
    faq: {
      title: 'Frequently Asked Questions',
      intro: 'Find answers to common questions about our services.',
      items: [
        { question: 'What services does ZEROZERO ACCOUNTING offer?', answer: 'Accounting and bookkeeping, tax filings with TAK, payroll and contributions, business registration and activation, audit, financial advisory and financial expertise.' },
        { question: 'How much does accounting cost?', answer: 'The price depends on the size of the business and the volume of work. New businesses get a favourable price at the start. Call us or visit our office for an exact offer.' },
        { question: 'How does working with us start?', answer: 'Contact us by phone, email or through the form. After a short conversation we give you an offer and start with your books and filings.' },
        { question: 'Can you help me open a business?', answer: 'Yes. We take care of the registration with KBRA, the activation with TAK and the steps needed for the business to start working properly.' },
        { question: 'Do you help with hiring through Superpuna?', answer: 'Yes. We help you with every step of applying and hiring through the Superpuna platform, as well as with the related filings with TAK.' },
        { question: 'Do you prepare VAT refund requests?', answer: 'Yes. We prepare the request, submit it online to TAK and follow it until it is completed.' },
        { question: 'What is financial expertise?', answer: 'It is a professional analysis of financial records, requested by a court or by the parties, to clarify amounts, payments or obligations in a case.' },
        { question: 'Do you work with businesses outside Prishtina?', answer: 'Yes. We work with businesses across Kosovo. You can bring your documents to our office or send them to us electronically.' },
        { question: 'When are the filing deadlines?', answer: 'You can find the main deadlines in the Tax Deadline Calendar on our website, updated when a deadline falls on a weekend or a public holiday.' },
      ],
    },
    team: {
      credentialShort: "Certified Accountant",
      badge: 'Your Partner',
      title: 'Meet Hafiz Bajraktari',
      intro: 'The founder of ZEROZERO ACCOUNTING and your accounting partner.',
      metaTitle: 'Hafiz Bajraktari, Certified Accountant | ZEROZERO ACCOUNTING',
      metaDescription: 'Hafiz Bajraktari, founder and CEO of ZEROZERO ACCOUNTING in Prishtina: certified accountant and court-appointed financial expert. Works directly with clients.',
      metaKeywords: ['Hafiz Bajraktari', 'ZEROZERO ACCOUNTING', 'certified accountant Kosovo', 'financial expert Kosovo', 'accountant Prishtina'],
      members: [
        {
          name: 'Hafiz Bajraktari',
          role: 'CEO and Founder',
          bio: 'I founded ZEROZERO ACCOUNTING because I believe every business owner deserves clear, honest and timely financial guidance. As a certified accountant and court-appointed financial expert, I work directly with each client to understand their needs and help them make decisions with confidence. My approach is simple: I treat every business as if it were my own.',
          credentials: ['Certified Accountant', 'Court-Appointed Financial Expert'],
        },
      ],
      valuesTitle: 'My Commitment to You',
      valuesIntro: 'The principles I bring to every client relationship.',
      values: [
        { title: 'Precision', desc: 'Every number matters. Every entry and filing is checked carefully, so you can trust your financial data completely.' },
        { title: 'Clarity', desc: 'No jargon, no confusion. I explain everything in plain language, so you always understand your financial position.' },
        { title: 'Trust', desc: 'You work directly with a certified professional, without intermediaries. Your success is our success.' },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      metaTitle: 'Privacy Policy | ZEROZERO ACCOUNTING',
      p1: 'We respect your privacy. This website does not collect personal data beyond the information you voluntarily submit through our contact form. We use your details solely to respond to inquiries. We do not sell or share your data with third parties. If you would like your information deleted, please contact us.',
      p2: 'This page is provided for informational purposes and may be updated from time to time.',
    },
    resourcesData: [
      {
        slug: '5-accounting-mistakes-small-businesses-make',
        title: '5 Accounting Mistakes Small Businesses Make',
        excerpt: 'Avoid these common pitfalls to keep finances clean.',
        content:
          'Small businesses often move fast and accounting can lag behind. Common mistakes include mixing personal and business expenses, skipping monthly reconciliations, delaying invoicing, ignoring cash flow forecasts, and not documenting processes. Put a lightweight, consistent monthly close in place, keep receipts digitized, and review key figures like gross margin every month.',
      },
      {
        slug: 'how-to-prepare-for-year-end-taxes',
        title: 'How to Prepare for Year-End Taxes',
        excerpt: 'A simple checklist to file smoothly and on time.',
        content:
          'Start early with organized books, reconcile all accounts, collect the documents you need, and make sure payroll and contractor records are accurate. Review fixed asset purchases, capture eligible deductions, and check the tax deadline calendar. A quick pre-close review with your advisor avoids surprises and keeps your filing efficient.',
      },
      {
        slug: 'what-your-financial-statements-are-really-telling-you',
        title: 'What Your Financial Statements Are Really Telling You',
        excerpt: 'Read your numbers like a business owner, not just an accountant.',
        content:
          'Your income statement shows performance, your balance sheet shows health, and your cash flow statement shows reality. Track trends, not just absolute values. Segment revenue, understand unit economics, and monitor leading indicators. Meeting monthly with a simple dashboard brings clarity and better decisions.',
      },
    ],
  }
}
