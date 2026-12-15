'use client';

import { useState } from 'react';
import type { MouseEvent } from 'react';

import Menu from '@mui/material/Menu';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';

import Iconify from 'src/components/iconify';

import { TECH_OPTIONS } from './home-data';
import { homeTokens } from './home-tokens';

// ----------------------------------------------------------------------

type Props = {
  value: string;
  onChange: (tech: string) => void;
};

export default function TechSelector({ value, onChange }: Props) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const open = Boolean(anchorEl);

  const handleSelect = (tech: string) => {
    onChange(tech);
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Technology: ${value}`}
        onClick={(event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget)}
        startIcon={<Iconify icon="mdi:code-tags" />}
        endIcon={<Iconify icon="mdi:chevron-down" />}
        sx={{
          minHeight: 42,
          px: 1.75,
          textTransform: 'none',
          borderRadius: 999,
          color: homeTokens.text,
          borderColor: homeTokens.borderStrong,
          bgcolor: 'rgba(255, 255, 255, 0.02)',
          '&:hover': { color: homeTokens.text, borderColor: homeTokens.accent, bgcolor: 'rgba(194, 31, 48, 0.12)' },
        }}
      >
        {value}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        PaperProps={{
          sx: {
            mt: 1,
            bgcolor: homeTokens.surfaceRaised,
            border: 1,
            borderColor: homeTokens.border,
            backgroundImage: 'none',
          },
        }}
      >
        {TECH_OPTIONS.map((tech) => (
          <MenuItem
            key={tech}
            selected={tech === value}
            onClick={() => handleSelect(tech)}
            sx={{ fontSize: 14, color: homeTokens.text }}
          >
            {tech}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
