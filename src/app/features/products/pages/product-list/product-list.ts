import { httpResource } from '@angular/common/http';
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
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Loader } from '../../../../shared/components/loader/loader';
import { ProductsResponse } from '../../models/product';
import { ProductCard } from '../../components/product-card/product-card';

/** Base URL of the DummyJSON products API. */
const API = 'https://dummyjson.com/products';

/** Number of products displayed on each page. */
const PAGE_SIZE = 10;

/** Delay applied after the last search input change. */
const SEARCH_DEBOUNCE_MS = 500;

/** Default response used before the products API returns data. */
const EMPTY_PRODUCTS_RESPONSE: ProductsResponse = {
  products: [],
  total: 0,
  skip: 0,
  limit: PAGE_SIZE,
};

/**
 * Displays the product catalogue with search, category filtering and pagination.
 */
@Component({
  selector: 'app-product-list',
  imports: [Loader, ProductCard],
  templateUrl: './product-list.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  /** Component lifecycle reference used to clean up subscriptions. */
  private readonly destroyRef = inject(DestroyRef);

  /** Emits search input changes to apply a debounce before querying the API. */
  private readonly searchInput$ = new Subject<string>();

  /** Number of products displayed per page. */
  protected readonly pageSize = PAGE_SIZE;

  /** Current value entered in the search field. */
  protected readonly searchTerm = signal('');

  /** Search term applied to the API after the debounce period. */
  protected readonly debouncedSearchTerm = signal('');

  /** Currently selected product category. */
  protected readonly selectedCategory = signal('');

  /** Number of products to skip when requesting the current page. */
  protected readonly skip = signal(0);

  /** Loads the available product categories from the API. */
  protected readonly categoriesResource = httpResource<string[]>(() => `${API}/category-list`, {
    defaultValue: [],
  });

  /**
   * Loads products according to the active search, category and pagination.
   * The API search endpoint takes precedence over category filtering.
   */
  protected readonly productsResource = httpResource<ProductsResponse>(
    () => {
      const query = this.debouncedSearchTerm().trim();
      const category = this.selectedCategory();

      let url = API;

      const params: Record<string, string | number> = {
        limit: PAGE_SIZE,
        skip: this.skip(),
      };

      if (query) {
        url = `${API}/search`;
        params['q'] = query;
      } else if (category) {
        url = `${API}/category/${encodeURIComponent(category)}`;
      }

      return { url, params };
    },
    {
      defaultValue: EMPTY_PRODUCTS_RESPONSE,
    },
  );

  /** Available categories exposed as a signal for the template. */
  protected readonly categories = computed(() => this.categoriesResource.value());

  /** Products returned by the current API request. */
  protected readonly products = computed(() => this.productsResource.value().products);

  /** Total number of products matching the current filters. */
  protected readonly total = computed(() => this.productsResource.value().total);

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
   * Initializes the search input subscription.
   * Waits 500 ms after the last keystroke before updating the API query.
   */
  ngOnInit(): void {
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
  }

  /**
   * Updates the search term and emits it for debounced processing.
   * @param event Native input event from the search field.
   */
  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    this.searchTerm.set(value);
    this.searchInput$.next(value);
  }

  /**
   * Updates the selected category and resets pagination.
   * @param event Native change event from the category selector.
   */
  protected onCategoryChange(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;

    this.selectedCategory.set(category);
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
