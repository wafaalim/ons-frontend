import Link from "next/link";

const tiers = [
  {
    title: "Consultant / Specialist Member",
    who: "Licensed neurosurgeons practicing in Oman.",
    benefits: ["Voting rights", "Access to CME & events", "Committee participation", "Official society membership certificate"],
    fee: "OMR [xx] / year",
  },
  {
    title: "Resident / Trainee Member",
    who: "Neurosurgery residents and fellows.",
    benefits: ["Discounted events", "Mentorship opportunities", "Education resources", "Trainee networking"],
    fee: "OMR [xx] / year",
  },
  {
    title: "Student / Affiliate Member",
    who: "Medical students or allied professionals (as applicable).",
    benefits: ["Society updates", "Selected events access", "Community participation"],
    fee: "OMR [xx] / year",
  },
];

export default function MembershipPage() {
  return (
    <div>
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="text-xs font-semibold text-slate-600">Membership</div>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-slate-900">
            Join the Oman Neurosurgical Society
          </h1>
          <p className="mt-4 max-w-3xl text-slate-700">
            ONS membership supports professional development, education, and national collaboration.
            Choose the category that matches your profile and apply.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Apply / Request Access
            </Link>
            <Link
              href="/news"
              className="rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Read announcements
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h2 className="text-2xl font-semibold text-slate-900">Membership Categories</h2>
          <p className="mt-2 text-sm text-slate-700">
            Fees and eligibility can be updated once officially approved.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {tiers.map((t) => (
              <div key={t.title} className="rounded-lg border bg-white p-6">
                <div className="text-base font-semibold text-slate-900">{t.title}</div>
                <div className="mt-2 text-sm text-slate-700">{t.who}</div>

                <div className="mt-4 text-xs font-semibold text-slate-600">Benefits</div>
                <ul className="mt-2 space-y-2 text-sm text-slate-700 list-disc pl-5">
                  {t.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="mt-4 rounded-md bg-slate-50 p-3">
                  <div className="text-xs font-semibold text-slate-600">Annual Fee</div>
                  <div className="text-sm font-semibold text-slate-900">{t.fee}</div>
                </div>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex w-full justify-center rounded-md bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Apply →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border bg-white p-6">
            <div className="text-sm font-semibold text-slate-900">Application Process</div>
            <ol className="mt-3 space-y-2 text-sm text-slate-700 list-decimal pl-5">
              <li>Submit membership request (contact form / email).</li>
              <li>Eligibility review by Membership Committee.</li>
              <li>Payment confirmation (annual fee).</li>
              <li>Membership activation and certificate issuance.</li>
            </ol>
          </div>

          <div className="rounded-lg border bg-white p-6">
            <div className="text-sm font-semibold text-slate-900">Need help?</div>
            <p className="mt-2 text-sm text-slate-700">
              Contact the ONS Secretariat for eligibility, fees, or technical access.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              Contact →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}