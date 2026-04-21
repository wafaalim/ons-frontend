import Link from "next/link";

export const metadata = {
  title: "About ONS | Oman Neurosurgical Society",
  description:
    "About the Oman Neurosurgical Society (ONS), its mission, vision, and role in advancing neurosurgical care in Oman.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* PAGE HEADER */}
      <section className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h1 className="text-4xl font-semibold text-slate-900">
            About the Oman Neurosurgical Society
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-700">
            The Oman Neurosurgical Society (ONS) is the official professional
            association representing neurosurgeons and neurosurgical practice
            in the Sultanate of Oman.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section>
        <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 lg:grid-cols-3">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-2 space-y-10">
            {/* WHO WE ARE */}
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Who We Are
              </h2>
              <p className="mt-4 text-slate-700 leading-7">
                Established in <strong>2026</strong>, the Oman Neurosurgical
                Society (ONS) serves as a national scientific and professional
                platform dedicated to advancing neurosurgical care, education,
                research, and clinical standards across Oman.
              </p>
              <p className="mt-4 text-slate-700 leading-7">
                ONS brings together neurosurgeons, trainees, and allied
                professionals to foster collaboration, knowledge exchange, and
                continuous professional development in alignment with national
                healthcare priorities.
              </p>
            </div>

            {/* MISSION */}
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Our Mission
              </h2>
              <ul className="mt-4 space-y-2 text-slate-700 list-disc list-inside">
                <li>Promote excellence in neurosurgical practice and patient safety</li>
                <li>Support education, training, and continuing medical education (CME)</li>
                <li>Encourage scientific research and innovation in neurosurgery</li>
                <li>Facilitate national and international professional collaboration</li>
              </ul>
            </div>

            {/* VISION */}
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                Our Vision
              </h2>
              <p className="mt-4 text-slate-700 leading-7">
                To be a leading national neurosurgical society that contributes
                to the continuous improvement of neurosurgical care and
                positions Oman as a regional reference in education, quality,
                and clinical excellence.
              </p>
            </div>

            {/* ROLE */}
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">
                National Role
              </h2>
              <p className="mt-4 text-slate-700 leading-7">
                The Oman Neurosurgical Society works in coordination with
                relevant healthcare institutions and authorities to support
                professional standards, guideline development, scientific
                activities, and educational initiatives aligned with the
                national healthcare strategy.
              </p>
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="space-y-6">
            <div className="rounded-xl border bg-slate-50 p-6">
              <div className="text-sm font-semibold text-slate-600">
                Established
              </div>
              <div className="mt-1 text-2xl font-semibold text-slate-900">
                2026
              </div>
              <p className="mt-3 text-sm text-slate-700">
                Official society website – draft version for stakeholder and
                Ministry of Health review.
              </p>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <div className="text-sm font-semibold text-slate-600">
                Governance
              </div>
              <p className="mt-2 text-sm text-slate-700">
                Governance structure, board members, and committees will be
                published following official validation.
              </p>
              <Link
                href="/governance"
                className="mt-4 inline-block text-sm font-medium text-slate-900 hover:underline"
              >
                View Governance →
              </Link>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <div className="text-sm font-semibold text-slate-600">
                Contact
              </div>
              <p className="mt-2 text-sm text-slate-700">
                For official inquiries, collaboration, or membership
                information, please contact the Society.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block text-sm font-medium text-slate-900 hover:underline"
              >
                Contact ONS →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}