import Link from "next/link";

const board = [
  { role: "President", name: "TBA" },
  { role: "Vice President", name: "TBA" },
  { role: "Secretary General", name: "TBA" },
  { role: "Treasurer", name: "TBA" },
  { role: "Board Member", name: "TBA" },
  { role: "Board Member", name: "TBA" },
];

const committees = [
  {
    title: "Scientific & Education Committee",
    scope: [
      "Annual scientific meeting planning",
      "CME activities and workshops",
      "Training and educational content",
    ],
  },
  {
    title: "Standards & Quality Committee",
    scope: [
      "Clinical standards and best practice promotion",
      "Patient safety initiatives",
      "Quality improvement support",
    ],
  },
  {
    title: "Research & Publications Committee",
    scope: [
      "Research collaboration and facilitation",
      "Scientific publications and communication",
      "Future national initiatives (as applicable)",
    ],
  },
  {
    title: "Membership & Professional Affairs Committee",
    scope: [
      "Membership review and engagement",
      "Professional development support",
      "Community and member services",
    ],
  },
];

export default function GovernancePage() {
  return (
    <div>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="text-xs font-semibold text-slate-600">Governance</div>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-slate-900">
            Governance Framework
          </h1>
          <p className="mt-4 max-w-3xl text-slate-700">
            ONS operates under a governance framework supporting transparency, professionalism,
            and alignment with national healthcare priorities. Board and committee details will be
            confirmed with official stakeholders.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/membership"
              className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Membership
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Contact Secretariat
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border p-6">
            <div className="text-sm font-semibold text-slate-900">Mandate</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>Promote excellence in neurosurgical care and education</li>
              <li>Support scientific collaboration and CME</li>
              <li>Encourage standards, quality, and patient safety</li>
              <li>Represent the professional community and trainees</li>
            </ul>
          </div>

          <div className="rounded-lg border p-6">
            <div className="text-sm font-semibold text-slate-900">Governance Principles</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
              <li>Transparency in society operations</li>
              <li>Ethical standards and professional integrity</li>
              <li>Accountability and structured decision-making</li>
              <li>Collaboration with national stakeholders</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="text-2xl font-semibold text-slate-900">Board of Directors</h2>
          <p className="mt-2 text-sm text-slate-700">
            Names to be announced officially (TBA) after stakeholder validation.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {board.map((m, idx) => (
              <div key={idx} className="rounded-lg border bg-white p-6">
                <div className="text-xs font-semibold text-slate-600">{m.role}</div>
                <div className="mt-1 text-base font-semibold text-slate-900">{m.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="text-2xl font-semibold text-slate-900">Committees</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-700">
            Committees deliver key programs and support the Society’s strategic priorities.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {committees.map((c) => (
              <div key={c.title} className="rounded-lg border bg-white p-6">
                <div className="text-base font-semibold text-slate-900">{c.title}</div>
                <div className="mt-3 text-xs font-semibold text-slate-600">Scope</div>
                <ul className="mt-2 space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {c.scope.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border bg-slate-50 p-6">
            <div className="text-sm font-semibold text-slate-900">Note</div>
            <p className="mt-2 text-sm text-slate-700">
              This website is a draft for stakeholder review. Final content, board names,
              and official documents will be published upon formal validation.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}