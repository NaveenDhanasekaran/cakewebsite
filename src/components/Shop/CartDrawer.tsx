import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
  const { items, updateQuantity, removeItem, getSubtotal, getTotalPrice, clearCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const { user, openLogin } = useAuth();

  const handleCheckout = async () => {
    if (!user) {
      openLogin();
      return;
    }
    try {
      if (items.length === 0) return;
      setSubmitting(true);
      toast.loading('Sending order to Telegram…', { id: 'checkout' });

      const payload = {
        customer: user ? { name: user.name, phone: user.phone } : null,
        items: items.map(it => ({
          title: `${it.product.title}${it.variant ? ` (${it.variant})` : ''}`,
          quantity: it.quantity,
          price: it.price * it.quantity,
        })),
        total: getTotalPrice(),
        note: 'Website order draft',
      };

      let res = await fetch('/api/telegram/notify-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        // Fallback to generic owner notify endpoint (console/email)
        res = await fetch('/api/notify-owner', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            order_id: `ORD${Date.now()}`,
            buyer: payload.customer || { name: 'Guest', phone: '' },
            order_link: null,
          })
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err?.error || 'Failed to send order');
        }
      }
      const data = await res.json();
      toast.success(`Order sent! ID: ${data.order_id}`, { id: 'checkout' });
      clearCart();
      onClose();
    } catch (e: any) {
      console.error('Checkout error', e);
      toast.error(e?.message || 'Checkout failed', { id: 'checkout' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white z-[100] shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-lg font-semibold">Your Cart</h3>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-auto p-4 space-y-4">
              {items.length === 0 ? (
                <div className="text-center text-gray-600 py-20">Your cart is empty.</div>
              ) : (
                items.map((item) => (
                  <div key={`${item.product_id}-${item.variant}`} className="flex gap-3 border rounded-xl p-3">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{item.product.title}</h4>
                          <p className="text-xs text-gray-500">{item.product.category} • {item.variant}</p>
                        </div>
                        <button
                          className="p-2 text-gray-500 hover:text-red-600"
                          onClick={() => removeItem(item.product_id)}
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Quantity and Price */}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            className="p-1 rounded-full border hover:bg-gray-50"
                            onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            className="p-1 rounded-full border hover:bg-gray-50"
                            onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="font-semibold">₹{(item.price * item.quantity).toFixed(0)}</div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t p-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">₹{getSubtotal().toFixed(0)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Delivery</span>
                <span className="font-medium">Included</span>
              </div>
              <div className="flex items-center justify-between text-base">
                <span className="font-semibold">Total</span>
                <span className="font-bold">₹{getTotalPrice().toFixed(0)}</span>
              </div>
              <button
                className={`w-full bg-black text-white py-3 rounded-md font-medium hover:bg-gray-800 ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                onClick={handleCheckout}
                disabled={submitting || items.length === 0}
              >
                {submitting ? 'Sending…' : 'Continue to Checkout'}
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
