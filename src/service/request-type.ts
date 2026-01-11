// Request Types
export type PaginationType = {
    page?: number,
    size?: number
}

export type SortingType = {
    field?: string,
    order?: string
}

export type FilterType = {
    // activityTypeId?: string[]
    // activityStatus?: string[]
    search?: string
    parentId?: string
    businessStaffStatus?: string[]
}

export type ResultSummaryType = {
    filteredSize: number,
    resultSize: number,
    totalSize: number
}

export type RequestType = {
    pagination?: PaginationType,
    sorting?: SortingType,
    filter?: FilterType,
}
