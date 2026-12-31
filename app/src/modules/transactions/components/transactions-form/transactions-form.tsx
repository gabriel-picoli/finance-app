"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input, Select } from "@/components/form"
import { DateRangeInput } from "@/components/form/date-range-input"
import { Toggle } from "@/components/form/toggle"
import { useAccountsQuery } from "@/modules/accounts/queries/accounts.queries"
import { useCategoriesQuery } from "@/modules/categories/queries/categories.queries"
import { transactionTypeOptions } from "@/modules/categories/schemas/category.schema"
import { usePaymentMethodsQuery } from "@/modules/payment-methods/queries/payment-methods.queries"
import { formatCurrency } from "@/utils/currency.utils"
import { getSaoPauloDateString } from "@/utils/date.utils"

import {
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
} from "../../queries/transactions.mutations"
import { useTransactionsQuery } from "../../queries/transactions.queries"
import {
  necessityOptions,
  type TransactionFormValues,
  transactionSchema,
} from "../../schemas/transaction.schema"
import type { Transaction } from "../../types/transaction.types"
import {
  FormContainer,
  FormError,
  TypeOption,
  TypeOptionsRow,
} from "./transactions-form.styles"

type TransactionFormProps = {
  transaction?: Transaction
  onSuccess: () => void
}

export function TransactionForm({
  transaction,
  onSuccess,
}: TransactionFormProps) {
  const isEditing = Boolean(transaction)

  const { data: accounts } = useAccountsQuery()
  const { data: categories } = useCategoriesQuery()
  const { data: paymentMethods } = usePaymentMethodsQuery()
  const { data: transactions } = useTransactionsQuery()

  const createMutation = useCreateTransactionMutation()
  const updateMutation = useUpdateTransactionMutation()
  const mutation = isEditing ? updateMutation : createMutation

  const {
    control,
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      accountId: transaction?.accountId ?? "",
      categoryId: transaction?.categoryId ?? "",
      paymentMethodId: transaction?.paymentMethodId ?? "",
      type: transaction?.type ?? "EXPENSE",
      originalTransactionId: transaction?.originalTransactionId ?? undefined,
      necessity: transaction?.necessity ?? undefined,
      description: transaction?.description ?? "",
      amount: transaction?.amount ?? 0,
      date: transaction?.date?.slice(0, 10) ?? getSaoPauloDateString(),
    },
  })

  const selectedType = watch("type")

  const originalTransactionId = watch("originalTransactionId")
  const isRefund = selectedType === "REFUND"

  const isRecurring = watch("isRecurring")

  const showRecurringOption = !isEditing && !isRefund

  const originalExpenses =
    transactions?.filter((item) => item.type === "EXPENSE") ?? []

  const selectedOriginal = originalExpenses.find(
    (item) => item.id === originalTransactionId,
  )

  const categoryType = selectedType === "INCOME" ? "INCOME" : "EXPENSE"

  const filteredCategories =
    categories?.filter((c) => c.type === categoryType) ?? []

  const isExpense = selectedType === "EXPENSE"

  const typeOptions = [
    ...transactionTypeOptions,
    { value: "REFUND" as const, label: "Estorno" },
  ]

  function onSubmit(values: TransactionFormValues) {
    const payload =
      values.type === "REFUND"
        ? {
            type: values.type,
            originalTransactionId: values.originalTransactionId,
            description: values.description,
            amount: values.amount,
            date: values.date,
          }
        : {
            ...values,
            necessity: values.type === "EXPENSE" ? values.necessity : undefined,
            originalTransactionId: undefined,
            isRecurring: !isEditing ? values.isRecurring : undefined,
            recurringMonths:
              !isEditing && values.isRecurring
                ? values.recurringMonths
                : undefined,
          }

    if (isEditing && transaction) {
      updateMutation.mutate(
        { id: transaction.id, input: payload },
        { onSuccess },
      )
      return
    }

    createMutation.mutate(payload, { onSuccess })
  }

  return (
    <>
      <FormContainer id="transaction-form" onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <TypeOptionsRow>
              {typeOptions.map((option) => (
                <TypeOption
                  key={option.value}
                  type="button"
                  $selected={field.value === option.value}
                  $variant={option.value}
                  onClick={() => field.onChange(option.value)}
                >
                  {option.label}
                </TypeOption>
              ))}
            </TypeOptionsRow>
          )}
        />

        <Input
          label="Descrição"
          placeholder="Ex: Supermercado"
          error={errors.description?.message}
          {...register("description")}
        />

        <CurrencyInput
          label="Valor"
          name="amount"
          control={control}
          error={errors.amount?.message}
        />

        {isRefund ? (
          <>
            <Select
              label="Despesa original"
              name="originalTransactionId"
              control={control}
              placeholder="Selecione uma despesa"
              searchPlaceholder="Buscar despesa..."
              disabled={isEditing}
              options={originalExpenses
                .map((expense) => {
                  const refunded = expense.refunds?.reduce(
                    (sum, refund) => sum + refund.amount,
                    0,
                  )
                  const available = expense.amount - (refunded ?? 0)
                  return { expense, available }
                })
                .filter(
                  ({ available, expense }) =>
                    available > 0 ||
                    (transaction?.type === "REFUND" &&
                      expense.id === transaction.originalTransactionId),
                )
                .map(({ expense, available }) => ({
                  value: expense.id,
                  label: `${expense.description} · ${formatCurrency(available)} disponível`,
                }))}
            />
            {selectedOriginal && (
              <FormError>
                Estorno registrado na conta{" "}
                {selectedOriginal.account?.name ?? "original"} e na categoria{" "}
                {selectedOriginal.category.name}.
              </FormError>
            )}
          </>
        ) : (
          <>
            <Select
              label="Conta"
              name="accountId"
              control={control}
              placeholder="Selecione uma conta"
              searchPlaceholder="Buscar conta..."
              options={
                accounts?.map((account) => ({
                  value: account.id,
                  label: `${account.institution} - ${account.name}`,
                })) ?? []
              }
            />

            <Select
              label="Categoria"
              name="categoryId"
              control={control}
              placeholder="Selecione uma categoria"
              searchPlaceholder="Buscar categoria..."
              options={filteredCategories.map((category) => ({
                value: category.id,
                label: category.name,
              }))}
            />

            <Select
              label="Forma de pagamento"
              name="paymentMethodId"
              control={control}
              placeholder="Selecione uma forma de pagamento"
              searchPlaceholder="Buscar forma de pagamento..."
              options={
                paymentMethods?.map((method) => ({
                  value: method.id,
                  label: method.name,
                })) ?? []
              }
            />
          </>
        )}

        {isExpense && (
          <Controller
            control={control}
            name="necessity"
            render={({ field }) => (
              <TypeOptionsRow>
                {necessityOptions.map((option) => (
                  <TypeOption
                    key={option.value}
                    type="button"
                    $selected={field.value === option.value}
                    $variant={option.value}
                    onClick={() => field.onChange(option.value)}
                  >
                    {option.label}
                  </TypeOption>
                ))}
              </TypeOptionsRow>
            )}
          />
        )}

        {errors.necessity && <FormError>{errors.necessity.message}</FormError>}

        {showRecurringOption && (
          <>
            <Toggle
              name="isRecurring"
              control={control}
              label="Repetir essa transação todo mês?"
            />

            {isRecurring && (
              <Input
                label="Repetir por quantos meses"
                type="number"
                min={1}
                max={60}
                defaultValue={12}
                error={errors.recurringMonths?.message}
                {...register("recurringMonths", { valueAsNumber: true })}
              />
            )}
          </>
        )}

        <DateRangeInput
          label="Data"
          name="date"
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
          form="transaction-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          {isEditing ? "Salvar alterações" : "Criar transação"}
        </Button>
      </DrawerFooter>
    </>
  )
}
