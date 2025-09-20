import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Heart, Gift, Calendar } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Birthday Cakes',
    key: 'Birthday',
    description: 'Celebrate with joy',
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    icon: Calendar,
    color: 'from-pink-500 to-rose-500',
    items: '25+ designs'
  },
  {
    id: 2,
    name: 'Anniversary Cakes',
    key: 'Anniversary',
    description: 'Celebrate milestones',
    image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg',
    icon: Heart,
    color: 'from-purple-500 to-pink-500',
    items: '15+ designs'
  },
  {
    id: 3,
    name: 'Special Diets',
    key: 'Special Diets',
    description: 'Healthy & delicious',
    image: 'https://images.pexels.com/photos/1721932/pexels-photo-1721932.jpeg',
    icon: Star,
    color: 'from-green-500 to-teal-500',
    items: '12+ options'
  },
  {
    id: 4,
    name: 'Gift Boxes',
    key: 'Bestsellers',
    description: 'Perfect for gifting',
    image: 'https://images.pexels.com/photos/1055272/pexels-photo-1055272.jpeg',
    icon: Gift,
    color: 'from-orange-500 to-red-500',
    items: '8+ combos'
  }
];

export const QuickShop: React.FC<{ onSelectCategory?: (key: string) => void; onViewAll?: () => void; }> = ({ onSelectCategory, onViewAll }) => {
  return (
    <section className="py-16 bg-gradient-to-br from-cream-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Quick Shop Categories
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Find the perfect cake for any occasion. Browse our most popular categories
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            
            return (
              <motion.div
                key={category.id}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => onSelectCategory?.(category.key)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCategory?.(category.key);
                  }
                }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60 group-hover:opacity-70 transition-opacity`} />
                  
                  {/* Icon */}
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Items Count */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full">
                      {category.items}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-pink-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {category.description}
                  </p>
                  
                  <div
                    className="flex items-center justify-between select-none"
                    onClick={(e) => { e.stopPropagation(); onSelectCategory?.(category.key); }}
                  >
                    <span className="text-pink-600 font-medium text-sm">
                      Browse Collection
                    </span>
                    <motion.div
                      className="text-pink-600"
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                  initial={false}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.button
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-pink-500 to-orange-500 text-white font-semibold rounded-full hover:from-pink-600 hover:to-orange-600 transition-all shadow-lg"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewAll}
          >
            View All Products
            <ArrowRight className="w-5 h-5 ml-2" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};