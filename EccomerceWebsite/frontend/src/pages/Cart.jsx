import React from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  IconButton,
  Divider,
  Paper,
} from '@mui/material';
import { Add, Remove, Delete } from '@mui/icons-material';
import { useCartContext } from '../hooks/CartContext.jsx'; // ✅ fixed import
import { useNavigate } from 'react-router-dom';

function Cart() {
  const { cartItems, updateQuantity, removeItem, clearCart } = useCartContext();
  const navigate = useNavigate();

  // ✅ Calculate subtotal (before tax/shipping)
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // ✅ Example fixed shipping (set to free for now)
  const shipping = subtotal > 0 ? 0 : 0;

  // ✅ Example tax (8%)
  const tax = subtotal * 0.08;

  // ✅ Final total
  const total = subtotal + tax + shipping;

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Typography variant="h4" gutterBottom>
            Your Cart
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Your cart is empty
          </Typography>
          <Button variant="contained" href="/" sx={{ mt: 3 }}>
            Continue Shopping
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{ fontWeight: 600 }}
        >
          Shopping Cart
        </Typography>
        <Typography variant="h6" sx={{ color: 'text.secondary' }}>
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Cart Items */}
        <Grid item xs={12} md={8}>
          {cartItems.map((item) => (
            <Card
              key={item.id}
              sx={{
                mb: 3,
                borderRadius: 3,
                border: '1px solid #F0F0F0',
                boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Grid container spacing={3} alignItems="center">
                  {/* Image */}
                  <Grid item xs={12} sm={3}>
                    <Box
                      sx={{
                        bgcolor: '#FAFAFA',
                        borderRadius: 2,
                        p: 2,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title || item.name}
                        style={{
                          width: '100%',
                          maxHeight: '120px',
                          objectFit: 'contain',
                        }}
                      />
                    </Box>
                  </Grid>

                  {/* Info */}
                  <Grid item xs={12} sm={5}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                      {item.title || item.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        mb: 1,
                        bgcolor: '#F8F9FA',
                        px: 1.2,
                        py: 0.4,
                        borderRadius: 1,
                        display: 'inline-block',
                      }}
                    >
                      {item.category}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ color: '#007BFF', fontWeight: 700 }}
                    >
                      ${item.price.toFixed(2)}
                    </Typography>
                    <Typography sx={{ mt: 1, fontWeight: 600 }}>
                      Subtotal: ${(item.price * item.quantity).toFixed(2)}
                    </Typography>
                  </Grid>

                  {/* Quantity + Remove */}
                  <Grid item xs={12} sm={4}>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 2,
                      }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          border: '1px solid #E0E0E0',
                          borderRadius: 2,
                        }}
                      >
                        <IconButton
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          size="small"
                          disabled={item.quantity <= 1}
                        >
                          <Remove fontSize="small" />
                        </IconButton>
                        <Typography sx={{ mx: 2, fontWeight: 600 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          size="small"
                        >
                          <Add fontSize="small" />
                        </IconButton>
                      </Box>

                      <Button
                        startIcon={<Delete />}
                        color="error"
                        variant="outlined"
                        size="small"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 4,
              borderRadius: 3,
              border: '1px solid #F0F0F0',
              position: 'sticky',
              top: 20,
            }}
          >
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
              Order Summary
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Items ({cartItems.length}):</Typography>
                <Typography>${subtotal.toFixed(2)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Shipping:</Typography>
                <Typography color="success.main">Free</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography>Tax (8%):</Typography>
                <Typography>${tax.toFixed(2)}</Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                Total:
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#007BFF' }}>
                ${total.toFixed(2)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button variant="contained" fullWidth size="large" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </Button>
              <Button variant="outlined" fullWidth onClick={clearCart}>
                Clear Cart
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default Cart;
