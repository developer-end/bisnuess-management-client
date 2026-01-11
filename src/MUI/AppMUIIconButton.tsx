import { Button, IconButton } from "@mui/material";
import React from "react";
import type { AppMUIIconButtonProps } from "./type";
import { appIconStyle } from "./style";

export const AppMUIIconButton = React.memo(
    ({ icon, clickFun = () => { }, eleRef }: AppMUIIconButtonProps) => {
        return (
            <IconButton
                LinkComponent={Button}
                onClick={clickFun}
                ref={eleRef}
                sx={{ ...appIconStyle }}
            >
                {icon}
            </IconButton>
        );
    }
);