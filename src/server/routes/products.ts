import { Router } from 'express';
import { queries } from '../../database/index.js';

// Define the Product type based on the database schema
interface Product {
  id: number;
  title: string;
  slug: string;
  description: string;
  price_base: number;
  images: string; // Stored as JSON string in DB
  category: string;
  dietary_tags: string; // Stored as JSON string in DB
  rating: number;
  is_featured: number; // 0 or 1
  metadata: string; // Stored as JSON string in DB
  created_at: string;
}

export const productRoutes = Router();

// Get all products with optional filters
productRoutes.get('/', (req, res) => {
  try {
    const { category, featured, q } = req.query;
    
    let products;
    if (q) {
      const term = String(q);
      products = queries.getProductsBySearch.all(term, term, term);
    } else if (category) {
      products = queries.getProductsByCategory.all(category);
    } else if (featured) {
      products = queries.getFeaturedProducts.all(parseInt(featured as string) || 6);
    } else {
      products = queries.getAllProducts.all();
    }
    
    // Parse JSON fields
    const formattedProducts = (products as Product[]).map(product => ({
      ...product,
      images: JSON.parse(product.images || '[]'),
      dietary_tags: JSON.parse(product.dietary_tags || '[]'),
      metadata: JSON.parse(product.metadata || '{}')
    }));
    
    res.json(formattedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product by slug
productRoutes.get('/:slug', (req, res) => {
  try {
    const product = queries.getProductBySlug.get(req.params.slug) as Product | undefined;
    
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    // Parse JSON fields
    const formattedProduct = {
      ...product,
      images: JSON.parse(product.images || '[]'),
      dietary_tags: JSON.parse(product.dietary_tags || '[]'),
      metadata: JSON.parse(product.metadata || '{}')
    };
    
    res.json(formattedProduct);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get product categories
productRoutes.get('/categories', (req, res) => {
  try {
    const products = queries.getAllProducts.all() as Product[];
    const categories = [...new Set(products.map(p => p.category))];
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});