import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  PaymentService,
  CardDetails,
  UPIDetails,
} from '../../services/payment.service';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css',
})
export class PaymentComponent implements OnInit {
  orderId: string = '';
  amount: number = 0;
  paymentMethod: 'credit' | 'debit' | 'upi' | 'cod' = 'cod';
  isProcessing = false;
  paymentStatus: 'pending' | 'success' | 'failed' | null = null;
  transactionId = '';
  errorMessage = '';
  currentDate = new Date();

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
    private paymentService: PaymentService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Get amount from navigation state if available
    try {
      const navigation = this.router.getCurrentNavigation();
      if (navigation?.extras?.state) {
        this.amount = navigation.extras.state['amount'] || 0;
        this.orderId = navigation.extras.state['orderId'] || '';
      }
    } catch (error) {
      console.log('No navigation state available');
    }
  }

  /**
   * Process the payment
   */
  processPayment(): void {
    if (!this.validateForm()) {
      return;
    }

    this.isProcessing = true;
    this.errorMessage = '';
    this.paymentStatus = 'pending';

    const paymentRequest = {
      orderId: this.orderId,
      amount: this.amount,
      paymentMethod: this.paymentMethod,
      cardDetails:
        this.paymentMethod === 'credit' || this.paymentMethod === 'debit'
          ? this.cardDetails
          : undefined,
      upiDetails: this.paymentMethod === 'upi' ? this.upiDetails : undefined,
      customerEmail: 'customer@example.com',
      customerPhone: '+91-XXXXXXXXXX',
    };

    this.paymentService.processPayment(paymentRequest).subscribe({
      next: (response) => {
        this.isProcessing = false;

        if (response.success) {
          this.paymentStatus = 'success';
          this.transactionId = response.transactionId;
          // Navigate to success page with transaction details
          setTimeout(() => {
            this.router.navigate(['/checkout'], {
              state: { transactionId: response.transactionId },
            });
          }, 2000);
        } else {
          this.paymentStatus = 'failed';
          this.errorMessage = response.message;
        }
      },
      error: (error) => {
        this.isProcessing = false;
        this.paymentStatus = 'failed';
        this.errorMessage = 'Payment processing failed. Please try again.';
        console.error('Payment error:', error);
      },
    });
  }

  /**
   * Validate payment form
   */
  private validateForm(): boolean {
    if (!this.orderId || this.amount <= 0) {
      this.errorMessage = 'Invalid order information';
      return false;
    }

    if (this.paymentMethod === 'credit' || this.paymentMethod === 'debit') {
      const validation = this.paymentService.validateCardDetails(
        this.cardDetails,
      );
      if (!validation.valid) {
        this.errorMessage = validation.error || 'Card validation failed';
        return false;
      }
    } else if (this.paymentMethod === 'upi') {
      const validation = this.paymentService.validateUPIDetails(
        this.upiDetails,
      );
      if (!validation.valid) {
        this.errorMessage = validation.error || 'UPI validation failed';
        return false;
      }
    }

    return true;
  }

  /**
   * Format card number on input
   */
  formatCardNumber(): void {
    this.cardDetails.cardNumber = this.paymentService.formatCardNumber(
      this.cardDetails.cardNumber,
    );
  }

  /**
   * Retry payment
   */
  retryPayment(): void {
    this.paymentStatus = null;
    this.errorMessage = '';
    this.transactionId = '';
    this.processPayment();
  }

  /**
   * Go back to checkout
   */
  goBack(): void {
    this.router.navigate(['/checkout']);
  }
}
