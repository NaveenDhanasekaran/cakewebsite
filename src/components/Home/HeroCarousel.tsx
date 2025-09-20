import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingBag, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const heroSlides = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/1028714/pexels-photo-1028714.jpeg',
    title: 'Craft Perfect Cakes',
    subtitle: 'Made with Love, Delivered with Care',
    description: 'From birthday celebrations to wedding dreams, we create cakes that make moments unforgettable.',
    primaryCTA: 'Order Now',
    secondaryCTA: 'View Gallery',
    gradient: 'from-pink-500/80 to-purple-600/80'
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg',
    title: 'Learn From Experts',
    subtitle: 'Master the Art of Cake Making',
    description: 'Join our comprehensive courses and transform your passion into professional skills.',
    primaryCTA: 'Join Course',
    secondaryCTA: 'Course Details',
    gradient: 'from-orange-500/80 to-pink-500/80'
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1998920/pexels-photo-1998920.jpeg',
    title: 'Custom Creations',
    subtitle: 'Your Vision, Our Expertise',
    description: 'Every cake tells a story. Let us help you tell yours with our custom designs.',
    primaryCTA: 'Customize',
    secondaryCTA: 'View Options',
    gradient: 'from-blue-500/80 to-pink-500/80'
  }
];

export const HeroCarousel: React.FC<{
  onOrderNow?: () => void;
  onJoinCourse?: () => void;
  onViewGallery?: () => void;
  onCourseDetails?: () => void;
}> = ({ onOrderNow, onJoinCourse, onViewGallery, onCourseDetails }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const currentSlideData = heroSlides[currentSlide];

  return (
    <div className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${currentSlideData.image})` }}
          />
          
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${currentSlideData.gradient}`} />
          
          {/* Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
              <div className="max-w-2xl">
                <motion.p
                  className="text-sm font-medium uppercase tracking-wider mb-4 text-pink-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {currentSlideData.subtitle}
                </motion.p>
                
                <motion.h1
                  className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  {currentSlideData.title}
                </motion.h1>
                
                <motion.p
                  className="text-lg md:text-xl mb-8 text-gray-100 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  {currentSlideData.description}
                </motion.p>
                
                <motion.div
                  className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <motion.button
                    className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-all shadow-lg"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (currentSlide === 1) {
                        onJoinCourse?.();
                      } else {
                        onOrderNow?.();
                      }
                    }}
                  >
                    {currentSlide === 1 ? <GraduationCap className="w-5 h-5 mr-2" /> : <ShoppingBag className="w-5 h-5 mr-2" />}
                    {currentSlideData.primaryCTA}
                  </motion.button>
                  
                  <motion.button
                    className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-gray-900 transition-all"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (currentSlide === 1) {
                        onCourseDetails?.();
                      } else {
                        onViewGallery?.();
                      }
                    }}
                  >
                    {currentSlideData.secondaryCTA}
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Play/Pause Control */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-8 right-8 z-20 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-sm transition-all"
      >
        {isPlaying ? '⏸️' : '▶️'}
      </button>
    </div>
  );
};