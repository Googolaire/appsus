import NextLink from 'next/link';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';

import { homeTokens, monoFontFamily } from './home-tokens';

// ----------------------------------------------------------------------

export default function HomeNav() {
  return (
    <Box component="header" sx={{ borderBottom: 1, borderColor: homeTokens.border }}>
      <Container maxWidth="lg">
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ height: 64 }}
        >
          <Link
            component={NextLink}
            href="/"
            underline="none"
            aria-label="apps.us vibe home"
            sx={{
              color: homeTokens.text,
              fontFamily: monoFontFamily,
              fontSize: 15,
              fontWeight: 600,
            }}
          >
            {'>_ apps.us / vibe'}
          </Link>

          <Stack direction="row" alignItems="center" spacing={{ xs: 2, sm: 3 }}>
            <Link
              component={NextLink}
              href="#arena"
              underline="none"
              sx={{
                color: homeTokens.textMuted,
                fontSize: 14,
                fontWeight: 500,
                '&:hover': { color: homeTokens.text },
              }}
            >
              Live Arena
            </Link>

            <Button
              component={NextLink}
              href={paths.pricing01}
              variant="outlined"
              size="small"
              sx={{
                borderColor: homeTokens.borderStrong,
                color: homeTokens.text,
                textTransform: 'none',
                whiteSpace: 'nowrap',
                '&:hover': { borderColor: homeTokens.text, bgcolor: 'transparent' },
              }}
            >
              Founding Rate
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
