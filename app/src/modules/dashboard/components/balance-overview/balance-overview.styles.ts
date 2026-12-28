import styled from "styled-components"

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${({ theme }) => theme.spacing["6"]};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: minmax(0, 1fr) 220px;
    align-items: stretch;
  }
`

export const ChartSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["4"]};
  min-width: 0;
`

export const BalanceTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing["3"]};
`

export const TotalBalanceValue = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize["3xl"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.02em;
  line-height: 1.1;
`

export const LegendRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["4"]};
  flex-wrap: wrap;
`

export const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["1.5"]};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const LegendDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $color }) => $color};
`

export const ChartWrapper = styled.div`
  width: 100%;
  height: 220px;
`

export const KpiColumn = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding-top: ${({ theme }) => theme.spacing["4"]};
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    padding-top: 0;
    padding-left: ${({ theme }) => theme.spacing["6"]};
    border-top: none;
    border-left: 1px solid ${({ theme }) => theme.colors.border};
  }
`

export const KpiCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["1"]};
`

export const KpiLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const KpiValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.01em;
`

export const KpiChange = styled.span<{ $positive: boolean | null }>`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ $positive, theme }) =>
    $positive === null
      ? theme.colors.textMuted
      : $positive
        ? theme.colors.success
        : theme.colors.danger};
`
