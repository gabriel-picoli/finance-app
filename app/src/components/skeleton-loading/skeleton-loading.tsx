import { SkeletonBlock } from "./skeleton-loading.styles"

type SkeletonProps = {
  width?: string
  height?: string
  radius?: string
  className?: string
}

export function Skeleton({ width, height, radius, className }: SkeletonProps) {
  return (
    <SkeletonBlock
      $width={width}
      $height={height}
      $radius={radius}
      className={className}
      aria-hidden="true"
    />
  )
}
