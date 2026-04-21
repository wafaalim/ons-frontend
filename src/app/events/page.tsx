import Link from "next/link";

type EventItem = {
  title: string;
  date: string; // ISO or plain
  location: string;
  type: "Conference" | "CME" | "Workshop" | "Meeting";
  description: string;
  status: "Upcoming" | "Draft";
  ctaLabel: string;
  ctaHref: string;
};

const events: EventItem[] = [
  {
    title: "ONS Annual Scientific Meeting 2026",
    date: "2026-06-15",
    location: "Muscat, Oman",
    type: "Conference",
    description:
      "Scientific sessions, keynote lectures, and professional networking for neurosurgeons and trainees.",
    status: "Draft",
    ctaLabel: "Request details",
    ctaHref: "/contact",
  },
  {
    title: "CME Program Announcement",
    date: "2026-04-01",
    location: "Muscat, Oman",
    type: "CME",
    description:
      "A series of CME activities supporting continuous professional development (details to be announced).",
    status: "Draft",
    ctaLabel: "Contact Secretariat",
    ctaHref: "/contact",
  },
  {
    title: "Hands-on Workshop (TBA)",
    date: "2026-05-10",
    location: "TBA",
    type: "Workshop",
    description:
      "Practical training workshop for neurosurgical techniques (final topic and faculty pending confirmation).",
    status: "Draft",
    ctaLabel: "Register interest",
    ctaHref: "/contact",
  },
  {
    title: "ONS Board & Committee Meeting",
    date: "2026-03-20",
    location: "Muscat, Oman",
    type: "Meeting",
    description:
      "Governance and planning meeting to validate priorities, committees, and annual agenda.",
    status: "Draft",
    ctaLabel: "View governance",
    ctaHref: "/governance",
  },
];

function formatDate(d: string) {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function badge(type: EventItem["type"]) {
  const base = "inline-flex rounded-full border px-3 py-1 text-xs font-semibold";
  switch (type) {
    case "Conference":
      return `${base} border-slate-300 bg-white text-slate-700`;
    case "CME":
      return `${base} border-slate-300 bg-slate-50 text-slate-700`;
    case "Workshop":
      return `${base} border-slate-300 bg-white text-slate-700`;
    case "Meeting":
      return `${base} border-slate-300 bg-slate-50 text-slate-700`;
  }
}

export default function EventsPage() {
  return (
    <div>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="text-xs font-semibold text-slate-600">Events</div>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-slate-900">
            Upcoming Events & CME Activities
          </h1>
          <p className="mt-4 max-w-3xl text-slate-700">
            This is a draft schedule for stakeholder review. Dates and details will be confirmed and
            published officially.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Contact for registration
            </Link>
            <Link
              href="/news"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              News & announcements
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="grid gap-6 md:grid-cols-2">
            {events.map((e) => (
              <article key={e.title} className="rounded-lg border bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={badge(e.type)}>{e.type}</span>
                      <span className="text-xs font-semibold text-slate-600">
                        {e.status}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-semibold text-slate-900">
                      {e.title}
                    </h2>
                    <div className="mt-2 text-sm text-slate-600">
                      {formatDate(e.date)} • {e.location}
                    </div>
                  </div>

                  <div className="shrink-0 rounded-md border bg-slate-50 px-3 py-2 text-center">
                    <div className="text-xs font-semibold text-slate-600">Date</div>
                    <div className="text-sm font-semibold text-slate-900">{formatDate(e.date)}</div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-700">{e.description}</p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={e.ctaHref}
                    className="rounded-md bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    {e.ctaLabel} →
                  </Link>

                  <Link
                    href="/contact"
                    className="text-sm font-semibold text-slate-900 hover:underline"
                  >
                    Secretariat →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-lg border bg-slate-50 p-6">
            <div className="text-sm font-semibold text-slate-900">Note</div>
            <p className="mt-2 text-sm text-slate-700">
              Event details, accreditation, and registration will be published after stakeholder validation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}