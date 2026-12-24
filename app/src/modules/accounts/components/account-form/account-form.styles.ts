import styled, { css } from "styled-components"

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["5"]};
`

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const FieldGroupLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text};
`

export const TypeSelectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const TypeOptionButton = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
  text-align: left;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }

  ${({ $selected, theme }) =>
    $selected &&
    css`
      border-color: ${theme.colors.primary};
      background: ${`${theme.colors.primary}0d`};
    `}
`

export const TypeOptionIcon = styled.span<{ $selected: boolean }>`
  display: inline-flex;
  color: ${({ $selected, theme }) =>
    $selected ? theme.colors.primary : theme.colors.textMuted};
`

export const TypeOptionLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.text};
`

export const ColorSwatchGrid = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing["2"]};
  flex-wrap: wrap;
`

export const ColorSwatch = styled.button<{
  $color: string
  $selected: boolean
}>`
  width: 32px;
  height: 32px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ $color }) => $color};
  cursor: pointer;
  border: 2px solid transparent;
  transition: transform 0.1s ease, border-color 0.15s ease;

  &:hover {
    transform: scale(1.08);
  }

  ${({ $selected, theme }) =>
    $selected &&
    css`
      border-color: ${theme.colors.text};
    `}
`

export const FormFooter = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding-top: ${({ theme }) => theme.spacing["3"]};
`

export const FormError = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.danger};
  background: ${({ theme }) => `${theme.colors.danger}0d`};
  border: 1px solid ${({ theme }) => `${theme.colors.danger}33`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => theme.spacing["3"]};
`

export const ErrorText = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme }) => theme.colors.danger};
`
