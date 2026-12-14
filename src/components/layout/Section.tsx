import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Seção padrão. `content-auto` aplica content-visibility: o navegador pula layout
 * e pintura das seções fora da tela até que se aproximem.
 */
export function Section({ className, children, ...props }: ComponentPropsWithoutRef<"section">) {
  return (
    <section className={cn("content-auto py-20 md:py-28", className)} {...props}>
      <div className="container">{children}</div>
    </section>
  );
}
