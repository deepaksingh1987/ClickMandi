import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  subtotal = 0;
  discount = 0;
  shipping = 0;
  tax = 0;
  total = 0;
  Math = Math;
  isAuthenticated$ = this.authService.isAuthenticated$;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(() => {
      this.cartItems = this.cartService.getCartItems();
      this.calculateTotals();
    });
  }

  calculateTotals() {
    this.subtotal = 0;
    this.discount = 0;

    this.cartItems.forEach((item) => {
      const itemTotal = item.product.price * item.quantity;
      this.subtotal += itemTotal;

      const itemDiscount =
        ((item.product.originalPrice - item.product.price) /
          item.product.originalPrice) *
        itemTotal;
      this.discount += itemDiscount;
    });

    this.shipping = this.subtotal > 500 ? 0 : 50;
    this.tax = Math.round(this.subtotal * 0.05); // 5% tax

    this.total = this.subtotal + this.shipping + this.tax;
  }

  increaseQuantity(productId: string) {
    const item = this.cartItems.find((i) => i.product.id === productId);
    if (item) {
      item.quantity++;
      this.cartService.updateQuantity(productId, item.quantity);
      this.calculateTotals();
    }
  }

  decreaseQuantity(productId: string) {
    const item = this.cartItems.find((i) => i.product.id === productId);
    if (item && item.quantity > 1) {
      item.quantity--;
      this.cartService.updateQuantity(productId, item.quantity);
      this.calculateTotals();
    }
  }

  updateQuantity(productId: string, quantity: number) {
    if (quantity > 0) {
      this.cartService.updateQuantity(productId, quantity);
      this.calculateTotals();
    }
  }

  removeFromCart(productId: string) {
    if (confirm('Remove this item from cart?')) {
      this.cartService.removeFromCart(productId);
      this.cartItems = this.cartItems.filter(
        (item) => item.product.id !== productId,
      );
      this.calculateTotals();
    }
  }

  continueShopping() {
    this.router.navigate(['/shop']);
  }

  goToCheckout() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/checkout']);
    } else {
      alert('Please login to proceed with checkout');
      this.router.navigate(['/login'], {
        queryParams: { returnUrl: '/checkout' },
      });
    }
  }
}
