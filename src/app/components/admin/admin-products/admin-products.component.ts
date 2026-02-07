import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminService } from '../../../services/admin.service';
import { AdminProduct } from '../../../models/admin.model';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css',
})
export class AdminProductsComponent implements OnInit {
  products: AdminProduct[] = [];
  isLoading = true;
  searchQuery = '';
  showAddForm = false;
  selectedProduct: AdminProduct | null = null;

  newProduct: Partial<AdminProduct> = {
    name: '',
    description: '',
    price: 0,
    originalPrice: 0,
    discount: 0,
    category: '',
    stock: 0,
    images: [],
  };

  constructor(
    private adminService: AdminService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.adminService.isAdminLoggedIn()) {
      this.router.navigate(['/admin/login']);
      return;
    }

    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.adminService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
      },
    });
  }

  search(): void {
    if (!this.searchQuery) {
      this.loadProducts();
      return;
    }

    this.adminService.searchProducts(this.searchQuery).subscribe({
      next: (products) => {
        this.products = products;
      },
    });
  }

  addProduct(): void {
    if (!this.newProduct.name || !this.newProduct.price) {
      alert('Please fill in required fields');
      return;
    }

    this.adminService.addProduct(this.newProduct).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadProducts();
          this.showAddForm = false;
          this.resetForm();
          alert('Product added successfully!');
        }
      },
    });
  }

  updateProduct(id: string): void {
    if (!confirm('Update this product?')) return;

    this.adminService.updateProduct(id, this.newProduct).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadProducts();
          this.selectedProduct = null;
          this.resetForm();
          alert('Product updated successfully!');
        }
      },
    });
  }

  deleteProduct(id: string): void {
    if (!confirm('Are you sure you want to delete this product?')) return;

    this.adminService.deleteProduct(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadProducts();
          alert('Product deleted successfully!');
        }
      },
    });
  }

  editProduct(product: AdminProduct): void {
    this.selectedProduct = product;
    this.newProduct = { ...product };
    this.showAddForm = true;
  }

  resetForm(): void {
    this.newProduct = {
      name: '',
      description: '',
      price: 0,
      originalPrice: 0,
      discount: 0,
      category: '',
      stock: 0,
      images: [],
    };
    this.selectedProduct = null;
    this.showAddForm = false;
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }
}
