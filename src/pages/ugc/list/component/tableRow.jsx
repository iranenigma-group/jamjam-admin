
import { Link } from 'react-router-dom';

import Button from '@mui/material/Button';
import { Typography } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';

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

            {row.title}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography
            component={Link}
            to={paths.dashboard.user.edit(row?.user?.id || "")}
            sx={{
              color: (theme) => theme?.palette?.text?.primary,
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            {row?.user?.username || ""}
          </Typography>
        </TableCell>

        <TableCell>
          <Typography
            component={Link}
            to={paths.dashboard.video.edit(row?.video?.id || "")}
            sx={{
              color: (theme) => theme?.palette?.text?.primary,
              textDecoration: "none",
              fontSize: 14,
            }}
          >
            {row?.video?.title || ""}
          </Typography>
        </TableCell>


        <TableCell>
          <TableActionCell
            confirm={confirm}
            onEditRow={onEditRow}
            onViewRow={onEditRow}
            hideView={false}
            hideDelete
            hideEdit
            viewLink={CONSTANT_DATA?.route?.show?.(row?.id)}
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
