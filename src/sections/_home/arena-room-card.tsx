import NextLink from 'next/link';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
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
      spacing={1.5}
      sx={{
        flexGrow: 1,
        p: { xs: 2, md: 2.25 },
        borderRadius: 2.5,
        bgcolor: homeTokens.surface,
        border: 1,
        borderColor: homeTokens.border,
        transition: 'transform 180ms ease, border-color 180ms ease, background-color 180ms ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: homeTokens.borderStrong,
          bgcolor: homeTokens.surfaceRaised,
        },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
        <Chip
          icon={<Iconify icon="mdi:shield-outline" width={15} />}
          label={ROOM_KIND_LABELS[room.kind]}
          size="small"
          sx={{
            height: 28,
            border: 1,
            borderColor: 'rgba(194, 31, 48, 0.55)',
            bgcolor: 'rgba(194, 31, 48, 0.14)',
            color: '#FFFFFF',
            fontWeight: 700,
            textTransform: 'uppercase',
            '& .MuiChip-icon': { color: homeTokens.accent, ml: 0.75 },
          }}
        />
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <LiveDot />
          <Typography variant="caption" sx={{ color: homeTokens.textMuted }}>Live</Typography>
        </Stack>
      </Stack>

      <Box sx={{ minHeight: 96, pt: 0.5 }}>
        <Typography
          id={titleId}
          component="h3"
          sx={{
            color: homeTokens.text,
            fontFamily: 'inherit',
            fontSize: { xs: 18, md: 20 },
            lineHeight: 1.22,
            letterSpacing: '-0.035em',
            fontWeight: 700,
            mb: 0.5,
          }}
        >
          {room.name}
        </Typography>
        <Typography variant="body2" sx={{ color: homeTokens.textMuted, fontSize: 14 }}>
          Built with {room.builder}
        </Typography>
        <Typography variant="body2" sx={{ color: homeTokens.textMuted, mt: 0.5, fontSize: 14 }}>
          {room.description}
        </Typography>
      </Box>

      <Stack direction="row" flexWrap="wrap" gap={0.75}>
        {room.stack.map((tech) => (
          <Chip
            key={tech}
            label={tech}
            size="small"
            sx={{
              height: 27,
              borderRadius: 1.5,
              bgcolor: homeTokens.surfaceRaised,
              color: homeTokens.text,
              fontSize: 12,
            }}
          />
        ))}
      </Stack>

      <Stack direction="row" justifyContent="space-between" gap={1} sx={{ py: 0.5 }}>
        <Stat value={room.testersLive} label="Testers" icon="mdi:account-group" />
        <Stat value={room.pinnedBugs} label="Bugs" icon="mdi:bug" />
        <Stat value={room.forks} label="Forks" icon="mdi:source-fork" />
      </Stack>

      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={{
          minHeight: 42,
          px: 1.25,
          py: 0.75,
          borderRadius: 1.5,
          bgcolor: homeTokens.surfaceRaised,
          border: 1,
          borderColor: homeTokens.border,
        }}
      >
        <Iconify icon="mdi:alert-circle" width={18} sx={{ color: homeTokens.accent, flexShrink: 0 }} />
        <Typography variant="caption" sx={{ color: homeTokens.textMuted, lineHeight: 1.35 }}>
          <Box component="span" sx={{ color: homeTokens.accent, fontWeight: 700 }}>
            {room.findingLabel}:{' '}
          </Box>
          {room.latestFinding}
        </Typography>
      </Stack>

      <Button
        component={NextLink}
        href={paths.room.detail(room.id)}
        variant="contained"
        fullWidth
        endIcon={<Iconify icon="mdi:arrow-right" />}
        sx={{
          mt: 'auto',
          minHeight: 44,
          borderRadius: 1.75,
          textTransform: 'none',
          fontWeight: 700,
          bgcolor: homeTokens.accent,
          color: homeTokens.accentText,
          '&:hover': { bgcolor: homeTokens.accent, filter: 'brightness(0.94)' },
        }}
      >
        Fork &amp; Enter War Room
      </Button>
    </Stack>
  );
}

// ----------------------------------------------------------------------

type StatProps = {
  value: number;
  label: string;
  icon: string;
};

function Stat({ value, label, icon }: StatProps) {
  return (
    <Stack direction="row" alignItems="center" spacing={0.6}>
      <Iconify icon={icon} width={17} sx={{ color: homeTokens.accent }} />
      <Box>
        <Typography
          variant="subtitle2"
          sx={{ color: homeTokens.text, fontWeight: 700, fontVariantNumeric: 'tabular-nums', lineHeight: 1.1 }}
        >
          {value.toLocaleString('en-US')}
        </Typography>
        <Typography variant="caption" sx={{ color: homeTokens.textMuted, fontSize: 11 }}>
          {label}
        </Typography>
      </Box>
    </Stack>
  );
}
