import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export const homeTokens = {
  background: '#3B3D70',
  surface: '#343665',
  surfaceRaised: '#2F315D',
  border: 'rgba(255, 255, 255, 0.14)',
  borderStrong: 'rgba(255, 255, 255, 0.3)',
  text: '#FFFFFF',
  textMuted: '#D2D3E2',
  accent: '#C21F30',
  accentText: '#FFFFFF',
} as const;

export const monoFontFamily = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

export const homeFieldSx: SxProps<Theme> = {
  '& .MuiOutlinedInput-root': {
    bgcolor: homeTokens.surface,
    color: homeTokens.text,
    borderRadius: 1.5,
    '& fieldset': { borderColor: homeTokens.border },
    '&:hover fieldset': { borderColor: homeTokens.borderStrong },
    '&.Mui-focused fieldset': { borderColor: homeTokens.accent },
    '& input::placeholder': { color: homeTokens.textMuted, opacity: 1 },
  },
};
