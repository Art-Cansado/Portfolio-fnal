import { Link } from "react-router";
import type { ReactNode } from "react";
export default function Button({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="inline-flex rounded-md bg-accent px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-accent-dim" to={to}>{children}</Link>;
}
