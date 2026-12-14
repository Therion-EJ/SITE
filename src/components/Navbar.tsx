import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LOGO_SMALL_SRC, NAV_LINKS, whatsappUrl } from "@/constants";
import { cn } from "@/lib/utils";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "relative text-sm font-medium transition-colors hover:text-foreground",
    isActive ? "text-foreground" : "text-muted-foreground",
    // indicador da página atual: barrinha rosa abaixo do link
    "after:absolute after:-bottom-1.5 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-primary after:transition-transform after:duration-300",
    isActive ? "after:scale-x-100" : "after:scale-x-0"
  );

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const goHomeTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/"); // o Layout já leva ao topo na troca de rota
    }
  };

  return (
    <nav
      className="fixed z-50 inset-x-3 top-3 rounded-2xl glass-nav
        md:inset-x-4 md:top-4 md:mx-auto md:max-w-5xl"
    >
      <div className="flex h-16 items-center justify-between px-4 md:px-5">
        <Link to="/" onClick={goHomeTop} className="group flex items-center gap-2" aria-label="Therion — início">
          <img src={LOGO_SMALL_SRC} alt="" width={40} height={31} className="h-10 w-10 object-contain" />
          <span className="font-display text-xl font-bold tracking-tight opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
            THERION
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.path} to={link.path} end={link.path === "/"} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Button variant="hero" size="sm" className="rounded-full px-5" asChild>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              Solicitar Proposta
            </a>
          </Button>
        </div>

        {/* Botão do menu (celular) */}
        <button
          className="text-foreground md:hidden"
          onClick={() => setIsOpen((v) => !v)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Menu celular: abre para baixo. Animação só com CSS (grid 0fr → 1fr) */}
      <div
        id="mobile-menu"
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out md:hidden",
          isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        )}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-1 border-t border-white/10 p-4">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-3 py-2.5 text-base font-medium transition-colors",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button variant="hero" className="mt-2 rounded-full" asChild>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                Solicitar Proposta
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
