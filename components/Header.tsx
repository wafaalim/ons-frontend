"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/about", label: "About" },
  { href: "/governance", label: "Governance" },
  { href: "/membership", label: "Membership" },
  { href: "/find-a-physician", label: "Find a Physician" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white">
      {/* Top bar */}
      {/* Main header */}
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/ons-logo.png"
            alt="Oman Neurosurgical Society"
            width={92}
            height={92}
            priority
          />
          <div className="leading-tight">
            <div className="text-lg font-semibold text-slate-900">
              Oman Neurosurgical Society
            </div>
            <div className="text-sm text-slate-600">
              Official Professional Association
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {nav.map((i) => {
            const active =
              pathname === i.href || (i.href !== "/" && pathname?.startsWith(i.href));
            return (
              <Link
                key={i.href}
                href={i.href}
                className={`py-2 ${
                  active ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {i.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/membership"
            className="hidden sm:inline-flex rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            Member Portal
          </Link>

          <Link
            href="/membership"
            className="inline-flex rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
          >
            Join ONS
          </Link>
        </div>
      </div>

      {/* Oman line */}
      <div className="h-[3px] w-full bg-gradient-to-r from-green-600 via-white to-red-600" />
    </header>
  );
}