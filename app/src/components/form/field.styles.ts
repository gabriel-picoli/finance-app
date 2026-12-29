import styled, { css } from "styled-components"

import type { FieldSize } from "./field.types"

export const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["1"]};
  width: 100%;
`

export const Label = styled.label`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text};
`

export const HelperText = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const ErrorText = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.danger};
`

type InputShellProps = {
  $hasError?: boolean
  $disabled?: boolean
  $size?: FieldSize
}

export const IconSlot = styled.span<{ $size?: FieldSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textMuted};
  flex-shrink: 0;
  transition: color 0.15s ease;

  svg {
    width: ${({ $size }) => ($size === "sm" ? "16px" : "18px")};
    height: ${({ $size }) => ($size === "sm" ? "16px" : "18px")};
  }
`

const sizeStyles = {
  sm: css`
    height: 36px;
    padding: 0 ${({ theme }) => theme.spacing["2"] ?? "10px"};
    gap: ${({ theme }) => theme.spacing["2"] ?? "6px"};
  `,
  md: css`
    height: 44px;
    padding: 0 ${({ theme }) => theme.spacing["3"]};
    gap: ${({ theme }) => theme.spacing["2"]};
  `,
}

export const InputShell = styled.div<InputShellProps>`
  display: flex;
  align-items: center;
  width: 100%;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  ${({ $size = "md" }) => sizeStyles[$size]}

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 3px ${({ theme }) => `${theme.colors.primary}1a`};

    ${IconSlot} {
      color: ${({ theme }) => theme.colors.primary};
    }
  }

  ${({ $hasError, theme }) =>
    $hasError &&
    css`
      border-color: ${theme.colors.danger};

      ${IconSlot} {
        color: ${theme.colors.danger};
      }

      &:focus-within {
        border-color: ${theme.colors.danger};
        box-shadow: 0 0 0 3px ${`${theme.colors.danger}1a`};

        ${IconSlot} {
          color: ${theme.colors.danger};
        }
      }
    `}

  ${({ $disabled, theme }) =>
    $disabled &&
    css`
      opacity: 0.6;
      background: ${theme.colors.surface};
      cursor: not-allowed;
    `}

    ${({ $size }) =>
      $size === "sm" &&
      css`
      height: 40px;
      min-height: 32px;
      padding-left: 10px;
      padding-right: 10px;
      font-size: ${({ theme }) => theme.typography.fontSize.xs};
    `}
`

export const BareInput = styled.input<{ $size?: FieldSize }>`
  flex: 1;
  height: 100%;
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme, $size }) =>
    $size === "sm"
      ? theme.typography.fontSize.sm
      : theme.typography.fontSize.md};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textDisabled};
  }

  &:disabled {
    cursor: not-allowed;
  }
`
