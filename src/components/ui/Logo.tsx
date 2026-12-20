import { FileText } from "lucide-react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-[-0.02em] text-slate-900">
        Invoice<span className="text-indigo-600">AI</span>
      </span>
    </div>
  );
}
