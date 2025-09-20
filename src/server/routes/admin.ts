import { Router, Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { queries } from '../../database/index.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret-key';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'admin123';

export const adminRoutes = Router();

// Admin Login
adminRoutes.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = jwt.sign({ user: 'admin' }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ success: true, token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// ----------------------
// Products CRUD
// ----------------------
adminRoutes.get('/products', (req, res) => {
  try {
    const { page = '1', limit = '20' } = req.query as Record<string, string>;
    const pg = parseInt(page) || 1;
    const lm = parseInt(limit) || 20;
    const offset = (pg - 1) * lm;
    const rows = (queries as any).listProductsPaged.all(lm, offset);
    res.json(rows);
  } catch (err) {
    console.error('Admin list products error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.post('/products', (req, res) => {
  try {
    const { title, slug, description = '', price_base, category = '', images = '[]', dietary_tags = '[]', metadata = '{}', rating = 5, is_featured = 0 } = req.body || {};
    (queries as any).createProduct.run(title, slug, description, Number(price_base) || 0, category, JSON.stringify(images), JSON.stringify(dietary_tags), JSON.stringify(metadata), Number(rating) || 5, is_featured ? 1 : 0);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin create product error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.put('/products/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, slug, description = '', price_base, category = '', images = '[]', dietary_tags = '[]', metadata = '{}', rating = 5, is_featured = 0 } = req.body || {};
    (queries as any).updateProduct.run(title, slug, description, Number(price_base) || 0, category, JSON.stringify(images), JSON.stringify(dietary_tags), JSON.stringify(metadata), Number(rating) || 5, is_featured ? 1 : 0, id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin update product error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.delete('/products/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    (queries as any).deleteProduct.run(id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin delete product error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ----------------------
// Courses CRUD
// ----------------------
adminRoutes.get('/courses', (req, res) => {
  try {
    const { page = '1', limit = '20' } = req.query as Record<string, string>;
    const pg = parseInt(page) || 1;
    const lm = parseInt(limit) || 20;
    const offset = (pg - 1) * lm;
    const rows = (queries as any).listCoursesPaged.all(lm, offset);
    res.json(rows);
  } catch (err) {
    console.error('Admin list courses error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.post('/courses', (req, res) => {
  try {
    const { title, syllabus = [], price, schedule = {}, is_active = 1 } = req.body || {};
    (queries as any).createCourse.run(title, JSON.stringify(syllabus), Number(price) || 0, JSON.stringify(schedule), is_active ? 1 : 0);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin create course error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.put('/courses/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, syllabus = [], price, schedule = {}, is_active = 1 } = req.body || {};
    (queries as any).updateCourse.run(title, JSON.stringify(syllabus), Number(price) || 0, JSON.stringify(schedule), is_active ? 1 : 0, id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin update course error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.delete('/courses/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    (queries as any).deleteCourse.run(id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin delete course error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ----------------------
// Blog posts CRUD
// ----------------------
adminRoutes.get('/blog-posts', (req, res) => {
  try {
    const { page = '1', limit = '20' } = req.query as Record<string, string>;
    const pg = parseInt(page) || 1;
    const lm = parseInt(limit) || 20;
    const offset = (pg - 1) * lm;
    const rows = (queries as any).listBlogPostsPaged.all(lm, offset);
    res.json(rows);
  } catch (err) {
    console.error('Admin list blog posts error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.post('/blog-posts', (req, res) => {
  try {
    const { title, slug, content, tags = [], featured_image = '', is_published = 0 } = req.body || {};
    const published_at = is_published ? new Date().toISOString() : null;
    (queries as any).createBlogPost.run(title, slug, content, JSON.stringify(tags), featured_image, is_published ? 1 : 0, published_at);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin create blog post error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.put('/blog-posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, slug, content, tags = [], featured_image = '', is_published = 0, published_at = null } = req.body || {};
    (queries as any).updateBlogPost.run(title, slug, content, JSON.stringify(tags), featured_image, is_published ? 1 : 0, published_at, id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin update blog post error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

adminRoutes.delete('/blog-posts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    (queries as any).deleteBlogPost.run(id);
    res.json({ success: true });
  } catch (err) {
    console.error('Admin delete blog post error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Auth Middleware
const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }
  try {
    jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' });
  }
};

// Apply middleware to all subsequent admin routes
adminRoutes.use(authenticateAdmin);

// Get all orders for admin
adminRoutes.get('/orders', (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    
    let orders;
    if (status) {
      orders = queries.getOrdersByStatus.all(status);
    } else {
      orders = queries.getAllOrders.all(parseInt(limit as string), offset);
    }
    
    // Use the Order type defined in orders.ts (assuming it's available, or define it here)
    const formattedOrders = (orders as any[]).map(order => ({
      ...order,
      customer: JSON.parse(order.customer_data),
      items: JSON.parse(order.items)
    }));
    
    res.json(formattedOrders);
  } catch (error) {
    console.error('Error fetching admin orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get analytics data
adminRoutes.get('/analytics/overview', (req, res) => {
  try {
    const orderStats = queries.getOrderStats.get();
    const topProducts = queries.getTopProducts.all();
    const revenueByDay = queries.getRevenueByDay.all();
    
    res.json({
      stats: orderStats || { total_orders: 0, total_revenue: 0, avg_order_value: 0 },
      top_products: topProducts || [],
      revenue_chart: revenueByDay || []
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get recent activity logs
adminRoutes.get('/logs', (req, res) => {
  try {
    const logs = queries.getAllLogs?.all() || [];
    res.json(logs);
  } catch (error) {
    console.error('Error fetching logs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update product (placeholder for admin panel)
adminRoutes.put('/products/:id', (req, res) => {
  try {
    // This would update a product
    console.log('Update product:', req.params.id, req.body);
    res.json({ success: true, message: 'Product updated' });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new product (placeholder)
adminRoutes.post('/products', (req, res) => {
  try {
    console.log('Create product:', req.body);
    res.json({ success: true, message: 'Product created' });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});