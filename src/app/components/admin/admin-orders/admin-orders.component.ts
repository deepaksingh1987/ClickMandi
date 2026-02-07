import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { AdminOrder } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.css',
})
export class AdminOrdersComponent implements OnInit {
  orders: AdminOrder[] = [];
  isLoading = true;
  searchQuery = '';
  selectedOrderId: string | null = null;

  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.adminService.isAdminLoggedIn()) {
      this.router.navigate(['/admin/login']);
      return;
    }

    this.loadOrders();
  }

  loadOrders(): void {
    this.isLoading = true;
    this.adminService.getOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading orders:', error);
        this.isLoading = false;
      },
    });
  }

  search(): void {
    if (!this.searchQuery) {
      this.loadOrders();
      return;
    }

    this.adminService.searchOrders(this.searchQuery).subscribe({
      next: (orders) => {
        this.orders = orders;
      },
    });
  }

  updateOrderStatus(orderId: string, status: AdminOrder['status']): void {
    this.adminService.updateOrderStatus(orderId, status).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadOrders();
          alert('Order status updated successfully!');
        }
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'pending':
        return 'pending';
      case 'processing':
        return 'processing';
      case 'shipped':
        return 'shipped';
      case 'delivered':
        return 'delivered';
      case 'cancelled':
        return 'cancelled';
      default:
        return 'pending';
    }
  }
}
