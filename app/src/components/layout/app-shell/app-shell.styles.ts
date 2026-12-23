import styled from "styled-components"

export const ShellContainer = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
`

export const MainContent = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing["8"]};
  background: ${({ theme }) => theme.colors.surface};
  overflow-y: auto;
`
