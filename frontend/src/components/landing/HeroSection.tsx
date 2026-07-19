import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-center px-6 py-16 sm:px-8 lg:px-12"
    >
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <Badge variant="secondary">
            Seu controle financeiro sem complicação
          </Badge>
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Crie sua conta e tenha seu painel financeiro pessoal.
            </h1>
            <p className="text-lg leading-8 text-muted-foreground sm:text-xl">
              Cadastre-se para começar a registrar despesas, receitas e categorias
              de forma segura, e visualize seu saldo em um só lugar.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/register">Cadastrar agora</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/login">Já tenho conta</Link>
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="bg-card/90 p-5 shadow-sm ring-1 ring-border">
              <CardTitle className="text-base">Dashboard intuitivo</CardTitle>
              <CardDescription>
                Tenha todos os números mais importantes em destaque, sem
                precisar navegar em menus.
              </CardDescription>
            </Card>
            <Card className="bg-card/90 p-5 shadow-sm ring-1 ring-border">
              <CardTitle className="text-base">Segurança e clareza</CardTitle>
              <CardDescription>
                Dados organizados e acessíveis para você manter controle e
                confiança todo mês.
              </CardDescription>
            </Card>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2rem] bg-primary/10 p-8 shadow-lg ring-1 ring-primary/20">
          <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-primary/20 to-transparent" />
          <div className="relative grid gap-6">
            <div className="rounded-[1.5rem] bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="mb-4 flex items-center justify-between text-sm font-semibold text-foreground">
                <span>Saldo atual</span>
                <span className="text-primary">+R$ 3.250,00</span>
              </div>
              <div className="grid gap-4">
                <div className="rounded-3xl bg-muted px-4 py-3 text-sm text-foreground/90">
                  Receita: R$ 12.480,00
                </div>
                <div className="rounded-3xl bg-muted px-4 py-3 text-sm text-foreground/90">
                  Despesa: R$ 9.230,00
                </div>
              </div>
            </div>
            <div className="rounded-[1.5rem] bg-card p-6 shadow-sm ring-1 ring-border">
              <div className="mb-4 flex items-center justify-between text-sm font-semibold text-foreground">
                <span>Últimas transações</span>
                <span className="text-muted-foreground">Hoje</span>
              </div>
              <div className="space-y-3 text-sm text-foreground/90">
                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-3">
                  <span>Supermercado</span>
                  <span className="text-destructive">-R$ 125,00</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-3">
                  <span>Salário</span>
                  <span className="text-success">+R$ 4.800,00</span>
                </div>
                <div className="flex items-center justify-between rounded-3xl bg-muted px-4 py-3">
                  <span>Investimento</span>
                  <span className="text-secondary">-R$ 450,00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
