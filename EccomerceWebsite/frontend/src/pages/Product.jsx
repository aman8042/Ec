import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import { categories } from '../utils/data';
import { fetchProductsWithImageFallback, searchProducts } from '../services/api';
import ProductCard from '../components/ProductCard';

function Product() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState('none');

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = searchQuery.trim()
          ? await searchProducts(searchQuery)
          : await fetchProductsWithImageFallback(selectedCategory);
        setProducts(data);
        setFilteredProducts(data);
      } catch (err) {
        setError('Failed to fetch products. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchProducts, searchQuery ? 500 : 0);
    return () => clearTimeout(timeoutId);
  }, [selectedCategory, searchQuery]);

  // Filter + sort
  useEffect(() => {
    let filtered = products.filter(
      (product) => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    if (ratingFilter > 0) {
      filtered = filtered.filter(
        (product) => product.rating && product.rating.rate >= ratingFilter
      );
    }

    if (sortBy === 'price-low-high') filtered.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high-low') filtered.sort((a, b) => b.price - a.price);

    setFilteredProducts(filtered);
  }, [products, priceRange, ratingFilter, sortBy]);

  const handlePriceChange = (event, newValue) => setPriceRange(newValue);
  const handleSearchChange = (event) => setSearchQuery(event.target.value);
  const clearSearch = () => setSearchQuery('');

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          py: 12,
          textAlign: 'center',
          color: 'white',
          background: 'linear-gradient(135deg, #42a5f5 0%, #478ed1 100%)',
        }}
      >
        <Typography variant="h2" fontWeight={700} mb={2}>
          Discover Amazing Products
        </Typography>
        <Typography variant="h6" maxWidth={600} mx="auto">
          Shop from our curated collection of premium products
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 6 }}>
        {/* Search Bar */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <TextField
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearchChange}
            sx={{
              width: '100%',
              maxWidth: 500,
              '& .MuiOutlinedInput-root': {
                height: 48,
                borderRadius: 24,
                backgroundColor: 'background.paper',
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                '& fieldset': { border: 'none' },
                '&:hover fieldset': { border: 'none' },
                '&.Mui-focused fieldset': { border: '2px solid #007BFF' },
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: 'text.secondary', ml: 1 }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <Button onClick={clearSearch} size="small" sx={{ minWidth: 'auto', p: 0.5, mr: 1, borderRadius: '50%' }}>
                    <Clear fontSize="small" />
                  </Button>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Category Buttons */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? 'contained' : 'outlined'}
              sx={{
                mx: 1,
                px: 3,
                py: 1.5,
                borderRadius: 25,
                textTransform: 'capitalize',
                fontWeight: 500,
                ...(selectedCategory === category
                  ? { bgcolor: 'primary.main', color: 'white', '&:hover': { bgcolor: 'primary.dark' } }
                  : { color: 'text.primary', borderColor: 'grey.300', '&:hover': { borderColor: 'primary.main', color: 'primary.main' } }),
              }}
            >
              {category === 'All Products' ? 'All' : category}
            </Button>
          ))}
        </Box>

        <Grid container spacing={4}>
          {/* Sidebar Filters */}
          <Grid item xs={12} md={3}>
            <Paper 
              sx={{ 
                p: 3, 
                mb: { xs: 3, md: 0 }, 
                borderRadius: 3, 
                border: '1px solid #eee',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                position: 'sticky',
                top: 20,
                maxHeight: 'calc(100vh - 40px)',
                overflow: 'auto'
              }}
            >
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 3, 
                  fontWeight: 600,
                  color: '#1976d2',
                  borderBottom: '2px solid #f0f0f0',
                  pb: 1
                }}
              >
                Filters
              </Typography>

              {/* Price Filter */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="subtitle2" 
                  sx={{ 
                    mb: 2, 
                    fontWeight: 600,
                    color: '#333',
                    fontSize: '0.95rem'
                  }}
                >
                  Price Range
                </Typography>
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mb: 2, 
                    color: '#666',
                    fontSize: '0.875rem',
                    fontWeight: 500
                  }}
                >
                  ${priceRange[0]} - ${priceRange[1]}
                </Typography>
                <Slider 
                  value={priceRange} 
                  onChange={handlePriceChange} 
                  min={0} 
                  max={1000} 
                  step={10} 
                  valueLabelDisplay="auto"
                  sx={{
                    color: '#1976d2',
                    '& .MuiSlider-thumb': {
                      boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
                    }
                  }}
                />
              </Box>

              {/* Rating Filter */}
              <Box sx={{ mb: 4 }}>
                <Typography 
                  variant="subtitle2" 
                  sx={{ 
                    mb: 2, 
                    fontWeight: 600,
                    color: '#333',
                    fontSize: '0.95rem'
                  }}
                >
                  Minimum Rating
                </Typography>
                <FormControl 
                  fullWidth 
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                >
                  <InputLabel sx={{ fontSize: '0.875rem' }}>Rating</InputLabel>
                  <Select 
                    value={ratingFilter} 
                    onChange={(e) => setRatingFilter(e.target.value)}
                    label="Rating"
                    sx={{ fontSize: '0.875rem' }}
                  >
                    <MenuItem value={0} sx={{ fontSize: '0.875rem' }}>All Ratings</MenuItem>
                    <MenuItem value={4} sx={{ fontSize: '0.875rem' }}>4+ Stars ⭐</MenuItem>
                    <MenuItem value={3} sx={{ fontSize: '0.875rem' }}>3+ Stars ⭐</MenuItem>
                    <MenuItem value={2} sx={{ fontSize: '0.875rem' }}>2+ Stars ⭐</MenuItem>
                  </Select>
                </FormControl>
              </Box>

              {/* Sort Filter */}
              <Box>
                <Typography 
                  variant="subtitle2" 
                  sx={{ 
                    mb: 2, 
                    fontWeight: 600,
                    color: '#333',
                    fontSize: '0.95rem'
                  }}
                >
                  Sort Products
                </Typography>
                <FormControl 
                  fullWidth 
                  size="small"
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2
                    }
                  }}
                >
                  <InputLabel sx={{ fontSize: '0.875rem' }}>Sort By</InputLabel>
                  <Select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    label="Sort By"
                    sx={{ fontSize: '0.875rem' }}
                  >
                    <MenuItem value="none" sx={{ fontSize: '0.875rem' }}>Default</MenuItem>
                    <MenuItem value="price-low-high" sx={{ fontSize: '0.875rem' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span>Price: Low to High</span>
                      </Box>
                    </MenuItem>
                    <MenuItem value="price-high-low" sx={{ fontSize: '0.875rem' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <span>Price: High to Low</span>
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Paper>
          </Grid>

          {/* Product Grid */}
          <Grid item xs={12} md={9}>
            {/* Loading */}
            {loading && <Box textAlign="center" py={10}><CircularProgress size={60} /></Box>}
            {/* Error */}
            {error && <Alert severity="error" sx={{ mb: 4 }}>{error}</Alert>}

            {!loading && !error && (
              <>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <Typography variant="h5" fontWeight={600}>
                    {searchQuery ? 'Search Results' : selectedCategory} ({filteredProducts.length})
                  </Typography>
                  {searchQuery && <Chip label={`"${searchQuery}"`} onDelete={clearSearch} color="primary" variant="outlined" />}
                </Box>

                <Grid container spacing={3}>
                  {filteredProducts.map((product) => (
                    <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                      <Box
                        sx={{
                          transition: 'all 0.3s',
                          '&:hover': { transform: 'scale(1.03)', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' },
                        }}
                      >
                        <ProductCard product={product} />
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                {filteredProducts.length === 0 && (
                  <Box textAlign="center" mt={6} py={6} bgcolor="grey.50" borderRadius={2}>
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No products found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting filters or categories
                    </Typography>
                  </Box>
                )}
              </>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
export default Product;