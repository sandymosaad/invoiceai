
"use client";

import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";

type FAQCardProps = {
  question: string;
  answer: string;
};

export default function FAQCard({ question, answer }: FAQCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = useId();

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
        aria-expanded={isOpen}
        aria-controls={answerId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">{question}</h3>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          {isOpen ? (
            <Minus className="size-4" aria-hidden="true" />
          ) : (
            <Plus className="size-4" aria-hidden="true" />
          )}
        </span>
      </button>
      {isOpen && (
        <p id={answerId} className="border-t border-slate-100 px-5 py-4 text-sm leading-6 text-slate-600">
          {answer}
        </p>
      )}
    </article>
  );
}
