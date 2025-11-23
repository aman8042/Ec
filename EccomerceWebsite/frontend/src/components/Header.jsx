import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Badge,
  IconButton,
  Container
} from '@mui/material';
import { ShoppingCart, Store, AccountCircle } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  // Get cart count from localStorage
  const getCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const [cartCount, setCartCount] = React.useState(getCartCount());

  // Update cart count when localStorage changes
  React.useEffect(() => {
    const handleStorageChange = () => {
      setCartCount(getCartCount());
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom cart update events
    window.addEventListener('cartUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleStorageChange);
    };
  }, []);

  const location = useLocation();

  const isAuthenticated = () => !!localStorage.getItem('token');

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid #F0F0F0',
        boxShadow: 'none'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ px: 0, py: 2 }}>
          {/* Logo/Brand - Minimal Clean */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Store sx={{ mr: 1.5, color: '#007BFF', fontSize: 32 }} />
            <Typography
              variant="h4"
              component={Link}
              to="/"
              sx={{
                fontWeight: 600,
                color: '#1A1A1A',
                textDecoration: 'none',
                fontSize: '1.75rem',
                letterSpacing: '-0.02em',
                fontFamily: '"Poppins", sans-serif'
              }}
            >
              ShopEase
            </Typography>
          </Box>

          {/* Navigation Links - Minimal Clean */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              component={Link}
              to="/"
              color="inherit"
              sx={{
                color: location.pathname === '/' ? '#007BFF' : '#6B6B6B',
                fontWeight: 500,
                textTransform: 'none',
                fontSize: '0.95rem',
                px: 2,
                py: 1,
                borderRadius: 20,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  bgcolor: '#F8F9FA',
                  color: '#007BFF',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              Products
            </Button>

            {/* Cart Button with Badge - Minimal Clean */}
            <IconButton
              component={Link}
              to="/cart"
              sx={{
                color: location.pathname === '/cart' ? '#007BFF' : '#6B6B6B',
                ml: 1,
                p: 1.5,
                borderRadius: 2,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  bgcolor: '#F8F9FA',
                  color: '#007BFF',
                  transform: 'translateY(-1px)'
                }
              }}
            >
              <Badge
                badgeContent={cartCount}
                sx={{
                  '& .MuiBadge-badge': {
                    fontSize: '0.75rem',
                    minWidth: '20px',
                    height: '20px',
                    bgcolor: '#FF6F61',
                    color: 'white',
                    fontWeight: 500
                  }
                }}
              >
                <ShoppingCart sx={{ fontSize: 24 }} />
              </Badge>
            </IconButton>

            {isAuthenticated() ? (
              <IconButton
                component={Link}
                to="/dashboard"
                sx={{
                  color: location.pathname === '/dashboard' ? '#007BFF' : '#6B6B6B',
                  ml: 1,
                  p: 1.5,
                  borderRadius: 2,
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    bgcolor: '#F8F9FA',
                    color: '#007BFF',
                    transform: 'translateY(-1px)'
                  }
                }}
                aria-label="Profile"
              >
                <AccountCircle sx={{ fontSize: 26 }} />
              </IconButton>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  color="inherit"
                  sx={{
                    color: location.pathname === '/login' ? '#007BFF' : '#6B6B6B',
                    fontWeight: 500,
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    px: 2,
                    py: 1,
                    borderRadius: 20,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      bgcolor: '#F8F9FA',
                      color: '#007BFF',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/signup"
                  variant="contained"
                  sx={{
                    textTransform: 'none',
                    fontSize: '0.95rem',
                    px: 3,
                    py: 1.25,
                    borderRadius: 20,
                    fontWeight: 500,
                    bgcolor: '#007BFF',
                    boxShadow: 'none',
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                      bgcolor: '#0056CC',
                      transform: 'translateY(-1px)',
                      boxShadow: '0 4px 12px rgba(0, 123, 255, 0.25)'
                    }
                  }}
                >
                  Sign Up
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
