import Box from '@mui/material/Box';

import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

export default function LiveDot() {
  return (
    <Box
      aria-hidden
      sx={{
        width: 8,
        height: 8,
        flexShrink: 0,
        borderRadius: '50%',
        bgcolor: homeTokens.accent,
        boxShadow: '0 0 0 3px rgba(125, 211, 252, 0.18)',
      }}
    />
  );
}
