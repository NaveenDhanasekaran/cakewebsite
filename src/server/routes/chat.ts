import { Router } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { queries } from '../../database/index.js';

// Define the ChatMessage type based on the database schema
interface ChatMessage {
  id: number;
  user_id: number | null;
  session_token: string;
  message: string;
  response: string;
  intent: string;
  source: string;
  created_at: string;
}

export const chatRoutes = Router();

// Initialize Gemini AI (you'll need to set GEMINI_API_KEY env variable)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'your-api-key-here');

// Chat with AI assistant
chatRoutes.post('/message', async (req, res) => {
  try {
    const { message, session_token, source = 'website' } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }
    
    // Get chat context
    const chatHistory = queries.getChatHistory.all(session_token) as ChatMessage[];
    
    // Create system prompt for bakery context
    const systemPrompt = `
You are a helpful assistant for SweetCraft, a premium bakery that sells cakes and offers cake-making courses. 

Our Products:
- Birthday Cakes (Classic Chocolate, Red Velvet, Vanilla)
- Wedding Cakes (Multi-tier, custom designs)
- Cupcakes (Various flavors, eggless options)
- Special Diet Options (Sugar-free, eggless, gluten-free)

Our Courses:
- Basic Cake Baking Masterclass (₹1200, 4 weeks)
- Advanced Decoration Techniques (₹1800, 6 weeks)
- Wedding Cake Specialist Course (₹2500, 8 weeks)

You can help customers with:
1. Product recommendations
2. Order placement
3. Course information and enrollment
4. Delivery and pickup details
5. Customization options

Be friendly, helpful, and professional. If someone wants to place an order, collect these details:
- Cake type and size
- Delivery date and time
- Delivery address or pickup
- Contact information
- Special requirements

Keep responses concise and actionable.
    `;
    
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      
      // Build conversation context
      let conversationContext = systemPrompt + "\n\nConversation history:\n";
      chatHistory.slice(-5).forEach((chat: ChatMessage) => {
        conversationContext += `User: ${chat.message}\nAssistant: ${chat.response}\n`;
      });
      conversationContext += `\nUser: ${message}\nAssistant:`;
      
      const result = await model.generateContent(conversationContext);
      const response = result.response.text();
      
      // Detect intent (simple keyword-based for now)
      let intent = 'general';
      if (message.toLowerCase().includes('order') || message.toLowerCase().includes('buy')) {
        intent = 'order';
      } else if (message.toLowerCase().includes('course') || message.toLowerCase().includes('learn')) {
        intent = 'course';
      } else if (message.toLowerCase().includes('delivery') || message.toLowerCase().includes('track')) {
        intent = 'delivery';
      }
      
      // Save chat message
      queries.saveChatMessage.run(
        null, // user_id (guest)
        session_token,
        message,
        response,
        intent,
        source
      );
      
      // Log chat event
      queries.logEvent.run(
        null,
        session_token,
        'chat_message',
        JSON.stringify({ intent, message_length: message.length }),
        req.headers.referer
      );
      
      res.json({
        response,
        intent,
        suggestions: getSuggestions(intent)
      });
      
    } catch (aiError) {
      console.error('AI Error:', aiError);
      
      // Fallback response when AI is unavailable
      const fallbackResponse = getFallbackResponse(message);
      
      queries.saveChatMessage.run(
        null,
        session_token,
        message,
        fallbackResponse,
        'fallback',
        source
      );
      
      res.json({
        response: fallbackResponse,
        intent: 'fallback',
        suggestions: ['Browse Cakes', 'View Courses', 'Contact Us']
      });
    }
    
  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ error: 'Chat service temporarily unavailable' });
  }
});

// Get chat history
chatRoutes.get('/history/:session_token', (req, res) => {
  try {
    const history = queries.getChatHistory.all(req.params.session_token);
    res.json(history);
  } catch (error) {
    console.error('Error fetching chat history:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

function getSuggestions(intent: string): string[] {
  switch (intent) {
    case 'order':
      return ['Show me birthday cakes', 'I need a wedding cake', 'What sizes are available?'];
    case 'course':
      return ['Tell me about beginner courses', 'Course schedules', 'How to enroll?'];
    case 'delivery':
      return ['Delivery areas', 'Delivery charges', 'Track my order'];
    default:
      return ['Browse our cakes', 'View courses', 'Place an order'];
  }
}

function getFallbackResponse(message: string): string {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('cake') || lowerMessage.includes('order')) {
    return "I'd love to help you with our delicious cakes! We offer birthday cakes, wedding cakes, and cupcakes. Would you like me to show you our most popular options?";
  } else if (lowerMessage.includes('course') || lowerMessage.includes('learn')) {
    return "Great that you're interested in learning! We offer cake baking courses from basic to advanced levels. Our Basic Cake Baking Masterclass is perfect for beginners. Would you like more details?";
  } else if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return "Our cake prices start from ₹280 for cupcakes and go up to ₹2500 for elaborate wedding cakes. Courses range from ₹1200 to ₹2500. What specific item were you interested in?";
  } else {
    return "Hello! Welcome to SweetCraft! I'm here to help you with our delicious cakes and baking courses. What can I help you with today?";
  }
}