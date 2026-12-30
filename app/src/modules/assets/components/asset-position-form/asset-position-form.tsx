"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input, Select } from "@/components/form"
import { useAccountsQuery } from "@/modules/accounts/queries/accounts.queries"
import { getSaoPauloDateString } from "@/utils/date.utils"

import { useCreateAssetPositionMutation } from "../../queries/asset-positions.mutations"
import {
  type AssetPositionFormValues,
  assetPositionSchema,
} from "../../schemas/asset.schema"
import { FormContainer, FormError } from "../asset-form/asset-form.styles"

type AssetPositionFormProps = {
  assetId: string
  assetTicker: string
  onSuccess: () => void
}

export function AssetPositionForm({
  assetId,
  assetTicker,
  onSuccess,
}: AssetPositionFormProps) {
  const { data: accounts, isError: accountsError } = useAccountsQuery()
  const mutation = useCreateAssetPositionMutation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssetPositionFormValues>({
    resolver: zodResolver(assetPositionSchema),
    defaultValues: {
      accountId: "",
      quantity: 0,
      avgPrice: 0,
      date: getSaoPauloDateString(),
    },
  })

  function onSubmit(values: AssetPositionFormValues) {
    mutation.mutate({ assetId, input: values }, { onSuccess })
  }

  return (
    <>
      <FormContainer id="asset-position-form" onSubmit={handleSubmit(onSubmit)}>
        <p>
          Registrando novo aporte em <strong>{assetTicker}</strong>
        </p>

        <Select
          label="Conta da corretora"
          name="accountId"
          control={control}
          placeholder="Selecione uma conta"
          searchPlaceholder="Buscar corretora..."
          options={
            accounts
              ?.filter((account) => account.type === "BROKERAGE")
              .map((account) => ({
                value: account.id,
                label: `${account.institution} - ${account.name}`,
              })) ?? []
          }
          error={errors.accountId?.message}
        />

        {accountsError && (
          <FormError>Não foi possível carregar as contas.</FormError>
        )}

        {!accountsError &&
          accounts?.every((account) => account.type !== "BROKERAGE") && (
            <FormError>
              Cadastre uma conta do tipo corretora para registrar um aporte.
            </FormError>
          )}

        <Input
          label="Quantidade"
          type="number"
          step="0.00000001"
          placeholder="0"
          error={errors.quantity?.message}
          {...register("quantity", { valueAsNumber: true })}
        />

        <CurrencyInput
          label="Preço pago (por unidade)"
          name="avgPrice"
          control={control}
          error={errors.avgPrice?.message}
        />

        <Input
          label="Data"
          type="date"
          error={errors.date?.message}
          {...register("date")}
        />

        {mutation.isError && isApiError(mutation.error) && (
          <FormError>{mutation.error.message}</FormError>
        )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="asset-position-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          Registrar aporte
        </Button>
      </DrawerFooter>
    </>
  )
}
