type AboutResponse = {
  data: {
    title: string;
    blocks?: Array<
      | { __component: "shared.rich-text"; body: string }
      | { __component: "shared.quote"; body: string; title?: string | null }
    >;
  };
};

async function getAbout() {
  const res = await fetch("http://127.0.0.1:1337/api/about", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch About");
  return (await res.json()) as AboutResponse;
}

export default async function AboutPage() {
  const about = await getAbout();
  const title = about.data?.title ?? "About";

  const richText = about.data?.blocks?.find((b) => b.__component === "shared.rich-text");
  const quote = about.data?.blocks?.find((b) => b.__component === "shared.quote");

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b">
        <div className="mx-auto max-w-3xl px-6 py-6 flex items-center justify-between">
          <a href="/" className="font-semibold tracking-tight">Oman Neurosurgical Society</a>
          <nav className="flex gap-6 text-sm text-slate-600">
            <a href="/" className="hover:text-slate-900">Home</a>
            <a href="/about" className="hover:text-slate-900">About</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>

        {richText && (
          <div className="prose prose-slate mt-6 max-w-none">
            {richText.body.split("\n\n").map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        )}

        {quote && (
          <figure className="mt-10 rounded-xl border bg-slate-50 p-6">
            <blockquote className="text-lg text-slate-800">{quote.body}</blockquote>
          </figure>
        )}
      </section>
    </main>
  );
}