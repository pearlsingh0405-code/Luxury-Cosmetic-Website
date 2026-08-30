import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

type RadioProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: React.ReactNode; description?: string };

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, description, id, className, ...rest }, ref) {
  const generatedId = useId();
  const radioId = id ?? generatedId;
  return (
    <label htmlFor={radioId} className={cn("flex cursor-pointer items-start gap-2.5 text-body-sm text-ink", className)}>
      <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center">
        <input
          ref={ref}
          id={radioId}
          type="radio"
          className="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-line bg-surface-raised checked:border-[5px] checked:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
          {...rest}
        />
      </span>
      <span>
        <span className="block">{label}</span>
        {description && <span className="block text-body-xs text-ink-muted">{description}</span>}
      </span>
    </label>
  );
});
