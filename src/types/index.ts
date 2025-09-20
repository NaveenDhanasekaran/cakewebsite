export interface Product {
  id: number;
  title: string;
  slug: string;
  description: string;
  price_base: number;
  images: string[];
  category: string;
  dietary_tags: string[];
  rating: number;
  is_featured: boolean;
  metadata: {
    weight_options: Array<{ label: string; price: number }>;
    flavor_options: string[];
    frosting_options: string[];
    addons: Array<{ name: string; price: number }>;
  };
  created_at: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  price: number;
  duration: string;
  syllabus: string[];
  schedule: string;
  instructor: string;
  preview_video?: string;
  created_at: string;
}

export interface CartItem {
  product_id: number;
  product: Product;
  variant: string;
  quantity: number;
  customizations: {
    size?: string;
    flavor?: string;
    frosting?: string;
    message?: string;
    addons?: Array<{ name: string; price: number }>;
  };
  price: number;
}

export interface Order {
  id: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: {
      text: string;
      lat?: number;
      lng?: number;
    };
  };
  items: CartItem[];
  subtotal: number;
  delivery_fee: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'baking' | 'ready' | 'out_for_delivery' | 'delivered' | 'cancelled';
  source: 'website' | 'telegram' | 'whatsapp';
  delivery_type: 'pickup' | 'delivery';
  delivery_date: string;
  delivery_time: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: number;
  user_id?: string;
  session_token: string;
  message: string;
  response: string;
  intent?: string;
  source: 'website' | 'telegram' | 'whatsapp';
  created_at: string;
}

export interface AnalyticsEvent {
  id: number;
  user_id?: string;
  session_token: string;
  type: 'product_view' | 'add_to_cart' | 'checkout_start' | 'checkout_complete' | 'chat_message';
  meta: Record<string, any>;
  created_at: string;
}