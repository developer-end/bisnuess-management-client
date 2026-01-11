import React from "react";
import type { AppMUIListItemButtonWithIconProps } from "./type";
import { Button, ListItem, type SxProps } from "@mui/material";
import AppSkeleton from "../utils/skeleton/AppSkeleton";
import { muiButtonStyle, muiFontStyle, muiStylesListItem, popoverButtonTextAlign } from "./style";
import { NavLink } from "react-router-dom";

const navLinkButtonStyle: SxProps = {
    ...(muiButtonStyle as any),
    ...(muiFontStyle as any),
    ...(popoverButtonTextAlign as any),
    borderRadius: 0,
};

export const AppMUIListItemButtonWithIcon = React.memo(
    ({ buttonList }: AppMUIListItemButtonWithIconProps) => {
        const { AppTextSingleLineSkeleton } = AppSkeleton();

        return (
            <ListItem sx={muiStylesListItem}>
                {buttonList?.map((data, index) => (
                    <Button
                        key={index}
                        component={NavLink}
                        to={data.path}
                        sx={navLinkButtonStyle}
                        fullWidth
                        startIcon={data.startIcon}
                        endIcon={data.endIcon}
                    >
                        {data.text || <AppTextSingleLineSkeleton />}
                    </Button>
                ))}
            </ListItem>
        );
    }
);
