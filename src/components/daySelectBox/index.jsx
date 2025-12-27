import { useState } from "react";

import { Stack } from "@mui/material";

import { useDebounce } from "src/hooks/use-debounce";

import { Field } from "../hook-form";


const DAY_OF_WEEK_OBJ = {
    saturday: {
        label: "شنبه",
        value: "Saturday",
    },
    sunday: {
        label: "یک‌شنبه",
        value: "Sunday",
    },
    monday: {
        label: "دوشنبه",
        value: "Monday",
    },
    tuesday: {
        label: "سه‌شنبه",
        value: "Tuesday",
    },
    wednesday: {
        label: "چهارشنبه",
        value: "Wednesday",
    },
    thursday: {
        label: "پنج‌شنبه",
        value: "Thursday",
    },
    friday: {
        label: "جمعه",
        value: "Friday",
    },
};


export const daySelectConvertDataToOptionJustText = (option = []) =>
    option.map(item => DAY_OF_WEEK_OBJ[item?.toLowerCase()]);

export const daySelectConvertDataToValue = (item) =>
({
    label: item?.username,
    value: item?.id
})

const DaySelectBox = ({
    name = "",
    label = "",
    helperText = "",
    showAddBtn = false,
    ...other
}) => {


    const [DataArr, setDataArr] = useState(Object.values(DAY_OF_WEEK_OBJ))
    const [LoadingData, setLoadingData] = useState(false)
    const [InputValue, setInputValue] = useState("")

    const debounceInputValue = useDebounce(InputValue)

    return (
        <Stack direction="row" gap={1}>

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


        </Stack>
    );
}

export default DaySelectBox;