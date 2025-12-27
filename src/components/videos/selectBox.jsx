import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";

import { Stack, Button, Tooltip } from "@mui/material";

import { paths } from "src/routes/paths";

import { useDebounce } from "src/hooks/use-debounce";

import { getVideos } from "src/services/video";

import { Iconify } from "../iconify";
import { Field } from "../hook-form";



export const videoConvertDataToOption = (option = []) =>
    option.map(item => ({
        label: item?.title,
        value: item?.id
    }));

export const videoConvertDataToValue = (item) =>
({
    label: item?.title,
    value: item?.id
});

const VideoSelectBox = ({
    name = "",
    label = "",
    helperText = "",
    showAddBtn = false,
    useStateMode = false,
    setSelectedValue = () => null,
    selectedValue,
    ...other
}) => {


    const [DataArr, setDataArr] = useState([])
    const [LoadingData, setLoadingData] = useState(true)
    const [InputValue, setInputValue] = useState("")

    const debounceInputValue = useDebounce(InputValue)

    const handleGetData = useCallback(async () => {


        try {

            setLoadingData(true)

            const { data } = await getVideos({
                size: 50,
                search: debounceInputValue || undefined
            })

            const helpArr = [];

            for (let i = 0; i < data?.content?.length; i += 1) {
                const element = data?.content[i];
                helpArr.push({
                    label: element?.title || element?.name,
                    value: element?.id,
                })
            }


            setDataArr(helpArr)

        } catch (error) {
            console.log(error)
            setDataArr([])
        } finally {
            setLoadingData(false)
        }

    }, [debounceInputValue])

    useEffect(() => {
        handleGetData();
    }, [handleGetData]);

    return (
        <Stack direction="row" gap={1}>

            {useStateMode ?

                <Field.Autocomplete
                    label={label}
                    loading={LoadingData}
                    options={DataArr.map((option) => option)}
                    onChangeInput={(value) => setInputValue(value)}
                    sx={{
                        flex: 1
                    }}
                    onChange={(e, newValue) => setSelectedValue(newValue)}
                    value={selectedValue}
                    useStateMode
                    {...other}
                />
                :

                <Field.Autocomplete
                    name={name}
                    label={label}
                    loading={LoadingData}
                    options={DataArr.map((option) => option)}
                    onChangeInput={(value) => setInputValue(value)}
                    sx={{
                        flex: 1
                    }}
                    {...other}
                />
            }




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

export default VideoSelectBox;