

import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { Stack, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { convertToJalaliDate } from 'src/utils/format-time';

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

        <TableCell
          onClick={onEditRow}
        >
          <Stack spacing={2} direction="row" alignItems="center">
            <Image alt={row.title} src={row.posterUrl} sx={{
              width: 50,
              height: 50,
              borderRadius: 1
            }} />

            <Stack sx={{ typography: 'body2', width: "calc(100% - 66px)", alignItems: 'flex-start', color: "var(--palette-text-primary)" }}>
              <Typography color='inherit' sx={{ cursor: 'pointer', color: "inherit", textDecoration: "none", fontSize: 14 }}>
                {row.title}
              </Typography>
            </Stack>
          </Stack>
        </TableCell>

        <TableCell>
          <Typography variant='body2' sx={{
            cursor: "pointer"
          }}

            onClick={onEditRow}>

            {row?.choice?.length || 0}
          </Typography>
        </TableCell>

        <TableCell>
          {row?.createdAt && convertToJalaliDate(row?.createdAt) || ""}
        </TableCell>


        <TableCell>
          <TableActionCell
            confirm={confirm}
            onEditRow={onEditRow}
            editLink={CONSTANT_DATA?.route?.edit?.(row?.id)}
          />
        </TableCell>
      </TableRow >

      {/* <UserQuickEditForm currentUser={row} open={quickEdit.value} onClose={quickEdit.onFalse} /> */}

      < ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="حذف"
        content="آیا از حذف آیتم انتخاب شده مطمئن هستید؟"
        action={
          <Button variant="contained" color="error" onClick={onDeleteRow} >
            حذف
          </Button >
        }
      />
    </>
  );
}
