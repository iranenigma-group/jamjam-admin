import { Chip, TextField, Autocomplete } from "@mui/material";

const FileTypeSelectBox = ({
    setValue = () => null,
    value,
    DataArr = [],
    label = "",
    ...other
}) => (
    <Autocomplete
        value={value}
        onChange={(event, newValue) => setValue(newValue)}
        options={DataArr.map((option) => option)}
        getOptionLabel={(option) => option.label}
        isOptionEqualToValue={(option, optValue) => option.value === optValue.value}  // Customize option comparison
        renderTags={(optionValue, getTagProps) =>
            optionValue.map((option, index) => (
                <Chip {...getTagProps({ index })} key={option} size="small" label={option.label} />
            ))
        }
        // renderInput={(params) => <TextField label={label} {...params} />}
        renderInput={(params) => (
            <div>
                <TextField
                    {...params}
                    label={label}
                // onChange={(e) => setInputValue(e.target.value)}  // Update input value as user types
                />
            </div>
        )}
        // disableClearable

        sx={{
            flex: 1
        }}

        {...other}
    />
)

export default FileTypeSelectBox;