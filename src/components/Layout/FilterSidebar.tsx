import { useState, useMemo, useCallback } from 'react';
import {
  Drawer,
  Box,
  Divider,
  IconButton,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Slider,
  RadioGroup,
  Radio,
  Button,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import type { FilterSidebarProps, ProductFilters } from '../../types/filters';
import { debounce } from '@mui/material/utils';

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 60;

export const FilterSidebar = ({ isOpen, onToggle, variant, products, onFiltersChange }: FilterSidebarProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  // Extract unique values from products
  const uniqueCategories = useMemo(
    () => [...new Set(products.map(p => p.category).filter(Boolean))].sort() as string[],
    [products]
  );

  // const uniqueStatuses = useMemo(
  //   () => [...new Set(products.map(p => p.availabilityStatus).filter(Boolean))].sort() as string[],
  //   [products]
  // );

  const priceRange = useMemo(() => {
    const prices = products.map(p => p.price || 0).filter(p => p > 0);
    if (prices.length === 0) return [0, 100] as [number, number];
    return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))] as [number, number];
  }, [products]);

  // Filter state
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>(priceRange);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
  const [selectedMetalTypes, setSelectedMetalTypes] = useState<string[]>([]);
  const [selectedPurity, setSelectedPurity] = useState<string | null>(null);

  // Update price range when products change
  useMemo(() => {
    setSelectedPriceRange([priceRange[0], priceRange[1]]);
  }, [priceRange]);

  // Debounced filter change handler
  const debouncedOnFiltersChange = useMemo(
    () =>
      debounce((filters: ProductFilters) => {
        onFiltersChange(filters);
      }, 300),
    [onFiltersChange]
  );

  // Emit filter changes
  const emitFilterChanges = useCallback(
    (categories: string[], priceRange: [number, number], rating: number | null, statuses: string[]) => {
      const filters: ProductFilters = {
        categories,
        priceRange,
        minRating: rating,
        availabilityStatuses: statuses,
      };
      onFiltersChange(filters);
    },
    [onFiltersChange]
  );

  // Handler functions
  const handleCategoryToggle = (category: string, checked: boolean) => {
    const newCategories = checked
      ? [...selectedCategories, category]
      : selectedCategories.filter(c => c !== category);
    setSelectedCategories(newCategories);
    emitFilterChanges(newCategories, selectedPriceRange, selectedRating, selectedStatuses);
  };

  const handlePriceChange = (_event: Event, newValue: number | number[]) => {
    const range = newValue as [number, number];
    setSelectedPriceRange(range);
    debouncedOnFiltersChange({
      categories: selectedCategories,
      priceRange: range,
      minRating: selectedRating,
      availabilityStatuses: selectedStatuses,
    });
  };

  const handleRatingChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const rating = event.target.value === '' ? null : Number(event.target.value);
    setSelectedRating(rating);
    emitFilterChanges(selectedCategories, selectedPriceRange, rating, selectedStatuses);
  };

  // const handleStatusToggle = (status: string, checked: boolean) => {
  //   const newStatuses = checked
  //     ? [...selectedStatuses, status]
  //     : selectedStatuses.filter(s => s !== status);
  //   setSelectedStatuses(newStatuses);
  //   emitFilterChanges(selectedCategories, selectedPriceRange, selectedRating, newStatuses);
  // };

  const handleClearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange([priceRange[0], priceRange[1]]);
    setSelectedRating(null);
    setSelectedStatuses([]);
    setSelectedMetalTypes([]);
    setSelectedPurity(null);
    emitFilterChanges([], [priceRange[0], priceRange[1]], null, []);
  };

  const handleMetalTypeToggle = (metalType: string, checked: boolean) => {
    const newMetalTypes = checked
      ? [...selectedMetalTypes, metalType]
      : selectedMetalTypes.filter(m => m !== metalType);
    setSelectedMetalTypes(newMetalTypes);
  };

  const handlePurityChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const purity = event.target.value === '' ? null : event.target.value;
    setSelectedPurity(purity);
  };

  // Render stars for rating display
  const renderStars = (rating: number) => {
    return (
      <>
        {[...Array(5)].map((_, i) => (
          <span key={i}>{i < rating ? '★' : '☆'}</span>
        ))}
      </>
    );
  };

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-luxury-sidebar)',
        overflow: 'hidden',
        borderRight: '1px solid var(--color-luxury-border-gold)',
      }}
    >
      {/* Sidebar Header */}
      <Box
        sx={{
          padding: 2,
          display: 'flex',
          alignItems: 'center',
          minHeight: 64,
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        {(isOpen || isMobile) && (
          <Box
            component="span"
            sx={{
              fontSize: '1.125rem',
              fontWeight: 700,
              color: 'var(--color-luxury-text-primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              letterSpacing: '0.02em',
            }}
          >
            Filters
          </Box>
        )}
        <IconButton
          onClick={onToggle}
          size="small"
          sx={{
            color: 'var(--color-luxury-gold-primary)',
            marginLeft: isOpen || isMobile ? 'auto' : 0,
            '&:hover': {
              backgroundColor: 'rgba(201, 162, 77, 0.08)',
            },
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: 'rgba(230, 213, 168, 0.4)' }} />

      {/* Filter Sections */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', paddingTop: 2 }}>
        {/* Category Filter */}
        {uniqueCategories.length > 0 && (isOpen || isMobile) && (
          <>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--color-luxury-gold-primary)',
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Categories
              </Typography>
              <FormGroup>
                {uniqueCategories.map(category => (
                  <FormControlLabel
                    key={category}
                    control={
                      <Checkbox
                        checked={selectedCategories.includes(category)}
                        onChange={(e) => handleCategoryToggle(category, e.target.checked)}
                        size="small"
                        sx={{
                          color: 'var(--color-luxury-border-gold)',
                          '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                          '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                        }}
                      />
                    }
                    label={
                      <Typography sx={{
                        fontSize: '0.875rem',
                        color: 'var(--color-luxury-text-body)',
                        fontWeight: 500
                      }}>
                        {category}
                      </Typography>
                    }
                  />
                ))}
              </FormGroup>
            </Box>
            <Divider sx={{ borderColor: 'rgba(230, 213, 168, 0.4)', my: 2 }} />
          </>
        )}

        {/* Price Range Filter */}
        {priceRange[1] > 0 && (isOpen || isMobile) && (
          <>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--color-luxury-gold-primary)',
                mb: 1,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Price Range
              </Typography>
              <Typography sx={{
                color: 'var(--color-luxury-gold-primary)',
                fontSize: '0.875rem',
                fontWeight: 700,
                mb: 2
              }}>
                ${selectedPriceRange[0]} - ${selectedPriceRange[1]}
              </Typography>
              <Slider
                value={selectedPriceRange}
                onChange={handlePriceChange}
                valueLabelDisplay="auto"
                min={priceRange[0]}
                max={priceRange[1]}
                size="small"
                sx={{
                  color: 'var(--color-luxury-gold-primary)',
                  '& .MuiSlider-thumb': {
                    backgroundColor: 'var(--color-luxury-gold-primary)',
                    width: 18,
                    height: 18,
                    '&:hover': {
                      boxShadow: '0 0 0 8px rgba(201, 162, 77, 0.12)',
                    },
                  },
                  '& .MuiSlider-track': {
                    backgroundColor: 'var(--color-luxury-gold-primary)',
                    height: 3,
                  },
                  '& .MuiSlider-rail': {
                    backgroundColor: 'var(--color-luxury-gold-secondary)',
                    opacity: 0.5,
                    height: 3,
                  },
                  '& .MuiSlider-valueLabel': {
                    backgroundColor: 'var(--color-luxury-text-primary)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  },
                }}
              />
            </Box>
            <Divider sx={{ borderColor: 'rgba(230, 213, 168, 0.4)', my: 2 }} />
          </>
        )}

        {/* Rating Filter */}
        {(isOpen || isMobile) && (
          <>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--color-luxury-gold-primary)',
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Minimum Rating
              </Typography>
              <RadioGroup value={selectedRating || ''} onChange={handleRatingChange}>
                <FormControlLabel
                  value=""
                  control={
                    <Radio
                      size="small"
                      sx={{
                        color: 'var(--color-luxury-border-gold)',
                        '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                        '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{
                      fontSize: '0.875rem',
                      color: 'var(--color-luxury-text-body)',
                      fontWeight: 500
                    }}>
                      Any Rating
                    </Typography>
                  }
                />
                {[5, 4, 3, 2, 1].map(rating => (
                  <FormControlLabel
                    key={rating}
                    value={rating}
                    control={
                      <Radio
                        size="small"
                        sx={{
                          color: 'var(--color-luxury-border-gold)',
                          '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                          '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                        }}
                      />
                    }
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ color: 'var(--color-luxury-gold-primary)', fontSize: '14px' }}>
                          {renderStars(rating)}
                        </Box>
                        <Typography sx={{
                          fontSize: '0.875rem',
                          color: 'var(--color-luxury-text-body)',
                          fontWeight: 500
                        }}>
                          & above
                        </Typography>
                      </Box>
                    }
                  />
                ))}
              </RadioGroup>
            </Box>
            <Divider sx={{ borderColor: 'rgba(230, 213, 168, 0.4)', my: 2 }} />
          </>
        )}

        {/* Metal Type Filter */}
        {(isOpen || isMobile) && (
          <>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--color-luxury-gold-primary)',
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Metal Type
              </Typography>
              <FormGroup>
                {['Gold', 'Diamond', 'Platinum'].map(metalType => (
                  <FormControlLabel
                    key={metalType}
                    control={
                      <Checkbox
                        checked={selectedMetalTypes.includes(metalType)}
                        onChange={(e) => handleMetalTypeToggle(metalType, e.target.checked)}
                        size="small"
                        sx={{
                          color: 'var(--color-luxury-border-gold)',
                          '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                          '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                        }}
                      />
                    }
                    label={
                      <Typography sx={{
                        fontSize: '0.875rem',
                        color: 'var(--color-luxury-text-body)',
                        fontWeight: 500
                      }}>
                        {metalType}
                      </Typography>
                    }
                  />
                ))}
              </FormGroup>
            </Box>
            <Divider sx={{ borderColor: 'rgba(230, 213, 168, 0.4)', my: 2 }} />
          </>
        )}

        {/* Purity Filter */}
        {(isOpen || isMobile) && (
          <>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 700,
                fontSize: '0.75rem',
                color: 'var(--color-luxury-gold-primary)',
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Purity
              </Typography>
              <RadioGroup value={selectedPurity || ''} onChange={handlePurityChange}>
                <FormControlLabel
                  value=""
                  control={
                    <Radio
                      size="small"
                      sx={{
                        color: 'var(--color-luxury-border-gold)',
                        '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                        '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                      }}
                    />
                  }
                  label={
                    <Typography sx={{
                      fontSize: '0.875rem',
                      color: 'var(--color-luxury-text-body)',
                      fontWeight: 500
                    }}>
                      Any
                    </Typography>
                  }
                />
                {['22K', '18K', '14K'].map(purity => (
                  <FormControlLabel
                    key={purity}
                    value={purity}
                    control={
                      <Radio
                        size="small"
                        sx={{
                          color: 'var(--color-luxury-border-gold)',
                          '&.Mui-checked': { color: 'var(--color-luxury-gold-primary)' },
                          '&:hover': { backgroundColor: 'rgba(201, 162, 77, 0.08)' },
                        }}
                      />
                    }
                    label={
                      <Typography sx={{
                        fontSize: '0.875rem',
                        color: 'var(--color-luxury-text-body)',
                        fontWeight: 500
                      }}>
                        {purity}
                      </Typography>
                    }
                  />
                ))}
              </RadioGroup>
            </Box>
          </>
        )}
      </Box>

      {/* Clear Filters Button */}
      {(isOpen || isMobile) && (
        <Box sx={{ px: 2.5, py: 2, mt: 'auto' }}>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleClearFilters}
            sx={{
              color: 'var(--color-luxury-gold-primary)',
              borderColor: 'var(--color-luxury-border-gold)',
              fontWeight: 600,
              fontSize: '0.875rem',
              py: 1,
              borderRadius: '6px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              '&:hover': {
                backgroundColor: 'var(--color-luxury-gold-light)',
                borderColor: 'var(--color-luxury-gold-primary)',
              },
            }}
          >
            Clear All Filters
          </Button>
        </Box>
      )}
    </Box>
  );

  if (variant === 'temporary') {
    return (
      <Drawer
        variant="temporary"
        open={isOpen}
        onClose={onToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: 'var(--color-luxury-sidebar)',
            borderRight: '1px solid var(--color-luxury-border-gold)',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="permanent"
      open={isOpen}
      sx={{
        width: isOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: isOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
          boxSizing: 'border-box',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: isOpen
              ? theme.transitions.duration.enteringScreen
              : theme.transitions.duration.leavingScreen,
          }),
          overflowX: 'hidden',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};
