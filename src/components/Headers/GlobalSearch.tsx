import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Paper,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  Fade,
  ClickAwayListener,
} from '@mui/material';
import {
  Search as SearchIcon,
  Close as CloseIcon,
  TrendingUp as TrendingIcon,
  History as HistoryIcon,
} from '@mui/icons-material';

const GlobalSearch: React.FC = () => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const recentSearches = [
    'watches',
    'shoe',
    'Premium jewelry',
  ];

  const trendingSearches = [
    'New arrivals',
    'Sale items',
    'Limited edition',
  ];

  useEffect(() => {
    if (isFocused && (searchValue || recentSearches.length > 0)) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  }, [isFocused, searchValue]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  const handleSearchSubmit = (value?: string) => {
    const searchQuery = value || searchValue;
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchValue('');
      setIsFocused(false);
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  const handleClear = () => {
    setSearchValue('');
    inputRef.current?.focus();
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSearchSubmit(suggestion);
  };

  const handleClickAway = () => {
    setIsFocused(false);
    setShowSuggestions(false);
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box sx={{ position: 'relative', width: '100%', maxWidth: 800 }}>
        <TextField
          inputRef={inputRef}
          value={searchValue}
          onChange={handleSearchChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          placeholder="Search for products, brands, categories..."
          size="small"
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: isFocused
                ? 'rgba(255, 255, 255, 0.12)'
                : 'rgba(255, 255, 255, 0.08)',
              color: 'var(--text-primary)',
              borderRadius: 2,
              transition: 'all 0.3s ease',
              '& fieldset': {
                borderColor: isFocused
                  ? 'var(--color-antique-gold)'
                  : 'rgba(201, 176, 55, 0.2)',
                borderWidth: isFocused ? '2px' : '1px',
              },
              '&:hover fieldset': {
                borderColor: 'rgba(201, 176, 55, 0.5)',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'var(--color-antique-gold)',
              },
            },
            '& .MuiInputBase-input': {
              color: 'var(--text-primary)',
              padding: '10px 14px',
              fontSize: '0.95rem',
              '&::placeholder': {
                color: 'var(--text-primary)',
                opacity: 0.5,
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon
                  sx={{
                    color: isFocused
                      ? 'var(--color-antique-gold)'
                      : 'var(--text-primary)',
                    opacity: isFocused ? 1 : 0.6,
                    fontSize: 22,
                    transition: 'all 0.3s ease',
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
                    opacity: 0.7,
                    '&:hover': {
                      opacity: 1,
                      backgroundColor: 'rgba(201, 176, 55, 0.1)',
                    },
                  }}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Fade in={showSuggestions} timeout={200}>
          <Paper
            sx={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              left: 0,
              right: 0,
              zIndex: 1300,
              maxHeight: 400,
              overflow: 'auto',
              backgroundColor: 'var(--bg-nav-primary)',
              border: '1px solid rgba(201, 176, 55, 0.2)',
              borderRadius: 2,
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.3)',
            }}
          >
            {!searchValue && recentSearches.length > 0 && (
              <Box>
                <Box sx={{ px: 2, pt: 2, pb: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'var(--text-primary)',
                      opacity: 0.6,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                    }}
                  >
                    Recent Searches
                  </Typography>
                </Box>
                <List sx={{ py: 0 }}>
                  {recentSearches.map((search, index) => (
                    <ListItemButton
                      key={index}
                      onClick={() => handleSuggestionClick(search)}
                      sx={{
                        py: 1.5,
                        px: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(201, 176, 55, 0.08)',
                        },
                      }}
                    >
                      <HistoryIcon
                        sx={{
                          fontSize: 18,
                          mr: 2,
                          color: 'var(--text-primary)',
                          opacity: 0.5,
                        }}
                      />
                      <ListItemText
                        primary={search}
                        slotProps={{
                          primary: {
                            sx: {
                              color: 'var(--text-primary)',
                              fontSize: '0.9rem',
                            },
                          },
                        }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Box>
            )}

            {!searchValue && trendingSearches.length > 0 && (
              <Box sx={{ pb: 1 }}>
                <Box sx={{ px: 2, pt: 2, pb: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'var(--text-primary)',
                      opacity: 0.6,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: 0.5,
                    }}
                  >
                    Trending
                  </Typography>
                </Box>
                <List sx={{ py: 0 }}>
                  {trendingSearches.map((search, index) => (
                    <ListItemButton
                      key={index}
                      onClick={() => handleSuggestionClick(search)}
                      sx={{
                        py: 1.5,
                        px: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(201, 176, 55, 0.08)',
                        },
                      }}
                    >
                      <TrendingIcon
                        sx={{
                          fontSize: 18,
                          mr: 2,
                          color: 'var(--color-antique-gold)',
                          opacity: 0.7,
                        }}
                      />
                      <ListItemText
                        primary={search}
                        slotProps={{
                          primary: {
                            sx: {
                              color: 'var(--text-primary)',
                              fontSize: '0.9rem',
                            },
                          },
                        }}
                      />
                    </ListItemButton>
                  ))}
                </List>
              </Box>
            )}

            {searchValue && (
              <List sx={{ py: 1 }}>
                <ListItemButton
                  onClick={() => handleSearchSubmit()}
                  sx={{
                    py: 1.5,
                    px: 2,
                    '&:hover': {
                      backgroundColor: 'rgba(201, 176, 55, 0.08)',
                    },
                  }}
                >
                  <SearchIcon
                    sx={{
                      fontSize: 18,
                      mr: 2,
                      color: 'var(--color-antique-gold)',
                    }}
                  />
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography
                          component="span"
                          sx={{
                            color: 'var(--text-primary)',
                            fontSize: '0.9rem',
                          }}
                        >
                          Search for
                        </Typography>
                        <Typography
                          component="span"
                          sx={{
                            color: 'var(--color-antique-gold)',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                          }}
                        >
                          "{searchValue}"
                        </Typography>
                      </Box>
                    }
                  />
                </ListItemButton>
              </List>
            )}
          </Paper>
        </Fade>
      </Box>
    </ClickAwayListener>
  );
};

export default GlobalSearch;
