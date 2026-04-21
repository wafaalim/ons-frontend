import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-lg font-semibold">Oman Neurosurgical Society (ONS)</div>
          <p className="mt-2 text-sm text-slate-200 max-w-xl">
            Established 2026. The official professional association dedicated to advancing
            neurosurgical care, education, research, and standards in Oman.
          </p>
          <div className="mt-4 text-sm text-slate-200">
            <div>Email: info@omanneurosurgery.org</div>
            <div>Phone: +968 XXXX XXXX</div>
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold">Quick Links</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li><Link className="hover:underline" href="/about">About</Link></li>
            <li><Link className="hover:underline" href="/governance">Governance</Link></li>
            <li><Link className="hover:underline" href="/membership">Membership</Link></li>
            <li><Link className="hover:underline" href="/events">Events</Link></li>
            <li><Link className="hover:underline" href="/news">News</Link></li>
            <li><Link className="hover:underline" href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold">Policies</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li><Link className="hover:underline" href="/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:underline" href="/terms">Terms of Use</Link></li>
            <li><Link className="hover:underline" href="/disclaimer">Disclaimer</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-slate-300">
          <div>© {new Date().getFullYear()} Oman Neurosurgical Society. All rights reserved.</div>
          <div>Draft version for stakeholder review.</div>
        </div>
      </div>
    </footer>
  );
}