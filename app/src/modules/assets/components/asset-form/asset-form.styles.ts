import styled from "styled-components"

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["4"]};
`

export const FormError = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.danger};
  background: ${({ theme }) => `${theme.colors.danger}0d`};
  border: 1px solid ${({ theme }) => `${theme.colors.danger}33`};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: ${({ theme }) => theme.spacing["3"]};
`

export const SectionDivider = styled.div`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  padding-top: ${({ theme }) => theme.spacing["4"]};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`
