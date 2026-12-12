import type { SxProps, Theme } from '@mui/material/styles';

// ----------------------------------------------------------------------

export const homeTokens = {
  background: '#0A0A0B',
  surface: '#131316',
  surfaceRaised: '#1B1B20',
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(255, 255, 255, 0.16)',
  text: '#F4F4F5',
  textMuted: '#8B8B93',
  accent: '#7DD3FC',
  accentText: '#0A0A0B',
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
  },
};
