# SweetCraft - Bakery & Courses Website

A comprehensive bakery website with online ordering, course management, and multi-channel customer support.

## Features

### 🍰 Core Functionality
- **Product Catalog**: Browse cakes by category with filters and search
- **Custom Orders**: Detailed product customization (size, flavor, frosting, add-ons)
- **Shopping Cart**: Persistent cart with quantity management
- **Order Tracking**: Real-time order status updates
- **Course Enrollment**: Browse and enroll in baking courses

### 🤖 AI-Powered Chat
- **Gemini Integration**: Intelligent customer support chatbot
- **Multi-channel Support**: Website, WhatsApp, and Telegram ordering
- **Intent Recognition**: Automatic categorization of customer queries
- **Order Assistance**: Help with product selection and order placement

### 📱 Multi-Channel Ordering
- **Website**: Full-featured online shopping experience
- **WhatsApp Business**: Direct ordering via WhatsApp
- **Telegram Bot**: Order placement through Telegram
- **Phone Orders**: Traditional phone ordering support

### 🎯 Admin Dashboard
- **Order Management**: View, update, and track all orders
- **Product Management**: Add, edit, and manage product catalog
- **Analytics**: Revenue tracking, popular products, customer insights
- **Course Management**: Manage course schedules and enrollments
- **Blog CMS**: Content management for marketing and recipes

### 🎨 Design & UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Modern UI**: Clean, professional design with smooth animations
- **Accessibility**: WCAG compliant with proper contrast ratios
- **Performance**: Optimized loading and smooth interactions

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **React Hook Form** for form handling
- **React Hot Toast** for notifications

### Backend
- **Node.js** with Express
- **SQLite** database with better-sqlite3
- **Google Generative AI** for chatbot
- **JWT** for authentication
- **Multer** for file uploads

### Development
- **Vite** for build tooling
- **ESLint** for code quality
- **TypeScript** for type safety
- **Concurrently** for dev server management

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sweetcraft-bakery
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Initialize the database**
   ```bash
   npm run db:init
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

### Environment Configuration

Required environment variables:

```env
# Gemini AI API Key (for chatbot)
GEMINI_API_KEY=your-gemini-api-key

# JWT Secret for authentication
JWT_SECRET=your-secret-key

# Database location
DATABASE_URL=./sweetcraft.db

# Server port
PORT=3001
```

Optional (for production features):
- WhatsApp Business API credentials
- Telegram Bot token
- Email SMTP configuration

## Database Schema

The application uses SQLite with the following main tables:
- `products` - Cake and product catalog
- `orders` - Customer orders and tracking
- `courses` - Baking course information
- `users` - Customer and admin accounts
- `chat_messages` - Chatbot conversation history
- `analytics_events` - User behavior tracking
- `blog_posts` - Content management

## API Endpoints

### Public APIs
- `GET /api/products` - Product catalog
- `GET /api/products/:slug` - Product details
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Order tracking
- `POST /api/chat/message` - Chatbot interaction
- `GET /api/courses` - Course catalog
- `GET /api/blog/posts` - Blog posts

### Admin APIs (Protected)
- `GET /api/admin/orders` - Order management
- `GET /api/admin/analytics` - Business analytics
- `PUT /api/admin/products/:id` - Product management
- `GET /api/admin/logs` - Activity logs

## Deployment

### Production Build
```bash
npm run build
npm run build:server
npm start
```

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set up SSL certificates
4. Configure reverse proxy (nginx)
5. Set up monitoring and logging

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Submit a pull request

## License

© 2024 SweetCraft. All rights reserved.

## Support

For technical support or business inquiries:
- Email: hello@sweetcraft.com
- Phone: +91 98765 43210
- WhatsApp: +91 98765 43210

---

Built with ❤️ in Mumbai, India