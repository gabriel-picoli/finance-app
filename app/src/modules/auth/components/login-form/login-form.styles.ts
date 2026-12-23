import styled from "styled-components"

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 100%;
`

export const FormHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
  margin-bottom: ${({ theme }) => theme.spacing["8"]};
`

export const Title = styled.h1`
  font-size: 2.5rem; 
  font-weight: 800;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.03em;
  line-height: 1.1;
`

export const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const FieldsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["5"]};
`

export const FormError = styled.p`
  margin-top: ${({ theme }) => theme.spacing["4"]};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.danger};
  background: ${({ theme }) => `${theme.colors.danger}0d`};
  border: 1px solid ${({ theme }) => `${theme.colors.danger}33`};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => `${theme.spacing["3"]} ${theme.spacing["4"]}`};
`

export const SubmitButton = styled.button`
  margin-top: ${({ theme }) => theme.spacing["6"]};
  height: 50px;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background: ${({ theme }) => theme.colors.primary};
  color: #ffffff;
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: 700;
  letter-spacing: 0.01em;
  cursor: pointer;
  box-shadow: 0 8px 20px -6px ${({ theme }) => `${theme.colors.primary}80`};
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.primaryHover};
    transform: translateY(-1px);
    box-shadow: 0 12px 24px -8px ${({ theme }) => `${theme.colors.primary}99`};
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    box-shadow: none;
  }
`

export const FooterDivider = styled.div`
  margin: ${({ theme }) => `${theme.spacing["8"]} 0 ${theme.spacing["4"]}`};
  height: 1px;
  background: ${({ theme }) => theme.colors.border};
`

export const FooterText = styled.p`
  text-align: center;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textMuted};
`

export const FooterLink = styled.a`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;

  &:hover {
    text-decoration: underline;
  }
`
