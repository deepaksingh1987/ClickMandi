import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  isLoading?: boolean;
}

export interface OrderStatus {
  orderId: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  trackingNumber: string;
  estimatedDelivery: string;
  lastUpdate: string;
  items: string[];
  totalAmount: number;
}

@Injectable({
  providedIn: 'root',
})
export class ChatbotService {
  private messagesSubject = new BehaviorSubject<Message[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  private messages: Message[] = [];

  // Mock orders for demonstration
  private mockOrders: { [key: string]: OrderStatus } = {
    ORD1739091600000: {
      orderId: 'ORD1739091600000',
      status: 'shipped',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '3-5 business days',
      lastUpdate: 'Left warehouse on Feb 7, 2026 at 10:30 AM',
      items: ['Premium Wireless Headphones', 'USB-C Hub 7-in-1'],
      totalAmount: 6498,
    },
    ORD1739000000000: {
      orderId: 'ORD1739000000000',
      status: 'delivered',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: 'Delivered on Feb 5, 2026',
      lastUpdate: 'Delivered to your address',
      items: ['Mechanical Keyboard RGB'],
      totalAmount: 2999,
    },
    ORD1738900000000: {
      orderId: 'ORD1738900000000',
      status: 'processing',
      trackingNumber: 'TRK456789123',
      estimatedDelivery: '5-7 business days',
      lastUpdate: 'Order confirmed. Being prepared for shipping',
      items: ['Smartphone Stand', 'Wireless Mouse'],
      totalAmount: 1098,
    },
  };

  constructor() {
    this.addBotMessage(
      "Hello! 👋 I'm ShopHub Assistant. How can I help you today?\n\nYou can:\n• Track your order\n• Check order status\n• Get delivery info\n\nJust tell me your order ID or ask a question!",
    );
  }

  getMessages(): Observable<Message[]> {
    return this.messages$;
  }

  addMessage(text: string, sender: 'user' | 'bot'): void {
    const message: Message = {
      id: Date.now().toString(),
      text,
      sender,
      timestamp: new Date(),
    };
    this.messages.push(message);
    this.messagesSubject.next([...this.messages]);
  }

  addBotMessage(text: string): void {
    this.addMessage(text, 'bot');
  }

  processUserMessage(userText: string): void {
    // Add user message
    this.addMessage(userText, 'user');

    // Add loading state
    const loadingMessage: Message = {
      id: Date.now().toString(),
      text: 'Typing...',
      sender: 'bot',
      timestamp: new Date(),
      isLoading: true,
    };
    this.messages.push(loadingMessage);
    this.messagesSubject.next([...this.messages]);

    // Simulate bot response delay
    setTimeout(() => {
      // Remove loading message
      this.messages.pop();

      // Generate response
      const response = this.generateResponse(userText);
      this.addBotMessage(response);
    }, 500);
  }

  private generateResponse(userText: string): string {
    const text = userText.toLowerCase().trim();

    // Check for order tracking
    const orderIdMatch = text.match(/ORD\d+/);
    if (orderIdMatch) {
      const orderId = orderIdMatch[0];
      return this.getOrderDetails(orderId);
    }

    // Keywords for order tracking
    if (
      text.includes('track') ||
      text.includes('order status') ||
      text.includes('where is') ||
      text.includes('delivery')
    ) {
      if (text.includes('order')) {
        return '📦 Please share your order ID (starts with "ORD") and I\'ll track it for you!\n\nExample: ORD1739091600000';
      }
      return '🚚 I can help you track your order! Please provide your order ID (e.g., ORD1739091600000)';
    }

    // Keywords for product info
    if (
      text.includes('product') ||
      text.includes('price') ||
      text.includes('availability')
    ) {
      return '🛍️ We have a wide range of electronics and accessories! You can:\n• Browse all products\n• Search by name\n• Filter by price or category\n\nWould you like help finding something specific?';
    }

    // Keywords for shipping/delivery
    if (
      text.includes('ship') ||
      text.includes('deliver') ||
      text.includes('free shipping')
    ) {
      return '📫 Great question!\n\n✓ Free shipping on orders above ₹500\n✓ Standard delivery: 3-5 business days\n✓ Express delivery: 1-2 business days (available in select areas)\n\nWould you like to track an existing order?';
    }

    // Keywords for returns
    if (text.includes('return') || text.includes('refund')) {
      return '♻️ We offer:\n\n✓ 30-day return policy\n✓ Free returns on orders with defects\n✓ Easy refund process\n\nTo initiate a return, please visit your account or share your order ID!';
    }

    // Keywords for payment
    if (
      text.includes('payment') ||
      text.includes('pay') ||
      text.includes('card')
    ) {
      return '💳 We accept:\n\n✓ Credit Cards (Visa, Mastercard, Amex)\n✓ Debit Cards\n✓ UPI (Google Pay, PhonePe, PayTM)\n✓ Cash on Delivery\n\nAll payments are 100% secure!';
    }

    // Keywords for account
    if (
      text.includes('account') ||
      text.includes('login') ||
      text.includes('password')
    ) {
      return "👤 Account Support:\n\n✓ Login issues? Try resetting your password\n✓ Can't create account? Check your email\n✓ Security issues? Contact support\n\nNeed more help?";
    }

    // Default response
    if (text.includes('hi') || text.includes('hello') || text.includes('hey')) {
      return '👋 Hi there! How can I assist you today?\n\n• 📦 Track orders\n• 🛍️ Find products\n• 📫 Shipping info\n• 💳 Payment help\n• ♻️ Returns & Refunds';
    }

    if (text.includes('thank') || text.includes('thanks')) {
      return "😊 You're welcome! Is there anything else I can help you with?";
    }

    if (text.includes('help') || text.includes('support')) {
      return "🆘 I'm here to help!\n\nI can assist with:\n• 📦 Order tracking & status\n• 🚚 Shipping & delivery info\n• 💳 Payment & checkout\n• 📝 Returns & refunds\n• 🛍️ Product information\n\nWhat do you need help with?";
    }

    // Fallback response
    return "😊 I'm here to help! You can ask me about:\n\n▸ Order tracking (just share your order ID)\n▸ Shipping & delivery times\n▸ Payment methods\n▸ Returns & refunds\n▸ Product information\n▸ General questions\n\nHow can I assist you?";
  }

  private getOrderDetails(orderId: string): string {
    const order = this.mockOrders[orderId];

    if (!order) {
      return `❌ Order not found with ID: ${orderId}\n\nPlease check your order ID and try again. Your order ID should start with "ORD" followed by numbers.`;
    }

    let statusEmoji = '';
    let statusText = '';

    switch (order.status) {
      case 'pending':
        statusEmoji = '⏳';
        statusText = 'Pending';
        break;
      case 'processing':
        statusEmoji = '⚙️';
        statusText = 'Processing';
        break;
      case 'shipped':
        statusEmoji = '🚚';
        statusText = 'Shipped';
        break;
      case 'delivered':
        statusEmoji = '✅';
        statusText = 'Delivered';
        break;
    }

    const itemsList = order.items.map((item) => `  • ${item}`).join('\n');

    return (
      `${statusEmoji} **ORDER TRACKING**\n\n` +
      `🎫 Order ID: ${order.orderId}\n` +
      `📊 Status: ${statusText}\n` +
      `📍 Tracking: ${order.trackingNumber}\n` +
      `⏱️ Last Update: ${order.lastUpdate}\n` +
      `📦 Estimated Delivery: ${order.estimatedDelivery}\n\n` +
      `📋 **Items:**\n${itemsList}\n\n` +
      `💰 Total Amount: ₹${order.totalAmount}\n\n` +
      `Need more help? Feel free to ask!`
    );
  }

  getOrderIdExamples(): string[] {
    return Object.keys(this.mockOrders);
  }

  clearMessages(): void {
    this.messages = [];
    this.messagesSubject.next([]);
    this.addBotMessage(
      "Hello! 👋 I'm ShopHub Assistant. How can I help you today?\n\nYou can:\n• Track your order\n• Check order status\n• Get delivery info\n\nJust tell me your order ID or ask a question!",
    );
  }
}
