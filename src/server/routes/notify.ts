import { Router, type Request, type Response } from 'express';
import { queries } from '../../database/index.js';
import nodemailer from 'nodemailer';

export const notifyRoutes = Router();

// POST /api/notify-owner
notifyRoutes.post('/', (req: Request, res: Response) => {
  try {
    const { order_id, buyer, order_link } = req.body || {};

    if (!order_id || !buyer) {
      return res.status(400).json({ error: 'order_id and buyer are required' });
    }

    // Placeholder: integrate WhatsApp/Telegram/Email in production
    console.log('🔔 New Order Notification:', {
      order_id,
      buyer: buyer?.name,
      phone: buyer?.phone,
      admin_link: order_link,
    });

    // Log notification
    queries.logAction.run(
      null,
      'system',
      'owner_notification',
      JSON.stringify({ order_id, buyer_name: buyer?.name })
    );

    // Optional SMTP email notification if env configured
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_USER,
      SMTP_PASS,
      SMTP_FROM,
      OWNER_EMAIL
    } = process.env as Record<string, string | undefined>;

    if (SMTP_HOST && SMTP_PORT && SMTP_FROM && OWNER_EMAIL) {
      const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port: parseInt(SMTP_PORT, 10) || 587,
        secure: false,
        auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
      });

      const text = `New Order Received\n\nOrder ID: ${order_id}\nBuyer: ${buyer?.name} (${buyer?.phone})\nLink: ${order_link || 'N/A'}`;

      transporter.sendMail({
        from: SMTP_FROM,
        to: OWNER_EMAIL,
        subject: `New SweetCraft Order: ${order_id}`,
        text,
      }).catch(err => console.error('Email notify error:', err));
    }

    res.json({ success: true, message: 'Owner notified' });
  } catch (error) {
    console.error('Error notifying owner:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});
