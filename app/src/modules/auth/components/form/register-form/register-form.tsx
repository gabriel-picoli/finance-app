"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { IconAt, IconLock, IconUser } from "@tabler/icons-react"
import Link from "next/link"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { Input } from "@/components/form"

import { useRegisterMutation } from "../../../queries/auth.mutations"
import {
  type RegisterFormValues,
  registerSchema,
} from "../../../schemas/register.schema"
import {
  Fields,
  FooterLink,
  FooterText,
  Form,
  FormError,
  FormHeader,
  Subtitle,
  Title,
} from "../auth-form-elements.styles"

export function RegisterForm() {
  const registerMutation = useRegisterMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  })

  function onSubmit(values: RegisterFormValues) {
    const { confirmPassword, ...input } = values

    registerMutation.mutate(input)
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <FormHeader>
        <Title>Criar conta</Title>
        <Subtitle>Comece a organizar suas finanças agora.</Subtitle>
      </FormHeader>

      <Fields>
        <Input
          label="Nome"
          type="text"
          placeholder="Seu nome"
          leftIcon={<IconUser size={18} />}
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="E-mail"
          type="email"
          placeholder="seu@email.com"
          leftIcon={<IconAt size={18} />}
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Senha"
          type="password"
          placeholder="••••••••"
          leftIcon={<IconLock size={18} />}
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="Confirmar senha"
          type="password"
          placeholder="••••••••"
          leftIcon={<IconLock size={18} />}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
      </Fields>

      {registerMutation.isError && isApiError(registerMutation.error) && (
        <FormError>{registerMutation.error.message}</FormError>
      )}

      <Button type="submit" fullWidth isLoading={registerMutation.isPending}>
        Criar conta
      </Button>

      <FooterText>
        Já tem conta?{" "}
        <FooterLink as={Link} href="/login">
          Entrar
        </FooterLink>
      </FooterText>
    </Form>
  )
}
