import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Ao trocar de página, volta ao topo (ou rola até a âncora, se houver #hash)
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

/**
 * Navbar e Footer ficam montados entre as rotas: só o conteúdo da página troca.
 * As páginas são carregadas sob demanda (React.lazy), então o fallback ocupa a tela
 * pelo instante do download do chunk.
 */
const Layout = () => (
  <div className="min-h-screen bg-background">
    <ScrollManager />
    <Navbar />
    <main>
      <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Outlet />
      </Suspense>
    </main>
    <Footer />
  </div>
);

export default Layout;
