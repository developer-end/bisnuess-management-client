import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import {
  Box,
  TextField,
  IconButton,
  Fade,
  ClickAwayListener,
  InputAdornment,
} from '@mui/material';
import {
  Search as SearchIcon,
  Close as CloseIcon,
} from '@mui/icons-material';

const SearchBar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);

  // Only show search on Products page
  const isProductsPage = location.pathname === '/products' || location.pathname === '/';

  // Load search value from URL params
  useEffect(() => {
    if (isProductsPage) {
      const search = searchParams.get('search');
      if (search) {
        setSearchValue(search);
      } else {
        setSearchValue('');
      }
    }
  }, [searchParams, isProductsPage]);

  // Auto-focus when expanded
  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleExpand = () => {
    if (!isExpanded) {
      setIsExpanded(true);
    }
  };

  const handleCollapse = () => {
    if (searchValue === '') {
      setIsExpanded(false);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchValue(value);

    // Update URL params
    if (isProductsPage) {
      const newParams = new URLSearchParams(searchParams);
      if (value) {
        newParams.set('search', value);
      } else {
        newParams.delete('search');
      }
      setSearchParams(newParams);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    if (isProductsPage) {
      const newParams = new URLSearchParams(searchParams);
      newParams.delete('search');
      setSearchParams(newParams);
    }
    setIsExpanded(false);
  };

  // Only render if on Products page
  if (!isProductsPage) {
    return null;
  }

  return (
    <ClickAwayListener onClickAway={handleCollapse}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
        }}
      >
        {!isExpanded && (
          <IconButton
            onClick={handleExpand}
            sx={{
              color: 'var(--text-primary)',
            }}
          >
            <SearchIcon />
          </IconButton>
        )}

        <Fade in={isExpanded} timeout={200}>
          <Box
            sx={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translateY(-50%)',
              width: isExpanded ? { xs: 200, sm: 300 } : 0,
              overflow: 'hidden',
              transition: 'width 0.3s ease',
            }}
          >
            <TextField
              inputRef={inputRef}
              value={searchValue}
              onChange={handleSearchChange}
              placeholder="Search products..."
              size="small"
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'rgba(0, 0, 0, 0.05)',
                  color: 'var(--text-primary)',
                  '& fieldset': {
                    borderColor: 'rgba(201, 176, 55, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'var(--color-antique-gold)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'var(--color-antique-gold)',
                  },
                },
                '& .MuiInputBase-input': {
                  color: 'var(--text-primary)',
                  '&::placeholder': {
                    color: 'var(--text-primary)',
                    opacity: 0.6,
                  },
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{
                        color: 'var(--color-antique-gold)',
                        fontSize: 20,
                      }}
                    />
                  </InputAdornment>
                ),
                endAdornment: searchValue && (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={handleClear}
                      sx={{
                        color: 'var(--text-primary)',
                        padding: 0.5,
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Fade>
      </Box>
    </ClickAwayListener>
  );
};

export default SearchBar;
