import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { toast } from 'react-hot-toast';
import { Header } from './components/Layout/Header';
import { Footer } from './components/Layout/Footer';
import { HeroCarousel } from './components/Home/HeroCarousel';
import { QuickShop } from './components/Home/QuickShop';
import { ProductCard } from './components/Common/ProductCard';
import { ProductDetail } from './components/Shop/ProductDetail';
import { CartDrawer } from './components/Shop/CartDrawer';
import { ChatWidget } from './components/Chat/ChatWidget';
import { CartProvider } from './hooks/useCart';
import { Product } from './types';
import { motion } from 'framer-motion';
import { demoProducts } from './data/demoProducts';
import { LoginModal } from './components/Auth/LoginModal';
import { CoursesShowcase } from './components/Home/CoursesShowcase';
import { BlogShowcase } from './components/Home/BlogShowcase';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isCoursesPage = location.pathname.startsWith('/courses');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const productsRef = useRef<HTMLDivElement | null>(null);
  const [showShop, setShowShop] = useState(false);

  // Fetch featured products
  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  // Map known slugs to demo images so every cake shows a picture
  const demoImagesBySlug: Record<string, string> = {
    'classic-chocolate-cake': 'https://images.unsplash.com/photo-1599785209794-6003b2f9ac9e?q=80&w=1200&auto=format&fit=crop',
    'red-velvet-delight': 'https://images.unsplash.com/photo-1541781286675-5a6b54b6b2ab?q=80&w=1200&auto=format&fit=crop',
    'elegant-wedding-tier': 'https://images.unsplash.com/photo-1511690078903-71dc5a59c4e4?q=80&w=1200&auto=format&fit=crop',
    'gluten-free-vanilla': 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop',
    'assorted-cupcakes': 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?q=80&w=1200&auto=format&fit=crop',
    'butterscotch-bliss': 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop',
    'fruit-fiesta': 'https://images.unsplash.com/photo-1562440499-64c9a111f713?q=80&w=1200&auto=format&fit=crop',
    'black-forest-classic': 'https://images.unsplash.com/photo-1582653291997-079f0e67b580?q=80&w=1200&auto=format&fit=crop',
    'pineapple-sunshine': 'https://images.unsplash.com/photo-1589308078052-918dc4b00b84?q=80&w=1200&auto=format&fit=crop',
    'oreo-crunch': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476b?q=80&w=1200&auto=format&fit=crop',
  };

  // Demo mode: bypass API and use local demo products with guaranteed images
  const DEMO_MODE = true;

  const ensureImage = (p: Product): Product => {
    const first = Array.isArray(p.images) && p.images.length > 0 ? p.images[0] : '';
    const isAbs = typeof first === 'string' && /^(http|https):\/\//.test(first);
    const demo = demoImagesBySlug[(p as any).slug as string];
    if (!isAbs) {
      return { ...p, images: [demo || 'https://images.unsplash.com/photo-1559628233-3f7bb7555d4c?q=80&w=1200&auto=format&fit=crop'] as any };
    }
    return p;
  };

  const fetchFeaturedProducts = async () => {
    try {
      if (DEMO_MODE) {
        setProducts(demoProducts.slice(0, 6).map(ensureImage));
        return;
      }
      console.log('[App] fetchFeaturedProducts');
      const response = await fetch('/api/products?featured=6');
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data.map(ensureImage));
      } else {
        setProducts(demoProducts.slice(0, 6).map(ensureImage));
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      toast.error('Unable to load featured products');
      setProducts(demoProducts.slice(0, 6).map(ensureImage));
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAllProducts = async () => {
    const scrollToProductsTop = () => {
      // scroll to the products section accounting for sticky header height
      const el = productsRef.current;
      if (el) {
        const headerOffset = 80; // approx header height
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    try {
      setIsLoading(true);
      toast.loading('Loading all products…', { id: 'loadProducts' });
      if (DEMO_MODE) {
        const data = demoProducts.map(ensureImage);
        setProducts(data);
        setActiveCategory(null);
        setShowShop(true);
        scrollToProductsTop();
        toast.success(`Loaded ${data.length} products`, { id: 'loadProducts' });
        return;
      }
      const response = await fetch('/api/products');
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data.map(ensureImage));
      } else {
        setProducts(demoProducts.map(ensureImage));
      }
      setActiveCategory(null);
      setShowShop(true);
      scrollToProductsTop();
      const count = Array.isArray(data) ? data.length : demoProducts.length;
      toast.success(`Loaded ${count} products`, { id: 'loadProducts' });
    } catch (error) {
      console.error('Error fetching all products:', error);
      toast.error('Failed to load products', { id: 'loadProducts' });
      setProducts(demoProducts.map(ensureImage));
      setShowShop(true);
    } finally {
      setIsLoading(false);
    }
  };

  const searchProducts = async (term: string) => {
    try {
      setIsLoading(true);
      if (!term || DEMO_MODE) {
        await fetchAllProducts();
        return;
      }
      toast.loading('Searching…', { id: 'search' });
      const res = await fetch(`/api/products?q=${encodeURIComponent(term)}`);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        setProducts(data.map(ensureImage));
      } else {
        const t = term.toLowerCase();
        const local = demoProducts.filter(p =>
          p.title.toLowerCase().includes(t) ||
          p.description.toLowerCase().includes(t) ||
          p.category.toLowerCase().includes(t)
        ).map(ensureImage);
        setProducts(local);
      }
      setActiveCategory(null);
      setShowShop(true);
      {
        const headerOffset = 80;
        const el = productsRef.current;
        const y = el ? el.getBoundingClientRect().top + window.scrollY - headerOffset : 0;
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
      }
      const count = Array.isArray(data) ? data.length : undefined;
      toast.success(`Found ${count ?? 'some'} item(s)`, { id: 'search' });
    } catch (e) {
      console.error('Error searching products:', e);
      toast.error('Search failed', { id: 'search' });
      const t = term.toLowerCase();
      const local = demoProducts.filter(p =>
        p.title.toLowerCase().includes(t) ||
        p.description.toLowerCase().includes(t) ||
        p.category.toLowerCase().includes(t)
      );
      setProducts(local);
      setShowShop(true);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchByCategory = async (category: string | null) => {
    try {
      setIsLoading(true);
      // Map UI category names to backend categories when needed
      console.log('[App] Category clicked:', category);
      toast.loading(`Loading ${category ?? 'products'}…`, { id: 'cat' });
      const apiCategory = category === 'Anniversary' ? 'Wedding' : category;
      // Optimistically filter currently loaded list so UI responds instantly
      if (apiCategory) {
        const localFiltered = products.filter(p => p.category === apiCategory);
        if (localFiltered.length > 0) {
          setProducts(localFiltered);
        }
      }
      setActiveCategory(category);
      setShowShop(true);
      {
        const headerOffset = 80;
        const el = productsRef.current;
        const y = el ? el.getBoundingClientRect().top + window.scrollY - headerOffset : 0;
        window.scrollTo({ top: y < 0 ? 0 : y, behavior: 'smooth' });
      }

      if (DEMO_MODE) {
        const local = demoProducts.filter(p => !apiCategory || p.category === apiCategory).map(ensureImage);
        setProducts(local);
      } else {
        // Fetch from server to ensure complete list
        const url = apiCategory ? `/api/products?category=${encodeURIComponent(apiCategory)}` : '/api/products?featured=6';
        const res = await fetch(url);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data.map(ensureImage));
        } else {
          const local = demoProducts.filter(p => !apiCategory || p.category === apiCategory).map(ensureImage);
          setProducts(local);
        }
      }
      toast.success(`Loaded ${category ?? 'selected'} items`, { id: 'cat' });
    } catch (e) {
      console.error('Error fetching category products:', e);
      toast.error('Failed to load category', { id: 'cat' });
      const apiCategory = category === 'Anniversary' ? 'Wedding' : category;
      const local = demoProducts.filter(p => !apiCategory || p.category === apiCategory);
      setProducts(local);
      setShowShop(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleProductView = (product: Product) => {
    setSelectedProduct(product);
    
    // Log analytics event (skip in demo mode)
    if (!DEMO_MODE) {
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'product_view',
          meta: {
            product_id: product.id,
            product_title: product.title,
            category: product.category
          },
          session_token: getSessionToken(),
          page_url: window.location.href
        })
      }).catch(console.error);
    }
  };

  const getSessionToken = () => {
    let token = sessionStorage.getItem('sweetcraft_session');
    if (!token) {
      token = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('sweetcraft_session', token);
    }
    return token;
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-br from-cream-50 to-pink-50">
        <Header
          onCartClick={() => setIsCartOpen(true)}
          onSearch={searchProducts}
          onShopClick={() => fetchAllProducts()}
          onHomeClick={() => {
            setShowShop(false);
            setActiveCategory(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        
        <main>
          {/* Courses Page */}
          {isCoursesPage ? (
            <CoursesShowcase />
          ) : (
            <>
              {/* Home Hero + Quick Shop (hidden in Shop view) */}
              {!showShop && (
                <>
                  {/* Hero Section */}
                  <HeroCarousel
                    onOrderNow={() => {
                      fetchAllProducts();
                    }}
                    onViewGallery={() => {
                      fetchAllProducts();
                    }}
                    onJoinCourse={() => {
                      navigate('/courses');
                    }}
                    onCourseDetails={() => {
                      navigate('/courses');
                    }}
                  />
                  {/* Quick Shop Categories */}
                  <QuickShop
                    onSelectCategory={(key) => fetchByCategory(key)}
                    onViewAll={() => fetchAllProducts()}
                  />
                </>
              )}

              {/* Featured/Category Products Section (acts as Shop view) */}
              <section className="py-16 bg-white" ref={productsRef}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  {/* Shop toolbar */}
                  {showShop && (
                    <div className="flex items-center justify-between mb-6">
                      <button
                        onClick={() => { setShowShop(false); setActiveCategory(null); fetchFeaturedProducts(); }}
                        className="text-sm text-pink-600 hover:text-pink-700 underline"
                      >
                        ← Back to Home
                      </button>
                      <div className="text-sm text-gray-500">
                        {products.length} item(s)
                      </div>
                    </div>
                  )}
                  <div className="text-center mb-12">
                    <motion.h2
                      className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      {activeCategory ? `${activeCategory} Cakes` : 'Featured Cakes'}
                    </motion.h2>
                    <motion.p
                      className="text-lg text-gray-600 max-w-2xl mx-auto"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      Handcrafted with love, designed to make your celebrations unforgettable
                    </motion.p>
                  </div>

                  {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {[...Array(6)].map((_, index) => (
                        <div key={index} className="animate-pulse">
                          <div className="bg-gray-200 h-64 rounded-2xl mb-4"></div>
                          <div className="space-y-2">
                            <div className="bg-gray-200 h-4 rounded w-3/4"></div>
                            <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                            <div className="bg-gray-200 h-6 rounded w-1/4"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : products.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {products.map((product, index) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                          <ProductCard
                            product={product}
                            onViewDetails={handleProductView}
                          />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20">
                      <p className="text-gray-600 mb-6">No products available to display.</p>
                      <div className="flex items-center justify-center gap-3">
                        <button
                          className="bg-black text-white px-5 py-3 rounded-md text-sm hover:bg-gray-800"
                          onClick={() => { setProducts(demoProducts); setShowShop(true); }}
                        >
                          Show Demo Cakes
                        </button>
                        <button
                          className="px-5 py-3 rounded-md border border-gray-300 text-sm hover:border-pink-400 hover:text-pink-600"
                          onClick={() => fetchAllProducts()}
                        >
                          Try Reload
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          {/* Virtual Courses Showcase on Home only */}
          {!showShop && !isCoursesPage && (
            <CoursesShowcase />
          )}

          {/* Blog highlight on Home with anchor for smooth scroll */}
          {!showShop && !isCoursesPage && (
            <section id="blog">
              <BlogShowcase />
            </section>
          )}

          {/* About Section with anchor for smooth scroll */}
          <section id="about" className="py-16 bg-gradient-to-r from-pink-50 to-orange-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                    About SweetCraft
                  </h2>
                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    Since 2020, SweetCraft has been Chennai's premier destination for custom cakes and professional baking education. We combine traditional techniques with modern creativity to deliver exceptional products and experiences.
                  </p>
                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600 mb-2">500+</div>
                      <div className="text-gray-600">Happy Customers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600 mb-2">50+</div>
                      <div className="text-gray-600">Cake Designs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600 mb-2">3</div>
                      <div className="text-gray-600">Expert Courses</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-600 mb-2">100+</div>
                      <div className="text-gray-600">Students Trained</div>
                    </div>
                  </div>
                  <motion.button
                    className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:from-pink-600 hover:to-orange-600 transition-all shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More About Us
                  </motion.button>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <img
                    src="https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg"
                    alt="SweetCraft bakery"
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                </motion.div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
        
        {/* Product Detail Modal */}
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />

        {/* Cart Drawer */}
        <CartDrawer open={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>

      {/* Chat Widget */}
      <ChatWidget />
      
      {/* Toast Notifications */}
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />

      {/* Auth Modal */}
      <LoginModal />
    </CartProvider>
  );
}

export default App;