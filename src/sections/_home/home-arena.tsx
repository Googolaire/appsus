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
      sx={{ borderTop: 1, borderColor: homeTokens.border, py: { xs: 8, md: 10 } }}
    >
      <Container maxWidth="lg">
        <Stack spacing={4}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', md: 'flex-end' }}
            spacing={3}
          >
            <Stack spacing={1.5} sx={{ maxWidth: 560 }}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <LiveDot />
                <Typography
                  variant="overline"
                  sx={{ color: homeTokens.accent, letterSpacing: '0.12em' }}
                >
                  Live Arena
                </Typography>
              </Stack>

              <Typography
                id="arena-heading"
                component="h2"
                variant="h2"
                sx={{ fontFamily: 'inherit', fontSize: { xs: 32, md: 40 }, letterSpacing: '-0.02em' }}
              >
                Sandboxes under live testing
              </Typography>

              <Typography variant="body1" sx={{ color: homeTokens.textMuted }}>
                Builders are poking at these right now. Fork a room, reproduce a finding, or pin
                your own.
              </Typography>
            </Stack>

            <ToggleButtonGroup
              exclusive
              size="small"
              aria-label="Filter rooms"
              value={filter}
              onChange={(_event, nextFilter: RoomFilter | null) => {
                if (nextFilter) setFilter(nextFilter);
              }}
              sx={{
                flexWrap: 'wrap',
                gap: 1,
                bgcolor: 'transparent',
                border: 0,
                '& .MuiToggleButton-root': {
                  borderRadius: 999,
                  border: 1,
                  borderColor: homeTokens.border,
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
                    textTransform: 'none',
                    fontSize: 14,
                    color: homeTokens.textMuted,
                    '&.Mui-selected, &.Mui-selected:hover': {
                      color: homeTokens.text,
                      bgcolor: homeTokens.surfaceRaised,
                    },
                    '&:hover': { color: homeTokens.text, bgcolor: homeTokens.surface },
                  }}
                >
                  {option.label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Stack>

          <Box sx={{ maxWidth: 560 }}>
            <GithubImportField />
          </Box>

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
