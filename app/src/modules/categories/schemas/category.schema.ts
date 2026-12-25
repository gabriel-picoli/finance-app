import { z } from "zod"

export const transactionTypeOptions = [
  { value: "INCOME", label: "Entrada" },
  { value: "EXPENSE", label: "Saída" },
] as const

export const categorySchema = z.object({
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
  type: z.enum(["INCOME", "EXPENSE"], {
    message: "Selecione um tipo.",
  }),
})

export type CategoryFormValues = z.infer<typeof categorySchema>
