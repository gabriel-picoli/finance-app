import styled, { css } from "styled-components"

export const PopoverWrapper = styled.div`
  position: relative;
  width: 100%;
`

export const CalendarPopover = styled.div`
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 30;
  padding: ${({ theme }) => theme.spacing["4"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.14);
`

export const CalendarWrapper = styled.div`
  width: 260px;
`

export const CalendarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme }) => theme.spacing["3"]};
`

export const CalendarNavButton = styled.button`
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

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};
  }
`

export const CalendarTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  text-transform: capitalize;
`

export const WeekdaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: ${({ theme }) => theme.spacing["1"]};
`

export const WeekdayLabel = styled.span`
  text-align: center;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textDisabled};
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
  aspect-ratio: 1;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  transition: background 0.1s ease, color 0.1s ease;

  ${({ $outsideMonth, theme }) =>
    $outsideMonth &&
    css`
      color: ${theme.colors.textDisabled};
    `}

  ${({ $inRange, theme }) =>
    $inRange &&
    css`
      background: ${`${theme.colors.primary}14`};
      border-radius: 0;
    `}

  &:hover {
    background: ${({ theme }) => `${theme.colors.primary}1a`};
  }

  ${({ $isEdge, theme }) =>
    $isEdge &&
    css`
      background: ${theme.colors.primary};
      color: #ffffff;
      border-radius: ${theme.borderRadius.sm};

      &:hover {
        background: ${theme.colors.primary};
      }
    `}
`
