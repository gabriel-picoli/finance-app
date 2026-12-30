import styled from "styled-components"

export const FilterWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const SegmentedControl = styled.div`
  display: inline-flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacing["1"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  gap: ${({ theme }) => theme.spacing["1"]};
`

export const SegmentButton = styled.button<{ $active: boolean }>`
  border: none;
  cursor: pointer;
  padding: ${({ theme }) => `${theme.spacing["1.5"]} ${theme.spacing["3"]}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ $active, theme }) =>
    $active
      ? theme.typography.fontWeight.semibold
      : theme.typography.fontWeight.medium};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.textMuted};
  background-color: transparent;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    color: ${({ $active, theme }) =>
      $active ? theme.colors.primaryHover : theme.colors.text};
  }
`

export const RangeField = styled.div`
  width: 100%;

  @media (min-width: ${({ theme }) => theme.breakpoints.sm}) {
    width: 260px;
  }
`
