import styled from "styled-components"

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding: ${({ theme }) => `${theme.spacing["10"]} ${theme.spacing["4"]}`};
  width: 100%;
`

export const IllustrationWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing["1"]};
`

export const Title = styled.h3`
  font-size: ${({ theme }) => theme.typography.fontSize.md};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.text};
`

export const Description = styled.p`
  max-width: 360px;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.5;
`

export const ActionWrapper = styled.div`
  margin-top: ${({ theme }) => theme.spacing["2"]};
`
