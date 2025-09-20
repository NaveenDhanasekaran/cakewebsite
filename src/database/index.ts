import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Resolve database file path. Prefer env var to support Render persistent disks.
const dbPath = process.env.DATABASE_URL || path.join(process.cwd(), 'sweetcraft.db');
// Ensure directory for database exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}
export const db = new Database(dbPath);

// Initialize database with schema
export function initializeDatabase() {
  try {
    console.log('Initializing database...');
    
    // Read and execute schema
    const schemaPath = path.join(process.cwd(), 'src/database/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf-8');
    db.exec(schema);
    
    // Read and execute seed data
    const seedPath = path.join(process.cwd(), 'src/database/seed.sql');
    const seedData = fs.readFileSync(seedPath, 'utf-8');
    db.exec(seedData);
    
    // Seed demo orders if table is empty (for admin dashboard demo)
    try {
      const row = db.prepare("SELECT COUNT(*) as c FROM orders").get() as { c: number };
      if (!row || row.c === 0) {
        const insert = db.prepare(`
          INSERT INTO orders (
            id, customer_data, items, subtotal, delivery_fee,
            discount, total, source, delivery_type, delivery_date,
            delivery_time, notes, status
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        const now = Date.now();
        const demo = [
          {
            id: `ORD${now - 300000}`,
            customer: { name: 'Riya Sharma', phone: '+91-90000-11111' },
            items: [ { title: 'Classic Chocolate Cake (6-inch)', quantity: 1, price: 499 } ],
            subtotal: 499, total: 499, status: 'pending',
          },
          {
            id: `ORD${now - 200000}`,
            customer: { name: 'Arjun Mehta', phone: '+91-90000-22222' },
            items: [ { title: 'Red Velvet Delight (8-inch)', quantity: 1, price: 749 } ],
            subtotal: 749, total: 749, status: 'confirmed',
          },
          {
            id: `ORD${now - 100000}`,
            customer: { name: 'Neha Verma', phone: '+91-90000-33333' },
            items: [ { title: 'Assorted Cupcakes (Box of 6)', quantity: 1, price: 280 } ],
            subtotal: 280, total: 280, status: 'delivered',
          }
        ];
        const common = {
          delivery_fee: 0,
          discount: 0,
          source: 'website',
          delivery_type: 'delivery',
          delivery_date: null,
          delivery_time: null,
          notes: 'Demo seed order',
        };
        const tx = db.transaction(() => {
          for (const o of demo) {
            insert.run(
              o.id,
              JSON.stringify(o.customer),
              JSON.stringify(o.items),
              o.subtotal,
              common.delivery_fee,
              common.discount,
              o.total,
              common.source,
              common.delivery_type,
              common.delivery_date,
              common.delivery_time,
              common.notes,
              o.status
            );
          }
        });
        tx();
        console.log('Seeded demo orders for dashboard');
      }
    } catch (seedErr) {
      console.warn('Demo order seed skipped:', seedErr);
    }

    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}

// Database helper functions
export const queries = {
  // Products
  getAllProducts: db.prepare(`
    SELECT * FROM products 
    WHERE 1=1 
    ORDER BY is_featured DESC, created_at DESC
  `),
  
  getProductBySlug: db.prepare(`
    SELECT * FROM products WHERE slug = ?
  `),
  
  getFeaturedProducts: db.prepare(`
    SELECT * FROM products 
    WHERE is_featured = 1 
    ORDER BY rating DESC 
    LIMIT ?
  `),
  
  getProductsByCategory: db.prepare(`
    SELECT * FROM products 
    WHERE category = ? 
    ORDER BY rating DESC
  `),
  
  getProductsBySearch: db.prepare(`
    SELECT * FROM products
    WHERE (
      LOWER(title) LIKE LOWER('%' || ? || '%') OR
      LOWER(description) LIKE LOWER('%' || ? || '%') OR
      LOWER(category) LIKE LOWER('%' || ? || '%')
    )
    ORDER BY is_featured DESC, rating DESC
  `),
  
  // Orders
  createOrder: db.prepare(`
    INSERT INTO orders (
      id, customer_data, items, subtotal, delivery_fee, 
      discount, total, source, delivery_type, delivery_date, 
      delivery_time, notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  
  getOrderById: db.prepare(`
    SELECT * FROM orders WHERE id = ?
  `),
  
  updateOrderStatus: db.prepare(`
    UPDATE orders 
    SET status = ?, updated_at = CURRENT_TIMESTAMP 
    WHERE id = ?
  `),
  
  getOrdersByStatus: db.prepare(`
    SELECT * FROM orders 
    WHERE status = ? 
    ORDER BY created_at DESC
  `),
  
  getAllOrders: db.prepare(`
    SELECT * FROM orders 
    ORDER BY created_at DESC 
    LIMIT ? OFFSET ?
  `),
  
  // Courses
  getAllCourses: db.prepare(`
    SELECT * FROM courses 
    WHERE is_active = 1 
    ORDER BY created_at DESC
  `),
  
  getCourseById: db.prepare(`
    SELECT * FROM courses WHERE id = ?
  `),
  
  // Analytics
  logEvent: db.prepare(`
    INSERT INTO analytics_events (user_id, session_token, type, meta, page_url)
    VALUES (?, ?, ?, ?, ?)
  `),
  
  logAction: db.prepare(`
    INSERT INTO logs (user_id, session_token, action_type, meta)
    VALUES (?, ?, ?, ?)
  `),
  
  // Chat
  saveChatMessage: db.prepare(`
    INSERT INTO chat_messages (user_id, session_token, message, response, intent, source)
    VALUES (?, ?, ?, ?, ?, ?)
  `),
  
  getChatHistory: db.prepare(`
    SELECT * FROM chat_messages 
    WHERE session_token = ? 
    ORDER BY created_at ASC
  `),
  
  // Blog
  getPublishedPosts: db.prepare(`
    SELECT * FROM blog_posts 
    WHERE is_published = 1 
    ORDER BY published_at DESC 
    LIMIT ? OFFSET ?
  `),
  
  getPostBySlug: db.prepare(`
    SELECT * FROM blog_posts 
    WHERE slug = ? AND is_published = 1
  `),
  
  // Admin analytics
  getOrderStats: db.prepare(`
    SELECT 
      COUNT(*) as total_orders,
      SUM(total) as total_revenue,
      AVG(total) as avg_order_value
    FROM orders 
    WHERE created_at >= date('now', '-30 days')
  `),

  // Admin logs
  getAllLogs: db.prepare(`
    SELECT * FROM logs ORDER BY created_at DESC LIMIT 200
  `),
  
  getTopProducts: db.prepare(`
    SELECT 
      p.title,
      p.price_base,
      COUNT(o.id) as order_count,
      SUM(JSON_EXTRACT(o.items, '$[*].quantity')) as total_quantity
    FROM products p
    LEFT JOIN orders o ON JSON_EXTRACT(o.items, '$[*].product_id') = p.id
    WHERE o.created_at >= date('now', '-30 days')
    GROUP BY p.id
    ORDER BY order_count DESC
    LIMIT 10
  `),
  
  getRevenueByDay: db.prepare(`
    SELECT 
      DATE(created_at) as date,
      COUNT(*) as orders,
      SUM(total) as revenue
    FROM orders 
    WHERE created_at >= date('now', '-30 days')
    GROUP BY DATE(created_at)
    ORDER BY date DESC
  `),

  // --- Admin CRUD: Products ---
  createProduct: db.prepare(`
    INSERT INTO products (title, slug, description, price_base, category, images, dietary_tags, metadata, rating, is_featured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `),
  updateProduct: db.prepare(`
    UPDATE products SET
      title = ?,
      slug = ?,
      description = ?,
      price_base = ?,
      category = ?,
      images = ?,
      dietary_tags = ?,
      metadata = ?,
      rating = ?,
      is_featured = ?
    WHERE id = ?
  `),
  deleteProduct: db.prepare(`
    DELETE FROM products WHERE id = ?
  `),
  listProductsPaged: db.prepare(`
    SELECT * FROM products ORDER BY created_at DESC LIMIT ? OFFSET ?
  `),

  // --- Admin CRUD: Courses ---
  createCourse: db.prepare(`
    INSERT INTO courses (title, syllabus, price, schedule, is_active)
    VALUES (?, ?, ?, ?, ?)
  `),
  updateCourse: db.prepare(`
    UPDATE courses SET
      title = ?,
      syllabus = ?,
      price = ?,
      schedule = ?,
      is_active = ?
    WHERE id = ?
  `),
  deleteCourse: db.prepare(`
    DELETE FROM courses WHERE id = ?
  `),
  listCoursesPaged: db.prepare(`
    SELECT * FROM courses ORDER BY created_at DESC LIMIT ? OFFSET ?
  `),

  // --- Admin CRUD: Blog posts ---
  createBlogPost: db.prepare(`
    INSERT INTO blog_posts (title, slug, content, tags, featured_image, is_published, published_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `),
  updateBlogPost: db.prepare(`
    UPDATE blog_posts SET
      title = ?,
      slug = ?,
      content = ?,
      tags = ?,
      featured_image = ?,
      is_published = ?,
      published_at = ?
    WHERE id = ?
  `),
  deleteBlogPost: db.prepare(`
    DELETE FROM blog_posts WHERE id = ?
  `),
  listBlogPostsPaged: db.prepare(`
    SELECT * FROM blog_posts ORDER BY created_at DESC LIMIT ? OFFSET ?
  `)
};

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Closing database connection...');
  db.close();
  process.exit(0);
});