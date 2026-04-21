import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://127.0.0.1:1337";

type Article = {
  id: number;
  title: string;
  description: string;
  slug: string;
  publishedAt?: string;
  createdAt?: string;
};

async function getArticleBySlug(slug: string): Promise<Article | null> {
  const url = `${STRAPI_URL}/api/articles?filters[slug][$eq]=${encodeURIComponent(
    slug
  )}&pagination[pageSize]=1`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;

  const json = await res.json();
  return (json?.data?.[0] as Article | undefined) ?? null;
}

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const article = await getArticleBySlug(params.slug);
  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/news" className="text-sm text-slate-600 hover:text-slate-900">
        ← Back to News
      </Link>

      <h1 className="mt-4 text-3xl font-semibold text-slate-900">{article.title}</h1>

      <p className="mt-2 text-sm text-slate-600">
        {new Date(article.publishedAt ?? article.createdAt ?? Date.now()).toLocaleDateString(
          "en-GB",
          { day: "2-digit",
            month: "short",
            year: "numeric",
          }
        )}
      </p>

      <div className="mt-8 rounded-lg border bg-white p-6">
        <p className="text-slate-800">{article.description}</p>
      </div>
    </div>
  );
}