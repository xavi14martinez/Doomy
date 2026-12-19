import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Provides the search input and category selector for the product catalogue.
 * It emits filter changes without managing API requests or application state.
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

  /** Current search value displayed in the input. */
  @Input() searchTerm = '';

  /** Currently selected category. */
  @Input() selectedCategory = '';

  /** Disables the controls while the initial catalogue data is loading. */
  @Input() disabled = false;

  /** Emits the raw search value whenever the user types. */
  @Output() searchChange = new EventEmitter<string>();

  /** Emits the newly selected category. */
  @Output() categoryChange = new EventEmitter<string>();

  /**
   * Emits the current search value to the parent component.
   * The parent is responsible for applying the debounce.
   */
  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;

    this.searchChange.emit(value);
  }

  /** Emits the selected category to the parent component. */
  protected onCategoryChange(event: Event): void {
    const category = (event.target as HTMLSelectElement).value;

    this.categoryChange.emit(category);
  }
}
