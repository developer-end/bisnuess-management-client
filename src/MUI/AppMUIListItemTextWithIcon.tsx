// ------------------- ListItem Text -------------------

import React from "react";
import type { AppMUIListItemTextWithIconProps } from "./type";
import { Button, ListItem, ListItemText, type SxProps } from "@mui/material";
import { muiButtonStyle, muiFontStyle, muiStylesListItem, popoverButtonTextAlign } from "./style";
import AppSkeleton from "../utils/skeleton/AppSkeleton";

const buttonWithPointerEventsStyle: SxProps = {
    pointerEvents: "none",
    ...(muiButtonStyle as SxProps),
    ...(muiFontStyle as SxProps),
    ...(popoverButtonTextAlign as any),
};

export const AppMUIListItemTextWithIcon = React.memo(
    ({ textDataList }: AppMUIListItemTextWithIconProps) => {
        const { AppTextSingleLineSkeleton } = AppSkeleton();

        return (
            <ListItem sx={muiStylesListItem}>
                {textDataList?.map((data, index) => (
                    <Button
                        key={index}
                        LinkComponent={ListItemText}
                        sx={buttonWithPointerEventsStyle}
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
