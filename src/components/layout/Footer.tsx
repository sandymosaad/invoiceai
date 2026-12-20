import Link from "next/link";
import Logo from "../ui/Logo";

const contactLink = "mailto:hello@invoiceai.com";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-slate-500">Accurate data. Less admin.</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <Link href="#features" className="transition hover:text-indigo-600">Features</Link>
            <Link href="#pricing" className="transition hover:text-indigo-600">Pricing</Link>
            <Link href="#faq" className="transition hover:text-indigo-600">FAQ</Link>
            <Link href={contactLink} className="transition hover:text-indigo-600">Contact</Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-sm text-slate-400">
          © {new Date().getFullYear()} InvoiceAI, Inc.
        </div>
      </div>
    </footer>
  );
}
