import { ArrowRight, Bot, Code, Cpu, Globe, PieChart, Settings } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { whatsappUrl } from "@/constants";

const servicos = [
  {
    icon: Code,
    title: "Desenvolvimento de Software",
    desc: "Sua empresa perde tempo com processos manuais e planilhas? Criamos sistemas web e mobile sob medida que automatizam fluxos, centralizam dados e escalam com o seu negócio.",
    items: ["Aplicações Web", "Apps Mobile", "Sistemas Integrados", "Dashboards", "APIs"],
  },
  {
    icon: Cpu,
    title: "Automação e Processos",
    desc: "Processos repetitivos consomem tempo e geram erros? Implementamos soluções de automação que eliminam gargalos e aumentam a produtividade da sua operação.",
    items: ["Automação com Microcontrollers", "RPA", "Otimização de Processos", "IoT", "Monitoramento"],
  },
  {
    icon: Settings,
    title: "Impressão e Modelagem 3D",
    desc: "Transformamos ideias em produtos físicos com modelagem 3D, prototipagem e impressão personalizada para empresas, eventos e projetos criativos.",
    items: ["Impressão 3D Personalizada", "Modelagem 3D", "Prototipagem Rápida", "Peças Sob Medida", "Produtos Personalizados"],
  },
  {
    icon: Globe,
    title: "Sites e Landing Pages",
    desc: "Sua presença digital é o primeiro contato com potenciais clientes. Desenvolvemos sites responsivos e landing pages otimizadas para conversão e SEO.",
    items: ["Sites Corporativos", "Landing Pages", "E-commerce", "Otimização SEO", "Design Responsivo"],
  },
  {
    icon: Bot,
    title: "Automação com Agentes de IA",
    desc: "Potencialize suas operações com agentes inteligentes de IA que automatizam tarefas complexas, aprendem padrões e tomam decisões estratégicas.",
    items: ["Chatbots Inteligentes", "Automação de Processos com IA", "Análise Preditiva", "Integração com LLMs", "Agentes Autônomos"],
  },
  {
    icon: PieChart,
    title: "Business Intelligence e Power BI",
    desc: "Transforme seus dados em insights acionáveis com dashboards inteligentes e relatórios que ajudam você a tomar decisões baseadas em dados.",
    items: ["Dashboards Power BI", "Análise de Dados", "Relatórios Interativos", "Data Warehouse", "Visualização de Métricas"],
  },
];

const Servicos = () => (
  <>
    <PageHero
      eyebrow="Nossos Serviços"
      title={<>Soluções que resolvem <span className="text-gradient">problemas reais</span></>}
      description="Cada serviço é projetado para atacar a dor do cliente com precisão técnica e foco em resultado mensurável."
    />

    <Section className="pt-4 md:pt-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2">
        {servicos.map((s, i) => (
          <BlurFade key={s.title} inView delay={0.04 * (i % 2)} className="h-full">
            <MagicCard className="h-full rounded-2xl">
              <div className="flex h-full flex-col gap-5 p-7 md:p-9">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                    <s.icon size={24} />
                  </div>
                  <h2 className="font-display text-xl font-bold md:text-2xl">{s.title}</h2>
                </div>
                <p className="leading-relaxed text-muted-foreground">{s.desc}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary-soft-foreground">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </MagicCard>
          </BlurFade>
        ))}
      </div>
    </Section>

    {/* ── CTA ── */}
    <Section className="pb-28 md:pb-36">
      <BlurFade inView>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center">
          <DotPattern width={18} height={18} className="text-primary/20 mask-radial-fade" />
          <div className="relative space-y-6">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Tem um desafio? <span className="text-gradient">Vamos resolver.</span>
            </h2>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">
              Converse com nossa equipe e receba uma proposta personalizada sem compromisso.
            </p>
            <div className="flex justify-center">
              <ShimmerButton
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                background="linear-gradient(135deg, hsl(330 90% 55%), hsl(320 80% 45%))"
                shimmerColor="#ffd1ea"
                className="h-12 px-7 text-base font-semibold"
              >
                Falar pelo WhatsApp <ArrowRight size={18} className="ml-2" />
              </ShimmerButton>
            </div>
          </div>
        </div>
      </BlurFade>
    </Section>
  </>
);

export default Servicos;
