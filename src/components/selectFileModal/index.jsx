/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";

import { TabList, TabPanel, TabContext } from "@mui/lab";
import { Tab, Box, Card, Modal, Stack, Button, Typography } from "@mui/material";

import { findFileTypeByUrl } from "src/utils/helper";

import { FileManagerNewFileDialog } from "src/pages/fileManager/list/component/uploadFileModal";

import { Image } from "../image";
import { Iconify } from "../iconify";
import ListFilesComponent from "./list";


const SelectFileComponent = ({
    setFile = () => null,
    file,
    name,
    width,
    label = "انتخاب فایل",
    multiple = false,
    imageSx = {},
    boxSx = {},
    cardSx = {},
    boxHeight = "190px"
}) => {


    const { control, setValue, watch } = useFormContext();  // Access form context

    const [TabValue, setTabValue] = useState('1')
    const [SelectedImage, setSelectedImage] = useState(multiple ? [] : {
        id: -1,
        fileAddressUrl: "",
        fileUrl: "",
        ...file
    })

    const [ShowModal, setShowModal] = useState(false);
    const [ShowSelectedImage, setShowSelectedImage] = useState(false);

    const formFile = watch(name);

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedImage({
            id: -1,
            path: ""
        })
    }

    const handleSetSelectedFile = () => {
        setValue(name, SelectedImage);
        setFile(SelectedImage)
        setShowSelectedImage(true);
        setShowModal(false);
    }


    const handleGoToTab = (tabIndex = "2") => {
        setTabValue(tabIndex)
    }

    useEffect(() => {
        if (multiple) {
            setSelectedImage([])
            setValue(name, []);
        } else {

            setSelectedImage({
                id: -1,
                path: ""
            })
            setValue(name, { id: -1, path: "" });
        }
    }, [TabValue, multiple])

    return (
        <>

            <Modal
                open={ShowModal}
                onClose={handleCloseModal}
                sx={{
                    p: 6
                }}
            >
                <Box
                    sx={{
                        height: "100%",
                        // bgcolor: "#fff",
                        bgcolor: "background.neutral",
                        borderRadius: 1,
                        overflowY: 'auto',
                        p: 1
                    }}
                >
                    <TabContext value={TabValue}>

                        <Box sx={{ px: 3, bgcolor: 'background.neutral' }}>
                            <TabList onChange={(e, value) => setTabValue(value)}>
                                <Tab disableRipple value="1" label="بارگزاری فایل" />
                                <Tab
                                    disableRipple
                                    value="2"
                                    label="لیست فایل"
                                    sx={{ '& .MuiTab-wrapper': { whiteSpace: 'nowrap' } }}
                                />
                            </TabList>
                        </Box>

                        <TabPanel value="1" sx={{ height: "90%", }}>
                            <Box
                                sx={{
                                    height: "100%",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >

                                <FileManagerNewFileDialog
                                    inTabModal
                                    open
                                    withOutModal
                                    // closeAfterUpload
                                    // closeModal={handleCloseAddFileModal}
                                    // getList={getAllPosts}
                                    refetch={handleGoToTab}
                                />
                            </Box>

                        </TabPanel>

                        <TabPanel value="2">
                            <Box
                                sx={{
                                    height: "90%",
                                    position: "relative",
                                    mt: 1,
                                }}
                            >
                                <ListFilesComponent setFile={setSelectedImage} multiple={multiple} handleSetSelectedFile={handleSetSelectedFile} />

                                <Button
                                    disabled={SelectedImage?.id === -1}
                                    variant="contained"
                                    onClick={handleSetSelectedFile}
                                    sx={{
                                        position: "absolute",
                                        top: -42,
                                        right: 10,

                                    }}

                                >
                                    انتخاب
                                </Button>

                            </Box>

                        </TabPanel>


                    </TabContext>
                </Box>
            </Modal>

            <Card
                onClick={() => setShowModal(true)}
                sx={{
                    width: width || "100%",
                    // height: "150px",
                    borderRadius: 1,
                    p: .8,
                    mx: 'auto',
                    mb: 1.5,
                    ...cardSx
                }}
            >

                <Box
                    sx={{
                        height: boxHeight,
                        borderRadius: .5,
                        cursor: "pointer",
                        ...boxSx
                    }}
                >
                    {multiple ?
                        <>
                            {SelectedImage?.length > 0 ?
                                <Stack
                                    alignItems="center"
                                    justifyContent="center"
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        // color: 'common.white',
                                        bgcolor: 'grey.100',
                                    }}
                                >
                                    <Iconify icon='majesticons:image-plus-line'
                                        sx={{
                                            fontSize: 46
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontWeight: 500,
                                            mt: 1,
                                        }}
                                    >
                                        {SelectedImage?.length} فایل انتخاب شده است
                                    </Typography>

                                </Stack>
                                :

                                <Stack
                                    alignItems="center"
                                    justifyContent="center"
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        // color: 'common.white',
                                        bgcolor: 'background.neutral',
                                    }}
                                >
                                    <Iconify icon='majesticons:image-plus-line'
                                        sx={{
                                            fontSize: 46
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontWeight: 500,
                                            mt: 1,
                                        }}
                                    >
                                        {label}
                                    </Typography>

                                </Stack>


                            }
                        </>
                        :
                        <>
                            {(SelectedImage?.fileAddressUrl || SelectedImage?.fileAddressUrl || file?.fileAddressUrl || formFile?.fileAddressUrl) ?
                                <>
                                    {findFileTypeByUrl(SelectedImage?.fileAddressUrl || SelectedImage?.fileAddressUrl || file?.fileAddressUrl || formFile?.fileAddressUrl) === "image" && (
                                        <Image
                                            alt="cover"
                                            // src={handleGenerateImageLink(SelectedImage?.path || file?.path)}
                                            src={(SelectedImage?.fileAddressUrl || SelectedImage?.fileAddressUrl || file?.fileAddressUrl || formFile?.fileAddressUrl)}
                                            sx={{
                                                height: "100%",
                                                maxHeight: "350px",
                                                '& .wrapper': {
                                                    width: "100%",
                                                    // maxWidth: "300px",
                                                    height: "100%",
                                                    backgroundSize: "cover"
                                                },
                                                '& .wrapper img': {
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover"
                                                },

                                                ...imageSx

                                            }} />
                                    )}
                                    {findFileTypeByUrl(SelectedImage?.fileAddressUrl || file?.fileAddressUrl || formFile?.fileAddressUrl) === "video" && (
                                        <video
                                            preload
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover"
                                            }}
                                        >
                                            <source src={SelectedImage?.fileAddressUrl || file?.fileAddressUrl || formFile?.fileAddressUrl} />
                                        </video>
                                    )}

                                </>
                                :

                                <Stack
                                    alignItems="center"
                                    justifyContent="center"
                                    sx={{
                                        height: "100%",
                                        textAlign: "center",
                                        // color: 'common.white',
                                        bgcolor: 'background.neutral',
                                    }}
                                >
                                    <Iconify icon='majesticons:image-plus-line'
                                        sx={{
                                            fontSize: 46
                                        }}
                                    />

                                    <Typography
                                        sx={{
                                            fontWeight: 500,
                                            mt: 1,
                                        }}
                                    >
                                        {label}
                                    </Typography>

                                </Stack>


                            }
                        </>
                    }
                </Box>
            </Card>
        </>
    );
}

export default SelectFileComponent;