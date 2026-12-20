import { notFound } from 'next/navigation';
import { Header, Footer, CTA, JsonLd } from '../../components';
import { blogDetails, blogPosts, site } from '../../data';
import { ArticleToc, ArticleTocMobile } from '../../article-toc';
import { Dec15Article } from '../../dec15-payroll-article';
import { dec15Article } from '../../dec15-blog';
import { Dec16Article } from '../../dec16-payroll-services-article';
import { dec16Article } from '../../dec16-payroll-services';
import { Dec17Article } from '../../dec17-payroll-software-article';
import { dec17Article } from '../../dec17-payroll-software';
import { Dec18Article } from '../../dec18-payroll-outsourcing-article';
import { dec18Article } from '../../dec18-payroll-outsourcing';
import { Dec19Article } from '../../dec19-payroll-services-small-business-article';
import { dec19Article } from '../../dec19-payroll-services-small-business';

const siteUrl = 'https://outsourcepayrollcompany.com';

const publicationDateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
});
const formatPublicationDate = (value: string) => publicationDateFormatter.format(new Date(`${value}T00:00:00Z`));
const relatedBlogHref = (value: string) => value.startsWith('/blog/') ? value : `/blog/${value.replace(/^\/+/, '')}`;
const relatedBlogLabel = (value: string) => value.replace(/^\/blog\//, '').replaceAll('-', ' ');

const basicGuides: Record<string, {
  intro: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}> = {
  'outsource-payroll-company-tasks-to-outsource': {
    intro: 'The best first tasks repeat every pay cycle, follow a clear example, and leave a record for your payroll owner to check.',
    sections: [
      {
        heading: 'Start with missing inputs',
        paragraphs: ['A Filipino payroll assistant can chase timesheets, manager approvals, PTO notes, and employee-change forms. Put every missing item in one tracker with a due date and owner. The assistant prepares the list; your payroll owner decides what happens when an item is late or disputed.'],
      },
      {
        heading: 'Hand off sorting before decisions',
        paragraphs: ['Payroll inboxes contain both routine requests and sensitive questions. Approved status replies, document requests, ticket tags, and routing are reasonable support tasks. Questions about pay amounts, taxes, garnishments, benefits, bank details, or terminations should go straight to an authorized owner.'],
      },
      {
        heading: 'Keep risky work with the owner',
        paragraphs: ['Do not use an outsourced support role to approve final payroll, change pay rates, decide deductions, or alter bank details alone. Give the Filipino payroll assistant the least access needed for the first task and add permissions only when a real need appears.'],
        bullets: ['Good first lane: timesheet follow-up and a missing-item report', 'Good first lane: employee-change log preparation', 'Keep in-house: final payroll approval and provider submission'],
      },
    ],
  },
  'outsource-payroll-company-provider-questions': {
    intro: 'A useful provider call should make clear who does the work and which decisions stay with you. It should also spell out the access the role needs.',
    sections: [
      {
        heading: 'Ask who handles the payroll queue',
        paragraphs: ['Ask whether the person assigned to your account is a Filipino payroll support worker based in the Philippines, who trains them, and who covers absences. Request a plain explanation of the hiring and supervision process rather than a broad promise about talent quality.'],
      },
      {
        heading: 'Walk through one pay cycle',
        paragraphs: ['Bring a real example of a late timesheet, an employee change, or a payroll inbox question. Ask the provider to explain who collects the record, who checks it, who contacts the manager, and who approves the final action. If the answer skips the owner approval step, keep asking.'],
        bullets: ['Which systems will the Filipino payroll worker use?', 'How are access changes logged and removed?', 'Which questions must go to our payroll owner?', 'What does the provider review before each handoff?'],
      },
      {
        heading: 'Ask how the provider handles problems',
        paragraphs: ['Payroll support needs a clear path for mistakes, absences, and urgent questions near cut-off. Ask who receives an escalation, how the issue is recorded, and how access is closed if the assignment ends. Get these answers in writing before sharing employee data.'],
      },
    ],
  },
  'outsource-payroll-company-onboarding-checklist': {
    intro: 'Use the first pay cycle to teach one narrow handoff. Do not begin by moving the whole payroll process.',
    sections: [
      {
        heading: 'Before the first login',
        paragraphs: ['Choose the first task, name the payroll owner, and write the stop rules. Create a named account for the Filipino payroll assistant, turn on multifactor authentication, and limit access to the systems and folders needed for that task.'],
        bullets: ['One written task with a due date', 'Two or three approved examples', 'A named owner and backup owner', 'A list of changes the assistant may not approve'],
      },
      {
        heading: 'During the first pay cycle',
        paragraphs: ['Have the assistant update one tracker with source links, missing items, owners, and due dates. The payroll owner should review exceptions before anything goes to the payroll provider. Correct the checklist when a question exposes a missing rule.'],
      },
      {
        heading: 'After payroll closes',
        paragraphs: ['Review what arrived late, what required an owner decision, and which permissions were never used. Remove unneeded access. Keep the first task only if the output is easy to inspect, then decide whether another payroll admin task is ready to move.'],
      },
    ],
  },
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  const canonical = `${siteUrl}/blog/${slug}`;
  const image = blogDetails[slug]?.rich?.image ?? (post && 'image' in post ? post.image : undefined);

  return {
    title: post?.title || 'Payroll guide',
    description: post?.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post?.title || 'Payroll guide',
      description: post?.excerpt,
      url: canonical,
      siteName: site.brand,
      type: 'article',
      images: image ? [{ url: `${siteUrl}${image}` }] : undefined,
    },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === dec19Article.slug) return <Dec19Article article={dec19Article} />;
  if (slug === dec18Article.slug) return <Dec18Article article={dec18Article} />;
  if (slug === dec17Article.slug) return <Dec17Article article={dec17Article} />;
  if (slug === dec16Article.slug) return <Dec16Article article={dec16Article} />;
  if (slug === dec15Article.slug) return <Dec15Article article={dec15Article} />;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  const detail = blogDetails[post.slug];
  const basicGuide = basicGuides[post.slug];
  const postUrl = `${siteUrl}/blog/${post.slug}`;
  const rich = detail?.rich;
  const postImage = 'image' in post && typeof post.image === 'string' ? post.image : undefined;
  const published = 'published' in post ? post.published : rich?.published;
  const modified = 'updated' in post ? post.updated : published;
  const tocEntries = detail
    ? [
        ...(rich ? [{ id: 'direct-answer-heading', label: 'The short answer' }] : []),
        { id: 'takeaways-heading', label: 'What to keep in the plan' },
        { id: 'readiness-heading', label: 'Payroll handoff readiness check' },
        ...(rich?.banners[0] ? [{ id: 'banner-1', label: rich.banners[0].heading }] : []),
        ...detail.sections.map((section, index) => ({ id: `section-${index + 1}`, label: section.heading })),
        ...(detail.contextualLink ? [{ id: 'contextual-link-heading', label: detail.contextualLink.heading }] : []),
        ...(detail.publication ? [{ id: 'related-articles', label: 'Related articles' }] : []),
        ...(rich?.banners[1] ? [{ id: 'banner-2', label: rich.banners[1].heading }] : []),
        { id: 'brief-heading', label: 'Payroll support role brief' },
        ...(rich?.banners[2] ? [{ id: 'banner-3', label: rich.banners[2].heading }] : []),
        ...(rich ? [{ id: 'related-heading', label: 'Keep planning' }] : []),
        { id: 'faq', label: 'Questions from payroll buyers' },
        { id: 'sources', label: 'Sources' },
      ]
    : basicGuide
      ? [{ id: 'basic-answer', label: 'The short answer' }, ...basicGuide.sections.map((section, index) => ({ id: `section-${index + 1}`, label: section.heading }))]
      : [];

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${postUrl}#article`,
      headline: post.title,
      description: post.excerpt,
      url: postUrl,
      mainEntityOfPage: { '@id': `${postUrl}#webpage` },
      author: { '@type': 'Organization', name: site.brand, url: siteUrl },
      publisher: { '@type': 'Organization', name: site.brand, url: siteUrl },
      ...(published ? { datePublished: published, dateModified: modified } : {}),
      ...(detail ? {
        citation: detail.sources.map((source) => source.url),
        hasPart: detail.sections.map((section, index) => ({
          '@type': 'WebPageElement',
          '@id': `${postUrl}#section-${index + 1}`,
          name: section.heading,
        })),
      } : {}),
    },
    {
      '@type': 'WebPage',
      '@id': `${postUrl}#webpage`,
      name: post.title,
      description: post.excerpt,
      url: postUrl,
      mainEntity: { '@id': `${postUrl}#article` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${siteUrl}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
      ],
    },
  ];

  if (detail) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${postUrl}#faq`,
      mainEntity: detail.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  const schema = { '@context': 'https://schema.org', '@graph': graph };

  return (
    <>
      <Header hidePricing={Boolean(rich)} />
      <main id="main-content" className="section guide-page">
        <JsonLd data={schema} />
        <div className="container"><ArticleTocMobile entries={tocEntries} /><div className="article-layout">
        <ArticleToc entries={tocEntries} relatedHref="/services" />
        <article className={`guide-article${rich ? ' publisher-article' : ''}`} data-article-marker={rich?.marker}>
          <p className="eyebrow">{site.brand} guide</p>
          <h1>{post.title}</h1>
          {'published' in post && <p className="article-published">Published <time dateTime={post.published}>{formatPublicationDate(post.published)}</time></p>}
          {postImage && <img className="article-hero-image" src={postImage} alt="" width={1200} height={630} />}
          {rich?.image && <img className="article-hero-image" src={rich.image} alt="" width={1024} height={1024} />}
          <p className="lead">{post.excerpt}</p>
          {rich && <p className="article-published"><time dateTime={rich.published}>{new Date(`${rich.published}T00:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</time></p>}

          {detail ? (
            <>
              {rich && <section className="article-direct-answer" aria-labelledby="direct-answer-heading">
                <h2 id="direct-answer-heading">The short answer</h2>
                {rich.directAnswer.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>}

              {rich && <section className="article-stat-grid" aria-label="Evidence snapshot">
                {rich.stats.map((stat) => <article className="article-stat" key={stat.value + stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.note}</small></article>)}
              </section>}

              <aside className="guide-callout" aria-labelledby="takeaways-heading">
                <h2 id="takeaways-heading">What to keep in the plan</h2>
                <ul>{detail.takeaways.map((item) => <li key={item}>{item}</li>)}</ul>
              </aside>

              <section className="guide-block" aria-labelledby="readiness-heading">
                <h2 id="readiness-heading">Payroll handoff readiness check</h2>
                <p>{rich ? 'Use this table before a provider or Philippines-based payroll support specialist receives access. Match every row to a named owner before the first login.' : 'Use this table before a provider or Filipino payroll support worker receives access.'}</p>
                <div className="guide-table-wrap">
                  <table className="guide-table">
                    <thead><tr><th>Work area</th><th>Ready to hand off when</th><th>Owner check</th></tr></thead>
                    <tbody>{detail.readinessRows.map((row) => <tr key={row.area}><th scope="row">{row.area}</th><td>{row.ready}</td><td>{row.ownerCheck}</td></tr>)}</tbody>
                  </table>
                </div>
              </section>

              {rich && <figure className="article-visual article-chart" data-visual="third-party-chart">
                <svg viewBox="0 0 680 360" role="img" aria-labelledby="third-party-chart-title third-party-chart-desc">
                  <title id="third-party-chart-title">{rich.chart.title}</title>
                  <desc id="third-party-chart-desc">{rich.chart.description}</desc>
                  <line x1="94" y1="286" x2="626" y2="286" className="chart-axis" />
                  <line x1="94" y1="56" x2="94" y2="286" className="chart-axis" />
                  <text x="74" y="290" textAnchor="end">0%</text>
                  <text x="74" y="216" textAnchor="end">10%</text>
                  <text x="74" y="143" textAnchor="end">20%</text>
                  <text x="74" y="69" textAnchor="end">30%</text>
                  <rect x="178" y="176" width="128" height="110" rx="12" className="chart-bar chart-bar-muted" />
                  <rect x="404" y="66" width="128" height="220" rx="12" className="chart-bar" />
                  <text x="242" y="162" textAnchor="middle" className="chart-value">15%</text>
                  <text x="468" y="52" textAnchor="middle" className="chart-value">30%</text>
                  <text x="242" y="320" textAnchor="middle">Prior comparison</text>
                  <text x="468" y="320" textAnchor="middle">2025 report</text>
                </svg>
                <figcaption><strong>{rich.chart.title}</strong><span className="chart-methods">{rich.chart.methods}</span></figcaption>
              </figure>}

              {rich && <blockquote className="article-quote">
                <p>“{rich.quote.text}”</p>
                <cite><a href={rich.quote.url} rel="noreferrer">{rich.quote.attribution}</a></cite>
              </blockquote>}

              {rich && rich.banners.slice(0, 1).map((banner) => <aside id="banner-1" className="article-banner banner-blue" data-banner-rotation="1" key={banner.heading}><div><span>{banner.eyebrow}</span><h2>{banner.heading}</h2><p>{banner.text}</p></div><a href={banner.href}>{banner.label}</a></aside>)}

              {detail.sections.map((section, index) => (
                <section className="guide-block" id={`section-${index + 1}`} key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
                </section>
              ))}

              {detail.contextualLink && <section className="guide-block article-contextual-link" aria-labelledby="contextual-link-heading">
                <h2 id="contextual-link-heading">{detail.contextualLink.heading}</h2>
                <p>{detail.contextualLink.body}</p>
                <a href={detail.contextualLink.href}>{detail.contextualLink.label}</a>
              </section>}

              {detail.publication && <section id="related-articles" className="guide-block article-publication-links article-related" aria-label="Related payroll resources">
                <p>Continue the workflow with <a href={detail.publication.internalLinks[0]}>operations support</a> and <a href={detail.publication.internalLinks[1]}>reporting and QA support</a>. For the access principle behind this routine, review <a href={detail.publication.externalLink} rel="noreferrer">NIST Zero Trust Architecture</a>.</p>
                <h2>Related articles</h2>
                <ul>{detail.publication.related.map((related) => <li key={related}><a href={relatedBlogHref(related)}>{relatedBlogLabel(related)}</a></li>)}</ul>
              </section>}

              {rich && <figure className="article-visual article-process" data-visual="payroll-access-path">
                <svg viewBox="0 0 920 250" role="img" aria-labelledby="access-path-title access-path-desc">
                  <title id="access-path-title">{rich.graphic.title}</title>
                  <desc id="access-path-desc">{rich.graphic.description}</desc>
                  {rich.graphic.steps.map((step, index) => {
                    const x = 20 + index * 230;
                    return <g key={step}>
                      <rect x={x} y="72" width="190" height="104" rx="18" className={index === 2 ? 'process-owner' : 'process-box'} />
                      <text x={x + 95} y="120" textAnchor="middle" className="process-number">{index + 1}</text>
                      <text x={x + 95} y="148" textAnchor="middle" className="process-label">{step}</text>
                      {index < rich.graphic.steps.length - 1 && <>
                        <path d={`M ${x + 194} 124 H ${x + 214}`} className="process-arrow" />
                        <polygon points={`${x + 214},116 ${x + 226},124 ${x + 214},132`} className="process-arrowhead" />
                      </>}
                    </g>;
                  })}
                </svg>
                <figcaption><strong>{rich.graphic.title}</strong><span>Each arrow is a handoff. The owner review stays separate from record preparation.</span></figcaption>
              </figure>}

              {rich && rich.banners.slice(1, 2).map((banner) => <aside id="banner-2" className="article-banner banner-green" data-banner-rotation="2" key={banner.heading}><div><span>{banner.eyebrow}</span><h2>{banner.heading}</h2><p>{banner.text}</p></div><a href={banner.href}>{banner.label}</a></aside>)}

              <section className="guide-brief" aria-labelledby="brief-heading">
                <p className="eyebrow">Copy-ready brief</p>
                <h2 id="brief-heading">Payroll support role brief</h2>
                <p>Replace the tool names and owner details, then use this list in a provider call or job brief.</p>
                <ul>{detail.roleBrief.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>

              {rich && rich.banners.slice(2, 3).map((banner) => <aside id="banner-3" className="article-banner banner-dark" data-banner-rotation="3" key={banner.heading}><div><span>{banner.eyebrow}</span><h2>{banner.heading}</h2><p>{banner.text}</p></div><a href={banner.href}>{banner.label}</a></aside>)}

              {rich && <section className="guide-block article-related" aria-labelledby="related-heading">
                <h2 id="related-heading">Keep planning</h2>
                <ul>{rich.internalLinks.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul>
              </section>}

              <section className="guide-block" id="faq">
                <h2>Questions from payroll buyers</h2>
                <div className="guide-faqs">{detail.faqs.map((faq) => <div className="card" key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}</div>
              </section>

              <section className="guide-sources" id="sources" aria-labelledby="sources-heading">
                <h2 id="sources-heading">Sources</h2>
                <ol>{detail.sources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{source.name}</a><span>{source.note}</span></li>)}</ol>
              </section>
            </>
          ) : basicGuide ? (
            <>
              <aside id="basic-answer" className="guide-callout"><h2>The short answer</h2><p>{basicGuide.intro}</p></aside>
              {basicGuide.sections.map((section, index) => <section className="guide-block" id={`section-${index + 1}`} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>)}
            </>
          ) : (
            <div className="card guide-block"><p>This payroll guide is not available.</p></div>
          )}
        </article></div></div>
        <CTA />
      </main>
      <Footer hidePricing={Boolean(rich)} />
    </>
  );
}
