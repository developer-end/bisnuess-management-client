import type { ReactNode } from "react";

// Menu item types
export interface MenuItem {
    id?: string;
    title: string;
    url: string;
    startIcon?: ReactNode;
    icon?: ReactNode;
}

// Button list item (extends from MUI types)
export interface ButtonListItem {
    text?: string;
    path: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
}

// Text list item for popover menus
export interface TextListItem {
    text?: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
}

// AppConstant return types
export interface AppButtonProps {
    className?: string;
    path: string;
    startIcon?: ReactNode;
    icon?: ReactNode;
    text: string;
    onClick?: () => void;
}

export interface AppConstantReturn {
    AppButton: React.ComponentType<AppButtonProps>;
    AppName: React.ComponentType;
}

// Student management types
export interface Student {
    id: string;
    name: string;
    roll: string;        // e.g., "#01", "#10"
    avatar: string;      // URL to avatar image
    address: string;
    class: string;       // e.g., "01", "02"
    dateOfBirth: string; // Format: DD/MM/YYYY
    phone: string;
}

export interface StudentFilters {
    searchQuery: string;
    dateFilter: 'last7days' | 'last30days' | 'last90days' | 'all';
}

export interface PaginationState {
    page: number;
    rowsPerPage: number;
}

export type StudentFormMode = 'add' | 'edit' | null;

export interface StudentFormData {
    name: string;
    roll: string;
    avatar: string;
    address: string;
    class: string;
    dateOfBirth: string;
    phone: string;
}
