import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import pantherLogo from "/therion.png";
import { NumeroComercial } from "@/constants";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Serviços", path: "/servicos" },
  { label: "Produtos", path: "/produtos" },
  { label: "Contato", path: "/contato" },
];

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
      navigate("/");
      requestAnimationFrame(() => window.scrollTo({ top: 0 }));
    }
  };

  return (
    <nav
      className="fixed z-50 inset-x-3 bottom-3 rounded-2xl glass-nav
        md:inset-x-4 md:bottom-auto md:top-4 md:mx-auto md:max-w-5xl"
    >
      {/* Menu mobile: abre para cima, acima da barra. Animação só com CSS (grid 0fr → 1fr) */}
      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out ${
          isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="overflow-hidden">
            <div className="flex flex-col gap-4 p-6 border-b border-white/10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-medium transition-colors hover:text-primary ${
                    location.pathname === link.path ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button variant="hero" asChild>
                <a href={`https://wa.me/${NumeroComercial}`} target="_blank" rel="noopener noreferrer">
                  Solicitar Proposta
                </a>
              </Button>
            </div>
        </div>
      </div>

      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="/" onClick={goHomeTop} className="group flex items-center gap-2" aria-label="Therion — início">
          <img src={pantherLogo} alt="Therion" className="h-10 w-10 object-contain" />
          <span className="font-display text-xl font-bold tracking-tight opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
            THERION
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button variant="hero" size="sm" asChild>
            <a href={`https://wa.me/${NumeroComercial}`} target="_blank" rel="noopener noreferrer">
              Solicitar Proposta
            </a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)} aria-label="Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
