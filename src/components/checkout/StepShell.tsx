import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function StepShell({
  number,
  title,
  status,
  summary,
  onEdit,
  children,
}: {
  number: number;
  title: string;
  status: "active" | "complete" | "upcoming";
  summary?: React.ReactNode;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-line-subtle py-6 first:pt-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-body-xs font-utility",
              status === "complete" ? "bg-accent text-white" : status === "active" ? "border border-ink text-ink" : "border border-line text-ink-muted"
            )}
          >
            {status === "complete" ? <Check className="h-3.5 w-3.5" aria-hidden /> : number}
          </span>
          <h2 className={cn("text-body-md font-medium", status === "upcoming" ? "text-ink-muted" : "text-ink")}>{title}</h2>
        </div>
        {status === "complete" && onEdit && (
          <button onClick={onEdit} className="text-body-xs font-medium text-accent hover:underline">
            Edit
          </button>
        )}
      </div>
      {status === "complete" && summary && <div className="ml-10 mt-2 text-body-sm text-ink-muted">{summary}</div>}
      {status === "active" && <div className="mt-5 pl-10">{children}</div>}
    </section>
  );
}
