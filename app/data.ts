import { dec15BlogPosts } from './dec15-blog';
export const site = {
  domain: 'OutsourcePayrollCompany.com',
  slug: 'outsourcepayrollcompany',
  brand: 'Outsource Payroll Company',
  primary: 'outsource payroll company',
  audience: 'companies comparing payroll outsourcing support and admin help',
  angle: 'payroll prep, timesheets, employee changes, vendor handoffs, and controls',
  style: 'Payroll compliance ledger',
  dark: '#102416',
  color: '#15803d',
  accent: '#0ea5e9',
  heroImage: '/payroll-operations-team.jpg',
  serviceImage: '/payroll-operations-team.jpg',
  alt: 'Coworkers reviewing notes together at a shared table',
  badge: 'Payroll ops',
} as const;

export const services = [
  {
    slug: 'operations-support',
    title: 'Payroll operations support',
    desc: 'Filipino payroll operations help for timesheet chasing, employee-change logs, pay-period checklists, and payroll-provider handoffs.',
    buyerProblem: 'Your payroll provider can calculate checks, but your team still has to collect hours, chase approvals, log changes, and catch missing details before cut-off.',
    bestTasks: [
      'collect timesheets, PTO notes, bonus requests, and manager approvals before each payroll run',
      'keep a pay-period tracker with missing items, due dates, and owner names',
      'prepare employee-change packets for new hires, terminations, address updates, and direct-deposit changes',
      'send clean handoff notes to the payroll provider or internal payroll owner',
    ],
    controls: [
      'the Filipino payroll assistant prepares payroll data but does not approve pay, change bank details alone, or submit final payroll',
      'payroll owners review a cut-off checklist before any file goes to the provider',
      'sensitive employee files stay in approved systems with role-based access',
    ],
    launchPlan: [
      'pick one payroll cycle and list every item that slows the team down',
      'build a cut-off tracker with columns for employee, item, owner, status, and approval',
      'run one complete pay cycle where the Filipino payroll assistant prepares the tracker and the payroll owner checks it each workday',
      'keep only the tasks that reduce late edits or manager follow-up time',
    ],
    faqs: [
      { question: 'Can a Filipino payroll assistant run payroll?', answer: 'No. Treat the role as payroll prep and follow-up support. A payroll owner or provider should approve final pay, tax, benefits, and banking actions.' },
      { question: 'What should we hand off first?', answer: 'Start with timesheet chasing, missing approval lists, employee-change logs, and provider notes. These tasks are repeatable and easy to review.' },
      { question: 'How do we protect payroll data?', answer: 'Use limited accounts, named access, audit logs, and a rule that bank, pay-rate, tax, and termination changes need owner approval.' },
    ],
  },
  {
    slug: 'customer-support',
    title: 'Payroll employee support',
    desc: 'Payroll inbox and employee-support help for status replies, document requests, paystub routing, and issue triage.',
    buyerProblem: 'Payroll questions pile up fast. Many are simple status or document requests, but a few need a payroll owner. The trick is sorting them safely.',
    bestTasks: [
      'sort payroll inbox messages by paystub, PTO, tax form, direct deposit, benefits, or manager approval need',
      'send approved replies for common questions about timing, documents, and next steps',
      'log employee issues with date, person, topic, system link, and payroll-owner decision needed',
      'route urgent or sensitive questions to the right owner without guessing',
    ],
    controls: [
      'assistants use approved reply templates and do not promise payroll outcomes',
      'pay disputes, tax questions, garnishments, benefits, and bank changes go to the payroll owner',
      'weekly QA checks compare replies against the approved answer bank',
    ],
    launchPlan: [
      'pull a recent set of payroll questions and group them by topic',
      'write safe reply templates for the questions that keep coming back',
      'give the Filipino payroll assistant an escalation list for anything involving pay amount, taxes, legal notices, or bank details',
      'review the inbox log twice a week until the reply quality is steady',
    ],
    faqs: [
      { question: 'Can a Filipino payroll assistant answer employee pay questions?', answer: 'They can send approved status replies and collect details. Pay amount, tax, garnishment, and policy answers should come from the payroll owner.' },
      { question: 'What inbox work is safe to outsource?', answer: 'Document routing, missing-detail requests, ticket tagging, follow-up reminders, and status updates are good first tasks.' },
      { question: 'How do we avoid bad answers?', answer: 'Use a short answer bank, require escalation for sensitive topics, and review a sample of replies each week.' },
    ],
  },
  {
    slug: 'admin-support',
    title: 'Payroll admin support',
    desc: 'Back-office payroll admin help for file naming, records cleanup, onboarding documents, and recurring HR/payroll reminders.',
    buyerProblem: 'Payroll admin work is usually small, repeated, and easy to delay. When it slips, payroll day turns into a scramble.',
    bestTasks: [
      'rename and file onboarding, tax, direct-deposit, and policy documents in the approved system',
      'maintain payroll calendars with cut-off dates, reminders, and manager approval windows',
      'prepare new-hire and termination checklists for payroll-owner review',
      'reconcile employee lists across HR, scheduling, and payroll systems for missing records',
    ],
    controls: [
      'assistants organize and flag records but do not make pay-rate, tax, or employment-status decisions',
      'the payroll owner approves final new-hire and termination packets',
      'access starts with view or upload rights before any broader permissions are added',
    ],
    launchPlan: [
      'choose one messy admin lane, such as new-hire packets or document filing',
      'show three good examples and three bad examples so the Filipino payroll assistant can spot gaps',
      'set a daily missing-record report during the first pay cycle',
      'add more admin tasks only after the first lane stays clean through a full pay cycle',
    ],
    faqs: [
      { question: 'Is payroll admin a full payroll role?', answer: 'No. It is support work around files, checklists, reminders, and records. Keep final payroll decisions with the payroll owner.' },
      { question: 'What makes this work a good fit for Filipino talent?', answer: 'The work repeats each pay period, has clear examples, and can be checked with a simple list.' },
      { question: 'How much access should we give first?', answer: 'Start with the least access needed. Add permissions only after the Filipino payroll assistant shows they can follow the process.' },
    ],
  },
  {
    slug: 'reporting-and-qa',
    title: 'Payroll reporting and QA support',
    desc: 'Payroll reporting support for exception logs, missing-data checks, approval reports, and post-run cleanup.',
    buyerProblem: 'Small payroll errors often come from missing inputs, late approvals, and weak review notes. A clear QA log catches more of that before payroll closes.',
    bestTasks: [
      'build exception reports for missing hours, duplicate entries, late approvals, and unusual changes',
      'prepare a pre-payroll QA checklist for the payroll owner',
      'track post-run issues by root cause, owner, and fix date',
      'summarize weekly payroll admin trends for managers',
    ],
    controls: [
      'assistants flag exceptions but do not decide final pay corrections',
      'every QA report links back to the source record or manager approval',
      'sensitive reports use approved folders and named reviewers only',
    ],
    launchPlan: [
      'pick three payroll mistakes or delays you want to prevent',
      'turn those into a one-page QA checklist with examples',
      'have the Filipino payroll assistant prepare the report before cut-off while the owner reviews the exceptions',
      'compare the first two cycles and remove checks that do not catch real problems',
    ],
    faqs: [
      { question: 'Can reporting support replace payroll review?', answer: 'No. It helps the payroll owner see issues sooner. The owner still approves pay changes and final payroll.' },
      { question: 'Which reports should we start with?', answer: 'Start with missing hours, late approvals, duplicate entries, and employee changes since the last run.' },
      { question: 'How do we know the Filipino payroll assistant is helping?', answer: 'Track fewer late edits, fewer manager chases, cleaner handoff notes, and faster payroll-owner review.' },
    ],
  },
] as const;

export const blogPosts: { slug: string; title: string; excerpt: string; minutes: number; image?: string; published: string; updated?: string; batchIndex?: number }[] = [
  ...dec15BlogPosts,
  {
    "slug": "payroll-outsourcing-service-level-agreement",
    "title": "Write payroll outsourcing service levels around decisions and evidence",
    "excerpt": "Turn vague responsiveness promises into measurable service windows, owner actions, exception states, and verification records.",
    "minutes": 14,
    "published": "2026-09-28",
    "batchIndex": 1
  },
  {
    "slug": "payroll-services",
    "title": "Payroll Services",
    "excerpt": "An overview of payroll services tailored for small to medium businesses, highlighting features, regional options, and selection tips to streamline payroll operations.",
    "minutes": 7,
    "image": "/images/blog/december-16/payroll-services.webp",
    "published": "2026-12-16",
    "batchIndex": 1
  },
  {
    "slug": "payroll-software",
    "title": "Payroll Software",
    "excerpt": "Explore payroll software with practical steps, examples, and checks for deciding how to apply it to your workflow.",
    "minutes": 7,
    "image": "/images/blog/december-17/payroll-software.webp",
    "published": "2026-12-17",
    "batchIndex": 1
  },
  {
    "slug": "payroll-outsourcing",
    "title": "Payroll Outsourcing",
    "excerpt": "A detailed blog on payroll outsourcing, featuring leading providers, selection criteria, benefits, challenges, and emerging trends shaping the outsourcing landscape.",
    "minutes": 7,
    "image": "/images/blog/december-18/payroll-outsourcing.webp",
    "published": "2026-12-18",
    "batchIndex": 1
  },
  {
    "slug": "payroll-services-small-business",
    "title": "Payroll Services for Small Business",
    "excerpt": "Focuses on payroll services and software tailored for small businesses, including solutions for single-employee payroll and guidance on selecting cost-effective options.",
    "minutes": 7,
    "image": "/images/blog/december-19/payroll-services-small-business.webp",
    "published": "2026-12-19",
    "batchIndex": 1
  }
];

type BlogDetail = {
  takeaways: string[];
  readinessRows: { area: string; ready: string; ownerCheck: string }[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  roleBrief: string[];
  faqs: { question: string; answer: string }[];
  sources: { name: string; url: string; note: string }[];
  publication?: { internalLinks: string[]; externalLink: string; related: string[] };
  contextualLink?: { heading: string; body: string; href: string; label: string };
  rich?: {
    keyword: string; marker: string; published: string; image?: string; directAnswer: string[];
    stats: { value: string; label: string; note: string }[];
    quote: { text: string; attribution: string; url: string };
    chart: { title: string; description: string; methods: string };
    graphic: { title: string; description: string; steps: string[] };
    banners: { eyebrow: string; heading: string; text: string; href: string; label: string }[];
    internalLinks: { href: string; label: string }[];
  };
};

export const blogDetails: Record<string, BlogDetail> = {
  "payroll-outsourcing-service-level-agreement": {
    "takeaways": [
      "Define the service-level design scope, evidence, and owners before comparison.",
      "Use a service schedule connected to the payroll calendar and responsibility matrix instead of general claims.",
      "Pilot one bounded cycle before expanding the handoff."
    ],
    "readinessRows": [
      {
        "area": "Scope",
        "ready": "Population, period, systems, deadline, and exclusions are written.",
        "ownerCheck": "Confirm the decision and authority."
      },
      {
        "area": "Evidence",
        "ready": "Facts, claims, assumptions, and observations remain distinct.",
        "ownerCheck": "Resolve conflicts."
      },
      {
        "area": "Access",
        "ready": "Named access is limited to the task.",
        "ownerCheck": "Approve removal date."
      },
      {
        "area": "Decision",
        "ready": "Consequential questions have owners.",
        "ownerCheck": "Record the decision."
      }
    ],
    "sections": [
      {
        "heading": "Start the service-level design review with a bounded decision",
        "paragraphs": [
          "Turn vague responsiveness promises into measurable service windows, owner actions, exception states, and verification records. The working output is a service schedule connected to the payroll calendar and responsibility matrix. Name the entities, worker populations, payroll periods, systems, currencies, deadlines, and owners inside scope. Put exclusions beside the scope. A Philippines-based support specialist can collect records, maintain the comparison, and chase approved follow-ups. The specialist must stop when the work requires commercial remedies, severity policy, statutory interpretation, release approval, and acceptance of service risk.",
          "Capture event definition, start timestamp, pause rule, time zone, severity, provider action, buyer dependency, evidence source, remedy, and review cadence. Keep protected details in approved systems and use masked references in coordination views. Label every item as a source fact, provider statement, buyer assumption, calculation, owner decision, or observed result. A copied value without a source, a date without a time zone, and an approval without scope remain gaps."
        ]
      },
      {
        "heading": "Use a scenario that exposes the handoffs",
        "paragraphs": [
          "Test this event: an urgent correction is reported before payday but after the ordinary processing window. Before discussing a solution, write the expected source, preparer, reviewer, decision owner, backup, deadline, escalation, system record, and output check. Repeat the exercise with an ordinary event. The contrast shows whether the operating model works every cycle or depends on improvised attention during an emergency.",
          "Watch for this failure: a fast response promise never says whether acknowledgement, human triage, owner decision, or completed correction stops the clock. Record what is missing and who can supply it. Do not reward a workaround that uses personal memory, shared credentials, an unverified message, or authority the preparer does not hold. A successful walkthrough is evidence about the proposed workflow, not a guarantee of future accuracy."
        ]
      },
      {
        "heading": "Make the topic-specific comparison",
        "paragraphs": [
          "Define response and resolution separately. An automated acknowledgement can be useful, but it is not diagnosis, workaround, corrected file, approved rerun, or verified employee outcome. Name the evidence for every stage and use the source calendar for business-day promises. Review event-level misses before percentages because thousands of low-impact acknowledgements can conceal one failed payroll release. Watch for incentives to close and reopen tickets or request unnecessary information simply to pause a timer.",
          "Apply this reproducible test: replay ordinary, late, incomplete, and high-impact requests against the proposed clock rules. Preserve the source version, observation time, participant role, output, exception, and follow-up. Ask for records that match the proposed service instead of generic marketing material. When evidence is confidential, note its scope, date, authorized reviewer, and conclusion without copying protected contents into a broad project file."
        ]
      },
      {
        "heading": "Inspect the service-level design evidence field by field",
        "paragraphs": [
          "Document event definition inside a service schedule connected to the payroll calendar and responsibility matrix; preserve the source for event definition, the person who supplied it, the observation time, and the owner who can resolve a conflict. For service-level design, test start timestamp against a current protected record. Mark whether start timestamp is confirmed, missing, stale, contradictory, assumed, or waiting for an authorized decision. Trace pause rule through the proposed workflow for service-level design. Show where pause rule enters, who may change it, which validation applies, and what output proves the approved value survived. Give time zone a named acceptance check in a service schedule connected to the payroll calendar and responsibility matrix. A reviewer should reproduce the check without relying on oral history, a private spreadsheet, or access beyond the declared role. Document severity inside a service schedule connected to the payroll calendar and responsibility matrix; preserve the source for severity, the person who supplied it, the observation time, and the owner who can resolve a conflict.",
          "For service-level design, test provider action against a current protected record. Mark whether provider action is confirmed, missing, stale, contradictory, assumed, or waiting for an authorized decision. Trace buyer dependency through the proposed workflow for service-level design. Show where buyer dependency enters, who may change it, which validation applies, and what output proves the approved value survived. Give evidence source a named acceptance check in a service schedule connected to the payroll calendar and responsibility matrix. A reviewer should reproduce the check without relying on oral history, a private spreadsheet, or access beyond the declared role. Document remedy inside a service schedule connected to the payroll calendar and responsibility matrix; preserve the source for remedy, the person who supplied it, the observation time, and the owner who can resolve a conflict. For service-level design, test and review cadence against a current protected record. Mark whether and review cadence is confirmed, missing, stale, contradictory, assumed, or waiting for an authorized decision."
        ]
      },
      {
        "heading": "Separate evidence from consequential decisions",
        "paragraphs": [
          "Payroll support may organize facts, apply an approved comparison, maintain statuses, and prepare questions. It must not silently convert ambiguity into a company instruction. Decisions about commercial remedies, severity policy, statutory interpretation, release approval, and acceptance of service risk stay with named client owners and qualified advisers. If several functions participate, split the questions so payroll, HR, finance, treasury, tax, legal, privacy, security, and the provider accept only the portions within their authority.",
          "Use authoritative sources for changeable recordkeeping, tax, privacy, and security statements. The IRS employer guide, Department of Labor recordkeeping summary, NIST control guidance, and Philippine privacy law support their respective subjects, but none replaces advice for the buyer's jurisdiction, workforce, contract, or facts. State an unresolved interpretation plainly and route it to its owner."
        ]
      },
      {
        "heading": "Build a decision record another reviewer can follow",
        "paragraphs": [
          "The record should connect the original question, approved scope, sources, comparison method, exceptions, owner responses, and current result. Preserve rejected or superseded versions rather than rewriting the path after correction. Use statuses that name the next action, such as missing source, conflicting evidence, owner decision required, access blocked, provider response due, retest required, or output unverified.",
          "A decision-ready summary leads with the choice required, affected population, deadline, last confirmed state, material conflicts, assumptions, evidence links, and consequence of no response. Separate mandatory conditions from desirable improvements. The owner should be able to accept, reject, condition, or escalate without reconstructing the case from meetings and private messages."
        ]
      },
      {
        "heading": "Protect payroll data throughout the review",
        "paragraphs": [
          "Store payroll, tax, identity, banking, benefit, and employment records only in approved systems. A coordination view usually needs a case reference, masked population, period, status, owner, due time, and protected link. Do not move full exports into chat or private spreadsheets merely because the approved repository takes longer to open.",
          "Use named accounts, multifactor authentication where available, and access limited to the task and population. Review permissions after the first cycle and remove what was not used. Unexpected payment instructions, identity documents, executable files, or urgent requests from an unverified sender belong in the company's verification or security process. A cutoff never makes an unsafe channel acceptable."
        ]
      },
      {
        "heading": "Pilot one complete cycle before expanding",
        "paragraphs": [
          "Define one representative population, period, source set, expected output, reviewer, stop conditions, and rollback or exit path. Set an overlap window and time zone between the Philippines-based support lane and the client owner. Include at least one ordinary case, one late or incomplete case, and one high-consequence exception. Keep the pilot small enough that the owner can inspect every handoff.",
          "Track eligible events, human review time, owner-wait time, completion time, reopened cases, and disputed classifications. These counts and times describe workflow performance; they do not prove payroll correctness, legal compliance, savings, or employee outcomes. At closeout, examine every consequential exception, remove unused access, keep unresolved items with owners and dates, and decide whether the evidence supports expansion, correction, negotiation, or a stop."
        ]
      },
      {
        "heading": "Read the service-level design measures without hiding exceptions",
        "paragraphs": [
          "Measure eligible events for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for eligible events. Inspect the underlying cases before treating the result as a trend or provider comparison.",
          "Measure human review time for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for human review time. Keep owner-wait time and unresolved evidence visible instead of removing them to improve the result.",
          "Measure owner-wait time for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for owner-wait time. Inspect the underlying cases before treating the result as a trend or provider comparison.",
          "Measure completion time for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for completion time. Keep owner-wait time and unresolved evidence visible instead of removing them to improve the result.",
          "Measure reopened cases for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for reopened cases. Inspect the underlying cases before treating the result as a trend or provider comparison.",
          "Measure and disputed classifications for the declared service-level design population and period. Record the numerator, denominator, exclusions, source system, observation time, and owner for and disputed classifications. Keep owner-wait time and unresolved evidence visible instead of removing them to improve the result."
        ]
      },
      {
        "heading": "Run an owner exercise for service-level design",
        "paragraphs": [
          "Give the declared service-level design owner this situation without a recommended answer: an urgent correction is reported before payday but after the ordinary processing window. Ask the owner to identify the authoritative record, immediate decision, prohibited shortcut, last reversible time, backup authority, and evidence that would close the event. Compare that response with a service schedule connected to the payroll calendar and responsibility matrix. Any missing field becomes a specific design action rather than a general request for better communication. Preserve the owner's reasoning beside the scenario so a later reviewer can tell whether the operating rule changed or the facts were different.",
          "Now introduce the known failure mode: a fast response promise never says whether acknowledgement, human triage, owner decision, or completed correction stops the clock. Ask the preparer to stop at the first point where written authority or current evidence is absent. Then apply replay ordinary, late, incomplete, and high-impact requests against the proposed clock rules. The exercise should produce an exception owner, next action, due time, protected source link, and observable acceptance check. Review eligible events, human review time, owner-wait time, completion time, reopened cases, and disputed classifications after the exercise, but keep individual high-consequence cases visible even when the aggregate looks acceptable."
        ]
      },
      {
        "heading": "Turn the finding into an accountable handoff",
        "paragraphs": [
          "For Outsource Payroll Company, the practical boundary is preparation and evidence coordination. The support lane can maintain the register, compare approved fields, prepare follow-ups, and package exceptions for review. The client retains consequential decisions and final payroll authority. That division should appear in the working instructions, responsibility map, access design, and owner review.",
          "Bring one redacted example, the current cutoff calendar, source systems, and owner map to a scoping call. Those materials are enough to design a checked first cycle around a service schedule connected to the payroll calendar and responsibility matrix. Expansion should follow an observable successful handoff, not a broad promise that all payroll work can move at once."
        ]
      }
    ],
    "roleBrief": [
      "Routine: Write payroll outsourcing service levels around decisions and evidence",
      "Output: a service schedule connected to the payroll calendar and responsibility matrix",
      "Access: named, least-privilege accounts",
      "Approval: authorized client owners",
      "Stop: unclear source, identity, channel, scope, or authority"
    ],
    "faqs": [
      {
        "question": "Who owns service-level design?",
        "answer": "Support prepares a service schedule connected to the payroll calendar and responsibility matrix; authorized client owners retain commercial remedies, severity policy, statutory interpretation, release approval, and acceptance of service risk."
      },
      {
        "question": "What should the first pilot include?",
        "answer": "Use one representative cycle including an urgent correction is reported before payday but after the ordinary processing window."
      },
      {
        "question": "How is progress reviewed?",
        "answer": "Track eligible events, human review time, owner-wait time, completion time, reopened cases, and disputed classifications, then verify consequential exceptions with their owners."
      }
    ],
    "sources": [
      {
        "name": "IRS Publication 15 (2026), Employer's Tax Guide",
        "url": "https://www.irs.gov/publications/p15",
        "note": "Official employer guidance for federal payroll records, deposits, reporting, and corrections."
      },
      {
        "name": "U.S. Department of Labor Fact Sheet #21",
        "url": "https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping",
        "note": "Official summary of federal wage and hour recordkeeping requirements."
      },
      {
        "name": "NIST SP 800-53 Rev. 5",
        "url": "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
        "note": "Official security and privacy control guidance."
      },
      {
        "name": "Philippine National Privacy Commission: Data Privacy Act",
        "url": "https://privacy.gov.ph/data-privacy-act/",
        "note": "Official Philippine privacy resource for teams handling personal information."
      }
    ],
    "rich": {
      "keyword": "service-level design",
      "marker": "opc-20260928-payroll-outsourcing-service-level-agreement",
      "published": "2026-09-28",
      "image": "/blog-heroes/payroll-cycle-closeout-ledger.png",
      "directAnswer": [
        "Turn vague responsiveness promises into measurable service windows, owner actions, exception states, and verification records.",
        "Base the decision on a service schedule connected to the payroll calendar and responsibility matrix and keep consequential authority with the client."
      ],
      "stats": [],
      "quote": {
        "text": "There is no implicit trust granted to assets or user accounts based solely on their physical or network location.",
        "attribution": "NIST SP 800-207",
        "url": "https://csrc.nist.gov/pubs/sp/800/207/final"
      },
      "chart": {
        "title": "A controlled service-level design review",
        "description": "Scope, evidence, owner decision, pilot, and verified handoff.",
        "methods": "Process illustration, not a measured result."
      },
      "graphic": {
        "title": "Write payroll outsourcing service levels around decisions and evidence",
        "description": "A bounded path from buyer question to accountable decision.",
        "steps": [
          "Scope",
          "Evidence",
          "Decide",
          "Pilot"
        ]
      },
      "banners": [
        {
          "eyebrow": "Plan one payroll support lane",
          "heading": "Turn the decision into a checked first cycle",
          "text": "Bring a redacted example, cutoff, systems, and owner map.",
          "href": "/contact",
          "label": "Plan payroll support"
        }
      ],
      "internalLinks": [
        {
          "href": "/services/reporting-and-qa",
          "label": "Relevant payroll support service"
        },
        {
          "href": "/services/reporting-and-qa",
          "label": "Payroll reporting and QA support"
        },
        {
          "href": "/contact",
          "label": "Plan payroll support"
        }
      ]
    },
    "publication": {
      "internalLinks": [
        "/services/reporting-and-qa",
        "/services/reporting-and-qa",
        "/contact"
      ],
      "externalLink": "https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping",
      "related": [
        "/blog/payroll-outsourcing-rfp-scorecard",
        "/blog/payroll-outsourcing-implementation-timeline"
      ]
    }
  }
};
