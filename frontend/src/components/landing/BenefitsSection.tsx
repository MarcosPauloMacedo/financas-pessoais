import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const benefits = [
  {
    title: "Veja seu dinheiro com clareza",
    description:
      "Entenda entradas e saídas no mesmo lugar, sem perda de controle.",
  },
  {
    title: "Organize gastos por categoria",
    description:
      "Agrupe despesas e receitas para manter sua rotina financeira em ordem.",
  },
  {
    title: "Relatórios mensais inteligentes",
    description:
      "Acompanhe tendências e tome decisões melhores com dados claros.",
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-secondary/5 py-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
            Benefícios
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
            Três motivos para começar hoje
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            Uma experiência de finanças pessoais construída para simplificar seu
            planejamento e trazer mais confiança ao seu dinheiro.
          </p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {benefits.map((item) => (
            <Card key={item.title} className="border border-border p-6">
              <CardHeader>
                <div className="h-12 w-12 rounded-3xl bg-primary/10 text-primary grid place-items-center text-xl font-bold">
                  •
                </div>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
