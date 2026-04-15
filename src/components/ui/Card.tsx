import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  accent?: string; // tailwind border class e.g. "border-sky-500/40"
};

export function Card({ children, className = "", accent = "", ...rest }: CardProps) {
  return (
    <div
      className={`rounded-xl border bg-white shadow-sm transition hover:shadow-md dark:bg-neutral-950 ${
        accent || "border-black/10 dark:border-white/10"
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border-b border-black/5 px-5 py-4 dark:border-white/5 ${className}`}>{children}</div>;
}

export function CardBody({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`px-5 py-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h3 className={`text-base font-semibold leading-tight ${className}`}>{children}</h3>;
}

export function CardSubtitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`mt-1 text-xs text-neutral-500 ${className}`}>{children}</p>;
}
