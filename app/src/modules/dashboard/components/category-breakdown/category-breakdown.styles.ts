import styled from "styled-components"

export const TotalValue = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.01em;
`

export const StackedBar = styled.div`
  display: flex;
  width: 100%;
  height: 10px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  overflow: hidden;
  gap: ${({ theme }) => theme.spacing["0.5"]};
`

export const BarSegment = styled.div<{ $percent: number; $color: string }>`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  background: ${({ $color }) => $color};
`

export const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const CategoryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
`

export const CategoryLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  min-width: 0;
`

export const CategoryDot = styled.span<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: ${({ theme }) => theme.borderRadius.xs};
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`

export const CategoryName = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const CategoryRight = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  white-space: nowrap;
`

export const CategoryAmount = styled.span`
  color: ${({ theme }) => theme.colors.text};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
`

export const CategoryPercent = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  min-width: 30px;
  text-align: right;
`
