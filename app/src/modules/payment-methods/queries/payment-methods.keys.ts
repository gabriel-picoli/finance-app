export const paymentMethodsKeys = {
  all: ["payment-methods"] as const,
  lists: () => [...paymentMethodsKeys.all, "list"] as const,
}
