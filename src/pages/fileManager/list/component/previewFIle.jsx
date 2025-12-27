import { useMemo } from "react";

import { Box, Button, Dialog, DialogTitle, DialogActions, DialogContent } from "@mui/material";

import { findFileTypeByUrl } from "src/utils/helper";

import { Image } from "src/components/image";

const PreviewFileDialog = ({
    file = {},
    open,
    onClose,
    onCreate,
    onUpdate,
    folderName,
    onChangeFolderName,
    refetch,
    withOutModal = false,
    goToAnotherTab,
    ...other
}) => {


    const fileType = useMemo(() => file && findFileTypeByUrl(file?.fileAddressUrl), [file])


    return (
        <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose} {...other}>
            <DialogTitle sx={{ p: (theme) => theme.spacing(3, 3, 2, 3) }}> {file?.fileName} </DialogTitle>

            <DialogContent dividers sx={{ pt: 1, pb: 0, border: 'none' }}>
                {(() => {
                    if (file?.fileAddressUrl.search(".mp3") > -1) {
                        return (
                            <Image
                                alt="cover"
                                src="/images/musicThumb.jpg"
                                ratio="4/3"
                            />
                        )
                    } if (fileType === "video") {
                        return (
                            <Box
                                sx={{
                                    position: "relative",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}
                            >
                                <Box
                                    component="video"
                                    src={file?.fileAddressUrl}
                                    sx={{
                                        width: "100%",
                                    }}
                                    controls
                                >
                                    <source src={file?.fileAddressUrl} />
                                </Box>
                            </Box>
                        )
                    } if (file?.fileAddressUrl.search(".apk") > -1) {
                        return (
                            <Image
                                alt="cover"
                                src="/images/apk-file.png"
                                ratio="4/3"
                            />
                        )
                    }

                    return (
                        <Image
                            alt="cover"
                            // src={`${STORAGE_LINK}/${path}`}
                            src={`${file?.fileAddressUrl}`}
                            ratio="4/3"
                        />
                    )

                })()}

            </DialogContent>

            <DialogActions>
                <Button
                    variant="contained"
                    onClick={onClose}
                >
                    بستن
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default PreviewFileDialog;