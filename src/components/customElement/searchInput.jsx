
import { Box, Stack, TextField } from "@mui/material";

import { Iconify } from "../iconify";


const SearchInputComponent = ({
  placeholder = "جستجو",
  onChange = () => { },
  value,
  refetchData = () => { },
  sx = {}
}) => (
  <Stack direction="row" gap={1}
    sx={{
      width: 300,
      border: `1px solid #e1e1e1`,
      borderRadius: 1,
      p: 1,
      ...sx
    }}
  >
    <TextField
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      sx={{
        // width:"100%",
        flex: 1,
        '& .MuiOutlinedInput-root': {
          '&.Mui-focused fieldset': {
            border: 0
            // borderColor: 'trans', // Change this to your desired color
          },
        },
        '& .MuiOutlinedInput-input': {
          border: 0,
          fontSize: 13,
          py: .7,
          px: 0
        },
        '& .MuiOutlinedInput-notchedOutline': {
          border: 0,

        },
        '& *': {
          border: 0,

        },
        "&.Mui-focused fieldset": {
          borderColor: "#C52328",
          borderWidth: "2px"
        },
        "& fieldset": { border: 'none' },
      }}
    />

    <Box
      onClick={refetchData}
      sx={{
        width: 31,
        height: 31,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 1,
        bgcolor: "rgb(0 157 168)",
        color: "#fff"
      }}
    >
      <Iconify
        icon="ri:search-line"
      />
    </Box>

  </Stack>
)

export default SearchInputComponent;