import { Link } from "react-router-dom";
import { Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { EMAIL, INSTAGRAM_URL, LINKEDIN_URL, LOGO_SMALL_SRC, NAV_LINKS, whatsappUrl } from "@/constants";

const SERVICOS = [
  "Desenvolvimento de Software",
  "Automação e Processos",
  "Impressão e Modelagem 3D",
  "Sites e Landing Pages",
  "Automação com Agentes de IA",
  "Business Intelligence",
];

const linkCls = "text-sm text-muted-foreground transition-colors hover:text-primary";

const Footer = () => (
  <footer className="content-auto relative border-t border-border bg-card/40">
    {/* linha de brilho no topo */}
    <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

    <div className="container py-14 md:py-16">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
        <div className="col-span-2 space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <img src={LOGO_SMALL_SRC} alt="" width={40} height={31} loading="lazy" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl font-bold tracking-tight">Therion</span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Inteligência, estratégia e engenharia que geram resultado.
          </p>
          <div className="flex gap-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
              <Instagram size={16} />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary">
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé" className="space-y-4">
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Navegação</h4>
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.path}>
                <Link to={l.path} className={linkCls}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4">
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Serviços</h4>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {SERVICOS.map((s) => (
              <li key={s}>
                <Link to="/servicos" className={linkCls}>{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 space-y-4 md:col-span-1">
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider">Contato</h4>
          <div className="flex flex-col gap-3">
            <a href={`mailto:${EMAIL}`} className={`flex items-center gap-2 ${linkCls}`}>
              <Mail size={16} /> {EMAIL}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className={`flex items-center gap-2 ${linkCls}`}>
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-8 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Therion Empresa Júnior. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;
