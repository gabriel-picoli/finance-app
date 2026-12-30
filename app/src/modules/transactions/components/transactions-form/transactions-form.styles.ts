import styled, { css, DefaultTheme } from "styled-components"

import type { TransactionType } from "../../types/transaction.types"

type OptionVariant = TransactionType | "ESSENTIAL" | "NON_ESSENTIAL"

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["4"]};
`

export const TypeOptionsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing["2"]};
`

function getVariantColor(variant: OptionVariant, theme: DefaultTheme) {
  switch (variant) {
    case "INCOME":
      return theme.colors.transaction.INCOME.color
    case "EXPENSE":
      return theme.colors.transaction.EXPENSE.color
    case "REFUND":
      return theme.colors.transaction.INCOME.color
    case "ESSENTIAL":
      return theme.colors.chart.palette.amber
    case "NON_ESSENTIAL":
      return theme.colors.chart.palette.slate
  }
}

export const TypeOption = styled.button<{
  $selected: boolean
  $variant: OptionVariant
}>`
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  ${({ $selected, $variant, theme }) => {
    const color = getVariantColor($variant, theme)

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
