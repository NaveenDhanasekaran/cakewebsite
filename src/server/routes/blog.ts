import { Router } from 'express';
import { queries } from '../../database/index.js';

// Define the BlogPost type based on the database schema
interface BlogPost {
  id: number;
  title: string;
  slug: string;
  content: string;
  author: string;
  tags: string; // Stored as JSON string
  is_published: number; // 0 or 1
  published_at: string | null;
  created_at: string;
}

export const blogRoutes = Router();

// Get published blog posts
blogRoutes.get('/posts', (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const offset = (parseInt(page as string) - 1) * parseInt(limit as string);
    
    const posts = queries.getPublishedPosts.all(parseInt(limit as string), offset) as BlogPost[];
    
    const formattedPosts = posts.map((post: BlogPost) => ({
      ...post,
      tags: JSON.parse(post.tags || '[]')
    }));
    
    res.json(formattedPosts);
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single blog post by slug
blogRoutes.get('/posts/:slug', (req, res) => {
  try {
    const post = queries.getPostBySlug.get(req.params.slug) as BlogPost | undefined;
    
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    
    const formattedPost = {
      ...post,
      tags: JSON.parse(post.tags || '[]')
    };
    
    res.json(formattedPost);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});