import Link from "next/link"
import styled, { css } from "styled-components"

export const IconWrapper = styled.span<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.textMuted};
  transition: color 0.15s ease;
`

export const Label = styled.span`
  flex: 1;
`

export const NavItem = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["2"]} ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};

    ${IconWrapper} {
      color: ${({ theme }) => theme.colors.text};
    }
  }

  ${({ $active, theme }) =>
    $active &&
    css`
      background: ${theme.colors.surface};
      color: ${theme.colors.primary};
      font-weight: ${theme.typography.fontWeight.semibold};

      &:hover {
        background: ${theme.colors.surface};
        color: ${theme.colors.primary};

        ${IconWrapper} {
          color: ${theme.colors.primary};
        }
      }
    `}
`
