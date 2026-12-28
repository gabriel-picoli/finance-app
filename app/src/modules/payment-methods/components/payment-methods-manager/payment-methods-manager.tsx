"use client"

import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { GroupedList } from "@/components/grouped-list"
import { SettingsManager } from "@/modules/settings/components/settings-manager/settings-manager"
import { useCreateDrawer } from "@/providers/create-drawer"

import { useDeletePaymentMethodMutation } from "../../queries/payment-methods.mutations"
import { usePaymentMethodsQuery } from "../../queries/payment-methods.queries"
import type { PaymentMethod } from "../../types/payment-method.types"
import { PaymentMethodSkeleton } from "../payment-method-skeleton/payment-method-skeleton"
import { PaymentMethodForm } from "../payment-methods-form"
import { Container } from "./payment-methods-manager.styles"

export function PaymentMethodManager() {
  const { data: paymentMethods, isLoading } = usePaymentMethodsQuery()

  const deleteMutation = useDeletePaymentMethodMutation()

  const { open } = useCreateDrawer()

  const items = paymentMethods?.map((p) => ({ ...p, label: p.name })) ?? []

  function handleBackToManager() {
    open("Categorias e formas de pagamento", <SettingsManager />)
  }

  function handleCreate() {
    open(
      "Nova forma de pagamento",
      <PaymentMethodForm onSuccess={handleBackToManager} />,
    )
  }

  function handleEdit(paymentMethod: PaymentMethod) {
    open(
      "Editar forma de pagamento",
      <PaymentMethodForm
        paymentMethod={paymentMethod}
        onSuccess={handleBackToManager}
      />,
    )
  }

  return (
    <>
      {isLoading ? (
        <PaymentMethodSkeleton />
      ) : (
        <Container>
          <GroupedList
            title="Formas de pagamento"
            items={items}
            emptyMessage="Nenhuma forma de pagamento cadastrada."
            confirmDeleteText="Remover esta forma de pagamento?"
            onEdit={handleEdit}
            onDelete={(item) => deleteMutation.mutate(item.id)}
          />
        </Container>
      )}

      <DrawerFooter>
        <Button type="button" onClick={handleCreate} fullWidth>
          Nova forma de pagamento
        </Button>
      </DrawerFooter>
    </>
  )
}
