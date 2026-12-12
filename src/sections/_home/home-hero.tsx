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
      maxWidth="md"
      aria-labelledby="home-headline"
      sx={{ pt: { xs: 8, md: 10 }, pb: { xs: 6, md: 8 } }}
    >
      <Stack spacing={3} alignItems="center" textAlign="center">
        <Typography
          id="home-headline"
          component="h1"
          variant="h1"
          sx={{
            fontFamily: 'inherit',
            fontSize: { xs: 40, sm: 52, md: 60 },
            maxWidth: 760,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
          }}
        >
          Vibe code without hitting a ceiling.
        </Typography>

        <Typography
          variant="body1"
          sx={{ color: homeTokens.textMuted, maxWidth: 560, fontSize: 18 }}
        >
          Describe what you want, watch it run in a live sandbox, and move it onto your own stack
          when the prototype outgrows the sandbox.
        </Typography>

        <Box sx={{ width: 1, maxWidth: 720, pt: 2 }}>
          <PromptComposer />
        </Box>

        <SecondaryActions />

        <ProofPoints />
      </Stack>
    </Container>
  );
}
