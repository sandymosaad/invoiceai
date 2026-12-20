import CheckIcon from "@/components/ui/CheckIcon";

type StatusBadgeProps = {
  label?: string;
};

export default function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <span
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
      aria-label={label}
    >
      <CheckIcon />
    </span>
  );
}
