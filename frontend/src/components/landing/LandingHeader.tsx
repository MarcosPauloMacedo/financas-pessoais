import { Button } from "@/components/ui/button";
import Link from "next/link";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          Finanças Pessoais
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#benefits"
            className="text-sm font-medium text-foreground/70 transition hover:text-foreground"
          >
            Benefícios
          </Link>
          <Link
            href="#features"
            className="text-sm font-medium text-foreground/70 transition hover:text-foreground"
          >
            Recursos
          </Link>
          <Link
            href="#footer"
            className="text-sm font-medium text-foreground/70 transition hover:text-foreground"
          >
            Contato
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm font-medium text-foreground/70 transition hover:text-foreground"
          >
            Entrar
          </Link>
          <Button asChild size="sm">
            <Link href="/register">Cadastrar</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
