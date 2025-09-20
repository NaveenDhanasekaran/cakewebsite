import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';

interface HeaderProps {
  onCartClick: () => void;
  onSearch?: (term: string) => void;
  onShopClick?: () => void;
  onHomeClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onCartClick, onSearch, onShopClick, onHomeClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { user, openLogin, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Cakes', href: '/shop' },
    { name: 'Courses', href: '/courses' },
    { name: 'Blog', href: '/blog' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  const scrollToId = (id: string) => {
    // slight delay to allow navigation to '/' to render
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-orange-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🍰</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                SweetCraft
              </h1>
              <p className="text-xs text-gray-500">Cakes & Courses</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => {
              const isCakes = item.name === 'Cakes';
              const isHome = item.name === 'Home';
              const isBlog = item.name === 'Blog';
              const isAbout = item.name === 'About';
              const isContact = item.name === 'Contact';
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => `text-gray-700 font-medium transition-colors relative ${isActive ? 'text-pink-600' : 'hover:text-pink-600'}`}
                  onClick={(e) => {
                    if (isHome && onHomeClick) {
                      e.preventDefault();
                      navigate('/');
                      onHomeClick();
                    } else if (isBlog) {
                      e.preventDefault();
                      navigate('/');
                      onHomeClick?.();
                      scrollToId('blog');
                    } else if (isAbout) {
                      e.preventDefault();
                      navigate('/');
                      onHomeClick?.();
                      scrollToId('about');
                    } else if (isContact) {
                      e.preventDefault();
                      navigate('/');
                      onHomeClick?.();
                      scrollToId('contact');
                    } else if (isCakes && onShopClick) {
                      e.preventDefault();
                      navigate('/');
                      onShopClick();
                    }
                  }}
                >
                  <motion.span whileHover={{ y: -2 }} className="inline-block">
                    {item.name}
                    <motion.span
                      className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-600"
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.span>
                </NavLink>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch?.(searchTerm.trim());
              }}
              className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1"
            >
              <Search className="w-4 h-4 text-gray-500" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search cakes..."
                className="bg-transparent outline-none px-2 text-sm w-40"
              />
            </form>

            {/* Account */}
            <div className="flex items-center">
              {user ? (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700 hidden md:inline">{user.phone}</span>
                  <button
                    onClick={logout}
                    className="text-xs px-3 py-1 rounded-full border border-gray-300 hover:border-pink-400 hover:text-pink-600 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <motion.button
                  onClick={openLogin}
                  className="p-2 text-gray-600 hover:text-pink-600 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            {/* Cart */}
            <motion.button
              onClick={onCartClick}
              className="relative p-2 text-gray-600 hover:text-pink-600 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6" />
              {getTotalItems() > 0 && (
                <motion.span
                  className="absolute -top-1 -right-1 w-5 h-5 bg-pink-500 text-white text-xs rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {getTotalItems()}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600 hover:text-pink-600 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden bg-white border-t"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {navigation.map((item) => {
                const isCakes = item.name === 'Cakes';
                const isHome = item.name === 'Home';
                const isBlog = item.name === 'Blog';
                const isAbout = item.name === 'About';
                const isContact = item.name === 'Contact';
                return (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) => `block font-medium py-2 ${isActive ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'}`}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      if (isHome && onHomeClick) {
                        e.preventDefault();
                        navigate('/');
                        onHomeClick();
                      } else if (isBlog) {
                        e.preventDefault();
                        navigate('/');
                        onHomeClick?.();
                        scrollToId('blog');
                      } else if (isAbout) {
                        e.preventDefault();
                        navigate('/');
                        onHomeClick?.();
                        scrollToId('about');
                      } else if (isContact) {
                        e.preventDefault();
                        navigate('/');
                        onHomeClick?.();
                        scrollToId('contact');
                      } else if (isCakes && onShopClick) {
                        e.preventDefault();
                        navigate('/');
                        onShopClick();
                      }
                    }}
                  >
                    <motion.span whileHover={{ x: 10 }}>{item.name}</motion.span>
                  </NavLink>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};