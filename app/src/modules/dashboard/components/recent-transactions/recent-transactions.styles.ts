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
    if ($type === "income") {
      return `
        color: ${theme.colors.success};
        background: color-mix(in srgb, ${theme.colors.success} 12%, ${theme.colors.transparent});
      `
    }
    if ($type === "investment") {
      return `
        color: ${theme.colors.primary};
        background: color-mix(in srgb, ${theme.colors.primary} 12%, ${theme.colors.transparent});
      `
    }
    return `
      color: ${theme.colors.danger};
      background: color-mix(in srgb, ${theme.colors.danger} 12%, ${theme.colors.transparent});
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
    if ($type === "income") return theme.colors.success
    if ($type === "investment") return theme.colors.primary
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
