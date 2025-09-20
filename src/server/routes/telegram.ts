import { Router, type Request, type Response } from 'express';
import { queries } from '../../database/index.js';

export const telegramRoutes = Router();

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const API_URL = BOT_TOKEN ? `https://api.telegram.org/bot${BOT_TOKEN}` : '';
const OWNER_CHAT_ID = process.env.OWNER_TELEGRAM_CHAT_ID; // chat id where orders should be sent

// Simple parser to detect intent/order
function parseOrder(message: string) {
  // naive parse: "order <cake> size <size> date <YYYY-MM-DD>"
  const lower = message.toLowerCase();
  if (!lower.includes('order')) return null;
  const sizeMatch = lower.match(/size\s+(\S+)/);
  const dateMatch = lower.match(/date\s+(\d{4}-\d{2}-\d{2})/);
  const cakeMatch = lower.replace('order', '').split('size')[0].trim();
  return {
    cake: cakeMatch || 'cake',
    size: sizeMatch?.[1] || '6-inch',
    date: dateMatch?.[1] || null,
  };
}

// Telegram webhook receiver
telegramRoutes.post('/webhook', async (req: Request, res: Response) => {
  try {
    if (!BOT_TOKEN) {
      return res.status(400).json({ error: 'TELEGRAM_BOT_TOKEN not configured' });
    }

    const update = req.body;

    if (update?.message) {
      const chatId = update.message.chat.id;
      const text: string = update.message.text || '';

      const parsed = parseOrder(text);
      if (parsed) {
        // create a very basic placeholder order
        const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
        const customer = {
          name: update.message.from?.first_name || 'Telegram User',
          phone: update.message.contact?.phone_number || '',
          email: '',
          address: { lat: null, lng: null, text: 'Telegram order' }
        };
        const items = [{ product_id: 0, variant: parsed.size, qty: 1, price: 0, title: parsed.cake }];
        const total = 0;

        queries.createOrder.run(
          orderId,
          JSON.stringify(customer),
          JSON.stringify(items),
          0,
          0,
          0,
          total,
          'telegram',
          'delivery',
          parsed.date,
          null,
          `Telegram quick order: ${text}`
        );

        await fetch(`${API_URL}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `Thanks! Your order draft is created. Order ID: ${orderId}. We will contact you to confirm details.`
          })
        });
      } else {
        await fetch(`${API_URL}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: 'Welcome to SweetCraft! You can type: "order chocolate cake size 6-inch date 2025-09-20" to start a quick order.'
          })
        });
      }
    }

    res.json({ ok: true });
  } catch (err) {
    console.error('Telegram webhook error:', err);
    res.status(500).json({ error: 'Internal error' });
  }
});

// Notify owner with an order draft from website
// POST /api/telegram/notify-order
// body: { customer?: { name, phone }, items: Array<{ title, quantity, price }>, total: number, note?: string }
telegramRoutes.post('/notify-order', async (req: Request, res: Response) => {
  try {
    if (!BOT_TOKEN || !API_URL) {
      return res.status(400).json({ error: 'TELEGRAM_BOT_TOKEN not configured' });
    }
    if (!OWNER_CHAT_ID) {
      return res.status(400).json({ error: 'OWNER_TELEGRAM_CHAT_ID not configured' });
    }

    const { customer, items, total, note } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'items are required' });
    }

    // Persist an order in DB so customer details are saved and trackable
    const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    const subtotal = items.reduce((sum: number, it: any) => sum + (Number(it.price) || 0), 0);
    const delivery_fee = 0;
    const discount = 0;
    const delivery_type = 'delivery';
    const delivery_date = null;
    const delivery_time = null;
    const notes = note || 'Website order draft';

    try {
      queries.createOrder.run(
        orderId,
        JSON.stringify(customer || { name: 'Guest', phone: '' }),
        JSON.stringify(
          items.map((it: any) => ({
            title: it.title,
            quantity: it.quantity,
            price: it.price,
          }))
        ),
        subtotal,
        delivery_fee,
        discount,
        total ?? subtotal,
        'website',
        delivery_type,
        delivery_date,
        delivery_time,
        notes
      );
    } catch (dbErr) {
      console.error('Failed to persist order before Telegram notify:', dbErr);
      // Proceed to notify anyway, but indicate persistence failure
    }

    // Format message
    const lines: string[] = [];
    lines.push(`🧾 New Website Order Draft`);
    lines.push(`Order ID: ${orderId}`);
    if (customer?.name || customer?.phone) {
      lines.push(`Customer: ${customer?.name || 'N/A'} ${customer?.phone ? '(' + customer.phone + ')' : ''}`);
    }
    lines.push('');
    items.forEach((it: any, idx: number) => {
      lines.push(`${idx + 1}. ${it.title} x${it.quantity} - ₹${it.price}`);
    });
    lines.push('');
    lines.push(`Total: ₹${total}`);
    if (note) lines.push(`Note: ${note}`);
    lines.push('');
    lines.push('Reply here to confirm with the customer.');

    await fetch(`${API_URL}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: OWNER_CHAT_ID,
        text: lines.join('\n')
      })
    });

    return res.json({ ok: true, order_id: orderId });
  } catch (err) {
    console.error('notify-order error:', err);
    return res.status(500).json({ error: 'Internal error' });
  }
});
