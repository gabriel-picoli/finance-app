import styled from "styled-components"

export const SkeletonTableCard = styled.div`
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  overflow: hidden;
`

export const SkeletonGridRow = styled.div`
  display: grid;
  grid-template-columns: 80px minmax(160px, 1.5fr) 120px 120px 120px 100px 64px;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["4"]};
  padding: ${({ theme }) => theme.spacing["3"]} ${({ theme }) => theme.spacing["4"]};
`

export const SkeletonHeaderRow = styled(SkeletonGridRow)`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
`

export const SkeletonBody = styled.div`
  display: flex;
  flex-direction: column;
`

export const SkeletonBodyRow = styled(SkeletonGridRow)`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }
`

export const SkeletonActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SkeletonRightAlign = styled.div`
  display: flex;
  justify-content: flex-end;
`
