import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";
import type { AppButtonProps, AppConstantReturn } from "../types";
import { APP_NAME } from "../utils/constants";

export const useAppConstant = (): AppConstantReturn => {
    // AppButton component - wraps react-router Link with MUI Button
    const AppButton: React.FC<AppButtonProps> = ({
        className,
        path,
        startIcon,
        icon,
        text,
        onClick,
    }) => {
        return (
            <Button
                component={Link}
                to={path}
                className={className}
                startIcon={startIcon || icon}
                onClick={onClick}
                sx={{
                    textTransform: "none",
                    marginRight:'15px',
                    color: "var(--text-primary)",
                }}
            >
                {text}
            </Button>
        );
    };

    // AppName component - displays the app name/logo
    const AppName: React.FC = () => {
        return (
            <span
                style={{
                    fontSize: "2rem",
                    fontWeight: "bold",
                    color: "var(--text-primary)",
                }}
            >
                {APP_NAME}
            </span>
        );
    };

    return {
        AppButton,
        AppName,
    };
};
