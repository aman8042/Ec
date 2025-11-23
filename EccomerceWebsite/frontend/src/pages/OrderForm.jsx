import React, { useMemo, useState } from 'react';
import { Container, Box, Typography, Grid, TextField, Button, Paper, Divider, Chip, Snackbar, Alert } from '@mui/material';
import { useCartContext } from '../hooks/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import { saveOrder } from '../services/orderService.js';

function OrderForm() {
  const { cartItems } = useCartContext();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    landmark: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);

  const subtotal = useMemo(() => cartItems.reduce((t, i) => t + i.price * i.quantity, 0), [cartItems]);
  const tax = useMemo(() => subtotal * 0.08, [subtotal]);
  const shipping = useMemo(() => (subtotal > 0 ? 0 : 0), [subtotal]);
  const total = useMemo(() => subtotal + tax + shipping, [subtotal, tax, shipping]);
  const orderedItems = useMemo(() => cartItems.map(i => i.title || i.name), [cartItems]);

  const validate = () => {
    const e = {};
    if (!form.customer_name.trim()) e.customer_name = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!form.pincode.trim()) e.pincode = 'Required';
    if (!form.landmark.trim()) e.landmark = 'Required';
    if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Must be 10 digits';
    if (form.pincode && !/^\d{6}$/.test(form.pincode)) e.pincode = 'Must be 6 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async () => {
    if (orderedItems.length === 0) {
      navigate('/cart');
      return;
    }
    if (!validate()) return;
    setSubmitting(true);
    const payload = {
      customer_name: form.customer_name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      pincode: form.pincode.trim(),
      landmark: form.landmark.trim(),
      ordered_items: orderedItems,
      total_amount: Number(total.toFixed(2)),
      order_date: new Date().toISOString()
    };
    try {
      await saveOrder(payload);
      setSnackOpen(true);
      setTimeout(() => navigate('/products'), 1500);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>Checkout</Typography>
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>Enter your details to place the order</Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #F0F0F0' }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Name" value={form.customer_name} onChange={handleChange('customer_name')} error={!!errors.customer_name} helperText={errors.customer_name || ''} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Phone Number" value={form.phone} onChange={handleChange('phone')} error={!!errors.phone} helperText={errors.phone || ''} inputProps={{ maxLength: 10 }} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Full Address" value={form.address} onChange={handleChange('address')} error={!!errors.address} helperText={errors.address || ''} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="City" value={form.city} onChange={handleChange('city')} error={!!errors.city} helperText={errors.city || ''} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Pincode" value={form.pincode} onChange={handleChange('pincode')} error={!!errors.pincode} helperText={errors.pincode || ''} inputProps={{ maxLength: 6 }} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Landmark" value={form.landmark} onChange={handleChange('landmark')} error={!!errors.landmark} helperText={errors.landmark || ''} />
              </Grid>
            </Grid>
            <Box sx={{ mt: 3 }}>
              <Button variant="contained" size="large" fullWidth onClick={handleSubmit} disabled={submitting || orderedItems.length === 0}>Place Order</Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid #F0F0F0', position: 'sticky', top: 20 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>Order Details</Typography>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" sx={{ color: 'text.secondary', mb: 1 }}>Items Ordered</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {orderedItems.map((name, idx) => (
                  <Chip key={`${name}-${idx}`} label={name} variant="outlined" />
                ))}
              </Box>
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Total Price" value={`$${total.toFixed(2)}`} InputProps={{ readOnly: true }} />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar open={snackOpen} autoHideDuration={1200} onClose={() => setSnackOpen(false)} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert severity="success" sx={{ width: '100%' }}>Order Successfully Placed!</Alert>
      </Snackbar>
    </Container>
  );
}

export default OrderForm;