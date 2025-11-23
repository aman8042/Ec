// FakeStore API service
const BASE_URL = 'https://fakestoreapi.com';

// Category mapping matching FakeStore API requirements
export const categoryMapping = {
  'All Products': null,
  'men\'s clothing': 'men\'s clothing',
  'women\'s clothing': 'women\'s clothing',
  'electronics': 'electronics',
  'jewelery': 'jewelery'
};

// Fetch all products
export const fetchAllProducts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products`);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching all products:', error);
    throw error;
  }
};

// Fetch products by category
export const fetchProductsByCategory = async (category) => {
  try {
    const response = await fetch(`${BASE_URL}/products/category/${category}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch products for category: ${category}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching products for category ${category}:`, error);
    throw error;
  }
};

// Fetch products based on our category mapping
export const fetchProductsByMappedCategory = async (categoryKey) => {
  try {
    const mapping = categoryMapping[categoryKey];
    
    if (!mapping) {
      // Fetch all products
      return await fetchAllProducts();
    }
    
    if (Array.isArray(mapping)) {
      // Fetch multiple categories and combine
      const promises = mapping.map(cat => fetchProductsByCategory(cat));
      const results = await Promise.all(promises);
      return results.flat();
    } else {
      // Fetch single category
      return await fetchProductsByCategory(mapping);
    }
  } catch (error) {
    console.error(`Error fetching products for mapped category ${categoryKey}:`, error);
    throw error;
  }
};

// Get all available categories from API
export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`);
    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

// Search products using API with search query
export const searchProducts = async (searchQuery) => {
  try {
    // First get all products
    const allProducts = await fetchAllProducts();
    
    // Filter products based on search query
    const filteredProducts = allProducts.filter(product =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return filteredProducts;
  } catch (error) {
    console.error('Error searching products:', error);
    throw error;
  }
};

// Enhanced product fetching with image fallbacks
export const fetchProductsWithImageFallback = async (categoryKey) => {
  try {
    const products = await fetchProductsByMappedCategory(categoryKey);
    
    // Add image fallbacks and enhancements
    return products.map(product => ({
      ...product,
      image: product.image || `https://via.placeholder.com/300x300.png?text=${encodeURIComponent(product.title)}`,
      // Add backup images for common categories
      fallbackImage: getFallbackImage(product.category)
    }));
  } catch (error) {
    console.error('Error fetching products with fallbacks:', error);
    throw error;
  }
};

// Get fallback images based on category
const getFallbackImage = (category) => {
  const fallbackImages = {
    "men's clothing": "https://via.placeholder.com/300x300.png?text=Men's+Clothing",
    "women's clothing": "https://via.placeholder.com/300x300.png?text=Women's+Clothing",
    "electronics": "https://via.placeholder.com/300x300.png?text=Electronics",
    "jewelery": "https://via.placeholder.com/300x300.png?text=Jewelry",
    "default": "https://via.placeholder.com/300x300.png?text=Product+Image"
  };
  
  return fallbackImages[category] || fallbackImages.default;
};
