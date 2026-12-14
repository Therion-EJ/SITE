import { useState } from "react";
import { Instagram, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BlurFade } from "@/components/ui/blur-fade";
import { ShineBorder } from "@/components/ui/shine-border";
import { MagicCard } from "@/components/ui/magic-card";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, whatsappUrl } from "@/constants";

// Substitua com a URL do seu Google Form (ex: https://docs.google.com/forms/d/[FORM_ID]/formResponse)
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeqpCeLpYBWzhw1AAJT9OvsvjPrhgui4AJ_0Uh2sgZCDcZKWg/formResponse";

const canais = [
  { href: whatsappUrl(), external: true, icon: MessageCircle, title: "WhatsApp", desc: "Resposta rápida em horário comercial" },
  { href: `mailto:${EMAIL}`, external: false, icon: Mail, title: "Email", desc: EMAIL },
];

const redes = [
  { href: INSTAGRAM_URL, icon: Instagram, label: "Instagram" },
  { href: LINKEDIN_URL, icon: Linkedin, label: "LinkedIn" },
];

const Contato = () => {
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("entry.448256218", form.nome);
      formData.append("entry.1450108290", form.email);
      formData.append("entry.1793042360", form.mensagem);

      await fetch(GOOGLE_FORM_URL, {
        method: "POST",
        body: formData,
        mode: "no-cors",
      });

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      setForm({ nome: "", email: "", mensagem: "" });
    } catch (error) {
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contato"
        title={<>Vamos <span className="text-gradient">conversar?</span></>}
        description="Entre em contato e descubra como podemos ajudar sua empresa."
      />

      <Section className="pt-4 md:pt-8 pb-28 md:pb-36">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-5">
          {/* Formulário */}
          <BlurFade inView className="md:col-span-3">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-8">
              <ShineBorder borderWidth={1.5} duration={14} shineColor={["#f4258c", "#ff7ac0", "#b0127a"]} />
              <form onSubmit={handleSubmit} className="relative space-y-5">
                <div>
                  <label htmlFor="nome" className="mb-2 block text-sm font-medium">Nome</label>
                  <Input
                    id="nome"
                    autoComplete="name"
                    placeholder="Seu nome completo"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="seu@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="mensagem" className="mb-2 block text-sm font-medium">Mensagem</label>
                  <Textarea
                    id="mensagem"
                    placeholder="Descreva seu projeto ou desafio..."
                    rows={5}
                    value={form.mensagem}
                    onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                    required
                  />
                </div>
                <Button variant="hero" size="lg" type="submit" disabled={loading} className="w-full gap-2 rounded-full">
                  {loading ? "Enviando..." : "Enviar Mensagem"} <Send size={18} />
                </Button>
              </form>
            </div>
          </BlurFade>

          {/* Outros canais */}
          <BlurFade inView delay={0.1} className="space-y-8 md:col-span-2">
            <div>
              <h2 className="mb-5 font-display text-xl font-bold">Outras formas de contato</h2>
              <div className="space-y-3">
                {canais.map((c) => (
                  <MagicCard key={c.title} className="rounded-2xl">
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 p-4"
                    >
                      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                        <c.icon size={22} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-semibold">{c.title}</p>
                        <p className="truncate text-sm text-muted-foreground">{c.desc}</p>
                      </div>
                    </a>
                  </MagicCard>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-4 font-display text-xl font-bold">Redes Sociais</h2>
              <div className="flex gap-3">
                {redes.map((r) => (
                  <a
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={r.label}
                    className="grid h-12 w-12 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <r.icon size={22} />
                  </a>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>
      </Section>
    </>
  );
};

export default Contato;
