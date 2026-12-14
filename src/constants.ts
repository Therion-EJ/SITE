export const NumeroComercial = "5543996382494";

export const EMAIL = "empresatherion@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/therion.ej/";
export const LINKEDIN_URL = "https://www.linkedin.com/company/therion/";

/** Link do WhatsApp comercial, com mensagem opcional já preenchida */
export const whatsappUrl = (mensagem?: string) =>
  `https://wa.me/${NumeroComercial}${mensagem ? `?text=${encodeURIComponent(mensagem)}` : ""}`;

/** Fonte única de navegação (Navbar e Footer) */
export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "Sobre", path: "/sobre" },
  { label: "Serviços", path: "/servicos" },
  { label: "Produtos", path: "/produtos" },
  { label: "Contato", path: "/contato" },
] as const;

/** Logos otimizados (WebP redimensionado; o PNG original tem 5000×3873) */
export const LOGO_SRC = "/img/therion.webp";
export const LOGO_SMALL_SRC = "/img/therion-96.webp";
