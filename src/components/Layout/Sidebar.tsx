import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Divider, useTheme, useMediaQuery, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { sidebarMenuItems } from '../../data/menuData';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  variant: 'permanent' | 'temporary';
}

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 60;

export const Sidebar = ({ isOpen, onToggle, variant }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile) {
      onToggle();
    }
  };

  // Check if a menu item is active
  const isActiveRoute = (itemPath: string) => {
    // Handle root path - if current path is "/" and item is "/dashboard", it's active
    if (location.pathname === '/' && itemPath === '/dashboard') {
      return true;
    }
    return location.pathname === itemPath;
  };

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-secondary)',
        overflow: 'hidden',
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
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: 'var(--color-antique-gold)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Spark
          </Box>
        )}
        <IconButton
          onClick={onToggle}
          sx={{
            color: 'var(--text-primary)',
            marginLeft: isOpen || isMobile ? 'auto' : 0,
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: 'rgba(201, 176, 55, 0.2)' }} />

      {/* Navigation Menu */}
      <List sx={{ flexGrow: 1, paddingTop: 2 }}>
        {sidebarMenuItems.map((item:any) => (
          <ListItem
            key={item.path}
            disablePadding
            sx={{ display: 'block' }}
          >
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={isActiveRoute(item.path)}
              sx={{
                minHeight: 48,
                justifyContent: isOpen || isMobile ? 'initial' : 'center',
                px: 2.5,
                borderRadius: 1,
                mx: 1,
                mb: 0.5,
                '&.Mui-selected': {
                  backgroundColor: 'rgba(201, 176, 55, 0.12)',
                  borderLeft: '3px solid var(--color-antique-gold)',
                  '&:hover': {
                    backgroundColor: 'rgba(201, 176, 55, 0.2)',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'var(--color-antique-gold)',
                  },
                  '& .MuiListItemText-primary': {
                    color: 'var(--color-antique-gold)',
                    fontWeight: 600,
                  },
                },
                '&:hover': {
                  backgroundColor: 'rgba(201, 176, 55, 0.08)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: isOpen || isMobile ? 3 : 'auto',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                }}
              >
                {item.icon}
              </ListItemIcon>
              {(isOpen || isMobile) && (
                <ListItemText
                  primary={item.label}
                  sx={{
                    color: 'var(--text-primary)',
                    '& .MuiListItemText-primary': {
                      fontSize: '0.95rem',
                    }
                  }}
                />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>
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
