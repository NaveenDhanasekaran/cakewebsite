import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, Layers } from 'lucide-react';
import { demoCourses, type DemoCourse } from '../../data/demoCourses';

const fallbackImg = 'https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=1200&auto=format&fit=crop';

const CourseCard: React.FC<{ course: DemoCourse }> = ({ course }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = fallbackImg; }}
        />
        <div className="absolute top-4 left-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full">
          {course.level}
        </div>
        <div className="absolute top-4 right-4 bg-white/80 text-gray-900 text-xs px-3 py-1 rounded-full">
          {course.duration}
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-pink-600 transition-colors">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4">{course.tagline}</p>
        <div className="flex items-center gap-4 text-sm text-gray-700 mb-4">
          <span className="inline-flex items-center gap-1"><Clock className="w-4 h-4" /> {course.sessions}</span>
          <span className="inline-flex items-center gap-1"><Layers className="w-4 h-4" /> Live & Recorded</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">₹{course.price}</div>
          <button className="inline-flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors">
            <BookOpen className="w-4 h-4" />
            Enroll Now
          </button>
        </div>
        {course.highlights?.length > 0 && (
          <div className="mt-4 pt-4 border-t">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
              {course.highlights.slice(0, 4).map((h, i) => (
                <li key={i} className="before:content-['•'] before:text-pink-500 before:mr-2">{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const CoursesShowcase: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Virtual Baking Courses
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Learn from anywhere with live, interactive sessions and professional guidance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {demoCourses.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </section>
  );
};
