import styled from "styled-components"

export const SkeletonRows = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SkeletonTabs = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SkeletonChartWrapper = styled.div`
  display: flex;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing["4"]} 0;
`

export const SkeletonLegend = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SkeletonLegendRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const SkeletonLegendLabel = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SkeletonFilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`
