import Link from "next/link";
import StatusBadge from "@/components/ui/StatusBadge";
import UploadIcon from "@/components/ui/UploadIcon";
import DocumentIcon from "@/components/ui/DocumentIcon";

export default function InvoicePreview() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div aria-hidden="true" className="absolute -inset-5 rotate-3 rounded-[2rem] bg-indigo-100/70" />
      <div className="relative rounded-[1.75rem] border border-white/90 bg-white p-3 shadow-[0_24px_70px_-24px_rgba(61,67,110,0.28)]">
        <div className="rounded-[1.25rem] border border-slate-100 bg-[#fafbfe] p-5 sm:p-7">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <DocumentIcon />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-800">Invoice-2048.pdf</p>
                <p className="mt-0.5 text-xs text-slate-400">Processed successfully</p>
              </div>
            </div>
            <StatusBadge label="Processed successfully" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-100 bg-white p-4">
              <p className="text-xs font-medium text-slate-400">Invoice total</p>
              <p className="mt-2 text-xl font-bold text-slate-800">$2,840.00</p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-white p-4">
              <p className="text-xs font-medium text-slate-400">Due date</p>
              <p className="mt-2 text-xl font-bold text-slate-800">Jun 24</p>
            </div>
          </div>

          <div className="mt-3 rounded-xl border border-slate-100 bg-white p-4">
            <div className="mb-3 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-400">Extracted fields</span>
              <span className="font-bold text-emerald-600">12 / 12</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
            </div>
          </div>
        </div>

        <Link href="/register" className="mt-3 flex h-14 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600">
          <UploadIcon />
          Upload another invoice
        </Link>
      </div>
    </div>
  );
}
