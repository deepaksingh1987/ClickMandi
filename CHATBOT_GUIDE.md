# 💬 ShopHub Chatbot - Order Tracking Assistant

## 🤖 Overview

The ShopHub Chatbot is an intelligent AI assistant that helps customers with order tracking, shipping information, product inquiries, and general support. It's available as a floating widget accessible from any page in the application.

---

## ✨ Features

### 📦 Order Tracking

- Track orders using order ID
- View order status in real-time
- Check tracking numbers
- See estimated delivery dates
- View order items and total amount

**Supported Order Statuses:**

- ⏳ Pending
- ⚙️ Processing
- 🚚 Shipped
- ✅ Delivered

### 🚚 Shipping Information

- Free shipping details (above ₹500)
- Estimated delivery times
- Tracking information
- Delivery status updates

### 💳 Payment Support

- Payment method information
- Card payment details
- UPI information
- Cash on Delivery details
- Security assurance

### 📋 Product Information

- Product search assistance
- Category browsing
- Price and availability info
- Feature highlights

### ♻️ Returns & Refunds

- 30-day return policy
- Refund process explanation
- Return initiation assistance

### 🆘 General Support

- Account assistance
- Login support
- Account recovery
- Help desk integration

---

## 🎯 How to Use

### Opening the Chatbot

1. **Floating Button**: Click the purple chat bubble (💬) in the bottom-right corner
2. The chat window will slide up with animation
3. The chatbot greets you with available options

### Sending Messages

1. Type your question or request in the message input
2. Press Enter or click the send button (📤)
3. The chatbot responds with relevant information

### Quick Suggestions

- Click any of the suggested buttons to quickly access common features:
  - "Track my order"
  - "Shipping info"
  - "Payment methods"
  - "Returns & Refunds"
  - "Product search"

### Closing the Chatbot

- Click the close button (✕) in the chatbot header
- Click the floating button again
- The chat remains open until you close it

---

## 🔍 Order Tracking Guide

### Finding Your Order ID

Your order ID was provided:

- In the confirmation page after purchase
- In confirmation emails
- In your account order history

**Format**: `ORD` followed by numbers (e.g., `ORD1739091600000`)

### Tracking an Order

**Method 1: Direct Message**

```
Type: "Track ORD1739091600000"
or simply: "ORD1739091600000"
```

**Method 2: Using Chat Flow**

1. Type: "Track my order"
2. Chat suggests sharing your order ID
3. Send your order ID
4. Get full tracking details

### Information Provided

When you track an order, you receive:

- 📊 Current order status
- 📍 Tracking number
- ⏱️ Last update
- 📦 Estimated delivery date
- 📋 List of items
- 💰 Order total amount

### Example Order Details

```
🚚 ORDER TRACKING

🎫 Order ID: ORD1739091600000
📊 Status: Shipped
📍 Tracking: TRK123456789
⏱️ Last Update: Left warehouse on Feb 7, 2026 at 10:30 AM
📦 Estimated Delivery: 3-5 business days

📋 Items:
  • Premium Wireless Headphones
  • USB-C Hub 7-in-1

💰 Total Amount: ₹6,498
```

---

## 💬 Common Questions & Replies

### Shipping & Delivery

**Q**: "How long will my order take?"
**A**: Standard delivery is 3-5 business days. Express delivery (1-2 days) is available in select areas.

**Q**: "Is shipping free?"
**A**: Free shipping on orders above ₹500. ₹50 shipping fee for orders below ₹500.

**Q**: "Where is my order?"
**A**: Share your order ID and I'll provide tracking details immediately.

### Payments

**Q**: "What payment methods do you accept?"
**A**: We accept Credit Cards, Debit Cards, UPI, and Cash on Delivery.

**Q**: "Is payment secure?"
**A**: Yes! All payments are 100% secure with industry-standard encryption.

**Q**: "Can I change my payment method?"
**A**: Contact support with your order ID before payment is processed.

### Returns

**Q**: "What's your return policy?"
**A**: 30-day return policy with free returns on defective items.

**Q**: "How do I return an item?"
**A**: Share your order ID and we'll initiate the return process.

**Q**: "When will I get my refund?"
**A**: Refunds are processed within 5-7 business days after we receive the returned item.

### Products

**Q**: "Do you have [product name]?"
**A**: Browse our shop or use the search feature to find products.

**Q**: "What's the price of [product]?"
**A**: Visit the shop page to see current prices and deals.

---

## 🔧 Technical Details

### Architecture

The chatbot is built with:

- **ChatbotService**: Handles message processing and order tracking logic
- **ChatbotComponent**: Manages the UI and user interactions
- **localStorage**: Persists chat history
- **RxJS Observables**: Real-time message updates

### Components

#### ChatbotService

Located at: `src/app/services/chatbot.service.ts`

**Key Methods:**

- `processUserMessage(text)` - Process incoming user messages
- `getOrderDetails(orderId)` - Retrieve order status
- `generateResponse(text)` - AI-like response generation
- `getMessages()` - Get chat history observable

#### ChatbotComponent

Located at: `src/app/components/chatbot/chatbot.component.ts`

**Features:**

- Toggle chat window open/close
- Send and receive messages
- Auto-scroll to latest messages
- Quick suggestion buttons
- Unread message count badge

### Message Structure

```typescript
interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  isLoading?: boolean;
}
```

---

## 📊 Sample Data

### Mock Orders for Testing

1. **Order 1**: ORD1739091600000
   - Status: Shipped
   - Items: Premium Wireless Headphones, USB-C Hub 7-in-1
   - Total: ₹6,498

2. **Order 2**: ORD1739000000000
   - Status: Delivered
   - Items: Mechanical Keyboard RGB
   - Total: ₹2,999

3. **Order 3**: ORD1738900000000
   - Status: Processing
   - Items: Smartphone Stand, Wireless Mouse
   - Total: ₹1,098

**Try tracking these orders in the chatbot!**

---

## 🎨 UI/UX Features

### Visual Design

- **Floating Widget**: Fixed bottom-right position
- **Gradient Header**: Purple gradient (Flipkart style)
- **Smooth Animations**: Slide-up entrance, fade-in messages
- **Message Bubbles**: Different colors for user/bot
- **Typing Indicator**: Shows bot is responding
- **Responsive Design**: Works on desktop, tablet, and mobile

### User Experience

- **Quick Suggestions**: Pre-set buttons for common queries
- **Auto-scroll**: Chat always shows latest messages
- **Unread Badge**: Notifies new bot messages
- **Loading States**: Visual feedback while processing
- **Clear Button**: Easy chat history clearance

### Accessibility

- **Keyboard Support**: Enter to send message
- **Screen Reader Ready**: Proper semantic HTML
- **Color Contrast**: WCAG compliant colors
- **Touch Friendly**: Large tap targets on mobile

---

## 🚀 Advanced Features

### Response Generation

The chatbot uses intelligent pattern matching to:

- Detect order tracking requests
- Recognize shipping inquiries
- Understand payment questions
- Handle returns information
- Provide product guidance

### Keywords Supported

**Order Tracking**: "track", "order status", "where is", "delivery"
**Products**: "product", "price", "availability", "search"
**Shipping**: "ship", "deliver", "free shipping"
**Returns**: "return", "refund"
**Payment**: "payment", "pay", "card"
**Account**: "account", "login", "password"
**General**: "help", "support", "hi", "hello"

---

## 📱 Mobile Experience

### Responsive Features

- Chatbot adapts to screen size
- Input area remains visible on scroll
- Touch-optimized buttons
- Full-screen chat on small devices
- Portrait and landscape support

### Best Practices

- Use landscape for larger chat window
- Tap suggestions for quick responses
- Swipe to dismiss if needed
- Portrait mode for typing comfort

---

## 🔐 Security & Privacy

### Data Handling

- Chat history stored in browser only
- No sensitive data logging
- Order IDs used for tracking only
- No personal data shared
- Compliance with privacy standards

### Best Practices

- Never share credit card details in chat
- Use official channels for sensitive issues
- Clear chat if using shared device
- Contact support for security concerns

---

## 🛠️ Customization

### Adding New Features

To add custom responses, edit `ChatbotService`:

```typescript
// Add new keywords
if (text.includes("your-keyword")) {
  return "Your custom response";
}
```

### Modifying Messages

Change chatbot greetings and responses in:

- `generateResponse()` method
- Initial greeting message in `constructor()`

### Custom Styling

Modify chatbot appearance in:

- `chatbot.component.css` for styles
- `chatbot.component.html` for layout
- Color variables in CSS

---

## 🧪 Testing

### Test Order IDs

Try these order IDs in the chatbot:

- `ORD1739091600000` - Shipped order
- `ORD1739000000000` - Delivered order
- `ORD1738900000000` - Processing order
- `ORD9999999999999` - Invalid order (to test error handling)

### Test Queries

Try these messages:

- "Track my order"
- "Shipping info"
- "Payment methods"
- "Returns & Refunds"
- "Help"
- "Hello"
- "Thanks"

---

## ⚙️ Configuration

### Display Settings

The chatbot is always visible when you're on:

- Shop page
- Product pages
- Cart page
- Checkout page

The chatbot is hidden on:

- Login page
- Signup page

You can modify this in `app.component.ts`:

```typescript
shouldShowHeader(): boolean {
  // Also controls chatbot visibility
  const hiddenRoutes = ['/login', '/signup'];
  return !hiddenRoutes.includes(this.router.url);
}
```

---

## 🔮 Future Enhancements

### Planned Features

✅ Order tracking
✅ Multi-language support (planned)
✅ AI-powered responses (planned)
✅ Real-time notifications
✅ Agent handoff for complex issues
✅ Sentiment analysis
✅ Chat history export
✅ Voice input/output
✅ Integration with live agents

---

## 📞 Support

For chatbot issues:

1. Clear chat history (refresh button)
2. Close and reopen chatbot
3. Refresh the page
4. Check browser console for errors

For complex issues:

- Contact customer support
- Call our support team
- Email: support@shophub.com

---

## 📚 Related Documentation

- [ECOMMERCE_DOCUMENTATION.md](ECOMMERCE_DOCUMENTATION.md) - Complete platform guide
- [QUICKSTART.md](QUICKSTART.md) - User guide
- [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) - Technical overview

---

## 🎉 Summary

The ShopHub Chatbot provides:

- ✅ 24/7 automated support
- ✅ Instant order tracking
- ✅ Fast responses to common questions
- ✅ Easy-to-use interface
- ✅ Professional design
- ✅ Mobile-responsive
- ✅ Always available

**Your virtual shopping assistant is ready to help anytime!** 🤖

---

**Built with ❤️ | ShopHub Chatbot v1.0**
