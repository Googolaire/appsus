'use client';

import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';

import { paths } from 'src/routes/paths';

import Iconify from 'src/components/iconify';

import TechSelector from './tech-selector';
import { TECH_OPTIONS } from './home-data';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

export default function PromptComposer() {
  const router = useRouter();

  const [prompt, setPrompt] = useState('');

  const [tech, setTech] = useState(TECH_OPTIONS[0]);

  const canLaunch = prompt.trim().length > 0;

  const launchSandbox = () => {
    if (!canLaunch) return;

    const params = new URLSearchParams({ prompt: prompt.trim(), stack: tech });

    router.push(`${paths.room.detail('new')}?${params.toString()}`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229;

    if (event.key === 'Enter' && !event.shiftKey && !isComposing) {
      event.preventDefault();
      launchSandbox();
    }
  };

  return (
    <Box
      component="form"
      onSubmit={(event) => {
        event.preventDefault();
        launchSandbox();
      }}
      sx={{
        p: { xs: 1.5, sm: 2.25 },
        borderRadius: 3,
        textAlign: 'left',
        bgcolor: homeTokens.surface,
        border: 1,
        borderColor: homeTokens.border,
        boxShadow: '0 24px 70px -44px rgba(194, 31, 48, 0.3)',
        transition: 'border-color 160ms ease, box-shadow 160ms ease',
        '&:focus-within': {
          borderColor: 'rgba(194, 31, 48, 0.55)',
          boxShadow: '0 24px 70px -44px rgba(194, 31, 48, 0.42)',
        },
      }}
    >
      <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ minHeight: { xs: 64, sm: 72 }, pb: 1.5 }}>
        <Iconify
          icon="mdi:sparkles"
          width={28}
          sx={{ color: homeTokens.accent, mt: 0.5, flexShrink: 0 }}
        />
        <InputBase
          multiline
          minRows={1}
          maxRows={3}
          fullWidth
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the app you want to build..."
          inputProps={{ 'aria-label': 'Describe the app you want to build' }}
          sx={{
            alignItems: 'flex-start',
            color: homeTokens.text,
            fontSize: { xs: 16, sm: 19 },
            lineHeight: 1.5,
            py: 0.35,
            '& textarea::placeholder': { color: homeTokens.textMuted, opacity: 1 },
          }}
        />
      </Stack>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        spacing={1.5}
        sx={{
          borderTop: 1,
          borderColor: homeTokens.border,
          pt: 1.25,
        }}
      >
        <TechSelector value={tech} onChange={setTech} />

        <Button
          type="submit"
          variant="contained"
          disabled={!canLaunch}
          endIcon={<Iconify icon="mdi:arrow-right" />}
          sx={{
            minHeight: 48,
            px: 2.5,
            borderRadius: 2,
            bgcolor: homeTokens.accent,
            color: homeTokens.accentText,
            fontSize: 16,
            fontWeight: 700,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: homeTokens.accent, filter: 'brightness(0.95)' },
            '&.Mui-disabled': {
              bgcolor: homeTokens.surfaceRaised,
              color: homeTokens.textMuted,
            },
          }}
        >
          Launch Sandbox
        </Button>
      </Stack>
    </Box>
  );
}
