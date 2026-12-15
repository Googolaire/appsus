import NextLink from 'next/link';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';

import LiveDot from './live-dot';
import { homeTokens, monoFontFamily } from './home-tokens';

// ----------------------------------------------------------------------

export default function HomeNav() {
  return (
    <Box component="header" sx={{ position: 'relative', zIndex: 2 }}>
      <Container maxWidth="xl">
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ height: { xs: 60, md: 76 } }}
        >
          <Link
            component={NextLink}
            href="/"
            underline="none"
            aria-label="APP.S.US vibe home"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              color: homeTokens.text,
              fontFamily: monoFontFamily,
              fontSize: { xs: 14, sm: 18 },
              fontWeight: 700,
              letterSpacing: '-0.04em',
            }}
          >
            <Box
              component="img"
              src="/apps-us-logo-wordmark.png"
              alt="APP.S.US"
              sx={{
                display: 'block',
                width: { xs: 170, sm: 170, md: 280, lg: 350 },
                height: 'auto',
                objectFit: 'contain',
                flexShrink: 0,
              }}
            />
            <Box component="span" sx={{ fontSize: { xs: 12, sm: 14, md: 16 } }}>
              / vibe
            </Box>
          </Link>

          <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2.5 }}>
            <Link
              component={NextLink}
              href="#arena"
              underline="none"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                color: homeTokens.text,
                fontSize: 14,
                '&:hover': { color: homeTokens.accent },
              }}
            >
              <LiveDot />
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                Live Arena
              </Box>
            </Link>

            <Box sx={{ display: { xs: 'none', sm: 'block' }, width: '1px', height: 24, bgcolor: homeTokens.borderStrong }} />

            <Button
              component={NextLink}
              href={paths.pricing01}
              variant="outlined"
              size="small"
              sx={{
                px: { xs: 1.25, sm: 2 },
                borderRadius: 999,
                borderColor: homeTokens.accent,
                color: homeTokens.accent,
                fontSize: { xs: 12, sm: 14 },
                textTransform: 'none',
                whiteSpace: 'nowrap',
                '&:hover': { borderColor: homeTokens.accent, bgcolor: 'rgba(194, 31, 48, 0.12)' },
              }}
            >
              <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                Lock In $19/mo Founding Rate
              </Box>
              <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                Founding Rate
              </Box>
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
