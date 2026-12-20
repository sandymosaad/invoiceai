"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Logo from "../ui/Logo";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 border-b border-slate-200/80 bg-[#f7f9fc]/95 backdrop-blur"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        <Link href="/" aria-label="InvoiceAI home">
          <Logo />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <Link href="#features" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
            Pricing
          </Link>
          <Link href="#faq" className="text-sm font-medium text-slate-600 transition hover:text-indigo-600">
            FAQ
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden h-10 items-center px-3 text-sm font-semibold text-slate-700 transition hover:text-indigo-600 sm:flex"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="inline-flex h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Get started
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-xl text-slate-700 md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-200/80 bg-[#f7f9fc] px-6 py-4 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            <Link href="#features" onClick={() => setIsMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600">
              Features
            </Link>
            <Link href="#pricing" onClick={() => setIsMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600">
              Pricing
            </Link>
            <Link href="#faq" onClick={() => setIsMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600">
              FAQ
            </Link>
            <Link href="/login" onClick={() => setIsMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-white hover:text-indigo-600">
              Log in
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}