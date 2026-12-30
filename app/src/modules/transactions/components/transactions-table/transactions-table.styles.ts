import styled from "styled-components"

import { TransactionType } from "@/modules/categories/types/category.types"

export const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
`

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
`

export const TableHead = styled.thead`
  background: ${({ theme }) => theme.colors.surface};
`

export const HeaderCell = styled.th`
  text-align: left;
  padding: ${({ theme }) => theme.spacing["3"]} ${({ theme }) => theme.spacing["4"]};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.03em;
  white-space: nowrap;
`

export const BodyRow = styled.tr`
  position: relative;
  transform: translateZ(0);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  transition: background 0.1s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`

export const BodyCell = styled.td`
  padding: ${({ theme }) => theme.spacing["3"]} ${({ theme }) => theme.spacing["4"]};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`

export const DescriptionWrapper = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const TransferIconBadge = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.transaction.TRANSFER.soft};
  color: ${({ theme }) => theme.colors.transaction.TRANSFER.color};
  flex-shrink: 0;
`

export const MutedText = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`

export const TableCell = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

export const AmountCell = styled.span<{
  $type: TransactionType | "REFUND" | "TRANSFER"
}>`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ $type, theme }) => {
    if ($type === "INCOME") return theme.colors.transaction.INCOME.color
    if ($type === "TRANSFER") return theme.colors.transaction.TRANSFER.color
    return theme.colors.transaction.EXPENSE.color
  }};
`

export const TransferBadge = styled.span`
  display: inline-flex;
  padding: 2px 6px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => `${theme.colors.info}12`};
  color: ${({ theme }) => theme.colors.info};
  font-size: 10px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  text-transform: uppercase;
  margin-right: 4px;
`

export const RowActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing["1"]};
`

export const RowActionButton = styled.button<{ $danger?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    color: ${({ $danger, theme }) =>
      $danger ? theme.colors.danger : theme.colors.text};
    background: ${({ $danger, theme }) =>
      $danger ? `${theme.colors.danger}14` : theme.colors.surfaceElevated};
  }
`
export const DeleteConfirmOverlay = styled.div<{
  $visible: boolean
  $centered?: boolean
}>`
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: ${({ $centered }) =>
    $centered ? "center" : "space-between"};
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: 0 ${({ theme }) => theme.spacing["4"]};
  background: ${({ theme }) => theme.colors.danger};
  color: #ffffff;
  overflow: hidden;

  clip-path: inset(0 0 0 ${({ $visible }) => ($visible ? "0%" : "100%")});
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition:
    clip-path 0.38s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.28s ease;
  will-change: clip-path, opacity;
  pointer-events: ${({ $visible }) => ($visible ? "auto" : "none")};
`

export const ConfirmText = styled.span<{ $visible?: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: translateX(${({ $visible }) => ($visible ? "0" : "8px")});
  transition:
    opacity 0.25s ease 0.1s,
    transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
`

export const ConfirmActions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  flex-shrink: 0;
`

export const ConfirmButton = styled.button<{ $solid?: boolean }>`
  height: 28px;
  padding: 0 ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  cursor: pointer;
  transition: opacity 0.15s ease;

  border: 1px solid
    ${({ $solid }) => ($solid ? "#ffffff" : "rgba(255, 255, 255, 0.45)")};
  background: ${({ $solid }) => ($solid ? "#ffffff" : "transparent")};
  color: ${({ $solid, theme }) => ($solid ? theme.colors.danger : "#ffffff")};

  &:hover {
    opacity: 0.9;
  }
`
