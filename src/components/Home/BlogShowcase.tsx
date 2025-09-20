import React from 'react';
import { motion } from 'framer-motion';
import { demoPosts } from '../../data/demoBlog';

const fallbackImg = 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop';

export const BlogShowcase: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            From the SweetCraft Blog
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Tips, guides and inspiration to help you bake and celebrate better.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demoPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
                />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-2">
                  {post.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-xs bg-pink-50 text-pink-600 px-2 py-0.5 rounded-full">{t}</span>
                  ))}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{post.excerpt}</p>
                <div className="text-xs text-gray-500">{new Date(post.published_at).toLocaleDateString()}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
