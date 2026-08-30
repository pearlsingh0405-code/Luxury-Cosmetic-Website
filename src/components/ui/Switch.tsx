import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & { label: React.ReactNode; hideLabel?: boolean };

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ label, hideLabel, id, className, ...rest }, ref) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  return (
    <label htmlFor={switchId} className={cn("inline-flex cursor-pointer items-center gap-2.5", className)}>
      <span className="relative inline-flex h-6 w-11 shrink-0 items-center">
        <input ref={ref} id={switchId} type="checkbox" role="switch" className="peer absolute inset-0 h-6 w-11 cursor-pointer appearance-none rounded-full bg-neutral-300 checked:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2" {...rest} />
        <span className="pointer-events-none absolute left-0.5 h-5 w-5 rounded-full bg-white shadow-token-sm transition-transform duration-[var(--duration-fast)] peer-checked:translate-x-5" />
      </span>
      <span className={cn("text-body-sm text-ink", hideLabel && "visually-hidden")}>{label}</span>
    </label>
  );
});
