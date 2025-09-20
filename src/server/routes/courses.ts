import { Router } from 'express';
import { queries } from '../../database/index.js';

// Define the Course type based on the database schema
interface Course {
  id: number;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  price: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  syllabus: string; // Stored as JSON string
  is_active: number; // 0 or 1
  created_at: string;
}

export const courseRoutes = Router();

// Get all active courses
courseRoutes.get('/', (req, res) => {
  try {
    const courses = queries.getAllCourses.all() as Course[];
    
    const formattedCourses = courses.map((course: Course) => ({
      ...course,
      syllabus: JSON.parse(course.syllabus || '[]')
    }));
    
    res.json(formattedCourses);
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get course by ID
courseRoutes.get('/:id', (req, res) => {
  try {
    const course = queries.getCourseById.get(parseInt(req.params.id)) as Course | undefined;
    
    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }
    
    const formattedCourse = {
      ...course,
      syllabus: JSON.parse(course.syllabus || '[]')
    };
    
    res.json(formattedCourse);
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Enroll in course
courseRoutes.post('/:id/enroll', (req, res) => {
  try {
    const { customer } = req.body;
    const courseId = parseInt(req.params.id);
    
    if (!customer) {
      return res.status(400).json({ error: 'Customer information required' });
    }
    
    // In a real implementation, this would handle payment and enrollment
    console.log('📚 Course Enrollment:', {
      course_id: courseId,
      customer: customer.name,
      email: customer.email
    });
    
    res.json({
      success: true,
      message: 'Enrollment request received',
      next_steps: 'You will receive course access details via email'
    });
  } catch (error) {
    console.error('Error processing enrollment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});