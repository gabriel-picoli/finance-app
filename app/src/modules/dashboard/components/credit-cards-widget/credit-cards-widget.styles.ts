import styled from "styled-components"

export const CarouselViewport = styled.div<{ $dragging: boolean }>`
  display: flex;
  gap: ${({ theme }) => theme.spacing["2"]};
  overflow-x: auto;
  scroll-snap-type: ${({ $dragging }) => ($dragging ? "none" : "x mandatory")};
  scroll-behavior: ${({ $dragging }) => ($dragging ? "auto" : "smooth")};
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: ${({ $dragging }) => ($dragging ? "grabbing" : "grab")};
  user-select: none;
  touch-action: pan-y;

  &::-webkit-scrollbar {
    display: none;
  }
`

export const CardSlide = styled.div<{ $isSingle: boolean }>`
  flex: 0 0 ${({ $isSingle }) => ($isSingle ? "100%" : "88%")};
  scroll-snap-align: start;
  scroll-snap-stop: always;
`

export const CreditCardVisual = styled.div<{ $color: string }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["4"]};
  padding: ${({ theme }) => theme.spacing["4"]};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  min-height: 172px;
  color: #ffffff;
  background: linear-gradient(
    145deg,
    ${({ $color }) => $color} 0%,
    color-mix(in srgb, ${({ $color }) => $color} 78%, #09090b) 100%
  );
  overflow: hidden;
  transition: transform 0.18s ease;

  &::after {
    content: "";
    position: absolute;
    top: -40px;
    right: -40px;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    pointer-events: none;
  }
`

export const CardTopRow = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
`

export const CardIdentity = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

export const CardName = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  letter-spacing: 0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const CardInstitution = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  opacity: 0.72;
`

export const CardLastDigits = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
  opacity: 0.85;
  white-space: nowrap;
`

export const InvoiceSection = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
`

export const InvoiceLabel = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  opacity: 0.72;
`

export const InvoiceValue = styled.span`
  font-size: ${({ theme }) => theme.typography.fontSize.xl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
  line-height: 1.15;
`

export const LimitSection = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const LimitTrack = styled.div`
  width: 100%;
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.24);
  overflow: hidden;
`

export const LimitFill = styled.div<{ $percent: number }>`
  height: 100%;
  width: ${({ $percent }) => `${Math.min(Math.max($percent, 0), 100)}%`};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.95);
  transition: width 0.25s ease;
`

export const LimitFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  font-variant-numeric: tabular-nums;
  opacity: 0.82;
`

export const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing["3"]};
  padding-top: ${({ theme }) => theme.spacing["2"]};
`

export const DatesMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing["2"]};
  font-size: ${({ theme }) => theme.typography.fontSize["2xs"]};
  color: ${({ theme }) => theme.colors.textMuted};
  font-variant-numeric: tabular-nums;

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  }
`

export const Dots = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`

export const Dot = styled.button<{ $active: boolean }>`
  height: 5px;
  width: ${({ $active }) => ($active ? "16px" : "5px")};
  border: none;
  border-radius: 999px;
  padding: 0;
  cursor: pointer;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.border};
  transition:
    width 0.2s ease,
    background 0.2s ease;
`
