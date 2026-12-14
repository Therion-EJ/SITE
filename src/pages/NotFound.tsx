import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { BlurFade } from "@/components/ui/blur-fade";

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <section className="relative flex min-h-svh items-center justify-center overflow-hidden px-5">
      <DotPattern width={20} height={20} className="text-primary/25 mask-radial-fade" />
      <BlurFade className="relative space-y-5 text-center">
        <p className="font-display text-8xl font-bold text-gradient md:text-9xl">404</p>
        <h1 className="font-display text-2xl font-semibold md:text-3xl">Página não encontrada</h1>
        <p className="mx-auto max-w-md text-muted-foreground">
          O endereço <code className="rounded bg-muted px-1.5 py-0.5 text-sm">{pathname}</code> não existe ou foi movido.
        </p>
        <Button variant="hero" size="lg" className="rounded-full" asChild>
          <Link to="/"><ArrowLeft size={18} className="mr-1" /> Voltar para o início</Link>
        </Button>
      </BlurFade>
    </section>
  );
};

export default NotFound;
