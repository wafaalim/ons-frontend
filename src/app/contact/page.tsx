export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold text-slate-900">Contact</h1>
      <p className="mt-2 text-slate-700">
        For membership inquiries, official communication, or stakeholder feedback, please contact:
      </p>

      <div className="mt-6 rounded-lg border bg-white p-6">
        <div className="text-sm font-semibold text-slate-900">ONS Secretariat</div>
        <div className="mt-2 text-sm text-slate-700">Email: info@omanneurosurgery.org</div>
        <div className="mt-1 text-sm text-slate-700">Phone: +968 XXXX XXXX</div>
        <div className="mt-4 text-xs text-slate-500">
          Draft version for stakeholder review (Established 2026).
        </div>
      </div>
    </div>
  );
}