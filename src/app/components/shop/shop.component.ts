import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../product-card/product-card.component';
import { Product, Category } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedProduct: Product | null = null;
  categories$!: Observable<Category[]>;

  selectedCategory = '';
  minPrice = 0;
  maxPrice = 10000;
  selectedRatings: number[] = [];
  selectedDiscounts: number[] = [];
  sortBy = 'relevance';
  showFilters = false;
  searchQuery = '';
  Math = Math;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router,
    private route: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.categories$ = this.productService.getCategories();

    this.route.queryParams.subscribe((params) => {
      this.searchQuery = params['search'] || '';
      this.selectedCategory = params['category'] || '';

      if (this.searchQuery) {
        // Get minimum rating from selected ratings (for search)
        const minSearchRating =
          this.selectedRatings.length > 0
            ? Math.min(...this.selectedRatings)
            : 0;

        this.productService
          .advancedSearch(
            this.searchQuery,
            this.minPrice,
            this.maxPrice,
            minSearchRating,
          )
          .subscribe((products) => {
            this.products = products;
            this.applyFilters();
          });
      } else if (this.selectedCategory) {
        this.productService
          .getProductsByCategory(this.selectedCategory)
          .subscribe((products) => {
            this.products = products;
            this.applyFilters();
          });
      } else {
        this.productService.getAllProducts().subscribe((products) => {
          this.products = products;
          this.applyFilters();
        });
      }
    });
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.router.navigate(['/shop'], { queryParams: { category } });
  }

  applyFilters() {
    this.filteredProducts = this.products.filter((product) => {
      const priceMatch =
        product.price >= this.minPrice && product.price <= this.maxPrice;
      const ratingMatch =
        this.selectedRatings.length === 0 ||
        this.selectedRatings.some((rating) => product.rating >= rating);
      const discountMatch =
        this.selectedDiscounts.length === 0 ||
        this.selectedDiscounts.some((discount) => product.discount >= discount);

      return priceMatch && ratingMatch && discountMatch;
    });

    this.applySorting();
  }

  toggleRating(rating: number) {
    if (this.selectedRatings.includes(rating)) {
      this.selectedRatings = this.selectedRatings.filter((r) => r !== rating);
    } else {
      this.selectedRatings.push(rating);
    }
    // Reapply filters with updated ratings
    if (this.searchQuery) {
      const minSearchRating =
        this.selectedRatings.length > 0 ? Math.min(...this.selectedRatings) : 0;
      this.productService
        .advancedSearch(
          this.searchQuery,
          this.minPrice,
          this.maxPrice,
          minSearchRating,
        )
        .subscribe((products) => {
          this.products = products;
          this.applyFilters();
        });
    } else {
      this.applyFilters();
    }
  }

  toggleDiscount(discount: number) {
    if (this.selectedDiscounts.includes(discount)) {
      this.selectedDiscounts = this.selectedDiscounts.filter(
        (d) => d !== discount,
      );
    } else {
      this.selectedDiscounts.push(discount);
    }
    this.applyFilters();
  }

  /**
   * Handle price range changes (for search with price filter)
   */
  onPriceChange() {
    if (this.searchQuery) {
      const minSearchRating =
        this.selectedRatings.length > 0 ? Math.min(...this.selectedRatings) : 0;
      this.productService
        .advancedSearch(
          this.searchQuery,
          this.minPrice,
          this.maxPrice,
          minSearchRating,
        )
        .subscribe((products) => {
          this.products = products;
          this.applyFilters();
        });
    } else {
      this.applyFilters();
    }
  }

  applySorting() {
    let sorted = [...this.filteredProducts];

    switch (this.sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        sorted.reverse();
        break;
      default:
        break;
    }

    this.filteredProducts = sorted;
  }

  clearFilters() {
    this.selectedCategory = '';
    this.minPrice = 0;
    this.maxPrice = 10000;
    this.selectedRatings = [];
    this.selectedDiscounts = [];
    this.sortBy = 'relevance';
    this.searchQuery = '';
    this.router.navigate(['/shop']);
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  openProductDetail(product: Product) {
    this.selectedProduct = product;
  }

  closeProductDetail() {
    this.selectedProduct = null;
  }

  addProductToCart() {
    if (this.selectedProduct) {
      this.cartService.addToCart(this.selectedProduct, 1);
      alert(`${this.selectedProduct.name} added to cart!`);
      this.closeProductDetail();
    }
  }

  goToCheckout(product: Product) {
    this.router.navigate(['/checkout']);
  }
}
