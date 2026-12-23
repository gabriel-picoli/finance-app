import styled from "styled-components"

export const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["6"]};
  padding: ${({ theme }) => theme.spacing["5"]} ${({ theme }) => theme.spacing["8"]}
    ${({ theme }) => theme.spacing["3"]};
  background: transparent;
`

export const SearchWrapper = styled.div`
  width: 100%;
  max-width: 360px;
`

export const ActionsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["3"]};
  flex-shrink: 0;
`

export const UtilityGroup = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const Divider = styled.div`
  width: 1px;
  height: 24px;
  background: ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`

export const IconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  flex-shrink: 0;
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
    color: ${({ theme }) => theme.colors.text};
  }
`

export const UserMenuWrapper = styled.div`
  position: relative;
  flex-shrink: 0;
`

export const UserCard = styled.button<{ $open?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  height: 40px;
  padding: 0 ${({ theme }) => theme.spacing["3"]} 0 ${({ theme }) => theme.spacing["2"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid
    ${({ theme, $open }) => ($open ? theme.colors.borderHover : theme.colors.border)};
  cursor: pointer;
  flex-shrink: 0;
  text-align: left;
  transition: border-color 0.15s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }
`

export const Avatar = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.primary};
  background: color-mix(in srgb, ${({ theme }) => theme.colors.primary} 12%, transparent);
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  line-height: 1;
  padding-right: ${({ theme }) => theme.spacing["1"]};
`

export const UserName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`

export const UserEmail = styled.span`
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
`

export const ChevronIcon = styled.span<{ $open?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: transform 0.15s ease;
  transform: rotate(${({ $open }) => ($open ? "180deg" : "0deg")});
`

export const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  min-width: 200px;
  padding: ${({ theme }) => theme.spacing["1"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  z-index: 30;

  &::before {
    content: "";
    position: absolute;
    top: -6px;
    right: 18px;
    width: 10px;
    height: 10px;
    background: ${({ theme }) => theme.colors.surfaceElevated};
    border-top: 1px solid ${({ theme }) => theme.colors.border};
    border-left: 1px solid ${({ theme }) => theme.colors.border};
    transform: rotate(45deg);
  }
`

export const DropdownItem = styled.button<{ $danger?: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  width: 100%;
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: transparent;
  color: ${({ theme, $danger }) =>
    $danger ? theme.colors.danger : theme.colors.text};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: ${({ theme, $danger }) =>
      $danger
        ? `color-mix(in srgb, ${theme.colors.danger} 8%, transparent)`
        : theme.colors.surface};
  }
`

export const DropdownHeader = styled.div`
display: flex;
flex-direction: column;
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: ${({ theme }) => theme.spacing["1"]};
`

export const DropdownDivider = styled.div`
  height: 1px;
  background: ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing["1"]} 0;
`
