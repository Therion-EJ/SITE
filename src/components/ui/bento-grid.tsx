import { type ComponentPropsWithoutRef, type ReactNode } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"

// MagicUI Bento Grid, adaptado ao Tailwind 3 e ao tema do site:
// - cores via tokens (card/border/primary) em vez de neutral-*
// - links internos com <Link> (sem recarregar a página)
// - ícones do lucide (sem a dependência @radix-ui/react-icons)

interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode
  className?: string
}

interface BentoCardProps extends ComponentPropsWithoutRef<"div"> {
  name: string
  className?: string
  background?: ReactNode
  Icon: React.ElementType
  description: string
  href: string
  cta: string
}

const BentoGrid = ({ children, className, ...props }: BentoGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[18rem] grid-cols-3 gap-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

const CtaLink = ({ href, cta }: { href: string; cta: string }) => {
  const cls =
    "pointer-events-auto inline-flex items-center text-sm font-medium text-primary hover:underline underline-offset-4"
  const content = (
    <>
      {cta}
      <ArrowRight className="ms-2 h-4 w-4" />
    </>
  )
  return href.startsWith("/") ? (
    <Link to={href} className={cls}>
      {content}
    </Link>
  ) : (
    <a href={href} className={cls}>
      {content}
    </a>
  )
}

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
  ...props
}: BentoCardProps) => (
  <div
    className={cn(
      "group relative col-span-3 flex flex-col justify-between overflow-hidden rounded-2xl",
      "bg-card border border-border transform-gpu [box-shadow:0_-20px_80px_-20px_hsl(330_90%_55%/0.10)_inset]",
      className
    )}
    {...props}
  >
    <div>{background}</div>
    <div className="relative z-10 p-6">
      <div className="pointer-events-none flex transform-gpu flex-col gap-2 transition-transform duration-300 lg:group-hover:-translate-y-10">
        <Icon className="h-10 w-10 origin-left transform-gpu text-primary transition-transform duration-300 ease-in-out group-hover:scale-75" />
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Touch/telas menores: CTA sempre visível */}
      <div className="mt-3 lg:hidden">
        <CtaLink href={href} cta={cta} />
      </div>
    </div>

    {/* Desktop: CTA surge no hover */}
    <div className="pointer-events-none absolute bottom-0 z-10 hidden w-full translate-y-10 transform-gpu p-6 opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
      <CtaLink href={href} cta={cta} />
    </div>

    <div className="pointer-events-none absolute inset-0 transform-gpu transition-colors duration-300 group-hover:bg-primary/[0.03]" />
  </div>
)

export { BentoCard, BentoGrid }
