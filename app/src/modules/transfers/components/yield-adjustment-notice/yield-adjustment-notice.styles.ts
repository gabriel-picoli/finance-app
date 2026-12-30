import styled from "styled-components"

export const NoticeContainer = styled.div<{ $accepted?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => `${theme.spacing["2"]} ${theme.spacing["3"]}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid
    ${({ $accepted, theme }) =>
      $accepted ? theme.colors.success : theme.colors.primary};
`

export const NoticeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const NoticeInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  min-width: 0;
`

export const NoticeIcon = styled.div<{ $accepted?: boolean }>`
  width: 22px;
  height: 22px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $accepted, theme }) =>
    $accepted ? theme.colors.success : theme.colors.primary};
  background: color-mix(
    in srgb,
    ${({ $accepted, theme }) =>
      $accepted ? theme.colors.success : theme.colors.primary}
      12%,
    ${({ theme }) => theme.colors.transparent}
  );
`

export const NoticeTitleRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["1.5"]};
  min-width: 0;
`

export const NoticeTitle = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`

export const DiffBadge = styled.span<{ $accepted?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-variant-numeric: tabular-nums;
  color: ${({ $accepted, theme }) =>
    $accepted ? theme.colors.success : theme.colors.primary};
  background: color-mix(
    in srgb,
    ${({ $accepted, theme }) =>
      $accepted ? theme.colors.success : theme.colors.primary}
      12%,
    ${({ theme }) => theme.colors.transparent}
  );
`

export const NoticeDescription = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.35;
`

export const NoticeActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing["1.5"]};
`

export const ActionButton = styled.button<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => `${theme.spacing["1"]} ${theme.spacing["2"]}`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1px solid
    ${({ $primary, theme }) =>
      $primary ? theme.colors.primary : theme.colors.border};
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.primary : "transparent"};
  color: ${({ $primary, theme }) =>
    $primary ? "#ffffff" : theme.colors.textMuted};
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  white-space: nowrap;
  cursor: pointer;
  transition:
    background 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.primaryHover : theme.colors.background};
    border-color: ${({ $primary, theme }) =>
      $primary ? theme.colors.primaryHover : theme.colors.borderHover};
    color: ${({ $primary, theme }) =>
      $primary ? "#ffffff" : theme.colors.text};
  }
`