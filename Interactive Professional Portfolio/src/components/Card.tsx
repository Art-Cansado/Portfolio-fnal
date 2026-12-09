import type { ReactNode } from "react";
export default function Card({ children }: { children: ReactNode }) {
  return <article className="rounded-xl border border-border-subtle bg-surface p-6 transition hover:border-accent">{children}</article>;
}
