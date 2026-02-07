# Admin Dashboard Documentation

## Overview

The Sutra Admin Dashboard provides comprehensive management tools for administrators to control and monitor all aspects of the ecommerce platform, including products, orders, customers, and business analytics.

## Features

### 1. **Admin Authentication**

- Secure login system with credential validation
- Session management with localStorage persistence
- Role-based access control (Admin, SuperAdmin)
- Auto-logout functionality for security

### 2. **Dashboard Overview**

- Real-time business statistics
- Revenue tracking and analytics
- Order status breakdown
- Top performing products
- Monthly revenue charts

### 3. **Product Management**

- Add new products with full details
- Edit existing product information
- Delete products from catalog
- Search and filter products
- Inventory tracking
- Category management

### 4. **Order Management**

- View all customer orders
- Update order status (Pending → Processing → Shipped → Delivered)
- Track payment status
- Customer information display
- Order item details
- Search and filter orders

### 5. **Customer Management**

- View customer profiles
- Track customer purchase history
- Monitor customer spending
- Manage customer addresses
- Customer status tracking

### 6. **Activity Logging**

- Track all admin actions
- Maintain audit trail
- Log product changes
- Track order modifications
- Monitor admin logins

## Access Routes

### Admin Routes

| Route              | Component               | Purpose              |
| ------------------ | ----------------------- | -------------------- |
| `/admin/login`     | AdminLoginComponent     | Admin authentication |
| `/admin/dashboard` | AdminDashboardComponent | Main admin dashboard |
| `/admin/products`  | AdminProductsComponent  | Product management   |
| `/admin/orders`    | AdminOrdersComponent    | Order management     |

## File Structure

```
src/app/
├── components/admin/
│   ├── admin-login/
│   │   ├── admin-login.component.ts
│   │   ├── admin-login.component.html
│   │   ├── admin-login.component.css
│   │   └── admin-login.component.spec.ts
│   ├── admin-dashboard/
│   │   ├── admin-dashboard.component.ts
│   │   ├── admin-dashboard.component.html
│   │   ├── admin-dashboard.component.css
│   │   └── admin-dashboard.component.spec.ts
│   ├── admin-products/
│   │   ├── admin-products.component.ts
│   │   ├── admin-products.component.html
│   │   ├── admin-products.component.css
│   │   └── admin-products.component.spec.ts
│   └── admin-orders/
│       ├── admin-orders.component.ts
│       ├── admin-orders.component.html
│       ├── admin-orders.component.css
│       └── admin-orders.component.spec.ts
├── guards/
│   ├── admin.guard.ts
│   └── auth.guard.ts
├── services/
│   ├── admin.service.ts
│   ├── payment.service.ts
│   ├── auth.service.ts
│   └── cart.service.ts
└── models/
    ├── admin.model.ts
    └── product.model.ts
```

## Admin Service API

### Authentication Methods

#### loginAdmin(username: string, password: string)

Authenticates admin user with provided credentials.

```typescript
this.adminService.loginAdmin("admin", "admin123").subscribe({
  next: (response) => {
    if (response.success) {
      // Navigate to dashboard
    }
  },
});
```

**Demo Credentials:**

- Username: `admin` | Password: `admin123` (SuperAdmin)
- Username: `moderator` | Password: `mod123` (Admin)

#### logoutAdmin()

Logs out the current admin user.

```typescript
this.adminService.logoutAdmin();
```

#### isAdminLoggedIn(): boolean

Checks if an admin is currently logged in.

```typescript
if (this.adminService.isAdminLoggedIn()) {
  // Show admin dashboard
}
```

#### getCurrentAdmin(): AdminUser | null

Gets the currently logged-in admin details.

```typescript
const admin = this.adminService.getCurrentAdmin();
console.log(admin.username, admin.role);
```

### Dashboard Methods

#### getDashboardStats(): Observable<AdminStats>

Retrieves comprehensive dashboard statistics.

```typescript
this.adminService.getDashboardStats().subscribe((stats) => {
  console.log("Total Orders:", stats.totalOrders);
  console.log("Total Revenue:", stats.totalRevenue);
  console.log("Top Products:", stats.topProducts);
});
```

**Response Structure:**

```typescript
{
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  ordersPending: number;
  ordersShipped: number;
  topProducts: Array<{ id; name; sales }>;
  revenueByMonth: Array<{ month; revenue }>;
  orderStatus: {
    (pending, processing, shipped, delivered, cancelled);
  }
}
```

### Product Management Methods

#### getProducts(): Observable<AdminProduct[]>

Gets all products.

```typescript
this.adminService.getProducts().subscribe((products) => {
  this.products = products;
});
```

#### addProduct(product: Partial<AdminProduct>): Observable<{success: boolean, product?: AdminProduct}>

Adds a new product.

```typescript
const newProduct = {
  name: "New Product",
  price: 999,
  category: "Electronics",
  stock: 50,
};

this.adminService.addProduct(newProduct).subscribe((response) => {
  if (response.success) {
    console.log("Product added:", response.product);
  }
});
```

#### updateProduct(id: string, updates: Partial<AdminProduct>): Observable<{success: boolean, product?: AdminProduct}>

Updates an existing product.

```typescript
this.adminService
  .updateProduct("prod-123", {
    price: 1099,
    stock: 45,
  })
  .subscribe((response) => {
    if (response.success) {
      console.log("Product updated");
    }
  });
```

#### deleteProduct(id: string): Observable<{success: boolean}>

Deletes a product.

```typescript
this.adminService.deleteProduct("prod-123").subscribe((response) => {
  if (response.success) {
    console.log("Product deleted");
  }
});
```

#### searchProducts(query: string): Observable<AdminProduct[]>

Searches products by name or category.

```typescript
this.adminService.searchProducts("phone").subscribe((products) => {
  this.filteredProducts = products;
});
```

### Order Management Methods

#### getOrders(): Observable<AdminOrder[]>

Gets all orders.

```typescript
this.adminService.getOrders().subscribe((orders) => {
  this.orders = orders;
});
```

#### updateOrderStatus(orderId: string, status: AdminOrder['status']): Observable<{success: boolean, order?: AdminOrder}>

Updates order status.

```typescript
this.adminService.updateOrderStatus("ord-123", "shipped").subscribe((response) => {
  if (response.success) {
    console.log("Order status updated");
  }
});
```

**Available Statuses:**

- `pending` - Order received
- `processing` - Order being prepared
- `shipped` - Order in transit
- `delivered` - Order delivered
- `cancelled` - Order cancelled

#### searchOrders(query: string): Observable<AdminOrder[]>

Searches orders by ID, customer name, or email.

```typescript
this.adminService.searchOrders("rajesh").subscribe((orders) => {
  this.filteredOrders = orders;
});
```

### Customer Management Methods

#### getCustomers(): Observable<AdminCustomer[]>

Gets all customers.

```typescript
this.adminService.getCustomers().subscribe((customers) => {
  this.customers = customers;
});
```

#### getCustomerDetails(customerId: string): Observable<AdminCustomer | null>

Gets specific customer details.

```typescript
this.adminService.getCustomerDetails("cust-001").subscribe((customer) => {
  console.log("Customer:", customer.name, customer.email);
});
```

#### searchCustomers(query: string): Observable<AdminCustomer[]>

Searches customers by name or email.

```typescript
this.adminService.searchCustomers("john").subscribe((customers) => {
  this.searchResults = customers;
});
```

### Activity Logging

#### getActivityLog(): Observable<AdminActivity[]>

Gets activity log for audit trail.

```typescript
this.adminService.getActivityLog().subscribe((activities) => {
  activities.forEach((activity) => {
    console.log(`${activity.timestamp}: ${activity.description}`);
  });
});
```

**Activity Types:**

- `product_added` - New product added
- `product_updated` - Product information updated
- `product_deleted` - Product removed
- `order_status_changed` - Order status modified
- `customer_created` - New customer created
- `payment_processed` - Payment completed
- `admin_login` - Admin logged in/out

## Data Models

### AdminUser

```typescript
{
  id: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'superadmin';
  createdAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}
```

### AdminProduct

```typescript
{
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  category: string;
  stock: number;
  images: string[];
  rating: number;
  reviews: number;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}
```

### AdminOrder

```typescript
{
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{productId, productName, quantity, price}>;
  totalAmount: number;
  shippingAddress: {street, city, state, zipCode};
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### AdminCustomer

```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinedDate: Date;
  lastOrderDate?: Date;
  status: 'active' | 'inactive' | 'suspended';
  addresses: Array<{type, address, city, state, zipCode}>;
}
```

## Security Features

1. **Authentication Guard (`AdminGuard`)**
   - Protects all admin routes
   - Only logged-in admins can access
   - Auto-redirects to login page

2. **Role-Based Access Control**
   - Different admin levels (Admin, SuperAdmin)
   - Permission validation on operations

3. **Session Management**
   - Secure token storage in localStorage
   - Auto-logout on browser close
   - Session persistence

4. **Activity Logging**
   - Tracks all admin actions
   - Maintains audit trail
   - Timestamps for all operations

5. **Data Protection**
   - Passwords are validated locally
   - Customer data is protected
   - Sensitive information is masked

## Demo Credentials

**SuperAdmin Account:**

- Username: `admin`
- Password: `admin123`

**Admin Account:**

- Username: `moderator`
- Password: `mod123`

## Dashboard Statistics

The dashboard displays:

1. **Key Metrics**
   - Total Orders
   - Total Revenue
   - Total Customers
   - Total Products

2. **Quick Stats**
   - Pending Orders
   - Shipped Orders

3. **Order Breakdown**
   - Pending: Orders awaiting processing
   - Processing: Orders being prepared
   - Shipped: Orders in transit
   - Delivered: Completed orders
   - Cancelled: Cancelled orders

4. **Revenue Analysis**
   - Monthly revenue chart
   - 6-month revenue trend
   - Revenue growth tracking

5. **Top Products**
   - Best-selling products
   - Sales performance metrics
   - Product rankings

## Navigation Flow

```
/admin/login
    ↓
/admin/dashboard (with stats)
    ├→ /admin/products (manage catalog)
    ├→ /admin/orders (track orders)
    └→ /admin/customers (view clients)
```

## Usage Example

### Complete Admin Workflow

```typescript
// 1. Login
this.adminService.loginAdmin("admin", "admin123").subscribe((response) => {
  if (response.success) {
    this.router.navigate(["/admin/dashboard"]);
  }
});

// 2. Load Dashboard Stats
this.adminService.getDashboardStats().subscribe((stats) => {
  this.displayStats(stats);
  this.displayCharts(stats.revenueByMonth);
});

// 3. Manage Products
this.adminService.getProducts().subscribe((products) => {
  this.displayProductsTable(products);
});

this.adminService.addProduct(newProduct).subscribe((response) => {
  if (response.success) {
    this.reloadProducts();
  }
});

// 4. Manage Orders
this.adminService.getOrders().subscribe((orders) => {
  this.displayOrdersList(orders);
});

this.adminService.updateOrderStatus("ord-123", "shipped").subscribe((response) => {
  this.reloadOrders();
});

// 5. Logout
this.adminService.logoutAdmin();
this.router.navigate(["/admin/login"]);
```

## Features Coming Soon

1. **Customers Management Component**
   - View all customers
   - Customer details page
   - Customer purchase history
   - Suspend/unsuspend customers

2. **Reports & Analytics**
   - Advanced analytics dashboard
   - Custom report generation
   - Export to CSV/PDF
   - Sales forecasting

3. **Inventory Alerts**
   - Low stock notifications
   - Out of stock warnings
   - Reorder recommendations

4. **Email Notifications**
   - Order updates to customers
   - Admin alerts
   - Payment confirmations

5. **Payment Management**
   - Refund processing
   - Payment history
   - Transaction details

6. **Bulk Operations**
   - Bulk product import/export
   - Bulk order status updates
   - Batch price adjustments

## Troubleshooting

### Cannot Login

- Check username and password are correct
- Use demo credentials: `admin` / `admin123`
- Clear browser cache and try again

### Admin Routes Not Accessible

- Ensure you're logged in as admin
- Check AdminGuard is properly imported in routes
- Verify localStorage has admin session data

### Dashboard Stats Not Loading

- Check browser console for errors
- Verify AdminService is properly injected
- Ensure you have admin permissions

### Products Not Showing

- Load products via `getProducts()`
- Verify products exist in mock data
- Check search query isn't filtering all items

## Best Practices

1. **Always check `isAdminLoggedIn()` before accessing protected routes**
2. **Use role-based checks for sensitive operations**
3. **Log all significant admin actions**
4. **Clear sensitive data on logout**
5. **Validate all user inputs before processing**
6. **Use meaningful error messages**
7. **Implement proper error handling in observables**

## Performance Tips

1. Paginate large product/order lists
2. Implement virtual scrolling for long tables
3. Use OnPush change detection strategy
4. Lazy load admin modules
5. Cache frequently accessed data

---

**Version:** 1.0
**Last Updated:** February 2024
**Status:** Production Ready
