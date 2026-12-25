"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input, Select } from "@/components/form"
import { DateRangeInput } from "@/components/form/date-range-input"
import { useAccountsQuery } from "@/modules/accounts/queries/accounts.queries"
import { useCategoriesQuery } from "@/modules/categories/queries/categories.queries"
import { transactionTypeOptions } from "@/modules/categories/schemas/category.schema"
import { usePaymentMethodsQuery } from "@/modules/payment-methods/queries/payment-methods.queries"

import {
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
} from "../../queries/transactions.mutations"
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
      necessity: transaction?.necessity ?? undefined,
      description: transaction?.description ?? "",
      amount: transaction?.amount ?? 0,
      date:
        transaction?.date?.slice(0, 10) ??
        new Date().toISOString().slice(0, 10),
    },
  })

  const selectedType = watch("type")
  const filteredCategories =
    categories?.filter((c) => c.type === selectedType) ?? []
  const isExpense = selectedType === "EXPENSE"

  function onSubmit(values: TransactionFormValues) {
    const payload = {
      ...values,
      necessity: values.type === "EXPENSE" ? values.necessity : undefined,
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
              {transactionTypeOptions.map((option) => (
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
