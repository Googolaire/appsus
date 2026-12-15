import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import PromptComposer from './prompt-composer';
import ProofPoints from './proof-points';
import SecondaryActions from './secondary-actions';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

export default function HomeHero() {
  return (
    <Container
      component="section"
      maxWidth="lg"
      aria-labelledby="home-headline"
      sx={{ position: 'relative', zIndex: 1, pt: { xs: 7, sm: 9, md: 10 }, pb: { xs: 6, md: 8 } }}
    >
      <Stack spacing={{ xs: 2.5, md: 3 }} alignItems="center" textAlign="center">
        <Typography
          id="home-headline"
          component="h1"
          sx={{
            fontFamily: 'inherit',
            fontSize: { xs: 42, sm: 56, md: 76 },
            maxWidth: 900,
            letterSpacing: '-0.055em',
            lineHeight: { xs: 1.02, md: 0.98 },
            fontWeight: 800,
          }}
        >
          <Box component="span" sx={{ display: 'block' }}>
            Vibe code without
          </Box>
          <Box component="span" sx={{ display: 'block', color: homeTokens.accent }}>
            hitting a ceiling.
          </Box>
        </Typography>

        <Typography
          variant="body1"
          sx={{ color: homeTokens.textMuted, maxWidth: 720, fontSize: { xs: 16, md: 22 }, lineHeight: 1.45 }}
        >
          Build, ship, and share your ideas with the power of AI.
          <Box component="span" sx={{ display: { xs: 'inline', sm: 'block' } }}>
            {' '}Start with a prompt and take full control.
          </Box>
        </Typography>

        <Box sx={{ width: 1, maxWidth: 840, pt: { xs: 1, md: 1.5 } }}>
          <PromptComposer />
        </Box>

        <Box sx={{ width: 1, maxWidth: 780, pt: { xs: 0, md: 0.5 } }}>
          <SecondaryActions />
        </Box>

        <ProofPoints />
      </Stack>
    </Container>
  );
}
