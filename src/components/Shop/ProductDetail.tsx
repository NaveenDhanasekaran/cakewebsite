import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Star, Heart, Share2, ChevronLeft, ChevronRight, MapPin, Clock } from 'lucide-react';
import { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState('');
  const [selectedFrosting, setSelectedFrosting] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [selectedAddons, setSelectedAddons] = useState<Array<{ name: string; price: number }>>([]);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryTime, setDeliveryTime] = useState('');
  const [currentPrice, setCurrentPrice] = useState(0);
  
  const { addItem } = useCart();
  const { user, openLogin } = useAuth();
  const fallbackImage = 'https://images.unsplash.com/photo-1559628233-3f7bb7555d4c?q=80&w=1200&auto=format&fit=crop';

  // Initialize states when product changes
  useEffect(() => {
    if (!product) return;

    setSelectedImage(0);
    setQuantity(1);
    setSelectedSize(product.metadata.weight_options?.[0]?.label || '');
    setSelectedFlavor(product.metadata.flavor_options?.[0] || '');
    setSelectedFrosting(product.metadata.frosting_options?.[0] || '');
    setCustomMessage('');
    setSelectedAddons([]);
    setCurrentPrice(product.price_base);
    
    // Set minimum delivery date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDeliveryDate(tomorrow.toISOString().split('T')[0]);
    setDeliveryTime('');
  }, [product]);

  // Calculate price when selections change
  useEffect(() => {
    if (!product) return;

    let price = product.price_base;
    
    // Add size price
    const sizeOption = product.metadata.weight_options?.find(opt => opt.label === selectedSize);
    if (sizeOption) {
      price += sizeOption.price;
    }
    
    // Add addons price
    const addonsPrice = selectedAddons.reduce((total, addon) => total + addon.price, 0);
    price += addonsPrice;
    
    setCurrentPrice(price);
  }, [product, selectedSize, selectedAddons]);

  if (!product) return null;

  const handleAddToCart = () => {
    const customizations = {
      size: selectedSize,
      flavor: selectedFlavor,
      frosting: selectedFrosting,
      message: customMessage,
      addons: selectedAddons
    };

    for (let i = 0; i < quantity; i++) {
      addItem(product, customizations);
    }
    if (!user) {
      toast('Added to cart. You can sign in during checkout for faster ordering.', { icon: '🛒' });
    } else {
      toast.success(`Added ${quantity} item(s) to cart!`);
    }
    onClose();
  };

  const handleAddonToggle = (addon: { name: string; price: number }) => {
    setSelectedAddons(prev => {
      const exists = prev.find(a => a.name === addon.name);
      if (exists) {
        return prev.filter(a => a.name !== addon.name);
      } else {
        return [...prev, addon];
      }
    });
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <div className="min-h-screen px-4 text-center">
          <motion.div
            className="inline-block w-full max-w-6xl my-8 text-left align-middle bg-white shadow-xl rounded-2xl overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <p className="text-pink-600 font-medium">{product.category}</p>
                <h2 className="text-2xl font-bold text-gray-900">{product.title}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col lg:flex-row">
              {/* Left Side - Images */}
              <div className="lg:w-1/2 p-6">
                {/* Main Image */}
                <div className="relative mb-4 aspect-square rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImage; }}
                  />
                  
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-all"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-all"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Dietary Tags */}
                  {product.dietary_tags.length > 0 && (
                    <div className="absolute top-4 right-4 flex flex-col space-y-1">
                      {product.dietary_tags.map((tag) => (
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

                {/* Thumbnail Images */}
                {product.images.length > 1 && (
                  <div className="flex space-x-3 overflow-x-auto">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                          selectedImage === index ? 'border-pink-500' : 'border-gray-200'
                        }`}
                      >
                        <img src={image} alt="" className="w-full h-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImage; }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Side - Details */}
              <div className="lg:w-1/2 p-6 space-y-6">
                {/* Rating & Actions */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-gray-600">({product.rating})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-pink-500 transition-colors">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 leading-relaxed">{product.description}</p>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="text-3xl font-bold text-gray-900">₹{currentPrice}</span>
                  {currentPrice !== product.price_base && (
                    <span className="text-lg text-gray-500 line-through">₹{product.price_base}</span>
                  )}
                </div>

                {/* Customization Options */}
                <div className="space-y-4">
                  {/* Size Selection */}
                  {product.metadata.weight_options && product.metadata.weight_options.length > 1 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Size
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {product.metadata.weight_options.map((option) => (
                          <button
                            key={option.label}
                            onClick={() => setSelectedSize(option.label)}
                            className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                              selectedSize === option.label
                                ? 'border-pink-500 bg-pink-50 text-pink-700'
                                : 'border-gray-200 hover:border-pink-300'
                            }`}
                          >
                            <div>{option.label}</div>
                            {option.price > 0 && (
                              <div className="text-xs text-gray-500">+₹{option.price}</div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Flavor Selection */}
                  {product.metadata.flavor_options && product.metadata.flavor_options.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Flavor
                      </label>
                      <select
                        value={selectedFlavor}
                        onChange={(e) => setSelectedFlavor(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        {product.metadata.flavor_options.map((flavor) => (
                          <option key={flavor} value={flavor}>
                            {flavor}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Frosting Selection */}
                  {product.metadata.frosting_options && product.metadata.frosting_options.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Select Frosting
                      </label>
                      <select
                        value={selectedFrosting}
                        onChange={(e) => setSelectedFrosting(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        {product.metadata.frosting_options.map((frosting) => (
                          <option key={frosting} value={frosting}>
                            {frosting}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Custom Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Message (Optional)
                    </label>
                    <input
                      type="text"
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      placeholder="e.g., Happy Birthday John!"
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      maxLength={50}
                    />
                    <p className="text-xs text-gray-500 mt-1">{customMessage.length}/50 characters</p>
                  </div>

                  {/* Add-ons */}
                  {product.metadata.addons && product.metadata.addons.length > 0 && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Add-ons
                      </label>
                      <div className="space-y-2">
                        {product.metadata.addons.map((addon) => (
                          <label
                            key={addon.name}
                            className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                          >
                            <input
                              type="checkbox"
                              checked={selectedAddons.some(a => a.name === addon.name)}
                              onChange={() => handleAddonToggle(addon)}
                              className="w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500"
                            />
                            <div className="flex-1 flex items-center justify-between">
                              <span className="text-sm font-medium text-gray-900">{addon.name}</span>
                              <span className="text-sm font-bold text-gray-900">+₹{addon.price}</span>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Delivery Details */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Clock className="w-4 h-4 inline mr-1" />
                        Delivery Date
                      </label>
                      <input
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time Slot
                      </label>
                      <select
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      >
                        <option value="">Select time</option>
                        <option value="10:00-12:00">10:00 AM - 12:00 PM</option>
                        <option value="12:00-15:00">12:00 PM - 3:00 PM</option>
                        <option value="15:00-18:00">3:00 PM - 6:00 PM</option>
                        <option value="18:00-21:00">6:00 PM - 9:00 PM</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Quantity and Add to Cart */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-700">Quantity:</span>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-medium">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-2 text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <motion.button
                    onClick={handleAddToCart}
                    className="flex-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white py-3 px-6 rounded-full font-semibold hover:from-pink-600 hover:to-orange-600 transition-all shadow-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Add to Cart - ₹{currentPrice * quantity}
                  </motion.button>
                </div>

                {/* Order Methods */}
                <div className="border-t pt-4">
                  <p className="text-sm text-gray-600 mb-3">Or order directly via:</p>
                  <div className="flex space-x-3">
                    <button className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 border border-green-500 text-green-600 rounded-lg hover:bg-green-50 transition-colors">
                      <span>📱</span>
                      <span className="font-medium">WhatsApp</span>
                    </button>
                    <button className="flex-1 flex items-center justify-center space-x-2 py-3 px-4 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                      <span>💬</span>
                      <span className="font-medium">Telegram</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};