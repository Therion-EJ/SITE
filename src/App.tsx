import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LazyMotion } from "motion/react";
import { Toaster } from "@/components/ui/sonner";
import Layout from "@/components/layout/Layout";
import Index from "./pages/Index";

// A landing vai no bundle inicial; as demais páginas só baixam quando visitadas
const Sobre = lazy(() => import("./pages/Sobre"));
const Servicos = lazy(() => import("./pages/Servicos"));
const Projetos = lazy(() => import("./pages/Projetos"));
const Contato = lazy(() => import("./pages/Contato"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Componentes usam `m.*` (sem recursos embutidos); os recursos chegam por aqui.
// `strict` faz qualquer `motion.*` esquecido lançar erro, em vez de trazer o bundle inteiro de volta.
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

const App = () => (
  <LazyMotion features={loadMotionFeatures} strict>
    <Toaster />
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/produtos" element={<Projetos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </LazyMotion>
);

export default App;
