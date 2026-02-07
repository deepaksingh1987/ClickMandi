import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface CardDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardholderName: string;
}

export interface UPIDetails {
  upiId: string;
}

export interface PaymentRequest {
  orderId: string;
  amount: number;
  paymentMethod: 'credit' | 'debit' | 'upi' | 'cod';
  cardDetails?: CardDetails;
  upiDetails?: UPIDetails;
  customerEmail: string;
  customerPhone: string;
}

export interface PaymentResponse {
  success: boolean;
  transactionId: string;
  orderId: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  message: string;
  timestamp: Date;
}

export interface TransactionDetails {
  transactionId: string;
  orderId: string;
  amount: number;
  paymentMethod: string;
  status: string;
  timestamp: Date;
  cardLast4?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private transactions: TransactionDetails[] = [];
  private transactionsSubject = new BehaviorSubject<TransactionDetails[]>([]);
  public transactions$ = this.transactionsSubject.asObservable();

  // Simulated payment gateway responses
  private successRate = 0.95; // 95% success rate for demo

  constructor() {
    this.loadTransactions();
  }

  private loadTransactions(): void {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      this.transactions = JSON.parse(saved);
      this.transactionsSubject.next(this.transactions);
    }
  }

  private saveTransactions(): void {
    localStorage.setItem('transactions', JSON.stringify(this.transactions));
    this.transactionsSubject.next(this.transactions);
  }

  /**
   * Process payment with the provided details
   */
  processPayment(paymentRequest: PaymentRequest): Observable<PaymentResponse> {
    return of(null).pipe(
      delay(2000), // Simulate network delay
      map(() => {
        // Validate payment request
        const validation = this.validatePayment(paymentRequest);
        if (!validation.valid) {
          return {
            success: false,
            transactionId: '',
            orderId: paymentRequest.orderId,
            amount: paymentRequest.amount,
            status: 'failed',
            message: validation.error || 'Payment validation failed',
            timestamp: new Date(),
          };
        }

        // Simulate payment processing
        const isSuccess = Math.random() < this.successRate;

        if (isSuccess) {
          const transaction: TransactionDetails = {
            transactionId: this.generateTransactionId(),
            orderId: paymentRequest.orderId,
            amount: paymentRequest.amount,
            paymentMethod: paymentRequest.paymentMethod,
            status: 'completed',
            timestamp: new Date(),
            cardLast4: this.getCardLast4(paymentRequest),
          };

          this.transactions.push(transaction);
          this.saveTransactions();

          return {
            success: true,
            transactionId: transaction.transactionId,
            orderId: paymentRequest.orderId,
            amount: paymentRequest.amount,
            status: 'completed',
            message: 'Payment processed successfully!',
            timestamp: new Date(),
          };
        } else {
          return {
            success: false,
            transactionId: '',
            orderId: paymentRequest.orderId,
            amount: paymentRequest.amount,
            status: 'failed',
            message:
              'Payment declined. Please check your details and try again.',
            timestamp: new Date(),
          };
        }
      }),
    );
  }

  /**
   * Validate payment details
   */
  private validatePayment(paymentRequest: PaymentRequest): {
    valid: boolean;
    error?: string;
  } {
    // Check required fields
    if (!paymentRequest.orderId || !paymentRequest.amount) {
      return { valid: false, error: 'Missing order or amount information' };
    }

    // Validate based on payment method
    switch (paymentRequest.paymentMethod) {
      case 'credit':
      case 'debit':
        return this.validateCardDetails(paymentRequest.cardDetails);

      case 'upi':
        return this.validateUPIDetails(paymentRequest.upiDetails);

      case 'cod':
        // COD doesn't need validation
        return { valid: true };

      default:
        return { valid: false, error: 'Invalid payment method' };
    }
  }

  /**
   * Validate card details
   */
  validateCardDetails(cardDetails?: CardDetails): {
    valid: boolean;
    error?: string;
  } {
    if (!cardDetails) {
      return { valid: false, error: 'Card details are required' };
    }

    // Validate card number (basic validation)
    const cardNumber = cardDetails.cardNumber.replace(/\s/g, '');
    if (!/^\d{16}$/.test(cardNumber)) {
      return { valid: false, error: 'Invalid card number' };
    }

    // Validate expiry date
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiryDate)) {
      return { valid: false, error: 'Invalid expiry date (use MM/YY)' };
    }

    // Check if card is expired
    const [month, year] = cardDetails.expiryDate.split('/');
    const expiryYear = 2000 + parseInt(year);
    const expiryMonth = parseInt(month);
    const now = new Date();
    const isExpired =
      expiryYear < now.getFullYear() ||
      (expiryYear === now.getFullYear() && expiryMonth < now.getMonth() + 1);

    if (isExpired) {
      return { valid: false, error: 'Card has expired' };
    }

    // Validate CVV
    if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
      return { valid: false, error: 'Invalid CVV' };
    }

    // Validate cardholder name
    if (!cardDetails.cardholderName.trim()) {
      return { valid: false, error: 'Cardholder name is required' };
    }

    return { valid: true };
  }

  /**
   * Validate UPI details
   */
  validateUPIDetails(upiDetails?: UPIDetails): {
    valid: boolean;
    error?: string;
  } {
    if (!upiDetails || !upiDetails.upiId) {
      return { valid: false, error: 'UPI ID is required' };
    }

    // Basic UPI ID validation
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z]{3,}$/.test(upiDetails.upiId)) {
      return { valid: false, error: 'Invalid UPI ID format' };
    }

    return { valid: true };
  }

  /**
   * Get transaction by ID
   */
  getTransaction(transactionId: string): TransactionDetails | undefined {
    return this.transactions.find((t) => t.transactionId === transactionId);
  }

  /**
   * Get all transactions for a customer
   */
  getTransactionsByOrder(orderId: string): TransactionDetails[] {
    return this.transactions.filter((t) => t.orderId === orderId);
  }

  /**
   * Get all transactions
   */
  getAllTransactions(): Observable<TransactionDetails[]> {
    return this.transactions$;
  }

  /**
   * Refund a transaction
   */
  refundTransaction(
    transactionId: string,
  ): Observable<{ success: boolean; message: string }> {
    return of(null).pipe(
      delay(1500),
      map(() => {
        const transaction = this.getTransaction(transactionId);
        if (!transaction) {
          return {
            success: false,
            message: 'Transaction not found',
          };
        }

        // Update transaction status
        transaction.status = 'refunded';
        this.saveTransactions();

        return {
          success: true,
          message: `Refund of ₹${transaction.amount} initiated successfully`,
        };
      }),
    );
  }

  /**
   * Generate unique transaction ID
   */
  private generateTransactionId(): string {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9);
  }

  /**
   * Get last 4 digits of card (for security)
   */
  private getCardLast4(paymentRequest: PaymentRequest): string | undefined {
    if (
      paymentRequest.paymentMethod === 'credit' ||
      paymentRequest.paymentMethod === 'debit'
    ) {
      const cardNumber = paymentRequest.cardDetails?.cardNumber.replace(
        /\s/g,
        '',
      );
      if (cardNumber) {
        return cardNumber.slice(-4);
      }
    }
    return undefined;
  }

  /**
   * Format card number with spaces
   */
  formatCardNumber(cardNumber: string): string {
    return cardNumber
      .replace(/\s/g, '')
      .replace(/(\d{4})(?=\d)/g, '$1 ')
      .trim();
  }

  /**
   * Mask card number for display
   */
  maskCardNumber(cardNumber: string): string {
    const last4 = cardNumber.slice(-4);
    return `•••• •••• •••• ${last4}`;
  }

  /**
   * Verify payment (used for webhook/callback verification)
   */
  verifyPayment(
    transactionId: string,
    orderId: string,
  ): Observable<{ verified: boolean; transaction?: TransactionDetails }> {
    return of(null).pipe(
      delay(500),
      map(() => {
        const transaction = this.getTransaction(transactionId);
        if (
          transaction &&
          transaction.orderId === orderId &&
          transaction.status === 'completed'
        ) {
          return {
            verified: true,
            transaction,
          };
        }
        return {
          verified: false,
        };
      }),
    );
  }
}
