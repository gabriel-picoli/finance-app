import { forwardRef, type InputHTMLAttributes } from "react"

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

type InputProps = BaseFieldProps & InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fieldSize = "md",
      id,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const inputId = id ?? rest.name

    return (
      <FieldContainer>
        {label && <Label htmlFor={inputId}>{label}</Label>}

        <InputShell
          $hasError={Boolean(error)}
          $disabled={disabled}
          $size={fieldSize}
        >
          {leftIcon && <IconSlot $size={fieldSize}>{leftIcon}</IconSlot>}

          <BareInput
            id={inputId}
            ref={ref}
            disabled={disabled}
            $size={fieldSize}
            aria-invalid={Boolean(error)}
            {...rest}
          />

          {rightIcon && <IconSlot $size={fieldSize}>{rightIcon}</IconSlot>}
        </InputShell>

        {error ? (
          <ErrorText>{error}</ErrorText>
        ) : (
          helperText && <HelperText>{helperText}</HelperText>
        )}
      </FieldContainer>
    )
  },
)
