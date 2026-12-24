import styled from "styled-components"

export const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
`

export const TriggerButton = styled.button<{ $isOpen?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  background: transparent;
  padding: 0;
  cursor: pointer;
  text-align: left;
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};

  &:disabled {
    cursor: not-allowed;
  }
`

export const TriggerValue = styled.span<{ $isPlaceholder?: boolean }>`
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  color: ${({ theme, $isPlaceholder }) =>
    $isPlaceholder ? theme.colors.textDisabled : theme.colors.text};
`

export const ChevronSlot = styled.span<{ $isOpen?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textMuted};
  flex-shrink: 0;
  transition: transform 0.15s ease;
  transform: rotate(${({ $isOpen }) => ($isOpen ? "180deg" : "0deg")});
`

export const Dropdown = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
  overflow: hidden;
`

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textDisabled};
  }
`

export const OptionsList = styled.ul`
  list-style: none;
  margin: 0;
  padding: ${({ theme }) => theme.spacing["1"]};
  max-height: 220px;
  overflow-y: auto;
`

export const OptionItem = styled.li<{ $selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;

  background: ${({ theme, $selected }) =>
    $selected
      ? `color-mix(in srgb, ${theme.colors.primary} 12%, transparent)`
      : "transparent"};
  color: ${({ theme, $selected }) =>
    $selected ? theme.colors.primary : theme.colors.text};
  font-weight: ${({ theme, $selected }) =>
    $selected
      ? theme.typography.fontWeight.semibold
      : theme.typography.fontWeight.medium};

  &:hover {
    background: ${({ theme, $selected }) =>
      $selected
        ? `color-mix(in srgb, ${theme.colors.primary} 16%, transparent)`
        : theme.colors.surface};
  }
`

export const OptionLabel = styled.span`
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const EmptyMessage = styled.div`
  padding: ${({ theme }) => theme.spacing["4"]};
  text-align: center;
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.textMuted};
`
