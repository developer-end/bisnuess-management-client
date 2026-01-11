import {
    Dashboard as DashboardIcon,
    Info as InfoIcon,
    ShoppingCart as ShoppingCartIcon,
    Settings as SettingsIcon,
    Help as HelpIcon,
    // People as PeopleIcon,
    Assessment as AssessmentIcon,
    Book as BookIcon,
} from "@mui/icons-material";
import type { MenuItem, ButtonListItem } from "../types";

export const appAuthMenu: MenuItem[] = [
    // {
    //     id: "home",
    //     title: "Home",
    //     url: "/",
    //     // startIcon: <HomeIcon />,
    // },
    {
        id: "dashboard",
        title: "Dashboard",
        url: "/dashboard",
        // startIcon: <DashboardIcon />,
    },
    {
        id: "about",
        title: "About",
        url: "/about",
        // startIcon: <InfoIcon />,
    },
    {
        id: "shop",
        title: "Shop",
        url: "/shop",
        // startIcon: <ShoppingCartIcon />,
    },
];

export const settingsMenu: ButtonListItem[] = [
    {
        text: "Settings",
        path: "/settings",
        startIcon: <SettingsIcon />,
    },
    {
        text: "Help",
        path: "/help",
        startIcon: <HelpIcon />,
    },
];

// Sidebar navigation menu items
export const sidebarMenuItems = [
    // {
    //     label: "Home",
    //     path: "/",
    //     icon: <HomeIcon />,
    // },
    {
        label: "Dashboard",
        path: "/dashboard",
        icon: <DashboardIcon />,
    },

    {
        label: "Products",
        path: "/products",
        icon: <BookIcon />,
    },
    {
        label: "Reports",
        path: "/reports",
        icon: <AssessmentIcon />,
    },
    {
        label: "About",
        path: "/about",
        icon: <InfoIcon />,
    },
    {
        label: "Shop",
        path: "/shop",
        icon: <ShoppingCartIcon />,
    },
];
