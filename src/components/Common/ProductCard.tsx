import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onViewDetails, 
  className = '' 
}) => {
  const { addItem } = useCart();
  const fallbackImage = 'https://images.unsplash.com/photo-1559628233-3f7bb7555d4c?q=80&w=1200&auto=format&fit=crop';

  // Map known slugs to beautiful demo images so each card has a unique image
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

  const effectivePrimaryImage = (() => {
    const primary = product.images && product.images[0];
    if (primary && /^(http|https):\/\//.test(primary)) return primary;
    if (demoImagesBySlug[product.slug]) return demoImagesBySlug[product.slug];
    return fallbackImage;
  })();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Add with default customizations
    addItem(product, {
      size: product.metadata.weight_options?.[0]?.label || 'Standard',
      flavor: product.metadata.flavor_options?.[0] || 'Classic',
      frosting: product.metadata.frosting_options?.[0] || 'Buttercream'
    });
  };

  const handleViewDetails = () => {
    onViewDetails(product);
  };

  return (
    <motion.div
      className={`group relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer ${className}`}
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleViewDetails}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={effectivePrimaryImage}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImage; }}
        />
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <motion.button
            className="p-3 bg-white text-gray-900 rounded-full hover:bg-pink-500 hover:text-white transition-colors shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              // Add to wishlist logic
            }}
          >
            <Heart className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            className="p-3 bg-white text-gray-900 rounded-full hover:bg-blue-500 hover:text-white transition-colors shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              handleViewDetails();
            }}
          >
            <Eye className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            className="p-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleQuickAdd}
          >
            <ShoppingCart className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Featured Badge */}
        {product.is_featured && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-medium">
            Featured
          </div>
        )}

        {/* Dietary Tags */}
        {product.dietary_tags.length > 0 && (
          <div className="absolute top-4 right-4 flex flex-col space-y-1">
            {product.dietary_tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="bg-green-500 text-white text-xs px-2 py-1 rounded-full capitalize"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <p className="text-pink-600 text-sm font-medium mb-2">{product.category}</p>
        
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
          {product.title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.rating})</span>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gray-900">
              ₹{product.price_base}
            </span>
            {product.metadata.weight_options && product.metadata.weight_options.length > 1 && (
              <span className="text-sm text-gray-500">onwards</span>
            )}
          </div>
          
          <motion.button
            className="bg-black text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition-colors shadow-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleQuickAdd}
          >
            Add to Cart
          </motion.button>
        </div>

        {/* Weight Options Preview */}
        {product.metadata.weight_options && product.metadata.weight_options.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1">
            {product.metadata.weight_options.slice(0, 3).map((option, index) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
              >
                {option.label}
              </span>
            ))}
            {product.metadata.weight_options.length > 3 && (
              <span className="text-xs text-gray-500">+more</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};