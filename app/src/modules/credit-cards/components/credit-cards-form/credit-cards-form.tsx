"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { CurrencyInput, Input } from "@/components/form"

import {
  useCreateCreditCardMutation,
  useUpdateCreditCardMutation,
} from "../../queries/credit-cards.mutations"
import {
  type CreditCardFormData,
  creditCardSchema,
} from "../../schemas/credit-cards.schema"
import type { CreditCard } from "../../types/credit-card.types"
import {
  ColorSwatch,
  ColorSwatchGrid,
  FieldGroup,
  FieldGroupLabel,
  FormContainer,
  FormError,
  Row,
} from "./credit-cards-form.styles"

const PRESET_COLORS = [
  "#820AD1", // Nubank
  "#FF7A00", // Inter / Itaú
  "#111111", // Black
  "#0047BB", // Bradesco / Caixa
  "#1A7F37", // Verde
  "#CC092F", // Santander / Vermelho
]

interface CreditCardsFormProps {
  creditCard?: CreditCard
  onSuccess: () => void
}

export function CreditCardsForm({
  creditCard,
  onSuccess,
}: CreditCardsFormProps) {
  const {
    control,
    register,
    setValue,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<CreditCardFormData>({
    resolver: zodResolver(creditCardSchema),
    defaultValues: {
      name: creditCard?.name ?? "",
      institution: creditCard?.institution ?? "",
      lastDigits: creditCard?.lastDigits ?? "",
      color: creditCard?.color ?? PRESET_COLORS[0],
      limit: creditCard ? Number(creditCard.limit) : undefined,
      closingDay: creditCard?.closingDay ?? 1,
      dueDay: creditCard?.dueDay ?? 10,
    },
  })

  const isEditing = Boolean(creditCard)

  const createMutation = useCreateCreditCardMutation()
  const updateMutation = useUpdateCreditCardMutation()

  const mutation = isEditing ? updateMutation : createMutation

  const selectedColor = watch("color")

  function onSubmit(data: CreditCardFormData) {
    if (isEditing && creditCard) {
      updateMutation.mutate({ id: creditCard.id, payload: data }, { onSuccess })

      return
    }

    createMutation.mutate(data, { onSuccess })
  }

  return (
    <>
      <FormContainer id="credit-card-form" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nome do cartão"
          placeholder="Ex: Nubank Ultravioleta"
          error={errors.name?.message}
          {...register("name")}
        />

        <Row>
          <Input
            label="Instituição"
            placeholder="Ex: Nubank"
            error={errors.institution?.message}
            {...register("institution")}
          />

          <Input
            label="Últimos 4 dígitos"
            placeholder="4821"
            maxLength={4}
            inputMode="numeric"
            error={errors.lastDigits?.message}
            {...register("lastDigits")}
          />
        </Row>

        <CurrencyInput
          label="Limite total"
          name="limit"
          control={control}
          error={errors.limit?.message}
        />

        <Row>
          <Input
            label="Dia de fechamento"
            type="number"
            min={1}
            max={31}
            error={errors.closingDay?.message}
            {...register("closingDay", { valueAsNumber: true })}
          />

          <Input
            label="Dia de vencimento"
            type="number"
            min={1}
            max={31}
            error={errors.dueDay?.message}
            {...register("dueDay", { valueAsNumber: true })}
          />
        </Row>

        <FieldGroup>
          <FieldGroupLabel>Cor do cartão</FieldGroupLabel>

          <ColorSwatchGrid>
            {PRESET_COLORS.map((color) => (
              <ColorSwatch
                key={color}
                type="button"
                $color={color}
                $selected={selectedColor === color}
                onClick={() => setValue("color", color)}
                aria-label={`Selecionar cor ${color}`}
              />
            ))}
          </ColorSwatchGrid>
        </FieldGroup>

        {mutation.isError && isApiError(mutation.error) && (
          <FormError>{mutation.error.message}</FormError>
        )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="credit-card-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          {isEditing ? "Salvar alterações" : "Criar cartão"}
        </Button>
      </DrawerFooter>
    </>
  )
}
