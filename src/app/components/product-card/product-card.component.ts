import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() quickViewEvent = new EventEmitter<Product>();
  @Output() buyNowEvent = new EventEmitter<Product>();

  isWishlisted = false;
  Math = Math;

  constructor(private cartService: CartService) {}

  toggleWishlist() {
    this.isWishlisted = !this.isWishlisted;
  }

  quickView() {
    this.quickViewEvent.emit(this.product);
  }

  addToCart() {
    this.cartService.addToCart(this.product, 1);
    alert(`${this.product.name} added to cart!`);
  }

  buyNow() {
    this.cartService.addToCart(this.product, 1);
    this.buyNowEvent.emit(this.product);
  }
}
