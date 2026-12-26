import { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <h2 className="text-3xl">{title}</h2>
      {subtitle && <p className="soft mt-2">{subtitle}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}
