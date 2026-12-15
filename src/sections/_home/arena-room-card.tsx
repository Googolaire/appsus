import NextLink from 'next/link';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import Iconify from 'src/components/iconify';
import { paths } from 'src/routes/paths';

import LiveDot from './live-dot';
import { ROOM_KIND_LABELS, type ArenaRoom, type RoomKind } from './home-data';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

type Props = {
  room: ArenaRoom;
};

type BadgeStyle = {
  color: string;
  backgroundColor: string;
  borderColor: string;
  icon: string;
};

const cardColors = {
  surface: '#101317',
  surfaceHover: '#171B20',
  border: 'rgba(255, 255, 255, 0.09)',
  mint: '#00D3A0',
  mintHover: '#00BD90',
} as const;

const roomKindStyles: Record<RoomKind, BadgeStyle> = {
  'hack-me': {
    color: '#FF6574',
    backgroundColor: 'rgba(194, 31, 48, 0.16)',
    borderColor: 'rgba(255, 101, 116, 0.34)',
    icon: 'mdi:shield-outline',
  },
  'stress-test': {
    color: '#F6C747',
    backgroundColor: 'rgba(246, 199, 71, 0.14)',
    borderColor: 'rgba(246, 199, 71, 0.32)',
    icon: 'mdi:lightning-bolt',
  },
  'dev-world': {
    color: '#39DDB3',
    backgroundColor: 'rgba(0, 211, 160, 0.14)',
    borderColor: 'rgba(57, 221, 179, 0.3)',
    icon: 'mdi:cube-outline',
  },
};

const findingStyles: Record<string, BadgeStyle> = {
  Pinned: {
    color: '#FF6574',
    backgroundColor: 'rgba(255, 101, 116, 0.1)',
    borderColor: 'transparent',
    icon: 'mdi:alert-circle',
  },
  'In progress': {
    color: '#69B9FF',
    backgroundColor: 'rgba(74, 157, 245, 0.12)',
    borderColor: 'transparent',
    icon: 'mdi:information',
  },
  'Top finding': {
    color: '#F6C747',
    backgroundColor: 'rgba(246, 199, 71, 0.1)',
    borderColor: 'transparent',
    icon: 'mdi:trophy',
  },
};

export default function ArenaRoomCard({ room }: Props) {
  const titleId = `room-${room.id}-name`;
  const kindStyle = roomKindStyles[room.kind];
  const findingStyle = findingStyles[room.findingLabel] ?? findingStyles.Pinned;

  return (
    <Stack
      component="article"
      aria-labelledby={titleId}
      spacing={1.5}
      sx={{
        flexGrow: 1,
        p: { xs: 2, md: 2.25 },
        borderRadius: 2.5,
        bgcolor: cardColors.surface,
        border: 1,
        borderColor: cardColors.border,
        transition: 'transform 180ms ease, border-color 180ms ease, background-color 180ms ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: 'rgba(0, 211, 160, 0.34)',
          bgcolor: cardColors.surfaceHover,
        },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="center" gap={1}>
        <Chip
          icon={<Iconify icon={kindStyle.icon} width={16} />}
          label={ROOM_KIND_LABELS[room.kind]}
          size="small"
          sx={{
            height: 30,
            px: 0.5,
            borderRadius: 999,
            border: 1,
            borderColor: kindStyle.borderColor,
            bgcolor: kindStyle.backgroundColor,
            color: kindStyle.color,
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            '& .MuiChip-icon': { color: kindStyle.color, ml: 0.75 },
          }}
        />
        <Stack direction="row" alignItems="center" spacing={0.75}>
          <LiveDot color={cardColors.mint} ringColor="rgba(0, 211, 160, 0.2)" />
          <Typography variant="caption" sx={{ color: cardColors.mint, fontWeight: 600 }}>Live</Typography>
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
              height: 28,
              borderRadius: 999,
              bgcolor: '#252A31',
              color: homeTokens.text,
              fontSize: 12,
              px: 0.5,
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
          minHeight: 48,
          px: 1.5,
          py: 0.75,
          borderRadius: 1.5,
          bgcolor: findingStyle.backgroundColor,
          border: 1,
          borderColor: findingStyle.borderColor,
        }}
      >
        <Iconify icon={findingStyle.icon} width={20} sx={{ color: findingStyle.color, flexShrink: 0 }} />
        <Typography variant="caption" sx={{ color: homeTokens.text, lineHeight: 1.35 }}>
          <Box component="span" sx={{ color: findingStyle.color, fontWeight: 700 }}>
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
          bgcolor: cardColors.mint,
          color: '#05221B',
          '&:hover': { bgcolor: cardColors.mintHover },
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
      <Iconify icon={icon} width={17} sx={{ color: cardColors.mint }} />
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
