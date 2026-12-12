'use client';

import { useState } from 'react';
import NextLink from 'next/link';
import { useRouter } from 'next/navigation';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';

import { paths } from 'src/routes/paths';

import Iconify from 'src/components/iconify';

import GithubImportField from './github-import-field';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

const GITHUB_IMPORT_ID = 'home-github-import';

const secondaryButtonSx = {
  textTransform: 'none',
  color: homeTokens.textMuted,
  '&:hover': { color: homeTokens.text, bgcolor: 'transparent' },
};

export default function SecondaryActions() {
  const router = useRouter();

  const [importOpen, setImportOpen] = useState(false);

  return (
    <Box sx={{ width: 1 }}>
      <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
        <Button
          variant="text"
          size="small"
          aria-expanded={importOpen}
          aria-controls={GITHUB_IMPORT_ID}
          onClick={() => setImportOpen((open) => !open)}
          startIcon={<Iconify icon="mdi:github" />}
          sx={secondaryButtonSx}
        >
          Import from GitHub
        </Button>

        <Button
          variant="text"
          size="small"
          onClick={() => router.push(`${paths.room.detail('new')}?mode=code`)}
          startIcon={<Iconify icon="mdi:code-tags" />}
          sx={secondaryButtonSx}
        >
          Start with Code
        </Button>

        <Button
          component={NextLink}
          href="#arena"
          variant="text"
          size="small"
          sx={secondaryButtonSx}
        >
          Browse Templates
        </Button>
      </Stack>

      <Collapse in={importOpen}>
        <Box id={GITHUB_IMPORT_ID} sx={{ mt: 2, maxWidth: 560, mx: 'auto', textAlign: 'left' }}>
          <GithubImportField />
        </Box>
      </Collapse>
    </Box>
  );
}
