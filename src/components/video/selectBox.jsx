import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

import { Stack, Button, Tooltip } from "@mui/material";

import { paths } from "src/routes/paths";

import { useDebounce } from "src/hooks/use-debounce";

import { getObjects } from "src/services/objects";

import { Iconify } from "../iconify";
import { Field } from "../hook-form";



export const ObjectsConvertDataToOption = (option = []) =>
    option.map(item => ObjectsConvertDataToValue(item));

export const ObjectsConvertDataToValue = (item) =>
({
    label: `${item?.title || item?.name}`,
    extraStartLabel: `${item?.video?.title ? `${item?.video?.title} - ` : ""}`,
    value: item?.id
})

const ObjectSelectBox = ({
    name = "",
    label = "",
    helperText = "",
    showAddBtn = false,
    ...other
}) => {


    const [DataArr, setDataArr] = useState([])
    const [FullData, setFullData] = useState({})
    const [CurrentPage, setCurrentPage] = useState(1)
    const [LoadingData, setLoadingData] = useState(true)
    const [InputValue, setInputValue] = useState("")

    const debounceInputValue = useDebounce(InputValue)

    const handleGetData = useCallback(async () => {


        try {

            setLoadingData(true)

            const { data } = await getObjects({
                size: 50,
                search: debounceInputValue || undefined
            })

            const helpArr = ObjectsConvertDataToOption(data?.content);

            setFullData(data);
            setDataArr(helpArr)

        } catch (error) {
            console.log(error)
            setDataArr([])
        } finally {
            setLoadingData(false)
        }

    }, [debounceInputValue])

    const handleGetMoreData = async () => {


        try {

            setLoadingData(true)

            const { data } = await getObjects({
                size: 50,
                page: CurrentPage - 1,
                search: debounceInputValue || undefined
            })

            const helpArr = ObjectsConvertDataToOption(data?.content);

            setFullData(data);
            setDataArr(old => ([...old, helpArr]))

        } catch (error) {
            console.log(error)
            setDataArr([])
        } finally {
            setLoadingData(false)
        }

    }



    useEffect(() => {
        handleGetData();
    }, [handleGetData]);

    return (
        <Stack direction="row" gap={1}>

            <Field.Autocomplete
                name={name}
                label={label}
                loading={LoadingData}
                options={DataArr.map((option) => option)}
                onChangeInput={(value) => { setInputValue(value); setCurrentPage(1) }}
                hasMore={FullData?.totalElements > DataArr?.length}
                onLoadMore={handleGetMoreData}
                sx={{
                    flex: 1
                }}
                {...other}
            />



            {showAddBtn &&
                <Tooltip title="اضافه کردن محتوا جدید">
                    <Button
                        variant="outlined"
                        LinkComponent={Link}
                        to={paths.dashboard.video.new}
                        target="_blank"
                        sx={{
                            minWidth: 40
                        }}
                    >
                        <Iconify icon="mingcute:add-fill" sx={{ fontSize: 20 }} />

                    </Button>
                </Tooltip>
            }


        </Stack>
    );
}

export default ObjectSelectBox;