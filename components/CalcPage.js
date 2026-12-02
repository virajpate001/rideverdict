import PageHero from './PageHero';
import BlockRenderer from './BlockRenderer';
import PostCard from './PostCard';
import JsonLd from './JsonLd';
import { getPostBySlug } from '@/lib/posts';
import site from '@/content/site.json';

export default function CalcPage({ config, children }) {
  const guides = (config.guides || [])
    .map((slug) => {
      const post = getPostBySlug(slug);
      if (!post) console.warn(`[calculator:${config.tool}] guide "${slug}" not found. Fix the slug in content/calculators/${config.tool}.json`);
      return post;
    })
    .filter(Boolean);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: config.schemaName,
    url: `${site.url}/${config.slug}/`,
    description: config.description,
    applicationCategory: config.schemaCategory,
    operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
  };

  return (
    <>
      <JsonLd data={schema} />

      <PageHero
        eyebrow="Free tool"
        lines={[config.heroTitle, <em key="h" className="hl">{config.heroHighlight}</em>]}
      >
        {config.heroText}
      </PageHero>

      <div className="container pad-b">{children}</div>

      <section className="section alt">
        <div className="container narrow">
          <div className="prose"><BlockRenderer blocks={config.content} /></div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <h2 className="h2">Read the <em className="hl">full guide</em></h2>
            </div>
            <div className="grid-3">
              {guides.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}