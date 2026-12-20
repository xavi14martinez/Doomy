import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { ProductSortOption } from '../../services/product.service';
import { getCategoryLabel } from '../../utils/category-labels';

/**
 * Provides the search, category and sorting controls for the product catalogue.
 * It emits changes without managing API requests or application state.
 */
@Component({
  selector: 'app-product-filters',
  templateUrl: './product-filters.html',
  styleUrl: './product-filters.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFilters {
  /** Categories available in the product catalogue. */
  categories = input<string[]>([]);

  /** Current value displayed in the search input. */
  searchTerm = input('');

  /** Currently selected category. */
  selectedCategory = input('');

  /** Currently selected sorting option. */
  sortOption = input<ProductSortOption>('default');

  /** Disables the controls while the initial catalogue data is loading. */
  disabled = input(false);

  /** Emits the raw search value whenever the user types. */
  searchChange = output<string>();

  /** Emits the newly selected category slug. */
  categoryChange = output<string>();

  /** Emits the newly selected sorting option. */
  sortChange = output<ProductSortOption>();

  /** Sorts categories alphabetically using their Spanish display labels. */
  protected sortedCategories = computed(() =>
    [...this.categories()].sort((first, second) =>
      getCategoryLabel(first).localeCompare(getCategoryLabel(second), 'es', {
        sensitivity: 'base',
      }),
    ),
  );

  /** Returns the Spanish display label without changing the category slug. */
  protected getCategoryLabel(slug: string): string {
    return getCategoryLabel(slug);
  }

  /** Emits the current search value to the parent component. */
  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  /** Emits the selected category slug to the parent component. */
  protected onCategoryChange(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;
    this.categoryChange.emit(category);
  }

  /** Emits the selected sorting option. */
  protected onSortChange(event: Event): void {
    const sortOption = (event.target as HTMLSelectElement).value as ProductSortOption;
    this.sortChange.emit(sortOption);
  }
}
