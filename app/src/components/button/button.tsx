import { forwardRef } from "react"
import { StyledButton } from "./button.styles"
import type { ButtonProps } from "./button.types"
import { LoadingDots } from "./loading-dots"

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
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
        {isLoading ? <LoadingDots /> : children}
      </StyledButton>
    )
  },
)

Button.displayName = "Button"
