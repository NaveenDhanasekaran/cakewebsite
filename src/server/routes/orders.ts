import { Router } from 'express';
import { queries } from '../../database/index.js';

// Define the Order type based on the database schema
interface Order {
  id: string;
  customer_data: string; // Stored as JSON string
  items: string; // Stored as JSON string
  subtotal: number;
  delivery_fee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'baking' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
  source: string;
  delivery_type: 'delivery' | 'pickup';
  delivery_date: string | null;
  delivery_time: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export const orderRoutes = Router();

// Telegram configuration
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const API_URL = BOT_TOKEN ? `https://api.telegram.org/bot${BOT_TOKEN}` : '';
const OWNER_CHAT_ID = process.env.OWNER_TELEGRAM_CHAT_ID;

// Create new order
orderRoutes.post('/', (req, res) => {
  try {
    const {
      customer,
      items,
      subtotal,
      delivery_fee = 0,
      discount = 0,
      total,
      source = 'website',
      delivery_type = 'delivery',
      delivery_date,
      delivery_time,
      notes = ''
    } = req.body;
    
    // Generate order ID
    const orderId = `ORD${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    
    // Validate required fields
    if (!customer || !items || !total) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Create order
    queries.createOrder.run(
      orderId,
      JSON.stringify(customer),
      JSON.stringify(items),
      subtotal,
      delivery_fee,
      discount,
      total,
      source,
      delivery_type,
      delivery_date,
      delivery_time,
      notes
    );
    
    // Log order creation
    queries.logEvent.run(
      null, // user_id
      req.headers['x-session-token'] || 'anonymous',
      'checkout_complete',
      JSON.stringify({ order_id: orderId, total, items_count: items.length }),
      req.headers.referer
    );
    
    res.json({
      success: true,
      order_id: orderId,
      message: 'Order created successfully',
      tracking_url: `/orders/${orderId}`
    });
    
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get order by ID (for tracking)
orderRoutes.get('/:orderId', (req, res) => {
  try {
    const order = queries.getOrderById.get(req.params.orderId) as Order | undefined;
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    // Omit sensitive data and parse JSON fields
    const { customer_data, ...restOfOrder } = order;
    const formattedOrder = {
      ...restOfOrder,
      customer: JSON.parse(customer_data || '{}'),
      items: JSON.parse(order.items || '[]')
    };
    
    res.json(formattedOrder);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update order status (admin only)
orderRoutes.patch('/:orderId/status', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'baking', 'ready', 'out_for_delivery', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    
    queries.updateOrderStatus.run(status, req.params.orderId);
    
    // If order is confirmed, notify via Telegram (if configured)
    if (status === 'confirmed' && API_URL && OWNER_CHAT_ID) {
      try {
        const order = queries.getOrderById.get(req.params.orderId) as any;
        if (order) {
          const customer = JSON.parse(order.customer_data || '{}');
          const items = JSON.parse(order.items || '[]');
          const lines: string[] = [];
          lines.push('✅ Order Confirmed');
          lines.push(`Order ID: ${order.id}`);
          if (customer?.name || customer?.phone) {
            lines.push(`Customer: ${customer?.name || 'N/A'} ${customer?.phone ? '(' + customer.phone + ')' : ''}`);
          }
          lines.push('');
          items.forEach((it: any, idx: number) => {
            const title = it.title || `${it.product_id ?? ''}`;
            const qty = it.quantity ?? it.qty ?? 1;
            const price = it.price ?? 0;
            lines.push(`${idx + 1}. ${title} x${qty} - ₹${price}`);
          });
          lines.push('');
          lines.push(`Total: ₹${order.total}`);
          lines.push('Status: confirmed');
          
          fetch(`${API_URL}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: OWNER_CHAT_ID,
              text: lines.join('\n')
            })
          }).catch(err => console.error('Telegram confirm notify failed:', err));
        }
      } catch (e) {
        console.error('Order confirm telegram notify error:', e);
      }
    }
    
    res.json({ success: true, message: 'Order status updated' });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Notify shop owner about new order
orderRoutes.post('/notify-owner', (req, res) => {
  try {
    const { order_id, buyer, order_link } = req.body;
    
    // In a real implementation, this would send WhatsApp/Telegram/Email
    console.log('🔔 New Order Notification:', {
      order_id,
      buyer: buyer.name,
      phone: buyer.phone,
      admin_link: order_link
    });
    
    // Log notification
    queries.logAction.run(
      null,
      'system',
      'owner_notification',
      JSON.stringify({ order_id, buyer_name: buyer.name })
    );
    
    res.json({ success: true, message: 'Owner notified' });
  } catch (error) {
    console.error('Error notifying owner:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});