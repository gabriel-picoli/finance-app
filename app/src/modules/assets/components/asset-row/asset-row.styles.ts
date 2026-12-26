import styled, { css } from "styled-components"

export const AssetItem = styled.div`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`

export const Row = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: 10px ${({ theme }) => theme.spacing["3"]};
  overflow: hidden;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }
`

export const RowLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  flex: 1;
  min-width: 0;
  cursor: pointer;
`

export const ExpandButton = styled.span<{ $expanded: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: ${({ theme }) => theme.colors.textMuted};
  flex-shrink: 0;
  transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);

  ${({ $expanded }) =>
    $expanded &&
    css`
      transform: rotate(180deg);
    `}
`

export const AssetInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  min-width: 0;
  flex-wrap: wrap;
`

export const AssetTicker = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`

export const AssetMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
`

export const AssetClassBadge = styled.span`
  padding: 1px 6px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => `${theme.colors.primary}12`};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 10px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  line-height: 1.5;
`

export const RowRight = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["3"]};
  flex-shrink: 0;
`

export const Value = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1px;
`

export const ActionButton = styled.button<{ $danger?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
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

export const DeleteConfirmOverlay = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: 0 ${({ theme }) => theme.spacing["3"]};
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
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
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
  gap: 4px;
  flex-shrink: 0;
`

export const ConfirmButton = styled.button<{ $solid?: boolean }>`
  height: 24px;
  padding: 0 8px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 11px;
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

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

export const PositionsCollapse = styled.div<{ $expanded: boolean }>`
  display: grid;
  grid-template-rows: ${({ $expanded }) => ($expanded ? "1fr" : "0fr")};
  opacity: ${({ $expanded }) => ($expanded ? 1 : 0)};
  transition:
    grid-template-rows 0.32s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.24s ease;
  will-change: grid-template-rows, opacity;
`

export const PositionsInner = styled.div`
  overflow: hidden;
`

export const PositionsList = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface}66;
`

export const PositionRow = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 84px 1fr 1fr 1fr 24px;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: 6px ${({ theme }) => theme.spacing["3"]} 6px 38px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-variant-numeric: tabular-nums;
  overflow: hidden;

  &:last-child {
    border-bottom: none;
  }
`

export const PositionDate = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

export const PositionAmount = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`
