import styled, { css } from "styled-components"

import type { ButtonSize, ButtonVariant } from "./button.types"

const iconSizes: Record<ButtonSize, string> = {
  sm: "15px",
  md: "18px",
  lg: "20px",
}

export const IconSlot = styled.span<{ $size: ButtonSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: ${({ $size }) => iconSizes[$size]};
    height: ${({ $size }) => iconSizes[$size]};
  }
`

const sizeStyles = {
  sm: css`
    height: 36px;
    padding: 0 ${({ theme }) => theme.spacing["3"]};
    font-size: ${({ theme }) => theme.typography.fontSize.xs};
  `,
  md: css`
    height: 44px;
    padding: 0 ${({ theme }) => theme.spacing["4"]};
    font-size: ${({ theme }) => theme.typography.fontSize.md};
  `,
  lg: css`
    height: 52px;
    padding: 0 ${({ theme }) => theme.spacing["6"]};
    font-size: ${({ theme }) => theme.typography.fontSize.lg};
  `,
}

const variantStyles = {
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: #ffffff;
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryHover};
    }
  `,
  secondary: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.primary};
    border: 1px solid ${({ theme }) => theme.colors.border};

    &:hover:not(:disabled) {
      border-color: ${({ theme }) => theme.colors.primary};
      background: ${({ theme }) => `${theme.colors.primary}0d`};
    }
  `,
}

type StyledButtonProps = {
  $variant: ButtonVariant
  $size: ButtonSize
  $fullWidth?: boolean
}

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
  white-space: nowrap;

  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
