import { Header, Footer, JsonLd } from './components';
import { dec19Article } from './dec19-payroll-services-small-business';

type Article = typeof dec19Article;
type Block = (typeof dec19Article.blocks)[number];

function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<a key={`${match.index}-${match[2]}`} href={match[2]}>{match[1]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export function Dec19Article({ article = dec19Article }: { article?: Article }) {
  const postUrl = `https://outsourcepayrollcompany.com/blog/${article.slug}`;
  const publishedLabel = dateFormatter.format(new Date(`${article.published}T00:00:00Z`));
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${postUrl}#article`,
      headline: article.title,
      description: article.description,
      url: postUrl,
      mainEntityOfPage: { '@id': `${postUrl}#webpage` },
      author: { '@type': 'Organization', name: 'Outsource Payroll Company', url: 'https://outsourcepayrollcompany.com' },
      publisher: { '@type': 'Organization', name: 'Outsource Payroll Company', url: 'https://outsourcepayrollcompany.com' },
      datePublished: article.published,
      dateModified: article.published,
      image: `https://outsourcepayrollcompany.com${article.image}`,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://outsourcepayrollcompany.com' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://outsourcepayrollcompany.com/blog' },
        { '@type': 'ListItem', position: 3, name: article.title, item: postUrl },
      ],
    },
  ];

  const faqBlock = article.blocks.find((block) => block.type === 'faq');
  if (faqBlock && faqBlock.type === 'faq') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${postUrl}#faq`,
      mainEntity: faqBlock.items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer.join(' ') },
      })),
    });
  }

  return (
    <>
      <Header hidePricing={true} />
      <main id="main-content" className="section dec19-page">
        <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />
        <div className="container">
          <details className="dec19-mobile-toc">
            <summary>Table of contents</summary>
            <nav aria-label="Mobile table of contents">
              <ol>{article.nav.map((entry) => <li key={entry.id}><a href={`#${entry.id}`}>{entry.label}</a></li>)}</ol>
            </nav>
          </details>
          <div className="dec19-layout">
            <aside className="dec19-sidebar" aria-label="Article sidebar">
              <div className="dec19-toc">
                <h2>On this page</h2>
                <nav aria-label="Table of contents">
                  <ol>{article.nav.map((entry) => <li key={entry.id}><a href={`#${entry.id}`}>{entry.label}</a></li>)}</ol>
                </nav>
              </div>
              <div className="dec19-side-cta">
                <p className="dec19-side-eyebrow">Payroll support</p>
                <h3>Need help with payroll prep?</h3>
                <p>Share your cutoff, systems, and owner map. We will shape a practical support lane.</p>
                <a className="editorial-sidebar-cta" href="/contact-us">Plan payroll support</a>
              </div>
            </aside>
            <article className="dec19-article">
              <header className="dec19-hero">
                <div className="dec19-hero-copy">
                  <p className="eyebrow">Outsource Payroll Company guide</p>
                  <h1>{article.title}</h1>
                  <p className="dec19-meta">Published <time dateTime={article.published}>{publishedLabel}</time> · {article.minutes} min read</p>
                  <p className="dec19-lead">{article.description}</p>
                </div>
                <div className="dec19-hero-media">
                  <img src={article.image} alt={article.imageAlt} width={1200} height={630} />
                </div>
              </header>
              <div className="dec19-body" data-article-body="true">
                {article.blocks.map((block: Block, index: number) => {
                  if (block.type === 'section') {
                    return (
                      <section className="dec19-section" key={block.id}>
                        <h2 id={block.id}>{block.heading}</h2>
                        {block.paragraphs.map((paragraph, i) => <p key={i}><Inline text={paragraph} /></p>)}
                      </section>
                    );
                  }
                  if (block.type === 'banner') {
                    return (
                      <aside className="dec19-banner" key={`banner-${index}`} data-article-banner="true">
                        <div className="article-banner-panel">
                          <div>
                            <span className="dec19-banner-eyebrow">{block.eyebrow}</span>
                            <h2>{block.heading}</h2>
                            <p>{block.text}</p>
                          </div>
                          <a className="owner-sheet-banner-button article-banner-cta" data-banner-cta="true" href={block.href}>{block.label}</a>
                        </div>
                      </aside>
                    );
                  }
                  if (block.type === 'table') {
                    return (
                      <section className="dec19-section dec19-table-section" key={block.id}>
                        <h3 id={block.id}>{block.heading}</h3>
                        <div className="table-wrap dec19-table-wrap" tabIndex={0} role="region" aria-label={block.heading}>
                          <table>
                            <thead>
                              <tr>{block.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr>
                            </thead>
                            <tbody>
                              {block.rows.map((row, rowIndex) => (
                                <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        {block.after.map((paragraph, i) => <p key={i}><Inline text={paragraph} /></p>)}
                      </section>
                    );
                  }
                  if (block.type === 'faq') {
                    return (
                      <section className="dec19-section" key={block.id}>
                        <h2 id={block.id}>{block.heading}</h2>
                        <div className="dec19-faqs">
                          {block.items.map((item) => (
                            <div className="dec19-faq" key={item.question}>
                              <h3>{item.question}</h3>
                              {item.answer.map((line, i) => <p key={i}><Inline text={line} /></p>)}
                            </div>
                          ))}
                        </div>
                      </section>
                    );
                  }
                  return (
                    <section className="dec19-section dec19-refs" key={block.id}>
                      <h2 id={block.id}>{block.heading}</h2>
                      <ul>
                        {block.items.map((item) => <li key={item.url}><a href={item.url} rel="noreferrer">{item.label}</a></li>)}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer hidePricing={true} />
    </>
  );
}
