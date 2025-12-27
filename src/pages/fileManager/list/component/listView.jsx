/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Grid, Stack, Skeleton, Pagination } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useDebounce } from 'src/hooks/use-debounce';
import { useSetState } from 'src/hooks/use-set-state';

import { FILE_TYPE_OBJ } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';
import { getFileManagers, deleteFileManager } from 'src/services/fileManager';

import { Iconify } from 'src/components/iconify';
import {
  useTable,
} from 'src/components/table';
import { EmptyContent } from 'src/components/empty-content';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import FileTypeSelectBox from 'src/components/fileManager/typeSelectBox';
import SearchInputComponent from 'src/components/customElement/searchInput';

import FileCard from './fileCard';
import PreviewFileDialog from './previewFIle';
import { FileManagerNewFileDialog } from './uploadFileModal';


// ----------------------------------------------------------------------

export function ListView({
  listTitle = ""
}) {
  const table = useTable();

  const router = useRouter();

  const confirm = useBoolean();
  const upload = useBoolean();
  const preview = useBoolean();


  const [tableData, setTableData] = useState({});
  const [LoadingData, setLoadingData] = useState(true)

  const filters = useSetState({ name: '', role: [], status: 'all' });

  const [SelectedFile, setSelectedFile] = useState(null)

  const [SearchText, setSearchText] = useState("");

  const debouncedSearchText = useDebounce(SearchText, 500);

  const [FileTypeVal, setFileTypeVal] = useState(null)

  const handleGetData = useCallback(async (showLoading = true) => {

    try {
      if (showLoading) setLoadingData(true)
      const { data } = await getFileManagers({
        page: table.page,
        size: 16,
        search: debouncedSearchText || undefined,
        type: FileTypeVal?.value || undefined

      });
      setTableData(data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingData(false)
    }

  }, [table.page, debouncedSearchText, FileTypeVal]);

  const handleDeleteRow = useCallback(
    async (id) => {
      const deleteRow = tableData?.content?.filter((row) => row.id !== id);

      setTableData(old => ({
        ...old,
        content: deleteRow
      }));
      try {
        await deleteFileManager(id)
        handleGetData(false);
      } catch (error) {
        console.log(error)
      }

      // toast.success('حذف با موفقیت انحام شد!');

    },
    [tableData]
  );


  const handleShowPreviewModal = (file) => {
    preview.onTrue();
    setSelectedFile(file)
  }

  useEffect(() => { handleGetData() }, [handleGetData])

  return (
    <>

      <FileManagerNewFileDialog open={upload.value} onClose={upload.onFalse} refetch={handleGetData} />
      <PreviewFileDialog open={preview.value} onClose={() => { preview.onFalse(); setSelectedFile(null) }} file={SelectedFile} />


      <DashboardContent>
        <CustomBreadcrumbs
          heading={`لیست ${listTitle}`}
          action={
            <Button
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
              sx={{ cursor: "pointer" }}
              onClick={upload.onTrue}
            >
              {listTitle} جدید
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Stack direction="row" p={2} gap={2} justifyContent="space-between">
          <SearchInputComponent
            value={SearchText}
            onChange={e => { setSearchText(e.target.value); table.onResetPage() }}
            placeholder='جستجو ...'
            refetchData={handleGetData}
          />

          <FileTypeSelectBox
            DataArr={Object.values(FILE_TYPE_OBJ)}
            label='نوع فایل'
            setValue={(value) => setFileTypeVal(value)}
            value={FileTypeVal}
            sx={{
              width: 200
            }}
          />
        </Stack>

        <Box sx={{ position: 'relative' }}>

          <Grid container spacing={3} mt={2}>
            {(LoadingData ? [...Array(12)] : tableData?.content)?.map((row, index) =>
              row ? (
                <Grid key={row.id} item xs={12} sm={6} md={3}>
                  <FileCard
                    post={row}
                    index={index}
                    showFooter
                    showPreview={handleShowPreviewModal}
                    onDelete={() => handleDeleteRow(row.id)}
                  />
                </Grid>
              ) : (
                <Grid key={index} item xs={12} sm={6} md={3}>
                  <Skeleton width="100%" height={180} key={index} />
                </Grid>
              )
            )}

          </Grid>

          {(!LoadingData && tableData?.totalElements === 0) && (
            <EmptyContent filled sx={{ py: 10 }} />
          )}


          <Box sx={{ mb: 5, mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Pagination
              count={tableData?.totalPages || 1}
              color="primary"
              page={table.page + 1}
              onChange={(e, page) => table.setPage(page - 1)}
            />
          </Box>


        </Box>

      </DashboardContent>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Delete"
        content={
          <>
            آیا از حذف <strong> {table.selected.length} </strong> مطمئن هستید؟
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              // handleDeleteRows();
              confirm.onFalse();
            }}
          >
            حذف
          </Button>
        }
      />
    </>
  );
}

export default ListView