import styled, { css, keyframes } from "styled-components"

const panelFadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

export const TabsList = styled.div`
  position: relative;
  display: flex;
  align-items: stretch;
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  margin-bottom: ${({ theme }) => theme.spacing["5"]};
`

export const TabButton = styled.button<{ $active: boolean }>`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["3"]} ${({ theme }) => theme.spacing["2"]};
  border: none;
  background: transparent;
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.regular};
  color: ${({ theme }) => theme.colors.textMuted};
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.25s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }

  ${({ $active, theme }) =>
    $active &&
    css`
      color: ${theme.colors.primary};
      font-weight: ${theme.typography.fontWeight.semibold};

      &:hover {
        color: ${theme.colors.primary};
      }
    `}
`

export const ActiveIndicator = styled.span<{ $count: number; $index: number }>`
  position: absolute;
  bottom: -1px;
  left: 0;
  height: 2px;
  width: ${({ $count }) => `${100 / Math.max($count, 1)}%`};
  background: ${({ theme }) => theme.colors.primary};
  border-radius: ${({ theme }) => theme.borderRadius.full};
  transform: translateX(${({ $index }) => `${$index * 100}%`});
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
  pointer-events: none;
`

export const TabBadge = styled.span<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  padding: 1px 6px;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  transition: background 0.25s ease, color 0.25s ease;

  ${({ $active, theme }) =>
    $active
      ? css`
          background: ${theme.colors.primary};
          color: ${theme.colors.primary};
        `
      : css`
          background: ${theme.colors.surface};
          color: ${theme.colors.textMuted};
        `}
`

export const TabPanel = styled.div`
  animation: ${panelFadeIn} 0.28s cubic-bezier(0.16, 1, 0.3, 1);
`
