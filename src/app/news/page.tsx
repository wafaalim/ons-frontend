import Link from "next/link";

export const dynamic = "force-dynamic";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://127.0.0.1:1337";

type Article = {
  id: number;
  title: string;
  description: string;
  slug: string;
  publishedAt?: string;
  createdAt?: string;
};

async function getArticles(): Promise<Article[]> {
  try {
    const url = `${STRAPI_URL}/api/articles?pagination[pageSize]=50&sort[0]=publishedAt:desc`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return [];
    const json = await res.json();
    return (json?.data ?? []) as Article[];
  } catch (e) {
    console.error("Strapi fetch failed (articles):", e);
    return [];
  }
}

export default async function NewsPage() {
  const articles = await getArticles();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-slate-900">News</h1>
      <p className="mt-2 text-slate-700">
        Updates, announcements, and activities of Oman Neurosurgical Society.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {articles.map((a) => (
          <article key={a.id} className="rounded-lg border bg-white p-6">
            <div className="text-xs text-slate-600">
              {new Date(a.publishedAt ?? a.createdAt ?? Date.now()).toLocaleDateString(
                "en-GB",
                { day: "2-digit", month: "short", year: "numeric" }
              )}
            </div>

            <h2 className="mt-2 text-lg font-semibold text-slate-900">{a.title}</h2>
            <p className="mt-2 text-sm text-slate-700">{a.description}</p>

            <Link
              href={`/news/${encodeURIComponent(a.slug)}`}
              className="mt-4 inline-block text-sm font-semibold text-slate-900 hover:underline"
            >
              Read more →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}