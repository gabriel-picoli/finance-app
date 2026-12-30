import { z } from "zod"

export const transferSchema = z
  .object({
    fromAccountId: z.string().min(1, "Selecione a conta de origem."),
    toAccountId: z.string().min(1, "Selecione a conta de destino."),
    amount: z
      .number({ message: "Informe um valor." })
      .positive("O valor deve ser maior que zero."),
    description: z.string().optional(),
    date: z.string().min(1, "Selecione uma data."),
  })
  .refine((data) => data.fromAccountId !== data.toAccountId, {
    message: "A conta de origem e destino não podem ser a mesma.",
    path: ["toAccountId"],
  })

export type TransferFormValues = z.infer<typeof transferSchema>
