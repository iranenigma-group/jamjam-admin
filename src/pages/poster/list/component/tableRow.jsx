import Button from '@mui/material/Button';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { useBoolean } from 'src/hooks/use-boolean';

import { convertToJalaliDate } from 'src/utils/format-time';

import { Image } from 'src/components/image';
import { usePopover } from 'src/components/custom-popover';
import { ConfirmDialog } from 'src/components/custom-dialog';
import TableActionCell from 'src/components/table/tableActionCell';

// import { UserQuickEditForm } from './user-quick-edit-form';

// ----------------------------------------------------------------------

export function TableDataRow({ row, selected, onEditRow, onSelectRow, onDeleteRow }) {
  const confirm = useBoolean();

  const popover = usePopover();

  const quickEdit = useBoolean();

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>

        <TableCell>
          <Image alt={row.title} src={row.fileUrlUrl} sx={{
            width: 50,
            height: 50,
            borderRadius: 1
          }} />
        </TableCell>

        <TableCell>
          {row?.createdAt && convertToJalaliDate(row?.createdAt, true) || ""}
        </TableCell>

        <TableCell>
          <TableActionCell
            confirm={confirm}
            onEditRow={onEditRow}
            hideEdit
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
