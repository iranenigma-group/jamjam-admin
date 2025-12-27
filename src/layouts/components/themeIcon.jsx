import { Stack } from "@mui/material";
import { useTheme, useColorScheme } from "@mui/material/styles";

import { Iconify } from "src/components/iconify";
import { useSettingsContext } from "src/components/settings";

const HeaderThemeIconBtn = () => {

    const theme = useTheme();

    const settings = useSettingsContext();

    const { mode, setMode } = useColorScheme();

    return (
        <Stack
            direction="row"
            alignItems="center"

            sx={{
                cursor: "pointer",
                mr: 1
            }}

            onClick={() => {
                settings.onUpdateField('colorScheme', mode === 'light' ? 'dark' : 'light');
                setMode(mode === 'light' ? 'dark' : 'light');
            }}
        >

            <Iconify
                icon={mode === 'light' ? "solar:sun-outline" : "solar:moon-outline"}
                width={26}
            />

        </Stack>
    );
}

export default HeaderThemeIconBtn;