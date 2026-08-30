import { forwardRef, useId } from "react";
import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hideLabel?: boolean;
  error?: string;
  hint?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hideLabel, error, hint, id, className, ...rest },
  ref
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className={cn("text-label font-utility uppercase tracking-[0.06em] text-ink-muted", hideLabel && "visually-hidden")}>
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={cn(error && errorId, hint && hintId) || undefined}
        className={cn(
          "h-11 rounded-md border bg-surface-raised px-3.5 text-body-md text-ink placeholder:text-ink-muted",
          "transition-colors duration-[var(--duration-fast)]",
          error ? "border-critical" : "border-line",
          "disabled:cursor-not-allowed disabled:bg-surface-sunken disabled:text-ink-muted",
          className
        )}
        {...rest}
      />
      {hint && !error && (
        <p id={hintId} className="text-body-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="text-body-xs text-critical">
          {error}
        </p>
      )}
    </div>
  );
});
