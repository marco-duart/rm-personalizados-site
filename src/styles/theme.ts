export const theme = {
  colors: {
    sand: "#d7b093",
    rose: "#c24b5f",
    darkBrown: "#4b3b32",
    blush: "#d79992",
    caramel: "#b58558",
    cream: "#fdf8f3",
    white: "#ffffff",
    black: "#1a1411",
    border: "#ead9c8",
    muted: "#8a7765",
    success: "#3a8b5c",
  },
  fonts: {
    heading: "'Playfair Display', Georgia, serif",
    body: "'Inter', system-ui, -apple-system, sans-serif",
  },
  radii: {
    sm: "8px",
    md: "12px",
    lg: "20px",
    pill: "999px",
  },
  shadows: {
    sm: "0 2px 8px rgba(75, 59, 50, 0.08)",
    md: "0 8px 24px rgba(75, 59, 50, 0.12)",
    lg: "0 16px 40px rgba(75, 59, 50, 0.18)",
  },
  breakpoints: {
    sm: "480px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
  },
} as const;

export type AppTheme = typeof theme;
