import { useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { useFileUploader } from 'src/hooks/useFileUploader';

import { useUpload } from 'src/contexts/uploadContext';

import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function FileManagerNewFileDialog({
  open,
  onClose,
  onCreate,
  onUpdate,
  folderName,
  onChangeFolderName,
  refetch,
  withOutModal = false,
  goToAnotherTab,
  title = 'آپلود فایل',
  ...other
}) {
  const [files, setFiles] = useState('');

  const { uploading, progress } = useUpload();
  const uploadFile = useFileUploader();

  useEffect(() => {
    if (!open) {
      setFiles('');
    }
  }, [open]);

  const handleDrop = useCallback(
    (acceptedFiles) => {
      // setFiles([...files, ...acceptedFiles]);
      setFiles(acceptedFiles[0]);
    },
    []
  );

  const handleUpload = () => {
    uploadFile(files, refetch)
    onClose();
    goToAnotherTab?.();
    console.info('ON UPLOAD');
  };

  const handleRemoveFile = (inputFile) => {
    const filtered = files.filter((file) => file !== inputFile);
    setFiles(filtered);
  };

  const handleRemoveAllFiles = () => {
    setFiles('');
  };

  if (withOutModal) {
    return (
      <Stack gap={3} maxWidth="sm" sx={{ width: "100%" }}>
        <Upload value={files} onDrop={handleDrop} onRemove={handleRemoveFile} onDelete={handleRemoveFile} />

        <Stack direction="row" gap={2} justifyContent="end">
          <Button
            variant="contained"
            startIcon={<Iconify icon="eva:cloud-upload-fill" />}
            onClick={handleUpload}
            disabled={!files || uploading}
          >
            آپلود
          </Button>

          {!!files && (
            <Button variant="outlined" color="inherit" onClick={handleRemoveAllFiles}>
              پاک کردن
            </Button>
          )}
        </Stack>

      </Stack>
    )
  }

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose} {...other}>
      <DialogTitle sx={{ p: (theme) => theme.spacing(3, 3, 2, 3) }}> {title} </DialogTitle>

      <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
        {(onCreate || onUpdate) && (
          <TextField
            fullWidth
            label="Folder name"
            value={folderName}
            onChange={onChangeFolderName}
            sx={{ mb: 3 }}
          />
        )}
        <Upload value={files} onDrop={handleDrop} onRemove={handleRemoveFile} onDelete={handleRemoveFile} />

      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          startIcon={<Iconify icon="eva:cloud-upload-fill" />}
          onClick={handleUpload}
          disabled={!files || uploading}
        >
          آپلود
        </Button>

        {!!files && (
          <Button variant="outlined" color="inherit" onClick={handleRemoveAllFiles}>
            پاک کردن
          </Button>
        )}

        {(onCreate || onUpdate) && (
          <Stack direction="row" justifyContent="flex-end" flexGrow={1}>
            <Button variant="soft" onClick={onCreate || onUpdate}>
              {onUpdate ? 'Save' : 'Create'}
            </Button>
          </Stack>
        )}
      </DialogActions>
    </Dialog>
  );
}
