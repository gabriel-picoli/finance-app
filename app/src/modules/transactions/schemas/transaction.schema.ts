import { z } from "zod"

export const transactionSchema = z.object({
  accountId: z.string().min(1, "Selecione uma conta."),
  categoryId: z.string().min(1, "Selecione uma categoria."),
  type: z.enum(["INCOME", "EXPENSE"], {
    message: "Selecione um tipo.",
  }),
  description: z.string().min(2, "Descrição deve ter ao menos 2 caracteres."),
  amount: z
    .number({ message: "Informe um valor." })
    .positive("O valor deve ser maior que zero."),
  date: z.string().min(1, "Selecione uma data."),
})

export type TransactionFormValues = z.infer<typeof transactionSchema>
