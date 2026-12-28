import styled, { css, keyframes } from "styled-components"

export type TooltipPlacement = "top" | "bottom" | "left" | "right"

const tooltipIn = keyframes`
  from {
    opacity: 0;
    scale: 0.96;
  }
  to {
    opacity: 1;
    scale: 1;
  }
`

export const TriggerWrapper = styled.span<{ $fullWidth?: boolean }>`
  display: ${({ $fullWidth }) => ($fullWidth ? "flex" : "inline-flex")};
  align-items: center;
  min-width: 0;
  max-width: 100%;
  ${({ $fullWidth }) => $fullWidth && "width: 100%; flex: 1;"}
`

export const TooltipBubble = styled.div<{
  $top: number
  $left: number
  $placement: TooltipPlacement
  $variant: "default" | "info"
}>`
  position: fixed;
  top: ${({ $top }) => `${$top}px`};
  left: ${({ $left }) => `${$left}px`};
  z-index: 9999;
  display: inline-flex;
  align-items: flex-start;
  gap: 6px;
  max-width: 260px;
  padding: ${({ $variant }) => ($variant === "info" ? "8px 10px" : "5px 9px")};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background: ${({ theme }) => theme.colors.text};
  color: #ffffff;
  font-size: 11px;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  line-height: 1.35;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
  pointer-events: none;
  animation: ${tooltipIn} 0.14s cubic-bezier(0.16, 1, 0.3, 1);

  ${({ $placement }) => {
    if ($placement === "top") {
      return css`
        transform: translate(-50%, -100%);
        transform-origin: bottom center;
      `
    }
    if ($placement === "bottom") {
      return css`
        transform: translate(-50%, 0);
        transform-origin: top center;
      `
    }
    if ($placement === "left") {
      return css`
        transform: translate(-100%, -50%);
        transform-origin: right center;
      `
    }
    return css`
      transform: translate(0, -50%);
      transform-origin: left center;
    `
  }}
`

export const InfoIconSlot = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 1px;
  opacity: 0.85;
`
