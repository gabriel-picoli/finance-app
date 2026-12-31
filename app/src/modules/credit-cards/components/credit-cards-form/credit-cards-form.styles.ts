import styled, { css } from "styled-components"

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["4"]};
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing["3"]};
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
  transition:
    transform 0.1s ease,
    border-color 0.15s ease;

  &:hover {
    transform: scale(1.08);
  }

  ${({ $selected, theme }) =>
    $selected &&
    css`
      border-color: ${theme.colors.text};
    `}
`

export const FormError = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.danger};
  background: ${({ theme }) => `${theme.colors.danger}0d`};
  border: 1px solid ${({ theme }) => `${theme.colors.danger}33`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => theme.spacing["3"]};
`
