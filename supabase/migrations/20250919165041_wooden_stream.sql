-- Insert sample admin user
INSERT OR IGNORE INTO users (id, name, email, phone, role, password_hash) VALUES 
(1, 'Admin User', 'admin@sweetcraft.com', '+1234567890', 'admin', '$2a$10$example.hash');

-- Insert sample products
INSERT OR IGNORE INTO products (id, title, slug, description, price_base, images, category, dietary_tags, rating, is_featured, metadata) VALUES
(1, 'Classic Chocolate Birthday Cake', 'classic-chocolate-birthday-cake', 'Rich, moist chocolate cake with creamy chocolate frosting. Perfect for celebrations!', 450.00, 
 '["https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg", "https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg"]', 
 'Birthday Cakes', '["vegetarian"]', 4.8, 1,
 '{"weight_options": [{"label": "500g", "price": 0}, {"label": "1kg", "price": 200}, {"label": "1.5kg", "price": 350}], "flavor_options": ["Dark Chocolate", "Milk Chocolate", "White Chocolate"], "frosting_options": ["Chocolate Buttercream", "Vanilla Cream", "Cream Cheese"], "addons": [{"name": "Extra Decoration", "price": 50}, {"name": "Edible Photo", "price": 100}, {"name": "Candles Set", "price": 25}]}'),

(2, 'Red Velvet Heart Cake', 'red-velvet-heart-cake', 'Stunning red velvet cake in heart shape with cream cheese frosting. Perfect for romantic occasions.', 520.00,
 '["https://images.pexels.com/photos/1998920/pexels-photo-1998920.jpeg", "https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg"]',
 'Special Occasions', '["vegetarian"]', 4.9, 1,
 '{"weight_options": [{"label": "750g", "price": 0}, {"label": "1kg", "price": 150}, {"label": "1.5kg", "price": 300}], "flavor_options": ["Classic Red Velvet", "Strawberry Velvet"], "frosting_options": ["Cream Cheese", "Vanilla Buttercream"], "addons": [{"name": "Rose Petals", "price": 75}, {"name": "Love Message", "price": 30}]}'),

(3, 'Vanilla Eggless Cupcakes (6 pcs)', 'vanilla-eggless-cupcakes', 'Soft and fluffy eggless vanilla cupcakes topped with colorful buttercream. Vegan-friendly option available.', 280.00,
 '["https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg", "https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg"]',
 'Cupcakes', '["eggless", "vegetarian"]', 4.7, 0,
 '{"weight_options": [{"label": "6 pieces", "price": 0}, {"label": "12 pieces", "price": 250}], "flavor_options": ["Vanilla", "Chocolate", "Strawberry"], "frosting_options": ["Buttercream", "Cream Cheese", "Vegan Cream"], "addons": [{"name": "Custom Toppers", "price": 40}, {"name": "Gift Box", "price": 50}]}'),

(4, 'Three-Tier Wedding Cake', 'three-tier-wedding-cake', 'Elegant three-tier wedding cake with intricate decorations. Customizable flavors for each tier.', 2500.00,
 '["https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg", "https://images.pexels.com/photos/265801/pexels-photo-265801.jpeg"]',
 'Wedding Cakes', '["vegetarian"]', 5.0, 1,
 '{"weight_options": [{"label": "3kg Standard", "price": 0}, {"label": "4kg Deluxe", "price": 500}, {"label": "5kg Premium", "price": 1000}], "flavor_options": ["Mixed (V/C/S)", "All Chocolate", "All Vanilla"], "frosting_options": ["Buttercream", "Fondant", "Cream Cheese"], "addons": [{"name": "Fresh Flowers", "price": 200}, {"name": "Custom Figurines", "price": 300}]}'),

(5, 'Sugar-Free Carrot Cake', 'sugar-free-carrot-cake', 'Healthy carrot cake made with natural sweeteners and whole wheat flour. Guilt-free indulgence!', 380.00,
 '["https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg", "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg"]',
 'Healthy Options', '["sugar-free", "vegetarian", "whole-wheat"]', 4.6, 0,
 '{"weight_options": [{"label": "500g", "price": 0}, {"label": "1kg", "price": 180}], "flavor_options": ["Classic Carrot", "Carrot Walnut"], "frosting_options": ["Sugar-free Cream", "Light Buttercream"], "addons": [{"name": "Nuts Decoration", "price": 35}]}');

-- Insert sample courses
INSERT OR IGNORE INTO courses (id, title, description, price, duration, syllabus, schedule, instructor, preview_video) VALUES
(1, 'Basic Cake Baking Masterclass', 'Learn the fundamentals of cake baking from mixing to decorating. Perfect for beginners!', 1200.00, '4 weeks',
 '["Week 1: Basic Mixing Techniques", "Week 2: Baking & Temperature Control", "Week 3: Simple Frostings", "Week 4: Basic Decoration"]',
 'Every Saturday 10:00 AM - 1:00 PM', 'Chef Maria Rodriguez', 'https://example.com/preview1.mp4'),

(2, 'Advanced Decoration Techniques', 'Master professional cake decorating including fondant work, piping, and sugar flowers.', 1800.00, '6 weeks',
 '["Week 1-2: Fondant Basics", "Week 3-4: Advanced Piping", "Week 5-6: Sugar Flowers & Complex Designs"]',
 'Every Sunday 2:00 PM - 5:00 PM', 'Chef David Kim', 'https://example.com/preview2.mp4'),

(3, 'Wedding Cake Specialist Course', 'Comprehensive course covering multi-tier construction, design planning, and client consultation.', 2500.00, '8 weeks',
 '["Weeks 1-2: Structure & Engineering", "Weeks 3-4: Design Planning", "Weeks 5-6: Advanced Decoration", "Weeks 7-8: Business & Client Relations"]',
 'Flexible timing - Contact for schedule', 'Chef Sarah Johnson', 'https://example.com/preview3.mp4');

-- Insert sample blog posts
INSERT OR IGNORE INTO blog_posts (id, title, slug, content, excerpt, featured_image, category, tags, author_id, is_published, published_at) VALUES
(1, '10 Tips for Perfect Chocolate Cake', 'tips-perfect-chocolate-cake', 
 'Creating the perfect chocolate cake requires attention to detail and the right techniques. Here are our top 10 tips...',
 'Master the art of chocolate cake baking with these professional tips from our expert bakers.',
 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
 'Baking Tips', '["chocolate", "cake", "baking", "tips"]', 1, 1, datetime('now', '-5 days')),

(2, 'The Art of Cake Decoration: A Beginner\'s Guide', 'art-cake-decoration-beginners', 
 'Cake decoration is where baking becomes art. Whether you\'re a complete beginner or looking to refine your skills...',
 'Learn the basics of cake decoration with our comprehensive beginner\'s guide.',
 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg',
 'Decoration', '["decoration", "beginner", "techniques", "art"]', 1, 1, datetime('now', '-3 days'));