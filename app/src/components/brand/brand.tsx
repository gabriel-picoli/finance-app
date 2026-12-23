import { BrandContainer, BrandDot, BrandText } from "./brand.styles"

type BrandProps = {
  size?: "sm" | "md" | "lg"
  showDot?: boolean
}

export function Brand({ size = "md", showDot = true }: BrandProps) {
  return (
    <BrandContainer $size={size} aria-label="FNCE">
      <BrandText>FNCE</BrandText>

      {showDot && <BrandDot $size={size} />}
    </BrandContainer>
  )
}
