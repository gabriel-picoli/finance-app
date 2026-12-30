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
  useCreateAssetMutation,
  useUpdateAssetMutation,
} from "../../queries/assets.mutations"
import {
  type AssetFormValues,
  assetClassOptions,
  assetSchema,
} from "../../schemas/asset.schema"
import type { Asset } from "../../types/asset.types"
import { FormContainer, FormError, SectionDivider } from "./asset-form.styles"

type AssetFormProps = {
  asset?: Asset
  onSuccess: () => void
}

export function AssetForm({ asset, onSuccess }: AssetFormProps) {
  const isEditing = Boolean(asset)
  const { data: accounts, isError: accountsError } = useAccountsQuery()

  const createAssetMutation = useCreateAssetMutation()
  const updateAssetMutation = useUpdateAssetMutation()
  const createPositionMutation = useCreateAssetPositionMutation()

  const mutation = isEditing ? updateAssetMutation : createAssetMutation

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssetFormValues>({
    resolver: zodResolver(assetSchema),
    defaultValues: {
      ticker: asset?.ticker ?? "",
      name: asset?.name ?? "",
      class: asset?.class,
      segment: asset?.segment ?? "",
      accountId: "",
      initialQuantity: undefined,
      initialAvgPrice: undefined,
      initialDate: getSaoPauloDateString(),
    },
  })

  async function onSubmit(values: AssetFormValues) {
    const {
      initialQuantity,
      initialAvgPrice,
      initialDate,
      accountId,
      ...assetData
    } = values

    if (isEditing && asset) {
      updateAssetMutation.mutate(
        { id: asset.id, input: assetData },
        { onSuccess },
      )
      return
    }

    const createdAsset = await createAssetMutation.mutateAsync(assetData)

    if (initialQuantity && initialAvgPrice && accountId && initialDate) {
      await createPositionMutation.mutateAsync({
        assetId: createdAsset.id,
        input: {
          accountId,
          quantity: initialQuantity,
          avgPrice: initialAvgPrice,
          date: initialDate,
        },
      })
    }

    onSuccess()
  }

  const isPending = mutation.isPending || createPositionMutation.isPending

  return (
    <>
      <FormContainer id="asset-form" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Ticker"
          placeholder="Ex: MXRF11"
          error={errors.ticker?.message}
          {...register("ticker")}
        />

        <Input
          label="Nome"
          placeholder="Ex: Maxi Renda FII"
          error={errors.name?.message}
          {...register("name")}
        />

        <Select
          label="Classe"
          name="class"
          control={control}
          placeholder="Selecione a classe"
          options={assetClassOptions.map((opt) => ({
            value: opt.value,
            label: opt.label,
          }))}
        />

        <Input
          label="Segmento (opcional)"
          placeholder="Ex: Papel, Tijolo, Energia"
          error={errors.segment?.message}
          {...register("segment")}
        />

        {!isEditing && (
          <>
            <SectionDivider>Posição atual (opcional)</SectionDivider>

            <Input
              label="Quantidade que você já possui"
              type="number"
              step="0.00000001"
              placeholder="0"
              error={errors.initialQuantity?.message}
              {...register("initialQuantity", {
                setValueAs: (value) =>
                  value === "" ? undefined : Number(value),
              })}
            />

            <CurrencyInput
              label="Preço médio pago (por unidade)"
              name="initialAvgPrice"
              control={control}
              error={errors.initialAvgPrice?.message}
            />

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

            <Input
              label="Data do aporte"
              type="date"
              error={errors.initialDate?.message}
              {...register("initialDate")}
            />

            {accountsError && (
              <FormError>Não foi possível carregar as contas.</FormError>
            )}

            {!accountsError &&
              accounts?.every((account) => account.type !== "BROKERAGE") && (
                <FormError>
                  Cadastre uma conta do tipo corretora para adicionar uma
                  posição inicial.
                </FormError>
              )}
          </>
        )}

        {(mutation.isError || createPositionMutation.isError) &&
          isApiError(mutation.error ?? createPositionMutation.error) && (
            <FormError>
              {(mutation.error ?? createPositionMutation.error)?.message}
            </FormError>
          )}
      </FormContainer>

      <DrawerFooter>
        <Button type="submit" form="asset-form" fullWidth isLoading={isPending}>
          {isEditing ? "Salvar alterações" : "Cadastrar ativo"}
        </Button>
      </DrawerFooter>
    </>
  )
}
