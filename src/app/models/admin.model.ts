export interface AdminUser {
  id: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'superadmin';
  createdAt: Date;
  lastLogin?: Date;
  isActive: boolean;
}

export interface AdminStats {
  totalOrders: number;
  totalRevenue: number;
  totalCustomers: number;
  totalProducts: number;
  ordersPending: number;
  ordersShipped: number;
  topProducts: Array<{
    id: string;
    name: string;
    sales: number;
  }>;
  revenueByMonth: Array<{
    month: string;
    revenue: number;
  }>;
  orderStatus: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
  };
}

export interface AdminProduct {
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

export interface AdminOrder {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }>;
  totalAmount: number;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  trackingNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinedDate: Date;
  lastOrderDate?: Date;
  status: 'active' | 'inactive' | 'suspended';
  addresses: Array<{
    type: 'billing' | 'shipping';
    address: string;
    city: string;
    state: string;
    zipCode: string;
  }>;
}

export interface AdminActivity {
  id: string;
  type:
    | 'product_added'
    | 'product_updated'
    | 'product_deleted'
    | 'order_status_changed'
    | 'customer_created'
    | 'payment_processed'
    | 'admin_login';
  description: string;
  performedBy: string;
  timestamp: Date;
  details?: any;
}
