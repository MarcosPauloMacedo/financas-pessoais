import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "Cadastro rápido de transações",
    description:
      "Registre despesas e receitas em segundos, com etiqueta de categoria e descrição.",
  },
  {
    title: "Categorias reutilizáveis",
    description:
      "Use categorias consistentes para facilitar sua análise e comparar períodos.",
  },
  {
    title: "Saldo atualizado",
    description:
      "Veja seu saldo imediatamente após cada lançamento e evite surpresas.",
  },
  {
    title: "Histórico completo",
    description:
      "Acesse facilmente o histórico de transações e acompanhe sua evolução.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12"
    >
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
            Recursos principais
          </p>
          <h2 className="text-3xl font-semibold text-foreground sm:text-4xl">
            Tudo o que você precisa para organizar seu dinheiro.
          </h2>
          <p className="max-w-xl text-base leading-8 text-muted-foreground">
            Funcionalidades simples, confiáveis e acessíveis para que você gaste
            menos tempo controlando suas finanças e mais tempo alcançando seus
            objetivos.
          </p>
        </div>
        <div className="grid gap-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border border-border p-6">
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
