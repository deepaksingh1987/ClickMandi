# ShopHub - User Interface Layout Guide

## 🏗️ Application Structure

```
┌────────────────────────────────────────────────────────────────┐
│                         APP COMPONENT                          │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │               HEADER COMPONENT (Sticky)                  │ │
│  │  ┌─────────┐  ┌────────────────┐  ┌──────────────────┐  │ │
│  │  │  Logo   │  │   Search Bar   │  │  Shop  Cart(0)   │  │ │
│  │  └─────────┘  └────────────────┘  │  Account  Menu   │  │ │
│  │                                    └──────────────────┘  │ │
│  │  ┌─ Category Navigation ─────────────────────────────┐  │ │
│  │  │ 📱Electronics  🎧Accessories  💻Computers  ⌚Gadgets │ │
│  │  └─────────────────────────────────────────────────────┤  │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                   ROUTER OUTLET                          │ │
│  │  (Content changes based on current route)               │ │
│  │                                                          │ │
│  │  ▼▼▼ Route-Specific Content Below ▼▼▼                   │ │
│  │                                                          │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

---

## 📄 SHOP PAGE Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                          HEADER                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │           PROMO BANNER                                │   │
│  │  Welcome to ShopHub | Special Deals Up to 50% OFF!    │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │        CATEGORIES SHOWCASE (Grid Layout)               │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌───────────────┐  │   │
│  │  │             │  │             │  │               │  │   │
│  │  │Computers    │  │Electronics  │  │Accessories    │  │   │
│  │  │             │  │             │  │               │  │   │
│  │  └─────────────┘  └─────────────┘  └───────────────┘  │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌───────────────┐  │   │
│  │  │             │  │             │  │               │  │   │
│  │  │Gadgets      │  │   Offers    │  │ [More...]     │  │   │
│  │  │             │  │             │  │               │  │   │
│  │  └─────────────┘  └─────────────┘  └───────────────┘  │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────┐  ┌──────────────────────────────────────┐   │
│  │  FILTERS     │  │         PRODUCTS SECTION             │   │
│  │  (Sidebar)   │  │  ┌──────────────────────────────┐   │   │
│  │              │  │  │ Sort: [Relevance ▼]      [Grid]│   │   │
│  │ ☑️ Category  │  │  └──────────────────────────────┘   │   │
│  │  ☑️ Price    │  │                                      │   │
│  │  ☑️ Rating   │  │  Product Grid (Responsive):         │   │
│  │  ☑️ Discount │  │  ┌──────────┐ ┌──────────┐ ┌──────┐│   │
│  │              │  │  │ Card 1   │ │ Card 2   │ │Card 3││   │
│  │ [Clear All]  │  │  │ ₹4,999   │ │ ₹3,299   │ │₹2,999││   │
│  │              │  │  │ ⭐ 4.5   │ │ ⭐ 4.3   │ │⭐4.6 ││   │
│  │              │  │  │ [Add]    │ │ [Add]    │ │[Add] ││   │
│  │              │  │  └──────────┘ └──────────┘ └──────┘│   │
│  │              │  │  ┌──────────┐ ┌──────────┐ ┌──────┐│   │
│  │              │  │  │ Card 4   │ │ Card 5   │ │Card 6││   │
│  │              │  │  │ ₹1,599   │ │ ₹899     │ │₹599  ││   │
│  │              │  │  │ ⭐ 4.4   │ │ ⭐ 4.2   │ │⭐4.5 ││   │
│  │              │  │  │ [Add]    │ │ [Add]    │ │[Add] ││   │
│  │              │  │  └──────────┘ └──────────┘ └──────┘│   │
│  │              │  │  ┌──────────┐ ┌──────────┐ ┌──────┐│   │
│  │              │  │  │ Card 7   │ │ Card 8   │ │ More ││   │
│  │              │  │  │ [...]    │ │ [...]    │ │ ... ││   │
│  │              │  │  └──────────┘ └──────────┘ └──────┘│   │
│  │              │  │                                      │   │
│  └──────────────┘  └──────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🛒 CART PAGE Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                          HEADER                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────┬──────────────────────────────┐   │
│  │   CART ITEMS SECTION     │   ORDER SUMMARY SIDEBAR      │   │
│  │ (Shopping Cart: 2 items) │  ┌────────────────────────┐  │   │
│  │                          │  │   ORDER SUMMARY         │  │   │
│  │ ┌──────────────────────┐ │  │ Subtotal      ₹9,999   │  │   │
│  │ │ Item 1               │ │  │ Discount      -₹2,500  │  │   │
│  │ │ (Image) Product 1    │ │  │ Shipping       Free    │  │   │
│  │ │ Price: ₹4,999        │ │  │ Tax           ₹350    │  │   │
│  │ │ Qty: [- 1 +] ₹4,999  │ │  │ ─────────────────────  │  │   │
│  │ │ [Remove]             │ │  │ TOTAL         ₹7,849   │  │   │
│  │ └──────────────────────┘ │  │                        │  │   │
│  │                          │  │ [Proceed to Checkout]  │  │   │
│  │ ┌──────────────────────┐ │  │                        │  │   │
│  │ │ Item 2               │ │  │ Promo Code:            │  │   │
│  │ │ (Image) Product 2    │ │  │ [          ] [Apply]   │  │   │
│  │ │ Price: ₹2,999        │ │  │                        │  │   │
│  │ │ Qty: [- 1 +] ₹2,999  │ │  │ ✓ Free shipping >₹500 │  │   │
│  │ │ [Remove]             │ │  │ ✓ 30-day return       │  │   │
│  │ └──────────────────────┘ │  │ ✓ Secure checkout     │  │   │
│  │                          │  └────────────────────────┘  │   │
│  │ [← Continue Shopping]    │                              │   │
│  └──────────────────────────┴──────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 💳 CHECKOUT PAGE Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                          HEADER                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐   │
│  │    Progress: [1]—[2]—[3]                             │   │
│  │           Address  Payment  Review                    │   │
│  └────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌──────────────────────────┬──────────────────────────────┐   │
│  │   CHECKOUT FORM          │   ORDER SUMMARY (Sidebar)    │   │
│  │ (Changes based on step)  │                              │   │
│  │                          │  📦 Order Summary            │   │
│  │ STEP 1: Address          │  ┌────────────────────────┐ │   │
│  │ ┌────────────────────┐   │  │ Cart (2 items):        │ │   │
│  │ │ Full Name:         │   │  │ Product 1 x 1   ₹4,999│ │   │
│  │ │ [Full Name ___]    │   │  │ Product 2 x 1   ₹2,999│ │   │
│  │ │                    │   │  │                        │ │   │
│  │ │ Phone:             │   │  │ Subtotal:     ₹7,998   │ │   │
│  │ │ [+91 _________]    │   │  │ Shipping:      Free    │ │   │
│  │ │                    │   │  │ Tax (5%):      ₹400    │ │   │
│  │ │ Street Address:    │   │  │ ────────────────────── │ │   │
│  │ │ [_____________]    │   │  │ TOTAL:        ₹8,398   │ │   │
│  │ │                    │   │  │                        │ │   │
│  │ │ City: [__] State:[__]  │  │ [Place Order]          │ │   │
│  │ │ Zip: [_____]       │   │  └────────────────────────┘ │   │
│  │ │ Country: [India]   │   │                              │   │
│  │ │                    │   │                              │   │
│  │ │ [← Back][Payment →]    │                              │   │
│  │ └────────────────────┘   │                              │   │
│  └──────────────────────────┴──────────────────────────────┘   │
│                                                                 │
│  (Form changes for Step 2: Payment Method)                    │
│  (Form changes for Step 3: Order Review)                      │
│  (Success page for Step 4: Order Confirmation)                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎴 PRODUCT CARD Layout (Individual)

```
┌──────────────────────────┐
│                          │
│   [Product Image]        │ ← 50% OFF (Discount Badge)
│   ❤️ (Wishlist) ✓        │ ← Quick View Button
│                          │
├──────────────────────────┤
│ Product Name (2 lines)   │
│                          │
│ ⭐ 4.5  (2,341 reviews)  │
│                          │
│ ₹4,999  ₹9,999           │
│ (Current)  (Original)    │
│                          │
│ by TechHub Store         │
│                          │
│ [Noise Cancellation] ✓   │
│ [30hr Battery]           │
│                          │
│ ✓ In Stock               │
│                          │
│ [🛒 Add to Cart][Buy Now]│
│                          │
└──────────────────────────┘
```

---

## 📱 Mobile Layout

### Mobile Menu (Navigation Drawer)

```
┌─────────────────┐
│  [Close X]      │
│                 │
│ [Shop]          │
│ [Cart (0)]      │
│ [Account]       │
│                 │
│ ────────────────│
│ Categories:     │
│                 │
│ > 📱 Electronics│
│ > 🎧 Accessories│
│ > 💻 Computers │
│ > ⌚ Gadgets   │
│                 │
└─────────────────┘
```

### Mobile Shop Layout

```
┌────────────────┐
│  [Search] [≡]  │ ← Menu toggle
├────────────────┤
│ Promo Banner   │
├────────────────┤
│ [🔍 Filters]   │ ← Floating button
│                │
│ Products:      │
│ ┌──────────┐   │
│ │ Card 1   │   │
│ │ ₹4,999   │   │
│ │ [Add]    │   │
│ └──────────┘   │
│ ┌──────────┐   │
│ │ Card 2   │   │
│ │ ₹3,299   │   │
│ │ [Add]    │   │
│ └──────────┘   │
│ ... More Cards │
│                │
└────────────────┘
```

---

## 🎯 Navigation Flow Diagram

```
                    START
                      │
                      ▼
            ┌─────────────────┐
            │   SHOP PAGE     │
            │  (Browse)       │
            └────────┬────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
        ▼            ▼            ▼
    [Search]  [Categories]  [Filter]
        │            │            │
        └────────────┼────────────┘
                     │
                     ▼
        ┌──────────────────────┐
        │  PRODUCT CARD       │
        └────┬────────┬────────┘
             │        │
       [Add] │        │ [Quick View]
             │        │
             ▼        ▼
        CART     DETAILS MODAL
             │        │
             └────┬───┘
                  │
         [Continue] OR
         [Proceed Checkout]
                  │
                  ▼
        ┌────────────────────┐
        │   CART PAGE        │
        │ Manage + Review    │
        └────────┬───────────┘
                 │
         [Proceed to
         Checkout]
                 │
                 ▼
      ┌──────────────────────┐
      │ CHECKOUT - STEP 1    │
      │ Address              │
      └──────────┬───────────┘
                 │
         [Next Step]
                 │
                 ▼
      ┌──────────────────────┐
      │ CHECKOUT - STEP 2    │
      │ Payment              │
      └──────────┬───────────┘
                 │
         [Next Step]
                 │
                 ▼
      ┌──────────────────────┐
      │ CHECKOUT - STEP 3    │
      │ Review               │
      └──────────┬───────────┘
                 │
         [Place Order]
                 │
                 ▼
      ┌──────────────────────┐
      │ CHECKOUT - STEP 4    │
      │ Success ✓            │
      └──────────┬───────────┘
                 │
         [Continue Shopping]
                 │
                 ▼
            BACK TO SHOP
```

---

## 🎨 Responsive Breakpoints Visual

```
Desktop (1200px+)
┌────────────────────────────────────────┐
│         HEADER (Full Width)            │
├────────────────────────────────────────┤
│ ┌──────┐  ┌──────────────┐  ┌────────┐│
│ │      │  │              │  │        ││
│ │Sidebar│  │  Products    │  │Summary ││
│ │       │  │  Grid Area   │  │Sidebar ││
│ │       │  │  (6 cols)    │  │        ││
│ │       │  │              │  │        ││
│ └──────┘  └──────────────┘  └────────┘│
└────────────────────────────────────────┘

Tablet (768px - 1199px)
┌──────────────────────────────┐
│  HEADER (Compact)            │
├──────────────────────────────┤
│ ┌────────┐  ┌──────────────┐│
│ │Sidebar │  │ Products     ││
│ │        │  │ (4 cols)     ││
│ │        │  │              ││
│ └────────┘  └──────────────┘│
│                              │
│ [Summary Below]              │
│ ┌──────────────────────────┐ │
│ │ Order Summary            │ │
│ └──────────────────────────┘ │
└──────────────────────────────┘

Mobile (<768px)
┌─────────────────┐
│ HEADER (Compact)│
├─────────────────┤
│ Products Stack  │
│ ┌─────────────┐ │
│ │ Card (2 col)│ │
│ └─────────────┘ │
│ ┌─────────────┐ │
│ │ Card        │ │
│ └─────────────┘ │
│ [Floating Filter]
│                 │
│ [Summary Below] │
│ ┌─────────────┐ │
│ │ Order Info  │ │
│ └─────────────┘ │
└─────────────────┘
```

---

## 💻 Component Composition Hierarchy

```
AppComponent
│
├── HeaderComponent (Sticky)
│   ├── Logo
│   ├── SearchBar
│   ├── CartBadge
│   └── CategoryNav
│
└── RouterOutlet
    │
    ├── ShopComponent
    │   ├── PromoBanner
    │   ├── CategoriesShowcase
    │   ├── FiltersSidebar
    │   └── ProductsGrid
    │       └── ProductCardComponent (x8)
    │           ├── Image
    │           ├── Rating
    │           ├── Price
    │           └── ActionButtons
    │
    ├── CartComponent
    │   ├── CartItemsList
    │   │   └── CartItem (x n)
    │   └── OrderSummarySidebar
    │
    ├── CheckoutComponent
    │   ├── Stepper
    │   ├── AddressForm (Step 1)
    │   ├── PaymentForm (Step 2)
    │   ├── ReviewSection (Step 3)
    │   ├── SuccessPage (Step 4)
    │   └── OrderSummarySidebar
    │
    └── [Other Components]
        ├── LoginComponent
        ├── SignupComponent
        └── DashboardComponent
```

---

This layout guide helps visualize how all components fit together to create the complete ShopHub ecommerce experience!
