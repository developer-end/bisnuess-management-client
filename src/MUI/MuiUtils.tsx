import "../../App.min.css";

import * as React from "react";
import ButtonGroup from "@mui/material/ButtonGroup";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import { Button, type SxProps } from "@mui/material";

import { type AppMUISplitButtonProps } from "./type";
import { muiButtonStyle, muiFontStyle, popoverButtonTextAlign, specialMUIButtonColor, themeBasedButtonOppositStyle } from "./style";

const splitButtonPrimaryStyle: SxProps = {
    ...(muiButtonStyle as any),
    ...(muiFontStyle as any),
    ...(popoverButtonTextAlign as any),
    ...(specialMUIButtonColor as any),
    gap: 1,
};

const splitButtonSecondaryStyle: SxProps = {
    ...(muiButtonStyle as any),
    ...(muiFontStyle as any),
    ...(popoverButtonTextAlign as any),
    ...(specialMUIButtonColor as any),
};

const menuItemButtonStyle: SxProps = {
    ...(muiFontStyle as any),
    ...(muiButtonStyle as any),
    ...(popoverButtonTextAlign as any),
    gap: 1,
};







// ---------------- SPLIT BUTTON ----------------

export const AppMUISplitButton = React.memo(
    ({ options, selectedValue = options[0]?.value }: AppMUISplitButtonProps) => {
        const [open, setOpen] = React.useState(false);
        const anchorRef = React.useRef<HTMLDivElement | null>(null);

        const selectedValueIndex = options.findIndex(
            (option) => option.value === selectedValue
        );

        const [selectedIndex, setSelectedIndex] = React.useState(selectedValueIndex);

        const handleMenuItemClick = (_event: any, index: number) => {
            setSelectedIndex(index);
            setOpen(false);
        };

        const handleToggle = () => {
            setOpen((prev) => !prev);
        };

        const handleClose = (event: MouseEvent | TouchEvent) => {
            if (anchorRef.current && anchorRef.current.contains(event.target as Node)) {
                return;
            }
            setOpen(false);
        };

        return (
            <>
                <ButtonGroup
                    variant="contained"
                    ref={anchorRef}
                    aria-label="Button group with nested menu"
                    sx={{
                        backgroundColor: "transparent",
                        boxShadow: "none",
                        ...themeBasedButtonOppositStyle,
                        "& .MuiButtonGroup-grouped:not(:last-of-type)": {
                            borderColor: "var(--bg-primary)",
                        },
                    }}
                >
                    <Button
                        onClick={() =>
                            options[selectedIndex]?.onClickFn(options[selectedIndex].value)
                        }
                        sx={splitButtonPrimaryStyle}
                    >
                        {options[selectedIndex]?.startIcon}
                        {options[selectedIndex]?.key}
                    </Button>

                    <Button
                        aria-controls={open ? "split-button-menu" : undefined}
                        aria-expanded={open ? "true" : undefined}
                        aria-haspopup="menu"
                        onClick={handleToggle}
                        sx={splitButtonSecondaryStyle}
                    >
                        <ArrowDropDownIcon />
                    </Button>
                </ButtonGroup>

                <Popper
                    sx={{ zIndex: 1 }}
                    open={open}
                    anchorEl={anchorRef.current}
                    transition
                    disablePortal
                    placement="bottom-start"
                >
                    {({ TransitionProps }) => (
                        <Grow
                            {...TransitionProps}
                            style={{
                                transformOrigin: "top center",
                            }}
                        >
                            <Paper sx={{ mt: 1, ml: 0, ...specialMUIButtonColor }}>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList id="split-button-menu" autoFocusItem>
                                        {options.map((option, index) => (
                                            <MenuItem
                                                key={option.key}
                                                selected={index === selectedIndex}
                                                onClick={(event) => {
                                                    handleMenuItemClick(event, index);
                                                    option.onClickFn(option.value);
                                                }}
                                                sx={menuItemButtonStyle}
                                            >
                                                <span>{option.startIcon}</span>
                                                <span>{option.key}</span>
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Popper>
            </>
        );
    }
);
