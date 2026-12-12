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
        p: 2,
        borderRadius: 3,
        textAlign: 'left',
        bgcolor: homeTokens.surface,
        border: 1,
        borderColor: homeTokens.border,
        boxShadow: '0 32px 80px -40px rgba(0, 0, 0, 0.9)',
        transition: 'border-color 160ms ease',
        '&:focus-within': { borderColor: 'rgba(125, 211, 252, 0.45)' },
      }}
    >
      <InputBase
        multiline
        minRows={3}
        fullWidth
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Describe the app you want to build…"
        inputProps={{ 'aria-label': 'Describe the app you want to build' }}
        sx={{
          alignItems: 'flex-start',
          color: homeTokens.text,
          fontSize: 18,
          lineHeight: 1.5,
          '& textarea::placeholder': { color: homeTokens.textMuted, opacity: 1 },
        }}
      />

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mt: 2 }}
      >
        <TechSelector value={tech} onChange={setTech} />

        <Button
          type="submit"
          variant="contained"
          disabled={!canLaunch}
          endIcon={<Iconify icon="mdi:arrow-right" />}
          sx={{
            bgcolor: homeTokens.accent,
            color: homeTokens.accentText,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: homeTokens.accent, opacity: 0.9 },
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
