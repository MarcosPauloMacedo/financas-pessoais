import Link from 'next/link';
import { LoginForm } from '@/modules/auth/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center px-6 py-16 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-border bg-card p-10 shadow-sm">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
              Login
            </p>
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Faça login na sua conta
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Entre com seu e-mail e senha para acessar seu painel financeiro.
            </p>
          </div>

          <div className="grid gap-6">
            <LoginForm />
            <div className="rounded-3xl border border-border bg-muted px-5 py-6 text-base text-foreground/80">
              Ainda não possui conta?{' '}
              <Link href="/register" className="font-semibold text-primary hover:underline">
                Cadastre-se agora
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
