"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { Input } from "@/components/form"
import {
  useCreateAccountMutation,
  useUpdateAccountMutation,
} from "../../queries/accounts.mutations"
import {
  type AccountFormValues,
  accountSchema,
} from "../../schemas/accounts.schema"
import type { Account } from "../../types/account.types"
import { accountColorPalette } from "./account-form.constants"
import {
  ColorSwatch,
  ColorSwatchGrid,
  FieldGroup,
  FieldGroupLabel,
  FormContainer,
  FormError,
  FormFooter,
} from "./account-form.styles"
import { AccountTypeSelect } from "./account-type-select"

type AccountFormProps = {
  account?: Account
  onSuccess: () => void
}

export function AccountForm({ account, onSuccess }: AccountFormProps) {
  const isEditing = Boolean(account)

  const createMutation = useCreateAccountMutation()
  const updateMutation = useUpdateAccountMutation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: account?.name ?? "",
      institution: account?.institution ?? "",
      type: account?.type,
      color: account?.color ?? accountColorPalette[0],
    },
  })

  const mutation = isEditing ? updateMutation : createMutation

  function onSubmit(values: AccountFormValues) {
    if (isEditing && account) {
      updateMutation.mutate({ id: account.id, input: values }, { onSuccess })
      return
    }

    createMutation.mutate(values, { onSuccess })
  }

  return (
    <FormContainer onSubmit={handleSubmit(onSubmit)}>
      <Input
        label="Nome da conta"
        placeholder="Ex: Reserva de emergência"
        error={errors.name?.message}
        {...register("name")}
      />

      <Input
        label="Instituição"
        placeholder="Ex: Nubank"
        error={errors.institution?.message}
        {...register("institution")}
      />

      {!isEditing && (
        <Input
          label="Saldo inicial (opcional)"
          type="number"
          step="0.01"
          placeholder="0,00"
          error={errors.initialBalance?.message}
          {...register("initialBalance", { valueAsNumber: true })}
        />
      )}

      <FieldGroup>
        <FieldGroupLabel>Tipo de conta</FieldGroupLabel>
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <AccountTypeSelect
              value={field.value}
              onChange={field.onChange}
              error={errors.type?.message}
            />
          )}
        />
      </FieldGroup>

      <FieldGroup>
        <FieldGroupLabel>Cor</FieldGroupLabel>
        <Controller
          control={control}
          name="color"
          render={({ field }) => (
            <ColorSwatchGrid>
              {accountColorPalette.map((color) => (
                <ColorSwatch
                  key={color}
                  type="button"
                  $color={color}
                  $selected={field.value === color}
                  onClick={() => field.onChange(color)}
                  aria-label={`Selecionar cor ${color}`}
                />
              ))}
            </ColorSwatchGrid>
          )}
        />
      </FieldGroup>

      {mutation.isError && isApiError(mutation.error) && (
        <FormError>{mutation.error.message}</FormError>
      )}

      <FormFooter>
        <Button type="submit" fullWidth isLoading={mutation.isPending}>
          {isEditing ? "Salvar alterações" : "Criar conta"}
        </Button>
      </FormFooter>
    </FormContainer>
  )
}
