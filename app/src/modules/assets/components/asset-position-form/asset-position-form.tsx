"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input } from "@/components/form"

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
  const mutation = useCreateAssetPositionMutation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AssetPositionFormValues>({
    resolver: zodResolver(assetPositionSchema),
    defaultValues: {
      quantity: 0,
      avgPrice: 0,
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
