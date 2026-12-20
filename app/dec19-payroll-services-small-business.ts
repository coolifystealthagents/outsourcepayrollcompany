export type Dec19Block =
  | { type: 'section'; id: string; heading: string; paragraphs: string[] }
  | { type: 'banner'; eyebrow: string; heading: string; text: string; href: string; label: string }
  | { type: 'table'; id: string; heading: string; columns: string[]; rows: string[][]; after: string[] }
  | { type: 'faq'; id: string; heading: string; items: { question: string; answer: string[] }[] }
  | { type: 'refs'; id: string; heading: string; items: { label: string; url: string }[] };

export const dec19Article = {
  slug: 'payroll-services-small-business',
  title: 'Payroll Services for Small Business',
  metaTitle: 'Payroll Services for Small Business',
  description: 'Focuses on payroll services and software tailored for small businesses, including solutions for single-employee payroll and guidance on selecting cost-effective options.',
  published: '2026-12-19',
  image: '/images/blog/december-19/payroll-services-small-business.webp',
  imageAlt: 'Payroll Services for Small Business guide thumbnail',
  minutes: 7,
  nav: [
    { id: "payroll-needs-of-small-businesses", label: "Payroll Needs of Small Businesses" },
    { id: "best-payroll-software-services-for-small-businesses", label: "Best Payroll Software Services for Small Businesses" },
    { id: "options-for-single-employee-payroll-management", label: "Options for Single Employee Payroll Management" },
    { id: "cost-and-feature-comparisons", label: "Cost and Feature Comparisons" },
    { id: "payroll-plan-price-comparison", label: "Payroll plan price comparison" },
    { id: "tips-for-choosing-payroll-services-for-smbs", label: "Tips for Choosing Payroll Services for SMBs" },
    { id: "faq-payroll-solutions-for-businesses-with-one-employee", label: "FAQ: Payroll Solutions for Businesses With One Employee" },
  ],
  blocks: [
    {
      type: 'section',
      id: "payroll-needs-of-small-businesses",
      heading: "Payroll Needs of Small Businesses",
      paragraphs: [
        "Small business payroll means paying your team the right amount on time. It means sending payroll taxes to the right tax offices. Those offices can be federal, state, or local.",
        "A small team may have simple pay. Still, each paycheck needs careful tax math and clear records. You must file reports and pay what you owe on time.",
        "The IRS says employers must deposit and report payroll taxes. These include income tax, Social Security and Medicare taxes, and federal unemployment tax. A missed filing can cost you fees and time.",
        "Some owners pay one worker. Others mix full-time and part-time staff. Each person can have a different tax setup and pay rate.",
        "Contractors add one more layer. They get a different tax form than regular workers. Ask how each service handles both groups.",
        "Many small firms track paid time off too. They may also offer health or retirement benefits. Each benefit can change how pay is reported and withheld.",
        "Most payroll services cover four jobs. They run accurate pay, file taxes, keep records, and help with rules. Keep those four jobs in mind as you compare options.",
      ],
    },
    { type: 'banner', eyebrow: "Payroll support", heading: "Need a hand with payroll data?", text: "Share your cutoff, tools, and owner map. We can prep the data before your team approves pay.", href: "/contact-us", label: "Plan payroll support" },
    {
      type: 'section',
      id: "best-payroll-software-services-for-small-businesses",
      heading: "Best Payroll Software Services for Small Businesses",
      paragraphs: [
        "Payroll software for SMB teams does the math and moves data. You enter hours and pay changes. The tool runs the pay, sends deposits, and stores reports.",
        "Full-service payroll adds a team that checks the work. That team can file taxes and answer notices. It can help when a worker's pay looks wrong.",
        "Gusto is a common pick for small teams. It offers simple online payroll. Its site lists the Simple plan at $49 a month plus $6 per person.",
        "Simple covers one state and includes tax filings and payments. It also includes unlimited payroll runs. Gusto lists a Plus plan at $80 a month plus $12 per person.",
        "Plus adds time tracking, scheduling, and multi-state payroll. The Premium plan costs $180 a month plus $22 per person. It adds a named advisor.",
        "Patriot Software fits budget-focused firms. Its site lists Basic Payroll at $17 a month. That price includes $4 per worker paid.",
        "Full Service starts at $37 a month plus $5 per worker paid. It adds federal, state, and local tax filings and deposits. It also includes year-end payroll tax filings at no extra fee.",
        "Patriot charges $12 a month for each extra state on Full Service. It lists time tracking and HR software as add-ons. Each costs $6 a month plus $2 per employee.",
        "SurePayroll by Paychex lists full-service payroll at $29 a month plus $7 per employee. Its page says taxes are filed and deposited for you. It also lists unlimited payroll runs and W-2 and 1099 workers.",
        "SurePayroll offers a lower-cost choice with no tax filing. That plan costs $20 a month plus $4 per employee. In that case, you file and deposit the taxes yourself.",
        "Larger firms like Paychex and Rippling often ask for a quote. Paychex offers several packages and a one-employee payroll page. Rippling lets a firm run payroll itself or hand it to a specialist.",
        "Ask for a written price that shows every fee. Check what each plan covers before you pick one.",
      ],
    },
    {
      type: 'section',
      id: "options-for-single-employee-payroll-management",
      heading: "Options for Single Employee Payroll Management",
      paragraphs: [
        "Single employee payroll is common for new firms and solo owners. You still must run payroll on a set schedule. You still must file taxes and keep records.",
        "Some owners hire themselves as a worker. Others pay one helper or one key staff member. The tax setup depends on who the worker is.",
        "A software plan can work well here. You enter hours and pay, then check the totals. The tool can make the tax math less prone to error.",
        "A full-service plan can also fit. You send the pay details each period. The provider handles filings and sends you a report to check.",
        "An owner may pick a cheaper plan with a flat fee. Others pay a bit more for tax help. The right choice depends on your time and comfort with tax rules.",
        "If you use a service, keep the handoff clean. Our [payroll data entry service](https://outsourcepayrollcompany.com/services/payroll-data-entry) can prepare files and check missing items. That step helps your provider pay the right person on time.",
      ],
    },
    {
      type: 'section',
      id: "cost-and-feature-comparisons",
      heading: "Cost and Feature Comparisons",
      paragraphs: [
        "Prices look simple at first. Most plans charge a base fee and a fee for each worker. Extras can add to the bill.",
      ],
    },
    { type: 'banner', eyebrow: "Clean handoff", heading: "Keep sign-off in house", text: "Let our team handle data entry and checks while your payroll owner keeps final approval.", href: "/contact-us", label: "Talk to our team" },
    {
      type: 'table',
      id: "payroll-plan-price-comparison",
      heading: "Payroll plan price comparison",
      columns: ["Plan", "Base fee", "Per-worker fee", "What you get"],
      rows: [
        ["Gusto Simple", "$49 a month", "$6 a month per person", "One state, tax filings and payments, unlimited runs"],
        ["Patriot Basic Payroll", "$17 a month", "$4 per worker paid", "Budget payroll software; Full Service adds tax filings"],
        ["Patriot Full Service", "$37 a month", "$5 per worker paid", "Federal, state, and local tax filings and deposits"],
        ["SurePayroll Full Service", "$29 a month", "$7 per employee", "Tax filings and deposits, W-2 and 1099 workers"],
        ["SurePayroll No Tax Filing", "$20 a month", "$4 per employee", "Same features except you file and deposit taxes"],
      ],
      after: [
        "Prices come from each firm's site on December 19, 2026. They can change, so check before you sign.",
        "The numbers in this example are made up. A plan with a $40 base fee and $5 per worker costs $90 a month for 10 workers. That comes to $1,080 a year before extras.",
        "Compare the full yearly cost across firms. Ask about state tax fees, setup, year-end forms, and add-ons. A low base fee can hide costs that show up later.",
        "Features matter as much as price. Check if the plan files federal, state, and local taxes. Check if it handles W-2s, 1099s, and direct deposit.",
        "Ask how the service handles a mistake. Find out who answers a tax notice. Find out who fixes a wrong check, and get it in writing.",
        "Look at reports and support too. You need clear reports you can read and share. You also need a real person to call when a rule is unclear.",
      ],
    },
    {
      type: 'section',
      id: "tips-for-choosing-payroll-services-for-smbs",
      heading: "Tips for Choosing Payroll Services for SMBs",
      paragraphs: [
        "Start with a short list of tasks you want to hand off. Then write down the tasks you will keep. Your list may include final approval or hiring.",
        "Ask who does each task. Find out who checks hours, runs payroll, and signs off. Make sure your team knows its own role.",
        "Set a clear cutoff for each pay run. Send hours and pay changes by that date. A late file can push pay day back.",
        "Check data safety before you share bank details and tax IDs. Give each user only the access they need. Ask how the firm handles bank changes and two-step login.",
        "Test the setup with one small pay cycle. Check the math by hand. Fix any gap before the whole team joins.",
        "Keep a file for each pay run. The IRS says to keep employment tax records for at least four years. Save pay stubs, tax filings, and year-end forms like W-2s.",
        "Ask how you can leave if you need to. Find out if you can save worker records and pay history. A clean exit plan protects your firm later.",
      ],
    },
    {
      type: 'faq',
      id: "faq-payroll-solutions-for-businesses-with-one-employee",
      heading: "FAQ: Payroll Solutions for Businesses With One Employee",
      items: [
        {
          question: "Can I run payroll for just one employee?",
          answer: [
            "Yes. You can use software or a payroll service. You must still file taxes and keep records.",
          ],
        },
        {
          question: "Which plan is best for one worker?",
          answer: [
            "Compare base fees and per-worker fees. A simple software plan can cost less. A full-service plan can save time on taxes.",
          ],
        },
        {
          question: "Can the owner be the only employee?",
          answer: [
            "Sometimes. It depends on how your firm is set up and how it pays you. Ask a tax pro to confirm your setup.",
          ],
        },
        {
          question: "What records should I keep?",
          answer: [
            "Keep pay stubs, tax filings, and reports for each run. Save year-end forms like W-2s and 1099s. The IRS says to keep employment tax records for at least four years.",
          ],
        },
      ],
    },
    { type: 'banner', eyebrow: "Next step", heading: "Build a payroll setup that fits", text: "Tell us which steps slow you down. We will shape a simple support lane for your next pay run.", href: "/contact-us", label: "Plan payroll support" },
    {
      type: 'refs', id: 'references', heading: 'References', items: [
        { label: "IRS: Employment Taxes", url: "https://www.irs.gov/businesses/small-businesses-self-employed/employment-taxes" },
        { label: "IRS: Recordkeeping", url: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
        { label: "Gusto Pricing", url: "https://gusto.com/product/pricing" },
        { label: "Patriot Software Pricing", url: "https://www.patriotsoftware.com/pricing/" },
        { label: "SurePayroll Payroll", url: "https://www.surepayroll.com/payroll" },
        { label: "Paychex Payroll Services", url: "https://www.paychex.com/payroll" },
        { label: "Rippling Payroll", url: "https://www.rippling.com/payroll" },
      ],
    },
  ] as Dec19Block[],
} as const;

export const dec19BlogPosts = [
  {
    slug: dec19Article.slug,
    title: dec19Article.title,
    excerpt: dec19Article.description,
    minutes: dec19Article.minutes,
    image: dec19Article.image,
    published: dec19Article.published,
    batchIndex: 1,
  },
];

export const dec19BlogSlugs = [dec19Article.slug];
