import { Divider } from "@mui/material";
import React from "react";

export const AppMUIDivider = React.memo(() => {
    return (
        <Divider
            orientation="horizontal"
            variant="middle"
            flexItem
            sx={{ borderColor: "var(--text-secondary)" }}
        />
    );
});



export const AppMUIDilog = React.memo(() => null);