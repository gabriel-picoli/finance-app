import styled from "styled-components"

export const ToggleRow = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  cursor: pointer;
`

export const ToggleLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.text};
`

export const Switch = styled.button<{ $checked: boolean }>`
  position: relative;
  width: 40px;
  height: 22px;
  border: none;
  border-radius: 999px;
  cursor: pointer;
  background: ${({ $checked, theme }) =>
    $checked ? theme.colors.primary : theme.colors.border};
  transition: background 0.15s ease;
  flex-shrink: 0;
`

export const Knob = styled.span<{ $checked: boolean }>`
  position: absolute;
  top: 2px;
  left: ${({ $checked }) => ($checked ? "20px" : "2px")};
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: #ffffff;
  transition: left 0.15s ease;
`
