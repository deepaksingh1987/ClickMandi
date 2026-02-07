import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import {
  PaymentService,
  CardDetails,
  UPIDetails,
} from '../../services/payment.service';
import { Address, CartItem } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  currentStep = 1;
  cartItems: CartItem[] = [];
  errorMessage = '';

  address: Address = {
    fullName: '',
    phoneNumber: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
  };

  paymentMethod = 'cod';
  isProcessing = false;
  orderId = '';
  transactionId = '';

  subtotal = 0;
  shipping = 0;
  tax = 0;
  total = 0;

  // Card details for payment validation
  cardDetails: CardDetails = {
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  };

  upiDetails: UPIDetails = {
    upiId: '',
  };

  constructor(
    private cartService: CartService,
    private paymentService: PaymentService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.cartItems = this.cartService.getCartItems();
    if (this.cartItems.length === 0) {
      this.router.navigate(['/shop']);
      return;
    }
    this.calculateTotals();
  }

  calculateTotals() {
    this.subtotal = 0;
    this.cartItems.forEach((item) => {
      this.subtotal += item.product.price * item.quantity;
    });

    this.shipping = this.subtotal > 500 ? 0 : 50;
    this.tax = Math.round(this.subtotal * 0.05);
    this.total = this.subtotal + this.shipping + this.tax;
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  placeOrder() {
    // Validate address first
    if (!this.validateAddress()) {
      this.errorMessage = 'Please fill in all address fields';
      return;
    }

    this.isProcessing = true;
    this.errorMessage = '';
    this.orderId = 'ORD' + Date.now();

    // For COD, skip payment processing
    if (this.paymentMethod === 'cod') {
      setTimeout(() => {
        this.currentStep = 4;
        this.isProcessing = false;
        this.cartService.clearCart();
      }, 1500);
      return;
    }

    // Process payment through PaymentService
    const paymentRequest = {
      orderId: this.orderId,
      amount: this.total,
      paymentMethod: this.paymentMethod as any,
      cardDetails:
        this.paymentMethod === 'credit' || this.paymentMethod === 'debit'
          ? this.cardDetails
          : undefined,
      upiDetails: this.paymentMethod === 'upi' ? this.upiDetails : undefined,
      customerEmail: 'customer@example.com',
      customerPhone: this.address.phoneNumber,
    };

    this.paymentService.processPayment(paymentRequest).subscribe({
      next: (response) => {
        this.isProcessing = false;

        if (response.success) {
          this.transactionId = response.transactionId;
          this.currentStep = 4;
          this.cartService.clearCart();
        } else {
          this.errorMessage =
            response.message || 'Payment failed. Please try again.';
          this.isProcessing = false;
        }
      },
      error: (error) => {
        this.isProcessing = false;
        this.errorMessage = 'Payment processing failed. Please try again.';
        console.error('Payment error:', error);
      },
    });
  }

  private validateAddress(): boolean {
    return (
      !!this.address.fullName &&
      !!this.address.phoneNumber &&
      !!this.address.street &&
      !!this.address.city &&
      !!this.address.state &&
      !!this.address.zipCode
    );
  }

  formatCardNumber(): void {
    this.cardDetails.cardNumber = this.paymentService.formatCardNumber(
      this.cardDetails.cardNumber,
    );
  }

  goHome() {
    this.router.navigate(['/shop']);
  }
}
