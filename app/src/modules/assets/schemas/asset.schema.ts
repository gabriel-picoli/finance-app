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
})

export type AssetFormValues = z.infer<typeof assetSchema>

export const assetPositionSchema = z.object({
  quantity: z
    .number({ message: "Informe a quantidade." })
    .positive("A quantidade deve ser maior que zero."),
  avgPrice: z
    .number({ message: "Informe o preço." })
    .positive("O preço deve ser maior que zero."),
  date: z.string().optional(),
})

export type AssetPositionFormValues = z.infer<typeof assetPositionSchema>
