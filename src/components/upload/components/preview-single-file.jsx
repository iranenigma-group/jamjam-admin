/* eslint-disable jsx-a11y/media-has-caption */
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';

import { findFileTypeByUrl } from 'src/utils/helper';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from '../../iconify';

// ----------------------------------------------------------------------

export function SingleFilePreview({ file }) {
  const fileName = typeof file === 'string' ? file : file.name;

  const previewUrl = typeof file === 'string' ? file : URL.createObjectURL(file);

  const fileType = typeof file === 'string' ? findFileTypeByUrl(file) : findFileTypeByUrl(file?.type)

  return (
    <Box
      sx={{
        p: 1,
        top: 0,
        left: 0,
        width: 1,
        height: 1,
        position: 'absolute',
      }}
    >
      {fileType === "image" && (
        <Box
          component="img"
          alt={fileName}
          src={previewUrl}
          sx={{
            width: 1,
            height: 1,
            borderRadius: 1,
            objectFit: 'cover',
          }}
        />
      )}
      {fileType === "video" && (
        <video
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        >
          <source src={previewUrl} />
        </video>
      )}

    </Box>
  );
}

// ----------------------------------------------------------------------

export function DeleteButton({ sx, ...other }) {
  return (
    <IconButton
      size="small"
      sx={{
        top: 16,
        right: 16,
        zIndex: 9,
        position: 'absolute',
        color: (theme) => varAlpha(theme.vars.palette.common.whiteChannel, 0.8),
        bgcolor: (theme) => varAlpha(theme.vars.palette.grey['900Channel'], 0.72),
        '&:hover': { bgcolor: (theme) => varAlpha(theme.vars.palette.grey['900Channel'], 0.48) },
        ...sx,
      }}
      {...other}
    >
      <Iconify icon="mingcute:close-line" width={18} />
    </IconButton>
  );
}
