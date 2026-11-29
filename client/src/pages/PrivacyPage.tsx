import Layout from '@/components/Layout';
import { PageHeader } from '@/components/ui/headers';
import { useLanguage } from '@/hooks/useLanguage';
import { PRIVACY } from '@/content/privacy';

const PrivacyPage = () => {
  const { language } = useLanguage();
  const p = PRIVACY[language];
  return (
    <Layout page="privacy">
      <PageHeader title={p.title} subtitle={p.subtitle} />
      <section className="pb-20 bg-night">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <article className="max-w-3xl space-y-10">
            <p className="text-sm text-ink-3">{p.updated}</p>
            {p.sections.map((s) => (
              <div key={s.title}>
                <h2 className="font-display text-xl font-semibold text-white mb-3">{s.title}</h2>
                {s.paragraphs?.map((text) => (
                  <p key={text} className="text-ink-2 leading-relaxed mb-3">{text}</p>
                ))}
                {s.items && (
                  <ul className="list-disc pl-5 space-y-2 text-ink-2 leading-relaxed">
                    {s.items.map((text) => <li key={text}>{text}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </article>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPage;
