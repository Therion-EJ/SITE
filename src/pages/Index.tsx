import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, BarChart3, ChevronRight, Code, Cpu, GraduationCap, Quote, Settings, Target, Users, Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { FlickeringGrid, type ImageBounds } from "@/components/ui/flickering-grid";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { BlurFade } from "@/components/ui/blur-fade";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { NumberTicker } from "@/components/ui/number-ticker";
import { MagicCard } from "@/components/ui/magic-card";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { Marquee } from "@/components/ui/marquee";
import { ShineBorder } from "@/components/ui/shine-border";
import { DotPattern } from "@/components/ui/dot-pattern";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { LOGO_SRC, whatsappUrl } from "@/constants";
import { PRODUTOS, STATS } from "@/data/produtos";

// ─── Hero: texto digitado ────────────────────────────────────────────────────
// Mesmas classes na animação e nas cópias invisíveis, para medirem igual
const HERO_TYPING_CLASS =
  "font-display text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em]";

const HERO_WORDS = ["Inteligência", "Estratégia", "Rosa choque por resultados"];
// Palavra → classes do texto e do cursor enquanto ela está sendo digitada/exibida
const HERO_HIGHLIGHTS: Record<string, { text: string; cursor: string }> = {
  "Rosa choque por resultados": { text: "text-gradient", cursor: "text-primary" },
};

const findHighlight = (text: string) =>
  Object.keys(HERO_HIGHLIGHTS).find((w) => text && w.startsWith(text));

// O texto digitado é sempre um prefixo da palavra atual: se for prefixo de uma
// palavra destacada, aplica a cor desde a primeira letra
const renderHeroText = (text: string) => {
  const word = findHighlight(text);
  return word ? <span className={HERO_HIGHLIGHTS[word].text}>{text}</span> : text;
};

const heroCursorClass = (text: string) => {
  const word = findHighlight(text);
  return word ? HERO_HIGHLIGHTS[word].cursor : undefined;
};

// Espaço entre a borda direita do logo no grid e o texto do hero
const LOGO_TEXT_GAP = 48;
// Tamanho de uma célula do FlickeringGrid (squareSize + gridGap), em px
const GRID_SQUARE = 4;
const GRID_GAP = 6;
const GRID_CELL = GRID_SQUARE + GRID_GAP;
// Margem mínima nas laterais quando logo + texto quase não cabem na tela
const HERO_MIN_SIDE = 32;

// Observa a largura de um elemento (ResizeObserver)
function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

// ─── Conteúdo ────────────────────────────────────────────────────────────────
const diferenciais = [
  { icon: Users, title: "Equipe Técnica Qualificada", desc: "Membros selecionados com rigor, capacitados para entregar soluções de alto nível." },
  { icon: GraduationCap, title: "Supervisão de Professores", desc: "Projetos orientados por especialistas com experiência acadêmica e de mercado." },
  { icon: Target, title: "Soluções Personalizadas", desc: "Cada projeto é único — desenvolvemos sob medida para a sua necessidade." },
  { icon: Zap, title: "Foco em Resultado", desc: "Compromisso com eficiência, prazo e impacto real no seu negócio." },
];

// Fundo decorativo dos cards do bento: só gradientes CSS (sem imagens, sem JS)
const bentoBg = (pos: string) => (
  <div
    aria-hidden
    className="absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
    style={{ background: `radial-gradient(circle at ${pos}, hsl(330 90% 55% / 0.18), transparent 60%)` }}
  />
);

const areas = [
  { Icon: Code, name: "Desenvolvimento de Software", description: "Aplicações web, mobile e sistemas sob medida para otimizar operações.", className: "lg:col-span-2", background: bentoBg("90% 10%") },
  { Icon: Cpu, name: "Automação e Processos", description: "Automação com microcontroladores e de processos para maximizar produtividade.", className: "lg:col-span-1", background: bentoBg("10% 10%") },
  { Icon: Settings, name: "Modelagem e Prototipação 3D", description: "Modelamos e realizamos impressões 3D sob demanda. Soluções tecnológicas personalizadas.", className: "lg:col-span-1", background: bentoBg("90% 90%") },
  { Icon: BarChart3, name: "Sites e Landing Pages", description: "Desenvolvemos sites e landing pages profissionais para impulsionar sua presença digital.", className: "lg:col-span-2", background: bentoBg("10% 90%") },
];

const depoimentos = [
  { nome: "Núcleo das Empresas Júniores de Londrina", cargo: "NEJLON", texto: "Atendimento excelente, tiveram muita paciência durante todo o processo de decisão final do produto." },
  { nome: "Núcleo das Empresas Júniores de Londrina", cargo: "NEJLON", texto: "Parabéns gente, arrasaram demais, tanto no atendimento, tanto na qualidade do produto, me senti segura durante todo processo, mesmo tendo aquele problema das argolas, vocês resolveram na hora, não sei como vocês tinham isso no evento, mas deu tudo certo, obrigada por tudo!" },
  { nome: "Leonardo Monteiro da Silva", cargo: "Fundador, Arcseed", texto: "Ótimo atendimento." },
];

const SHIMMER_PROPS = {
  background: "linear-gradient(135deg, hsl(330 90% 55%), hsl(320 80% 45%))",
  shimmerColor: "#ffd1ea",
  className: "h-12 px-7 text-base font-semibold shadow-[0_8px_30px_-6px_hsl(330_90%_55%/0.6)]",
};

// ─── Página ──────────────────────────────────────────────────────────────────
const Index = () => {
  const isMobile = useIsMobile();
  const [logoBounds, setLogoBounds] = useState<ImageBounds | null>(null);
  // Só atualiza o estado se a caixa mudou, evitando renders à toa
  const handleLogoBounds = (b: ImageBounds) =>
    setLogoBounds((prev) =>
      prev && prev.x === b.x && prev.y === b.y && prev.width === b.width && prev.height === b.height ? prev : b
    );

  // Centraliza o conjunto logo + espaço + texto na largura do hero
  const [heroRef, heroWidth] = useElementWidth<HTMLElement>();
  const [textRef, textWidth] = useElementWidth<HTMLDivElement>();
  const centered = !isMobile && logoBounds !== null && heroWidth > 0 && textWidth > 0;
  const groupLeft = centered
    ? Math.max(HERO_MIN_SIDE, (heroWidth - (logoBounds.width + LOGO_TEXT_GAP + textWidth)) / 2)
    : HERO_MIN_SIDE;

  return (
    <>
      {/* ── Hero ── */}
      <section ref={heroRef} className="relative flex min-h-svh items-center overflow-hidden">
        <FlickeringGrid
          className="absolute inset-0 z-0 size-full [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
          squareSize={GRID_SQUARE}
          gridGap={GRID_GAP}
          color="rgb(244, 37, 140)"
          maxOpacity={isMobile ? 0.35 : 0.7}
          flickerChance={0.1}
          imageSrc={isMobile ? undefined : LOGO_SRC}
          imageScale={0.6}
          imageAlign="left"
          imageOffset={{ x: groupLeft / GRID_CELL, y: 0 }}
          onImageBounds={handleLogoBounds}
        />

        <div
          ref={textRef}
          className="relative z-10 ml-auto w-full max-w-4xl space-y-7 px-5 pt-24 pb-16 md:w-fit md:px-0 md:pr-8"
          style={logoBounds && !isMobile ? { marginLeft: groupLeft + logoBounds.width + LOGO_TEXT_GAP } : undefined}
        >
          {/* <BlurFade delay={0.05}>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-background/60 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <AnimatedShinyText className="text-xs font-medium sm:text-sm">
                Empresa Júnior · Engenharia de Computação · UTFPR
              </AnimatedShinyText>
            </span>
          </BlurFade> */}

          {/* Todas as palavras ficam empilhadas na mesma célula do grid: as cópias invisíveis
              fixam a altura na da palavra mais alta, e a animação, alinhada embaixo (self-end),
              cresce para cima em vez de empurrar o conteúdo abaixo */}
          <h1 className="grid">
            <span className="sr-only">Inteligência, Estratégia e Rosa choque por resultados</span>
            {HERO_WORDS.map((word) => (
              <span key={word} aria-hidden className={`invisible col-start-1 row-start-1 ${HERO_TYPING_CLASS}`}>
                {word}_
              </span>
            ))}
            <TypingAnimation
              aria-hidden
              words={HERO_WORDS}
              renderText={renderHeroText}
              cursorClassName={heroCursorClass}
              blinkCursor
              pauseDelay={2000}
              cursorStyle="underscore"
              loop
              typeSpeed={50}
              startOnView={false}
              className={`col-start-1 row-start-1 self-end ${HERO_TYPING_CLASS}`}
            />
          </h1>

          {/* Celular: cartão arredondado com sombra leve · md+: texto normal */}
          <BlurFade delay={0.15}>
            <p
              className="max-w-2xl text-lg text-muted-foreground md:text-xl
                rounded-2xl bg-card p-4 shadow-md ring-1 ring-border/50
                md:rounded-none md:bg-transparent md:p-0 md:shadow-none md:ring-0"
            >
              A Therion conecta conhecimento técnico à aplicação prática para transformar empresas.
            </p>
          </BlurFade>

          <BlurFade delay={0.25} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <ShimmerButton href={whatsappUrl()} target="_blank" rel="noopener noreferrer" {...SHIMMER_PROPS}>
              Solicitar Proposta <ArrowRight size={18} className="ml-2" />
            </ShimmerButton>
            <Button variant="hero-soft" size="lg" className="h-12 rounded-full px-7" asChild>
              <a href="#sobre">Conheça a Therion</a>
            </Button>
          </BlurFade>
        </div>
      </section>

      {/* ── Quem somos + números ── */}
      <Section id="sobre" className="scroll-mt-24">
        <SectionHeading
          eyebrow="Quem Somos"
          title={<>Uma empresa júnior que entrega como <span className="text-gradient">empresa sênior</span></>}
          description="Somos a Therion, a Empresa Júnior de Engenharia de Computação da UTFPR Apucarana. Alunos com atitude, criatividade e sede por inovação. Sem fins lucrativos, com foco total em resultados — porque acreditamos que aprender fazendo transforma carreiras e impulsiona o mercado."
        />
        <BlurFade inView delay={0.1} className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-card px-4 py-7 text-center">
              <div className="font-display text-4xl font-bold md:text-5xl">
                <NumberTicker value={s.value} className="text-foreground" />
                <span className="text-primary">{s.suffix}</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground md:text-sm">{s.label}</p>
            </div>
          ))}
        </BlurFade>
      </Section>

      {/* ── Diferenciais ── */}
      <Section className="relative">
        <SectionHeading eyebrow="Por que a Therion" title="Nossos Diferenciais" />
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciais.map((item, i) => (
            <BlurFade key={item.title} inView delay={0.05 * i} className="h-full">
              <MagicCard className="h-full rounded-2xl">
                <div className="p-7">
                  <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                    <item.icon size={22} />
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
      </Section>

      {/* ── Áreas de atuação (Bento) ── */}
      <Section>
        <SectionHeading eyebrow="O que fazemos" title="Áreas de Atuação" />
        <BlurFade inView delay={0.1}>
          <BentoGrid className="mx-auto mt-14 max-w-5xl lg:grid-cols-3">
            {areas.map((a) => (
              <BentoCard key={a.name} {...a} href="/servicos" cta="Ver serviços" />
            ))}
          </BentoGrid>
        </BlurFade>
      </Section>

      {/* ── Produtos ── */}
      <Section>
        <SectionHeading eyebrow="Resultados" title="Produtos que Impulsionam seu Negócio" />
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {PRODUTOS.map((p, i) => (
            <BlurFade key={p.title} inView delay={0.06 * i} className="h-full">
              <MagicCard className="h-full rounded-2xl">
                <div className="flex h-full flex-col">
                  <div className="aspect-[16/10] overflow-hidden rounded-t-2xl bg-muted">
                    <img
                      src={p.media}
                      alt={p.title}
                      width={p.mediaWidth}
                      height={p.mediaHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-y-6 p-6">
                    <div className="flex flex-col gap-4">
                      <span className="w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">{p.categoria}</span>
                      <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        <span className="font-medium text-foreground">Resultado: </span>{p.resultado}
                      </p>
                    </div>
                    <a
                      href={whatsappUrl(p.msgDeContato)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      Entre em contato <ChevronRight size={16} />
                    </a>
                  </div>
                </div>
              </MagicCard>
            </BlurFade>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button variant="hero-soft" size="lg" className="rounded-full" asChild>
            <Link to="/produtos">Ver todos os produtos <ArrowRight size={18} className="ml-1" /></Link>
          </Button>
        </div>
      </Section>

      {/* ── Depoimentos (Marquee: só CSS, pausa no hover) ── */}
      <section className="content-auto py-20 md:py-28">
        <div className="container">
          <SectionHeading eyebrow="Depoimentos" title="O que dizem sobre nós" />
        </div>
        <div className="relative mt-14">
          <Marquee pauseOnHover className="[--duration:45s] [--gap:1.25rem]">
            {depoimentos.map((d, i) => (
              <figure key={i} className="relative w-[19rem] shrink-0 rounded-2xl border border-border bg-card p-6 sm:w-[24rem] flex flex-col justify-between">
                <Quote className="absolute right-5 top-5 text-primary/20" size={32} />
                <blockquote className="mb-5 text-sm leading-relaxed text-muted-foreground">"{d.texto}"</blockquote>
                <figcaption className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-sm font-bold text-primary-foreground">
                    {d.nome.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{d.nome}</p>
                    <p className="text-xs text-muted-foreground">{d.cargo}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </Marquee>
          {/* esmaece as bordas */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background md:w-40" />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background md:w-40" />
        </div>
      </section>

      {/* ── CTA final ── */}
      <Section className="pb-28 md:pb-36">
        <BlurFade inView>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center md:px-16 md:py-24">
            <ShineBorder borderWidth={1.5} duration={12} shineColor={["#f4258c", "#ff7ac0", "#b0127a"]} />
            <DotPattern width={18} height={18} className="text-primary/20 mask-radial-fade" />
            <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
            <div className="relative space-y-6">
              <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold tracking-tight text-balance md:text-5xl">
                Pronto para levar sua empresa ao <span className="text-gradient">próximo nível?</span>
              </h2>
              <p className="mx-auto max-w-xl text-lg text-muted-foreground">
                Fale com nossa equipe e descubra como a Therion pode transformar seus desafios em resultados concretos.
              </p>
              <div className="flex justify-center pt-2">
                <ShimmerButton href={whatsappUrl()} target="_blank" rel="noopener noreferrer" {...SHIMMER_PROPS}>
                  Solicitar Proposta <ArrowRight size={18} className="ml-2" />
                </ShimmerButton>
              </div>
            </div>
          </div>
        </BlurFade>
      </Section>
    </>
  );
};

export default Index;
