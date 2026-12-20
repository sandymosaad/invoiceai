import PricingCard from "../ui/PricingCard";

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-24 pt-16 sm:px-10 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-600">
          Simple pricing
        </p>
        <h2 className="mt-4 text-3xl font-bold tracking-[-0.035em] text-slate-900 sm:text-4xl">
          Start free. Upgrade when you need.
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600">
          Choose the plan that fits your workflow. No hidden fees.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
        <PricingCard
          category="Free"
          price="$0"
          period="/ month"
          features={["10 invoices per month", "CSV exports", "7-day history"]}
          label="Get started free"
          title="For trying out the essentials."
          href="/register"
        />
        <PricingCard
          category="Pro"
          price="$19"
          period="/ month"
          features={["500 invoices per month", "CSV & Excel exports", "Unlimited history", "Priority processing"]}
          label="Start 14-day trial"
          title="For growing businesses and teams."
          href="/register"
          featured
        />
      </div>
    </section>
  );
}
