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

export const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
`

export const CreditCardVisual = styled.div<{
  $color: string
  $confirming?: boolean
}>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["4"]};
  padding: ${({ theme }) => theme.spacing["4"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  min-height: 172px;
  color: #ffffff;
  border: 1px solid
    ${({ $confirming, theme }) =>
      $confirming ? `${theme.colors.danger}44` : "transparent"};
  background: linear-gradient(
    145deg,
    ${({ $color }) => $color} 0%,
    color-mix(in srgb, ${({ $color }) => $color} 78%, #09090b) 100%
  );
  overflow: hidden;
  transition:
    transform 0.18s ease,
    border-color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: -40px;
    right: -40px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    pointer-events: none;
  }
`

export const CardTopRow = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const CardIdentity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

export const CardName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const CardInstitution = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  opacity: 0.72;
`

export const CardLastDigits = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
  opacity: 0.85;
  white-space: nowrap;
`

export const InvoiceSection = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const InvoiceLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  opacity: 0.72;
`

export const InvoiceValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  line-height: 1.15;
`

export const LimitSection = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const LimitTrack = styled.div`
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.24);
  overflow: hidden;
`

export const LimitFill = styled.div<{ $percent: number }>`
  height: 100%;
  width: ${({ $percent }) => `${Math.min(Math.max($percent, 0), 100)}%`};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.95);
  transition: width 0.25s ease;
`

export const LimitFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-variant-numeric: tabular-nums;
  opacity: 0.82;
`

export const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding-top: ${({ theme }) => theme.spacing["2"]};
`

export const DatesMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  color: ${({ theme }) => theme.colors.textMuted};
  font-variant-numeric: tabular-nums;

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  }
`

export const RowActions = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
  flex-shrink: 0;
  opacity: 0.6;
  transition: opacity 0.15s ease;

  ${CardWrapper}:hover & {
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

  &:hover:not(:disabled) {
    background: ${({ $danger, theme }) =>
      $danger ? `${theme.colors.danger}14` : theme.colors.surface};
    color: ${({ $danger, theme }) =>
      $danger ? theme.colors.danger : theme.colors.text};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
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