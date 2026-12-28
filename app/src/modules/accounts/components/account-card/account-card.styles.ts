import styled, { css, keyframes } from "styled-components"

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const Card = styled.div<{ $confirming?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: ${({ theme }) => theme.spacing["4"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ $confirming, theme }) =>
    $confirming ? `${theme.colors.danger}0a` : theme.colors.surfaceElevated};
  border: 1px solid
    ${({ $confirming, theme }) =>
      $confirming ? `${theme.colors.danger}44` : theme.colors.border};
  overflow: hidden;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    border-color: ${({ $confirming, theme }) =>
      $confirming ? `${theme.colors.danger}66` : theme.colors.borderHover};
  }
`

export const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
`

export const AccountInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`

export const NameGroup = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`

export const AccountIcon = styled.div<{ $color: string }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ $color }) => `${$color}12`};
  flex-shrink: 0;
`

export const AccountName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const InstitutionText = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const RowActions = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  opacity: 0.6;
  transition: opacity 0.15s ease;

  ${Card}:hover & {
    opacity: 1;
  }
`

export const RowActionButton = styled.button<{ $danger?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: ${({ $danger, theme }) =>
      $danger ? `${theme.colors.danger}14` : theme.colors.surface};
    color: ${({ $danger, theme }) =>
      $danger ? theme.colors.danger : theme.colors.text};
  }
`

export const CardBottom = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const Balance = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
`

export const ProgressSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const ProgressTrack = styled.div`
  flex: 1;
  height: 4px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.border};
  overflow: hidden;
`

export const ProgressFill = styled.div<{ $percent: number; $color: string }>`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  border-radius: 999px;
  background: ${({ $color }) => $color};
  transition: width 0.3s ease;
`

export const ProgressLabel = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`

export const ConfirmOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["4"]};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  animation: ${fadeIn} 0.16s ease forwards;
  z-index: 2;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: ${({ theme }) => `${theme.colors.danger}0a`};
    pointer-events: none;
  }
`

export const ConfirmText = styled.span`
  position: relative;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.danger};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const ConfirmActions = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const ConfirmButton = styled.button<{ $danger?: boolean }>`
  padding: 5px ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  cursor: pointer;
  transition:
    opacity 0.15s ease,
    background 0.15s ease;

  ${({ $danger, theme }) =>
    $danger
      ? css`
          border: none;
          background: ${theme.colors.danger};
          color: #ffffff;

          &:hover:not(:disabled) {
            opacity: 0.9;
          }
        `
      : css`
          border: 1px solid ${theme.colors.border};
          background: ${theme.colors.surfaceElevated};
          color: ${theme.colors.text};

          &:hover {
            background: ${theme.colors.surface};
          }
        `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
