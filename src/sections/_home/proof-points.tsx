import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import { homeTokens, monoFontFamily } from './home-tokens';

// ----------------------------------------------------------------------

const PROOF_POINTS = [
  { id: 'preview', label: 'Live preview in less than 2 seconds', mono: false },
  { id: 'cli', label: 'npx vibe-cli link', mono: true },
  { id: 'export', label: '1-Click Docker + SQL export', mono: false },
];

export default function ProofPoints() {
  return (
    <Stack
      component="ul"
      direction={{ xs: 'column', sm: 'row' }}
      alignItems="center"
      justifyContent="center"
      spacing={{ xs: 1.5, sm: 4 }}
      sx={{ listStyle: 'none', p: 0, m: 0, pt: 3 }}
    >
      {PROOF_POINTS.map((point) => (
        <Stack
          key={point.id}
          component="li"
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ color: homeTokens.textMuted }}
        >
          <Iconify icon="mdi:check-circle-outline" width={16} sx={{ color: homeTokens.accent }} />
          <Typography
            variant="body2"
            sx={{
              color: 'inherit',
              fontFamily: point.mono ? monoFontFamily : 'inherit',
              fontSize: 14,
            }}
          >
            {point.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
