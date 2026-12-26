import styled, { css, keyframes } from "styled-components"

const popoverIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(4px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`

export const PopoverWrapper = styled.div`
  position: relative;
  width: 100%;
`

export const CalendarPopover = styled.div<{ $openUp?: boolean }>`
  position: absolute;
  left: 0;
  z-index: 30;
  padding: 12px;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.1);
  animation: ${popoverIn} 0.16s cubic-bezier(0.16, 1, 0.3, 1);

  ${({ $openUp }) =>
    $openUp
      ? css`
          bottom: calc(100% + 6px);
          transform-origin: bottom left;
        `
      : css`
          top: calc(100% + 6px);
          transform-origin: top left;
        `}
`

export const CalendarWrapper = styled.div`
  width: 224px;
`

export const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
`

export const CalendarNavButton = styled.button`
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
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
  }
`

export const CalendarTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  text-transform: capitalize;
  letter-spacing: 0.01em;
`

export const WeekdaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 4px;
`

export const WeekdayLabel = styled.span`
  text-align: center;
  font-size: 10px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textDisabled};
  padding: 2px 0;
`

export const CalendarBody = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
`

export const DayCell = styled.button<{
  $outsideMonth: boolean
  $inRange: boolean
  $isEdge: boolean
}>`
  width: 100%;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;

  ${({ $outsideMonth, theme }) =>
    $outsideMonth &&
    css`
      color: ${theme.colors.textDisabled};
      opacity: 0.55;
    `}

  ${({ $inRange, theme }) =>
    $inRange &&
    css`
      background: ${`${theme.colors.primary}12`};
      border-radius: 2px;
    `}

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
  }

  ${({ $isEdge, theme }) =>
    $isEdge &&
    css`
      background: ${theme.colors.primary};
      color: #ffffff;
      font-weight: ${theme.typography.fontWeight.semibold};
      border-radius: ${theme.borderRadius.sm};
      opacity: 1;

      &:hover {
        background: ${theme.colors.primaryHover};
      }
    `}
`
