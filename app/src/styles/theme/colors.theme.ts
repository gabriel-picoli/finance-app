export const colors = {
  background: "#ffffff",
  surface: "#f3f4f6",
  surfaceElevated: "#ffffff",

  primary: "#8a05be",
  primaryHover: "#7004a3",

  success: "#16a34a",
  danger: "#e11d48",
  warning: "#d97706",
  info: "#2563eb",

  text: "#171717",
  textMuted: "#64748b",
  textDisabled: "#a3a3a3",
  transparent: "transparent",

  border: "#e2e8f0",
  borderHover: "#cbd5e1",

  transaction: {
    INCOME: {
      color: "#16a34a",
      soft: "#dcfce7",
    },
    EXPENSE: {
      color: "#e11d48",
      soft: "#ffe4e6",
    },
    INVESTMENT: {
      color: "#8a05be",
      soft: "#ede9fe",
    },
    TRANSFER: {
      color: "#2563eb",
      soft: "#dbeafe",
    },
  },

  chart: {
    income: "#16a34a",
    expense: "#e11d48",
    saved: "#8a05be",
    grid: "#e2e8f0",
    cursor: "#f1f5f9",
    palette: {
      violet: "#8a05be",
      green: "#16a34a",
      amber: "#f59e0b",
      blue: "#2563eb",
      pink: "#ec4899",
      slate: "#64748b",
      orange: "#f97316",
    },
  },
} as const
