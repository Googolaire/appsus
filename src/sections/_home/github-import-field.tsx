'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

import Iconify from 'src/components/iconify';

import { paths } from 'src/routes/paths';

import { homeFieldSx, homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

const GITHUB_REPO_PATTERN = /^(https?:\/\/)?(www\.)?github\.com\/[\w.-]+\/[\w.-]+\/?$/i;

type Props = {
  actionLabel?: string;
};

export default function GithubImportField({ actionLabel = 'Import' }: Props) {
  const router = useRouter();

  const [repoUrl, setRepoUrl] = useState('');

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedUrl = repoUrl.trim();

    if (!GITHUB_REPO_PATTERN.test(trimmedUrl)) {
      setError('Enter a repository URL like github.com/owner/repo.');
      return;
    }

    const params = new URLSearchParams({ source: 'github', repo: trimmedUrl });

    router.push(`${paths.room.detail('new')}?${params.toString()}`);
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems="flex-start">
        <TextField
          fullWidth
          size="small"
          value={repoUrl}
          onChange={(event) => {
            setRepoUrl(event.target.value);
            setError(null);
          }}
          placeholder="Paste public GitHub URL..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="mdi:github" width={22} sx={{ color: homeTokens.text }} />
              </InputAdornment>
            ),
          }}
          inputProps={{ 'aria-label': 'GitHub repository URL' }}
          error={Boolean(error)}
          helperText={error}
          sx={{
            ...homeFieldSx,
            '& .MuiFormHelperText-root': { color: homeTokens.textMuted, mx: 0 },
          }}
        />

        <Button
          type="submit"
          variant="contained"
          endIcon={<Iconify icon="mdi:arrow-right" />}
          sx={{
            minHeight: 48,
            px: { xs: 2, sm: 3 },
            borderRadius: 2,
            flexShrink: 0,
            bgcolor: homeTokens.accent,
            color: homeTokens.accentText,
            fontWeight: 700,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: homeTokens.accent, filter: 'brightness(0.94)' },
          }}
        >
          {actionLabel}
        </Button>
      </Stack>
    </Box>
  );
}
