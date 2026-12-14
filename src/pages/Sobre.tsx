import { Award, Building, Eye, Heart, Target, Users } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { STATS } from "@/data/produtos";

const pilares = [
  { icon: Target, title: "Excelência", desc: "Busca incansável por qualidade em cada entrega." },
  { icon: Users, title: "Colaboração", desc: "Trabalho em equipe e troca de conhecimento." },
  { icon: Award, title: "Inovação", desc: "Pensar fora da caixa para gerar soluções únicas." },
  { icon: Heart, title: "Compromisso", desc: "Responsabilidade com prazos, resultados e comunidade." },
];

const mvv = [
  { icon: Target, title: "Missão", text: "Promover o desenvolvimento de soluções tecnológicas que gerem valor para clientes e aprendizado prático para os membros." },
  { icon: Eye, title: "Visão", text: "Ser reconhecida como uma empresa júnior referência em inovação, qualidade e impacto social na área de tecnologia." },
  {
    icon: Building,
    title: "Valores",
    text: (
      <>
        Atuamos com proatividade, colaboração e espírito de equipe, sempre pautados pela ética, responsabilidade, inovação e{" "}
        <span className="font-semibold text-primary">Rosa Choque Por Resultados</span>
      </>
    ),
  },
];

const Sobre = () => (
  <>
    <PageHero
      eyebrow="Sobre Nós"
      title={<>A história por trás da <span className="text-gradient">Therion</span></>}
      description="Nascemos da convicção de que estudantes podem entregar soluções de mercado com a qualidade de profissionais seniores — e o fazemos todos os dias."
    />

    {/* ── Trajetória ── */}
    <Section className="pt-4 md:pt-8">
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 md:grid-cols-2">
        <BlurFade inView direction="right">
          <div className="relative">
            <div className="relative grid aspect-square place-items-center overflow-hidden rounded-3xl border border-border bg-card">
              <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(330_90%_55%/0.35),transparent_65%)]" />
              <img src="/img/pantera.webp" alt="Pantera, mascote da Therion" width={500} height={500} loading="lazy" decoding="async" className="relative w-3/5" />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-border bg-background/80 px-5 py-4 text-center shadow-xl backdrop-blur md:-right-5">
              <span className="font-display text-3xl font-bold text-primary">3+</span>
              <p className="text-xs text-muted-foreground">Anos de atuação</p>
            </div>
          </div>
        </BlurFade>

        <BlurFade inView delay={0.1} className="space-y-5">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">Nossa Trajetória</h2>
          <p className="leading-relaxed text-muted-foreground">
            A Therion é a Empresa Júnior de Engenharia de Computação da UTFPR - Câmpus Apucarana. Fundada por alunos motivados a transformar conhecimento acadêmico em soluções reais de tecnologia, a Therion surgiu como um espaço de aprendizado prático e empreendedorismo. Desde sua criação, a empresa tem se destacado em projetos de desenvolvimento web, automação, consultoria e projetos de Modelagem 3D.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Como empresa júnior, operamos sob a supervisão de professores especialistas e seguimos metodologias consolidadas do mercado, garantindo qualidade técnica em cada projeto.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Nosso nome vem da força e inteligência da pantera — e é exatamente isso que representamos: agilidade, visão estratégica e execução precisa.
          </p>
        </BlurFade>
      </div>
    </Section>

    {/* ── Missão, Visão, Valores ── */}
    <Section>
      <SectionHeading eyebrow="Propósito" title="Missão, Visão e Valores" />
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-3">
        {mvv.map((item, i) => (
          <BlurFade key={item.title} inView delay={0.06 * i} className="h-full">
            <MagicCard className="h-full rounded-2xl">
              <div className="space-y-4 p-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                  <item.icon size={26} />
                </div>
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </Section>

    {/* ── Pilares ── */}
    <Section>
      <SectionHeading eyebrow="Nossos Pilares" title="O que nos move" />
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pilares.map((v, i) => (
          <BlurFade key={v.title} inView delay={0.05 * i}>
            <div className="h-full space-y-3 rounded-2xl border border-border/60 p-6 text-center transition-colors hover:border-primary/30">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                <v.icon size={24} />
              </div>
              <h3 className="font-display font-semibold">{v.title}</h3>
              <p className="text-sm text-muted-foreground">{v.desc}</p>
            </div>
          </BlurFade>
        ))}
      </div>
    </Section>

    {/* ── Impacto ── */}
    <Section className="pb-28 md:pb-36">
      <BlurFade inView>
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-primary px-6 py-14 md:py-16">
          <div className="grid grid-cols-2 gap-8 text-center text-primary-foreground md:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl font-bold md:text-5xl">
                  <NumberTicker value={s.value} className="text-primary-foreground" />
                  {s.suffix}
                </div>
                <p className="mt-2 text-sm text-primary-foreground/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </BlurFade>
    </Section>
  </>
);

export default Sobre;
