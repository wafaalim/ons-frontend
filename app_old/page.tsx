import Link from "next/link";

async function getLatestArticles() {
  const res = await fetch(
    "http://localhost:1337/api/articles?sort=createdAt:desc&pagination[limit]=3",
    { cache: "no-store" }
  );

  if (!res.ok) {
    // utile pour debug
    const text = await res.text();
    throw new Error(`Failed to fetch articles (${res.status}): ${text}`);
  }

  return res.json();
}

type AnyArticle = any;

function pickArticleFields(article: AnyArticle) {
  // Strapi v4 => { id, attributes: { title, description, slug } }
  // Strapi v5 => { id, title, description, slug }
  const a = article?.attributes ?? article ?? {};
  return {
    id: article?.id ?? a?.id,
    title: a?.title ?? "",
    description: a?.description ?? "",
    slug: a?.slug ?? "",
  };
}

export default async function Home() {
  let articles: AnyArticle[] = [];

  try {
    const articlesData = await getLatestArticles();
    articles = Array.isArray(articlesData?.data) ? articlesData.data : [];
  } catch (e) {
    // on laisse articles vide, et on affiche un message plus bas
    articles = [];
  }

  return (
    <div className="w-full">
      {/* Top institutional bar */}
      <div className="mb-10 border-b border-slate-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs text-slate-600">
          <span>Official website — Oman Neurosurgical Society (ONS)</span>
          <span className="hidden sm:inline">Muscat, Sultanate of Oman</span>
        </div>
        <div className="h-[2px] w-full bg-gradient-to-r from-emerald-600 via-white to-red-600 opacity-30" />
      </div>

      {/* Hero */}
      <section className="grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Official communication
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
            Advancing neurosurgical standards in Oman
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700">
            A professional, non-profit organization dedicated to excellence in patient care,
            medical education, research, and professional collaboration across the Sultanate of Oman.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              About ONS
            </Link>

            <Link
              href="/membership"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-900 hover:border-slate-400"
            >
              Join the Society
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Stat label="Focus" value="Quality of care" />
            <Stat label="Priority" value="Education & CME" />
            <Stat label="Impact" value="National standards" />
          </div>
        </div>

        {/* Institutional card */}
        <div className="md:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Institutional overview
            </p>

            <dl className="mt-4 space-y-4">
              <InfoRow label="Legal status" value="Professional, non-profit society" />
              <InfoRow label="Location" value="Muscat, Oman" />
              <InfoRow label="Scope" value="Neurosurgery" />
            </dl>

            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-900">Mission statement</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                “Committed to advancing neurosurgical standards and improving patient care in Oman.”
              </p>
            </div>

            {/* Optionnel: à enlever en prod */}
            <div className="mt-6 flex gap-3">
              <a
                href="http://127.0.0.1:1337/admin"
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-xl border border-slate-300 px-4 py-2 text-center text-sm font-medium hover:border-slate-400"
              >
                Strapi Admin
              </a>
              <a
                href="http://127.0.0.1:1337/api/about"
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-xl border border-slate-300 px-4 py-2 text-center text-sm font-medium hover:border-slate-400"
              >
                About API
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key sections */}
      <section className="mt-16 grid gap-6 md:grid-cols-3">
        <Card title="Education">
          Continuous Medical Education (CME), workshops, and training pathways to support neurosurgical teams.
        </Card>
        <Card title="Research">
          Scientific exchange and research initiatives aligned with national needs and international best practices.
        </Card>
        <Card title="Standards">
          Contribution to national clinical standards and quality frameworks to improve patient outcomes.
        </Card>
      </section>

      {/* Updates */}
      <section id="updates" className="mt-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-slate-950">
              Latest updates
            </h2>
            <p className="mt-2 text-sm text-slate-700">
              Official announcements and news from Strapi Articles.
            </p>
          </div>
          <Link href="/news" className="text-sm font-medium text-slate-900 hover:underline">
            View all →
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700">
            No updates available yet (or API not reachable).
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {articles.map((raw) => {
              const a = pickArticleFields(raw);
              return (
                <div
                  key={a.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="text-sm font-semibold text-slate-900">
                    {a.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-700">
                    {a.description}
                  </p>

                  {a.slug ? (
                    <Link
                      href={`/news/${a.slug}`}
                      className="mt-3 inline-block text-sm font-medium text-red-600 hover:underline"
                    >
                      Read more →
                    </Link>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-medium text-slate-900">{value}</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-6">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="text-sm font-medium text-slate-900 text-right">{value}</dd>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-700">{children}</p>
    </div>
  );
}