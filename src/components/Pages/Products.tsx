import axios from "axios"
import { useEffect, useState, useMemo } from "react"
import { useSearchParams } from 'react-router-dom'
import { Box, useTheme } from '@mui/material'
import type { ProductType } from "../../types/product"
import type { ProductFilters } from "../../types/filters"
import ProductCard from "../ProductCard"
// import { FilterSidebar } from '../Layout/FilterSidebar'

const API_URL = import.meta.env.VITE_PRODUCT_API

const Products = () => {
    const [products, setProducts] = useState<ProductType[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [searchParams, setSearchParams] = useSearchParams()
    // const [isSidebarOpen, setIsSidebarOpen] = useState(true)

    const theme = useTheme()
    // const isMobile = useMediaQuery(theme.breakpoints.down('md'))


    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
            const response = await axios.get(`${API_URL}?limit=100`)
                console.log('API Response:', response.data)

                // Handle different response structures
                if (Array.isArray(response.data)) {
                    setProducts(response.data)
                } else if (response.data.products && Array.isArray(response.data.products)) {
                    setProducts(response.data.products)
                } else {
                    console.error('Unexpected API response structure:', response.data)
                    setProducts([])
                }
            } catch (error) {
                console.error('Error fetching products:', error)
                setProducts([])
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    // Parse filters from URL
    const activeFilters: ProductFilters = useMemo(() => ({
        categories: searchParams.getAll('category'),
        priceRange: [
            Number(searchParams.get('minPrice')) || 0,
            Number(searchParams.get('maxPrice')) || Infinity
        ],
        minRating: searchParams.get('rating') ? Number(searchParams.get('rating')) : null,
        availabilityStatuses: searchParams.getAll('status'),
        searchQuery: searchParams.get('search') || undefined,
    }), [searchParams])

    // Filter products based on active filters
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            // Search query filter
            if (activeFilters.searchQuery) {
                const query = activeFilters.searchQuery.toLowerCase();
                const matchesTitle = product.title?.toLowerCase().includes(query);
                const matchesDescription = product.description?.toLowerCase().includes(query);
                const matchesBrand = product.brand?.toLowerCase().includes(query);
                const matchesCategory = product.category?.toLowerCase().includes(query);

                if (!matchesTitle && !matchesDescription && !matchesBrand && !matchesCategory) {
                    return false;
                }
            }

            // Category filter
            if (activeFilters.categories.length > 0) {
                if (!product.category || !activeFilters.categories.includes(product.category)) {
                    return false
                }
            }

            // Price range filter
            if (product.price !== undefined) {
                const effectivePrice = product.discountPercentage
                    ? product.price * (1 - product.discountPercentage / 100)
                    : product.price

                if (effectivePrice < activeFilters.priceRange[0] ||
                    effectivePrice > activeFilters.priceRange[1]) {
                    return false
                }
            }

            // Rating filter
            if (activeFilters.minRating !== null) {
                if (!product.rating || product.rating < activeFilters.minRating) {
                    return false
                }
            }

            // Availability status filter
            if (activeFilters.availabilityStatuses.length > 0) {
                if (!activeFilters.availabilityStatuses.includes(product.availabilityStatus)) {
                    return false
                }
            }

            return true
        })
    }, [products, activeFilters])

    // Handle filter changes
    // const handleFiltersChange = (filters: ProductFilters) => {
    //     const newParams = new URLSearchParams()

    //     // Add categories
    //     filters.categories.forEach(cat => newParams.append('category', cat))

    //     // Add price range
    //     if (filters.priceRange[0] > 0) {
    //         newParams.set('minPrice', filters.priceRange[0].toString())
    //     }
    //     if (filters.priceRange[1] < Infinity) {
    //         newParams.set('maxPrice', filters.priceRange[1].toString())
    //     }

    //     // Add rating
    //     if (filters.minRating !== null) {
    //         newParams.set('rating', filters.minRating.toString())
    //     }

    //     // Add availability statuses
    //     filters.availabilityStatuses.forEach(status =>
    //         newParams.append('status', status)
    //     )

    //     setSearchParams(newParams)
    // }

    return (
        <Box sx={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: 'var(--color-luxury-bg)' }}>
            {/* Filter Sidebar */}
             {/* <FilterSidebar
                isOpen={isSidebarOpen}
                onToggle={() => setIsSidebarOpen(prev => !prev)}
                variant={isMobile ? 'temporary' : 'permanent'}
                products={products}
                onFiltersChange={handleFiltersChange}
            /> * */}

            {/* Products Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    // width: isSidebarOpen && !isMobile ? `calc(100% - 280px)` : '100%',
                    transition: theme.transitions.create('width', {
                        easing: theme.transitions.easing.sharp,
                        duration: theme.transitions.duration.enteringScreen,
                    }),
                    backgroundColor: 'var(--color-luxury-bg)',
                }}
            >
                <div className="w-full px-6 py-8 max-w-[1920px] mx-auto">
                    {/* Page Header with Count */}
                    <div className="flex justify-between items-center mb-10">
                        <h1
                            style={{
                                fontFamily: 'var(--font-luxury-heading)',
                                fontSize: 'var(--text-luxury-heading-xl)',
                                fontWeight: 600,
                                color: 'var(--color-luxury-text-primary)',
                                letterSpacing: 'var(--tracking-luxury-tight)',
                                lineHeight: 1.2
                            }}
                            
                        >
                            Our Products
                        </h1>
                        {/* {!loading && (
                            <p
                                style={{
                                    fontFamily: 'var(--font-luxury-body)',
                                    fontSize: 'var(--text-luxury-body-sm)',
                                    color: 'var(--color-luxury-text-secondary)',
                                    fontWeight: 500,
                                    letterSpacing: 'var(--tracking-luxury-normal)'
                                }}
                            >
                                Showing {filteredProducts.length} of {products.length} products
                            </p>
                        )} */}
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="text-center py-16">
                            <p
                                style={{
                                    fontFamily: 'var(--font-luxury-body)',
                                    fontSize: 'var(--text-luxury-product-title)',
                                    color: 'var(--color-luxury-text-secondary)',
                                    letterSpacing: 'var(--tracking-luxury-normal)'
                                }}
                            >
                                Loading our collection...
                            </p>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && products.length === 0 && (
                        <div className="text-center py-16">
                            <p
                                style={{
                                    fontFamily: 'var(--font-luxury-body)',
                                    fontSize: 'var(--text-luxury-product-title)',
                                    color: 'var(--color-luxury-text-secondary)',
                                    letterSpacing: 'var(--tracking-luxury-normal)'
                                }}
                            >
                                Our collection is being curated. Please check back soon.
                            </p>
                        </div>
                    )}

                    {/* No Matches State */}
                    {!loading && products.length > 0 && filteredProducts.length === 0 && (
                        <div className="text-center py-16">
                            <p
                                className="mb-8"
                                style={{
                                    fontFamily: 'var(--font-luxury-body)',
                                    fontSize: 'var(--text-luxury-product-title)',
                                    color: 'var(--color-luxury-text-secondary)',
                                    letterSpacing: 'var(--tracking-luxury-normal)'
                                }}
                            >
                                No products match your current filters
                            </p>
                            <button
                                onClick={() => setSearchParams(new URLSearchParams())}
                                style={{
                                    fontFamily: 'var(--font-luxury-body)',
                                    backgroundColor: 'transparent',
                                    border: '2px solid var(--color-luxury-gold-primary)',
                                    color: 'var(--color-luxury-gold-primary)',
                                    borderRadius: '6px',
                                    fontWeight: 700,
                                    fontSize: 'var(--text-luxury-body-sm)',
                                    textTransform: 'uppercase',
                                    letterSpacing: 'var(--tracking-luxury-widest)',
                                    padding: '12px 32px',
                                    cursor: 'pointer',
                                    transition: 'all 0.25s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = 'var(--color-luxury-gold-light)'
                                    e.currentTarget.style.transform = 'translateY(-1px)'
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = 'transparent'
                                    e.currentTarget.style.transform = 'translateY(0)'
                                }}
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}

                    {/* Products Grid */}
                    {!loading && filteredProducts.length > 0 && (
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-5 gap-y-8"> 
                            {filteredProducts.map((product: ProductType) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </div>
            </Box>
        </Box>
    )
}

export default Products
