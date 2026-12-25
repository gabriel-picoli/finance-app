"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { isApiError } from "@/api"
import { Button } from "@/components/button"
import { DrawerFooter } from "@/components/drawer"
import { Input } from "@/components/form"

import {
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
} from "../../queries/categories.mutations"
import {
  type CategoryFormValues,
  categorySchema,
  transactionTypeOptions,
} from "../../schemas/category.schema"
import type { Category } from "../../types/category.types"
import {
  FormContainer,
  FormError,
  TypeOption,
  TypeOptionsRow,
} from "./category-form.styles"

type CategoryFormProps = {
  category?: Category
  onSuccess: () => void
}

export function CategoryForm({ category, onSuccess }: CategoryFormProps) {
  const isEditing = Boolean(category)

  const createMutation = useCreateCategoryMutation()
  const updateMutation = useUpdateCategoryMutation()

  const mutation = isEditing ? updateMutation : createMutation

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category?.name ?? "",
      type: category?.type,
    },
  })

  function onSubmit(values: CategoryFormValues) {
    if (isEditing && category) {
      updateMutation.mutate({ id: category.id, input: values }, { onSuccess })
      return
    }

    createMutation.mutate(values, { onSuccess })
  }

  return (
    <>
      <FormContainer id="category-form" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Nome da categoria"
          placeholder="Ex: Alimentação"
          error={errors.name?.message}
          {...register("name")}
        />

        <Controller
          control={control}
          name="type"
          render={({ field }) => (
            <TypeOptionsRow>
              {transactionTypeOptions.map((option) => (
                <TypeOption
                  key={option.value}
                  type="button"
                  $selected={field.value === option.value}
                  $variant={option.value}
                  onClick={() => field.onChange(option.value)}
                >
                  {option.label}
                </TypeOption>
              ))}
            </TypeOptionsRow>
          )}
        />

        {mutation.isError && isApiError(mutation.error) && (
          <FormError>{mutation.error.message}</FormError>
        )}
      </FormContainer>

      <DrawerFooter>
        <Button
          type="submit"
          form="category-form"
          fullWidth
          isLoading={mutation.isPending}
        >
          {isEditing ? "Salvar alterações" : "Criar categoria"}
        </Button>
      </DrawerFooter>
    </>
  )
}
