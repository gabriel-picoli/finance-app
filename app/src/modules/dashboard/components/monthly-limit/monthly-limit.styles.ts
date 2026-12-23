import styled from "styled-components"

export const LimitContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const ProgressTrack = styled.div`
  width: 100%;
  height: 12px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;
`

export const ProgressFill = styled.div<{ $percent: number; $danger: boolean }>`
  height: 100%;
  width: ${({ $percent }) => Math.min($percent, 100)}%;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $danger, theme }) =>
    $danger ? theme.colors.danger : theme.colors.primary};
  transition: width 0.3s ease;
`

export const LimitFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const SpentText = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`
