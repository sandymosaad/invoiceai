import Link from "next/link";
import FAQCard from "../ui/FAQCard";

const contactLink = "mailto:hello@invoiceai.com";

const questions = [
  {
    id: 1,
    question: "How accurate is the AI extraction?",
    answer: "InvoiceAI achieves over 98% accuracy on clear, standard invoices. Every extracted field can be reviewed and edited before export.",
  },
  {
    id: 2,
    question: "What invoice formats are supported?",
    answer: "InvoiceAI supports PDF invoices, scanned documents, and clear photos of invoices.",
  },
  {
    id: 3,
    question: "Is my financial data secure?",
    answer: "Yes. InvoiceAI is designed with secure processing and access controls for financial documents.",
  },
  {
    id: 4,
    question: "Can I cancel at any time?",
    answer: "Yes. You can cancel your plan at any time from your account settings.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 pt-16 sm:px-10 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-600">
          FAQ
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl">
          Questions, answered.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Everything you need to know about InvoiceAI.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        {questions.map((item) => (
          <FAQCard key={item.id} question={item.question} answer={item.answer} />
        ))}
      </div>

      <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
        <p className="text-sm font-semibold text-slate-700">Still have questions?</p>
        <Link
          href={contactLink}
          className="inline-flex h-10 items-center rounded-xl bg-slate-900 px-5 text-sm font-bold text-white transition hover:bg-indigo-600"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}