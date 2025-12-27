import { Skeleton, TableRow, TableCell } from "@mui/material";

const TableLoadingRow = ({
    colCount = 1,
    rowCount = 10,
}) => (
    Array(rowCount).fill("").map((_, index) =>
        <TableRow key={`table-row-${index}`}>
            {Array(colCount).fill("").map((__, index1) =>
                <TableCell key={`tableLoading-${index}-${index1}`}>
                    <Skeleton variant="text" width={100} height={20} />
                </TableCell>
            )}
        </TableRow>
    )
)

export default TableLoadingRow;