import type { ReactNode } from 'react';
import data from '../refresh-data.json';
import { InnerMotion } from '../inner-motion';
import ScopeExample from './ScopeExample';
import { serviceBriefs, type ServiceBrief } from './published-service-data';
import { briefContent } from './brief-content';
import reviews from './service-reviews.json';
import additionalDepth from './payroll-service-depth.json';
import legacyDepth from './payroll-legacy-depth.json';
import './payroll-service-detail.css';

type LegacyService = (typeof data.services)[number];
type Detail = (typeof additionalDepth)[keyof typeof additionalDepth];
const depthBySlug: Record<string, Detail | undefined> = additionalDepth;
const legacyDepthBySlug: Record<string, (typeof legacyDepth)[keyof typeof legacyDepth] | undefined> = legacyDepth;
const reviewBySlug: Record<string, (typeof reviews)[keyof typeof reviews] | undefined> = reviews;
const shortHeadlines: Record<string, string> = {
  'payroll-audit-support': 'Payroll audit support',
  'employee-self-service-payroll-portal-support': 'Employee payroll portal support',
  'payroll-registers-and-journal-entry-preparation-services': 'Payroll register and journal preparation',
  'payroll-regulatory-labor-compliance-support-philippines': 'Philippine payroll compliance support',
  'payroll-process-documentation-services-outsourced': 'Payroll process documentation',
  'payroll-general-ledger-reconciliation': 'Payroll ledger reconciliation',
  'timekeeping-and-payroll-data-import': 'Timekeeping and payroll data import',
};
// These approved site photographs have landscape framing suited to the split hero.
const heroOverrides: Record<string, { photo: string; alt: string }> = {
  'operations-support': { photo: '/refresh-20261112/home.webp', alt: 'Two colleagues reviewing financial records at a desk' },
  'admin-support': { photo: '/refresh-20261112/blog.webp', alt: 'Two office staff organizing documents and working on a laptop' },
};
const catalogAlt: Record<string, string> = {
  'accruable-benefits-reporting': 'An office worker reviewing records at her workstation',
  'contractor-payment-administration': 'Colleagues reviewing documents beside a filing cabinet',
  'custom-payroll-reports': 'Two colleagues comparing paper reports and a laptop',
  'customer-support': 'Colleagues discussing a question at an office workstation',
  'dedicated-offshore-payroll-team': 'Team members working together at an office desk',
  'direct-deposit-setup-services-payroll-outsourced': 'Office staff reviewing records on a computer',
  'employee-records-management-outsourcing': 'Two colleagues checking documents beside a desktop computer',
  'employee-self-service-payroll-portal-support': 'Team members working at computers in an office',
  'garnishment-management': 'Two office colleagues reviewing paper records',
  'leave-balance-administration': 'Colleagues checking documents at an office workstation',
  'multi-currency-payslips': 'Two staff members reviewing a document beside a monitor',
  'multi-state-payroll-processing': 'Colleagues looking at a document in a shared office',
  'new-hire-payroll-setup': 'Two women comparing paperwork at a desk',
  'new-hire-reporting': 'Office staff organizing paperwork at a shared workstation',
  'payroll-audit-support': 'Office colleagues comparing a document with a computer record',
  'payroll-compliance-support': 'Two colleagues reviewing records together at a desk',
  'payroll-data-migration': 'Office staff collaborating at computer workstations',
  'payroll-general-ledger-reconciliation': 'Colleagues comparing paper records at a shared desk',
  'payroll-policy-administration-service': 'Two staff members working together on documents',
  'payroll-process-documentation-services-outsourced': 'Two colleagues discussing paperwork in an office',
  'payroll-query-support': 'Colleagues discussing a document beside a workstation',
  'payroll-registers-and-journal-entry-preparation-services': 'Office worker reviewing records across two monitors',
  'payroll-regulatory-labor-compliance-support-philippines': 'Office worker organizing documents at a desk',
  'payroll-reporting': 'Analyst reviewing a report at her office workstation',
  'payroll-tax-filing': 'Two colleagues reviewing records and a monitor',
  'payroll-tax-remittance': 'Office worker checking a document against a computer screen',
  'post-payroll-accounting-entries': 'Two colleagues comparing documents at a workstation',
  'time-and-attendance-tracking': 'Office team reviewing information at shared workstations',
  'timekeeping-and-payroll-data-import': 'Three colleagues discussing records around a desktop computer',
  'timesheet-reconciliation': 'Two colleagues comparing source documents at a desk',
  'year-end-payroll-preparation': 'Office team reviewing paperwork at a shared desk',
};
const legacyCopy: Record<string, { lead: string; challenge: string; audience: string }> = {
  'payroll-data-entry': { lead: 'Prepare approved payroll inputs, organize source references and flag discrepancies before the payroll owner reviews the batch.', challenge: 'A late change or duplicate input can create conflicting figures even when the source worksheet appears complete.', audience: 'Payroll processors and finance teams maintaining recurring employee and earnings inputs.' },
  'timesheet-reconciliation': { lead: 'Compare approved timesheets against payroll inputs and bring unmatched hours, missing approvals and cutoff exceptions into one reviewable record.', challenge: 'Time-clock revisions, overnight shifts and missed approvals can leave payroll hours inconsistent across systems.', audience: 'Hourly and shift-based employers coordinating timekeeping, supervisors and payroll reviewers.' },
  'payroll-preparation': { lead: 'Bring approved records, cutoff checks and open payroll questions together before the authorized owner reviews the run.', challenge: 'A payroll cycle can reach its review deadline with unresolved changes scattered across worksheets, emails and the provider queue.', audience: 'Payroll owners and finance teams preparing recurring pay cycles.' },
  'benefits-deduction-administration': { lead: 'Track approved enrollment changes, deduction requests and effective dates so payroll reviewers can resolve discrepancies before the run.', challenge: 'Enrollment updates and effective-date differences can create mismatches between benefits records and payroll deductions.', audience: 'Benefits administrators and payroll owners coordinating enrollment changes and recurring deductions.' },
  'new-hire-payroll-setup': { lead: 'Organize restricted new-starter records, verify required fields against approved instructions and prepare a readiness checklist for the first pay cycle.', challenge: 'An approved start date alone may leave payroll without a required field, source reference or reviewer before the first run.', audience: 'HR and payroll teams onboarding employees across multiple departments or pay groups.' },
  'payroll-query-support': { lead: 'Organize employee payroll inquiries, use approved responses and route sensitive correction requests to the responsible owner.', challenge: 'An employee may ask about a deduction or pay adjustment without the source records needed to answer safely.', audience: 'Payroll service desks and HR teams coordinating employee pay queries.' },
  'leave-balance-administration': { lead: 'Maintain leave movement records and reconcile approved requests, adjustments and carryovers for review.', challenge: 'A balance can look complete while an approved carryover or adjustment has yet to reach the working record.', audience: 'HR and payroll teams reviewing leave balances across pay periods.' },
  'payroll-reporting': { lead: 'Prepare period payroll reports, department breakdowns and reconciliation notes based on approved register data.', challenge: 'A corrected payroll export can make a management report outdated when its original source version is no longer visible.', audience: 'Finance and payroll managers reviewing pay-period results and labor costs.' },
  'contractor-payment-administration': { lead: 'Organize contractor invoices, cutoff status, supporting approvals and outstanding payment questions for the designated reviewer.', challenge: 'Revised invoices and incomplete approvals can leave two versions of the same contractor payment in the review queue.', audience: 'Finance teams and operations owners coordinating recurring contractor invoice handoffs.' },
  'year-end-payroll-preparation': { lead: 'Prepare year-end reconciliation schedules, draft reporting data and a correction queue for the authorized payroll reviewer.', challenge: 'A final-period adjustment can change annual totals after year-end reconciliation is already underway.', audience: 'Payroll and finance teams coordinating year-end reporting with authorized filers.' },
};
const legacyBenefits: Record<string, string> = {
  'operations-support': 'A current cutoff tracker helps the payroll owner see missing approvals and unresolved inputs before the run.',
  'customer-support': 'The employee support owner can see which queries have approved answers and which require a private referral.',
  'admin-support': 'Organized source records make recurring requests easier to locate and hand off to the right reviewer.',
  'reporting-and-qa': 'The reviewer can distinguish incomplete inputs, changed definitions and remaining exceptions using a single dated record.',
  'payroll-data-entry': 'A staged batch gives authorized payroll staff a reviewable set of entries and source references before acceptance.',
  'timesheet-reconciliation': 'A reconciled hours register makes unresolved differences visible before payroll preparation.',
  'payroll-preparation': 'A dated pre-run packet lets the payroll owner review the accepted inputs and held items together.',
  'benefits-deduction-administration': 'A deduction worklist helps reviewers identify which approved enrollment change belongs in which pay period.',
  'new-hire-payroll-setup': 'The reviewer can identify incomplete new-starter fields before approving the first run.',
  'payroll-query-support': 'A restricted inquiry log gives the payroll owner a clear history of open and resolved questions.',
  'leave-balance-administration': 'A dated leave rollforward lets the reviewer trace changes against approved requests and carryovers.',
  'payroll-reporting': 'A versioned reporting pack makes labor-cost totals and outstanding variances easier to review.',
  'contractor-payment-administration': 'An invoice register shows which contractor items have accepted records and which need payment-owner review.',
  'year-end-payroll-preparation': 'A reconciliation and correction queue helps the authorized filer see which records affect year-end totals.',
};
function List({ items }: { items: string[] }) {
  return <ul className="payroll-list">{items.map((item, index) => <li key={index}><span aria-hidden="true" className="payroll-check"><svg viewBox="0 0 20 20" fill="none"><path d="m4 10 4 4 8-8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>{item}</span></li>)}</ul>;
}
function Action({ children, href = '/contact-us', secondary = false }: { children: ReactNode; href?: string; secondary?: boolean }) {
  return <a href={href} className={`payroll-action${secondary ? ' payroll-action-secondary' : ''}`}>{children}<span aria-hidden="true">{secondary ? '↓' : '↗'}</span></a>;
}
export function PayrollServiceDetail({ slug, legacy, brief }: { slug: string; legacy?: LegacyService; brief?: ServiceBrief }) {
  const mapped = brief ? briefContent(slug, brief) : undefined;
  const depth = depthBySlug[slug];
  const expanded = legacyDepthBySlug[slug];
  const review = reviewBySlug[slug];
  const title = shortHeadlines[slug] ?? legacy?.title ?? mapped?.title ?? brief!.title;
  const copy = legacyCopy[slug];
  const description = copy?.lead ?? legacy?.description ?? brief!.deliverable;
  const hero = heroOverrides[slug] ?? (brief ? { photo: brief.photo, alt: catalogAlt[slug] } : { photo: legacy!.image, alt: legacy!.alt });
  const tasks = expanded?.tasks ?? legacy?.work ?? brief!.workflow.map(step => step.title);
  const outputs = [...new Set([...(legacy?.outputs ?? []), ...(brief ? [brief.deliverable] : [])])];
  const inputs = expanded?.inputs ?? legacy?.inputs ?? depth!.inputs;
  const controls = expanded ? [expanded.control, ...(legacy?.controls ?? [])] : legacy?.controls ?? [depth!.control];
  const boundaries = legacy?.boundaries ?? [brief!.owner];
  const workflow = expanded?.workflow ?? legacy?.workflow ?? depth!.tasks;
  const faqs = [...(legacy?.faqs ?? []), ...(brief?.questions ?? []), ...(expanded ? [{ question: expanded.faqQuestion, answer: expanded.faqAnswer }] : [])];
  const uniqueFaqs = [...new Map(faqs.map(q => [q.question, q])).values()];
  const related = data.services.filter(s => s.slug !== slug).slice(0, 3);
  return <div className="payroll-service-page">
    <InnerMotion />
    <header className="payroll-service-hero payroll-container">
      <div className="payroll-hero-copy">
        <a className="payroll-breadcrumb" href="/services">← All payroll services</a>
        <h1>{title}</h1>
        <p className="payroll-hero-lead">{description}</p>
        <div className="payroll-actions"><Action>Discuss this service</Action><Action href="#scope" secondary>Explore the scope</Action></div>
      </div>
      <figure className="payroll-hero-image"><img src={hero.photo} alt={hero.alt} width="1200" height="800" fetchPriority="high" /></figure>
    </header>
    <nav className="payroll-section-nav payroll-container" aria-label="On this service page">
      <a href="#scope">Overview</a><a href="#tasks">Work in scope</a><a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a><a href="#quality">Quality checks</a><a href="#faq">FAQ</a>
    </nav>
    <section className="payroll-container payroll-section payroll-overview" id="scope">
      <div><h2>Where this support helps</h2><p className="payroll-intro">{copy?.challenge ?? legacy?.problem ?? depth!.challenge}</p></div>
      <aside className="payroll-audience"><h3>Who this service is for</h3><List items={copy ? [copy.audience] : legacy?.audience ?? [depth!.audience]} /><h3>What gets easier</h3><p>{depth?.benefit ?? legacyBenefits[slug]}</p></aside>
    </section>
    <section className="payroll-band" id="tasks"><div className="payroll-container payroll-section">
      <h2>What you can delegate</h2>
      <div className="payroll-scope-grid">
        <article><h3>Work in scope</h3><List items={tasks} /></article>
        <article id="mapped-handoff"><h3>Deliverables for review</h3><List items={outputs} /><h3>Inputs required</h3><List items={inputs} /></article>
      </div>
    </div></section>
    <section className="payroll-container payroll-section payroll-workflow" id="mapped-workflow">
      <header><h2>How the work can begin</h2><p>{brief?.start ?? 'Agree on the first pay cycle, the review owner and the handoff format before assigning live work.'}</p></header>
      <ol className="payroll-workflow-list">{workflow.map((item, index) => <li key={item}><span className="payroll-step" aria-hidden="true">{index + 1}</span><p>{item}</p></li>)}</ol>
    </section>
    <section className="payroll-container payroll-section payroll-review" id="mapped-example">
      <header><h2>A practical payroll example</h2>{brief && <p>{brief.example}</p>}{expanded ? <p>{expanded.example}</p> : !brief && legacy?.scenarios?.map((s, i) => <p key={i}>{s}</p>)}</header>
      {review && <article className="payroll-example-panel" data-service-review=""><h3>Review a routine exception</h3><p>{review.scenario}</p><dl><div><dt>Evidence to collect</dt><dd>{review.evidence}</dd></div><div><dt>Before closing the item</dt><dd>{review.check}.</dd></div><div><dt>Review owner</dt><dd>{review.owner}</dd></div></dl></article>}
    </section>
    <section className="payroll-band" id="quality"><div className="payroll-container payroll-section payroll-quality">
      <div><h2>Quality checks and confidentiality</h2><p>Agree on the source, approved access, and review owner before work begins. Keep sensitive records in the authorized system and use the designated escalation path.</p></div>
      <div className="payroll-quality-list"><article><h3>Quality controls</h3><List items={controls} /></article><article><h3>Decision boundaries</h3><List items={boundaries} /><p>Final authorization remains with your payroll owner or the designated qualified reviewer.</p></article></div>
    </div></section>
    {brief && <div className="payroll-container payroll-scope-example"><ScopeExample id={brief.title} /></div>}
    <section className="payroll-container payroll-section payroll-faq" id="faq"><div id="mapped-faq"><h2>Frequently asked questions</h2><p>Discuss the review path, the first sample, and the scope that makes sense for your team.</p></div><div>{uniqueFaqs.map(q => <details key={q.question}><summary>{q.question}</summary><p>{q.answer}</p></details>)}{review && <details data-service-review-faq=""><summary>Who reviews this exception?</summary><p>{review.owner}. Keep the item open with its source references and next action until the owner confirms the outcome.</p></details>}</div></section>
    <section className="payroll-container payroll-section payroll-related"><h2>Related payroll services</h2><div className="payroll-related-grid">{related.map(s => <a href={'/services/'+s.slug} key={s.slug}><div className="payroll-related-photo"><img src={heroOverrides[s.slug]?.photo ?? serviceBriefs[s.slug]?.photo ?? s.image} alt={heroOverrides[s.slug]?.alt ?? catalogAlt[s.slug] ?? s.alt} width="900" height="600" loading="lazy"/></div><div><h3>{s.title}</h3><p>{s.description}</p><span>Explore service ↗</span></div></a>)}</div></section>
    <section className="payroll-closing"><div className="payroll-container"><div><h2>Plan your first payroll handoff.</h2><p>Share the workflow, the source records and the approval requirements. We can help you define a focused first assignment.</p></div><Action>Book a free discovery call</Action></div></section>
  </div>;
}
