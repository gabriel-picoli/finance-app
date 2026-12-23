import { borderRadius } from "./border-radius.theme"
import { breakpoints } from "./breakpoints.theme"
import { colors } from "./colors.theme"
import { shadows } from "./shadows.theme"
import { spacing } from "./spacing.theme"
import { typography } from "./typography.theme"

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  breakpoints,
}

export type Theme = typeof theme
