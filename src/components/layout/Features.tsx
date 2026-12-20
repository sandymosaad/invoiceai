import FeatureCard from "../ui/FeatureCard";
import DocumentIcon from "../ui/DocumentIcon";
import UploadIcon from "../ui/UploadIcon";
import SparklesIcon from "../ui/SparklesIcon";

export default function Features() {
  return (
    <section id="features" className="mx-auto mt-20 max-w-6xl scroll-mt-20 border-t border-slate-200/80 px-6 pb-16 pt-16 sm:mt-24 sm:px-10 sm:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-600">
          How it works
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl">
          From inbox to insights, effortlessly
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          A simple workflow built to give you back hours every week.
        </p>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <FeatureCard
          icon={DocumentIcon}
          title="Upload anything"
          description="Drop in PDFs, scans, or photos. Process one or a hundred at once."
          step="01"
        />
        <FeatureCard
          icon={SparklesIcon}
          title="AI does the heavy lifting"
          description="Vendor, totals, taxes, dates, and line items are captured automatically."
          step="02"
        />
        <FeatureCard
          icon={UploadIcon}
          title="Export your way"
          description="Download clean CSV or Excel files ready for your accounting tools."
          step="03"
        />
      </div>
    </section>
  );
}
