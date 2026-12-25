"use client"

import { Tabs } from "@/components/tabs"
import { CategoryManager } from "@/modules/categories/components/category-manager"
import { PaymentMethodManager } from "@/modules/payment-methods/components/payment-methods-manager/payment-methods-manager"

export function SettingsManager() {
  return (
    <Tabs
      tabs={[
        {
          id: "categories",
          label: "Categorias",
          content: <CategoryManager />,
        },
        {
          id: "payment-methods",
          label: "Formas de pagamento",
          content: <PaymentMethodManager />,
        },
      ]}
    />
  )
}
