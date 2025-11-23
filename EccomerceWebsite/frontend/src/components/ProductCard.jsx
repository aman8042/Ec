import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Rating,
  Chip
} from '@mui/material';
import { ShoppingCart, Favorite } from '@mui/icons-material';
import { useCartContext } from '../hooks/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

function ProductCard({ product }) {
  const { addItem } = useCartContext();
  const navigate = useNavigate();
  const isAuthenticated = () => !!localStorage.getItem('token');

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        border: '1px solid rgba(0, 0, 0, 0.06)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
          '& .product-image': {
            transform: 'scale(1.05)',
          },
          '& .add-to-cart-btn': {
            backgroundColor: '#1976d2',
            color: 'white',
          }
        }
      }}
    >
      {/* Product Image */}
      <Box sx={{ position: 'relative', overflow: 'hidden', height: 240 }}>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.title}
          className="product-image"
          sx={{
            height: '100%',
            objectFit: 'contain',
            padding: 2,
            transition: 'transform 0.3s ease',
            backgroundColor: '#fafafa'
          }}
        />

        {/* Discount Badge */}
        {product.discount && (
          <Chip
            label={`-${product.discount}%`}
            color="error"
            size="small"
            sx={{
              position: 'absolute',
              top: 12,
              left: 12,
              fontWeight: 600,
              fontSize: '0.75rem'
            }}
          />
        )}

        {/* Favorite Button */}
        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            borderRadius: '50%',
            p: 0.5,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: 'white',
              transform: 'scale(1.1)'
            }
          }}
        >
          <Favorite sx={{ fontSize: 20, color: '#ccc' }} />
        </Box>
      </Box>

      {/* Product Content */}
      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Typography
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 600,
            fontSize: '1rem',
            lineHeight: 1.3,
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            minHeight: '2.6em'
          }}
        >
          {product.title}
        </Typography>

        {/* Rating */}
        {product.rating && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Rating
              value={product.rating.rate}
              precision={0.1}
              size="small"
              readOnly
              sx={{ mr: 1 }}
            />
            <Typography variant="body2" color="text.secondary">
              ({product.rating.count})
            </Typography>
          </Box>
        )}

        {/* Category */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            textTransform: 'capitalize',
            mb: 2,
            fontSize: '0.875rem'
          }}
        >
          {product.category}
        </Typography>

        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            variant="h6"
            component="span"
            sx={{
              fontWeight: 700,
              color: '#1976d2',
              fontSize: '1.25rem'
            }}
          >
            ${product.price.toFixed(2)}
          </Typography>
          {product.originalPrice && (
            <Typography
              variant="body2"
              component="span"
              sx={{
                textDecoration: 'line-through',
                color: 'text.secondary'
              }}
            >
              ${product.originalPrice.toFixed(2)}
            </Typography>
          )}
        </Box>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ p: 2.5, pt: 0 }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={() => {
            if (!isAuthenticated()) {
              navigate('/login', { replace: true, state: { redirectTo: '/cart' } });
              return;
            }
            addItem(product);
          }}
          className="add-to-cart-btn"
          startIcon={<ShoppingCart />}
          sx={{
            borderRadius: 2,
            py: 1.2,
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '0.95rem',
            borderColor: '#e0e0e0',
            color: '#666',
            transition: 'all 0.3s ease',
            '&:hover': {
              borderColor: '#1976d2',
              backgroundColor: 'rgba(25, 118, 210, 0.04)'
            }
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
