import { z } from "zod"

export const assetClassOptions = [
  { value: "STOCK", label: "Ação" },
  { value: "FII", label: "Fundo imobiliário" },
  { value: "FIXED_INCOME", label: "Renda fixa" },
  { value: "FUND", label: "Fundo" },
  { value: "CRYPTO", label: "Criptomoeda" },
] as const

export const assetSchema = z.object({
  ticker: z.string().min(1, "Informe o ticker.").toUpperCase(),
  name: z.string().min(2, "Nome deve ter ao menos 2 caracteres."),
  class: z.enum(["STOCK", "FII", "FIXED_INCOME", "FUND", "CRYPTO"], {
    message: "Selecione uma classe.",
  }),
  segment: z.string().optional(),
  initialQuantity: z.number().positive("Informe a quantidade.").optional(),
  initialAvgPrice: z.number().positive("Informe o preço.").optional(),
  initialDate: z.string().optional(),
  accountId: z.string().optional(),
}).superRefine((values, context) => {
  const hasInitialPosition =
    values.initialQuantity !== undefined || values.initialAvgPrice !== undefined

  if (!hasInitialPosition) return

  if (values.initialQuantity === undefined) {
    context.addIssue({
      code: "custom",
      path: ["initialQuantity"],
      message: "Informe a quantidade.",
    })
  }
  if (values.initialAvgPrice === undefined) {
    context.addIssue({
      code: "custom",
      path: ["initialAvgPrice"],
      message: "Informe o preço.",
    })
  }
  if (!values.accountId) {
    context.addIssue({
      code: "custom",
      path: ["accountId"],
      message: "Selecione uma conta de corretora.",
    })
  }
  if (!values.initialDate) {
    context.addIssue({
      code: "custom",
      path: ["initialDate"],
      message: "Informe a data do aporte.",
    })
  }
})

export type AssetFormValues = z.infer<typeof assetSchema>

export const assetPositionSchema = z.object({
  accountId: z.string().min(1, "Selecione uma conta de corretora."),
  quantity: z
    .number({ message: "Informe a quantidade." })
    .positive("A quantidade deve ser maior que zero."),
  avgPrice: z
    .number({ message: "Informe o preço." })
    .positive("O preço deve ser maior que zero."),
  date: z.string().min(1, "Informe a data."),
})

export type AssetPositionFormValues = z.infer<typeof assetPositionSchema>
