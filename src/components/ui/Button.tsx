import { forwardRef } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "destructive";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "bg-accent text-ink-on-accent hover:bg-accent-deep active:bg-accent-deep disabled:bg-neutral-300 disabled:text-neutral-500",
  secondary: "bg-transparent text-ink border border-line hover:bg-surface-sunken active:bg-neutral-200 disabled:border-neutral-300 disabled:text-neutral-400",
  ghost: "bg-transparent text-ink hover:bg-surface-sunken active:bg-neutral-200 disabled:text-neutral-400",
  destructive: "bg-critical text-white hover:bg-[#8a3527] active:bg-[#8a3527] disabled:bg-neutral-300 disabled:text-neutral-500",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-3 text-body-sm gap-1.5",
  md: "h-11 px-5 text-body-sm gap-2",
  lg: "h-14 px-7 text-body-md gap-2",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">;

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading, fullWidth, className, children, ...rest },
  ref
) {
  const classes = cn(
    "inline-flex select-none items-center justify-center whitespace-nowrap rounded-md font-medium tracking-[0.01em] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {children}
      </Link>
    );
  }

  const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button ref={ref} className={classes} disabled={loading || buttonRest.disabled} {...buttonRest}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
});
