import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { AdminStats } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  stats: AdminStats | null = null;
  isLoading = true;
  activeTab = 'overview';
  currentAdminName = '';

  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.adminService.isAdminLoggedIn()) {
      this.router.navigate(['/admin/login']);
      return;
    }

    const admin = this.adminService.getCurrentAdmin();
    this.currentAdminName = admin?.username || 'Admin';

    this.loadStats();
  }

  loadStats(): void {
    this.isLoading = true;
    this.adminService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading stats:', error);
        this.isLoading = false;
      },
    });
  }

  navigateTo(section: string): void {
    switch (section) {
      case 'products':
        this.router.navigate(['/admin/products']);
        break;
      case 'orders':
        this.router.navigate(['/admin/orders']);
        break;
      case 'customers':
        this.router.navigate(['/admin/customers']);
        break;
      case 'activities':
        this.activeTab = 'activities';
        break;
    }
  }

  logout(): void {
    this.adminService.logoutAdmin();
    this.router.navigate(['/admin/login']);
  }

  refreshStats(): void {
    this.loadStats();
  }
}
