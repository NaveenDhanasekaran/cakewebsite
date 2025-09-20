import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { initializeDatabase } from '../database/index.js';
import { productRoutes } from './routes/products.js';
import { orderRoutes } from './routes/orders.js';
import { courseRoutes } from './routes/courses.js';
import { chatRoutes } from './routes/chat.js';
import { adminRoutes } from './routes/admin.js';
import { blogRoutes } from './routes/blog.js';
import { analyticsRoutes } from './routes/analytics.js';
import { notifyRoutes } from './routes/notify.js';
import { telegramRoutes } from './routes/telegram.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('dist'));

// Initialize database
initializeDatabase();

// Optionally set Telegram webhook if configured
if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_WEBHOOK_URL) {
  const url = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/setWebhook`;
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: process.env.TELEGRAM_WEBHOOK_URL })
  }).then(async r => {
    const data = await r.json().catch(() => ({}));
    console.log('Telegram setWebhook:', data);
  }).catch(err => console.error('Telegram setWebhook error:', err));
}

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notify-owner', notifyRoutes);
app.use('/api/telegram', telegramRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍰 SweetCraft server running on port ${PORT}`);
});