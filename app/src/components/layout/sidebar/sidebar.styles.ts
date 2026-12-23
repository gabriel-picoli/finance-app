import styled from "styled-components"

export const SidebarContainer = styled.aside`
  display: flex;
  flex-direction: column;
  width: 240px;
  height: 100vh;
  position: sticky;
  top: 0;
  z-index: 10;
  padding: ${({ theme }) => theme.spacing["5"]} ${({ theme }) => theme.spacing["3"]};
  background: ${({ theme }) => theme.colors.surfaceElevated};
  box-shadow: 2px 0 8px ${({ theme }) => `${theme.colors.text}0a`};
`

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: 0 ${({ theme }) => theme.spacing["3"]};
  margin-bottom: ${({ theme }) => theme.spacing["8"]};
`

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["1"]};
`

export const Spacer = styled.div`
  flex: 1;
`

export const FooterSection = styled.div`
  padding-top: ${({ theme }) => theme.spacing["3"]};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`
