import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form"

import {
  BareInput,
  ErrorText,
  FieldContainer,
  HelperText,
  IconSlot,
  InputShell,
  Label,
} from "../field.styles"
import type { BaseFieldProps } from "../field.types"
import {
  formatNumberToCurrencyDisplay,
  parseCurrencyToNumber,
} from "./currency-input.utils"

type CurrencyInputProps<TFieldValues extends FieldValues> = BaseFieldProps & {
  name: Path<TFieldValues>
  control: Control<TFieldValues>
  disabled?: boolean
  placeholder?: string
}

export function CurrencyInput<TFieldValues extends FieldValues>({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  name,
  control,
  disabled,
  placeholder,
}: CurrencyInputProps<TFieldValues>) {
  return (
    <FieldContainer>
      {label && <Label htmlFor={name}>{label}</Label>}

      <Controller
        control={control}
        name={name}
        render={({ field }) => {
          const displayValue = field.value
            ? formatNumberToCurrencyDisplay(Number(field.value))
            : ""

          return (
            <InputShell $hasError={Boolean(error)} $disabled={disabled}>
              {leftIcon && <IconSlot>{leftIcon}</IconSlot>}

              <BareInput
                id={name}
                name={field.name}
                type="text"
                inputMode="numeric"
                disabled={disabled}
                placeholder={placeholder ?? "R$ 0,00"}
                value={displayValue}
                onChange={(event) => {
                  const numericValue = parseCurrencyToNumber(event.target.value)
                  field.onChange(numericValue)
                }}
                onBlur={field.onBlur}
                aria-invalid={Boolean(error)}
              />

              {rightIcon && <IconSlot>{rightIcon}</IconSlot>}
            </InputShell>
          )
        }}
      />

      {error ? (
        <ErrorText>{error}</ErrorText>
      ) : (
        helperText && <HelperText>{helperText}</HelperText>
      )}
    </FieldContainer>
  )
}
