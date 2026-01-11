import type { SxProps } from "@mui/material";

// ------------------ Styles ------------------



export const appIconStyle: SxProps = {
    color: "var(--text-primary)",
    backgroundColor: "transparent",
    transition: "all 0.2s ease-in-out",
};

export const themeBasedStyleForMuiInputs: SxProps = {
    "& .MuiOutlinedInput-root": {
        color: "var(--text-primary)",
        backgroundColor: "var(--bg-secondary)",
        borderColor: "black",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor: "black",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor: "black",
    },
    "& .MuiInputLabel-root": {
        color: "var(--text-primary)",
    },
    "& .MuiInputLabel-root.Mui-focused": {
        color: "var(--text-primary)",
    },
};

export const themeBasedButtonOppositStyle: SxProps = {
    backgroundColor: "var(--opposit-bg-primary)",
    color: "var(--opposit-text-primary)",
};

export const muiStylesListItem: SxProps = {
    display: "flex",
    flexDirection: "column",
    padding: 0,
};

export const muiButtonStyle: SxProps = {
    display: "flex",
    flexDirection: "row",
    paddingX: "15px",
    minWidth: "150px",
    maxWidth: "200px",
};

export const muiFontStyle: SxProps = {
    fontSize: "0.8rem",
    textTransform: "none",
    whiteSpace: "nowrap",
    color: "var(--text-primary)",
    letterSpacing: "0.5px",
    transition: "letter-spacing 0.2s ease-in-out",
};

export const muiFontStyleWithOutThemeColor: SxProps = {
    fontSize: "0.8rem",
    textTransform: "none",
    whiteSpace: "nowrap",
    letterSpacing: "0.5px",
    transition: "letter-spacing 0.2s ease-in-out",
};

export const appCard = "col-sm-12 col-md-8 col-lg-5 card p-4 p-md-4 p-lg-5 border-0";
export const appCardStyles = "border-0 rounded-4 shadow-sm d-flex flex-column py-4";

export const commonNavBarStyleColors = {
    backgroundColor: "var(--bg-nav-primary)",
    color: "var(--text-primary)",
    backdropFilter: "blur(2.5px)",
    WebkitBackdropFilter: "blur(2.5px)",
};

export const commonNavBarWithoutBlurStyleColors = {
    backgroundColor: "var(--bg-primary)",
    color: "var(--text-primary)",
    backdropFilter: "blur(2.5px)",
    WebkitBackdropFilter: "blur(2.5px)",
};

export const popoverButtonTextAlign: SxProps = {
    justifyContent: "flex-start",
};


export const specialMUIButtonColor: SxProps = {
    backgroundColor: "var(--opposit-bg-primary)",
};