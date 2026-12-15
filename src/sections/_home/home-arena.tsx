'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import ArenaRoomCard from './arena-room-card';
import GithubImportField from './github-import-field';
import LiveDot from './live-dot';
import { ARENA_ROOMS, ROOM_FILTERS, type RoomFilter } from './home-data';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

export default function HomeArena() {
  const [filter, setFilter] = useState<RoomFilter>('all');

  const visibleRooms = ARENA_ROOMS.filter((room) => filter === 'all' || room.kind === filter);

  return (
    <Box
      component="section"
      id="arena"
      aria-labelledby="arena-heading"
      sx={{
        position: 'relative',
        borderTop: 1,
        borderColor: homeTokens.border,
        py: { xs: 6, md: 8 },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${homeTokens.accent}, transparent)`,
          opacity: 0.75,
        },
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 3, md: 3.5 }}>
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={2}>
            <Box sx={{ height: '1px', flex: 1, bgcolor: homeTokens.border }} />
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{
                px: 2,
                py: 0.75,
                border: 1,
                borderColor: homeTokens.accent,
                borderRadius: 999,
                color: homeTokens.accent,
              }}
            >
              <LiveDot />
              <Typography variant="caption" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                Live Hack-Me &amp; Stress-Test Arena
              </Typography>
            </Stack>
            <Box sx={{ height: '1px', flex: 1, bgcolor: homeTokens.border }} />
          </Stack>

          <Stack spacing={1}>
            <Typography
              id="arena-heading"
              component="h2"
              sx={{ fontFamily: 'inherit', fontSize: { xs: 28, md: 40 }, fontWeight: 750, letterSpacing: '-0.035em' }}
            >
              Live Hack-Me &amp; Stress-Test Arena
            </Typography>
            <Typography variant="body1" sx={{ color: homeTokens.textMuted, maxWidth: 780, fontSize: { xs: 15, md: 18 } }}>
              Put your AI-built application to the test. Invite developers to discover vulnerabilities,
              pin bugs, and fork your project.
            </Typography>
          </Stack>

          <GithubImportField actionLabel="Spin Up Test Room" />

          <ToggleButtonGroup
            exclusive
            size="small"
            aria-label="Filter rooms"
            value={filter}
            onChange={(_event, nextFilter: RoomFilter | null) => {
              if (nextFilter) setFilter(nextFilter);
            }}
            sx={{
              display: 'flex',
              alignSelf: 'flex-start',
              flexWrap: 'wrap',
              gap: 1,
              bgcolor: 'transparent',
              border: 0,
              '& .MuiToggleButton-root': {
                borderRadius: 999,
                border: 1,
                borderColor: homeTokens.borderStrong,
                whiteSpace: 'nowrap',
              },
            }}
          >
            {ROOM_FILTERS.map((option) => (
              <ToggleButton
                key={option.value}
                value={option.value}
                sx={{
                  px: 1.75,
                  py: 0.75,
                  textTransform: 'none',
                  fontSize: 14,
                  color: homeTokens.textMuted,
                  '&.Mui-selected, &.Mui-selected:hover': {
                    color: homeTokens.text,
                    bgcolor: homeTokens.accent,
                    borderColor: homeTokens.accent,
                  },
                  '&:hover': { color: homeTokens.text, bgcolor: homeTokens.surface },
                }}
              >
                {option.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          <Box
            component="ul"
            sx={{
              listStyle: 'none',
              p: 0,
              m: 0,
              display: 'grid',
              gap: 2,
              gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(3, minmax(0, 1fr))' },
            }}
          >
            {visibleRooms.map((room) => (
              <Box component="li" key={room.id} sx={{ display: 'flex' }}>
                <ArenaRoomCard room={room} />
              </Box>
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
