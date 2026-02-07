import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import {
  AdminUser,
  AdminStats,
  AdminProduct,
  AdminOrder,
  AdminCustomer,
  AdminActivity,
} from '../models/admin.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private currentAdmin: AdminUser | null = null;
  private adminSubject = new BehaviorSubject<AdminUser | null>(null);
  public admin$ = this.adminSubject.asObservable();

  private products: AdminProduct[] = [];
  private orders: AdminOrder[] = [];
  private customers: AdminCustomer[] = [];
  private activities: AdminActivity[] = [];

  private productsSubject = new BehaviorSubject<AdminProduct[]>([]);
  private ordersSubject = new BehaviorSubject<AdminOrder[]>([]);
  private customersSubject = new BehaviorSubject<AdminCustomer[]>([]);
  private activitiesSubject = new BehaviorSubject<AdminActivity[]>([]);

  public products$ = this.productsSubject.asObservable();
  public orders$ = this.ordersSubject.asObservable();
  public customers$ = this.customersSubject.asObservable();
  public activities$ = this.activitiesSubject.asObservable();

  // Mock admin credentials
  private validAdmins: AdminUser[] = [
    {
      id: 'admin-001',
      username: 'admin',
      email: 'admin@sutra.com',
      password: 'admin123', // In real app, this would be hashed
      role: 'superadmin',
      createdAt: new Date('2024-01-01'),
      isActive: true,
    },
    {
      id: 'admin-002',
      username: 'moderator',
      email: 'mod@sutra.com',
      password: 'mod123',
      role: 'admin',
      createdAt: new Date('2024-02-01'),
      isActive: true,
    },
  ];

  constructor() {
    this.initializeData();
    this.checkAdminLogin();
  }

  private initializeData(): void {
    // Generate mock products
    this.products = [
      {
        id: '1',
        name: 'iPhone 15 Pro',
        description: 'Latest Apple smartphone with advanced features',
        price: 99999,
        originalPrice: 129999,
        discount: 23,
        category: 'Electronics',
        stock: 45,
        images: ['https://via.placeholder.com/300?text=iPhone15'],
        rating: 4.8,
        reviews: 234,
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
        isActive: true,
      },
      // Add more sample products...
    ];

    // Generate mock orders
    this.orders = [
      {
        id: '1',
        orderId: 'ORD1739091600000',
        customerId: 'cust-001',
        customerName: 'Rajesh Kumar',
        customerEmail: 'rajesh@example.com',
        items: [
          {
            productId: '1',
            productName: 'iPhone 15 Pro',
            quantity: 1,
            price: 99999,
          },
        ],
        totalAmount: 105999,
        shippingAddress: {
          street: '123 Main St',
          city: 'Delhi',
          state: 'DL',
          zipCode: '110001',
        },
        status: 'delivered',
        paymentMethod: 'credit',
        paymentStatus: 'completed',
        trackingNumber: 'TRACK123456',
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-05'),
      },
      // Add more sample orders...
    ];

    // Generate mock customers
    this.customers = [
      {
        id: 'cust-001',
        name: 'Rajesh Kumar',
        email: 'rajesh@example.com',
        phone: '+91-9876543210',
        totalOrders: 5,
        totalSpent: 250000,
        joinedDate: new Date('2023-06-15'),
        lastOrderDate: new Date('2024-02-01'),
        status: 'active',
        addresses: [
          {
            type: 'shipping',
            address: '123 Main St',
            city: 'Delhi',
            state: 'DL',
            zipCode: '110001',
          },
        ],
      },
      // Add more sample customers...
    ];

    this.productsSubject.next(this.products);
    this.ordersSubject.next(this.orders);
    this.customersSubject.next(this.customers);
  }

  private checkAdminLogin(): void {
    const savedAdmin = localStorage.getItem('adminUser');
    if (savedAdmin) {
      this.currentAdmin = JSON.parse(savedAdmin);
      this.adminSubject.next(this.currentAdmin);
    }
  }

  /**
   * Admin login
   */
  loginAdmin(
    username: string,
    password: string,
  ): Observable<{
    success: boolean;
    message: string;
    admin?: AdminUser;
  }> {
    return of(null).pipe(
      delay(1000),
      map(() => {
        const admin = this.validAdmins.find(
          (a) => a.username === username && a.password === password,
        );

        if (admin) {
          admin.lastLogin = new Date();
          this.currentAdmin = admin;
          localStorage.setItem('adminUser', JSON.stringify(admin));
          this.adminSubject.next(admin);

          this.logActivity({
            id: 'act-' + Date.now(),
            type: 'admin_login',
            description: `Admin ${username} logged in`,
            performedBy: username,
            timestamp: new Date(),
          });

          return {
            success: true,
            message: 'Login successful',
            admin,
          };
        }

        return {
          success: false,
          message: 'Invalid username or password',
        };
      }),
    );
  }

  /**
   * Admin logout
   */
  logoutAdmin(): void {
    if (this.currentAdmin) {
      this.logActivity({
        id: 'act-' + Date.now(),
        type: 'admin_login',
        description: `Admin ${this.currentAdmin.username} logged out`,
        performedBy: this.currentAdmin.username,
        timestamp: new Date(),
      });
    }

    this.currentAdmin = null;
    localStorage.removeItem('adminUser');
    this.adminSubject.next(null);
  }

  /**
   * Get current admin
   */
  getCurrentAdmin(): AdminUser | null {
    return this.currentAdmin;
  }

  /**
   * Check if user is logged in as admin
   */
  isAdminLoggedIn(): boolean {
    return this.currentAdmin !== null;
  }

  /**
   * Get dashboard statistics
   */
  getDashboardStats(): Observable<AdminStats> {
    return of(null).pipe(
      delay(500),
      map(() => ({
        totalOrders: this.orders.length,
        totalRevenue: this.orders.reduce((sum, o) => sum + o.totalAmount, 0),
        totalCustomers: this.customers.length,
        totalProducts: this.products.length,
        ordersPending: this.orders.filter((o) => o.status === 'pending').length,
        ordersShipped: this.orders.filter((o) => o.status === 'shipped').length,
        topProducts: this.products.slice(0, 5).map((p) => ({
          id: p.id,
          name: p.name,
          sales: Math.floor(Math.random() * 100) + 10,
        })),
        revenueByMonth: [
          { month: 'Jan', revenue: 125000 },
          { month: 'Feb', revenue: 95000 },
          { month: 'Mar', revenue: 115000 },
          { month: 'Apr', revenue: 105000 },
          { month: 'May', revenue: 135000 },
          { month: 'Jun', revenue: 145000 },
        ],
        orderStatus: {
          pending: this.orders.filter((o) => o.status === 'pending').length,
          processing: this.orders.filter((o) => o.status === 'processing')
            .length,
          shipped: this.orders.filter((o) => o.status === 'shipped').length,
          delivered: this.orders.filter((o) => o.status === 'delivered').length,
          cancelled: this.orders.filter((o) => o.status === 'cancelled').length,
        },
      })),
    );
  }

  /**
   * Get all products
   */
  getProducts(): Observable<AdminProduct[]> {
    return this.products$;
  }

  /**
   * Add new product
   */
  addProduct(product: Partial<AdminProduct>): Observable<{
    success: boolean;
    product?: AdminProduct;
  }> {
    return of(null).pipe(
      delay(800),
      map(() => {
        const newProduct: AdminProduct = {
          id: 'prod-' + Date.now(),
          name: product.name || '',
          description: product.description || '',
          price: product.price || 0,
          originalPrice: product.originalPrice || 0,
          discount: product.discount || 0,
          category: product.category || '',
          stock: product.stock || 0,
          images: product.images || [],
          rating: 4,
          reviews: 0,
          createdAt: new Date(),
          updatedAt: new Date(),
          isActive: true,
        };

        this.products.push(newProduct);
        this.productsSubject.next([...this.products]);

        this.logActivity({
          id: 'act-' + Date.now(),
          type: 'product_added',
          description: `Product "${newProduct.name}" added`,
          performedBy: this.currentAdmin?.username || 'admin',
          timestamp: new Date(),
          details: newProduct,
        });

        return {
          success: true,
          product: newProduct,
        };
      }),
    );
  }

  /**
   * Update product
   */
  updateProduct(
    id: string,
    updates: Partial<AdminProduct>,
  ): Observable<{
    success: boolean;
    product?: AdminProduct;
  }> {
    return of(null).pipe(
      delay(800),
      map(() => {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
          return { success: false };
        }

        Object.assign(product, updates, { updatedAt: new Date() });
        this.productsSubject.next([...this.products]);

        this.logActivity({
          id: 'act-' + Date.now(),
          type: 'product_updated',
          description: `Product "${product.name}" updated`,
          performedBy: this.currentAdmin?.username || 'admin',
          timestamp: new Date(),
          details: updates,
        });

        return {
          success: true,
          product,
        };
      }),
    );
  }

  /**
   * Delete product
   */
  deleteProduct(id: string): Observable<{ success: boolean }> {
    return of(null).pipe(
      delay(800),
      map(() => {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
          return { success: false };
        }

        this.products = this.products.filter((p) => p.id !== id);
        this.productsSubject.next([...this.products]);

        this.logActivity({
          id: 'act-' + Date.now(),
          type: 'product_deleted',
          description: `Product "${product.name}" deleted`,
          performedBy: this.currentAdmin?.username || 'admin',
          timestamp: new Date(),
        });

        return { success: true };
      }),
    );
  }

  /**
   * Get all orders
   */
  getOrders(): Observable<AdminOrder[]> {
    return this.orders$;
  }

  /**
   * Update order status
   */
  updateOrderStatus(
    orderId: string,
    status: AdminOrder['status'],
  ): Observable<{ success: boolean; order?: AdminOrder }> {
    return of(null).pipe(
      delay(600),
      map(() => {
        const order = this.orders.find((o) => o.id === orderId);
        if (!order) {
          return { success: false };
        }

        order.status = status;
        order.updatedAt = new Date();
        this.ordersSubject.next([...this.orders]);

        this.logActivity({
          id: 'act-' + Date.now(),
          type: 'order_status_changed',
          description: `Order ${order.orderId} status changed to ${status}`,
          performedBy: this.currentAdmin?.username || 'admin',
          timestamp: new Date(),
          details: { orderId, status },
        });

        return { success: true, order };
      }),
    );
  }

  /**
   * Get all customers
   */
  getCustomers(): Observable<AdminCustomer[]> {
    return this.customers$;
  }

  /**
   * Get customer details
   */
  getCustomerDetails(customerId: string): Observable<AdminCustomer | null> {
    return of(this.customers.find((c) => c.id === customerId) || null);
  }

  /**
   * Get activity log
   */
  getActivityLog(): Observable<AdminActivity[]> {
    return this.activities$;
  }

  /**
   * Private method to log activity
   */
  private logActivity(activity: AdminActivity): void {
    this.activities.unshift(activity);
    // Keep only last 100 activities
    if (this.activities.length > 100) {
      this.activities.pop();
    }
    this.activitiesSubject.next([...this.activities]);
  }

  /**
   * Search products
   */
  searchProducts(query: string): Observable<AdminProduct[]> {
    return of(
      this.products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  }

  /**
   * Search orders
   */
  searchOrders(query: string): Observable<AdminOrder[]> {
    return of(
      this.orders.filter(
        (o) =>
          o.orderId.includes(query) ||
          o.customerName.toLowerCase().includes(query.toLowerCase()) ||
          o.customerEmail.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  }

  /**
   * Search customers
   */
  searchCustomers(query: string): Observable<AdminCustomer[]> {
    return of(
      this.customers.filter(
        (c) =>
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.email.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  }
}
