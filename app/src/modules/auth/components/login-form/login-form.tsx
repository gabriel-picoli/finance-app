"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { IconAt, IconLock } from "@tabler/icons-react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { isApiError } from "@/api"
import { Input } from "@/components/form"
import { useLoginMutation } from "../../queries/auth.mutations"
import { type LoginFormValues, loginSchema } from "../../schemas/login.schema"
import {
  FieldsGroup,
  FooterDivider,
  FooterLink,
  FooterText,
  Form,
  FormError,
  FormHeader,
  SubmitButton,
  Subtitle,
  Title,
} from "./login-form.styles"

export function LoginForm() {
  const loginMutation = useLoginMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  })

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate(values)
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <FormHeader>
        <Title>Entrar</Title>

        <Subtitle>Acesse sua conta para continuar.</Subtitle>
      </FormHeader>

      <FieldsGroup>
        <Input
          label="E-mail"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com"
          leftIcon={<IconAt size={18} />}
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Senha"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          leftIcon={<IconLock size={18} />}
          error={errors.password?.message}
          {...register("password")}
        />
      </FieldsGroup>

      {loginMutation.isError && isApiError(loginMutation.error) && (
        <FormError role="alert">{loginMutation.error.message}</FormError>
      )}

      <SubmitButton type="submit" disabled={loginMutation.isPending}>
        {loginMutation.isPending ? "Entrando..." : "Entrar"}
      </SubmitButton>

      <FooterDivider />

      <FooterText>
        Ainda não tem conta?{" "}
        <FooterLink as={Link} href="/register">
          Cadastre-se
        </FooterLink>
      </FooterText>
    </Form>
  )
}
