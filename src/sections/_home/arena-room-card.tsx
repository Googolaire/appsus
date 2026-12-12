import NextLink from 'next/link';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';

import LiveDot from './live-dot';
import { ROOM_KIND_LABELS, type ArenaRoom } from './home-data';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

type Props = {
  room: ArenaRoom;
};

export default function ArenaRoomCard({ room }: Props) {
  const titleId = `room-${room.id}-name`;

  return (
    <Stack
      component="article"
      aria-labelledby={titleId}
      spacing={2.5}
      sx={{
        flexGrow: 1,
        p: 2.5,
        borderRadius: 2,
        bgcolor: homeTokens.surface,
        border: 1,
        borderColor: homeTokens.border,
        transition: 'border-color 160ms ease',
        '&:hover': { borderColor: homeTokens.borderStrong },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography
          variant="caption"
          sx={{
            color: homeTokens.textMuted,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          {ROOM_KIND_LABELS[room.kind]}
        </Typography>

        <Stack direction="row" alignItems="center" spacing={1}>
          <LiveDot />
          <Typography variant="caption" sx={{ color: homeTokens.textMuted }}>
            Live
          </Typography>
        </Stack>
      </Stack>

      <Stack spacing={1.5}>
        <Typography
          id={titleId}
          component="h3"
          variant="h5"
          sx={{ fontFamily: 'inherit', color: homeTokens.text }}
        >
          {room.name}
        </Typography>

        <Stack direction="row" flexWrap="wrap" gap={1}>
          {room.stack.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 1,
                color: homeTokens.textMuted,
                borderColor: homeTokens.border,
              }}
            />
          ))}
        </Stack>
      </Stack>

      <Stack direction="row" spacing={3}>
        <Stat value={room.testersLive} label="Testers" />
        <Stat value={room.pinnedBugs} label="Pinned bugs" />
        <Stat value={room.forks} label="Forks" />
      </Stack>

      <Box sx={{ p: 1.5, borderRadius: 1.5, bgcolor: homeTokens.surfaceRaised }}>
        <Typography variant="caption" component="p" sx={{ color: homeTokens.textMuted, mb: 0.5 }}>
          Latest pinned finding
        </Typography>
        <Typography variant="body2" component="p" sx={{ color: homeTokens.text }}>
          {room.latestFinding}
        </Typography>
      </Box>

      <Button
        component={NextLink}
        href={paths.room.detail(room.id)}
        variant="contained"
        fullWidth
        sx={{
          mt: 'auto',
          textTransform: 'none',
          bgcolor: homeTokens.text,
          color: homeTokens.background,
          '&:hover': { bgcolor: '#E4E4E7' },
        }}
      >
        {'Fork & Enter War Room →'}
      </Button>
    </Stack>
  );
}

// ----------------------------------------------------------------------

type StatProps = {
  value: number;
  label: string;
};

function Stat({ value, label }: StatProps) {
  return (
    <Box>
      <Typography
        variant="subtitle1"
        sx={{ color: homeTokens.text, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}
      >
        {value.toLocaleString('en-US')}
      </Typography>
      <Typography variant="caption" sx={{ color: homeTokens.textMuted }}>
        {label}
      </Typography>
    </Box>
  );
}
