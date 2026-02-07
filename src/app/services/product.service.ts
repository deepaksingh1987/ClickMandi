import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product, Category } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Premium Wireless Headphones',
      description:
        'High-quality noise-cancelling wireless headphones with 30-hour battery life',
      price: 4999,
      originalPrice: 9999,
      discount: 50,
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80',
      category: 'Electronics',
      rating: 4.5,
      reviews: 2341,
      stock: 45,
      seller: 'TechHub Store',
      inStock: true,
      features: [
        'Noise Cancellation',
        '30hr Battery',
        'Bluetooth 5.0',
        'Built-in Mic',
      ],
    },
    {
      id: '2',
      name: '4K Web Camera',
      description:
        'Professional 4K webcam with auto-focus and built-in microphone',
      price: 3299,
      originalPrice: 5999,
      discount: 45,
      image:
        'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500&q=80',
      category: 'Electronics',
      rating: 4.3,
      reviews: 1520,
      stock: 32,
      seller: 'Electronics Plus',
      inStock: true,
      features: ['4K Resolution', 'Auto-focus', 'Built-in Mic', 'USB 3.0'],
    },
    {
      id: '3',
      name: 'Smartphone Stand',
      description: 'Adjustable aluminum smartphone stand for all devices',
      price: 499,
      originalPrice: 999,
      discount: 50,
      image:
        'https://images.unsplash.com/photo-1604779628248-a19a60d1f08f?w=500&q=80',
      category: 'Accessories',
      rating: 4.7,
      reviews: 5230,
      stock: 120,
      seller: 'Accessory Hub',
      inStock: true,
      features: ['Adjustable', 'Aluminum', 'All Device Compatible'],
    },
    {
      id: '4',
      name: 'Mechanical Keyboard RGB',
      description: 'Gaming mechanical keyboard with RGB backlighting',
      price: 2999,
      originalPrice: 5999,
      discount: 50,
      image:
        'https://images.unsplash.com/photo-1587829191301-4c12a4771819?w=500&q=80',
      category: 'Electronics',
      rating: 4.6,
      reviews: 3421,
      stock: 28,
      seller: 'Gaming Pro',
      inStock: true,
      features: ['Mechanical Switches', 'RGB Lighting', 'USB Connection'],
    },
    {
      id: '5',
      name: 'USB-C Hub 7-in-1',
      description: 'Multi-port USB-C hub with HDMI, USB, SD card reader',
      price: 1599,
      originalPrice: 2499,
      discount: 36,
      image:
        'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&q=80',
      category: 'Accessories',
      rating: 4.4,
      reviews: 1840,
      stock: 60,
      seller: 'Tech Accessories Co',
      inStock: true,
      features: ['7 Ports', 'HDMI 4K', 'USB 3.0', 'SD Card Reader'],
    },
    {
      id: '6',
      name: 'Laptop Cooling Pad',
      description: 'Efficient cooling pad with dual fans for laptops',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      image:
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80',
      category: 'Accessories',
      rating: 4.2,
      reviews: 982,
      stock: 85,
      seller: 'Cooling Solutions',
      inStock: true,
      features: ['Dual Fans', 'Adjustable Height', 'USB Powered'],
    },
    {
      id: '7',
      name: 'Wireless Mouse',
      description: 'Ergonomic wireless mouse with precision tracking',
      price: 599,
      originalPrice: 1299,
      discount: 54,
      image:
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&q=80',
      category: 'Electronics',
      rating: 4.5,
      reviews: 4120,
      stock: 150,
      seller: 'Tech Store',
      inStock: true,
      features: ['Ergonomic Design', '2.4GHz Wireless', '18-month Battery'],
    },
    {
      id: '8',
      name: 'Monitor Stand',
      description: 'Adjustable monitor stand with storage drawer',
      price: 1299,
      originalPrice: 1999,
      discount: 35,
      image:
        'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=500&q=80',
      category: 'Accessories',
      rating: 4.6,
      reviews: 2150,
      stock: 42,
      seller: 'Office Supplies',
      inStock: true,
      features: ['Adjustable Height', 'Storage Drawer', 'Steel Construction'],
    },
  ];

  private categories: Category[] = [
    {
      id: '1',
      name: 'Electronics',
      icon: '📱',
      image:
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80',
    },
    {
      id: '2',
      name: 'Accessories',
      icon: '🎧',
      image:
        'https://images.unsplash.com/photo-1604779628248-a19a60d1f08f?w=200&q=80',
    },
    {
      id: '3',
      name: 'Computers',
      icon: '💻',
      image:
        'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=200&q=80',
    },
    {
      id: '4',
      name: 'Gadgets',
      icon: '⌚',
      image:
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80',
    },
    {
      id: '5',
      name: 'Offers',
      icon: '🔥',
      image:
        'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=200&q=80',
    },
  ];

  private productsSubject = new BehaviorSubject<Product[]>(this.products);
  public products$ = this.productsSubject.asObservable();

  constructor() {}

  getAllProducts(): Observable<Product[]> {
    return this.products$;
  }

  getProductById(id: string): Observable<Product | undefined> {
    return new Observable((observer) => {
      const product = this.products.find((p) => p.id === id);
      observer.next(product);
      observer.complete();
    });
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return new Observable((observer) => {
      const filtered = this.products.filter((p) => p.category === category);
      observer.next(filtered);
      observer.complete();
    });
  }

  searchProducts(query: string): Observable<Product[]> {
    return new Observable((observer) => {
      const filtered = this.products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()),
      );
      observer.next(filtered);
      observer.complete();
    });
  }

  /**
   * Advanced search with filters for price, rating, and text
   */
  advancedSearch(
    query: string,
    minPrice: number = 0,
    maxPrice: number = 10000,
    minRating: number = 0,
  ): Observable<Product[]> {
    return new Observable((observer) => {
      const filtered = this.products.filter((p) => {
        const textMatch =
          !query ||
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.seller.toLowerCase().includes(query.toLowerCase());

        const priceMatch = p.price >= minPrice && p.price <= maxPrice;
        const ratingMatch = p.rating >= minRating;

        return textMatch && priceMatch && ratingMatch;
      });
      observer.next(filtered);
      observer.complete();
    });
  }

  getCategories(): Observable<Category[]> {
    return new Observable((observer) => {
      observer.next(this.categories);
      observer.complete();
    });
  }

  getFeaturedProducts(): Observable<Product[]> {
    return new Observable((observer) => {
      const featured = this.products.slice(0, 6);
      observer.next(featured);
      observer.complete();
    });
  }

  getTopRatedProducts(): Observable<Product[]> {
    return new Observable((observer) => {
      const topRated = [...this.products]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
      observer.next(topRated);
      observer.complete();
    });
  }

  getDiscountedProducts(): Observable<Product[]> {
    return new Observable((observer) => {
      const discounted = this.products
        .filter((p) => p.discount >= 40)
        .slice(0, 8);
      observer.next(discounted);
      observer.complete();
    });
  }
}
