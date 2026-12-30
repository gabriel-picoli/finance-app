"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { IconArrowRight } from "@tabler/icons-react"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input, Select } from "@/components/form"
import { DateRangeInput } from "@/components/form/date-range-input"
import { useAccountsQuery } from "@/modules/accounts/queries/accounts.queries"
import { useCreateBalanceAdjustmentMutation } from "@/modules/balance-adjustments/queries/balance-adjustments.mutations"
import { getSaoPauloDateString } from "@/utils/date.utils"

import { useCreateTransferMutation } from "../../queries/transfers.mutations"
import {
  type TransferFormValues,
  transferSchema,
} from "../../schemas/transfer.schema"
import { YieldAdjustmentNotice } from "../yield-adjustment-notice"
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
  const [yieldAccepted, setYieldAccepted] = useState(false)
  const [dismissedKey, setDismissedKey] = useState<string | null>(null)

  const { data: accounts } = useAccountsQuery()

  const transferMutation = useCreateTransferMutation()
  const adjustmentMutation = useCreateBalanceAdjustmentMutation()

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
  const amount = watch("amount")

  const yieldKey = `${fromAccountId}-${amount}`
  const isYieldDismissed = dismissedKey === yieldKey

  const fromAccount = accounts?.find((acc) => acc.id === fromAccountId)
  const diffAmount = fromAccount ? amount - fromAccount.balance : 0
  const showYieldNotice =
    Boolean(fromAccount) && diffAmount > 0 && !isYieldDismissed

  const accountOptions =
    accounts?.map((account) => ({
      value: account.id,
      label: `${account.institution} - ${account.name}`,
    })) ?? []

  const toAccountOptions = accountOptions.filter(
    (opt) => opt.value !== fromAccountId,
  )

  async function onSubmit(values: TransferFormValues) {
    if (showYieldNotice && yieldAccepted && fromAccount) {
      await adjustmentMutation.mutateAsync({
        accountId: values.fromAccountId,
        amount: diffAmount,
        reason: `Rendimento - ${fromAccount.name}`,
        date: values.date,
      })
    }

    transferMutation.mutate(values, { onSuccess })
  }

  const isPending = transferMutation.isPending || adjustmentMutation.isPending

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

        {showYieldNotice && fromAccount && (
          <YieldAdjustmentNotice
            diffAmount={diffAmount}
            accountName={fromAccount.name}
            isAccepted={yieldAccepted}
            onAccept={() => setYieldAccepted(true)}
            onDecline={() => {
              if (yieldAccepted) {
                setYieldAccepted(false)
                return
              }

              setDismissedKey(yieldKey)
            }}
          />
        )}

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

        {(transferMutation.isError || adjustmentMutation.isError) &&
          isApiError(transferMutation.error ?? adjustmentMutation.error) && (
            <FormError>
              {(transferMutation.error ?? adjustmentMutation.error)?.message}
            </FormError>
          )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="transfer-form"
          fullWidth
          isLoading={isPending}
        >
          Transferir
        </Button>
      </DrawerFooter>
    </>
  )
}
