import type { ProductType } from './product';

export interface ProductFilters {
  categories: string[];
  priceRange: [number, number];
  minRating: number | null;
  availabilityStatuses: string[];
  searchQuery?: string;
}

export interface FilterSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  variant: 'permanent' | 'temporary';
  products: ProductType[];
  onFiltersChange: (filters: ProductFilters) => void;
}
