import { z } from "zod"

export const paymentMethodSchema = z.object({
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
})

export type PaymentMethodFormValues = z.infer<typeof paymentMethodSchema>
