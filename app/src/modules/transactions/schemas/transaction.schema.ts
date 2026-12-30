import { z } from "zod"

export const necessityOptions = [
  { value: "ESSENTIAL", label: "Essencial" },
  { value: "NON_ESSENTIAL", label: "Não essencial" },
] as const

export const transactionSchema = z
  .object({
    accountId: z.string().optional(),
    categoryId: z.string().optional(),
    paymentMethodId: z.string().optional(),
    type: z.enum(["INCOME", "EXPENSE", "REFUND"], {
      message: "Selecione um tipo.",
    }),
    originalTransactionId: z.string().optional(),
    necessity: z.enum(["ESSENTIAL", "NON_ESSENTIAL"]).optional(),
    description: z.string().min(2, "Descrição deve ter ao menos 2 caracteres."),
    amount: z
      .number({ message: "Informe um valor." })
      .positive("O valor deve ser maior que zero."),
    date: z.string().min(1, "Selecione uma data."),
  })
  .refine(
    (data) => data.type !== "REFUND" || Boolean(data.originalTransactionId),
    {
      message: "Selecione a despesa original do estorno.",
      path: ["originalTransactionId"],
    },
  )
  .refine(
    (data) =>
      data.type === "REFUND" ||
      Boolean(data.accountId && data.categoryId && data.paymentMethodId),
    {
      message: "Informe conta, categoria e forma de pagamento.",
      path: ["accountId"],
    },
  )
  .refine((data) => data.type !== "EXPENSE" || Boolean(data.necessity), {
    message: "Selecione se o gasto é essencial ou não.",
    path: ["necessity"],
  })

export type TransactionFormValues = z.infer<typeof transactionSchema>
