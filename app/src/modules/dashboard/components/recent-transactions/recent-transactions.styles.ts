import styled from "styled-components"

import type { TransactionType } from "../../types/dashboard.types"

export const TransactionsList = styled.div`
  display: flex;
  flex-direction: column;
`

export const TransactionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: ${({ theme }) => theme.spacing["3"]} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`

export const TransactionLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["3"]};
  min-width: 0;
`

export const TypeIcon = styled.div<{ $type: TransactionType }>`
  width: 34px;
  height: 34px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  ${({ $type, theme }) => {
    if ($type === "INCOME") {
      return `
        color: ${theme.colors.transaction.INCOME.color};
        background: color-mix(in srgb, ${theme.colors.transaction.INCOME.color} 12%, ${theme.colors.transparent});
      `
    }
    if ($type === "INVESTMENT") {
      return `
        color: ${theme.colors.transaction.INVESTMENT.color};
        background: color-mix(in srgb, ${theme.colors.transaction.INVESTMENT.color} 12%, ${theme.colors.transparent});
      `
    }
    return `
      color: ${theme.colors.transaction.EXPENSE.color};
      background: color-mix(in srgb, ${theme.colors.transaction.EXPENSE.color} 12%, ${theme.colors.transparent});
    `
  }}
`

export const TransactionMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["0.5"]};
  min-width: 0;
`

export const TransactionTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const TransactionDetails = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const TransactionAmount = styled.span<{ $type: TransactionType }>`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  white-space: nowrap;
  color: ${({ $type, theme }) => {
    if ($type === "INCOME") return theme.colors.transaction.INCOME.color

    if ($type === "EXPENSE") return theme.colors.transaction.EXPENSE.color

    if ($type === "INVESTMENT") return theme.colors.transaction.INVESTMENT.color
    return theme.colors.text
  }};
`

export const ViewAllButton = styled.button`
  border: none;
  background: ${({ theme }) => theme.colors.transparent};
  padding: 0;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`
