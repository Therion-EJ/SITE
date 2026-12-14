import type { ReactNode } from "react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { SectionHeading } from "./SectionHeading";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
}

/** Topo das páginas internas: padrão de pontos estático (1 <pattern> SVG) + título */
export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
      <DotPattern width={20} height={20} cr={1.2} className="text-primary/25 mask-radial-fade" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] max-w-full -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />
      <div className="container relative">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </div>
    </section>
  );
}
