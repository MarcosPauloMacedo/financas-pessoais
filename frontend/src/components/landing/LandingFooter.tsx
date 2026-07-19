const footerLinks = [
  { label: "Começar", href: "#hero" },
  { label: "Funcionalidades", href: "#features" },
  { label: "Contato", href: "#footer" },
  { label: "Política de privacidade", href: "/privacy" },
];

export function LandingFooter() {
  return (
    <footer id="footer" className="border-t border-border bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:px-8 lg:px-12 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-base font-semibold text-foreground">
            Finanças Pessoais
          </p>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Um aplicativo para ajudar você a entender melhor seus hábitos
            financeiros.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-foreground/80">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
