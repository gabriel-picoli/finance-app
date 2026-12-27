import { z } from "zod"

export const accountTypeOptions = [
  { value: "CHECKING", label: "Conta corrente" },
  { value: "SAVINGS_BOX", label: "Caixinha" },
  { value: "BROKERAGE", label: "Corretora" },
  { value: "CASH", label: "Dinheiro em espécie" },
] as const

export const accountSchema = z.object({
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
  institution: z.string().min(2, "Instituição deve ter ao menos 2 caracteres."),
  type: z.enum(["CHECKING", "SAVINGS_BOX", "BROKERAGE", "CASH"]),
  color: z.string().optional(),
  initialBalance: z
    .number({ message: "Informe um valor válido." })
    .min(0, "O saldo não pode ser negativo.")
    .optional(),
  targetAmount: z
    .number({ message: "Informe um valor válido." })
    .positive("A meta deve ser maior que zero.")
    .optional(),
})

export type AccountFormValues = z.infer<typeof accountSchema>
