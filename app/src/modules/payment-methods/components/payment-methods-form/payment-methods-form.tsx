"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { Input } from "@/components/form"

import {
  useCreatePaymentMethodMutation,
  useUpdatePaymentMethodMutation,
} from "../../queries/payment-methods.mutations"
import {
  type PaymentMethodFormValues,
  paymentMethodSchema,
} from "../../schemas/payment-methods.schema"
import type { PaymentMethod } from "../../types/payment-method.types"
import { FormContainer, FormError } from "./payment-methods-form.styles"

type PaymentMethodFormProps = {
  paymentMethod?: PaymentMethod
  onSuccess: () => void
}

export function PaymentMethodForm({
  paymentMethod,
  onSuccess,
}: PaymentMethodFormProps) {
  const isEditing = Boolean(paymentMethod)

  const createMutation = useCreatePaymentMethodMutation()
  const updateMutation = useUpdatePaymentMethodMutation()
  const mutation = isEditing ? updateMutation : createMutation

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PaymentMethodFormValues>({
    resolver: zodResolver(paymentMethodSchema),
    defaultValues: {
      name: paymentMethod?.name ?? "",
    },
  })

  function onSubmit(values: PaymentMethodFormValues) {
    if (isEditing && paymentMethod) {
      updateMutation.mutate(
        { id: paymentMethod.id, input: values },
        { onSuccess },
      )
      return
    }

    createMutation.mutate(values, { onSuccess })
  }

  return (
    <>
      <FormContainer id="payment-method-form" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nome"
          placeholder="Ex: Cartão Nubank, Pix, Dinheiro"
          error={errors.name?.message}
          {...register("name")}
        />

        {mutation.isError && isApiError(mutation.error) && (
          <FormError>{mutation.error.message}</FormError>
        )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="payment-method-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          {isEditing ? "Salvar alterações" : "Criar forma de pagamento"}
        </Button>
      </DrawerFooter>
    </>
  )
}
