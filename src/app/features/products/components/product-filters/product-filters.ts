import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { ProductSortOption } from '../../services/product.service';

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
  @Input() categories: string[] = [];

  /** Current value displayed in the search input. */
  @Input() searchTerm = '';

  /** Currently selected category. */
  @Input() selectedCategory = '';

  /** Currently selected sorting option. */
  @Input() sortOption: ProductSortOption = 'default';

  /** Disables the controls while the initial catalogue data is loading. */
  @Input() disabled = false;

  /** Emits the raw search value whenever the user types. */
  @Output() searchChange = new EventEmitter<string>();

  /** Emits the newly selected category. */
  @Output() categoryChange = new EventEmitter<string>();

  /** Emits the newly selected sorting option. */
  @Output() sortChange = new EventEmitter<ProductSortOption>();

  /** Emits the current search value to the parent component. */
  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    this.searchChange.emit(value);
  }

  /** Emits the selected category to the parent component. */
  protected onCategoryChange(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;

    this.categoryChange.emit(category);
  }

  /** Emits the selected sorting option to the parent component. */
  protected onSortChange(event: Event): void {
    const sortOption = (event.target as HTMLSelectElement).value as ProductSortOption;

    this.sortChange.emit(sortOption);
  }
}
