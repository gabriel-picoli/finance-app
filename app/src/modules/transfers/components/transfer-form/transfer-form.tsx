"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { IconArrowRight } from "@tabler/icons-react"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input, Select } from "@/components/form"
import { DateRangeInput } from "@/components/form/date-range-input"
import { useAccountsQuery } from "@/modules/accounts/queries/accounts.queries"
import { getSaoPauloDateString } from "@/utils/date.utils"

import { useCreateTransferMutation } from "../../queries/transfers.mutations"
import {
  type TransferFormValues,
  transferSchema,
} from "../../schemas/transfer.schema"
import {
  FormContainer,
  FormError,
  TransferArrow,
  TransferRow,
} from "./transfer-form.styles"

type TransferFormProps = {
  onSuccess: () => void
}

export function TransferForm({ onSuccess }: TransferFormProps) {
  const { data: accounts } = useAccountsQuery()
  const mutation = useCreateTransferMutation()

  const {
    control,
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<TransferFormValues>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      fromAccountId: "",
      toAccountId: "",
      amount: 0,
      description: "",
      date: getSaoPauloDateString(),
    },
  })

  const fromAccountId = watch("fromAccountId")

  const accountOptions =
    accounts?.map((account) => ({
      value: account.id,
      label: `${account.institution} - ${account.name}`,
    })) ?? []

  const toAccountOptions = accountOptions.filter(
    (opt) => opt.value !== fromAccountId,
  )

  function onSubmit(values: TransferFormValues) {
    mutation.mutate(values, { onSuccess })
  }

  return (
    <>
      <FormContainer id="transfer-form" onSubmit={handleSubmit(onSubmit)}>
        <TransferRow>
          <Select
            label="De"
            name="fromAccountId"
            control={control}
            placeholder="Conta de origem"
            searchPlaceholder="Buscar conta..."
            options={accountOptions}
          />

          <TransferArrow>
            <IconArrowRight size={16} stroke={1.75} />
          </TransferArrow>

          <Select
            label="Para"
            name="toAccountId"
            control={control}
            placeholder="Conta de destino"
            searchPlaceholder="Buscar conta..."
            options={toAccountOptions}
          />
        </TransferRow>

        <CurrencyInput
          label="Valor"
          name="amount"
          control={control}
          error={errors.amount?.message}
        />

        <Input
          label="Descrição (opcional)"
          placeholder="Ex: Aporte mensal reserva"
          error={errors.description?.message}
          {...register("description")}
        />

        <DateRangeInput
          label="Data"
          name="date"
          error={errors.date?.message}
          control={control}
          mode="single"
        />

        {mutation.isError && isApiError(mutation.error) && (
          <FormError>{mutation.error.message}</FormError>
        )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="transfer-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          Transferir
        </Button>
      </DrawerFooter>
    </>
  )
}
