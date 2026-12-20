import Link from "next/link";
import InvoicePreview from "@/components/layout/InvoicePreview";
import SparklesIcon from "@/components/ui/SparklesIcon";
import ArrowIcon from "@/components/ui/ArrowIcon";
import CheckIcon from "@/components/ui/CheckIcon";
import Features from "./Features";
import Pricing from "./Pricing";
import FAQ from "./FAQ";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function HeroSection() {
  return <div className="bg-[#f7f9fc]">
    <Navbar />
    <section className="relative overflow-hidden bg-[#f7f9fc] px-6 py-16 text-[#172033] sm:px-10 lg:min-h-[720px] lg:py-24">
      <div className="pointer-events-none absolute left-[-10rem] top-[-12rem] size-[28rem] rounded-full bg-indigo-100/60 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-18rem] right-[-12rem] size-[34rem] rounded-full bg-violet-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_0.86fr] lg:gap-10">
        <div className="max-w-[650px]">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3.5 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
            <span className="flex size-6 items-center justify-center rounded-full bg-indigo-50">
              <SparklesIcon />
            </span>
            AI-powered invoice processing
          </div>

          <h1 className="text-[clamp(3.25rem,7vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.055em] text-[#182033]">
            Turn invoices into
            <span className="mt-2 block text-indigo-600">spreadsheets in seconds</span>
          </h1>

          <p className="mt-7 max-w-[590px] text-lg leading-8 text-slate-600 sm:text-xl">
            Stop typing data by hand. Upload any invoice and let InvoiceAI extract, organize, and export every detail with remarkable accuracy.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/register"
              className="group inline-flex h-14 items-center gap-3 rounded-xl bg-indigo-600 px-6 text-base font-bold text-white shadow-[0_14px_30px_-10px_rgba(79,70,229,0.55)] transition hover:-translate-y-0.5 hover:bg-indigo-700"
            >
              Start processing free
              <span className="flex size-7 items-center justify-center rounded-lg bg-white/12 transition group-hover:translate-x-0.5">
                <ArrowIcon />
              </span>
            </Link>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <span className="flex size-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckIcon />
              </span>
              No credit card required
            </div>
          </div>
        </div>

        <InvoicePreview />
      </div>
    </section>
    <Features />
    <Pricing />
    <FAQ />
    <section className="mx-6 mb-10 overflow-hidden rounded-[2rem] bg-indigo-600 px-6 py-12 text-white sm:mx-10 lg:mx-auto lg:max-w-6xl lg:px-12">
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-100">
            Ready to save hours?
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.035em] sm:text-4xl">
            Your invoices, organized in seconds
          </h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-indigo-100">
            Join thousands of teams replacing manual entry with reliable AI extraction.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex h-12 shrink-0 items-center rounded-xl bg-white px-6 text-sm font-bold text-indigo-600 shadow-sm transition hover:bg-indigo-50"
        >
          Start processing free
        </Link>
      </div>
    </section>
    <Footer />
 </div>
}