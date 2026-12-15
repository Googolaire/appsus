import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';

import { homeTokens, monoFontFamily } from './home-tokens';

// ----------------------------------------------------------------------

const PROOF_POINTS = [
  { id: 'preview', label: 'Live preview in <2s', icon: 'mdi:lightning-bolt' },
  { id: 'cli', label: 'npx vibe-cli link', icon: 'mdi:link-variant' },
  { id: 'export', label: '1-Click Docker + SQL export', icon: 'mdi:database' },
];

export default function ProofPoints() {
  return (
    <Stack
      component="ul"
      direction={{ xs: 'column', sm: 'row' }}
      alignItems="center"
      justifyContent="center"
      spacing={{ xs: 1.25, sm: 2.5 }}
      sx={{
        listStyle: 'none',
        p: 0,
        m: 0,
        pt: { xs: 1, md: 1.5 },
        '& > li + li': {
          borderLeft: { sm: `1px solid ${homeTokens.borderStrong}` },
          pl: { sm: 2.5 },
        },
      }}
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
          <Iconify icon={point.icon} width={21} sx={{ color: homeTokens.accent }} />
          <Typography
            variant="body2"
            sx={{
              color: 'inherit',
              fontFamily: point.id === 'cli' ? monoFontFamily : 'inherit',
              fontSize: 14,
              whiteSpace: 'nowrap',
            }}
          >
            {point.label}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
