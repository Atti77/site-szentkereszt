import type { ReactNode } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-accent-strong text-surface shadow-sm hover:brightness-90",
  dark: "bg-primary text-surface shadow-sm hover:bg-primary-light",
  ghost: "border border-surface/40 bg-surface/10 text-surface hover:bg-surface/20",
  outline: "border border-line-strong bg-surface text-primary hover:border-primary",
  danger: "bg-danger text-surface shadow-sm hover:brightness-90",
};

export type ButtonVariant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  fullWidth = false,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  external?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export function Button({
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  id,
  onClick,
  children,
}: {
  type?: "button" | "submit";
  variant?: ButtonVariant;
  fullWidth?: boolean;
  disabled?: boolean;
  id?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type={type}
      id={id}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""}`}
    >
      {children}
    </button>
  );
}
