/* eslint-disable react-hooks/exhaustive-deps */
import { useSearchParams } from 'react-router-dom';
import { useRef , useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import { Stack } from '@mui/material';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import TableBody from '@mui/material/TableBody';
import IconButton from '@mui/material/IconButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';
import { useDebounce } from 'src/hooks/use-debounce';
import { useSetState } from 'src/hooks/use-set-state';

import { USER_STATUS_OPTIONS } from 'src/_mock';
import { DashboardContent } from 'src/layouts/dashboard';
import { getObjects, deleteObject } from 'src/services/objects';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { ConfirmDialog } from 'src/components/custom-dialog';
import VideoSelectBox from 'src/components/videos/selectBox';
import TableLoadingRow from 'src/components/table/table-loading';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import SearchInputComponent from 'src/components/customElement/searchInput';
import {
  useTable,
  TableNoData,
  TableHeadCustom,
  TableSelectedAction,
  TablePaginationCustom,
} from 'src/components/table';

import { TableDataRow } from './tableRow';
import { CONSTANT_DATA } from '../../constans';

// import { UserTableToolbar } from '../user-table-toolbar';
// import { UserTableFiltersResult } from '../user-table-filters-result';

// ----------------------------------------------------------------------

const STATUS_OPTIONS = [{ value: 'all', label: 'All' }, ...USER_STATUS_OPTIONS];

const TABLE_HEAD = [
  { id: 'name', label: 'عنوان' },
  { id: 'video', label: 'محتوا مورد نظر' },
  { id: 'watchTime', label: 'مدت زمان تماشا شده' },
  { id: 'season', label: 'فصول' },
  { id: 'count', label: 'تعداد' },
  { id: '', width: 88 },
];

// ----------------------------------------------------------------------

export function ListView({ listTitle = '' }) {
  const table = useTable();

  const abortRef = useRef(null);

  const router = useRouter();

  const confirm = useBoolean();

  const [SearchParams, setSearchParams] = useSearchParams();

  const [tableData, setTableData] = useState({});
  const [LoadingData, setLoadingData] = useState(true);

  const filters = useSetState({ name: '', role: [], status: 'all' });

  const [SearchText, setSearchText] = useState('');
  const [SelectedVideo, setSelectedVideo] = useState(null);

  const debouncedSearchText = useDebounce(SearchText, 500);

  const handleGetData = useCallback(async () => {
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      setLoadingData(true);
      const { data } = await getObjects(
        {
          page: table.page,
          size: 10,
          search: debouncedSearchText?.trim() || undefined,
          videoId: SelectedVideo?.value || undefined,
        },
        { signal: controller.signal }
      );
      setTableData(data);
    } catch (error) {
      if (
        error?.name === 'AbortError' || // fetch
        error?.code === 'ERR_CANCELED' // axios v1
      )
        return;
      console.log(error);
    } finally {
      if (!controller.signal.aborted) setLoadingData(false);
    }
  }, [table.page, debouncedSearchText, SelectedVideo]);

  const handleDeleteRow = useCallback(
    async (id) => {
      const deleteRow = tableData?.content?.filter((row) => row.id !== id);

      setTableData((old) => ({
        ...old,
        content: deleteRow,
      }));
      try {
        await deleteObject(id);
        handleGetData();
      } catch (error) {
        console.log(error);
      }

      // toast.success('حذف با موفقیت انحام شد!');
    },
    [tableData]
  );

  const handleEditRow = useCallback(
    (id) => {
      router.push(`${CONSTANT_DATA.route.edit(id)}${window?.location.search}`);
    },
    [router]
  );

  const handleFilterStatus = useCallback(
    (event, newValue) => {
      table.onResetPage();
      filters.setState({ status: newValue });
    },
    [filters, table]
  );

  const handleChangeRoute = (type, value) => {
    // console.log({type , value})
    if (type === 'videoId') {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        const v = value?.value;
        if (!v) {
          next.delete('videoLable');
          next.delete(type);
        } else {
          next.set('videoLable', value?.label);
          next.set(type, v);
        }
        return next;
      });
      setSelectedVideo(value);
    }
  };

  useEffect(() => {
    handleGetData();
  }, [handleGetData]);

  useEffect(() => {
    if (SearchParams.get('videoId')) {
      handleChangeRoute('videoId', {
        label: SearchParams.get('videoLable'),
        value: SearchParams.get('videoId'),
      });
    }
  }, [SearchParams.get('videoId')]);

  return (
    <>
      <DashboardContent>
        <CustomBreadcrumbs
          heading={`لیست ${listTitle} ها`}
          action={
            <Button
              component={RouterLink}
              href={paths.dashboard.objects.new}
              variant="contained"
              startIcon={<Iconify icon="mingcute:add-line" />}
            >
              {listTitle} جدید
            </Button>
          }
          sx={{ mb: { xs: 3, md: 5 } }}
        />

        <Card>
          {/* <Tabs
            value={filters.state.status}
            onChange={handleFilterStatus}
            sx={{
              px: 2.5,
              boxShadow: (theme) =>
                `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }}
          >
            {STATUS_OPTIONS.map((tab) => (
              <Tab
                key={tab.value}
                iconPosition="end"
                value={tab.value}
                label={tab.label}
                icon={
                  <Label
                    variant={
                      ((tab.value === 'all' || tab.value === filters.state.status) && 'filled') ||
                      'soft'
                    }
                    color={
                      (tab.value === 'active' && 'success') ||
                      (tab.value === 'pending' && 'warning') ||
                      (tab.value === 'banned' && 'error') ||
                      'default'
                    }
                  >
                    {['active', 'pending', 'banned', 'rejected'].includes(tab.value)
                      ? tableData.filter((user) => user.status === tab.value).length
                      : tableData.length}
                  </Label>
                }
              />
            ))}
          </Tabs> */}

          {/* <UserTableToolbar
            filters={filters}
            onResetPage={table.onResetPage}
            options={{ roles: _roles }}
          />

          {canReset && (
            <UserTableFiltersResult
              filters={filters}
              totalResults={dataFiltered.length}
              onResetPage={table.onResetPage}
              sx={{ p: 2.5, pt: 0 }}
            />
          )} */}

          <Stack direction="row" gap={1} p={2} sx={{ width: '100%' }}>
            <SearchInputComponent
              value={SearchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                table.onResetPage();
              }}
              placeholder="جستجو ..."
              refetchData={handleGetData}
            />
            <VideoSelectBox
              useStateMode
              // setSelectedValue={setSelectedVideo}
              setSelectedValue={(newValue) => handleChangeRoute('videoId', newValue)}
              selectedValue={SelectedVideo}
              disableClearable={false}
              label="محتوای مورد نظر"
              sx={{
                minWidth: '320px',
              }}
            />
          </Stack>

          <Box sx={{ position: 'relative' }}>
            <TableSelectedAction
              dense={table.dense}
              numSelected={table.selected.length}
              rowCount={tableData?.content?.length}
              // onSelectAllRows={(checked) =>
              //   table.onSelectAllRows(
              //     checked,
              //     dataFiltered.map((row) => row.id)
              //   )
              // }
              action={
                <Tooltip title="Delete">
                  <IconButton color="primary" onClick={confirm.onTrue}>
                    <Iconify icon="solar:trash-bin-trash-bold" />
                  </IconButton>
                </Tooltip>
              }
            />

            <Scrollbar>
              <Table size={table.dense ? 'small' : 'medium'} sx={{ minWidth: 960 }}>
                <TableHeadCustom
                  order={table.order}
                  orderBy={table.orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={tableData?.content?.length}
                  numSelected={table.selected.length}
                  // onSort={table.onSort}
                  // onSelectAllRows={(checked) =>
                  //   table.onSelectAllRows(
                  //     checked,
                  //     dataFiltered.map((row) => row.id)
                  //   )
                  // }
                />

                <TableBody>
                  {LoadingData ? (
                    <TableLoadingRow colCount={TABLE_HEAD?.length} />
                  ) : (
                    <>
                      {tableData?.content?.map((row) => (
                        <TableDataRow
                          key={row.id}
                          row={row}
                          selected={table.selected.includes(row.id)}
                          onSelectRow={() => table.onSelectRow(row.id)}
                          onDeleteRow={() => handleDeleteRow(row.id)}
                          onEditRow={() => handleEditRow(row.id)}
                        />
                      ))}

                      {/* <TableEmptyRows
                        height={table.dense ? 56 : 56 + 20}
                        emptyRows={emptyRows(table.page, table.rowsPerPage, dataFiltered.length)}
                      /> */}

                      <TableNoData notFound={tableData?.totalElements === 0} />
                    </>
                  )}
                </TableBody>
              </Table>
            </Scrollbar>
          </Box>

          <TablePaginationCustom
            page={table.page || 0}
            dense={table.dense}
            count={tableData?.totalElements || 0}
            rowsPerPage={10}
            onPageChange={table.onChangePage}
            // onChangeDense={table.onChangeDense}
            onRowsPerPageChange={table.onChangeRowsPerPage}
          />
        </Card>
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

export default ListView;
