import styled from "styled-components"

export const SplitContainer = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
`

export const VisualSection = styled.div`
  display: none;
  flex: 1.15;
  position: relative;
  overflow: hidden;
  padding: ${({ theme }) => theme.spacing["10"]};
  background: ${({ theme }) => theme.colors.primary};

  &::before {
    content: "";
    position: absolute;
    top: -120px;
    right: -120px;
    width: 380px;
    height: 380px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    pointer-events: none;
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -100px;
    left: -80px;
    width: 280px;
    height: 280px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.06);
    pointer-events: none;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.lg}) {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing["6"]};
  }
`

export const VisualImageWrapper = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 620px;
  height: 70vh;
  max-height: 620px;
`

export const FormSection = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing["6"]};
  background: ${({ theme }) => theme.colors.background};
`

export const FormWrapper = styled.div`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing["6"]};
`
