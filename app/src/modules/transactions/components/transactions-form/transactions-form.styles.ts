import styled, { css } from "styled-components"

import type { TransactionType } from "../../types/transaction.types"

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["4"]};
`

export const TypeOptionsRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const TypeOption = styled.button<{
  $selected: boolean
  $variant: TransactionType
}>`
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  ${({ $selected, $variant, theme }) => {
    const color =
      $variant === "INCOME"
        ? theme.colors.transaction.INCOME.color
        : theme.colors.transaction.EXPENSE.color

    return (
      $selected &&
      css`
        border-color: ${color};
        background: ${`${color}12`};
        color: ${color};
      `
    )
  }}
`

export const FormError = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.danger};
`
