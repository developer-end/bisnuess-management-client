import React from "react";
import { AppBar, Box, Toolbar, IconButton } from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { useAppConstant } from "../../hooks/useAppConstant";
import { appAuthMenu } from "../../data/menuData";

interface NavbarProps {
    onToggleSidebar?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
    const { AppButton, AppName } = useAppConstant();

    return (
        <AppBar
            position="sticky"
            elevation={0}
            data-aos="slide-down"
            data-aos-once="true"
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: 'var(--color-luxury-card)',
                color: 'var(--color-luxury-text-primary)',
                borderBottom: '1px solid var(--color-luxury-border-gold)',
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",

            }}
        >
            <Toolbar className="container flex flex-row justify-between items-center">
                <Box className="flex flex-row items-center gap-2">
                    {/* Hamburger Menu Toggle */}
                    <IconButton
                        color="inherit"
                        aria-label="toggle sidebar"
                        edge="start"
                        onClick={onToggleSidebar}
                        sx={{
                            marginRight: 2,
                            color: 'var(--color-luxury-gold-primary)',
                            '&:hover': {
                                backgroundColor: 'rgba(201, 162, 77, 0.08)',
                            },
                        }}
                    >
                        <MenuIcon />
                    </IconButton>

                    {/* App Name/Logo */}
                    <Box className="navbar-brand">
                        <div
                            // href="/"
                            className="navbar-brand"
                            data-aos="fade"
                            data-aos-once="true"
                            tabIndex={-1}
                        >
                            <AppName />
                        </div>
                    </Box>
                </Box>
                {/* Menu */}
                <Box className="flex flex-row gap-2 items-center" sx={{ marginLeft: "1050px" }}>
                    <Box className="flex flex-row gap-2" data-aos="fade">
                        {appAuthMenu.map((menu, index) => {
                            return (
                                <AppButton
                                    key={menu.id || index}
                                    className={"auth-menu-btn fw-bold"}
                                    path={menu.url}
                                    startIcon={menu.startIcon}
                                    text={menu.title}
                                />
                            );
                        })}
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    );
};

export { Navbar };
export default Navbar;
