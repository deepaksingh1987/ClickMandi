import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Category, Product } from '../../models/product.model';
import { User } from '../../models/user.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  @ViewChild('searchInput') searchInput!: ElementRef;

  categories$!: Observable<Category[]>;
  cartCount: number = 0;
  showProfileMenu: boolean = false;
  currentUser$!: Observable<User | null>;
  isAuthenticated$!: Observable<boolean>;
  searchSuggestions: Product[] = [];
  showSuggestions: boolean = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.categories$ = this.productService.getCategories();
    this.currentUser$ = this.authService.currentUser$;
    this.isAuthenticated$ = this.authService.isAuthenticated$;

    this.cartService.getCart().subscribe(() => {
      this.cartCount = this.cartService.getCartCount();
    });
  }

  onSearchInput(event: any) {
    const query = event.target.value.trim();

    if (query.length > 1) {
      // Get search suggestions
      this.productService.searchProducts(query).subscribe((products) => {
        this.searchSuggestions = products.slice(0, 5); // Show top 5 suggestions
        this.showSuggestions = true;
      });
    } else {
      this.showSuggestions = false;
      this.searchSuggestions = [];
    }
  }

  selectSuggestion(product: Product) {
    this.searchInput.nativeElement.value = product.name;
    this.showSuggestions = false;
    this.onSearch();
  }

  onSearch() {
    const query = this.searchInput.nativeElement.value;
    if (query.trim()) {
      this.showSuggestions = false;
      this.router.navigate(['/shop'], { queryParams: { search: query } });
    }
  }

  selectCategory(categoryName: string) {
    this.router.navigate(['/shop'], {
      queryParams: { category: categoryName },
    });
  }

  toggleProfile() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  closeProfileMenu() {
    this.showProfileMenu = false;
  }

  logout() {
    this.authService.logout();
    this.showProfileMenu = false;
    this.router.navigate(['/login']);
  }
}
