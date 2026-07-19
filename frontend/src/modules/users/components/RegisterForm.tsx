"use client";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateUser } from "@/modules/users/hooks/use-users";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";

const registerSchema = z
  .object({
    name: z.string().min(1, "O nome é obrigatório"),
    email: z.email("E-mail inválido"),
    password: z.string().min(6, "A senha deve ter ao menos 6 caracteres"),
    confirmPassword: z.string().min(1, "Confirme a senha"),
    acceptTerms: z.boolean().refine((value) => value === true, {
      message: "Você deve aceitar os termos",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas não conferem",
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { mutateAsync, isLoading, error } = useCreateUser();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const onSubmit: SubmitHandler<RegisterFormValues> = async (values) => {
    await mutateAsync({
      name: values.name,
      email: values.email,
      password: values.password,
    });

    router.push("/transactions");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col justify-center px-6 py-16 sm:px-8 lg:px-12">
        <Card className="p-10 shadow-sm">
          <div className="mb-8 space-y-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-secondary">
              Cadastro
            </p>
            <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
              Crie sua conta para acessar suas transações.
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              Registre-se com nome, e-mail e senha para começar a controlar suas
              finanças no seu painel pessoal.
            </p>
          </div>

          <form className="grid gap-6" onSubmit={handleSubmit(onSubmit)}>
            <FormField error={errors.name?.message}>
              <Label htmlFor="name">Nome completo</Label>
              <Input id="name" placeholder="Seu nome" {...register("name")} />
            </FormField>

            <FormField error={errors.email?.message}>
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                {...register("email")}
              />
            </FormField>

            <FormField error={errors.password?.message}>
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="********"
                {...register("password")}
              />
            </FormField>

            <FormField error={errors.confirmPassword?.message}>
              <Label htmlFor="confirmPassword">Confirmar senha</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="********"
                {...register("confirmPassword")}
              />
            </FormField>

            <FormField
              error={errors.acceptTerms?.message}
              className="flex items-start gap-3"
            >
              <Controller
                name="acceptTerms"
                control={control}
                render={({ field }) => (
                  <Checkbox
                    id="acceptTerms"
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                  />
                )}
              />
              <Label
                htmlFor="acceptTerms"
                className="text-sm text-foreground/90"
              >
                Aceito os termos
              </Label>
            </FormField>

            {error ? (
              <Alert className="rounded-xl border border-border bg-destructive/10 text-destructive">
                {error.message ||
                  "Não foi possível criar a conta. Tente novamente."}
              </Alert>
            ) : null}

            <Button type="submit" size="lg" disabled={isLoading}>
              {isLoading ? "Cadastrando..." : "Criar conta"}
            </Button>

            <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:justify-between">
              <Link
                href="/login"
                className="text-primary underline-offset-4 hover:underline"
              >
                Já tenho conta
              </Link>
              <Link
                href="/"
                className="text-primary underline-offset-4 hover:underline"
              >
                Voltar para a landing page
              </Link>
            </div>
          </form>
        </Card>
      </section>
    </main>
  );
}
