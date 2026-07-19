import { Alert, AlertDescription } from "@/components/ui/alert";

export function TestimonialSection() {
  return (
    <section className="bg-card py-20">
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-8 lg:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
          Depoimento
        </p>
        <Alert className="mt-8 rounded-3xl border border-border bg-muted p-10 text-left text-foreground/90 sm:text-2xl">
          <AlertDescription>
            “Agora consigo planejar meus gastos e guardar mais, sem confusão. O
            app transformou o meu acompanhamento financeiro em algo simples e
            confiável.”
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
}
