import type { ReactNode } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  /** Nível do título: h1 no topo das páginas internas, h2 nas seções */
  as?: "h1" | "h2";
  className?: string;
}

/** Rótulo com brilho (AnimatedShinyText) + título + descrição, com entrada em BlurFade */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <BlurFade
      inView
      className={cn("space-y-4", centered && "mx-auto max-w-3xl text-center", className)}
    >
      <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
        <AnimatedShinyText className="text-xs font-semibold uppercase tracking-widest text-primary/80">
          {eyebrow}
        </AnimatedShinyText>
      </span>
      <Heading
        className={cn(
          "font-display font-bold tracking-tight text-balance",
          Heading === "h1" ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl md:text-5xl"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("text-lg leading-relaxed text-muted-foreground text-pretty", centered && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </BlurFade>
  );
}
