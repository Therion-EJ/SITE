import { ArrowRight } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { whatsappUrl } from "@/constants";
import { PRODUTOS } from "@/data/produtos";
import { cn } from "@/lib/utils";

const isVideo = (src: string) => /\.(mp4|webm)$/i.test(src);

const Projetos = () => (
  <>
    <PageHero
      eyebrow="Nossos Produtos"
      title={<>Produtos que <span className="text-gradient">transformam negócios</span></>}
      description="Conheça em detalhes as soluções que já entregamos e o impacto que geraram para nossos clientes."
    />

    <Section className="pt-4 md:pt-8 pb-28 md:pb-36">
      <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
        {PRODUTOS.map((p, i) => {
          const reverse = i % 2 === 1;
          return (
            <article key={p.title} className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
              {/* Mídia */}
              <BlurFade inView direction={reverse ? "left" : "right"} className={cn(reverse && "md:order-2")}>
                <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
                  <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(330_90%_55%/0.18),transparent_60%)]" />
                  {isVideo(p.media) ? (
                    <video src={p.media} className="relative aspect-[4/3] w-full object-cover" controls loop muted playsInline preload="none" />
                  ) : (
                    <img
                      src={p.media}
                      alt={p.title}
                      width={p.mediaWidth}
                      height={p.mediaHeight}
                      loading={i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="relative aspect-[4/3] w-full object-cover"
                    />
                  )}
                </div>
              </BlurFade>

              {/* Conteúdo */}
              <BlurFade inView delay={0.1} className="space-y-6">
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{p.categoria}</span>
                  <h2 className="font-display text-2xl font-bold tracking-tight md:text-4xl">{p.title}</h2>
                </div>

                <dl className="space-y-4">
                  {[
                    ["Problema", p.problema],
                    ["Solução", p.solucao],
                    ["Resultado", p.resultado],
                  ].map(([label, text], k) => (
                    <div key={label} className="border-l-2 border-border pl-4 data-[last=true]:border-primary" data-last={k === 2}>
                      <dt className={cn("mb-1 text-sm font-semibold", k === 2 ? "text-primary" : "text-foreground")}>{label}</dt>
                      <dd className="text-sm leading-relaxed text-muted-foreground">{text}</dd>
                    </div>
                  ))}
                </dl>

                <ShimmerButton
                  href={whatsappUrl(p.msgDeContato)}
                  target="_blank"
                  rel="noopener noreferrer"
                  background="linear-gradient(135deg, hsl(330 90% 55%), hsl(320 80% 45%))"
                  shimmerColor="#ffd1ea"
                  className="h-11 w-fit px-6 font-semibold"
                >
                  Conhecer mais <ArrowRight size={18} className="ml-2" />
                </ShimmerButton>
              </BlurFade>
            </article>
          );
        })}
      </div>
    </Section>
  </>
);

export default Projetos;
