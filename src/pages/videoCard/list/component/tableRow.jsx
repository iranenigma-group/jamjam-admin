
import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { useBoolean } from 'src/hooks/use-boolean';

import { convertSecondToTime } from 'src/utils/helper';
import { convertToJalaliDate } from 'src/utils/format-time';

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
          <Typography variant='body2' sx={{
            cursor: "pointer"
          }}

            onClick={onEditRow}>

            {row?.title}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography variant='body2' sx={{
            cursor: "pointer"
          }}

            onClick={onEditRow}>

            {row?.object?.title}
          </Typography>
        </TableCell>

        <TableCell>
          {convertSecondToTime(row?.timestampSeconds || row?.timestampInput)}
        </TableCell>


        <TableCell>
          {row?.createdAt && convertToJalaliDate(row?.createdAt, true) || ""}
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
