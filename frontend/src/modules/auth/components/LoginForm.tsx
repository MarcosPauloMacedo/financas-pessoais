"use client";

import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLogin } from '@/modules/auth/hooks/use-login';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const loginSchema = z.object({
  email: z.email('Digite um e-mail válido'),
  password: z
    .string()
    .min(6, 'A senha precisa ter pelo menos 6 caracteres'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (values: LoginFormValues) => {
    loginMutation.mutate(values, {
      onSuccess: () => {
        router.push('/dashboard');
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <FormField error={errors.email?.message}>
        <Label htmlFor="email">E-mail</Label>
        <Input id="email" type="email" placeholder="seu@email.com" {...register('email')} />
      </FormField>

      <FormField error={errors.password?.message}>
        <Label htmlFor="password">Senha</Label>
        <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
      </FormField>

      {loginMutation.status === 'error' ? (
        <div className="rounded-xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {loginMutation.error?.message ?? 'Erro ao fazer login.'}
        </div>
      ) : null}

      <Button type="submit" size="lg" disabled={loginMutation.status === 'pending'}>
        {loginMutation.status === 'pending' ? 'Entrando...' : 'Entrar'}
      </Button>
    </form>
  );
}
