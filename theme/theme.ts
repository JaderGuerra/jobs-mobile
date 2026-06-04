export const theme = {
  colors: {
    background: '#ffffff',
    surface: '#F9F9FF',
    primary: '#0061AD',
    primaryLight: '#61A5FA',
    text: '#1a1a1a',
    textSecondary: '#6b6b6b',
    textSecondarylight: '#DCE9FE',
    neutral: '#F1F4F9',
    darkNeutral: '#717783',
    border: '#d3cece',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
  },
} as const;

export const btns = {
  filled: {
    backgroundColor: theme.colors.primary,
    padding: 12,
    borderRadius: theme.borderRadius.md
  },
  outlined: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
  },
  text: {
    backgroundColor: 'transparent',
    color: theme.colors.primary,
  },
} as const;

export type Theme = typeof theme;
export type ThemeBtns = typeof btns;