import { forwardRef, useId } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: React.ReactNode };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ label, id, className, ...rest }, ref) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  return (
    <label htmlFor={checkboxId} className={cn("inline-flex cursor-pointer items-center gap-2.5 text-body-sm text-ink", className)}>
      <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <input ref={ref} id={checkboxId} type="checkbox" className="peer absolute inset-0 h-5 w-5 cursor-pointer appearance-none rounded-[3px] border border-line bg-surface-raised checked:border-accent checked:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2" {...rest} />
        <Check className="pointer-events-none h-3.5 w-3.5 text-ink-on-accent opacity-0 peer-checked:opacity-100" aria-hidden />
      </span>
      {label}
    </label>
  );
});
