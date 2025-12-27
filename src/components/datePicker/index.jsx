/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable react/prop-types */
/* eslint-disable prefer-template */
/* eslint-disable camelcase */
/* eslint-disable arrow-body-style */
import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import TimePicker from "react-multi-date-picker/plugins/time_picker";

import { TextField } from "@mui/material";

const DatePickerComponent = ({
    value,
    onChange = () => null,
    placeholder = "",
    inputClassName = "",
    style = {},
    textFieldProps = {},
    withTime = false,
    ...other
}) => {
    return (
        <DatePicker
            containerClassName=""
            // inputClass={"siteTempInput" + (inputClassName ? ` ${inputClassName}` : "")}
            calendar={persian}
            locale={persian_fa}
            value={value}
            // placeholder={placeholder}
            // onChange={onChange}
            onChange={(newValue) => onChange(newValue?.toDate?.().toString())}
            containerStyle={{
                width: "100%"
            }}
            render={(value1, openCalendar) => (
                <TextField
                    onClick={openCalendar}
                    value={value1 || ""}
                    placeholder={placeholder}
                    className={"siteTempInput" + (inputClassName ? ` ${inputClassName}` : "")}
                    InputProps={{
                        readOnly: true,
                        //     style: {
                        //         border: "1px solid #E1E1E3",
                        //         borderRadius: 8,
                        //         fontSize: "16px",
                        //         fontFamily: "IRANYekan, sans-serif",
                        //         padding: "15px",
                        //         ...style,
                        //     },
                    }}
                    {...textFieldProps}
                />
            )}

            format={withTime ? "HH:mm - YYYY/MM/DD" : "YYYY/MM/DD"}

            plugins={[
                withTime && (
                    <TimePicker position="bottom" hideSeconds />
                )
            ].filter(Boolean)}
            {...other}
        />
    );
}

export default DatePickerComponent;