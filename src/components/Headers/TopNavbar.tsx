// import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

import logo from '../../assets/logo.jpeg'
import { AppBar, Box, Toolbar, IconButton, Typography, Badge } from "@mui/material";
import {
  ShoppingCart as ShoppingCartIcon,
} from "@mui/icons-material";
// import SearchBar from "./SearchBar";
import GlobalSearch from "./GlobalSearch";
import { selectCartCount } from "../../service/cart/selectors";

const TopNavbar: React.FC = () => {
  const navigate = useNavigate();
  // const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  // const open = Boolean(anchorEl);
  const cartItemCount = useSelector(selectCartCount);

  // const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
  //   setAnchorEl(event.currentTarget);
  // };

  // const handleClose = () => {
  //   setAnchorEl(null);
  // };

  // const handleMenuItemClick = (action: string) => {
  //   handleClose();
  //   // Handle different actions
  //   console.log(`Action: ${action}`);
  // };

  const handleCartClick = () => {
    navigate('/cart');
  };
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "var(--bg-nav-primary)",
        color: "var(--text-primary)",
        // borderBottom: "1px solid rgba(201, 176, 55, 0.2)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: "64px" }}>
        {/* Left Side - Page Title */}
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              color: "var(--text-primary)",
            }}

            onClick={() => navigate("products")}
          > 

          <img src={logo} alt="Logo Image"  style={{height:'100px'}}/>

          </Typography>
        </Box>
        <Box sx={{ width: "100%", display: 'flex', justifyContent: 'center', flex: 1 }} > <GlobalSearch /></Box>

        {/* Right Side - Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Seller Site Button */}
          {/* <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              cursor: "pointer",
              padding: "6px 12px",
              borderRadius: 1,
              "&:hover": {
                backgroundColor: "rgba(201, 176, 55, 0.08)",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                color: "var(--text-primary)",
              }}
            >
              Seller site
            </Typography>
            <OpenInNewIcon sx={{ fontSize: 16 }} />
          </Box> */}

          {/* Deals Site Button */}
          {/* <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              cursor: "pointer",
              padding: "6px 12px",
              borderRadius: 1,
              "&:hover": {
                backgroundColor: "rgba(201, 176, 55, 0.08)",
              },
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontSize: "0.875rem",
                color: "var(--text-primary)",
              }}
            >
              Deals site
            </Typography>
            <OpenInNewIcon sx={{ fontSize: 16 }} />
          </Box> */}

          {/* Search Bar */}
          {/* <SearchBar /> */}

          <IconButton ><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />  <circle cx="10" cy="6" r="2" />   <line x1="4" y1="12" x2="20" y2="12" /> <circle cx="14" cy="12" r="2" /> <line x1="4" y1="18" x2="20" y2="18" /><circle cx="8" cy="18" r="2" /> </svg>
          </IconButton>

          {/* Cart Icon with Badge */}
          <IconButton
            onClick={handleCartClick}
            sx={{
              color: "var(--text-primary)",
            }}
          >
            <Badge
              badgeContent={cartItemCount}
              sx={{
                '& .MuiBadge-badge': {
                  backgroundColor: 'var(--color-antique-gold)',
                  color: '#000',
                  fontWeight: 600,
                },
              }}
            >
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {/* Notifications Icon */}
          {/* <IconButton
            sx={{
              color: "var(--text-primary)",
            }}
          >
            {/* <NotificationsIcon /> 
          </IconButton> */}

          {/* Profile Avatar 
          <IconButton
            onClick={handleProfileClick}
            sx={{
              padding: 0.5,
            }}
          >
            <Avatar
              sx={{
                width: 36,
                height: 36,
                // bgcolor: "var(--color-antique-gold)",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              KD
            </Avatar>
          </IconButton>

          {/* Profile Menu */}
          {/* <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            onClick={handleClose}
            transformOrigin={{ horizontal: "right", vertical: "top" }}
            anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
            PaperProps={{
              elevation: 3,
              sx: {
                minWidth: 200,
                mt: 1.5,
                borderRadius: 2,
                "& .MuiMenuItem-root": {
                  px: 2,
                  py: 1.5,
                  borderRadius: 1,
                  mx: 1,
                  "&:hover": {
                    backgroundColor: "rgba(201, 176, 55, 0.08)",
                  },
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                Kind Dispo
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.875rem" }}>
                kind@example.com
              </Typography>
            </Box>
            <Divider />
            <MenuItem onClick={() => handleMenuItemClick("profile")}>
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Profile</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("settings")}>
              <ListItemIcon>
                <SettingsIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Account Settings</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("help")}>
              <ListItemIcon>
                <HelpIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Help</ListItemText>
            </MenuItem>
            <Divider />
            <MenuItem onClick={() => handleMenuItemClick("logout")}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Logout</ListItemText>
            </MenuItem>
          </Menu> */}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopNavbar;
