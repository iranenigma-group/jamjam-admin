import { Stack, Tooltip, IconButton } from "@mui/material";

import { RouterLink } from "src/routes/components";

import { Iconify } from "../iconify";

/* eslint-disable arrow-body-style */
const TableActionCell = ({
    onEditRow,
    onViewRow,
    confirm,
    hideEdit = false,
    hideDelete = false,
    hideView = true,
    editLink = "",
    viewLink = "",
}) => {
    return (
        <Stack direction="row" alignItems="center">
            {!hideEdit && (
                <Tooltip title="ویرایش" placement="top" arrow>
                    <IconButton
                        color="default"
                        // onClick={onEditRow}
                        LinkComponent={RouterLink}
                        to={editLink}
                    >
                        <Iconify icon="solar:pen-bold" />
                    </IconButton>
                </Tooltip>
            )}

            {!hideView && (
                <Tooltip title="نمایش" placement="top" arrow color="error">
                    <IconButton
                        color="default"
                        // onClick={onViewRow}
                        LinkComponent={RouterLink}
                        to={viewLink}
                    >
                        <Iconify icon="ion:eye-sharp" />
                    </IconButton>
                </Tooltip>
            )}

            {!hideDelete && (
                <Tooltip title="حذف" placement="top" arrow color="error">
                    <IconButton
                        color="default"
                        onClick={confirm.onTrue}
                    >
                        <Iconify icon="solar:trash-bin-trash-bold" sx={{ color: "#f44336" }} />
                    </IconButton>
                </Tooltip>
            )}


        </Stack>
    );
}

export default TableActionCell;