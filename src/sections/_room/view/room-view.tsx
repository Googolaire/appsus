'use client';

import NextLink from 'next/link';
import { useParams } from 'next/navigation';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { homeTokens, monoFontFamily } from 'src/sections/_home/home-tokens';

// ----------------------------------------------------------------------

export default function RoomView() {
  const { id } = useParams<{ id: string }>();

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        bgcolor: homeTokens.background,
        color: homeTokens.text,
      }}
    >
      <Container maxWidth="sm">
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Typography
            variant="overline"
            sx={{ color: homeTokens.textMuted, letterSpacing: '0.12em' }}
          >
            War Room
          </Typography>

          <Typography
            component="h1"
            variant="h4"
            sx={{ fontFamily: monoFontFamily, fontSize: 24, wordBreak: 'break-all' }}
          >
            {id}
          </Typography>

          <Typography variant="body1" sx={{ color: homeTokens.textMuted }}>
            The room workspace is not part of this release yet.
          </Typography>

          <Link
            component={NextLink}
            href="/"
            underline="hover"
            sx={{ color: homeTokens.accent, fontSize: 14, fontWeight: 600 }}
          >
            Back to home
          </Link>
        </Stack>
      </Container>
    </Box>
  );
}
