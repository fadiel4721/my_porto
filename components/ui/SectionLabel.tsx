import { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-accent">
      {children}
    </p>
  );
}
