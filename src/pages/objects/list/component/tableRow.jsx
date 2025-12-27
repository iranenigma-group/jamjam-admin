import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { useBoolean } from 'src/hooks/use-boolean';

import { secondsToTimerFormat } from 'src/utils/format-time';

import { Image } from 'src/components/image';
import { ConfirmDialog } from 'src/components/custom-dialog';
import TableActionCell from 'src/components/table/tableActionCell';

import { CONSTANT_DATA } from '../../constans';


// ----------------------------------------------------------------------

export function TableDataRow({ row, selected, onEditRow, onSelectRow, onDeleteRow }) {
  const confirm = useBoolean();

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>

        <TableCell>
          <Stack spacing={2} direction="row" alignItems="center">
            <Image alt={row.title} src={row.posterUrl} sx={{
              width: 50,
              height: 50,
              borderRadius: 1
            }} />

            <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
              <Link color="inherit" onClick={onEditRow} sx={{ cursor: 'pointer' }}>
                {row.title}
              </Link>
            </Stack>
          </Stack>
        </TableCell>

        <TableCell>
          {row?.video?.title}
        </TableCell>

        <TableCell>
          {secondsToTimerFormat(row?.watchTime || 0)}
        </TableCell>

        <TableCell>
          {row?.season?.title || row?.season?.name || "---"}
        </TableCell>

        <TableCell>
          {row?.count}
        </TableCell>

        <TableCell>
          <TableActionCell
            confirm={confirm}
            onEditRow={onEditRow}
            editLink={`${CONSTANT_DATA.route.edit(row?.id)}${window?.location.search}`}
          />
        </TableCell>
      </TableRow>

      {/* <UserQuickEditForm currentUser={row} open={quickEdit.value} onClose={quickEdit.onFalse} /> */}

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="حذف"
        content="آیا از حذف آیتم انتخاب شده مطمئن هستید؟"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow}>
            حذف
          </Button>
        }
      />
    </>
  );
}
