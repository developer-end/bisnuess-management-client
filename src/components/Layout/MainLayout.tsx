// import { useState } from 'react';
import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
// import { Sidebar } from './Sidebar';
import TopNavbar from '../Headers/TopNavbar';

export const MainLayout = () => {
  // const theme = useTheme();
  // const location = useLocation();
  // const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  // const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Hide navigation sidebar on Products page (including index route)
  // const isProductsPage = location.pathname === '/products' || location.pathname === '/';

  // const handleToggleSidebar = () => {
  //   setIsSidebarOpen((prev) => !prev);
  // };

  return (
    <Box sx={{ display: 'flex', height: '100vh' }}>
      {/* Sidebar - Hide on Products page */}
      {/* {!isProductsPage && (
        <Sidebar
          isOpen={isSidebarOpen}
          onToggle={handleToggleSidebar}
          variant={isMobile ? 'temporary' : 'permanent'}
        />
      )} */}

      {/* Main Content Area with TopNavbar */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(135deg, var(--bg-primary), var(--bg-teritory))',
          minHeight: '100vh',
        }}
      >
        {/* Top Navbar */}
        <TopNavbar />

        {/* Page Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            padding: 3,
            background: 'linear-gradient(to bottom, rgba(251, 191, 36, 0.35), rgba(217, 119, 6, 0.25), rgba(0, 0, 0, 0.5))',
            transition: 'background 0.3s ease',
          }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};
