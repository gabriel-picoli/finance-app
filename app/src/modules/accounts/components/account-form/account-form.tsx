"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { Input } from "@/components/form"
import { CurrencyInput } from "@/components/form/currency-input"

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
    watch,
    formState: { errors },
  } = useForm<AccountFormValues>({
    resolver: zodResolver(accountSchema),
    defaultValues: {
      name: account?.name ?? "",
      institution: account?.institution ?? "",
      type: account?.type,
      color: account?.color ?? accountColorPalette[0],
      targetAmount: account?.targetAmount ?? undefined,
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

  const selectedType = watch("type")

  const showTargetAmount = selectedType === "SAVINGS_BOX"

  return (
    <>
      <FormContainer id="account-form" onSubmit={handleSubmit(onSubmit)}>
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
          <CurrencyInput
            label="Saldo inicial (opcional)"
            name="initialBalance"
            control={control}
            error={errors.initialBalance?.message}
          />
        )}

        {showTargetAmount && (
          <CurrencyInput
            label="Meta (opcional)"
            name="targetAmount"
            control={control}
            error={errors.targetAmount?.message}
            helperText="Defina um valor alvo para acompanhar o progresso desta caixinha."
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
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="account-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          {isEditing ? "Salvar alterações" : "Criar conta"}
        </Button>
      </DrawerFooter>
    </>
  )
}
