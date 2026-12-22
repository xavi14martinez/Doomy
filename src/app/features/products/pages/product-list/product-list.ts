import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, map, Subject } from 'rxjs';

import { BrowserStorageService } from '../../../../shared/services/browser-storage.service';
import { Loader } from '../../../../shared/components/loader/loader';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductFilters } from '../../components/product-filters/product-filters';
import {
  ProductViewMode,
  ProductViewToggle,
} from '../../components/product-view-toggle/product-view-toggle';
import {
  ProductService,
  ProductSortOption,
  PRODUCTS_PAGE_SIZE,
} from '../../services/product.service';

/** Delay applied after the last search input change. */
const SEARCH_DEBOUNCE_MS = 500;

/** Local storage key used to persist the catalogue view mode. */
const VIEW_MODE_STORAGE_KEY = 'product-list-view-mode';

/**
 * Displays the product catalogue with search, category filtering,
 * sorting, pagination and configurable view modes.
 */
@Component({
  selector: 'app-product-list',
  imports: [Loader, Pagination, ProductCard, ProductFilters, ProductViewToggle],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly storage = inject(BrowserStorageService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly searchInput$ = new Subject<string>();
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly pageSize = PRODUCTS_PAGE_SIZE;
  protected readonly viewMode = signal<ProductViewMode>('list');
  protected readonly searchTerm = signal('');
  protected readonly debouncedSearchTerm = signal('');
  protected readonly selectedCategory = signal('');
  protected readonly sortOption = signal<ProductSortOption>('default');
  protected readonly skip = signal(0);

  protected readonly categoriesResource = this.productService.categoriesResource();

  protected readonly productsResource = this.productService.productsResource(
    this.debouncedSearchTerm,
    this.selectedCategory,
    this.skip,
    this.sortOption,
  );

  protected readonly categories = computed(() =>
    this.categoriesResource.hasValue() ? this.categoriesResource.value() : [],
  );

  protected readonly products = computed(() =>
    this.productsResource.hasValue() ? this.productsResource.value().products : [],
  );

  protected readonly total = computed(() =>
    this.productsResource.hasValue() ? this.productsResource.value().total : 0,
  );

  protected readonly loading = computed(() => this.productsResource.isLoading());

  protected readonly error = computed(() =>
    this.productsResource.status() === 'error'
      ? 'No se pudieron cargar los productos. Inténtalo de nuevo más tarde.'
      : null,
  );

  protected readonly currentPage = computed(() => Math.floor(this.skip() / this.pageSize) + 1);

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize)),
  );

  protected readonly canGoPrevious = computed(() => this.skip() > 0);

  protected readonly canGoNext = computed(
    () => this.skip() + this.products().length < this.total(),
  );

  /** Initializes search handling and restores saved catalogue preferences. */
  ngOnInit(): void {
    this.restoreViewMode();
    this.initializeSearch();
    this.initializeUrlSynchronization();
  }

  /** Restores the saved catalogue view mode. */
  private restoreViewMode(): void {
    const savedViewMode = this.storage.get<unknown>(VIEW_MODE_STORAGE_KEY);

    if (savedViewMode === 'list' || savedViewMode === 'grid') {
      this.viewMode.set(savedViewMode);
    }
  }

  /** Configures debounced search processing. */
  private initializeSearch(): void {
    this.searchInput$
      .pipe(
        debounceTime(SEARCH_DEBOUNCE_MS),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((term) => {
        this.debouncedSearchTerm.set(term);
        this.skip.set(0);
        this.updateUrlFilters({ search: term });
      });
  }

  /** Keeps catalogue filters synchronized with URL query parameters. */
  private initializeUrlSynchronization(): void {
    this.route.queryParamMap
      .pipe(
        map((params) => ({
          search: params.get('search')?.trim() ?? '',
          category: params.get('category')?.trim() ?? '',
        })),
        distinctUntilChanged(
          (previous, current) =>
            previous.search === current.search && previous.category === current.category,
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(({ search, category }) => {
        this.searchTerm.set(search);
        this.debouncedSearchTerm.set(search);
        this.selectedCategory.set(category);
        this.skip.set(0);
      });
  }

  /** Updates URL query parameters without removing unrelated parameters. */
  private updateUrlFilters(filters: { search?: string; category?: string }): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        ...(filters.search !== undefined && { search: filters.search || null }),
        ...(filters.category !== undefined && { category: filters.category || null }),
      },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  /** Updates the catalogue view mode and persists the preference. */
  protected onViewModeChange(mode: ProductViewMode): void {
    this.viewMode.set(mode);
    this.storage.set(VIEW_MODE_STORAGE_KEY, mode);
  }

  /** Updates the search term and emits it for debounced processing. */
  protected onSearchInput(value: string): void {
    this.searchTerm.set(value);
    this.searchInput$.next(value);
  }

  /** Updates the selected category and resets pagination. */
  protected onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.skip.set(0);
    this.updateUrlFilters({ category });
  }

  /** Updates the sorting option and returns to the first page. */
  protected onSortChange(option: ProductSortOption): void {
    this.sortOption.set(option);
    this.skip.set(0);
  }

  /** Navigates to the previous page when one is available. */
  protected goToPreviousPage(): void {
    if (!this.canGoPrevious()) {
      return;
    }

    this.skip.update((value) => Math.max(0, value - this.pageSize));
  }

  /** Navigates to the next page when more products are available. */
  protected goToNextPage(): void {
    if (!this.canGoNext()) {
      return;
    }

    this.skip.update((value) => value + this.pageSize);
  }
}
