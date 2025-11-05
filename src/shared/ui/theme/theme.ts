export const theme = {
  colors: {
    bg: '#242424',
    fg: 'rgba(255, 255, 255, 0.87)',
    text: '#213547',
    primary: '#646cff',
    border: '#e6e6e6',
    success: '#2e7d32',
    warning: '#f9a825',
    danger: '#c62828',
  },
  spacing: (n: number) => `${n * 8}px`,
  radius: {
    sm: '6px',
    md: '8px',
    lg: '12px',
  },
}

export type AppTheme = typeof theme


