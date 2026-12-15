'use client';

import Box from '@mui/material/Box';

import HomeArena from '../home-arena';
import HomeHero from '../home-hero';
import HomeNav from '../home-nav';
import { homeTokens } from '../home-tokens';

// ----------------------------------------------------------------------

export default function HomeView() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: homeTokens.background, color: homeTokens.text }}>
      <HomeNav />
      <Box component="main">
        <HomeHero />
        <HomeArena />
      </Box>
    </Box>
  );
}
