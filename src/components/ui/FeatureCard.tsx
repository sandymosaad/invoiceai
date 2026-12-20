import type { ComponentType, SVGProps } from "react";

type FeatureCardProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  step: string;
};

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  step,
}: FeatureCardProps) {
  return (
    <article className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_35px_-24px_rgba(51,65,85,0.35)]">
      <div className="flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Icon />
        </span>
        <span className="text-xs font-bold tracking-[0.16em] text-slate-300">{step}</span>
      </div>
      <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}