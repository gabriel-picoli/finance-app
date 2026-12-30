import { forwardRef } from "react"

import { LoadingDots } from "../loading-dots"
import { IconSlot, StyledButton } from "./button.styles"
import type { ButtonProps } from "./button.types"

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...rest
    },
    ref,
  ) => {
    return (
      <StyledButton
        ref={ref}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        {...rest}
      >
        {isLoading ? (
          <LoadingDots />
        ) : (
          <>
            {leftIcon && <IconSlot $size={size}>{leftIcon}</IconSlot>}

            {children}

            {rightIcon && <IconSlot $size={size}>{rightIcon}</IconSlot>}
          </>
        )}
      </StyledButton>
    )
  },
)

Button.displayName = "Button"
