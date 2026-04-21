import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="rounded-lg border bg-white overflow-hidden">
            <div className="relative">
              {/* Slide 1 */}
              <div className="relative h-[340px] md:h-[440px]">
                <Image
                  src="/hero-1.jpg"
                  alt="ONS banner"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
                <div className="absolute inset-0 flex items-end">
                  <div className="p-6 md:p-10 max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                      Official society website • Oman
                    </div>
                    <h1 className="mt-3 text-3xl md:text-5xl font-semibold text-white leading-tight">
                      Oman Neurosurgical Society (ONS)
                    </h1>
                    <p className="mt-3 text-white/90 text-sm md:text-lg">
                      Established 2026 • Advancing neurosurgical care, education, and standards in Oman
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        href="/membership"
                        className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                      >
                        Membership
                      </Link>
                      <Link
                        href="/events"
                        className="rounded-md border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                      >
                        Upcoming Events
                      </Link>
                      <Link
                        href="/news"
                        className="rounded-md border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15"
                      >
                        Latest News
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2 (static block under hero, simple & clean) */}
              <div className="border-t bg-white">
                <div className="grid gap-6 md:grid-cols-2 p-6">
                  <div className="rounded-lg border bg-white overflow-hidden">
                    <div className="relative h-[220px]">
                      <Image
                        src="/hero-2.jpg"
                        alt="ONS scientific banner"
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 p-5">
                        <div className="text-xs font-semibold text-white/90">Education & CME</div>
                        <div className="mt-1 text-xl font-semibold text-white">
                          Scientific Meetings & CME
                        </div>
                        <p className="mt-2 text-sm text-white/90 max-w-md">
                          Workshops, courses, and scientific activities supporting professional development.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg border bg-white p-6">
                    <div className="text-xs font-semibold text-slate-600">President’s Message</div>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                      Welcome to the Oman Neurosurgical Society
                    </h2>
                    <p className="mt-4 text-sm text-slate-700 leading-7">
                      Established in 2026, ONS is committed to advancing neurosurgical care and professional
                      excellence across Oman through education, CME, collaboration, and patient safety standards.
                    </p>
                    <div className="mt-6">
                      <div className="text-sm font-semibold text-slate-900">President (TBA)</div>
                      <div className="text-sm text-slate-600">Oman Neurosurgical Society</div>
                      <div className="mt-3 text-2xl font-semibold text-slate-900 tracking-wide">
                        — Signature
                      </div>
                      <div className="mt-3 text-xs text-slate-500">
                        Draft for stakeholder review. Name/signature will be added upon official confirmation.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}