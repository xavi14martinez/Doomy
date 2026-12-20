import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, Subject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Loader } from '../../../../shared/components/loader/loader';
import { Pagination } from '../../../../shared/components/pagination/pagination';
import { ProductCard } from '../../components/product-card/product-card';
import { ProductFilters } from '../../components/product-filters/product-filters';
import {
  ProductService,
  ProductSortOption,
  PRODUCTS_PAGE_SIZE,
} from '../../services/product.service';

/** Delay applied after the last search input change. */
const SEARCH_DEBOUNCE_MS = 500;

/** Local storage key used to persist the catalogue view mode. */
const VIEW_MODE_STORAGE_KEY = 'product-list-view-mode';

/** Available product catalogue view modes. */
type ProductViewMode = 'list' | 'grid';

/**
 * Displays the product catalogue with search, category filtering,
 * sorting, pagination and configurable view modes.
 */
@Component({
  selector: 'app-product-list',
  imports: [Loader, Pagination, ProductCard, ProductFilters],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductList implements OnInit {
  /** Product API service used to load categories and products. */
  private readonly productService = inject(ProductService);

  /** Component lifecycle reference used to clean up subscriptions. */
  private readonly destroyRef = inject(DestroyRef);

  /** Platform identifier used to check whether the app runs in a browser. */
  private readonly platformId = inject(PLATFORM_ID);

  /** Emits search input changes to apply a debounce before querying the API. */
  private readonly searchInput$ = new Subject<string>();

  /** Current route used to synchronize catalogue searches with the URL. */
  private readonly route = inject(ActivatedRoute);

  /** Number of products displayed per page. */
  protected readonly pageSize = PRODUCTS_PAGE_SIZE;

  /** Current catalogue view mode. */
  protected readonly viewMode = signal<ProductViewMode>('list');

  /** Current value entered in the search field. */
  protected readonly searchTerm = signal('');

  /** Search term applied to the API after the debounce period. */
  protected readonly debouncedSearchTerm = signal('');

  /** Currently selected product category. */
  protected readonly selectedCategory = signal('');

  /** Currently selected catalogue sorting option. */
  protected readonly sortOption = signal<ProductSortOption>('default');

  /** Number of products to skip when requesting the current page. */
  protected readonly skip = signal(0);

  /** Loads the available product categories through the product service. */
  protected readonly categoriesResource = this.productService.categoriesResource();

  /** Loads products using the current filters, sorting and pagination. */
  protected readonly productsResource = this.productService.productsResource(
    this.debouncedSearchTerm,
    this.selectedCategory,
    this.skip,
    this.sortOption,
  );

  /** Available categories exposed as a signal for the template. */
  protected readonly categories = computed(() =>
    this.categoriesResource.hasValue() ? this.categoriesResource.value() : [],
  );

  /** Products returned by the current API request. */
  protected readonly products = computed(() =>
    this.productsResource.hasValue() ? this.productsResource.value().products : [],
  );

  /** Total number of products matching the current filters. */
  protected readonly total = computed(() =>
    this.productsResource.hasValue() ? this.productsResource.value().total : 0,
  );

  /** Indicates whether the products request is in progress. */
  protected readonly loading = computed(() => this.productsResource.isLoading());

  /** User-friendly error message when the products request fails. */
  protected readonly error = computed(() =>
    this.productsResource.status() === 'error'
      ? 'No se pudieron cargar los productos. Inténtalo de nuevo más tarde.'
      : null,
  );

  /** Current page number, starting at one. */
  protected readonly currentPage = computed(() => Math.floor(this.skip() / this.pageSize) + 1);

  /** Total number of pages available for the current result set. */
  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.total() / this.pageSize)),
  );

  /** Indicates whether navigation to the previous page is possible. */
  protected readonly canGoPrevious = computed(() => this.skip() > 0);

  /** Indicates whether there are more products to load on the next page. */
  protected readonly canGoNext = computed(
    () => this.skip() + this.products().length < this.total(),
  );

  /**
   * Initializes the search subscription and restores the saved view mode.
   */
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const savedViewMode = localStorage.getItem(VIEW_MODE_STORAGE_KEY);

      if (savedViewMode === 'list' || savedViewMode === 'grid') {
        this.viewMode.set(savedViewMode);
      }
    }

    this.searchInput$
      .pipe(
        debounceTime(SEARCH_DEBOUNCE_MS),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((term) => {
        this.debouncedSearchTerm.set(term);
        this.skip.set(0);
      });

    // Synchronizes searches submitted from the global header with catalogue filters.
    this.route.queryParamMap
      .pipe(
        map((params) => params.get('search')?.trim() ?? ''),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((searchTerm) => {
        this.searchTerm.set(searchTerm);
        this.debouncedSearchTerm.set(searchTerm);
        this.skip.set(0);
      });
  }

  /**
   * Updates the catalogue view mode and persists the preference.
   * @param mode Selected catalogue view mode.
   */
  protected onViewModeChange(mode: ProductViewMode): void {
    this.viewMode.set(mode);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
    }
  }

  /**
   * Updates the search term and emits it for debounced processing.
   * @param value Search value emitted by the ProductFilters component.
   */
  protected onSearchInput(value: string): void {
    this.searchTerm.set(value);
    this.searchInput$.next(value);
  }

  /**
   * Updates the selected category and resets pagination.
   * @param category Category emitted by the ProductFilters component.
   */
  protected onCategoryChange(category: string): void {
    this.selectedCategory.set(category);
    this.skip.set(0);
  }

  /**
   * Updates the sorting option and returns to the first page.
   * @param option Sorting option emitted by the ProductFilters component.
   */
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
