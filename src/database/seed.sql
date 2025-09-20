-- Seed data for SweetCraft

-- Products
INSERT OR IGNORE INTO products (title, slug, description, price_base, category, images, dietary_tags, metadata, rating, is_featured)
VALUES
('Classic Chocolate Cake', 'classic-chocolate-cake', 'Rich and moist chocolate cake topped with creamy chocolate ganache.', 499, 'Birthday',
  '["/images/choco1.jpg", "/images/choco2.jpg"]', '["with egg", "bestseller"]', '{"sizes":["6-inch","8-inch","1kg"],"flavors":["Chocolate"]}', 4.8, 1),
('Red Velvet Delight', 'red-velvet-delight', 'Velvety smooth red velvet cake with cream cheese frosting.', 549, 'Birthday',
  '["/images/red1.jpg", "/images/red2.jpg"]', '["eggless","bestseller"]', '{"sizes":["6-inch","8-inch"],"flavors":["Red Velvet"]}', 4.7, 1),
('Elegant Wedding Tier', 'elegant-wedding-tier', 'Two-tier wedding cake with customizable design and flavors.', 2499, 'Wedding',
  '["/images/wed1.jpg", "/images/wed2.jpg"]', '["custom","premium"]', '{"sizes":["2-tier","3-tier"],"flavors":["Vanilla","Chocolate","Red Velvet"]}', 4.9, 1),
('Gluten-Free Vanilla', 'gluten-free-vanilla', 'Light and fluffy gluten-free vanilla cake for special diets.', 599, 'Special Diets',
  '["/images/gf1.jpg"]', '["gluten-free"]', '{"sizes":["6-inch","8-inch"],"flavors":["Vanilla"]}', 4.6, 0),
('Assorted Cupcakes', 'assorted-cupcakes', 'Box of 6 assorted cupcakes with mixed flavors.', 280, 'Bestsellers',
  '["/images/cup1.jpg"]', '["eggless"]', '{"sizes":["Box of 6","Box of 12"],"flavors":["Mix"]}', 4.5, 1);

-- Additional demo cakes
INSERT OR IGNORE INTO products (title, slug, description, price_base, category, images, dietary_tags, metadata, rating, is_featured)
VALUES
('Butterscotch Bliss', 'butterscotch-bliss', 'Crunchy praline layers with smooth butterscotch cream.', 529, 'Birthday',
  '["/images/butt1.jpg"]', '["with egg"]', '{"sizes":["6-inch","8-inch"],"flavors":["Butterscotch"],"weight_options":[{"label":"6-inch","price":0},{"label":"8-inch","price":200}],"addons":[{"name":"Extra Praline","price":60},{"name":"Candles","price":30}]}', 4.6, 0),
('Fruit Fiesta', 'fruit-fiesta', 'Fresh seasonal fruits on vanilla sponge with light cream.', 599, 'Bestsellers',
  '["/images/fruit1.jpg"]', '["eggless"]', '{"sizes":["6-inch","8-inch"],"flavors":["Vanilla"],"weight_options":[{"label":"6-inch","price":0},{"label":"8-inch","price":220}],"addons":[{"name":"Extra Fruits","price":80}]}', 4.7, 1),
('Black Forest Classic', 'black-forest-classic', 'Layers of chocolate sponge, cherries, and whipped cream.', 519, 'Birthday',
  '["/images/bf1.jpg"]', '["with egg"]', '{"sizes":["6-inch","8-inch"],"flavors":["Chocolate"],"weight_options":[{"label":"6-inch","price":0},{"label":"8-inch","price":180}],"addons":[{"name":"Extra Cherries","price":50}]}', 4.6, 0),
('Pineapple Sunshine', 'pineapple-sunshine', 'Tropical pineapple cake with juicy chunks and cream.', 499, 'Special Diets',
  '["/images/pine1.jpg"]', '["eggless"]', '{"sizes":["6-inch","8-inch"],"flavors":["Pineapple"],"weight_options":[{"label":"6-inch","price":0},{"label":"8-inch","price":150}],"addons":[{"name":"Extra Pineapple","price":40}]}', 4.5, 0),
('Oreo Crunch', 'oreo-crunch', 'Cookies and cream overload with Oreo crumble.', 579, 'Bestsellers',
  '["/images/oreo1.jpg"]', '["eggless"]', '{"sizes":["6-inch","8-inch"],"flavors":["Chocolate","Vanilla"],"weight_options":[{"label":"6-inch","price":0},{"label":"8-inch","price":210}],"addons":[{"name":"Extra Oreo","price":50}]}', 4.7, 1);

-- Product variants
INSERT OR IGNORE INTO product_variants (product_id, name, additional_price)
SELECT id, '6-inch', 0 FROM products WHERE slug IN ('classic-chocolate-cake','red-velvet-delight','gluten-free-vanilla');
INSERT OR IGNORE INTO product_variants (product_id, name, additional_price)
SELECT id, '8-inch', 200 FROM products WHERE slug IN ('classic-chocolate-cake','red-velvet-delight','gluten-free-vanilla');
INSERT OR IGNORE INTO product_variants (product_id, name, additional_price)
SELECT id, 'Eggless', 50 FROM products WHERE slug IN ('classic-chocolate-cake');

-- Courses
INSERT OR IGNORE INTO courses (title, syllabus, price, schedule, is_active)
VALUES
('Basic Cake Baking Masterclass', '["Oven basics","Batter mixing","Baking time","Frosting basics"]', 1200, '{"duration":"4 weeks","days":"Sat-Sun"}', 1),
('Advanced Decoration Techniques', '["Piping","Fondant work","Sugar flowers","Airbrushing"]', 1800, '{"duration":"6 weeks","days":"Sat"}', 1),
('Wedding Cake Specialist', '["Structural support","Tier setup","Elegant designs","Delivery tips"]', 2500, '{"duration":"8 weeks","days":"Sun"}', 1);

-- Blog posts
INSERT OR IGNORE INTO blog_posts (title, slug, content, tags, featured_image, is_published, published_at)
VALUES
('5 Tips for a Perfect Chocolate Cake', 'tips-perfect-chocolate-cake', 'Content about perfect chocolate cake...', '["baking","chocolate"]', '/images/blog1.jpg', 1, datetime('now')),
('Choosing the Right Wedding Cake', 'choosing-right-wedding-cake', 'Content about wedding cakes...', '["wedding","guide"]', '/images/blog2.jpg', 1, datetime('now'));
