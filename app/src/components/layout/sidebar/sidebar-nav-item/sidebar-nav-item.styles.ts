import Link from "next/link"
import styled, { css } from "styled-components"

export const IconWrapper = styled.span<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.textMuted};
  transition: color 0.15s ease, transform 0.15s ease;
`

export const Label = styled.span`
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const NavItem = styled(Link)<{ $active: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  padding: ${({ theme }) => theme.spacing["4"]} ${({ theme }) => theme.spacing["3"]};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  text-decoration: none;
  transition: background 0.15s ease, color 0.15s ease;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%) scaleY(0);
    width: 3px;
    height: 60%;
    border-radius: 0 999px 999px 0;
    background: ${({ theme }) => theme.colors.primary};
    opacity: 0;
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.15s ease;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.text};

    ${IconWrapper} {
      color: ${({ theme }) => theme.colors.text};
    }
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  ${({ $active, theme }) =>
    $active &&
    css`
      background: color-mix(in srgb, ${theme.colors.primary} 10%, transparent);
      color: ${theme.colors.primary};
      font-weight: ${theme.typography.fontWeight.semibold};

      &::before {
        transform: translateY(-50%) scaleY(1);
        opacity: 1;
      }

      &:hover {
        background: color-mix(in srgb, ${theme.colors.primary} 14%, transparent);
        color: ${theme.colors.primary};

        ${IconWrapper} {
          color: ${theme.colors.primary};
        }
      }
    `}
`
