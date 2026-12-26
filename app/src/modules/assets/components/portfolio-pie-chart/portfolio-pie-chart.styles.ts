import styled from "styled-components"

export const ChartWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 210px;
`

export const CenterLabel = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
`

export const CenterValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
`

export const CenterCaption = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`

export const Legend = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
  margin-top: ${({ theme }) => theme.spacing["4"]};
  padding-top: ${({ theme }) => theme.spacing["3"]};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

export const LegendDot = styled.span<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`

export const LegendLabel = styled.span`
  flex: 1;
  color: ${({ theme }) => theme.colors.textMuted};
`

export const LegendValue = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  font-variant-numeric: tabular-nums;
`
