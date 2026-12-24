import styled from "styled-components"

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing["4"]};
  padding: ${({ theme }) => theme.spacing["12"]} ${({ theme }) => theme.spacing["6"]};
  text-align: center;
`

export const IllustrationWrapper = styled.div`
  width: 100%;
  max-width: 280px;

  svg {
    width: 100%;
    height: auto;
  }
`

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["2"]};
  max-width: 360px;
`

export const Title = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`

export const Description = styled.p`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: ${({ theme }) => theme.typography.lineHeight.relaxed};
`

export const ActionWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing["2"]};
`
