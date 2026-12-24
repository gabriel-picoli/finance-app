import styled from "styled-components"

export const ShellContainer = styled.div`
  display: flex;
  height: 100vh;
  width: 100%;
  overflow: hidden;
`

export const ContentColumn = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  min-height: 0;
  background: ${({ theme }) => theme.colors.surface};
`

export const MainContent = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing["6"]} ${({ theme }) => theme.spacing["8"]}
    ${({ theme }) => theme.spacing["8"]};
  overflow-y: auto;
`
