import { z } from "zod"

export const necessityOptions = [
  { value: "ESSENTIAL", label: "Essencial" },
  { value: "NON_ESSENTIAL", label: "Não essencial" },
] as const

export const transactionSchema = z
  .object({
    accountId: z.string().min(1, "Selecione uma conta."),
    categoryId: z.string().min(1, "Selecione uma categoria."),
    paymentMethodId: z.string().min(1, "Selecione uma forma de pagamento."),
    type: z.enum(["INCOME", "EXPENSE"], {
      message: "Selecione um tipo.",
    }),
    necessity: z.enum(["ESSENTIAL", "NON_ESSENTIAL"]).optional(),
    description: z.string().min(2, "Descrição deve ter ao menos 2 caracteres."),
    amount: z
      .number({ message: "Informe um valor." })
      .positive("O valor deve ser maior que zero."),
    date: z.string().min(1, "Selecione uma data."),
  })
  .refine((data) => data.type !== "EXPENSE" || Boolean(data.necessity), {
    message: "Selecione se o gasto é essencial ou não.",
    path: ["necessity"],
  })

export type TransactionFormValues = z.infer<typeof transactionSchema>
