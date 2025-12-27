/* eslint-disable import/no-named-as-default */
/* eslint-disable import/no-named-as-default-member */
import { useState, useEffect, useCallback } from "react";

import { Box, Grid, Stack, Skeleton, Pagination } from "@mui/material";

import { useDebounce } from "src/hooks/use-debounce";

import { FILE_TYPE_OBJ } from "src/config-global";
import { getFileManagers } from "src/services/fileManager";
import FileCard from "src/pages/fileManager/list/component/fileCard";

import { EmptyContent } from "src/components/empty-content";
import FileTypeSelectBox from "src/components/fileManager/typeSelectBox";
import SearchInputComponent from "src/components/customElement/searchInput";

const ListFilesComponent = ({
    fileValue,
    setFile,
    multiple = false,
    handleSetSelectedFile = () => null
}) => {

    const [Loading, setLoading] = useState(true)
    const [ListData, setListData] = useState({})
    const [CurrentPage, setCurrentPage] = useState(1);
    const [SelectedIndex, setSelectedIndex] = useState(multiple ? [] : -1)

    const [SearchText, setSearchText] = useState("");

    const debouncedSearchText = useDebounce(SearchText, 500);

    const [FileTypeVal, setFileTypeVal] = useState(null)

    const getAllPosts = useCallback(async () => {
        setLoading(true)
        try {
            const { data } = await getFileManagers({
                page: CurrentPage - 1,
                size: 18,
                search: debouncedSearchText || undefined,
                type: FileTypeVal?.value || undefined
            });

            setListData(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false)
        }
    }, [CurrentPage, debouncedSearchText, FileTypeVal]);


    const handleSelectFileCard = (file, index) => {
        console.log({
            file, index, multiple
        })
        if (multiple) {
            setFile(old => {

                const oldFiles = old || [];

                const selected = oldFiles.findIndex((item) => item?.id === file?.id);

                if (selected > -1) {
                    return oldFiles.filter((item) => item?.id !== file?.id);
                }

                return [...oldFiles, file];
            })
            setSelectedIndex(old => {

                const oldIndexes = old || [];

                const selected = oldIndexes.findIndex((item) => item === file?.id);

                if (selected > -1) {
                    return oldIndexes.filter((item) => item !== file?.id);
                }

                return [...oldIndexes, file?.id];
            })

        } else {
            setFile(file)
            setSelectedIndex(file?.id)
        }
    }

    useEffect(() => {
        getAllPosts();
    }, [getAllPosts]);

    return (
        <>

            <Stack direction="row" mb={2} pt={2} gap={2} justifyContent="space-between">
                <SearchInputComponent
                    value={SearchText}
                    onChange={e => { setSearchText(e.target.value); setCurrentPage(1) }}
                    placeholder='جستجو ...'
                    refetchData={getAllPosts}
                />

                <FileTypeSelectBox
                    DataArr={Object.values(FILE_TYPE_OBJ)}
                    label='نوع فایل'
                    setValue={(value) => setFileTypeVal(value)}
                    value={FileTypeVal}
                    sx={{
                        width: 200
                    }}
                />
            </Stack>

            <Grid container spacing={3}>
                {(Loading ? [...Array(12)] : ListData?.content)?.map((row, index) =>
                    row ? (
                        // <Grid key={row.id} item xs={12} sm={6} md={(index === 0 && 6) || 3}>
                        <Grid key={row.id} item xs={12} sm={6} md={2}>

                            <FileCard
                                post={row}
                                index={index}
                                clicked={multiple ? SelectedIndex?.indexOf(row?.id) > -1 : SelectedIndex === row?.id}
                                setFile={setFile}
                                onClick={handleSelectFileCard}
                                clickable
                                doubleClick={handleSetSelectedFile}
                            />

                        </Grid>
                    ) : (
                        <Grid key={index} item xs={12} sm={6} md={3}>
                            <Skeleton width="100%" height={180} key={index} />
                        </Grid>
                    )
                )}

            </Grid>
            {(!Loading && ListData?.totalElements === 0) &&
                <EmptyContent filled sx={{ py: 10, mt: 4 }} />
            }

            <Box sx={{ mb: 5, mt: 3, display: 'flex', justifyContent: 'center' }}>
                <Pagination
                    count={ListData?.totalPages || 0}
                    color="primary"
                    page={CurrentPage}
                    onChange={(e, page) => setCurrentPage(page)}
                />
            </Box>
        </>
    );
}

export default ListFilesComponent;