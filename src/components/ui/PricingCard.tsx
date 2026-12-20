
import { Check } from "lucide-react";
import Link from "next/link";

type PricingCardProps = {
  category: string;
  title: string;
  price: string;
  period: string;
  features: string[];
  label: string;
  href: string;
  featured?: boolean;
};

export default function PricingCard({
  category,
  title,
  price,
  period,
  features,
  label,
  href,
  featured = false,
}: PricingCardProps) {
  return (
    <article
      className={`relative rounded-[1.5rem] border p-6 sm:p-8 ${
        featured
          ? "border-indigo-600 bg-indigo-600 text-white shadow-[0_24px_60px_-30px_rgba(79,70,229,0.8)]"
          : "border-slate-200/80 bg-white text-slate-900"
      }`}
    >
      {featured && (
        <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
          Most popular
        </span>
      )}

      <p className={`text-xs font-bold uppercase tracking-[0.18em] ${featured ? "text-indigo-100" : "text-indigo-600"}`}>
        {category}
      </p>
      <h3 className={`mt-3  text-lg font-semibold ${featured ? "text-white" : "text-slate-900"}`}>
        {title}
      </h3>

      <div className="mt-6 flex items-end">
        <span className="text-5xl font-bold tracking-[-0.05em]">{price}</span>
        <span className={`mb-1.5 ml-2 text-sm ${featured ? "text-indigo-100" : "text-slate-500"}`}>
          {period}
        </span>
      </div>
      <Link
        href={href}
        className={`mt-8 flex h-12 items-center justify-center rounded-xl text-sm font-bold transition ${
          featured
            ? "bg-white text-indigo-600 hover:bg-indigo-50"
            : "bg-slate-900 text-white hover:bg-indigo-600"
        }`}
      >
        {label}
      </Link>
      <ul className="mt-7 space-y-3">
        {features.map((feature) => (
          <li key={feature} className={`flex items-center gap-3 text-sm ${featured ? "text-indigo-50" : "text-slate-600"}`}>
            <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${featured ? "bg-white/15 text-white" : "bg-emerald-50 text-emerald-600"}`}>
              <Check className="size-3" strokeWidth={2.5} aria-hidden="true" />
            </span>
            {feature}
          </li>
        ))}
      </ul>


    </article>
  );
}