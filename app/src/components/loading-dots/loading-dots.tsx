import { Dot, DotsContainer } from "./loading-dots.styles"

export function LoadingDots() {
  return (
    <DotsContainer aria-label="Carregando" role="status">
      <Dot $delay={0} />
      <Dot $delay={0.15} />
      <Dot $delay={0.3} />
    </DotsContainer>
  )
}
