// credit-cards.schema.ts
import { z } from "zod"

export const creditCardSchema = z.object({
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
  institution: z.string().min(2, "Instituição deve ter ao menos 2 caracteres."),
  lastDigits: z
    .string()
    .length(4, "Informe os 4 últimos dígitos.")
    .regex(/^\d{4}$/, "Deve conter apenas números."),
  color: z.string().optional(),
  limit: z
    .number({ message: "Informe o limite." })
    .positive("O limite deve ser maior que zero."),
  closingDay: z
    .number({ message: "Informe o dia de fechamento." })
    .int()
    .min(1, "Dia inválido.")
    .max(31, "Dia inválido."),
  dueDay: z
    .number({ message: "Informe o dia de vencimento." })
    .int()
    .min(1, "Dia inválido.")
    .max(31, "Dia inválido."),
})

export type CreditCardFormData = z.infer<typeof creditCardSchema>
