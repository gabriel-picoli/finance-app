import styled, { css } from "styled-components"

type BrandSize = "sm" | "md" | "lg"

const sizeMap: Record<BrandSize, string> = {
  sm: "1.125rem",
  md: "1.375rem",
  lg: "1.875rem",
}

const dotSizeMap: Record<BrandSize, string> = {
  sm: "5px",
  md: "6px",
  lg: "8px",
}

export const BrandContainer = styled.span<{ $size: BrandSize }>`
  display: inline-flex;
  align-items: baseline;
  gap: 2px;
  user-select: none;
  line-height: 1;

  ${({ $size }) => css`
    font-size: ${sizeMap[$size]};
  `}
`

export const BrandText = styled.span`
  font-family: ${({ theme }) => theme.typography.fontFamily.sans};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.1em;
  text-transform: uppercase;
`

export const BrandDot = styled.span<{ $size: BrandSize }>`
  display: inline-block;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  background: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;

  ${({ $size }) => css`
    width: ${dotSizeMap[$size]};
    height: ${dotSizeMap[$size]};
  `}
`
