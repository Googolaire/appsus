import Box from '@mui/material/Box';

import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

type Props = {
  color?: string;
  ringColor?: string;
};

export default function LiveDot({ color = homeTokens.accent, ringColor = 'rgba(194, 31, 48, 0.2)' }: Props) {
  return (
    <Box
      aria-hidden
      sx={{
        width: 8,
        height: 8,
        flexShrink: 0,
        borderRadius: '50%',
        bgcolor: color,
        boxShadow: `0 0 0 3px ${ringColor}`,
      }}
    />
  );
}
